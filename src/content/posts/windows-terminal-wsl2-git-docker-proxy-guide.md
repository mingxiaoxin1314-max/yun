---
title: "Windows 终端与 WSL2 代理攻略：Git/Docker/Cursor/Claude 排查"
description: "一站式解决 Windows 终端代理不生效、WSL2 断连、GitHub/Git 443 超时、Docker 拉取失败及 Cursor/Claude Code 报错！详解 HTTP_PROXY 环境变量、Mirrored 镜像网络、Clash TUN 接管与回环放行配置。"
pubDate: 2026-12-01
author: "云机场技术组"
tags: ["WSL2科学上网", "终端代理", "Git代理", "Docker代理", "TUN模式", "Cursor"]
badge: "硬核实战"
category: "client"
coverImage: "/images/posts/wsl2-proxy-flow.webp"
faqs:
  - q: "为什么开启了 Clash 系统代理，PowerShell、Git 和 WSL2 依然提示 Connection timed out？"
    a: "Windows 系统代理（System Proxy）仅写入注册表供浏览器和少数 WinINet 应用读取，命令行工具（curl、git、npm、pip）以及运行在独立虚拟交换机中的 WSL2 默认完全忽略系统代理。解决方式是开启客户端 TUN 模式接管底层网卡，或显式注入 HTTP_PROXY / HTTPS_PROXY 环境变量。"
  - q: "WSL2 里面配置 127.0.0.1:7897 为什么连不上宿主机的代理？"
    a: "在默认 NAT 网络模式下，WSL2 内部的 127.0.0.1 指向 Linux 子系统自身，而不是 Windows 宿主机。Windows 11 22H2+ 用户可在 %UserProfile%\\.wslconfig 中开启 networkingMode=mirrored 镜像网络模式直接共享回环地址；旧版系统则需开启 Clash 的 Allow LAN（允许局域网连接），并动态读取 /etc/resolv.conf 中的宿主机网关 IP。"
  - q: "开启 TUN 模式后 Docker Desktop 还是拉不动镜像怎么办？"
    a: "Docker Desktop 的镜像拉取由后台 Linux VM 内的 dockerd 守护进程执行，部分版本会绕过 Windows 宿主机的虚拟网卡路由。最稳妥的办法是在 Docker Desktop 的 Settings -> Resources -> Proxies 中直接填入宿主机代理端口（如 http://127.0.0.1:7897），并重启 Docker Engine。"
---

对于开发者与 AI 重度用户而言，最崩溃的瞬间莫过于：**浏览器已经能秒开 YouTube 4K，但切回终端执行 `git clone`、`docker pull`，或者打开 Cursor / Claude Code 时，却直接卡死并抛出 `Failed to connect to github.com port 443` 或 `Connection timed out`。**

这并不是节点失效，而是 **Windows 系统代理机制与终端、WSL2、Docker 容器网络隔离** 导致的典型“断层”。本文从底层网络链路出发，给出一套可直接落地的全栈打通方案。

---

## 一、为什么开了系统代理，终端和 WSL2 依然连不上？

在 Windows 上，代理软件（如 Clash Verge Rev）提供的 **系统代理（System Proxy）** 本质上只是修改了系统注册表中的 `ProxyServer` 字段。不同程序的网络栈行为完全不同：

```
【浏览器 / Electron 默认】：读取系统注册表 ➔ 自动走 127.0.0.1:7897 ➔ 成功出站
【Git / curl / npm / pip】：忽略系统注册表 ➔ 直接直连公网 443 端口 ➔ 超时报错
【WSL2 (默认 NAT 模式)】：运行在独立虚拟交换机 ➔ 127.0.0.1 指向子系统自身 ➔ 找不到宿主机代理
【Docker Engine (后台 VM)】：由后台守护进程发起请求 ➔ 不继承终端环境变量 ➔ 拉取超时
```

要彻底打通上述链路，核心思路只有两条：
1. **全局接管层**：正确配置客户端 **TUN 虚拟网卡模式**（参考 [2026 最新 Clash Verge Rev 客户端配置指南](/posts/clash-verge-tutorial/) 中的「服务模式」安装步骤）。
2. **精准注入层**：针对绕过 TUN 或处于隔离虚拟网络中的工具（Git、Docker、WSL2），进行环境变量或配置文件级显式代理注入。

---

## 二、Git / npm / Python / 终端命令行一键代理配置

如果你不想全局开启 TUN 模式影响国内直连或局域网开发，可以在终端和工具配置文件中精准指定代理端口（以 Clash Verge Rev 默认混合端口 `7897` 为例，若使用其他客户端请替换为 `7890` 或 `10808`）。

### 1. PowerShell / CMD 临时环境变量
在当前终端窗口注入代理（仅对当前会话有效，关闭窗口自动失效）：

```powershell
# PowerShell 临时启用代理
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
$env:ALL_PROXY="socks5://127.0.0.1:7897"

# 验证是否生效（返回你的海外落地 IP 即成功）
curl -I https://www.google.com
```

### 2. Git 专属代理与 SSL 报错修复
仅针对 GitHub 走代理，不影响公司内网 GitLab / Gitee 仓库：

```bash
# 仅对 github.com 域名生效（推荐，避免污染国内仓库）
git config --global http.https://github.com.proxy http://127.0.0.1:7897
git config --global https.https://github.com.proxy https://127.0.0.1:7897

# 若遇到 OpenSSL SSL_read: Connection was reset 或 schannel 证书报错：
git config --global http.sslBackend openssl
```

> **提示**：如果配置正确但依然出现 `10054` 或 TLS 握手中断，通常是本地 DNS 污染或中转线路被阻断，请对照 [节点测速正常但打不开网页？10054 报错与 DNS 污染治理深度排查指南](/posts/proxy-connection-reset-dns-troubleshooting/) 排查 Fake-IP 与线路可用性。

### 3. Docker Desktop 守护进程代理
命令行 `export` 无法作用于后台的 Docker Daemon。请直接按以下路径配置：
1. 打开 **Docker Desktop** ➔ 点击右上角齿轮 **Settings**。
2. 进入 **Resources** ➔ **Proxies**，开启 **Manual proxy configuration**。
3. 在 `Web Server (HTTP)` 与 `Secure Web Server (HTTPS)` 中均填入 `http://127.0.0.1:7897`。
4. 在 `Bypass proxy settings for these hosts & domains` 中填入国内镜像或私有仓库地址（如 `localhost,127.0.0.1,.local`），点击 **Apply & restart**。

---

## 三、WSL2 与 AI 编程工具（Cursor / Claude Code）无缝代理实战

### 1. WSL2 最佳实践：开启 Mirrored 镜像网络模式（Windows 11 强烈推荐）
过去 WSL2 需要写复杂脚本提取宿主机 IP 并关闭防火墙，极易随重启失效。如果你使用的是 **Windows 11 (22H2 及以上)**，直接在 Windows 用户目录 `C:\Users\<你的用户名>\.wslconfig` 新建或编辑以下配置：

```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```

保存后在 PowerShell 中执行 `wsl --shutdown` 重启 WSL2。开启后：
- `autoProxy=true` 会自动将 Windows 系统的 HTTP 代理同步进 WSL2 环境变量；
- `networkingMode=mirrored` 让 WSL2 与 Windows 共享同一套网络接口，在 WSL2 内直接访问 `127.0.0.1:7897` 即可直通宿主机代理，彻底告别 `Connection refused`。

### 2. 旧版 Windows 10 / NAT 模式兜底方案
若无法开启镜像模式，需在 Clash Verge Rev 设置中打开 **允许局域网连接（Allow LAN）**，并在 WSL2 的 `~/.bashrc` 或 `~/.zshrc` 中加入动态网关探测：

```bash
export HOST_IP=$(ip route | awk '/default/ {print $3}')
export http_proxy="http://${HOST_IP}:7897"
export https_proxy="http://${HOST_IP}:7897"
export all_proxy="socks5://${HOST_IP}:7897"
```

同时确保 Windows 防火墙放行了代理客户端核心（`mihomo.exe`）的公用/专用网络入站规则。

### 3. Cursor 与 Claude Code CLI 代理排障
- **Cursor IDE**：虽然基于 Electron，但底层语言服务和模型请求对 HTTP/2 与代理协议敏感。建议在 Cursor 设置中搜索 `Proxy`，填入 `http://127.0.0.1:7897`；若仍提示连接模型超时，可在设置中搜索 `http2` 并勾选 **Disable HTTP2**（或 `Http: Proxy Support` 设为 `override`）。
- **Claude Code / Gemini CLI 等终端 AI Agent**：这类工具运行在 Node.js / Python 终端环境，对 IP 纯净度与长连接稳定性要求极高。启动前务必确认终端已注入 `HTTPS_PROXY`，并且**切勿使用频繁跳变的免费或低质公共节点**，否则极易触发 API 403 风控封号。

---

## 四、开发者场景节点选择与分流避坑建议

终端开发与 AI 编程和普通刷网页完全不同，核心痛点在于 **Git 大仓库拉取带宽**、**Docker 多层并发长连接** 以及 **OpenAI/Anthropic API 对出口 IP 的严苛风控**。

| 开发场景 | 常见故障诱因 | 节点与分流优化策略 |
| :--- | :--- | :--- |
| **GitHub / Docker 拉取** | 单线程限速或公网中转频繁断流 | 优先选择带宽充裕的 IPLC / IEPL 专线节点，在 [2026 稳定机场推荐与科学上网梯子选购指南](/#ranking) 中挑选高倍速不限并发方案 |
| **Claude Code / Cursor** | 共享万人骑 IP 触发 403 / 降智 | 锁定支持原生解锁或低风控美/日/新家宽落地节点，严禁开启负载均衡自动频繁切换 IP |
| **国内镜像源（npm / pip / apt）** | 国内流量误走代理导致龟速且浪费流量 | 确保规则模式下 `CN` 与私有网段直连（Bypass LAN），仅海外开发域名走代理 |


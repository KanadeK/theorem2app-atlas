# Theorem2App Atlas

Theorem2App Atlas 把数学与算法概念组织为可交互、可嵌入、可测试的演示卡片。当前版本为 **v0.1.0**。

![本地运行的 Atlas](docs/atlas-demo.png)

- 8 个原创、离线可运行的演示；滑块驱动真实计算。
- 数学核心是无 UI、无网络的纯函数，具有边界与错误测试。
- 分享 URL 和 iframe 代码会还原当前演示与参数。

## 快速开始

```bash
npm ci
npm run dev
```

默认的贝叶斯卡片输入 `prior=0.1`、`sensitivity=0.9`、`falsePositive=0.1`，会得到后验 `0.5`（50%）。参数变化会重新计算、重绘，并同步到地址栏。

## 内容与架构

项目包含二分法、最短路、贝叶斯更新、傅里叶分解、逻辑斯蒂增长、2×2 行列式、牛顿平方根与固定 seed 的蒙特卡洛 π。`src/core` 是数学核心与分享状态，`src/adapters` 负责 schema 输入，`src/features` 是 React/D3/KaTeX 界面。完整说明见 [架构文档](docs/ARCHITECTURE.md)。

## 命令

```bash
npm run lint && npm run typecheck && npm run test:coverage && npm run test:e2e && npm run build
npm run package
```

也提供 `make verify`、`make demo`、`make package`、`make release-check`。没有 GNU Make 的 Windows 环境可直接运行同名的 `npm run` 命令。

## 隐私与边界

计算全部在浏览器本地完成；项目没有账号、分析、远程 API、数据库或网络适配器。分享 URL 不应放入私人数据，因为 URL 可能保留在历史记录或服务器日志中。详见 [隐私与安全](docs/PRIVACY_AND_SECURITY.md)。

公开仓库抽样检索未发现同名且高度同构的活跃项目。Atlas 的差异点是统一 schema、浏览器本地计算、可还原分享状态、嵌入与逐卡数学测试的组合。详细对比见 [COMPETITOR_SCAN.md](docs/COMPETITOR_SCAN.md)。

欢迎阅读 [贡献指南](CONTRIBUTING.md) 后参与改进；项目采用 [MITNC-1.0](LICENSE) 协议。

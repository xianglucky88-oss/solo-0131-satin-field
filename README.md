# 绣边成针

绣稿校样员上传成对边线与布料参数，查看正面缎针、底针、反面走线和待返修点。

## 在 Linux 上运行

需要 Node.js 20 或更新版本和 npm。前端是原生 HTML、CSS、JavaScript 和 Canvas。服务端使用 Node.js 标准库。仓库没有 npm 依赖。

```sh
npm run build
npm start
```

浏览器打开 `http://127.0.0.1:4131`。要更改监听地址或端口，可以运行 `HOST=0.0.0.0 PORT=4131 npm start`。`.env.example` 列出可用的环境变量。

## 输入、操作与输出

- 版本 1 的 JSON 绣稿，毫米坐标，1 至 6 个绣片。每块由两条有方向的折线描述。
- 首页自动加载合成样例。可用页面参数重新计算，也可展开「编辑计算输入」，修改 JSON 后点击「应用 JSON」。
- 正反面 PNG 校样与 JSON 针路。存在返修诊断时，结果保留证据并把机读命令置空。
- `GET /api/satin-field/example` 返回可提交的样例。`POST /api/satin-field/proof` 接收 `application/json`。

## 验证

```sh
npm run build
npm run check
npm run verify:http
```

构建检查所有 JavaScript 模块语法并加载代表性样例。领域检查运行 10 项确定性算例，HTTP 冒烟检查调用同一服务入口。命令为工作台定义的 JSON，不包含 DST/PES，真实针机和布料物理标定留待后续。

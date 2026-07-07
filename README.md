# WechatServer

基于 **Express + Pug** 的微信服务端练习项目。仓库同时包含一个可独立运行的**微信服务器接入验证**示例模块（`WechatVerify/`），并被配置为一个**微信小程序**（微信开发者工具）工程。

> 说明：本仓库是一个学习/练习性质的项目，`WechatVerify/` 为独立的教学 Demo，未合并进主服务。

---

## 目录

- [功能特性](#功能特性)
- [技术栈](#技术栈)
- [项目结构](#项目结构)
- [环境要求](#环境要求)
- [快速开始](#快速开始)
  - [1. 启动主服务（根目录 Express 应用）](#1-启动主服务根目录-express-应用)
  - [2. 运行 WechatVerify 验证示例](#2-运行-wechatverify-验证示例)
- [微信服务器接入验证原理](#微信服务器接入验证原理)
- [微信小程序工程](#微信小程序工程)
- [常见问题](#常见问题)
- [安全提示](#安全提示)
- [许可证](#许可证)

---

## 功能特性

- 🚀 基于 `express-generator` 生成的标准 Express 骨架，使用 **Pug** 作为模板引擎。
- 📝 内置请求日志（`morgan`）、Cookie 解析（`cookie-parser`）、静态资源托管与 404 / 错误页处理。
- 🔐 `WechatVerify/` 独立示例：演示如何校验微信公众平台服务器配置（Token 校验、`sha1` 签名验证）。
- 📱 仓库已配置为微信小程序工程，可用微信开发者工具直接打开。

---

## 技术栈

| 类别 | 技术 |
| --- | --- |
| 运行时 | Node.js |
| Web 框架 | Express `~4.16` |
| 模板引擎 | Pug `2.0.0-beta11` |
| 日志 | morgan |
| 其他中间件 | cookie-parser、http-errors |
| 签名算法（WechatVerify） | sha1 |

---

## 项目结构

```
WechatServer/
├── app.js                      # Express 应用入口（中间件、路由、错误处理）
├── bin/
│   └── www                     # 启动脚本，创建 HTTP 服务并监听端口
├── routes/
│   ├── index.js                # GET /       —— 渲染首页
│   └── users.js                # GET /users  —— 示例接口
├── views/
│   ├── layout.pug              # 布局模板
│   ├── index.pug               # 首页模板
│   └── error.pug               # 错误页模板
├── public/
│   └── stylesheets/style.css   # 静态资源
├── WechatVerify/               # ⚠️ 独立的微信服务器验证示例（自带 package.json）
│   ├── day01/Verify.js         # 微信服务器接入校验逻辑
│   └── package.json
├── project.config.json         # 微信开发者工具工程配置
├── package.json
└── CLAUDE.md                   # 给 Claude Code 的项目说明
```

> ⚠️ **重要**：根目录与 `WechatVerify/` 是**两个相互独立的 Node 项目**，各自拥有独立的 `package.json` 与 `node_modules`，需要**分别安装依赖**。

---

## 环境要求

- Node.js（建议 12 及以上）
- npm
- （可选）[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)——用于小程序工程

---

## 快速开始

### 1. 启动主服务（根目录 Express 应用）

```bash
# 安装依赖
npm install

# 启动服务（默认端口 3000）
npm start
```

启动后访问：

- 首页： http://localhost:3000/
- 示例接口： http://localhost:3000/users

可通过环境变量自定义端口：

```bash
PORT=8080 npm start
```

### 2. 运行 WechatVerify 验证示例

`WechatVerify/` 是一个**独立的**小项目，需单独安装依赖后运行：

```bash
cd WechatVerify
npm install
node day01/Verify.js
```

服务同样监听 **3000** 端口，控制台会打印微信服务器回调携带的参数并进行签名校验。

---

## 微信服务器接入验证原理

`WechatVerify/day01/Verify.js` 演示了微信公众平台「服务器配置」接入时的校验流程：

1. 微信服务器向配置的 URL 发起 `GET` 请求，携带四个参数：
   - `signature`：微信加密签名
   - `timestamp`：时间戳
   - `nonce`：随机数
   - `echostr`：随机字符串
2. 将本地保存的 `token`、`timestamp`、`nonce` **三者按字典序排序**并拼接为一个字符串。
3. 对拼接结果做 **sha1** 加密，得到 `sha1Str`。
4. 将 `sha1Str` 与请求中的 `signature` 比对：
   - 相等 → 校验通过，原样返回 `echostr`；
   - 不相等 → 返回 `error`。

对应关键代码：

```js
const { signature, echostr, timestamp, nonce } = req.query;
const { token } = config;

const str = [timestamp, nonce, token].sort().join('');
const sha1Str = sha1(str);

if (sha1Str === signature) {
  res.send(echostr);   // 校验成功
} else {
  res.end('error');    // 校验失败
}
```

---

## 微信小程序工程

根目录下的 `project.config.json` / `project.private.config.json` 使本仓库成为一个微信开发者工具工程（`appid`: `wxee1bcb68140e5425`）。可直接用微信开发者工具「导入项目」打开本目录。

> `project.private.config.json` 存放本机私有配置，已在 `.gitignore` 中忽略，不会提交到仓库。

---

## 常见问题

**Q：为什么 `WechatVerify/` 里的代码跑不起来 / 找不到模块？**
A：它是独立项目，依赖（如 `sha1`）不在根目录的 `package.json` 中。请先 `cd WechatVerify && npm install`。

**Q：两个服务能同时启动吗？**
A：不能。根应用与 `WechatVerify` 都监听 **3000** 端口，同时启动会端口冲突。请先停止其中一个，或修改端口后再启动。

---

## 安全提示

`WechatVerify/day01/Verify.js` 中的 `token`、`appID`、`appsecret` 为**硬编码的示例凭证**。生产环境请：

- 通过环境变量或密钥管理服务读取，切勿硬编码；
- 及时轮换/作废已公开的密钥。

---

## 许可证

本项目当前未声明开源许可证，默认保留所有权利。如需开源，请补充 `LICENSE` 文件。

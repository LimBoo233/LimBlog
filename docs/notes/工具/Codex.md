# Codex

> [!WARNING]
> 已经完全过时了，之后打算改改，或者彻底删除

## CLI 的安装

**前置**

安装图省事当然是使用 `npm` 了，确保你的电脑里有 [Node.js](https://nodejs.org/)。可以在终端使用 `node --version` 指令检查是否安装，正确显示版本号表示已安装。

ex:

```shell
C:\Users\Megumin>node --version
v22.16.0
```

**安装**

在终端输入：

::: code-group

```bash
npm install -g @openai/codex
```

```bash
brew install --cask codex
```

:::


等安装完成在终端输入 `codex` 指令就可进入使用界面~

指令 `/quit` 退出。

```bash
╭──────────────────────────────────────────────────╮
│ >_ OpenAI Codex (v0.77.0)                        │
│                                                  │
│ model:     gpt-5.2-codex high   /model to change │
│ directory: ~                                     │
╰──────────────────────────────────────────────────╯

  Tip: Start a fresh idea with /new; the previous session stays in history.


› 这里是你输入的地方: /quit 退出

  100% context left
```

## 查看账号状态/登出

命令：

```bash
/status
```

```bash
/log out
```
## 项目初始化

**指令：`/init`**

Codex 会通读当前目录下的项目，并自动生成 `AGENTS.md` 将相关信息总结其中，之后 AI 会把它作为上下文参考。

## 开启一段对话

- **开启新的对话：`/new`**

	新开对话，清除先前对话记录。你可以考虑在每次开启新任务时使用这个命令。

- **压缩对话上下文：`/compact`**

  自动压缩上下文，有助于 AI 更好地理解当前项目结构和需求，并且减少 Token 消耗。

- **撤回：`/undo`**

  撤回上一个更改。

- **恢复先前对话：`/resume`**

  当你重新开启 Codex 时，可以使用这个指令选择回复先前的对话。

## Windows Work 无法连接桌面执行器

Windows 使用 Clash 时，普通聊天和 Cloud Work 正常，但 Local Work 可能提示无法连接桌面执行器，或发送后报 `Hmm...something seems to have gone wrong.`，导致 `@Computer` 无法使用。

在 `%USERPROFILE%\.codex\config.toml` 的 `[features]` 段加入 `respect_system_proxy = true` 后重启，曾成功一次，随后复发。**尚未找到稳定解决方案。可以尝试开启 TUN 模式。**

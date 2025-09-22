<p align="center">
    <a href="https://pocketbase.io" target="_blank" rel="noopener">
        <img src="https://i.imgur.com/5qimnm5.png" alt="PocketBase - 开源后端，一个文件" />
    </a>
</p>

<p align="center">
    <a href="https://github.com/pocketbase/pocketbase/actions/workflows/release.yaml" target="_blank" rel="noopener"><img src="https://github.com/pocketbase/pocketbase/actions/workflows/release.yaml/badge.svg" alt="build" /></a>
    <a href="https://github.com/pocketbase/pocketbase/releases" target="_blank" rel="noopener"><img src="https://img.shields.io/github/release/pocketbase/pocketbase.svg" alt="最新版本" /></a>
    <a href="https://pkg.go.dev/github.com/pocketbase/pocketbase" target="_blank" rel="noopener"><img src="https://godoc.org/github.com/pocketbase/pocketbase?status.svg" alt="Go 包文档" /></a>
</p>

[PocketBase](https://pocketbase.io) 是一个开源的 Go 后端，包含：

- 嵌入式数据库（_SQLite_）支持**实时订阅**
- 内置**文件和用户管理**
- 便捷的**管理仪表板 UI**
- 简单的**REST-ish API**

**有关文档和示例，请访问 https://pocketbase.io/docs。**

> [!WARNING]
> 请注意，PocketBase 仍在积极开发中
> 因此在达到 v1.0.0 之前不能保证完全向后兼容。

## 中文本地化版本

此版本为 PocketBase 的中文本地化版本，包含了完整的简体中文界面翻译。主要改进包括：

- 管理后台界面完整中文化
- API 文档和错误消息中文化
- 邮件模板中文化
- 所有用户界面文本中文化

## API SDK 客户端

与 PocketBase Web API 交互的最简单方法是使用官方 SDK 客户端之一：

- **JavaScript - [pocketbase/js-sdk](https://github.com/pocketbase/js-sdk)** (_浏览器、Node.js、React Native_)
- **Dart - [pocketbase/dart-sdk](https://github.com/pocketbase/dart-sdk)** (_Web、移动、桌面、CLI_)

您也可以查看 https://pocketbase.io/docs/how-to-use/ 中的推荐内容。

## 概览

### 作为独立应用程序使用

您可以从[发布页面](https://github.com/pocketbase/pocketbase/releases)下载适用于您平台的预构建可执行文件。
下载后，解压归档文件并在解压目录中运行 `./pocketbase serve`。

预构建的可执行文件基于 [`examples/base/main.go` 文件](https://github.com/pocketbase/pocketbase/blob/master/examples/base/main.go)，默认启用了 JS VM 插件，允许使用 JavaScript 扩展 PocketBase（_更多详情请参阅[使用 JavaScript 扩展](https://pocketbase.io/docs/js-overview/)_）。

### 作为 Go 框架/工具包使用

PocketBase 作为一个常规的 Go 库包分发，允许您构建自己的自定义应用程序特定业务逻辑，并最终获得一个可移植的可执行文件。

以下是一个最小示例：

0. [安装 Go 1.23+](https://go.dev/doc/install)（_如果尚未安装_）

1. 创建一个新项目目录，在其中创建以下 `main.go` 文件：
    ```go
    package main

    import (
        "log"

        "github.com/pocketbase/pocketbase"
        "github.com/pocketbase/pocketbase/core"
    )

    func main() {
        app := pocketbase.New()

        app.OnServe().BindFunc(func(se *core.ServeEvent) error {
            // 注册新的 "GET /hello" 路由
            se.Router.GET("/hello", func(re *core.RequestEvent) error {
                return re.String(200, "Hello world!")
            })

            return se.Next()
        })

        if err := app.Start(); err != nil {
            log.Fatal(err)
        }
    }
    ```

2. 要初始化依赖项，运行 `go mod init myapp && go mod tidy`。

3. 要启动应用程序，运行 `go run main.go serve`。

4. 要构建静态链接的可执行文件，您可以运行 `CGO_ENABLED=0 go build`，然后通过 `./myapp serve` 启动创建的可执行文件。

_更多详情请参阅[使用 Go 扩展](https://pocketbase.io/docs/go-overview/)。_

### 构建和运行 repo 的 main.go 示例

要构建最小的独立可执行文件，就像发布页面中的预构建文件一样，您可以简单地在 `examples/base` 目录中运行 `go build`：

0. [安装 Go 1.23+](https://go.dev/doc/install)（_如果尚未安装_）
1. 克隆/下载仓库
2. 导航到 `examples/base`
3. 运行 `GOOS=linux GOARCH=amd64 CGO_ENABLED=0 go build`
   （_https://go.dev/doc/install/source#environment_）
4. 通过运行 `./base serve` 启动创建的可执行文件。

请注意，纯 Go SQLite 驱动程序目前支持的构建目标是：

```
darwin  amd64
darwin  arm64
freebsd amd64
freebsd arm64
linux   386
linux   amd64
linux   arm
linux   arm64
linux   ppc64le
linux   riscv64
linux   s390x
windows amd64
windows arm64
```

### 测试

PocketBase 配备了混合的单元测试和集成测试。
要运行它们，请使用标准的 `go test` 命令：

```sh
go test ./...
```

另请参阅[测试指南](http://pocketbase.io/docs/testing)，了解如何编写自己的自定义应用程序测试。

## 安全

如果您发现 PocketBase 中的安全漏洞，请发送电子邮件至 **support at pocketbase.io**。

所有报告都将得到及时处理，并且您将在修复版本说明中获得致谢。

## 贡献

PocketBase 是一个基于 [MIT 许可证](LICENSE.md) 的免费开源项目。
您可以自由地做任何想做的事情，甚至将其作为付费服务提供。

您可以通过以下方式帮助继续开发：

- [为源代码做贡献](CONTRIBUTING.md)
- [建议新功能和报告问题](https://github.com/pocketbase/pocketbase/issues)

欢迎提交新的 OAuth2 提供商、错误修复、代码优化和文档改进的 PR。

但请避免在未事先讨论实现细节的情况下为_新功能_创建 PR。
PocketBase 有一个[路线图](https://github.com/orgs/pocketbase/projects/2)，我尝试按特定顺序处理问题，这样的 PR 经常在没有计划的情况下出现，并导致繁琐的来回沟通。

如果我关闭了您的 PR，请不要感到沮丧，即使它执行良好且经过测试。这并不意味着它永远不会被合并。
稍后我们总是可以参考它，并/或在处理该问题时采用您的实现片段（不用担心，您将在发布说明中获得致谢）。
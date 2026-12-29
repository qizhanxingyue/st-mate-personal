# 来源及修改说明

本仓库为个人自用构建，非上游发布。仅限账号本人使用，不公开分发。保留原作者署名。仓库的私有状态不代表代码所有权转移。

- 主扩展和主题素材来自砚台（Ayan Atelier）的 [st-mate 1.1.37](https://github.com/ayan-atelier/st-mate/tree/a64800206fdd5134467ab75430a7803ff1862b05)。原说明保存在 source/UPSTREAM.md，仅作参考。安装本版时以根目录 README 为准。
- 独立统计组件来自 [Context Lens 1.0.4](https://github.com/ayan-atelier/st-context-lens/tree/67a8a2f20abe646b207aed871b8d87a399871c06)，Copyright © 2026 Ayan Atelier。沿用上游 [AGPL-3.0-or-later 许可说明](source/lens/LICENSE) 和 [完整许可文本](https://www.gnu.org/licenses/agpl-3.0.html)。修改后的源码放在 source/lens，单独动态导入，默认不与外部查看器同时工作。
- 私人修改日期 2026-12-29。主扩展调整了打包、启动任务调度、配套组件加载和版本页，并修正预设拖动退出路径。查看器调整了启动方式、显示提示和生成事件的统计时机，日常统计不主动请求分词服务。手动预检保留宿主分词路径。
- 生成物位于 dist，入口由 manifest.json 指定。源码及构建依赖版本一并保留。仓库不需要 CI、远程构建服务或其他账号的密钥。

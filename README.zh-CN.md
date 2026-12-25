<img src="./media/logo.png" width="100" alt="趴在绿书上的小狐狸">

# 知识小岛

[English](README.md) · 桌面版 1.0.0 · Obsidian 1.16.2+ · cyr

打开 Obsidian，继续上次没写完的笔记。也可以拆开小岛来信，看看几个月前的自己在想什么。

![春日首页](./media/home.png)

## 第一次登岛

先预览目录优先、伙伴优先和笔记优先三种布局。登岛后，首页会收起布局选择器。想更换时，打开「自定义 → 预览与更换布局」。

![登岛时预览布局](./media/guide.png)

选几个常用目录或笔记，把它们放在首页。点头像可以从 12 位伙伴里选一位。走进「伙伴小屋」，和狐狸打个招呼，一起读一篇旧笔记。

![狐狸的伙伴小屋](./media/room.png)

## 给过去和今天各留一点时间

「小岛来信」会从一段时间没编辑过的笔记中选出一篇。可以限定目录和间隔天数，正文摘录默认关闭。想记下新想法时，用「随手记」写进今天的日记。四季封面可以自动变化，也可以固定在喜欢的季节和时段。

![拆开一封小岛来信](./media/post.png)

## 手动安装

关闭 Obsidian，把 main.js、styles.css 和 manifest.json 放在目标库的 `.obsidian/plugins/knowledge-island-home/`，重新打开后在第三方插件中启用 Knowledge Island Home。在命令面板搜索「打开知识小岛」。更新时请保留 data.json。

## 数据和兼容性

插件在本地索引路径与时间，把偏好、来信记录和伙伴进度保存在插件数据中。部分功能会读取笔记正文，例如来信摘录。收集和日记操作会写入 Markdown 文件，请先核对日记目录和模板。库同步服务也可能同步插件数据。

已在 macOS 的 Obsidian 1.16.2 桌面端测试。此版本仅支持桌面端。截图由浏览器加载插件界面和虚构笔记生成，主题可能影响实际外观。

源码使用原生 JavaScript 和 CSS，无需构建。可执行 `node --check main.js` 检查语法。执行 `node test.cjs` 运行回归测试。

## 许可

作者为 cyr。代码采用 [MIT 许可](LICENSE)。插画和 Logo 仅可随知识小岛插件使用与分发，详见[美术素材条款](ARTWORK.md)和[第三方声明](THIRD_PARTY_NOTICES.md)。

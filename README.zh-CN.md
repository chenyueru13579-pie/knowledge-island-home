<img src="./media/logo.png" width="100" alt="趴在书上的小狐狸">

# 知识小岛 · Knowledge Island Home

[English](README.md) · Obsidian 桌面端 1.16.2+ · cyr

动森玩多了，我给 Obsidian 里的文件夹也安排了岛民。

原本只是想做个首页，点一下就能打开手头的项目。做到一半，我开始认真纠结一件事。小狗见到人，怎么也该吐个舌头吧？

[在 Obsidian 里打开插件页](https://obsidian.md/plugins?id=knowledge-island-home) · [中文使用指南](GUIDE.zh-CN.md)

![春天的知识小岛，六个常用目录各有一位动物伙伴](./media/home.png)

## 后来小狗学会了吐舌头

第一版做完，我的原话是「怎么感觉全都是眨眼呢？」

试过让它们歪一下头。结果有几只小动物一动，脖子那儿就开始闪。我都准备算了，眨眼就眨眼吧。

还是没忍住，又改了几轮。现在你把鼠标挪到小狗脸上试试。然后去逗逗猫，看它什么态度。

![在伙伴小屋找狐狸一起读笔记](./media/room.png)

点首页的动物头像，可以从 12 只小动物里挑一个来陪你。去「伙伴小屋」打个招呼，或者一起读篇笔记，就算见过一面了。隔几个月再回来，相伴的天数也还在。

## 今天的信，可能是半年前的你写的

有些笔记，写完的那天我就给它分好了类。至于下次什么时候再打开……这就很难说了。

所以岛上有个邮局。默认情况下，伙伴每天会从至少 30 天没改过的笔记里挑一篇，寄到首页。想只收读书笔记，就在「小岛来信 → 回顾设置」里选中读书的文件夹。正文摘录默认关闭。

![拆开狐狸寄来的信，点一下就能回到原笔记](./media/post.png)

## 第一次登岛

在 Obsidian 桌面端打开「设置 → 第三方插件 → 浏览」，搜索 **Knowledge Island Home**，安装并启用。在命令面板里搜「打开知识小岛」。

我自己的库选了「笔记优先」，打开就能接着写。你也可以把目录放前面，或者选「伙伴优先」，让小动物们从卡片上探出头来。

![登岛时可以预览三种首页布局](./media/guide.png)

选好以后，首页就把这排选项收起来了。想换的时候，去「自定义 → 预览与更换布局」。封面会跟着季节和昼夜变化。喜欢冬天的夜景，也可以把小岛留在那个晚上。

<details>
<summary>手动安装或从旧版升级</summary>

从 [GitHub Releases](https://github.com/chenyueru13579-pie/knowledge-island-home/releases/latest) 下载 `main.js`、`styles.css` 和 `manifest.json`。关闭 Obsidian，把三个文件放进目标库的 `.obsidian/plugins/knowledge-island-home/`，重新打开后启用插件。升级时保留 `data.json`。

</details>

## 数据和兼容性

插件在本地索引路径与时间，把偏好、来信记录和伙伴进度保存在插件数据中。部分功能会读取笔记正文，例如来信摘录。收集和日记操作会写入 Markdown 文件，请先核对日记目录和模板。库同步服务也可能同步插件数据。

已在 macOS 的 Obsidian 1.16.2 桌面端测试。此版本仅支持桌面端。截图由浏览器加载插件界面和虚构笔记生成，主题可能影响实际外观。

源码使用原生 JavaScript 和 CSS，无需构建。可执行 `node --check main.js` 检查语法。执行 `node test.cjs` 运行回归测试。

## 许可

作者为 cyr。代码采用 [MIT 许可](LICENSE)。插画和 Logo 仅可随知识小岛插件使用与分发，详见[美术素材条款](ARTWORK.md)和[第三方声明](THIRD_PARTY_NOTICES.md)。

灵感来自《动物森友会》。这是个人独立开发的 Obsidian 插件，与任天堂无关。

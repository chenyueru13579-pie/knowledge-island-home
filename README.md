<img src="./media/logo.png" width="100" alt="A fox peeking over a book">

# Knowledge Island Home

[简体中文](README.zh-CN.md) · Obsidian desktop 1.16.2+ · cyr

I blame *Animal Crossing* for the fact that my Obsidian folders now have residents.

All I wanted was a home page with shortcuts to the projects I was working on. Somewhere along the way, I found myself wondering why the dog was blinking at me exactly like the fox.

[Open in Obsidian](https://obsidian.md/plugins?id=knowledge-island-home) · [Installation](#moving-in)

![A winter evening on the island, with six companions looking after six folders](./media/en.png)

## The dog can stick out its tongue now

In the first version, all twelve animals blinked. I tried giving a few of them a little head tilt, but their necks started flickering. For a while I figured I could live with the blinking.

Apparently I couldn't. Hover over the dog to see where I landed. Then try the cat.

![Visiting the fox in the companion cottage](./media/enroom.png)

Click a portrait to choose who looks after that note or folder. Open **Companions** to say hello or read a note together. Each companion remembers how many days you've visited. Come back in six months and the count will still be there.

## Mail from a past version of you

I'm pretty good at filing a note in exactly the right folder and then never opening that folder again.

That's what the island post office is for. Each day, a companion picks out a note you haven't edited in at least 30 days and delivers it to your home page. You can change the interval or limit deliveries to a folder you want to revisit. Excerpts are off by default.

## Moving in

In Obsidian, go to **Settings → Community plugins → Browse**, search for **Knowledge Island Home**, then install and enable it. Run **Open home** from the command palette.

I keep recent notes at the top of my own vault so I can pick up where I left off. You can also put folders first or give the animals the best spot. Preview all three layouts during setup and switch later under **Customize → Change layout**.

The cover follows the seasons and the time of day. You can also leave it on a snowy winter evening all year round.

<details>
<summary>Manual installation and updates</summary>

Download `main.js`, `styles.css` and `manifest.json` from the [latest release](https://github.com/chenyueru13579-pie/knowledge-island-home/releases/latest). Close Obsidian, put all three files in `.obsidian/plugins/knowledge-island-home/` inside your vault, then restart Obsidian and enable the plugin. Keep `data.json` when updating.

</details>

## Privacy and compatibility

The plugin works locally. It indexes paths and dates, stores preferences and companion progress in plugin data, and reads note text for features such as optional mail previews. Journal and capture actions write Markdown files. Check the journal folder and template before writing. Vault sync can also sync plugin data.

Desktop only. Tested on macOS with Obsidian 1.16.2. Screenshots use fictional notes and a browser rendering of the plugin. The Obsidian theme may affect appearance.

## Source

Plain JavaScript and CSS. No build step. Run `node --check main.js` for a syntax check. Run `node test.cjs` for regression tests.

## License

Created by cyr. Code is licensed under [MIT](LICENSE). Illustrations and the logo may only be used and distributed with Knowledge Island Home. See the [artwork terms](ARTWORK.md) and [third-party notices](THIRD_PARTY_NOTICES.md).

Inspired by *Animal Crossing*. This is an independent Obsidian plugin with no affiliation to Nintendo.

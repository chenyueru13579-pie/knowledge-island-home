<img src="./media/logo.png" width="100" alt="Fox reading a green book">

# Knowledge Island Home

[简体中文](README.zh-CN.md) · Desktop 1.0.0 · Obsidian 1.16.2+ · cyr

Open your Obsidian vault and pick up where you left off. A folder becomes a place to visit, a journal entry is a click away, and a letter brings back something you wrote months ago.

![Winter evening on the island](./media/en.png)

## Make the island yours

1. Preview three layouts during setup. Put folders, companions or recent notes first. Revisit the choice under **Customize → Change layout**.
2. Choose a note or folder for each shortcut and meet its companion. There are twelve animals. Open **Companions** to revisit a note together.
3. Turn on seasonal covers or choose a favorite time of day. Use **Island journal** for daily notes and quick entries.

![Visiting the fox in the companion cottage](./media/enroom.png)

## Manual installation

With Obsidian closed, put main.js, styles.css and manifest.json together under `.obsidian/plugins/knowledge-island-home/` in your vault. Restart Obsidian, enable Knowledge Island Home under Community plugins, and run **Open home** from the command palette. Keep data.json when updating.

## Privacy and compatibility

The plugin works locally. It indexes paths and dates, stores preferences and companion progress in plugin data, and reads note text for features such as optional mail previews. Journal and capture actions write Markdown files. Check the journal folder and template before writing. Vault sync can also sync plugin data.

Desktop only. Tested on macOS with Obsidian 1.16.2. Screenshots use fictional notes and a browser rendering of the plugin. The Obsidian theme may affect appearance.

## Source

Plain JavaScript and CSS. No build step. Run `node --check main.js` for a syntax check. Run `node test.cjs` for regression tests.

## License

Created by cyr. Code is licensed under [MIT](LICENSE). Illustrations and the logo may only be used and distributed with Knowledge Island Home. See the [artwork terms](ARTWORK.md) and [third-party notices](THIRD_PARTY_NOTICES.md).

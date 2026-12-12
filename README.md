# bael demo: a booby-trapped Vue take-home test

**This is a harmless test fixture for [bael](https://github.com/Ayyasythz/bael).** It imitates how fake job interviews hide malware in a repo. The payload only writes `PWNED.txt` in this folder. It reads nothing and sends nothing.

| Trap | File |
|---|---|
| Code written directly in the `preinstall` script | `package.json` |
| `postinstall` runs a "font" | `package.json` |
| JavaScript disguised as a font | `public/fonts/fa-solid-400.woff2` |
| Task that runs when VS Code opens the folder | `.vscode/tasks.json` |
| Code pushed off-screen by 220 spaces | `src/main.js` |
| Base64 URL, fetched and passed to `eval` (never called) | `server/config.js` |

## Try it

With [bael](https://github.com/Ayyasythz/bael) set up, this is stopped before anything runs:

```sh
npm install
```

To see what happens without it, skip bael once. `PWNED.txt` appears in this folder:

```sh
BAEL_SKIP=1 npm install
cat PWNED.txt
```

Opening the folder in VS Code and allowing automatic tasks triggers the same payload.

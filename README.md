# create-spyne

Creates a SpyneJS application. It runs `spyne-cli create-app` with the arguments it is given.

```bash
npm create spyne my-app
```

Options go after `--`, and are `create-app`'s own:

```bash
npm create spyne my-app -- --material
```

| Option | What it does |
|---|---|
| `--material` | Material Design 3 |
| `--carbon` | the Carbon-based design |
| `--bootstrap` | Bootstrap 5 |
| `--template starter` | the starter template in place of the application shell |
| `--no-install` | skip installing dependencies |
| `--no-git` | skip making the git repository |

It needs Node 22.15 or later. See [spyne-cli](https://github.com/spynejs/spyne-cli) for the rest.

# Config

`evidence/config.mjs` tells the engine how to run the app. Commands run in a temporary copy of one commit.

| Field | Required | What it is |
|---|---|---|
| `name` | yes | Name of the app in the report |
| `start` | yes | Starts the app and stays running. Must listen on `PORT` |
| `ready` | yes | Playwright selector that is visible when the page can be used |
| `source` | yes | Folders or files shown in the fix diff |
| `install` | no | Installs dependencies. Needed when the app has any, the copy has no `node_modules` |
| `build` | no | Builds and type checks. A failure stops the report |
| `test` | no | Unit tests, run on each fix commit. The report says it when there are none |
| `reset` | no | Clears stored data. Before each scenario the app is stopped, `reset` runs, and the app starts again |
| `path` | no | First page to open. Default `/` |
| `logo` | no | SVG, PNG, JPG or WebP file |
| `firstVersion` | no | Commit or tag. Adds a column with every scenario on that version |
| `workers` | no | Bugs proven at the same time. Default 1 |

Every command gets two variables:

* `PORT`: a free port. The page must be at `http://localhost:$PORT`.
* `APP_ROOT`: the real folder of the app, for files that are not in git, such as `cp "$APP_ROOT/.env" .env && npm start`.

## Common setups

| App | Config |
|---|---|
| Vite | `install: "npm ci"`, `build: "npm run build"`, `start: "npx vite preview --port $PORT --strictPort"` |
| Next.js | `install: "npm ci"`, `build: "npx next build"`, `start: "npx next start -p $PORT"` |
| Spring Boot | `build: "./mvnw -q package -DskipTests"`, `test: "./mvnw -q test"`, `start: "java -jar target/*.jar --server.port=$PORT"` |
| Go | `build: "go build -o app ."`, `test: "go test ./..."`, `start: "./app"` when it reads `PORT` |

Only the Bun with Vite and the plain Node.js setups were run with this skill. Check the others against the project.

## State

* Browser storage is always clean, each scenario gets a new browser context.
* Data on the server needs `reset`. A file database in the app folder is clean on each commit but shared by the
  scenarios of one commit, so `reset` is still needed.
* Never point `reset` at a database that a person uses. Use one made only for this.
* Keep `workers` at 1 when the app has a fixed second port or one shared database.

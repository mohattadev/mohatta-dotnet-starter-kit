# Commit messages

When you write a commit message, follow this format. Base it on the staged changes. If nothing is staged, say so and do not run git add. Do not run git commit. Show the message and let me commit.

Format: `type(scope): description`

## Types

| Type     | Use for                                                                                                                                                                   | Example                                          |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| feat     | A new feature or behavior                                                                                                                                                 | `feat(email): add SMTP sender`                   |
| fix      | A bug fix                                                                                                                                                                 | `fix(payment): correct total rounding`           |
| docs     | Documentation only                                                                                                                                                        | `docs: fix typo in README`                       |
| style    | Formatting only, no behavior change: whitespace, indentation, running the formatter. Not CSS or visual changes                                                            | `style: apply dotnet format`                     |
| refactor | A code change that is not a feature or a fix                                                                                                                              | `refactor(storage): extract signed link builder` |
| perf     | A change that makes it faster or lighter                                                                                                                                  | `perf(caching): cache the product list`          |
| test     | Adding or changing tests only                                                                                                                                             | `test(auth): add token expiry tests`             |
| build    | Build system, .csproj, Directory.Build.props, Dockerfile, packaging. Not library upgrades (chore(deps)) and not pipelines (ci). A project added for a new feature is feat | `build: target .NET 10`                          |
| ci       | Pipelines and automation                                                                                                                                                  | `ci: run the template smoke test`                |
| chore    | Other upkeep: library upgrades, agent files                                                                                                                               | `chore(deps): upgrade Serilog to 4`              |
| revert   | Undo an earlier commit                                                                                                                                                    | `revert: feat(email): add SMTP sender`           |

## Scopes

Use the scope of the feature. Leave the scope out when the change touches many parts. A screen of one feature uses that feature's scope.

| Scope         | Covers                                                       |
| ------------- | ------------------------------------------------------------ |
| auth          | Sign-in, login page, tokens, roles, permissions              |
| user          | Users, profiles, user management screens                     |
| email         | The email channel: SMTP, sender, email templates             |
| notification  | What to notify and who: push, in-app, triggers               |
| payment       | Payment providers, invoices                                  |
| storage       | File upload and download, signed links                       |
| messaging     | Events, outbox, message queues                               |
| scheduling    | Scheduled and background jobs                                |
| reporting     | Reports and read-only views                                  |
| caching       | Cache setup and invalidation                                 |
| ai            | The AI integration in the product (Ollama, Bedrock)          |
| observability | Logging, metrics, tracing                                    |
| ui            | Shared UI only: layout, theme, navigation, shared components |
| infra         | Docker, Aspire, Terraform, deployment                        |
| ci            | Pipelines, the template smoke test                           |
| template      | The dotnet new template and NuGet packing                    |
| workshop      | The step-by-step labs in workshop/                           |
| deps          | Library upgrades                                             |
| agent         | Rules, skills and AGENTS.md for coding agents                |

## Description

- Imperative: "add", not "added"
- Lowercase, no full stop, about 50 characters
- Do not repeat the type or the scope in the description. Write `feat(email): add SMTP sender`, not `feat(email): add email sender`

## Rules

- One type per commit. If two types fit, split the commit and give one message for each part.
- Add ! before the colon for a breaking change.
- Library upgrades: chore(deps)
- Visual changes to shared UI: feat(ui), fix(ui), refactor(ui)
- Agent files (rules, skills, CLAUDE.md, AGENTS.md): chore(agent)

## Breaking changes

A change is breaking when someone using the kit must change their code, config or data after it. Add ! before the colon and a BREAKING CHANGE: footer that says what to change.

Breaking:

- An API route, request or response field is removed, renamed or changes type
- A database migration drops or renames a column or table
- A setting or environment variable is renamed or removed
- A dotnet new template parameter is renamed or removed
- A feature is removed, or a default behavior changes
- The target .NET version is raised

Not breaking: a new optional field, a new endpoint, a refactor that keeps the behavior.

## Bad examples

| Bad                          | Problem                               | Good                                   |
| ---------------------------- | ------------------------------------- | -------------------------------------- |
| `fix: update files`          | Says nothing about the change         | `fix(email): retry a failed SMTP send` |
| `feat(ui): Added dark mode.` | Past tense, capital letter, full stop | `feat(ui): add dark mode`              |
| `fix: typo in README`        | A docs change is not a fix            | `docs: fix typo in README`             |

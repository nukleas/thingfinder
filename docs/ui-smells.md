# Copy and output smells

Adapted from "LLM UI Smells & How to Avoid Them" by birep:
https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb

Thingfinder has no web UI. It is a CLI, a Node library, and an MCP server for finding and downloading 3D model files. These rules cover words a person, or an agent calling the tools, actually reads.

## Rule

Every sentence should report a result, name a real choice, or give the next command. If a line only sounds impressive, or only narrates GraphQL, Cloudflare, the registry, or the solver, cut it.

## Where this applies

Apply this when editing:

- Commander help and option text in `src/commands/` (`search`, `download`, `config`)
- Messages from `src/logger.ts`, `src/ui/` (table, prompts, spinner, progress), and `src/errors.ts`
- Errors thrown from `src/providers/`, `src/download/`, `src/http/`, and `src/lib/`
- MCP tool titles and parameter descriptions in `src/mcp/server.ts` (agents repeat these)
- `README.md` and other pages a user reads to install, search, or configure

Code comments and `CLAUDE.md` are for contributors. This checklist is for text that leaves the process.

## Checklist

### 1. Talk about the task, not the stack

The reader wants a model file in a directory. They know site names (Printables, Thingiverse, Thangs) and file types (`stl`, `3mf`).

- Say "source", "model", "file", and "format". Help text already says "source". Keep that word in errors and prompts. "Provider", "registry", and "browse-only" are code terms.
- On failure, name the site and the next step: `Printables search failed` or `Set a Thingiverse key: thingfinder config set thingiverse.apiKey <key>`.
- Keep a config key or flag when they must type it (`flaresolverr.url`, `cfClearance`, `--format stl`). Drop the tour around it: challenge pages, solver IPs, "backing off", a bare `GraphQL error`, or an HTTP reason phrase with no action.
- `Rate limited. Retry after 30s` is the whole rate-limit line, unless they must change a setting to proceed.
- README setup stays a URL, a command, and a key name. Skip "built with", "no mocks", and how `HttpClient` works.

### 2. Literal copy, no slogans

Thingfinder is a search command. Describe the command.

- Skip Elevate, Supercharge, Unleash, Seamless, Empower, and "not just X, it's Y".
- One factual line is enough. Skip stacked taglines ("terminal-native", "no browser needed", "works out of the box", "run instantly").
- Do not restate a flag in the sentence under it. If `--all` means download every matching file, the next line should add a different fact (the directory, the formats, a skip).
- An empty result names what is missing (`No API key for Cults3D`, `No results found.`).
- Contributor thanks can stay warm. Feature text stays plain.

### 3. No decorative emoji

- No emoji in help, prompts, table headers, README headings, or bullets.
- `logger.warn` and `logger.error` may keep one mark (`⚠`, `✖`) so a warning is distinct from a failure. Do not add a second mark, a checkmark on ordinary success, or emoji inside the message.
- Ora spinners and the progress bar run only while a request or a download is in flight. A finished search is the results table.

### 4. Status only when it can be false

- Do not print LIVE, SYNCED, READY, or VERIFIED. A configured source is the normal case: list the name, and skip the badge.
- `list_sources` may return `available: false` when a key or solver URL is missing. That is a real exception. Do not add a field that is true on every row.
- Do not invent measurements. Meta-search hits have no like or download counts. Leave those cells blank. A printed `0` reads as a real count.
- Progress text is the filename and the bytes transferred. Do not animate a bar for a step that already finished.

## Before you add a string

1. Read it as someone who ran `thingfinder search vase` and has not opened the repo.
2. Delete any clause that names an internal type, a protocol, or a slogan.
3. Keep the next action: a flag, a config key, or the path that was written.
4. If the help line or the table already shows the fact, do not repeat it underneath.

# MCP server

Project Mommy MCP lets AI apps such as Claude, Cursor and Codex work with your game through Project Mommy: read the environment reference, inspect the live game, run Luau, read the console, and use the executor workspace.

## How it works

- `madium-mcp.exe` is a standalone [Model Context Protocol](https://modelcontextprotocol.io) server. Your AI app starts it and talks to it over stdio.
- It connects to the Project Mommy desktop app through the `\\.\pipe\madium-mcp-bridge` pipe. Project Mommy stays the only owner of the module pipe, so the AI never talks to the game directly and Project Mommy's own console keeps working.
- The environment reference (every library and function on these pages) and the UI library catalog are bundled into the server, so those tools work even with no game client open.
- Runtime tools work once Project Mommy reports a connected client. The server keeps retrying the bridge while Project Mommy starts, so starting your AI app first is fine.

## Setting it up

1. Open Project Mommy, then **Settings → MCP server**.
2. Click **Download** to install the server.
3. Under **AI apps**, click **Set up** next to each app you use, or **Set up N found** for every app Project Mommy found on your PC. Project Mommy writes a `madium` entry into that app's MCP config and keeps a backup of the file. **Remove** takes the entry out again.
4. Restart the AI app so it picks up the new server.

Apps Project Mommy can set up for you (`~` is your user folder, `%APPDATA%` is `AppData\Roaming`):

| App | Config file | Entry |
| --- | --- | --- |
| Claude Desktop | `%APPDATA%\Claude\claude_desktop_config.json` | `mcpServers.madium` |
| Claude Code | `~\.claude.json` | `mcpServers.madium` |
| Cursor | `~\.cursor\mcp.json` | `mcpServers.madium` |
| Codex | `~\.codex\config.toml` | `[mcp_servers.madium]` |
| VS Code (Copilot agent mode) | `%APPDATA%\Code\User\mcp.json` | `servers.madium` |
| Gemini CLI | `~\.gemini\settings.json` | `mcpServers.madium` |
| Windsurf | `~\.codeium\windsurf\mcp_config.json` | `mcpServers.madium` |
| OpenCode | `~\.config\opencode\opencode.json` | `mcp.servers.madium` |

### Other apps

For any other MCP client, open **Another app? Set it up by hand** on the MCP server page and copy the entry. It holds the exact paths on your PC. The JSON form:

```json
{
  "mcpServers": {
    "madium": {
      "command": "C:\\path\\to\\madium-mcp.exe",
      "args": ["--config", "C:\\path\\to\\mcp-config.json"]
    }
  }
}
```

The TOML form, for Codex:

```toml
[mcp_servers.madium]
command = "C:\\path\\to\\madium-mcp.exe"
args = ["--config", "C:\\path\\to\\mcp-config.json"]
startup_timeout_sec = 20
```

## Status

The top of the MCP server page shows live status, updated every few seconds:

- **Bridge**: whether Project Mommy is listening for MCP servers.
- **AI apps**: AI sessions connected to Project Mommy. Every chat or agent session starts its own copy of the server, so one app with several sessions open counts each session.
- **Game clients**: game clients with Project Mommy attached.

## Several game clients

With more than one game client attached, runtime tools need to know which one to use. The AI calls `select_client` with a PID, and later calls without a `pid` go to that client. If that client closes, the choice is cleared and calls fail instead of moving to another client. Any runtime tool also accepts an explicit `pid`.

## Permissions

Each runtime tool needs one permission. Turn them on or off under **What AI apps can do**, or pick a preset:

| Preset | Permissions |
| --- | --- |
| Look only | View game, Read console |
| Scripting | View game, Read console, Run code, Use files |
| Everything | All six |

| Permission | Config key | Allows |
| --- | --- | --- |
| View game | `runtime_inspect` | Status, client info, instances, UI, remotes, scripts, decompiling, bytecode, GC, actors, connections, globals |
| Read console | `logs` | Recent game output (`tail_console`) |
| Run code | `runtime_execute` | `execute_luau`, `eval_luau`, `run_executor_file` |
| Use files | `runtime_files` | Listing, reading and writing workspace files; `install_ui_library` |
| Change settings | `runtime_settings` | `set_runtime_setting` |
| Control the game | `runtime_input` | `send_input`, `click_gui_button`, `type_into_textbox` |

Reference tools (environment API and UI catalog) and `select_client` need no permission. A tool whose permission is off fails with `Permission '<key>' is disabled in config.json`.

## Connection options

**Connection options** on the same page sets the module options the MCP server sends to clients:

| Setting | Key | Default |
| --- | --- | --- |
| Share output | `RedirectOutput` | On |
| In-game UI | `InternalUIEnabled` | On |
| Anti-AFK | `AntiAfkEnabled` | On |
| Extra network support | `RakNetEnabled` | Off |

## Tools

38 tools. The **Permission** column is what must be on for the tool to run.

### Reference

| Tool | Permission | What it does |
| --- | --- | --- |
| `list_environment_libraries` | none | Libraries and function counts in the bundled reference |
| `get_environment_library` | none | Every function in one library, with syntax, aliases, notes and examples |
| `get_environment_function` | none | One function's full reference entry |
| `search_environment_api` | none | Search names, aliases, signatures, descriptions and notes |
| `list_ui_libraries` | none | The bundled UI library catalog |
| `search_ui_libraries` | none | Search UI libraries and variants |
| `get_ui_library` | none | One UI library with sources, docs, license, features and variants |

### Clients and status

| Tool | Permission | What it does |
| --- | --- | --- |
| `runtime_status` | View game | Bridge, connected clients, settings, console count, last error |
| `list_runtime_clients` | View game | Every connected client |
| `select_client` | none | Choose the client that calls without a `pid` go to; omit `pid` to clear |
| `get_client_info` | View game | Game, place, server, player, character, FPS, ping, memory, display, input, locale, streaming and object counts. Measures FPS for 0.35 s by default; `sample_seconds: 0` skips it |

### Running code

| Tool | Permission | What it does |
| --- | --- | --- |
| `execute_luau` | Run code | Run Luau. Returned values come back as JSON; Instances include a path and a `ref` usable as `path` in other tools. Errors and timeouts fail the call with the message and traceback |
| `eval_luau` | Run code | Evaluate one expression and return its value |
| `run_executor_file` | Run code | Load and run a workspace file with captured values and errors |
| `tail_console` | Read console | Recent console output, including table payloads |

### Inspecting the game

| Tool | Permission | What it does |
| --- | --- | --- |
| `scan_runtime_capabilities` | View game | Which bundled globals exist in the connected environment |
| `inspect_environment_function` | View game | Type, `debug.info`, `getfenv`, identity and executor-closure checks for a live function |
| `search_globals` | View game | Search executor globals and namespaces |
| `search_instances` | View game | Find instances by name and class, returning full paths |
| `inspect_instance` | View game | Class, parent, children, attributes and common properties |
| `get_descendants_tree` | View game | A bounded subtree with an explicit node limit |
| `inspect_visible_ui` | View game | Visible GUI objects with text, geometry, z-index and interaction flags |
| `list_remotes` | View game | RemoteEvents and RemoteFunctions with paths and totals; no hooks are attached |
| `search_runtime_scripts` | View game | Find live scripts by name or path |
| `decompile_script` | View game | Decompile a live script, bounded |
| `inspect_script_bytecode` | View game | Bytecode size, hash and an optional Base64 prefix |
| `search_gc` | View game | Search `getgc` by function name/source or table keys |
| `list_actors` | View game | Actor states, thread status and the current Actor |
| `inspect_connections` | View game | Callbacks connected to one signal of an instance |
| `probe_callback_context` | View game | Coroutine, `debug.info`, `getfenv`, traceback and error-identity checks inside callbacks |

### Files

| Tool | Permission | What it does |
| --- | --- | --- |
| `list_executor_files` | Use files | List workspace files through `listfiles` |
| `read_executor_file` | Use files | Read a workspace file, bounded |
| `write_executor_file` | Use files | Write or append a workspace file |
| `install_ui_library` | Use files | Download a cataloged UI library into the workspace without running it |

### Input and settings

| Tool | Permission | What it does |
| --- | --- | --- |
| `send_input` | Control the game | One keyboard or mouse action |
| `click_gui_button` | Control the game | Activate a GuiButton by path, falling back to a centred click |
| `type_into_textbox` | Control the game | Focus a TextBox, type, and optionally submit |
| `set_runtime_setting` | Change settings | Set one module setting |

## Config file

The setup step passes `--config` with Project Mommy's config file, which the MCP server page writes for you. To run the server by hand, the file is JSON:

```json
{
  "permissions": { "runtime_inspect": true, "logs": true, "runtime_execute": true },
  "settings": { "RedirectOutput": true },
  "pipe": { "enabled": true },
  "active_pid": null,
  "max_source_bytes": 2097152,
  "max_read_bytes": 2097152,
  "command_timeout": 120
}
```

- Permissions and settings left out keep their defaults; a value that isn't `true` counts as off.
- `max_source_bytes` and `max_read_bytes` cap code sent and files read (2 MB each by default). `command_timeout` is in seconds.
- Without `--config`, the server reads `MADIUM_MCP_CONFIG`, then `config.json` next to the executable.

Command-line options:

| Option | Effect |
| --- | --- |
| `--config PATH` | Load this config file |
| `--no-pipe` | Start only the reference and catalog tools, without connecting to Project Mommy |
| `--describe` | Print the tool and resource catalog, then exit |

# Directory watcher

A Windows directory monitor that reports file changes through signal properties.

## Function index

| Function | Summary |
| --- | --- |
| [`DirectoryWatcher.Destroy`](#directorywatcher-destroy) | DirectoryWatcher.Destroy stops the watcher. |
| [`DirectoryWatcher.new`](#directorywatcher-new) | DirectoryWatcher.new starts monitoring path and returns a watcher with change, creation, deletion, rename, and overflow signals. |

## `DirectoryWatcher.Destroy`

### Description

DirectoryWatcher.Destroy stops the watcher. Its signals stop firing.

### Syntax

```luau
DirectoryWatcher.Destroy() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called on something other than a DirectoryWatcher.

### Notes

Destroy watchers you no longer need: each one keeps a Windows change notification open on its folder.

### Example

```luau
local watcher = DirectoryWatcher.new("docs")
watcher.OnCreated:Connect(print)

task.wait(10)
watcher:Destroy()
```

## `DirectoryWatcher.new`

### Description

DirectoryWatcher.new starts monitoring path and returns a watcher with change, creation, deletion, rename, and overflow signals. recursive defaults to true.

### Syntax

```luau
DirectoryWatcher.new(path: string, recursive?: boolean) -> DirectoryWatcher
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |
| `recursive` | `boolean?` | Whether changes in child directories are watched. Defaults to true. |

### Returns

Returns `DirectoryWatcher`.

### Errors

Raises an error when path is invalid, outside the workspace, or cannot be watched by the operating system.

### Notes

Watcher events are delivered asynchronously. Disconnect listeners when the watcher is no longer needed.

### Example

```luau
makefolder("watcher-demo")
local watcher = DirectoryWatcher.new("watcher-demo", true)

watcher.OnCreated:Connect(function(path)
    print(path) -- expected: path ending in "created.txt"
end)

writefile("watcher-demo/created.txt", "created")
```

## `DirectoryWatcher` properties and events

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| `Path` | `string` | Read-only | Watched path. |
| `Recursive` | `boolean` | Read/write | Whether subdirectories are watched. |
| `OnChanged` | `MadiumSignal` | Read-only | Fires when file contents change. |
| `OnCreated` | `MadiumSignal` | Read-only | Fires when a file or directory is created. |
| `OnDeleted` | `MadiumSignal` | Read-only | Fires when a file or directory is deleted. |
| `OnRenamed` | `MadiumSignal` | Read-only | Fires when a file or directory is renamed. |
| `OnOverflow` | `MadiumSignal` | Read-only | Fires when Windows reports a watcher-buffer overflow. |

# Filesystem

Functions that read, write, list, and remove files inside the executor workspace.

## Function index

| Function | Summary |
| --- | --- |
| [`appendfile`](#appendfile) | appendfile appends to a file in the workspace folder. |
| [`appendfileasync`](#appendfileasync) | appendfileasync appends to a file in the workspace folder asynchronously. |
| [`delfile`](#delfile) | delfile deletes a file. |
| [`delfolder`](#delfolder) | delfolder deletes a folder. |
| [`dofile`](#dofile) | dofile loads a workspace file as a chunk, runs it with the given arguments, and returns everything it returns. |
| [`getcustomasset`](#getcustomasset) | getcustomasset returns a content string referring to an asset in the workspace folder. |
| [`getfilesize`](#getfilesize) | getfilesize returns the size of a workspace file in bytes. |
| [`isfile`](#isfile) | isfile returns true if the path refers to a file. |
| [`isfolder`](#isfolder) | isfolder returns true if the path refers to a folder. |
| [`listfiles`](#listfiles) | listfiles returns an array of file names belonging to the given folder. |
| [`loadfile`](#loadfile) | loadfile loads a file from the workspace folder as a chunk, equivalent to loadstring( readfile( path ) ). |
| [`loadfileasync`](#loadfileasync) | loadfileasync loads a file from the workspace folder as a chunk asynchronously. |
| [`makefolder`](#makefolder) | makefolder recursively creates directories. |
| [`movefile`](#movefile) | movefile moves or renames a file or folder inside the workspace. |
| [`readfile`](#readfile) | readfile reads a file from the workspace folder. |
| [`readfileasync`](#readfileasync) | readfileasync reads a file from the workspace folder asynchronously. |
| [`writecustomasset`](#writecustomasset) | writecustomasset writes a workspace file and returns a content ID for it, like `writefile` followed by `getcustomasset`. |
| [`writefile`](#writefile) | writefile writes to a file in the workspace folder. |
| [`writefileasync`](#writefileasync) | writefileasync writes to a file in the workspace folder asynchronously. |

## `appendfile`

### Description

appendfile appends to a file in the workspace folder.

### Syntax

```luau
appendfile(path: string, contents: string) -> ()
```

### Aliases

`append_file`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |
| `contents` | `string` | Bytes written or appended to the file. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `path` or `contents` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/append.txt", "first line\n")
appendfile("docs/append.txt", "second line\n")

print(readfile("docs/append.txt")) -- expected: both lines
```

## `appendfileasync`

### Description

appendfileasync appends to a file in the workspace folder asynchronously.

### Syntax

```luau
appendfileasync(path: string, contents: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |
| `contents` | `string` | Bytes written or appended to the file. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `path` or `contents` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/append-async.txt", "first line\n")
appendfileasync("docs/append-async.txt", "second line\n")

print(readfile("docs/append-async.txt")) -- expected: both lines
```

## `delfile`

### Description

delfile deletes a file.

### Syntax

```luau
delfile(path: string) -> ()
```

### Aliases

`deletefile`, `del_file`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `path` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/remove-me.txt", "temporary")
delfile("docs/remove-me.txt")

print(isfile("docs/remove-me.txt")) -- expected: false
```

## `delfolder`

### Description

delfolder deletes a folder.

### Syntax

```luau
delfolder(path: string) -> ()
```

### Aliases

`deletefolder`, `del_folder`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `path` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
makefolder("docs/remove-me")
delfolder("docs/remove-me")

print(isfolder("docs/remove-me")) -- expected: false
```

## `dofile`

### Description

dofile loads a workspace file as a chunk, runs it with the given arguments, and returns everything it returns.

### Syntax

```luau
dofile(path: string, ...: any) -> ...any
```

### Aliases

`runfile`, `do_file`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file path. |
| `...` | `any` | Values passed to the chunk as `...`. |

### Returns

Returns every value the chunk returns.

### Errors

Raises an argument error when `path` is not a string, is outside the workspace, or does not name an existing file. Unlike `loadfile`, a compile error is raised. Errors raised by the chunk are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/add.luau", "local a, b = ... return a + b")
print(dofile("docs/add.luau", 20, 22)) -- expected: 42
```

## `getcustomasset`

### Description

getcustomasset returns a content string referring to an asset in the workspace folder.

### Syntax

```luau
getcustomasset(path: string) -> string
```

### Aliases

`getsynasset`, `get_custom_asset`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `path` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/icon.txt", "asset data")
local asset = getcustomasset("docs/icon.txt")

print(type(asset)) -- expected: "string"
```

## `getfilesize`

### Description

getfilesize returns the size of a workspace file in bytes.

### Syntax

```luau
getfilesize(path: string) -> number
```

### Aliases

`get_file_size`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file path. |

### Returns

Returns the file size in bytes.

### Errors

Raises an argument error when `path` is not a string, is outside the workspace, or does not name an existing file. Raises `could not read file size` when Windows can't report it.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/size.txt", "12345")
print(getfilesize("docs/size.txt")) -- expected: 5
```

## `isfile`

### Description

isfile returns true if the path refers to a file.

### Syntax

```luau
isfile(path: string) -> boolean
```

### Aliases

`is_file`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an argument error when `path` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/file-check.txt", "present")
local exists = isfile("docs/file-check.txt")

print(exists) -- expected: true
```

## `isfolder`

### Description

isfolder returns true if the path refers to a folder.

### Syntax

```luau
isfolder(path: string) -> boolean
```

### Aliases

`is_folder`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an argument error when `path` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
makefolder("docs/folder-check")
local exists = isfolder("docs/folder-check")

print(exists) -- expected: true
```

## `listfiles`

### Description

listfiles returns an array of file names belonging to the given folder.

### Syntax

```luau
listfiles(path: string) -> {string}
```

### Aliases

`list_files`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative folder path. Pass `""` to list the workspace root. |

### Returns

Returns an array of workspace-relative paths, one for each file and folder directly inside `path` (not recursive). The array is empty when the folder is empty.

### Errors

Raises an argument error when `path` is missing or not a string, is outside the workspace, names a file instead of a folder (`path is a file, not a folder`), or names a folder that does not exist (`folder does not exist`).

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
makefolder("docs/list")
writefile("docs/list/first.txt", "first")
writefile("docs/list/second.txt", "second")

local files = listfiles("docs/list")
print(#files) -- expected: 2
```

## `loadfile`

### Description

loadfile loads a file from the workspace folder as a chunk, equivalent to loadstring( readfile( path ) ).

### Syntax

```luau
loadfile(path: string) -> (function?, string?)
```

### Aliases

`load_file`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file path. |

### Returns

Returns the compiled chunk as a `function`. When the file does not compile, returns `nil` followed by the compiler error message, like `loadstring`.

### Errors

Raises an argument error when `path` is not a string, is outside the workspace, or does not name an existing file. Compile errors are returned, not raised.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/chunk.luau", "return 21 * 2")
local chunk = loadfile("docs/chunk.luau")

print(chunk()) -- expected: 42

writefile("docs/broken.luau", "return (")
local failed, message = loadfile("docs/broken.luau")
print(failed, message ~= nil) -- expected: nil true
```

## `loadfileasync`

### Description

loadfileasync loads a file from the workspace folder as a chunk asynchronously.

### Syntax

```luau
loadfileasync(path: string) -> (function?, string?)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |

### Returns

Returns the compiled function and nil on success. Compilation or loading failure returns nil followed by an error string.

### Errors

Raises an argument error when `path` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/chunk-async.luau", "return 21 * 2")
local chunk, loadError = loadfileasync("docs/chunk-async.luau")
assert(chunk, loadError)

print(chunk()) -- expected: 42
```

## `makefolder`

### Description

makefolder recursively creates directories. Returns true on success.

### Syntax

```luau
makefolder(path: string) -> boolean
```

### Aliases

`make_folder`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an argument error when `path` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
local created = makefolder("docs/new-folder")

print(created) -- expected: true
print(isfolder("docs/new-folder")) -- expected: true
```

## `movefile`

### Description

movefile moves or renames a file or folder inside the workspace.

### Syntax

```luau
movefile(source: string, destination: string) -> ()
```

### Aliases

`renamefile`, `move_file`, `rename_file`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `source` | `string` | Workspace-relative path of the file or folder to move. |
| `destination` | `string` | Workspace-relative path it moves to. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when either path is not a string or is outside the workspace, when `source` does not exist (`file or folder does not exist`), when `source` is the workspace root (`cannot move the workspace root`), or when `destination` has a blocked file extension. Raises `could not move or rename file: <reason>` when Windows refuses the move.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/old-name.txt", "contents")
movefile("docs/old-name.txt", "docs/new-name.txt")

print(isfile("docs/old-name.txt"), isfile("docs/new-name.txt")) -- expected: false true
```

## `readfile`

### Description

readfile reads a file from the workspace folder.

### Syntax

```luau
readfile(path: string) -> string
```

### Aliases

`read_file`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `path` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/read.txt", "stored text")
local contents = readfile("docs/read.txt")

print(contents) -- expected: "stored text"
```

## `readfileasync`

### Description

readfileasync reads a file from the workspace folder asynchronously.

### Syntax

```luau
readfileasync(path: string) -> string
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `path` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/read-async.txt", "stored text")
local contents = readfileasync("docs/read-async.txt")

print(contents) -- expected: "stored text"
```

## `writecustomasset`

### Description

writecustomasset writes a workspace file and returns a content ID for it, like `writefile` followed by `getcustomasset`.

### Syntax

```luau
writecustomasset(path: string, contents: string) -> string
```

### Aliases

`write_custom_asset`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file path to write. Its extension decides how the game loads the asset (`.png`, `.mp3`, `.ogg` and so on). |
| `contents` | `string` | File contents. |

### Returns

Returns an `rbxasset://` content ID that can be assigned to `Image`, `SoundId` and similar properties.

### Errors

Raises the same errors as `writefile` and `getcustomasset`.

### Notes

The file is written before the asset is registered, so if `getcustomasset` rejects the extension the file still exists in the workspace.

### Example

```luau
local png = game:HttpGet("https://example.com/icon.png")
local id = writecustomasset("docs/icon.png", png)

local image = Instance.new("ImageLabel")
image.Image = id
```

## `writefile`

### Description

writefile writes to a file in the workspace folder.

### Syntax

```luau
writefile(path: string, contents: string) -> ()
```

### Aliases

`write_file`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |
| `contents` | `string` | Bytes written or appended to the file. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `path` or `contents` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefile("docs/write.txt", "stored text")
local contents = readfile("docs/write.txt")

print(contents) -- expected: "stored text"
```

## `writefileasync`

### Description

writefileasync writes to a file in the workspace folder asynchronously.

### Syntax

```luau
writefileasync(path: string, contents: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Workspace-relative file or directory path. |
| `contents` | `string` | Bytes written or appended to the file. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `path` or `contents` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Paths are resolved inside the executor workspace. Parent traversal and paths outside that workspace are rejected.

### Example

```luau
writefileasync("docs/write-async.txt", "stored text")
local contents = readfile("docs/write-async.txt")

print(contents) -- expected: "stored text"
```

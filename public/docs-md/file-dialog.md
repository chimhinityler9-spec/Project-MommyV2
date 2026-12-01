# File dialog

Windows open, save and folder dialogs, and the file items they return.

Unlike the filesystem functions, file dialogs are not limited to the executor workspace: the user picks any file or folder on their PC, and the returned item reads and writes that path directly. Each dialog yields until the user closes it.

## Function index

| Function | Summary |
| --- | --- |
| [`MadiumFileDialogItem.Append`](#madiumfiledialogitem-append) | MadiumFileDialogItem.Append adds data to the end of the item's file, creating it if needed. |
| [`MadiumFileDialogItem.Delete`](#madiumfiledialogitem-delete) | MadiumFileDialogItem.Delete deletes the item's file, or its folder and everything in it. |
| [`MadiumFileDialogItem.GetName`](#madiumfiledialogitem-getname) | MadiumFileDialogItem.GetName returns the item's file or folder name. |
| [`MadiumFileDialogItem.IsFile`](#madiumfiledialogitem-isfile) | MadiumFileDialogItem.IsFile returns whether the item is an existing regular file. |
| [`MadiumFileDialogItem.IsFolder`](#madiumfiledialogitem-isfolder) | MadiumFileDialogItem.IsFolder returns whether the item is an existing folder. |
| [`MadiumFileDialogItem.List`](#madiumfiledialogitem-list) | MadiumFileDialogItem.List returns the files and folders inside a folder item. |
| [`MadiumFileDialogItem.MakeFolder`](#madiumfiledialogitem-makefolder) | MadiumFileDialogItem.MakeFolder creates a folder inside a folder item and returns it. |
| [`MadiumFileDialogItem.Read`](#madiumfiledialogitem-read) | MadiumFileDialogItem.Read returns the contents of the item's file. |
| [`MadiumFileDialogItem.Write`](#madiumfiledialogitem-write) | MadiumFileDialogItem.Write replaces the contents of the item's file, creating it if needed. |
| [`openfiledialog`](#openfiledialog) | openfiledialog shows a Windows "Open" dialog for one file and returns the chosen file as an item. |
| [`openfilesdialog`](#openfilesdialog) | openfilesdialog shows a Windows "Open" dialog that allows several files and returns them as items. |
| [`openfolderdialog`](#openfolderdialog) | openfolderdialog shows a Windows folder picker and returns the chosen folder as an item. |
| [`savefiledialog`](#savefiledialog) | savefiledialog shows a Windows "Save as" dialog, writes content to the chosen file, and returns it as an item. |

## `MadiumFileDialogItem.Append`

### Description

MadiumFileDialogItem.Append adds data to the end of the item's file, creating it if needed.

### Syntax

```luau
MadiumFileDialogItem.Append(data: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `string` | Bytes to append. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `data` is not a string. Raises `could not append '<path>'` when the file can't be written.

### Notes

The item refers to a path chosen by the user, outside the workspace sandbox.

### Example

```luau
local item = savefiledialog("first line\n", { suggestedName = "log.txt" })
if item then
    item:Append("second line\n")
end
```

## `MadiumFileDialogItem.Delete`

### Description

MadiumFileDialogItem.Delete deletes the item's file, or its folder and everything in it.

### Syntax

```luau
MadiumFileDialogItem.Delete() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises `could not delete '<path>'` when nothing was deleted or Windows refused.

### Notes

Folders are deleted recursively and nothing goes to the Recycle Bin.

### Example

```luau
local item = openfiledialog({ title = "Pick a file to delete" })
if item then
    item:Delete()
end
```

## `MadiumFileDialogItem.GetName`

### Description

MadiumFileDialogItem.GetName returns the item's file or folder name.

### Syntax

```luau
MadiumFileDialogItem.GetName() -> string
```

### Parameters

This function has no parameters.

### Returns

Returns the last part of the path, such as `"notes.txt"`. For a drive root it returns the whole path, such as `"C:\"`.

### Errors

This function has no function-specific error conditions.

### Notes

The full path is not exposed; use the item's methods to work with it.

### Example

```luau
local item = openfiledialog()
if item then
    print(item:GetName()) -- expected: the chosen file's name
end
```

## `MadiumFileDialogItem.IsFile`

### Description

MadiumFileDialogItem.IsFile returns whether the item is an existing regular file.

### Syntax

```luau
MadiumFileDialogItem.IsFile() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns `true` when the item is a file that exists.

### Errors

This function has no function-specific error conditions.

### Notes

Returns `false` for folders and for paths that no longer exist.

### Example

```luau
local item = openfiledialog()
print(item and item:IsFile()) -- expected: true
```

## `MadiumFileDialogItem.IsFolder`

### Description

MadiumFileDialogItem.IsFolder returns whether the item is an existing folder.

### Syntax

```luau
MadiumFileDialogItem.IsFolder() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns `true` when the item is a folder that exists.

### Errors

This function has no function-specific error conditions.

### Notes

Returns `false` for files and for paths that no longer exist.

### Example

```luau
local folder = openfolderdialog()
print(folder and folder:IsFolder()) -- expected: true
```

## `MadiumFileDialogItem.List`

### Description

MadiumFileDialogItem.List returns the files and folders inside a folder item.

### Syntax

```luau
MadiumFileDialogItem.List(recursive?: boolean) -> {MadiumFileDialogItem}
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `recursive` | `boolean?` | When `true`, includes everything in subfolders too. Defaults to `false`. |

### Returns

Returns an array of items, one per file or folder. Entries that can't be read are skipped.

### Errors

Raises `'<path>' is not a folder` when the item isn't a folder.

### Notes

A recursive listing of a large folder can take a while and returns one item per entry.

### Example

```luau
local folder = openfolderdialog({ title = "Pick a folder" })
if folder then
    for _, item in folder:List() do
        print(item:GetName(), item:IsFolder())
    end
end
```

## `MadiumFileDialogItem.MakeFolder`

### Description

MadiumFileDialogItem.MakeFolder creates a folder inside a folder item and returns it.

### Syntax

```luau
MadiumFileDialogItem.MakeFolder(name: string) -> MadiumFileDialogItem
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Name of the new folder. Must be a single name, without `\` or `/`. |

### Returns

Returns the new folder as an item.

### Errors

Raises an argument error when `name` is not a string, is empty, or contains a path separator (`folder name must be a single path component`). Raises `'<path>' is not a folder` when the item isn't a folder, and `could not create folder '<path>'` when the folder already exists or can't be created.

### Notes

Only one level is created; call MakeFolder on the result to go deeper.

### Example

```luau
local folder = openfolderdialog()
if folder then
    local output = folder:MakeFolder("Project Mommy output")
    print(output:GetName()) -- expected: "Project Mommy output"
end
```

## `MadiumFileDialogItem.Read`

### Description

MadiumFileDialogItem.Read returns the contents of the item's file.

### Syntax

```luau
MadiumFileDialogItem.Read() -> string
```

### Parameters

This function has no parameters.

### Returns

Returns the file's bytes as a string.

### Errors

Raises `cannot read a folder` for folder items and `could not read '<path>'` when the file can't be opened.

### Notes

The whole file is read into memory at once.

### Example

```luau
local item = openfiledialog({ extensionFilter = { "lua", "txt" } })
if item then
    local source = item:Read()
    print(#source) -- expected: the file size in bytes
end
```

## `MadiumFileDialogItem.Write`

### Description

MadiumFileDialogItem.Write replaces the contents of the item's file, creating it if needed.

### Syntax

```luau
MadiumFileDialogItem.Write(data: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | `string` | New file contents. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `data` is not a string. Raises `could not write '<path>'` when the file can't be written.

### Notes

The file is overwritten without asking.

### Example

```luau
local item = openfiledialog()
if item then
    item:Write("replaced contents")
end
```

## `openfiledialog`

### Description

openfiledialog shows a Windows "Open" dialog for one file and returns the chosen file as an item.

### Syntax

```luau
openfiledialog(options?: FileDialogOptions) -> MadiumFileDialogItem?
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | `FileDialogOptions?` | Title, starting folder and file-type filter. See `FileDialogOptions` below. |

### Returns

Returns the chosen file, or `nil` when the user cancels.

### Errors

Raises an argument error when `options` is not a table (`options must be a table`) or a field has the wrong type.

### Notes

Yields until the dialog closes.

### Example

```luau
local item = openfiledialog({
    title = "Open a script",
    extensionFilter = { "lua", "luau", "txt" },
})

if item then
    loadstring(item:Read())()
end
```

## `openfilesdialog`

### Description

openfilesdialog shows a Windows "Open" dialog that allows several files and returns them as items.

### Syntax

```luau
openfilesdialog(options?: FileDialogOptions) -> {MadiumFileDialogItem}?
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | `FileDialogOptions?` | Title, starting folder and file-type filter. |

### Returns

Returns an array of the chosen files, or `nil` when the user cancels.

### Errors

Raises an argument error when `options` is not a table or a field has the wrong type.

### Notes

Yields until the dialog closes.

### Example

```luau
local items = openfilesdialog({ title = "Pick images", extensionFilter = { "png", "jpg" } })
for _, item in items or {} do
    print(item:GetName())
end
```

## `openfolderdialog`

### Description

openfolderdialog shows a Windows folder picker and returns the chosen folder as an item.

### Syntax

```luau
openfolderdialog(options?: FileDialogOptions) -> MadiumFileDialogItem?
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | `FileDialogOptions?` | Title and starting folder. |

### Returns

Returns the chosen folder, or `nil` when the user cancels.

### Errors

Raises an argument error when `options` is not a table or a field has the wrong type.

### Notes

Yields until the dialog closes.

### Example

```luau
local folder = openfolderdialog({ title = "Where should exports go?" })
if folder then
    print(#folder:List(), "items in", folder:GetName())
end
```

## `savefiledialog`

### Description

savefiledialog shows a Windows "Save as" dialog, writes content to the chosen file, and returns it as an item.

### Syntax

```luau
savefiledialog(content?: string, options?: FileDialogOptions) -> MadiumFileDialogItem?
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `content` | `string?` | What to write to the chosen file. Anything other than a string writes nothing. |
| `options` | `FileDialogOptions?` | Title, starting folder, suggested name, default extension and file-type filter. |

### Returns

Returns the saved file, or `nil` when the user cancels or the file can't be written.

### Errors

Raises an argument error when `options` is not a table or a field has the wrong type.

### Notes

Windows asks before replacing an existing file. Yields until the dialog closes.

### Example

```luau
local item = savefiledialog("print('hello')", {
    title = "Save script",
    suggestedName = "hello.lua",
    defaultExtension = "lua",
    extensionFilter = { "lua" },
})

print(item and item:GetName()) -- expected: the saved file's name, or nil
```

## `FileDialogOptions` fields

All fields are optional.

| Field | Type | Description |
| --- | --- | --- |
| `title` | `string` | Dialog title. |
| `defaultPath` | `string` | Folder the dialog opens in. |
| `suggestedName` | `string` | File name filled in when the dialog opens. |
| `defaultExtension` | `string` | Extension added when the user types a name without one (save dialogs). |
| `extensionFilter` | `{string}` | File types to show, such as `{ "lua", "txt" }`. Entries without `*` become `*.<extension>`; full patterns like `"*.rbxm*"` are used as given. |

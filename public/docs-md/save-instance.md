# Save instance

Instance-tree serialization and save options.

## Function index

| Function | Summary |
| --- | --- |
| [`saveinstance`](#saveinstance) | saveinstance saves one or more Instances to a file. |
| [`SaveInstanceOptions.new`](#saveinstanceoptions-new) | SaveInstanceOptions.new creates a save-options object. |
| [`saveplace`](#saveplace) | saveplace saves the current place to a file. |

## `saveinstance`

### Description

saveinstance saves one or more Instances to a file.

### Syntax

```luau
saveinstance(roots?: Instance | {Instance}, options?: SaveInstanceOptions | table) -> ()
saveinstance(options: SaveInstanceOptions | table) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `roots` | `(Instance | {Instance})?` | Instance or array of Instances to save. When omitted or `nil`, the whole place is saved. |
| `options` | `SaveInstanceOptions | table?` | Options table controlling the operation. An options table may also be passed as the only argument to save the whole place with those options. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `roots` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Saving can take time for large hierarchies. The destination stays inside the executor workspace.

### Example

```luau
saveinstance(workspace) -- save one subtree
saveinstance({ FilePath = "place.rbxlx", DecompileScripts = true }) -- save the whole place
```

## `SaveInstanceOptions.new`

### Description

SaveInstanceOptions.new creates a save-options object.

### Syntax

```luau
SaveInstanceOptions.new() -> SaveInstanceOptions
```

### Parameters

This function has no parameters.

### Returns

Returns `SaveInstanceOptions`.

### Errors

This function has no function-specific error conditions.

### Notes

Saving can take time for large hierarchies. The destination stays inside the executor workspace.

### Example

```luau
local result = SaveInstanceOptions.new()
print(result) -- expected: SaveInstanceOptions
```

## `saveplace`

### Description

saveplace saves the current place to a file.

### Syntax

```luau
saveplace(options?: SaveInstanceOptions | table) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | `SaveInstanceOptions | table?` | Options table controlling the operation. |

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Saving can take time for large hierarchies. The destination stays inside the executor workspace.

### Example

```luau
saveplace()
-- expected: the operation completes without returning a value
```

## `SaveInstanceOptions` properties

`FilePath`, `IgnoreArchivable`, `SavePlayerCharacters`, `SavePlayers`, `DisableCompression`, `DecompileScripts`, `SaveNonCreatable`, `SaveNilInstances`, `CopyToClipboard`, `IgnoreList`, and `DecompilerOptions` control serialization. `FileName` is accepted as another name for `FilePath`, and the older `noscripts` key is still read.

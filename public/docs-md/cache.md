# Cache

Functions for comparing Instance references and managing the Instance reference cache.

## Function index

| Function | Summary |
| --- | --- |
| [`cache.invalidate`](#cache-invalidate) | cache.invalidate removes an Instance from the userdata cache. |
| [`cache.iscached`](#cache-iscached) | cache.iscached returns whether an Instance is present in the userdata cache. |
| [`cache.replace`](#cache-replace) | cache.replace replaces an Instance entry in the userdata cache. |
| [`cloneref`](#cloneref) | cloneref returns a new userdata reference for an Instance. |
| [`compareinstances`](#compareinstances) | compareinstances returns whether two userdata values refer to the same Instance. |
| [`getinstancecache`](#getinstancecache) | getinstancecache returns the engine Instance userdata cache. |

## `cache.invalidate`

### Description

cache.invalidate removes an Instance from the userdata cache.

### Syntax

```luau
cache.invalidate(instance: Instance) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `instance` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Cache operations affect executor-side Instance userdata. They do not change the underlying engine Instance.

### Example

```luau
cache.invalidate(workspace)
-- expected: the operation completes without returning a value
```

## `cache.iscached`

### Description

cache.iscached returns whether an Instance is present in the userdata cache.

### Syntax

```luau
cache.iscached(instance: Instance) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |

### Returns

Returns true when an Instance is present in the userdata cache, otherwise false.

### Errors

Raises an argument error when `instance` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Cache operations affect executor-side Instance userdata. They do not change the underlying engine Instance.

### Example

```luau
local result = cache.iscached(workspace)
print(result) -- expected: boolean
```

## `cache.replace`

### Description

cache.replace replaces an Instance entry in the userdata cache.

### Syntax

```luau
cache.replace(instance: Instance, replacement: Instance) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |
| `replacement` | `Instance` | Replacement Instance or replacement text. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `instance` or `replacement` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Cache operations affect executor-side Instance userdata. They do not change the underlying engine Instance.

### Example

```luau
cache.replace(workspace, workspace)
-- expected: the operation completes without returning a value
```

## `cloneref`

### Description

cloneref returns a new userdata reference for an Instance.

### Syntax

```luau
cloneref(instance: Instance) -> Instance
```

### Aliases

`clonereference`, `clone_ref`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `instance` | `Instance` | Instance used by the operation. |

### Returns

Returns `Instance`.

### Errors

Raises an argument error when `instance` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Cache operations affect executor-side Instance userdata. They do not change the underlying engine Instance.

### Example

```luau
local result = cloneref(workspace)
print(result) -- expected: Instance
```

## `compareinstances`

### Description

compareinstances returns whether two userdata values refer to the same Instance.

### Syntax

```luau
compareinstances(left: Instance, right: Instance) -> boolean
```

### Aliases

`compare_instances`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `left` | `Instance` | First Instance reference in the comparison. |
| `right` | `Instance` | Second Instance reference in the comparison. |

### Returns

Returns true when two userdata values refer to the same Instance, otherwise false.

### Errors

Raises an argument error when `left` or `right` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Cache operations affect executor-side Instance userdata. They do not change the underlying engine Instance.

### Example

```luau
local result = compareinstances(workspace, workspace)
print(result) -- expected: boolean
```

## `getinstancecache`

### Description

getinstancecache returns the engine Instance userdata cache.

### Syntax

```luau
getinstancecache() -> table
```

### Parameters

This function has no parameters.

### Returns

Returns `table`.

### Errors

This function has no function-specific error conditions.

### Notes

Cache operations affect executor-side Instance userdata. They do not change the underlying engine Instance.

### Example

```luau
local result = getinstancecache()
print(result) -- expected: table
```

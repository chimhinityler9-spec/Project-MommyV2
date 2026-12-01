# OTH

OTH callback hooks and hook-thread inspection.

## Function index

| Function | Summary |
| --- | --- |
| [`oth.get_original_thread`](#oth-get-original-thread) | oth.get_original_thread returns the original calling thread for an OTH callback. |
| [`oth.get_root_callback`](#oth-get-root-callback) | oth.get_root_callback returns a callback that invokes the root C closure for the active OTH call. |
| [`oth.hook`](#oth-hook) | oth.hook installs an OTH hook on a C function and returns a callback that continues to the previous hook, or to the original function when this is the first hook. |
| [`oth.is_hook_thread`](#oth-is-hook-thread) | oth.is_hook_thread returns whether the current thread is servicing an OTH callback. |
| [`oth.unhook`](#oth-unhook) | oth.unhook removes one OTH hook from a function. |

## `oth.get_original_thread`

### Description

oth.get_original_thread returns the original calling thread for an OTH callback.

### Syntax

```luau
oth.get_original_thread() -> thread?
```

### Parameters

This function has no parameters.

### Returns

Inside an OTH hook, returns the thread that made the hooked call. Returns `nil` when called outside a hook thread.

### Errors

This function has no function-specific error conditions.

### Notes

OTH state belongs to the active hook call. Values returned by the thread-inspection helpers may be nil outside a callback.

### Example

```luau
print(oth.get_original_thread()) -- expected: nil (not inside a hook)

local target = getrawmetatable(game).__index
local continue_call
continue_call = oth.hook(target, function(self, key)
    local caller = oth.get_original_thread() -- the thread that indexed game
    return continue_call(self, key)
end)
local _ = game.Name
oth.unhook(target, continue_call)
```

## `oth.get_root_callback`

### Description

oth.get_root_callback returns a callback that invokes the root C closure for the active OTH call.

### Syntax

```luau
oth.get_root_callback() -> function?
```

### Parameters

This function has no parameters.

### Returns

Inside an OTH hook, returns a callback that calls the original C function directly, skipping any other hooks. Returns `nil` when called outside a hook thread.

### Errors

This function has no function-specific error conditions.

### Notes

OTH state belongs to the active hook call. Values returned by the thread-inspection helpers may be nil outside a callback.

### Example

```luau
print(oth.get_root_callback()) -- expected: nil (not inside a hook)

local target = getrawmetatable(game).__index
local continue_call
continue_call = oth.hook(target, function(self, key)
    local root = oth.get_root_callback()
    return root(self, key) -- skips any other hooks on target
end)
print(game.Name) -- expected: the current DataModel name
oth.unhook(target, continue_call)
```

## `oth.hook`

### Description

oth.hook installs an OTH hook on a C function and returns a callback that continues to the previous hook, or to the original function when this is the first hook.

### Syntax

```luau
oth.hook(to_hook: function, hook: function, filter?: FilterBase) -> function
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `to_hook` | `function` | C function to hook. It is modified in place. |
| `hook` | `function` | Luau function called for matching invocations. |
| `filter` | `FilterBase?` | Filter that decides which calls reach `hook`. Calls that don't match go straight to the next hook or the original. |

### Returns

Returns the chain callback. Call it from `hook` to run the previous hook (or the original function) with the same or changed arguments. Pass it, or `hook`, to `oth.unhook` to remove this hook.

### Errors

Raises an argument error when `to_hook` is not a C closure (`expected a C closure`), when `hook` is not a Luau function (`expected a Lua closure`), or when `filter` is not a FilterBase.

### Notes

OTH state belongs to the active hook call. Values returned by the thread-inspection helpers may be nil outside a callback.

### Example

```luau
local target = getrawmetatable(game).__index
local original

original = oth.hook(target, function(self, key)
    return original(self, key)
end)

print(game.Name) -- expected: the current DataModel name
oth.unhook(target, original)
```

## `oth.is_hook_thread`

### Description

oth.is_hook_thread returns whether the current thread is servicing an OTH callback.

### Syntax

```luau
oth.is_hook_thread() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when the current thread is servicing an OTH callback, otherwise false.

### Errors

This function has no function-specific error conditions.

### Notes

OTH state belongs to the active hook call. Values returned by the thread-inspection helpers may be nil outside a callback.

### Example

```luau
local result = oth.is_hook_thread()
print(result) -- expected: boolean
```

## `oth.unhook`

### Description

oth.unhook removes one OTH hook from a function. When the last hook is removed, the function is restored.

### Syntax

```luau
oth.unhook(to_hook: function, hook?: function) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `to_hook` | `function` | The hooked function. |
| `hook` | `function?` | The hook function, or the callback `oth.hook` returned for it. May be omitted only when exactly one hook is installed on `to_hook`. |

### Returns

Returns `true` when a hook was removed. Returns `false` when `to_hook` has no OTH hooks, when no installed hook matches `hook`, or when `hook` is omitted and more than one hook is installed.

### Errors

Raises an argument error when `to_hook` is not a function, or when `hook` is given and is not a function.

### Notes

OTH state belongs to the active hook call. Values returned by the thread-inspection helpers may be nil outside a callback.

### Example

```luau
local target = getrawmetatable(game).__index
local original

original = oth.hook(target, function(self, key)
    return original(self, key)
end)

local restored = oth.unhook(target, original)
print(restored) -- expected: true
```

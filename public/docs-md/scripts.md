# Scripts

Functions for scripts, closures, bytecode, environments, and executor-thread checks.

## Function index

| Function | Summary |
| --- | --- |
| [`checkcaller`](#checkcaller) | checkcaller returns whether the current thread is owned by the executor. |
| [`decompile`](#decompile) | decompile decompiles Luau bytecode into source text. |
| [`getcallingscript`](#getcallingscript) | getcallingscript returns the script associated with the current thread or nil. |
| [`getfunctionbytecode`](#getfunctionbytecode) | getfunctionbytecode serializes a Luau function's prototype, including its nested functions, to Luau bytecode. |
| [`getrunningscripts`](#getrunningscripts) | getrunningscripts returns scripts that are currently running. |
| [`getscriptbytecode`](#getscriptbytecode) | getscriptbytecode gets processed Luau bytecode for a script. |
| [`getscriptclosure`](#getscriptclosure) | getscriptclosure returns the main function associated with script. |
| [`getscriptfromthread`](#getscriptfromthread) | getscriptfromthread gets the script associated with a thread. |
| [`getscripthash`](#getscripthash) | getscripthash gets a hash of a script's bytecode. |
| [`getscriptthread`](#getscriptthread) | getscriptthread gets the live thread associated with a script. |
| [`getsenv`](#getsenv) | getsenv gets a script's environment table. |
| [`iscclosure`](#iscclosure) | iscclosure returns whether a function is a C closure. |
| [`iscorescript`](#iscorescript) | iscorescript returns whether a script is one of the game client's built-in CoreScripts. |
| [`isexecutorthread`](#isexecutorthread) | isexecutorthread returns whether a thread was created by the executor. |
| [`islclosure`](#islclosure) | islclosure returns whether a function is a Luau closure. |
| [`loadstring`](#loadstring) | loadstring compiles source and returns a callable Luau closure. |
| [`require`](#require) | require invokes the engine require after enabling mixed script contexts. |

## `checkcaller`

### Description

checkcaller returns whether the current thread is owned by the executor.

### Syntax

```luau
checkcaller() -> boolean
```

### Aliases

`check_caller`

### Parameters

This function has no parameters.

### Returns

Returns true when the current thread is owned by the executor, otherwise false.

### Errors

This function has no function-specific error conditions.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = checkcaller()
print(result) -- expected: boolean
```

## `decompile`

### Description

decompile decompiles Luau bytecode into source text.

### Syntax

```luau
decompile(script: LuaSourceContainer) -> string
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `script` | `LuaSourceContainer` | LuaSourceContainer inspected by the operation. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `script` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = decompile(script)
print(result) -- expected: string
```

## `getcallingscript`

### Description

getcallingscript returns the script associated with the current thread or nil.

### Syntax

```luau
getcallingscript() -> LuaSourceContainer?
```

### Aliases

`get_calling_script`

### Parameters

This function has no parameters.

### Returns

Returns `LuaSourceContainer` when available; otherwise returns nil.

### Errors

This function has no function-specific error conditions.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = getcallingscript()
print(result) -- expected: LuaSourceContainer?
```

## `getfunctionbytecode`

### Description

getfunctionbytecode serializes a Luau function's prototype, including its nested functions, to Luau bytecode.

### Syntax

```luau
getfunctionbytecode(func: function) -> string
```

### Aliases

`get_function_bytecode`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Luau function to serialize. |

### Returns

Returns the bytecode as a `string`, in the format `decompile` and `loadstring`-style loaders read.

### Errors

Raises an argument error when `func` is not a function or is a C function (`expected a Luau function`). Raises `native opcode lookup is unavailable` on client builds Project Mommy can't read opcodes from, and `could not serialize function bytecode: <reason>` when serialization fails.

### Notes

Unlike `getscriptbytecode`, this works on any Luau function, including closures created at runtime and functions taken from `getgc`.

### Example

```luau
local function add(a, b)
    return a + b
end

local bytecode = getfunctionbytecode(add)
print(#bytecode > 0) -- expected: true
```

## `getrunningscripts`

### Description

getrunningscripts returns scripts that are currently running.

### Syntax

```luau
getrunningscripts() -> {LuaSourceContainer}
```

### Aliases

`get_running_scripts`

### Parameters

This function has no parameters.

### Returns

Returns an array of `LuaSourceContainer` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = getrunningscripts()
print(result) -- expected: {LuaSourceContainer}
```

## `getscriptbytecode`

### Description

getscriptbytecode gets processed Luau bytecode for a script.

### Syntax

```luau
getscriptbytecode(script: LuaSourceContainer) -> string?
```

### Aliases

`dumpstring`, `get_script_bytecode`, `dump_string`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `script` | `LuaSourceContainer` | LuaSourceContainer inspected by the operation. |

### Returns

Returns the bytecode as a `string`, or `nil` when the script has no bytecode (for example an empty script, or one that hasn't been loaded).

### Errors

Raises an argument error when `script` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local bytecode = getscriptbytecode(script)
print(bytecode and #bytecode) -- expected: the bytecode length, or nil
```

## `getscriptclosure`

### Description

getscriptclosure returns the main function associated with script.

### Syntax

```luau
getscriptclosure(script: LuaSourceContainer) -> (function?, string?)
```

### Aliases

`getscriptfunction`, `get_script_closure`, `get_script_function`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `script` | `LuaSourceContainer` | LuaSourceContainer inspected by the operation. |

### Returns

Returns the script's main function. Returns `nil` when the script has no bytecode, or `nil` followed by the load error when its bytecode cannot be loaded.

### Errors

Raises an argument error when `script` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = getscriptclosure(script)
print(result) -- expected: function?
```

## `getscriptfromthread`

### Description

getscriptfromthread gets the script associated with a thread.

### Syntax

```luau
getscriptfromthread(thread: thread) -> LuaSourceContainer?
```

### Aliases

`get_script_from_thread`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `thread` | `thread` | Luau thread inspected by the operation. |

### Returns

Returns `LuaSourceContainer` when available; otherwise returns nil.

### Errors

Raises an argument error when `thread` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = getscriptfromthread(coroutine.running())
print(result) -- expected: LuaSourceContainer?
```

## `getscripthash`

### Description

getscripthash gets a hash of a script's bytecode.

### Syntax

```luau
getscripthash(script: LuaSourceContainer) -> string?
```

### Aliases

`get_script_hash`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `script` | `LuaSourceContainer` | LuaSourceContainer inspected by the operation. |

### Returns

Returns the hash as a `string`. Returns `nil` when the script has no bytecode, and an empty string when hashing fails.

### Errors

Raises an argument error when `script` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local hash = getscripthash(script)
print(hash) -- expected: a hash string, or nil
```

## `getscriptthread`

### Description

getscriptthread gets the live thread associated with a script.

### Syntax

```luau
getscriptthread(script: LuaSourceContainer) -> thread?
```

### Aliases

`get_script_thread`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `script` | `LuaSourceContainer` | LuaSourceContainer inspected by the operation. |

### Returns

Returns `thread` when available; otherwise returns nil.

### Errors

Raises an argument error when `script` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = getscriptthread(script)
print(result) -- expected: thread?
```

## `getsenv`

### Description

getsenv gets a script's environment table.

### Syntax

```luau
getsenv(script: LuaSourceContainer) -> table?
```

### Aliases

`getmenv`, `get_senv`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `script` | `LuaSourceContainer` | LuaSourceContainer inspected by the operation. |

### Returns

Returns `table` when available; otherwise returns nil.

### Errors

Raises an argument error when `script` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = getsenv(script)
print(result) -- expected: table?
```

## `iscclosure`

### Description

iscclosure returns whether a function is a C closure.

### Syntax

```luau
iscclosure(func: function) -> boolean
```

### Aliases

`is_c_closure`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function inspected or called by the operation. |

### Returns

Returns true when a function is a C closure, otherwise false.

### Errors

Raises an argument error when `func` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = iscclosure(function(...)
    print(...)
end)
print(result) -- expected: boolean
```

## `iscorescript`

### Description

iscorescript returns whether a script is one of the game client's built-in CoreScripts.

### Syntax

```luau
iscorescript(script: LuaSourceContainer) -> boolean
```

### Aliases

`is_core_script`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `script` | `LuaSourceContainer` | Script to check. |

### Returns

Returns `true` for CoreScripts and for any script inside CoreGui or CorePackages.

### Errors

Raises an argument error when `script` is not a LuaSourceContainer (`expected LuaSourceContainer`).

### Notes

Useful to filter the client's built-in scripts out of `getscripts` or `getrunningscripts` results.

### Example

```luau
for _, script in getscripts() do
    if not iscorescript(script) then
        print(script:GetFullName()) -- expected: only the game's scripts
    end
end
```

## `isexecutorthread`

### Description

isexecutorthread returns whether a thread was created by the executor.

### Syntax

```luau
isexecutorthread(thread?: thread) -> boolean
```

### Aliases

`is_executor_thread`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `thread` | `thread?` | Luau thread inspected by the operation. |

### Returns

Returns true when a thread was created by the executor, otherwise false.

### Errors

This function has no function-specific error conditions.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = isexecutorthread()
print(result) -- expected: boolean
```

## `islclosure`

### Description

islclosure returns whether a function is a Luau closure.

### Syntax

```luau
islclosure(func: function) -> boolean
```

### Aliases

`is_l_closure`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function inspected or called by the operation. |

### Returns

Returns true when a function is a Luau closure, otherwise false.

### Errors

Raises an argument error when `func` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = islclosure(function(...)
    print(...)
end)
print(result) -- expected: boolean
```

## `loadstring`

### Description

loadstring compiles source and returns a callable Luau closure. Compilation failure returns nil and an error string instead of raising the compiler error.

### Syntax

```luau
loadstring(source: string, chunk_name?: string) -> (function?, string?)
```

### Aliases

`load_string`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `source` | `string` | Luau source text compiled or scheduled by the operation. |
| `chunk_name` | `string?` | Source name shown in compiler errors and tracebacks. |

### Returns

Returns the compiled function and nil on success. Compilation or loading failure returns nil followed by an error string.

### Errors

Raises an argument error when source or chunk_name has the wrong type. Syntax errors are returned as nil and an error string.

### Notes

The returned closure is not executed automatically.

### Example

```luau
local chunk, compileError = loadstring("return 6 * 7", "docs-example")
assert(chunk, compileError)

print(chunk()) -- expected: 42
```

## `require`

### Description

require invokes the engine require after enabling mixed script contexts.

### Syntax

```luau
require(module: ModuleScript) -> any
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `module` | `ModuleScript` | ModuleScript whose cached value is changed or read. |

### Returns

Returns `any`.

### Errors

Raises an argument error when `module` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

A script may not have a live thread, environment, closure, or bytecode at the time of the call.

### Example

```luau
local result = require(game:GetService("ReplicatedStorage"):FindFirstChildWhichIsA("ModuleScript"))
print(result) -- expected: any
```

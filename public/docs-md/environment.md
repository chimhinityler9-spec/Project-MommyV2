# Environment

Functions that inspect the current Luau environment, garbage collector, Instances, and scheduler lists.

## Function index

| Function | Summary |
| --- | --- |
| [`filtergc`](#filtergc) | filtergc filters garbage-collected functions or tables. |
| [`fireclickdetector`](#fireclickdetector) | fireclickdetector fires a ClickDetector event. |
| [`fireproximityprompt`](#fireproximityprompt) | fireproximityprompt fires a ProximityPrompt. |
| [`firetouchinterest`](#firetouchinterest) | firetouchinterest reports a touch begin or end between two parts. |
| [`getallthreads`](#getallthreads) | getallthreads returns every live Luau thread. |
| [`getfunctionreferences`](#getfunctionreferences) | getfunctionreferences returns every live table, function and thread that holds a reference to a function. |
| [`getgc`](#getgc) | getgc returns live collectable values. |
| [`getgenv`](#getgenv) | getgenv returns the executor global environment. |
| [`getinstances`](#getinstances) | getinstances returns every cached Instance. |
| [`getloadedmodules`](#getloadedmodules) | getloadedmodules returns loaded ModuleScripts. |
| [`getmodules`](#getmodules) | getmodules returns cached ModuleScripts. |
| [`getnilinstances`](#getnilinstances) | getnilinstances returns Instances without a parent. |
| [`getobjectreferences`](#getobjectreferences) | getobjectreferences returns every live table, function and thread that holds a reference to a value. |
| [`getoriginalenv`](#getoriginalenv) | getoriginalenv returns versions of the environment, a table, or an object that bypass hooks made after Project Mommy set up the environment. |
| [`getreg`](#getreg) | getreg returns the Lua registry table. |
| [`getrendersteppedlist`](#getrendersteppedlist) | getrendersteppedlist returns the render-step callback map. |
| [`getrenv`](#getrenv) | getrenv returns the game global environment. |
| [`getscripts`](#getscripts) | getscripts returns cached scripts. |
| [`gettenv`](#gettenv) | gettenv returns a thread's global environment. |

## `filtergc`

### Description

filtergc filters garbage-collected functions or tables.

### Syntax

```luau
filtergc(kind: "function" | "table", options: table, return_one?: boolean) -> any | {any}?
```

### Aliases

`filter_gc`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `kind` | `"function" | "table"` | Environment entry type to return: function or table. |
| `options` | `table` | Options table controlling the operation. |
| `return_one` | `boolean?` | When true, returns the first matching value instead of an array. |

### Returns

Returns `any | {any}` when available; otherwise returns nil.

### Errors

Raises an argument error when `kind` or `options` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = filtergc(function(...)
    print(...)
end, {})
print(result) -- expected: any | {any}?
```

## `fireclickdetector`

### Description

fireclickdetector fires a ClickDetector event.

### Syntax

```luau
fireclickdetector(detector: ClickDetector, distance?: number, event?: string) -> ()
```

### Aliases

`fire_click_detector`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `detector` | `ClickDetector` | ClickDetector to invoke. |
| `distance` | `number?` | Activation distance passed to the detector. |
| `event` | `string?` | Mouse event name selected for the detector. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `detector` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
fireclickdetector(workspace:FindFirstChildWhichIsA("ClickDetector", true))
-- expected: the operation completes without returning a value
```

## `fireproximityprompt`

### Description

fireproximityprompt fires a ProximityPrompt.

### Syntax

```luau
fireproximityprompt(prompt: ProximityPrompt) -> ()
```

### Aliases

`fire_proximity_prompt`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `prompt` | `ProximityPrompt` | ProximityPrompt to invoke. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `prompt` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
fireproximityprompt(workspace:FindFirstChildWhichIsA("ProximityPrompt", true))
-- expected: the operation completes without returning a value
```

## `firetouchinterest`

### Description

firetouchinterest reports a touch begin or end between two parts.

### Syntax

```luau
firetouchinterest(part_a: BasePart, part_b: BasePart, touch_type: boolean | number) -> ()
```

### Aliases

`fire_touch_interest`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `part_a` | `BasePart` | First BasePart in the touch pair. |
| `part_b` | `BasePart` | Second BasePart in the touch pair. |
| `touch_type` | `boolean | number` | Touch state: `false` or `0` begins contact; `true` or any other number ends it. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `part_a` or `part_b` or `touch_type` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local root = game.Players.LocalPlayer.Character.HumanoidRootPart
local part = workspace:FindFirstChild("TouchPart", true)

firetouchinterest(root, part, 0) -- begin touching
task.wait()
firetouchinterest(root, part, 1) -- stop touching
```

## `getallthreads`

### Description

getallthreads returns every live Luau thread.

### Syntax

```luau
getallthreads() -> {thread}
```

### Aliases

`get_all_threads`

### Parameters

This function has no parameters.

### Returns

Returns an array of `thread` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getallthreads()
print(result) -- expected: {thread}
```

## `getfunctionreferences`

### Description

getfunctionreferences returns every live table, function and thread that holds a reference to a function.

### Syntax

```luau
getfunctionreferences(func: function) -> {any}
```

### Aliases

`get_function_references`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `func` | `function` | Function to look for. |

### Returns

Returns an array of the tables, functions and threads that reference `func`, as `getobjectreferences` does.

### Errors

Raises an argument error when `func` is not a function. Raises `heap changed while scanning references` when the garbage collector moves objects during the scan; calling again usually succeeds.

### Notes

Scanning walks the whole Luau heap, so it is slow in large games. Call it once and keep the result rather than calling it every frame.

### Example

```luau
local function target() end
local holder = { callback = target }

local references = getfunctionreferences(target)
print(table.find(references, holder) ~= nil) -- expected: true
```

## `getgc`

### Description

getgc returns live collectable values.

### Syntax

```luau
getgc(include_tables?: boolean) -> {any}
```

### Aliases

`get_gc`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `include_tables` | `boolean?` | Whether table values are included in the returned environment copy. |

### Returns

Returns an array of `any` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getgc()
print(result) -- expected: {any}
```

## `getgenv`

### Description

getgenv returns the executor global environment.

### Syntax

```luau
getgenv() -> table
```

### Aliases

`get_genv`

### Parameters

This function has no parameters.

### Returns

Returns `table`.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getgenv()
print(result) -- expected: table
```

## `getinstances`

### Description

getinstances returns every cached Instance.

### Syntax

```luau
getinstances() -> {Instance}
```

### Aliases

`get_instances`

### Parameters

This function has no parameters.

### Returns

Returns an array of `Instance` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getinstances()
print(result) -- expected: {Instance}
```

## `getloadedmodules`

### Description

getloadedmodules returns loaded ModuleScripts.

### Syntax

```luau
getloadedmodules() -> {ModuleScript}
```

### Aliases

`get_loaded_modules`

### Parameters

This function has no parameters.

### Returns

Returns an array of `ModuleScript` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getloadedmodules()
print(result) -- expected: {ModuleScript}
```

## `getmodules`

### Description

getmodules returns cached ModuleScripts.

### Syntax

```luau
getmodules() -> {ModuleScript}
```

### Parameters

This function has no parameters.

### Returns

Returns an array of `ModuleScript` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getmodules()
print(result) -- expected: {ModuleScript}
```

## `getnilinstances`

### Description

getnilinstances returns Instances without a parent.

### Syntax

```luau
getnilinstances() -> {Instance}
```

### Aliases

`get_nil_instances`

### Parameters

This function has no parameters.

### Returns

Returns an array of `Instance` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getnilinstances()
print(result) -- expected: {Instance}
```

## `getobjectreferences`

### Description

getobjectreferences returns every live table, function and thread that holds a reference to a value.

### Syntax

```luau
getobjectreferences(object: any) -> {any}
```

### Aliases

`get_object_references`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `any` | Value to look for. Numbers are not accepted. |

### Returns

Returns an array of the referencing objects: tables that hold `object` as a key, a value or their metatable, functions that hold it as an upvalue or environment, and threads that hold it on their stack or in their globals.

### Errors

Raises an argument error when `object` is missing or is a number (`object must not be a number`). Raises `heap changed while scanning references` when the garbage collector moves objects during the scan; calling again usually succeeds.

### Notes

Scanning walks the whole Luau heap, so it is slow in large games. Call it once and keep the result rather than calling it every frame.

### Example

```luau
local settings = { speed = 16 }
local owner = { config = settings }

for _, reference in getobjectreferences(settings) do
    print(reference == owner) -- expected: true for the owner table
end
```

## `getoriginalenv`

### Description

getoriginalenv returns versions of the environment, a table, or an object that bypass hooks made after Project Mommy set up the environment.

### Syntax

```luau
getoriginalenv(value?: table | userdata) -> table | userdata
```

### Aliases

`get_original_env`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `(table | userdata)?` | What to get the original of. Omit it for the whole environment. |

### Returns

- With no argument: a read-only snapshot of the globals as they were when Project Mommy set up the environment. Hooked functions in it are replaced by copies of their originals.
- With a table: a read-only deep copy in which every hooked function is replaced by a copy of its original.
- With a userdata such as an Instance: an `OriginalObject` proxy whose property reads, writes and method calls go through the unhooked metamethods.

### Errors

Raises an argument error (`expected object or table`) for any other type. Raises `original environment nesting limit exceeded` for tables nested more than 128 levels deep.

### Notes

The snapshot is taken once, when the environment is created, so later changes to globals don't appear in it. getoriginalenv itself is read-only: assigning to `getoriginalenv` in the environment raises `getoriginalenv is read-only`.

### Example

```luau
local original = getoriginalenv()
print(original.print == print) -- expected: false (a protected copy)
original.print("printed through the original print")

local game_original = getoriginalenv(game)
print(game_original.Name) -- expected: the DataModel name, read without __index hooks
```

## `getreg`

### Description

getreg returns the Lua registry table.

### Syntax

```luau
getreg() -> table
```

### Aliases

`get_reg`, `getregistry`, `get_registry`

### Parameters

This function has no parameters.

### Returns

Returns `table`.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getreg()
print(result) -- expected: table
```

## `getrendersteppedlist`

### Description

getrendersteppedlist returns the render-step callback map.

### Syntax

```luau
getrendersteppedlist() -> table
```

### Aliases

`get_render_stepped_list`

### Parameters

This function has no parameters.

### Returns

Returns `table`.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getrendersteppedlist()
print(result) -- expected: table
```

## `getrenv`

### Description

getrenv returns the game global environment.

### Syntax

```luau
getrenv() -> table
```

### Aliases

`get_renv`

### Parameters

This function has no parameters.

### Returns

Returns `table`.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getrenv()
print(result) -- expected: table
```

## `getscripts`

### Description

getscripts returns cached scripts.

### Syntax

```luau
getscripts() -> {LuaSourceContainer}
```

### Aliases

`get_scripts`

### Parameters

This function has no parameters.

### Returns

Returns an array of `LuaSourceContainer` values. The array is empty when no values match.

### Errors

This function has no function-specific error conditions.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = getscripts()
print(result) -- expected: {LuaSourceContainer}
```

## `gettenv`

### Description

gettenv returns a thread's global environment.

### Syntax

```luau
gettenv(thread: thread) -> table
```

### Aliases

`get_tenv`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `thread` | `thread` | Luau thread inspected by the operation. |

### Returns

Returns `table`.

### Errors

Raises an argument error when `thread` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Returned tables are snapshots unless the entry states that the table is live.

### Example

```luau
local result = gettenv(coroutine.running())
print(result) -- expected: table
```

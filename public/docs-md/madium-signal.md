# Project Mommy signal

Script-created signals and connection objects.

## Function index

| Function | Summary |
| --- | --- |
| [`MadiumConnection.Disconnect`](#madiumconnection-disconnect) | MadiumConnection.Disconnect disconnects the connection. |
| [`MadiumSignal.Connect`](#madiumsignal-connect) | MadiumSignal.Connect connects a function to the signal. |
| [`MadiumSignal.Fire`](#madiumsignal-fire) | MadiumSignal.Fire fires the signal with the supplied arguments. |
| [`MadiumSignal.new`](#madiumsignal-new) | MadiumSignal.new creates a script signal. |
| [`MadiumSignal.Once`](#madiumsignal-once) | MadiumSignal.Once connects a function that is removed after its first call. |
| [`MadiumSignal.Wait`](#madiumsignal-wait) | MadiumSignal.Wait yields until the signal fires, then returns its arguments. |

## `MadiumConnection.Disconnect`

### Description

MadiumConnection.Disconnect disconnects the connection.

### Syntax

```luau
MadiumConnection.Disconnect() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Disconnect connections that are no longer used so their callbacks and captured values can be released.

### Example

```luau
local signal = MadiumSignal.new()
local connection = signal:Connect(print)
connection:Disconnect() -- expected: the operation completes without returning a value
```

## `MadiumSignal.Connect`

### Description

MadiumSignal.Connect connects a function to the signal.

### Syntax

```luau
MadiumSignal.Connect(callback: function) -> MadiumConnection
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `callback` | `function` | Function invoked when the event or hook runs. |

### Returns

Returns `MadiumConnection`.

### Errors

Raises an argument error when `callback` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Disconnect connections that are no longer used so their callbacks and captured values can be released.

### Example

```luau
local signal = MadiumSignal.new()
local connection = signal:Connect(function(value)
    print(value) -- expected: MadiumConnection
end)
```

## `MadiumSignal.Fire`

### Description

MadiumSignal.Fire fires the signal with the supplied arguments.

### Syntax

```luau
MadiumSignal.Fire(...: any) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `...` | `any` | Values forwarded without changing their order or nil slots. |

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Disconnect connections that are no longer used so their callbacks and captured values can be released.

### Example

```luau
local signal = MadiumSignal.new()
signal:Fire("ready") -- expected: the operation completes without returning a value
```

## `MadiumSignal.new`

### Description

MadiumSignal.new creates a script signal.

### Syntax

```luau
MadiumSignal.new() -> MadiumSignal
```

### Aliases

`Signal.new`

### Parameters

This function has no parameters.

### Returns

Returns `MadiumSignal`.

### Errors

This function has no function-specific error conditions.

### Notes

Disconnect connections that are no longer used so their callbacks and captured values can be released.

### Example

```luau
local signal = MadiumSignal.new()
print(signal) -- expected: MadiumSignal
```

## `MadiumSignal.Once`

### Description

MadiumSignal.Once connects a function that is removed after its first call.

### Syntax

```luau
MadiumSignal.Once(callback: function) -> MadiumConnection
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `callback` | `function` | Function invoked when the event or hook runs. |

### Returns

Returns `MadiumConnection`.

### Errors

Raises an argument error when `callback` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Disconnect connections that are no longer used so their callbacks and captured values can be released.

### Example

```luau
local signal = MadiumSignal.new()
signal:Once(function(value)
    print(value) -- expected: MadiumConnection
end)
```

## `MadiumSignal.Wait`

### Description

MadiumSignal.Wait yields until the signal fires, then returns its arguments.

### Syntax

```luau
MadiumSignal.Wait() -> ...any
```

### Parameters

This function has no parameters.

### Returns

Returns `...any`.

### Errors

This function has no function-specific error conditions.

### Notes

Disconnect connections that are no longer used so their callbacks and captured values can be released.

### Example

```luau
local signal = MadiumSignal.new()
task.defer(function()
    signal:Fire("ready", 42)
end)

local state, value = signal:Wait()
print(state, value) -- expected: "ready", 42
```

## `MadiumConnection` properties

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| `Connected` | `boolean` | Read-only | Whether the connection is still connected. `false` after `Disconnect`, after a `Once` connection has fired, and when the signal is closed. |

## Signals owned by Project Mommy

Signals that Project Mommy objects expose, such as `WebSocket.OnMessage`, `Timer.OnElapsed` and the `DirectoryWatcher` events, can be connected to but not fired: they have no `Fire` method. Only signals made with `MadiumSignal.new` can be fired from scripts.

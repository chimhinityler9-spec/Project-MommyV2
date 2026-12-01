# WebSocket

WebSocket connections with message and close signals.

## Function index

| Function | Summary |
| --- | --- |
| [`WebSocket.Close`](#websocket-close) | WebSocket.Close closes the connection. |
| [`WebSocket.connect`](#websocket-connect) | WebSocket.connect opens a WebSocket connection to url and returns a WebSocket object with message and close events. |
| [`WebSocket.Send`](#websocket-send) | WebSocket.Send sends a text or binary message. |

## `WebSocket.Close`

### Description

WebSocket.Close closes the connection.

### Syntax

```luau
WebSocket.Close() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Close sockets that are no longer used. Message and close events are delivered asynchronously.

### Example

```luau
local socket = WebSocket.connect("wss://HOST")
socket:Close() -- expected: the operation completes without returning a value
```

## `WebSocket.connect`

### Description

WebSocket.connect opens a WebSocket connection to url and returns a WebSocket object with message and close events.

### Syntax

```luau
WebSocket.connect(url: string) -> WebSocket
```

### Aliases

`websocket.connect`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `url` | `string` | HTTP, HTTPS, WS, or WSS URL used by the operation. |

### Returns

Returns `WebSocket`.

### Errors

Raises an argument error when `url` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Close sockets that are no longer used. Message and close events are delivered asynchronously.

### Example

```luau
local socket = WebSocket.connect("wss://HOST")
print(socket.IsClosed) -- expected: WebSocket
```

## `WebSocket.Send`

### Description

WebSocket.Send sends a text or binary message.

### Syntax

```luau
WebSocket.Send(message: string, binary?: boolean) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `message` | `string` | Payload to send. Luau strings may contain any bytes. |
| `binary` | `boolean?` | `true` sends a binary frame, `false` a text frame. When omitted, the message is sent as text if it is valid UTF-8 and as binary otherwise. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `message` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Sending on a socket that is closed or not yet open does nothing. Close sockets that are no longer used. Message and close events are delivered asynchronously.

### Example

```luau
local socket = WebSocket.connect("wss://HOST")
socket:Send("hello") -- text frame
socket:Send(buffer.tostring(buffer.create(4)), true) -- binary frame
```

## `WebSocket` properties and events

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| `IsClosed` | `boolean` | Read-only | Whether the connection has closed. |
| `OnMessage` | `MadiumSignal` | Read-only | Fires with each message received, as a string. |
| `OnClose` | `MadiumSignal` | Read-only | Fires once when the connection closes. |

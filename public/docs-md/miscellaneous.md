# Miscellaneous

Clipboard, process, frame-rate, fast-flag, HTTP, and teleport-queue functions.

## Function index

| Function | Summary |
| --- | --- |
| [`clearqueueonteleport`](#clearqueueonteleport) | clearqueueonteleport clears all Luau source queued for execution after teleporting. |
| [`getclipboard`](#getclipboard) | getclipboard returns the text on the system clipboard. |
| [`getfflag`](#getfflag) | getfflag gets a Fast Flag value. |
| [`getfflagtype`](#getfflagtype) | getfflagtype returns the value type of a Fast Flag. |
| [`getfpscap`](#getfpscap) | getfpscap gets the current fps cap. |
| [`gethui`](#gethui) | gethui returns the cached hidden UI container or creates one for the current DataModel. |
| [`gethwid`](#gethwid) | gethwid returns the current hardware identifier. |
| [`getobjects`](#getobjects) | getobjects loads a game asset and returns its contents as Instances. |
| [`getprocessidentifier`](#getprocessidentifier) | getprocessidentifier returns the current process identifier. |
| [`httpget`](#httpget) | httpget performs an HTTP GET request and returns the response body. |
| [`httppost`](#httppost) | httppost sends an HTTP POST request and returns the response body. |
| [`identifyexecutor`](#identifyexecutor) | identifyexecutor returns information about the executor. |
| [`messagebox`](#messagebox) | messagebox displays a yielding Windows message box and returns the selected button. |
| [`queueonteleport`](#queueonteleport) | queueonteleport queues Luau source for execution after the next teleport. |
| [`request`](#request) | request performs an HTTP request described by options and returns a response table containing the status, headers, body, and success state. |
| [`setclipboard`](#setclipboard) | setclipboard copies a value's string representation to the system clipboard. |
| [`setfflag`](#setfflag) | setfflag sets a Fast Flag value. |
| [`setfpscap`](#setfpscap) | setfpscap sets the fps cap. |
| [`setrbxclipboard`](#setrbxclipboard) | setrbxclipboard copies a value's string representation using the Studio clipboard format. |

## `clearqueueonteleport`

### Description

clearqueueonteleport clears all Luau source queued for execution after teleporting.

### Syntax

```luau
clearqueueonteleport() -> ()
```

### Aliases

`clearteleportqueue`, `clear_teleport_queue`

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

This function has no function-specific error conditions.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
clearqueueonteleport()
-- expected: the operation completes without returning a value
```

## `getclipboard`

### Description

getclipboard returns the text on the system clipboard.

### Syntax

```luau
getclipboard() -> string
```

### Aliases

`get_clipboard`

### Parameters

This function has no parameters.

### Returns

Returns the clipboard text as UTF-8. Returns an empty string when the clipboard holds no text.

### Errors

Raises `clipboard is unavailable` when another program has the clipboard open.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
setclipboard("copied from Project Mommy")
print(getclipboard()) -- expected: "copied from Project Mommy"
```

## `getfflag`

### Description

getfflag gets a Fast Flag value.

### Syntax

```luau
getfflag(name: string) -> string
```

### Aliases

`get_fflag`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Case-sensitive name used by the operation. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `name` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
local result = getfflag("sample")
print(result) -- expected: string
```

## `getfflagtype`

### Description

getfflagtype returns the value type of a Fast Flag.

### Syntax

```luau
getfflagtype(name: string) -> string
```

### Aliases

`get_fflag_type`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Case-sensitive Fast Flag name. |

### Returns

Returns `"bool"`, `"int"` or `"string"`. Use it to pick the right value type for `setfflag`.

### Errors

Raises an argument error when `name` is not a string. Raises `could not determine FastFlag type: <reason>` when the flag does not exist or can't be read.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
local name = "FlagName"
if getfflagtype(name) == "bool" then
    setfflag(name, true)
end
```

## `getfpscap`

### Description

getfpscap gets the current fps cap.

### Syntax

```luau
getfpscap() -> number
```

### Aliases

`get_fps_cap`

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

This function has no function-specific error conditions.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
local result = getfpscap()
print(result) -- expected: number
```

## `gethui`

### Description

gethui returns the cached hidden UI container or creates one for the current DataModel.

### Syntax

```luau
gethui() -> Instance?
```

### Aliases

`get_hidden_gui`, `get_hui`

### Parameters

This function has no parameters.

### Returns

Returns the hidden UI container `Instance`, or `nil` when none can be created for the current DataModel.

### Errors

This function has no function-specific error conditions.

### Notes

Parent ScreenGuis to the returned container instead of PlayerGui or CoreGui. The same container is returned until the DataModel changes.

### Example

```luau
local container = gethui()
local screen = Instance.new("ScreenGui")
screen.Parent = container
print(screen.Parent == container) -- expected: true
```

## `gethwid`

### Description

gethwid returns the current hardware identifier.

### Syntax

```luau
gethwid() -> string
```

### Aliases

`get_hwid`

### Parameters

This function has no parameters.

### Returns

Returns `string`.

### Errors

This function has no function-specific error conditions.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
local result = gethwid()
print(result) -- expected: string
```

## `getobjects`

### Description

getobjects loads a game asset and returns its contents as Instances.

### Syntax

```luau
getobjects(asset: string) -> {Instance}
```

### Aliases

`get_objects`, `GetObjects`, `game:GetObjects`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `asset` | `string` | Asset content ID, such as `"rbxassetid://123456"`. |

### Returns

Returns an array holding the loaded root Instance. Returns an empty table when the asset can't be loaded.

### Errors

Raises an argument error when `asset` is not a string. Called as a method, `self` must be the DataModel.

### Notes

Also callable as `game:GetObjects(asset)`. Loading goes through `InsertService:LoadLocalAsset` and yields until it finishes.

### Example

```luau
local objects = game:GetObjects("rbxassetid://ASSET_ID")
local model = objects[1]
if model then
    model.Parent = workspace
end
```

## `getprocessidentifier`

### Description

getprocessidentifier returns the current process identifier.

### Syntax

```luau
getprocessidentifier() -> integer
```

### Aliases

`get_process_identifier`

### Parameters

This function has no parameters.

### Returns

Returns `integer`.

### Errors

This function has no function-specific error conditions.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
local result = getprocessidentifier()
print(result) -- expected: integer
```

## `httpget`

### Description

httpget performs an HTTP GET request and returns the response body. It yields until the response arrives.

### Syntax

```luau
httpget(url: string, no_cache?: boolean) -> string
```

### Aliases

`HttpGet`, `http_get`, `game:HttpGet`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `url` | `string` | HTTP or HTTPS URL to request. |
| `no_cache` | `boolean?` | When `true`, skips the response cache and sends `Cache-Control: no-cache` and `Pragma: no-cache`. Defaults to `false`, which may return a cached body from an earlier request to the same URL. |

### Returns

Returns the response body as a `string`.

### Errors

Raises an argument error when `url` is not a string, is empty, or does not use `http://` or `https://`. Network failures are propagated.

### Notes

Also callable as `game:HttpGet(url, no_cache)`. Successful responses are cached per Luau VM, so repeated calls for the same URL return the cached body unless `no_cache` is `true`.

### Example

```luau
local body = httpget("https://example.com/")
print(#body > 0) -- expected: true

local fresh = game:HttpGet("https://example.com/", true) -- bypasses the cache
```

## `httppost`

### Description

httppost sends an HTTP POST request and returns the response body. It yields until the response arrives.

### Syntax

```luau
httppost(url: string, body: string, content_type?: string) -> string
```

### Aliases

`HttpPost`, `http_post`, `game:HttpPost`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `url` | `string` | HTTP or HTTPS URL to send to. |
| `body` | `string` | Request body. |
| `content_type` | `string?` | `Content-Type` header. Defaults to `"application/json"`. |

### Returns

Returns the response body as a `string`.

### Errors

Raises an argument error when `url` or `body` is not a string, when `url` is empty or does not use `http://` or `https://`, or when `content_type` contains control characters. Network failures are propagated.

### Notes

Also callable as `game:HttpPost(url, body, content_type)`. Use `request` when you need the status code or response headers.

### Example

```luau
local response = httppost("https://example.com/api", '{"hello":"world"}')
print(response) -- expected: the response body

game:HttpPost("https://example.com/form", "a=1&b=2", "application/x-www-form-urlencoded")
```

## `identifyexecutor`

### Description

identifyexecutor returns information about the executor.

### Syntax

```luau
identifyexecutor() -> (string, string)
```

### Aliases

`getexecutorname`, `identify_executor`, `get_executor_name`

### Parameters

This function has no parameters.

### Returns

Returns `(string, string)`.

### Errors

This function has no function-specific error conditions.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
local result = identifyexecutor()
print(result) -- expected: (string, string)
```

## `messagebox`

### Description

messagebox displays a yielding Windows message box and returns the selected button.

### Syntax

```luau
messagebox(text: string, caption: string, flags: integer) -> integer
```

### Aliases

`message_box`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` | Text displayed or copied by the operation. |
| `caption` | `string` | Text displayed in the message-box title bar. |
| `flags` | `integer` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `integer`.

### Errors

Raises an argument error when `text` or `caption` or `flags` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
local result = messagebox("sample", "sample", 1)
print(result) -- expected: integer
```

## `queueonteleport`

### Description

queueonteleport queues Luau source for execution after the next teleport.

### Syntax

```luau
queueonteleport(source: string) -> ()
```

### Aliases

`queue_on_teleport`, `queueteleport`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `source` | `string` | Luau source text compiled or scheduled by the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `source` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
queueonteleport("return 1")
-- expected: the operation completes without returning a value
```

## `request`

### Description

request performs an HTTP request described by options and returns a response table containing the status, headers, body, and success state.

### Syntax

```luau
request(options: table) -> table
```

### Aliases

`http_request`, `httprequest`, `http.request`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | `table` | Options table controlling the operation. |

### Returns

Returns `table`.

### Errors

Raises an argument error when `options` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
local response = request({
    Url = "https://example.com/",
    Method = "GET",
})

print(response.StatusCode) -- expected: an HTTP status code
print(type(response.Body)) -- expected: "string"
```

## `setclipboard`

### Description

setclipboard copies a value's string representation to the system clipboard.

### Syntax

```luau
setclipboard(value: any) -> ()
```

### Aliases

`toclipboard`, `set_clipboard`, `to_clipboard`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
setclipboard("sample")
-- expected: the operation completes without returning a value
```

## `setfflag`

### Description

setfflag sets a Fast Flag value.

### Syntax

```luau
setfflag(name: string, value: string | boolean | number) -> ()
```

### Aliases

`set_fflag`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Case-sensitive name used by the operation. |
| `value` | `string | boolean | number` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `name` or `value` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
setfflag("FlagName", true)
-- expected: the operation completes without returning a value
```

## `setfpscap`

### Description

setfpscap sets the fps cap.

### Syntax

```luau
setfpscap(fps: number) -> ()
```

### Aliases

`set_fps_cap`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `fps` | `number` | Requested frame-rate cap. Use 0 for the implementation's uncapped mode. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `fps` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
setfpscap(1.0)
-- expected: the operation completes without returning a value
```

## `setrbxclipboard`

### Description

setrbxclipboard copies a value's string representation using the Studio clipboard format.

### Syntax

```luau
setrbxclipboard(value: any) -> ()
```

### Aliases

`set_rbx_clipboard`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `any` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an argument error when `value` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Operations that depend on the client, network, or operating system can fail even when their arguments are valid.

### Example

```luau
setrbxclipboard("sample")
-- expected: the operation completes without returning a value
```

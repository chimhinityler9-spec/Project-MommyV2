# Filter

Filter objects used by hook functions to choose which calls reach a hook.

## Function index

| Function | Summary |
| --- | --- |
| [`AllFilter.new`](#allfilter-new) | AllFilter.new creates a filter that matches when every child filter matches. |
| [`AnyFilter.new`](#anyfilter-new) | AnyFilter.new creates a filter that matches when any child filter matches. |
| [`ArgCountFilter.new`](#argcountfilter-new) | ArgCountFilter.new creates a filter that checks the argument count. |
| [`ArgumentFilter.new`](#argumentfilter-new) | ArgumentFilter.new creates a filter that compares one argument with a stored value. |
| [`CallerFilter.new`](#callerfilter-new) | CallerFilter.new creates a filter that checks whether the caller is an executor closure. |
| [`getfilter`](#getfilter) | getfilter creates a function that routes matching calls to one function and all other calls to another. |
| [`InstanceNameFilter.new`](#instancenamefilter-new) | InstanceNameFilter.new creates a filter that checks an Instance name. |
| [`InstanceTypeFilter.new`](#instancetypefilter-new) | InstanceTypeFilter.new creates a filter that checks an Instance class name. |
| [`NamecallFilter.new`](#namecallfilter-new) | NamecallFilter.new creates a filter that checks the active namecall method. |
| [`NotFilter.new`](#notfilter-new) | NotFilter.new creates a filter that reverses another filter. |
| [`TypeFilter.new`](#typefilter-new) | TypeFilter.new creates a filter that checks an argument's Luau type. |
| [`UserdataTypeFilter.new`](#userdatatypefilter-new) | UserdataTypeFilter.new creates a filter that checks a userdata type. |

## `AllFilter.new`

### Description

AllFilter.new creates a filter that matches when every child filter matches.

### Syntax

```luau
AllFilter.new(filters?: {FilterBase}) -> AllFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `filters` | `{FilterBase}?` | Array of FilterBase values combined by this filter. |

### Returns

Returns `AllFilter`.

### Errors

This function has no function-specific error conditions.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = AllFilter.new()
print(filter) -- expected: AllFilter
```

## `AnyFilter.new`

### Description

AnyFilter.new creates a filter that matches when any child filter matches.

### Syntax

```luau
AnyFilter.new(filters?: {FilterBase}) -> AnyFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `filters` | `{FilterBase}?` | Array of FilterBase values combined by this filter. |

### Returns

Returns `AnyFilter`.

### Errors

This function has no function-specific error conditions.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = AnyFilter.new()
print(filter) -- expected: AnyFilter
```

## `ArgCountFilter.new`

### Description

ArgCountFilter.new creates a filter that checks the argument count.

### Syntax

```luau
ArgCountFilter.new(argument_count: integer) -> ArgCountFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `argument_count` | `integer` | Exact number of arguments required for a match. |

### Returns

Returns `ArgCountFilter`.

### Errors

Raises an argument error when `argument_count` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = ArgCountFilter.new(1)
print(filter) -- expected: ArgCountFilter
```

## `ArgumentFilter.new`

### Description

ArgumentFilter.new creates a filter that compares one argument with a stored value.

### Syntax

```luau
ArgumentFilter.new(argument_index: integer, argument: any) -> ArgumentFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `argument_index` | `integer` | One-based argument position inspected by the filter. |
| `argument` | `any` | Value that the selected argument must equal. |

### Returns

Returns `ArgumentFilter`.

### Errors

Raises an argument error when `argument_index` or `argument` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = ArgumentFilter.new(1, "sample")
print(filter) -- expected: ArgumentFilter
```

## `CallerFilter.new`

### Description

CallerFilter.new creates a filter that checks whether the caller is an executor closure.

### Syntax

```luau
CallerFilter.new(invert: boolean) -> CallerFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `invert` | `boolean` | When true, reverses the caller check. |

### Returns

Returns `CallerFilter`.

### Errors

Raises an argument error when `invert` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = CallerFilter.new(true)
print(filter) -- expected: CallerFilter
```

## `getfilter`

### Description

getfilter creates a function that routes matching calls to one function and all other calls to another.

### Syntax

```luau
getfilter(filter: FilterBase, original: function, filtered: function) -> function
```

### Aliases

`get_filter`

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `filter` | `FilterBase` | FilterBase value that decides which calls reach the replacement. |
| `original` | `function` | Function called when the filter does not match. |
| `filtered` | `function` | Function invoked when the filter matches. |

### Returns

Returns `function`.

### Errors

Raises an argument error when `filter` or `original` or `filtered` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local routed = getfilter(
    TypeFilter.new(1, "string"),
    function(value)
        return "original: " .. tostring(value)
    end,
    function(value)
        return "filtered: " .. value
    end
)

print(routed("hello")) -- expected: "filtered: hello"
print(routed(10)) -- expected: "original: 10"
```

## `InstanceNameFilter.new`

### Description

InstanceNameFilter.new creates a filter that checks an Instance name.

### Syntax

```luau
InstanceNameFilter.new(argument_index: integer, instance_name: string) -> InstanceNameFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `argument_index` | `integer` | One-based argument position inspected by the filter. |
| `instance_name` | `string` | Exact Instance.Name value required for a match. |

### Returns

Returns `InstanceNameFilter`.

### Errors

Raises an argument error when `argument_index` or `instance_name` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = InstanceNameFilter.new(1, "sample")
print(filter) -- expected: InstanceNameFilter
```

## `InstanceTypeFilter.new`

### Description

InstanceTypeFilter.new creates a filter that checks an Instance class name.

### Syntax

```luau
InstanceTypeFilter.new(argument_index: integer, instance_type: string) -> InstanceTypeFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `argument_index` | `integer` | One-based argument position inspected by the filter. |
| `instance_type` | `string` | Class name accepted by Instance:IsA. |

### Returns

Returns `InstanceTypeFilter`.

### Errors

Raises an argument error when `argument_index` or `instance_type` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = InstanceTypeFilter.new(1, "sample")
print(filter) -- expected: InstanceTypeFilter
```

## `NamecallFilter.new`

### Description

NamecallFilter.new creates a filter that checks the active namecall method.

### Syntax

```luau
NamecallFilter.new(namecall_method: string) -> NamecallFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `namecall_method` | `string` | Namecall method that must be active for a match. |

### Returns

Returns `NamecallFilter`.

### Errors

Raises an argument error when `namecall_method` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = NamecallFilter.new("sample")
print(filter) -- expected: NamecallFilter
```

## `NotFilter.new`

### Description

NotFilter.new creates a filter that reverses another filter.

### Syntax

```luau
NotFilter.new(target: FilterBase) -> NotFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `FilterBase` | Filter or function targeted by the operation. |

### Returns

Returns `NotFilter`.

### Errors

Raises an argument error when `target` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = NotFilter.new(TypeFilter.new(1, "string"))
print(filter) -- expected: NotFilter
```

## `TypeFilter.new`

### Description

TypeFilter.new creates a filter that checks an argument's Luau type.

### Syntax

```luau
TypeFilter.new(argument_index: integer, argument_type: string) -> TypeFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `argument_index` | `integer` | One-based argument position inspected by the filter. |
| `argument_type` | `string` | Luau type name required at the selected argument position. |

### Returns

Returns `TypeFilter`.

### Errors

Raises an argument error when `argument_index` or `argument_type` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = TypeFilter.new(1, "string")
print(filter) -- expected: TypeFilter
```

## `UserdataTypeFilter.new`

### Description

UserdataTypeFilter.new creates a filter that checks a userdata type.

### Syntax

```luau
UserdataTypeFilter.new(argument_index: integer, userdata_type: userdata) -> UserdataTypeFilter
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `argument_index` | `integer` | One-based argument position inspected by the filter. |
| `userdata_type` | `userdata` | Userdata type required for a match. |

### Returns

Returns `UserdataTypeFilter`.

### Errors

Raises an argument error when `argument_index` or `userdata_type` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Filters are evaluated when the wrapped function runs. A filter does not call either branch during construction.

### Example

```luau
local filter = UserdataTypeFilter.new(1, newproxy(true))
print(filter) -- expected: UserdataTypeFilter
```

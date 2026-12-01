# Regex

Regex construction, matching, captures, and replacement.

## Function index

| Function | Summary |
| --- | --- |
| [`Regex.Escape`](#regex-escape) | Regex.Escape escapes text for use in a regular expression. |
| [`Regex.Match`](#regex-match) | Regex.Match returns the first match or nil. |
| [`Regex.MatchMany`](#regex-matchmany) | Regex.MatchMany returns every match in the input string. |
| [`Regex.new`](#regex-new) | Regex.new creates a Regex object. |
| [`Regex.Replace`](#regex-replace) | Regex.Replace replaces every match in a string and returns the result. |

## `Regex.Escape`

### Description

Regex.Escape escapes text for use in a regular expression.

### Syntax

```luau
Regex.Escape(contents: string) -> string
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `contents` | `string` | Bytes written or appended to the file. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `contents` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Patterns use the regular-expression syntax accepted by the bundled regex engine.

### Example

```luau
local result = Regex.Escape("sample")
print(result) -- expected: string
```

## `Regex.Match`

### Description

Regex.Match returns the first match or nil.

### Syntax

```luau
Regex.Match(contents: string) -> Match?
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `contents` | `string` | Bytes written or appended to the file. |

### Returns

Returns `Match` when available; otherwise returns nil.

### Errors

Raises an argument error when `contents` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Patterns use the regular-expression syntax accepted by the bundled regex engine.

### Example

```luau
local regex = Regex.new("\\d+")
local match = regex:Match("value 42")
print(match and match.Captures[1]) -- expected: Match?
```

## `Regex.MatchMany`

### Description

Regex.MatchMany returns every match in the input string.

### Syntax

```luau
Regex.MatchMany(contents: string) -> {Match}
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `contents` | `string` | Bytes written or appended to the file. |

### Returns

Returns an array of `Match` values. The array is empty when no values match.

### Errors

Raises an argument error when `contents` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Patterns use the regular-expression syntax accepted by the bundled regex engine.

### Example

```luau
local regex = Regex.new("\\d+")
for _, match in regex:MatchMany("1 2 3") do
    print(match.Captures[1]) -- expected: {Match}
end
```

## `Regex.new`

### Description

Regex.new creates a Regex object.

### Syntax

```luau
Regex.new(pattern: string) -> Regex
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `pattern` | `string` | Regular-expression pattern compiled by Regex.new. |

### Returns

Returns `Regex`.

### Errors

Raises an argument error when `pattern` has an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Patterns use the regular-expression syntax accepted by the bundled regex engine.

### Example

```luau
local result = Regex.new("sample")
print(result) -- expected: Regex
```

## `Regex.Replace`

### Description

Regex.Replace replaces every match in a string and returns the result.

### Syntax

```luau
Regex.Replace(contents: string, replace_with: string) -> string
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `contents` | `string` | Text to search. |
| `replace_with` | `string` | Replacement for each match. `$1`, `$2` and so on insert capture groups, `$&` inserts the whole match. |

### Returns

Returns `string`.

### Errors

Raises an argument error when `contents` or `replace_with` have an unsupported type or value. Errors from the underlying operation are propagated.

### Notes

Patterns use the regular-expression syntax accepted by the bundled regex engine.

### Example

```luau
local regex = Regex.new("cat")
print(regex:Replace("cat and cat", "dog")) -- expected: "dog and dog"
```

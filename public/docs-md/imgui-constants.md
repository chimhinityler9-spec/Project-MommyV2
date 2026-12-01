# ImGui constants

These global integer constants are registered with the ImGui functions. Combine compatible flags with `bit32.bor`.

```luau
local flags = bit32.bor(ImGuiWindowFlags_NoResize, ImGuiWindowFlags_NoCollapse)
```

## ImGuiBackendFlags

- `ImGuiBackendFlags_HasGamepad`
- `ImGuiBackendFlags_HasMouseCursors`
- `ImGuiBackendFlags_HasMouseHoveredViewport`
- `ImGuiBackendFlags_HasSetMousePos`
- `ImGuiBackendFlags_None`
- `ImGuiBackendFlags_PlatformHasViewports`
- `ImGuiBackendFlags_RendererHasViewports`
- `ImGuiBackendFlags_RendererHasVtxOffset`

## ImGuiButtonFlags

- `ImGuiButtonFlags_EnableNav`
- `ImGuiButtonFlags_MouseButtonLeft`
- `ImGuiButtonFlags_MouseButtonMask_`
- `ImGuiButtonFlags_MouseButtonMiddle`
- `ImGuiButtonFlags_MouseButtonRight`
- `ImGuiButtonFlags_None`

## ImGuiChildFlags

- `ImGuiChildFlags_AlwaysAutoResize`
- `ImGuiChildFlags_AlwaysUseWindowPadding`
- `ImGuiChildFlags_AutoResizeX`
- `ImGuiChildFlags_AutoResizeY`
- `ImGuiChildFlags_Border`
- `ImGuiChildFlags_Borders`
- `ImGuiChildFlags_FrameStyle`
- `ImGuiChildFlags_NavFlattened`
- `ImGuiChildFlags_None`
- `ImGuiChildFlags_ResizeX`
- `ImGuiChildFlags_ResizeY`

## ImGuiCol

- `ImGuiCol_Border`
- `ImGuiCol_BorderShadow`
- `ImGuiCol_Button`
- `ImGuiCol_ButtonActive`
- `ImGuiCol_ButtonHovered`
- `ImGuiCol_COUNT`
- `ImGuiCol_CheckMark`
- `ImGuiCol_ChildBg`
- `ImGuiCol_DockingEmptyBg`
- `ImGuiCol_DockingPreview`
- `ImGuiCol_DragDropTarget`
- `ImGuiCol_FrameBg`
- `ImGuiCol_FrameBgActive`
- `ImGuiCol_FrameBgHovered`
- `ImGuiCol_Header`
- `ImGuiCol_HeaderActive`
- `ImGuiCol_HeaderHovered`
- `ImGuiCol_MenuBarBg`
- `ImGuiCol_ModalWindowDimBg`
- `ImGuiCol_NavCursor`
- `ImGuiCol_NavHighlight`
- `ImGuiCol_NavWindowingDimBg`
- `ImGuiCol_NavWindowingHighlight`
- `ImGuiCol_PlotHistogram`
- `ImGuiCol_PlotHistogramHovered`
- `ImGuiCol_PlotLines`
- `ImGuiCol_PlotLinesHovered`
- `ImGuiCol_PopupBg`
- `ImGuiCol_ResizeGrip`
- `ImGuiCol_ResizeGripActive`
- `ImGuiCol_ResizeGripHovered`
- `ImGuiCol_ScrollbarBg`
- `ImGuiCol_ScrollbarGrab`
- `ImGuiCol_ScrollbarGrabActive`
- `ImGuiCol_ScrollbarGrabHovered`
- `ImGuiCol_Separator`
- `ImGuiCol_SeparatorActive`
- `ImGuiCol_SeparatorHovered`
- `ImGuiCol_SliderGrab`
- `ImGuiCol_SliderGrabActive`
- `ImGuiCol_Tab`
- `ImGuiCol_TabActive`
- `ImGuiCol_TabDimmed`
- `ImGuiCol_TabDimmedSelected`
- `ImGuiCol_TabDimmedSelectedOverline`
- `ImGuiCol_TabHovered`
- `ImGuiCol_TabSelected`
- `ImGuiCol_TabSelectedOverline`
- `ImGuiCol_TabUnfocused`
- `ImGuiCol_TabUnfocusedActive`
- `ImGuiCol_TableBorderLight`
- `ImGuiCol_TableBorderStrong`
- `ImGuiCol_TableHeaderBg`
- `ImGuiCol_TableRowBg`
- `ImGuiCol_TableRowBgAlt`
- `ImGuiCol_Text`
- `ImGuiCol_TextDisabled`
- `ImGuiCol_TextLink`
- `ImGuiCol_TextSelectedBg`
- `ImGuiCol_TitleBg`
- `ImGuiCol_TitleBgActive`
- `ImGuiCol_TitleBgCollapsed`
- `ImGuiCol_WindowBg`

## ImGuiColorEditFlags

- `ImGuiColorEditFlags_AlphaBar`
- `ImGuiColorEditFlags_AlphaMask_`
- `ImGuiColorEditFlags_AlphaNoBg`
- `ImGuiColorEditFlags_AlphaOpaque`
- `ImGuiColorEditFlags_AlphaPreview`
- `ImGuiColorEditFlags_AlphaPreviewHalf`
- `ImGuiColorEditFlags_DataTypeMask_`
- `ImGuiColorEditFlags_DefaultOptions_`
- `ImGuiColorEditFlags_DisplayHSV`
- `ImGuiColorEditFlags_DisplayHex`
- `ImGuiColorEditFlags_DisplayMask_`
- `ImGuiColorEditFlags_DisplayRGB`
- `ImGuiColorEditFlags_Float`
- `ImGuiColorEditFlags_HDR`
- `ImGuiColorEditFlags_InputHSV`
- `ImGuiColorEditFlags_InputMask_`
- `ImGuiColorEditFlags_InputRGB`
- `ImGuiColorEditFlags_NoAlpha`
- `ImGuiColorEditFlags_NoBorder`
- `ImGuiColorEditFlags_NoDragDrop`
- `ImGuiColorEditFlags_NoInputs`
- `ImGuiColorEditFlags_NoLabel`
- `ImGuiColorEditFlags_NoOptions`
- `ImGuiColorEditFlags_NoPicker`
- `ImGuiColorEditFlags_NoSidePreview`
- `ImGuiColorEditFlags_NoSmallPreview`
- `ImGuiColorEditFlags_NoTooltip`
- `ImGuiColorEditFlags_None`
- `ImGuiColorEditFlags_PickerHueBar`
- `ImGuiColorEditFlags_PickerHueWheel`
- `ImGuiColorEditFlags_PickerMask_`
- `ImGuiColorEditFlags_Uint8`

## ImGuiComboFlags

- `ImGuiComboFlags_HeightLarge`
- `ImGuiComboFlags_HeightLargest`
- `ImGuiComboFlags_HeightMask_`
- `ImGuiComboFlags_HeightRegular`
- `ImGuiComboFlags_HeightSmall`
- `ImGuiComboFlags_NoArrowButton`
- `ImGuiComboFlags_NoPreview`
- `ImGuiComboFlags_None`
- `ImGuiComboFlags_PopupAlignLeft`
- `ImGuiComboFlags_WidthFitPreview`

## ImGuiCond

- `ImGuiCond_Always`
- `ImGuiCond_Appearing`
- `ImGuiCond_FirstUseEver`
- `ImGuiCond_None`
- `ImGuiCond_Once`

## ImGuiConfigFlags

- `ImGuiConfigFlags_DockingEnable`
- `ImGuiConfigFlags_DpiEnableScaleFonts`
- `ImGuiConfigFlags_DpiEnableScaleViewports`
- `ImGuiConfigFlags_IsSRGB`
- `ImGuiConfigFlags_IsTouchScreen`
- `ImGuiConfigFlags_NavEnableGamepad`
- `ImGuiConfigFlags_NavEnableKeyboard`
- `ImGuiConfigFlags_NavEnableSetMousePos`
- `ImGuiConfigFlags_NavNoCaptureKeyboard`
- `ImGuiConfigFlags_NoKeyboard`
- `ImGuiConfigFlags_NoMouse`
- `ImGuiConfigFlags_NoMouseCursorChange`
- `ImGuiConfigFlags_None`
- `ImGuiConfigFlags_ViewportsEnable`

## ImGuiDir

- `ImGuiDir_Down`
- `ImGuiDir_Left`
- `ImGuiDir_None`
- `ImGuiDir_Right`
- `ImGuiDir_Up`

## ImGuiDockNodeFlags

- `ImGuiDockNodeFlags_AutoHideTabBar`
- `ImGuiDockNodeFlags_KeepAliveOnly`
- `ImGuiDockNodeFlags_NoDockingInCentralNode`
- `ImGuiDockNodeFlags_NoDockingOverCentralNode`
- `ImGuiDockNodeFlags_NoDockingSplit`
- `ImGuiDockNodeFlags_NoResize`
- `ImGuiDockNodeFlags_NoSplit`
- `ImGuiDockNodeFlags_NoUndocking`
- `ImGuiDockNodeFlags_None`
- `ImGuiDockNodeFlags_PassthruCentralNode`

## ImGuiDragDropFlags

- `ImGuiDragDropFlags_AcceptBeforeDelivery`
- `ImGuiDragDropFlags_AcceptNoDrawDefaultRect`
- `ImGuiDragDropFlags_AcceptNoPreviewTooltip`
- `ImGuiDragDropFlags_AcceptPeekOnly`
- `ImGuiDragDropFlags_None`
- `ImGuiDragDropFlags_PayloadAutoExpire`
- `ImGuiDragDropFlags_PayloadNoCrossContext`
- `ImGuiDragDropFlags_PayloadNoCrossProcess`
- `ImGuiDragDropFlags_SourceAllowNullID`
- `ImGuiDragDropFlags_SourceAutoExpirePayload`
- `ImGuiDragDropFlags_SourceExtern`
- `ImGuiDragDropFlags_SourceNoDisableHover`
- `ImGuiDragDropFlags_SourceNoHoldToOpenOthers`
- `ImGuiDragDropFlags_SourceNoPreviewTooltip`

## ImGuiFocusedFlags

- `ImGuiFocusedFlags_AnyWindow`
- `ImGuiFocusedFlags_ChildWindows`
- `ImGuiFocusedFlags_DockHierarchy`
- `ImGuiFocusedFlags_NoPopupHierarchy`
- `ImGuiFocusedFlags_None`
- `ImGuiFocusedFlags_RootAndChildWindows`
- `ImGuiFocusedFlags_RootWindow`

## ImGuiHoveredFlags

- `ImGuiHoveredFlags_AllowWhenBlockedByActiveItem`
- `ImGuiHoveredFlags_AllowWhenBlockedByModal`
- `ImGuiHoveredFlags_AllowWhenBlockedByPopup`
- `ImGuiHoveredFlags_AllowWhenDisabled`
- `ImGuiHoveredFlags_AllowWhenOverlapped`
- `ImGuiHoveredFlags_AllowWhenOverlappedByItem`
- `ImGuiHoveredFlags_AllowWhenOverlappedByWindow`
- `ImGuiHoveredFlags_AnyWindow`
- `ImGuiHoveredFlags_ChildWindows`
- `ImGuiHoveredFlags_DelayNone`
- `ImGuiHoveredFlags_DelayNormal`
- `ImGuiHoveredFlags_DelayShort`
- `ImGuiHoveredFlags_DockHierarchy`
- `ImGuiHoveredFlags_ForTooltip`
- `ImGuiHoveredFlags_NoNavOverride`
- `ImGuiHoveredFlags_NoPopupHierarchy`
- `ImGuiHoveredFlags_NoSharedDelay`
- `ImGuiHoveredFlags_None`
- `ImGuiHoveredFlags_RectOnly`
- `ImGuiHoveredFlags_RootAndChildWindows`
- `ImGuiHoveredFlags_RootWindow`
- `ImGuiHoveredFlags_Stationary`

## ImGuiInputFlags

- `ImGuiInputFlags_None`
- `ImGuiInputFlags_Repeat`
- `ImGuiInputFlags_RouteActive`
- `ImGuiInputFlags_RouteAlways`
- `ImGuiInputFlags_RouteFocused`
- `ImGuiInputFlags_RouteFromRootWindow`
- `ImGuiInputFlags_RouteGlobal`
- `ImGuiInputFlags_RouteOverActive`
- `ImGuiInputFlags_RouteOverFocused`
- `ImGuiInputFlags_RouteUnlessBgFocused`
- `ImGuiInputFlags_Tooltip`

## ImGuiInputTextFlags

- `ImGuiInputTextFlags_AllowTabInput`
- `ImGuiInputTextFlags_AlwaysOverwrite`
- `ImGuiInputTextFlags_AutoSelectAll`
- `ImGuiInputTextFlags_CallbackAlways`
- `ImGuiInputTextFlags_CallbackCharFilter`
- `ImGuiInputTextFlags_CallbackCompletion`
- `ImGuiInputTextFlags_CallbackEdit`
- `ImGuiInputTextFlags_CallbackHistory`
- `ImGuiInputTextFlags_CallbackResize`
- `ImGuiInputTextFlags_CharsDecimal`
- `ImGuiInputTextFlags_CharsHexadecimal`
- `ImGuiInputTextFlags_CharsNoBlank`
- `ImGuiInputTextFlags_CharsScientific`
- `ImGuiInputTextFlags_CharsUppercase`
- `ImGuiInputTextFlags_CtrlEnterForNewLine`
- `ImGuiInputTextFlags_DisplayEmptyRefVal`
- `ImGuiInputTextFlags_ElideLeft`
- `ImGuiInputTextFlags_EnterReturnsTrue`
- `ImGuiInputTextFlags_EscapeClearsAll`
- `ImGuiInputTextFlags_NoHorizontalScroll`
- `ImGuiInputTextFlags_NoUndoRedo`
- `ImGuiInputTextFlags_None`
- `ImGuiInputTextFlags_ParseEmptyRefVal`
- `ImGuiInputTextFlags_Password`
- `ImGuiInputTextFlags_ReadOnly`

## ImGuiItemFlags

- `ImGuiItemFlags_AllowDuplicateId`
- `ImGuiItemFlags_AutoClosePopups`
- `ImGuiItemFlags_ButtonRepeat`
- `ImGuiItemFlags_NoNav`
- `ImGuiItemFlags_NoNavDefaultFocus`
- `ImGuiItemFlags_NoTabStop`
- `ImGuiItemFlags_None`

## ImGuiKey

- `ImGuiKey_0`
- `ImGuiKey_A`
- `ImGuiKey_Apostrophe`
- `ImGuiKey_AppBack`
- `ImGuiKey_AppForward`
- `ImGuiKey_Backslash`
- `ImGuiKey_Backspace`
- `ImGuiKey_COUNT`
- `ImGuiKey_CapsLock`
- `ImGuiKey_Comma`
- `ImGuiKey_Delete`
- `ImGuiKey_DownArrow`
- `ImGuiKey_End`
- `ImGuiKey_Enter`
- `ImGuiKey_Equal`
- `ImGuiKey_Escape`
- `ImGuiKey_F1`
- `ImGuiKey_F13`
- `ImGuiKey_F19`
- `ImGuiKey_F7`
- `ImGuiKey_GamepadBack`
- `ImGuiKey_GamepadDpadDown`
- `ImGuiKey_GamepadDpadLeft`
- `ImGuiKey_GamepadDpadRight`
- `ImGuiKey_GamepadDpadUp`
- `ImGuiKey_GamepadFaceDown`
- `ImGuiKey_GamepadFaceLeft`
- `ImGuiKey_GamepadFaceRight`
- `ImGuiKey_GamepadFaceUp`
- `ImGuiKey_GamepadL1`
- `ImGuiKey_GamepadL2`
- `ImGuiKey_GamepadL3`
- `ImGuiKey_GamepadLStickDown`
- `ImGuiKey_GamepadLStickLeft`
- `ImGuiKey_GamepadLStickRight`
- `ImGuiKey_GamepadLStickUp`
- `ImGuiKey_GamepadR1`
- `ImGuiKey_GamepadR2`
- `ImGuiKey_GamepadR3`
- `ImGuiKey_GamepadRStickDown`
- `ImGuiKey_GamepadRStickLeft`
- `ImGuiKey_GamepadRStickRight`
- `ImGuiKey_GamepadRStickUp`
- `ImGuiKey_GamepadStart`
- `ImGuiKey_GraveAccent`
- `ImGuiKey_Home`
- `ImGuiKey_Insert`
- `ImGuiKey_K`
- `ImGuiKey_Keypad0`
- `ImGuiKey_Keypad5`
- `ImGuiKey_KeypadAdd`
- `ImGuiKey_KeypadDecimal`
- `ImGuiKey_KeypadDivide`
- `ImGuiKey_KeypadEnter`
- `ImGuiKey_KeypadEqual`
- `ImGuiKey_KeypadMultiply`
- `ImGuiKey_KeypadSubtract`
- `ImGuiKey_LeftArrow`
- `ImGuiKey_LeftBracket`
- `ImGuiKey_LeftCtrl`
- `ImGuiKey_Menu`
- `ImGuiKey_Minus`
- `ImGuiKey_ModCtrl`
- `ImGuiKey_MouseLeft`
- `ImGuiKey_NamedKey_BEGIN`
- `ImGuiKey_NamedKey_COUNT`
- `ImGuiKey_NamedKey_END`
- `ImGuiKey_None`
- `ImGuiKey_NumLock`
- `ImGuiKey_Oem102`
- `ImGuiKey_PageDown`
- `ImGuiKey_PageUp`
- `ImGuiKey_Pause`
- `ImGuiKey_Period`
- `ImGuiKey_PrintScreen`
- `ImGuiKey_ReservedForModCtrl`
- `ImGuiKey_RightArrow`
- `ImGuiKey_RightBracket`
- `ImGuiKey_RightCtrl`
- `ImGuiKey_ScrollLock`
- `ImGuiKey_Semicolon`
- `ImGuiKey_Slash`
- `ImGuiKey_Space`
- `ImGuiKey_Tab`
- `ImGuiKey_U`
- `ImGuiKey_UpArrow`

## ImGuiMouseButton

- `ImGuiMouseButton_COUNT`
- `ImGuiMouseButton_Left`
- `ImGuiMouseButton_Middle`
- `ImGuiMouseButton_Right`

## ImGuiMouseCursor

- `ImGuiMouseCursor_Arrow`
- `ImGuiMouseCursor_Hand`
- `ImGuiMouseCursor_None`
- `ImGuiMouseCursor_NotAllowed`
- `ImGuiMouseCursor_Progress`
- `ImGuiMouseCursor_ResizeAll`
- `ImGuiMouseCursor_ResizeEW`
- `ImGuiMouseCursor_ResizeNESW`
- `ImGuiMouseCursor_ResizeNS`
- `ImGuiMouseCursor_ResizeNWSE`
- `ImGuiMouseCursor_TextInput`
- `ImGuiMouseCursor_Wait`

## ImGuiMultiSelectFlags

- `ImGuiMultiSelectFlags_BoxSelect1d`
- `ImGuiMultiSelectFlags_BoxSelect2d`
- `ImGuiMultiSelectFlags_BoxSelectNoScroll`
- `ImGuiMultiSelectFlags_ClearOnClickVoid`
- `ImGuiMultiSelectFlags_ClearOnEscape`
- `ImGuiMultiSelectFlags_NavWrapX`
- `ImGuiMultiSelectFlags_NoAutoClear`
- `ImGuiMultiSelectFlags_NoAutoClearOnReselect`
- `ImGuiMultiSelectFlags_NoAutoSelect`
- `ImGuiMultiSelectFlags_NoRangeSelect`
- `ImGuiMultiSelectFlags_NoSelectAll`
- `ImGuiMultiSelectFlags_None`
- `ImGuiMultiSelectFlags_ScopeRect`
- `ImGuiMultiSelectFlags_ScopeWindow`
- `ImGuiMultiSelectFlags_SelectOnClick`
- `ImGuiMultiSelectFlags_SelectOnClickRelease`
- `ImGuiMultiSelectFlags_SingleSelect`

## ImGuiPopupFlags

- `ImGuiPopupFlags_AnyPopup`
- `ImGuiPopupFlags_AnyPopupId`
- `ImGuiPopupFlags_AnyPopupLevel`
- `ImGuiPopupFlags_MouseButtonDefault_`
- `ImGuiPopupFlags_MouseButtonLeft`
- `ImGuiPopupFlags_MouseButtonMask_`
- `ImGuiPopupFlags_MouseButtonMiddle`
- `ImGuiPopupFlags_MouseButtonRight`
- `ImGuiPopupFlags_NoOpenOverExistingPopup`
- `ImGuiPopupFlags_NoOpenOverItems`
- `ImGuiPopupFlags_NoReopen`
- `ImGuiPopupFlags_None`

## ImGuiSelectableFlags

- `ImGuiSelectableFlags_AllowDoubleClick`
- `ImGuiSelectableFlags_AllowItemOverlap`
- `ImGuiSelectableFlags_AllowOverlap`
- `ImGuiSelectableFlags_Disabled`
- `ImGuiSelectableFlags_DontClosePopups`
- `ImGuiSelectableFlags_Highlight`
- `ImGuiSelectableFlags_NoAutoClosePopups`
- `ImGuiSelectableFlags_None`
- `ImGuiSelectableFlags_SpanAllColumns`

## ImGuiSliderFlags

- `ImGuiSliderFlags_AlwaysClamp`
- `ImGuiSliderFlags_ClampOnInput`
- `ImGuiSliderFlags_ClampZeroRange`
- `ImGuiSliderFlags_InvalidMask_`
- `ImGuiSliderFlags_Logarithmic`
- `ImGuiSliderFlags_NoInput`
- `ImGuiSliderFlags_NoRoundToFormat`
- `ImGuiSliderFlags_NoSpeedTweaks`
- `ImGuiSliderFlags_None`
- `ImGuiSliderFlags_WrapAround`

## ImGuiStyleVar

- `ImGuiStyleVar_Alpha`
- `ImGuiStyleVar_ButtonTextAlign`
- `ImGuiStyleVar_CellPadding`
- `ImGuiStyleVar_ChildBorderSize`
- `ImGuiStyleVar_ChildRounding`
- `ImGuiStyleVar_DisabledAlpha`
- `ImGuiStyleVar_DockingSeparatorSize`
- `ImGuiStyleVar_FrameBorderSize`
- `ImGuiStyleVar_FramePadding`
- `ImGuiStyleVar_FrameRounding`
- `ImGuiStyleVar_GrabMinSize`
- `ImGuiStyleVar_GrabRounding`
- `ImGuiStyleVar_ImageBorderSize`
- `ImGuiStyleVar_IndentSpacing`
- `ImGuiStyleVar_ItemInnerSpacing`
- `ImGuiStyleVar_ItemSpacing`
- `ImGuiStyleVar_PopupBorderSize`
- `ImGuiStyleVar_PopupRounding`
- `ImGuiStyleVar_ScrollbarRounding`
- `ImGuiStyleVar_ScrollbarSize`
- `ImGuiStyleVar_SelectableTextAlign`
- `ImGuiStyleVar_SeparatorTextAlign`
- `ImGuiStyleVar_SeparatorTextBorderSize`
- `ImGuiStyleVar_SeparatorTextPadding`
- `ImGuiStyleVar_TabBarBorderSize`
- `ImGuiStyleVar_TabBarOverlineSize`
- `ImGuiStyleVar_TabBorderSize`
- `ImGuiStyleVar_TabRounding`
- `ImGuiStyleVar_TableAngledHeadersAngle`
- `ImGuiStyleVar_TableAngledHeadersTextAlign`
- `ImGuiStyleVar_WindowBorderSize`
- `ImGuiStyleVar_WindowMinSize`
- `ImGuiStyleVar_WindowPadding`
- `ImGuiStyleVar_WindowRounding`
- `ImGuiStyleVar_WindowTitleAlign`

## ImGuiTabBarFlags

- `ImGuiTabBarFlags_AutoSelectNewTabs`
- `ImGuiTabBarFlags_DrawSelectedOverline`
- `ImGuiTabBarFlags_FittingPolicyDefault_`
- `ImGuiTabBarFlags_FittingPolicyMask_`
- `ImGuiTabBarFlags_FittingPolicyResizeDown`
- `ImGuiTabBarFlags_FittingPolicyScroll`
- `ImGuiTabBarFlags_NoCloseWithMiddleMouseButton`
- `ImGuiTabBarFlags_NoTabListScrollingButtons`
- `ImGuiTabBarFlags_NoTooltip`
- `ImGuiTabBarFlags_None`
- `ImGuiTabBarFlags_Reorderable`
- `ImGuiTabBarFlags_TabListPopupButton`

## ImGuiTabItemFlags

- `ImGuiTabItemFlags_Leading`
- `ImGuiTabItemFlags_NoAssumedClosure`
- `ImGuiTabItemFlags_NoCloseWithMiddleMouseButton`
- `ImGuiTabItemFlags_NoPushId`
- `ImGuiTabItemFlags_NoReorder`
- `ImGuiTabItemFlags_NoTooltip`
- `ImGuiTabItemFlags_None`
- `ImGuiTabItemFlags_SetSelected`
- `ImGuiTabItemFlags_Trailing`
- `ImGuiTabItemFlags_UnsavedDocument`

## ImGuiTableColumnFlags

- `ImGuiTableColumnFlags_AngledHeader`
- `ImGuiTableColumnFlags_DefaultHide`
- `ImGuiTableColumnFlags_DefaultSort`
- `ImGuiTableColumnFlags_Disabled`
- `ImGuiTableColumnFlags_IndentDisable`
- `ImGuiTableColumnFlags_IndentEnable`
- `ImGuiTableColumnFlags_IndentMask_`
- `ImGuiTableColumnFlags_IsEnabled`
- `ImGuiTableColumnFlags_IsHovered`
- `ImGuiTableColumnFlags_IsSorted`
- `ImGuiTableColumnFlags_IsVisible`
- `ImGuiTableColumnFlags_NoClip`
- `ImGuiTableColumnFlags_NoDirectResize_`
- `ImGuiTableColumnFlags_NoHeaderLabel`
- `ImGuiTableColumnFlags_NoHeaderWidth`
- `ImGuiTableColumnFlags_NoHide`
- `ImGuiTableColumnFlags_NoReorder`
- `ImGuiTableColumnFlags_NoResize`
- `ImGuiTableColumnFlags_NoSort`
- `ImGuiTableColumnFlags_NoSortAscending`
- `ImGuiTableColumnFlags_NoSortDescending`
- `ImGuiTableColumnFlags_None`
- `ImGuiTableColumnFlags_PreferSortAscending`
- `ImGuiTableColumnFlags_PreferSortDescending`
- `ImGuiTableColumnFlags_StatusMask_`
- `ImGuiTableColumnFlags_WidthFixed`
- `ImGuiTableColumnFlags_WidthMask_`
- `ImGuiTableColumnFlags_WidthStretch`

## ImGuiTableFlags

- `ImGuiTableFlags_Borders`
- `ImGuiTableFlags_BordersH`
- `ImGuiTableFlags_BordersInner`
- `ImGuiTableFlags_BordersInnerH`
- `ImGuiTableFlags_BordersInnerV`
- `ImGuiTableFlags_BordersOuter`
- `ImGuiTableFlags_BordersOuterH`
- `ImGuiTableFlags_BordersOuterV`
- `ImGuiTableFlags_BordersV`
- `ImGuiTableFlags_ContextMenuInBody`
- `ImGuiTableFlags_Hideable`
- `ImGuiTableFlags_HighlightHoveredColumn`
- `ImGuiTableFlags_NoBordersInBody`
- `ImGuiTableFlags_NoBordersInBodyUntilResize`
- `ImGuiTableFlags_NoClip`
- `ImGuiTableFlags_NoHostExtendX`
- `ImGuiTableFlags_NoHostExtendY`
- `ImGuiTableFlags_NoKeepColumnsVisible`
- `ImGuiTableFlags_NoPadInnerX`
- `ImGuiTableFlags_NoPadOuterX`
- `ImGuiTableFlags_NoSavedSettings`
- `ImGuiTableFlags_None`
- `ImGuiTableFlags_PadOuterX`
- `ImGuiTableFlags_PreciseWidths`
- `ImGuiTableFlags_Reorderable`
- `ImGuiTableFlags_Resizable`
- `ImGuiTableFlags_RowBg`
- `ImGuiTableFlags_ScrollX`
- `ImGuiTableFlags_ScrollY`
- `ImGuiTableFlags_SizingFixedFit`
- `ImGuiTableFlags_SizingFixedSame`
- `ImGuiTableFlags_SizingMask_`
- `ImGuiTableFlags_SizingStretchProp`
- `ImGuiTableFlags_SizingStretchSame`
- `ImGuiTableFlags_SortMulti`
- `ImGuiTableFlags_SortTristate`
- `ImGuiTableFlags_Sortable`

## ImGuiTableRowFlags

- `ImGuiTableRowFlags_Headers`
- `ImGuiTableRowFlags_None`

## ImGuiTreeNodeFlags

- `ImGuiTreeNodeFlags_AllowItemOverlap`
- `ImGuiTreeNodeFlags_AllowOverlap`
- `ImGuiTreeNodeFlags_Bullet`
- `ImGuiTreeNodeFlags_CollapsingHeader`
- `ImGuiTreeNodeFlags_DefaultOpen`
- `ImGuiTreeNodeFlags_FramePadding`
- `ImGuiTreeNodeFlags_Framed`
- `ImGuiTreeNodeFlags_LabelSpanAllColumns`
- `ImGuiTreeNodeFlags_Leaf`
- `ImGuiTreeNodeFlags_NavLeftJumpsBackHere`
- `ImGuiTreeNodeFlags_NoAutoOpenOnLog`
- `ImGuiTreeNodeFlags_NoTreePushOnOpen`
- `ImGuiTreeNodeFlags_None`
- `ImGuiTreeNodeFlags_OpenOnArrow`
- `ImGuiTreeNodeFlags_OpenOnDoubleClick`
- `ImGuiTreeNodeFlags_Selected`
- `ImGuiTreeNodeFlags_SpanAllColumns`
- `ImGuiTreeNodeFlags_SpanAvailWidth`
- `ImGuiTreeNodeFlags_SpanFullWidth`
- `ImGuiTreeNodeFlags_SpanLabelWidth`
- `ImGuiTreeNodeFlags_SpanTextWidth`

## ImGuiViewportFlags

- `ImGuiViewportFlags_CanHostOtherWindows`
- `ImGuiViewportFlags_IsFocused`
- `ImGuiViewportFlags_IsMinimized`
- `ImGuiViewportFlags_IsPlatformMonitor`
- `ImGuiViewportFlags_IsPlatformWindow`
- `ImGuiViewportFlags_NoAutoMerge`
- `ImGuiViewportFlags_NoDecoration`
- `ImGuiViewportFlags_NoFocusOnAppearing`
- `ImGuiViewportFlags_NoFocusOnClick`
- `ImGuiViewportFlags_NoInputs`
- `ImGuiViewportFlags_NoRendererClear`
- `ImGuiViewportFlags_NoTaskBarIcon`
- `ImGuiViewportFlags_None`
- `ImGuiViewportFlags_OwnedByApp`
- `ImGuiViewportFlags_TopMost`

## ImGuiWindowFlags

- `ImGuiWindowFlags_AlwaysAutoResize`
- `ImGuiWindowFlags_AlwaysHorizontalScrollbar`
- `ImGuiWindowFlags_AlwaysUseWindowPadding`
- `ImGuiWindowFlags_AlwaysVerticalScrollbar`
- `ImGuiWindowFlags_ChildMenu`
- `ImGuiWindowFlags_ChildWindow`
- `ImGuiWindowFlags_DockNodeHost`
- `ImGuiWindowFlags_HorizontalScrollbar`
- `ImGuiWindowFlags_MenuBar`
- `ImGuiWindowFlags_Modal`
- `ImGuiWindowFlags_NavFlattened`
- `ImGuiWindowFlags_NoBackground`
- `ImGuiWindowFlags_NoBringToFrontOnFocus`
- `ImGuiWindowFlags_NoCollapse`
- `ImGuiWindowFlags_NoDecoration`
- `ImGuiWindowFlags_NoDocking`
- `ImGuiWindowFlags_NoFocusOnAppearing`
- `ImGuiWindowFlags_NoInputs`
- `ImGuiWindowFlags_NoMouseInputs`
- `ImGuiWindowFlags_NoMove`
- `ImGuiWindowFlags_NoNav`
- `ImGuiWindowFlags_NoNavFocus`
- `ImGuiWindowFlags_NoNavInputs`
- `ImGuiWindowFlags_NoResize`
- `ImGuiWindowFlags_NoSavedSettings`
- `ImGuiWindowFlags_NoScrollWithMouse`
- `ImGuiWindowFlags_NoScrollbar`
- `ImGuiWindowFlags_NoTitleBar`
- `ImGuiWindowFlags_None`
- `ImGuiWindowFlags_Popup`
- `ImGuiWindowFlags_Tooltip`
- `ImGuiWindowFlags_UnsavedDocument`

## Other

- `ImGuiDataType_Bool`
- `ImGuiDataType_Double`
- `ImGuiDataType_Float`
- `ImGuiDataType_S16`
- `ImGuiDataType_S32`
- `ImGuiDataType_S64`
- `ImGuiDataType_S8`
- `ImGuiDataType_String`
- `ImGuiDataType_U16`
- `ImGuiDataType_U32`
- `ImGuiDataType_U64`
- `ImGuiDataType_U8`
- `ImGuiMod_Alt`
- `ImGuiMod_Ctrl`
- `ImGuiMod_Mask_`
- `ImGuiMod_None`
- `ImGuiMod_Shift`
- `ImGuiMod_Shortcut`
- `ImGuiMod_Super`
- `ImGuiMouseSource_Mouse`
- `ImGuiMouseSource_Pen`
- `ImGuiMouseSource_TouchScreen`
- `ImGuiSelectionRequestType_None`
- `ImGuiSelectionRequestType_SetAll`
- `ImGuiSelectionRequestType_SetRange`
- `ImGuiSortDirection_Ascending`
- `ImGuiSortDirection_Descending`
- `ImGuiSortDirection_None`
- `ImGuiTableBgTarget_CellBg`
- `ImGuiTableBgTarget_None`
- `ImGuiTableBgTarget_RowBg0`
- `ImGuiTableBgTarget_RowBg1`

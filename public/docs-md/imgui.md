# ImGui

Immediate-mode UI commands. Call these commands from an `ImGui.OnRender` callback.

## Function index

| Function | Summary |
| --- | --- |
| [`ImGui.AcceptDragDropPayload`](#imgui-acceptdragdroppayload) | ImGui.AcceptDragDropPayload accepts a drag-and-drop payload with the requested type while a drag target is active. |
| [`ImGui.AlignTextToFramePadding`](#imgui-aligntexttoframepadding) | ImGui.AlignTextToFramePadding moves the current text baseline to match framed widgets on the same row. |
| [`ImGui.ArrowButton`](#imgui-arrowbutton) | ImGui.ArrowButton draws an arrow button and reports whether it was clicked. |
| [`ImGui.ArrowButtonEx`](#imgui-arrowbuttonex) | ImGui.ArrowButtonEx draws a directional button with an explicit size and returns true on activation. |
| [`ImGui.Begin`](#imgui-begin) | ImGui.Begin starts  for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginChild`](#imgui-beginchild) | ImGui.BeginChild starts child for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginCombo`](#imgui-begincombo) | ImGui.BeginCombo starts combo for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginDragDropSource`](#imgui-begindragdropsource) | ImGui.BeginDragDropSource starts drag drop source for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginDragDropTarget`](#imgui-begindragdroptarget) | ImGui.BeginDragDropTarget starts drag drop target for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginGroup`](#imgui-begingroup) | ImGui.BeginGroup starts group for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginItemTooltip`](#imgui-beginitemtooltip) | ImGui.BeginItemTooltip starts item tooltip for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginListBox`](#imgui-beginlistbox) | ImGui.BeginListBox starts list box for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginMainMenuBar`](#imgui-beginmainmenubar) | ImGui.BeginMainMenuBar starts main menu bar for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginMenu`](#imgui-beginmenu) | ImGui.BeginMenu starts menu for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginMenuBar`](#imgui-beginmenubar) | ImGui.BeginMenuBar starts menu bar for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginPopup`](#imgui-beginpopup) | ImGui.BeginPopup starts popup for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginPopupContextItem`](#imgui-beginpopupcontextitem) | ImGui.BeginPopupContextItem starts popup context item for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginPopupContextVoid`](#imgui-beginpopupcontextvoid) | ImGui.BeginPopupContextVoid starts popup context void for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginPopupContextWindow`](#imgui-beginpopupcontextwindow) | ImGui.BeginPopupContextWindow starts popup context window for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginPopupModal`](#imgui-beginpopupmodal) | ImGui.BeginPopupModal starts popup modal for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginTabBar`](#imgui-begintabbar) | ImGui.BeginTabBar starts tab bar for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginTabItem`](#imgui-begintabitem) | ImGui.BeginTabItem starts tab item for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginTable`](#imgui-begintable) | ImGui.BeginTable starts table for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginTooltip`](#imgui-begintooltip) | ImGui.BeginTooltip starts tooltip for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginTooltipEx`](#imgui-begintooltipex) | ImGui.BeginTooltipEx starts tooltip ex for the current frame and reports whether its contents should be submitted. |
| [`ImGui.BeginTooltipHidden`](#imgui-begintooltiphidden) | ImGui.BeginTooltipHidden starts tooltip hidden for the current frame and reports whether its contents should be submitted. |
| [`ImGui.Bullet`](#imgui-bullet) | ImGui.Bullet draws a bullet marker at the current cursor position without adding text. |
| [`ImGui.BulletText`](#imgui-bullettext) | ImGui.BulletText draws text with a leading bullet. |
| [`ImGui.Button`](#imgui-button) | ImGui.Button draws a button and reports whether it was clicked. |
| [`ImGui.ButtonEx`](#imgui-buttonex) | ImGui.ButtonEx draws a button with the supplied label and flags and returns true on activation. |
| [`ImGui.CalcTextSize`](#imgui-calctextsize) | ImGui.CalcTextSize returns the display size of the supplied text. |
| [`ImGui.Checkbox`](#imgui-checkbox) | ImGui.Checkbox draws a checkbox and returns its value and change state. |
| [`ImGui.CloseCurrentPopup`](#imgui-closecurrentpopup) | ImGui.CloseCurrentPopup closes the ImGui current popup. |
| [`ImGui.CollapsingHeader`](#imgui-collapsingheader) | ImGui.CollapsingHeader draws a header that the user can expand or collapse. |
| [`ImGui.ColorButton`](#imgui-colorbutton) | ImGui.ColorButton draws a clickable color swatch and returns true when the swatch is activated. |
| [`ImGui.ColorEdit3`](#imgui-coloredit3) | ImGui.ColorEdit3 draws an RGB editor and returns its color and change state. |
| [`ImGui.ColorEdit4`](#imgui-coloredit4) | ImGui.ColorEdit4 draws an RGBA editor and returns its color and change state. |
| [`ImGui.ColorPicker3`](#imgui-colorpicker3) | ImGui.ColorPicker3 draws an RGB picker and returns its color and change state. |
| [`ImGui.ColorPicker4`](#imgui-colorpicker4) | ImGui.ColorPicker4 draws an RGBA picker and returns its color and change state. |
| [`ImGui.Combo`](#imgui-combo) | ImGui.Combo draws a combo box and returns its selected index and change state. |
| [`ImGui.DockSpace`](#imgui-dockspace) | ImGui.DockSpace creates a docking node in the current window using the supplied identifier, size, and docking flags. |
| [`ImGui.DragFloat`](#imgui-dragfloat) | ImGui.DragFloat draws a draggable number input and returns its value and change state. |
| [`ImGui.DragInt`](#imgui-dragint) | ImGui.DragInt draws a draggable integer input and returns its value and change state. |
| [`ImGui.DrawCircle`](#imgui-drawcircle) | ImGui.DrawCircle adds circle to the current window draw list. |
| [`ImGui.DrawCircleFilled`](#imgui-drawcirclefilled) | ImGui.DrawCircleFilled adds circle filled to the current window draw list. |
| [`ImGui.DrawLine`](#imgui-drawline) | ImGui.DrawLine adds line to the current window draw list. |
| [`ImGui.DrawRect`](#imgui-drawrect) | ImGui.DrawRect adds rect to the current window draw list. |
| [`ImGui.DrawRectFilled`](#imgui-drawrectfilled) | ImGui.DrawRectFilled adds rect filled to the current window draw list. |
| [`ImGui.DrawText`](#imgui-drawtext) | ImGui.DrawText adds text to the current window draw list. |
| [`ImGui.Dummy`](#imgui-dummy) | ImGui.Dummy adds an invisible item of the specified size. |
| [`ImGui.End`](#imgui-end) | ImGui.End closes the current  scope. |
| [`ImGui.EndChild`](#imgui-endchild) | ImGui.EndChild closes the current child scope. |
| [`ImGui.EndCombo`](#imgui-endcombo) | ImGui.EndCombo closes the current combo scope. |
| [`ImGui.EndDragDropSource`](#imgui-enddragdropsource) | ImGui.EndDragDropSource closes the current drag drop source scope. |
| [`ImGui.EndDragDropTarget`](#imgui-enddragdroptarget) | ImGui.EndDragDropTarget closes the current drag drop target scope. |
| [`ImGui.EndGroup`](#imgui-endgroup) | ImGui.EndGroup closes the current group scope. |
| [`ImGui.EndListBox`](#imgui-endlistbox) | ImGui.EndListBox closes the current list box scope. |
| [`ImGui.EndMainMenuBar`](#imgui-endmainmenubar) | ImGui.EndMainMenuBar closes the current main menu bar scope. |
| [`ImGui.EndMenu`](#imgui-endmenu) | ImGui.EndMenu closes the current menu scope. |
| [`ImGui.EndMenuBar`](#imgui-endmenubar) | ImGui.EndMenuBar closes the current menu bar scope. |
| [`ImGui.EndPopup`](#imgui-endpopup) | ImGui.EndPopup closes the current popup scope. |
| [`ImGui.EndTabBar`](#imgui-endtabbar) | ImGui.EndTabBar closes the current tab bar scope. |
| [`ImGui.EndTabItem`](#imgui-endtabitem) | ImGui.EndTabItem closes the current tab item scope. |
| [`ImGui.EndTable`](#imgui-endtable) | ImGui.EndTable closes the current table scope. |
| [`ImGui.EndTooltip`](#imgui-endtooltip) | ImGui.EndTooltip closes the current tooltip scope. |
| [`ImGui.GetClipboardText`](#imgui-getclipboardtext) | ImGui.GetClipboardText returns the current clipboard text from ImGui. |
| [`ImGui.GetColorU32`](#imgui-getcoloru32) | ImGui.GetColorU32 returns the current color u32 from ImGui. |
| [`ImGui.GetContentRegionAvail`](#imgui-getcontentregionavail) | ImGui.GetContentRegionAvail returns the current content region avail from ImGui. |
| [`ImGui.GetCursorPos`](#imgui-getcursorpos) | ImGui.GetCursorPos returns the current cursor pos from ImGui. |
| [`ImGui.GetCursorPosX`](#imgui-getcursorposx) | ImGui.GetCursorPosX returns the current cursor pos x from ImGui. |
| [`ImGui.GetCursorPosY`](#imgui-getcursorposy) | ImGui.GetCursorPosY returns the current cursor pos y from ImGui. |
| [`ImGui.GetCursorScreenPos`](#imgui-getcursorscreenpos) | ImGui.GetCursorScreenPos returns the current cursor screen pos from ImGui. |
| [`ImGui.GetCursorStartPos`](#imgui-getcursorstartpos) | ImGui.GetCursorStartPos returns the current cursor start pos from ImGui. |
| [`ImGui.GetFontSize`](#imgui-getfontsize) | ImGui.GetFontSize returns the current font size from ImGui. |
| [`ImGui.GetFrameCount`](#imgui-getframecount) | ImGui.GetFrameCount returns the current frame count from ImGui. |
| [`ImGui.GetFrameHeight`](#imgui-getframeheight) | ImGui.GetFrameHeight returns the current frame height from ImGui. |
| [`ImGui.GetFrameHeightWithSpacing`](#imgui-getframeheightwithspacing) | ImGui.GetFrameHeightWithSpacing returns the current frame height with spacing from ImGui. |
| [`ImGui.GetID`](#imgui-getid) | ImGui.GetID returns the current i d from ImGui. |
| [`ImGui.GetItemRectMax`](#imgui-getitemrectmax) | ImGui.GetItemRectMax returns the current item rect max from ImGui. |
| [`ImGui.GetItemRectMin`](#imgui-getitemrectmin) | ImGui.GetItemRectMin returns the current item rect min from ImGui. |
| [`ImGui.GetItemRectSize`](#imgui-getitemrectsize) | ImGui.GetItemRectSize returns the current item rect size from ImGui. |
| [`ImGui.GetMouseCursor`](#imgui-getmousecursor) | ImGui.GetMouseCursor returns the current mouse cursor from ImGui. |
| [`ImGui.GetMouseDragDelta`](#imgui-getmousedragdelta) | ImGui.GetMouseDragDelta returns the current mouse drag delta from ImGui. |
| [`ImGui.GetMousePos`](#imgui-getmousepos) | ImGui.GetMousePos returns the current mouse pos from ImGui. |
| [`ImGui.GetScrollMaxX`](#imgui-getscrollmaxx) | ImGui.GetScrollMaxX returns the current scroll max x from ImGui. |
| [`ImGui.GetScrollMaxY`](#imgui-getscrollmaxy) | ImGui.GetScrollMaxY returns the current scroll max y from ImGui. |
| [`ImGui.GetScrollX`](#imgui-getscrollx) | ImGui.GetScrollX returns the current scroll x from ImGui. |
| [`ImGui.GetScrollY`](#imgui-getscrolly) | ImGui.GetScrollY returns the current scroll y from ImGui. |
| [`ImGui.GetTextLineHeight`](#imgui-gettextlineheight) | ImGui.GetTextLineHeight returns the current text line height from ImGui. |
| [`ImGui.GetTextLineHeightWithSpacing`](#imgui-gettextlineheightwithspacing) | ImGui.GetTextLineHeightWithSpacing returns the current text line height with spacing from ImGui. |
| [`ImGui.GetWindowPos`](#imgui-getwindowpos) | ImGui.GetWindowPos returns the current window pos from ImGui. |
| [`ImGui.GetWindowSize`](#imgui-getwindowsize) | ImGui.GetWindowSize returns the current window size from ImGui. |
| [`ImGui.Image`](#imgui-image) | ImGui.Image draws an image. |
| [`ImGui.ImageButton`](#imgui-imagebutton) | ImGui.ImageButton draws an image button and reports whether it was clicked. |
| [`ImGui.Indent`](#imgui-indent) | ImGui.Indent moves the current layout cursor to the right. |
| [`ImGui.InputFloat`](#imgui-inputfloat) | ImGui.InputFloat draws a number input and returns its value and change state. |
| [`ImGui.InputInt`](#imgui-inputint) | ImGui.InputInt draws an integer input and returns its value and change state. |
| [`ImGui.InputText`](#imgui-inputtext) | ImGui.InputText draws a text input and returns its change state and text. |
| [`ImGui.InputTextMultiline`](#imgui-inputtextmultiline) | ImGui.InputTextMultiline draws a multiline text input and returns its change state and text. |
| [`ImGui.InputTextWithHint`](#imgui-inputtextwithhint) | ImGui.InputTextWithHint draws a text input with hint text and returns its change state and text. |
| [`ImGui.InvisibleButton`](#imgui-invisiblebutton) | ImGui.InvisibleButton creates an invisible button and reports whether it was activated. |
| [`ImGui.IsAnyItemActive`](#imgui-isanyitemactive) | ImGui.IsAnyItemActive reports whether any item active for the current ImGui frame. |
| [`ImGui.IsAnyItemFocused`](#imgui-isanyitemfocused) | ImGui.IsAnyItemFocused reports whether any item focused for the current ImGui frame. |
| [`ImGui.IsAnyItemHovered`](#imgui-isanyitemhovered) | ImGui.IsAnyItemHovered reports whether any item hovered for the current ImGui frame. |
| [`ImGui.IsItemActivated`](#imgui-isitemactivated) | ImGui.IsItemActivated reports whether item activated for the current ImGui frame. |
| [`ImGui.IsItemActive`](#imgui-isitemactive) | ImGui.IsItemActive reports whether item active for the current ImGui frame. |
| [`ImGui.IsItemClicked`](#imgui-isitemclicked) | ImGui.IsItemClicked reports whether item clicked for the current ImGui frame. |
| [`ImGui.IsItemDeactivated`](#imgui-isitemdeactivated) | ImGui.IsItemDeactivated reports whether item deactivated for the current ImGui frame. |
| [`ImGui.IsItemDeactivatedAfterEdit`](#imgui-isitemdeactivatedafteredit) | ImGui.IsItemDeactivatedAfterEdit reports whether item deactivated after edit for the current ImGui frame. |
| [`ImGui.IsItemEdited`](#imgui-isitemedited) | ImGui.IsItemEdited reports whether item edited for the current ImGui frame. |
| [`ImGui.IsItemFocused`](#imgui-isitemfocused) | ImGui.IsItemFocused reports whether item focused for the current ImGui frame. |
| [`ImGui.IsItemHovered`](#imgui-isitemhovered) | ImGui.IsItemHovered reports whether item hovered for the current ImGui frame. |
| [`ImGui.IsItemToggledOpen`](#imgui-isitemtoggledopen) | ImGui.IsItemToggledOpen reports whether item toggled open for the current ImGui frame. |
| [`ImGui.IsItemVisible`](#imgui-isitemvisible) | ImGui.IsItemVisible reports whether item visible for the current ImGui frame. |
| [`ImGui.IsKeyDown`](#imgui-iskeydown) | ImGui.IsKeyDown reports whether key down for the current ImGui frame. |
| [`ImGui.IsKeyPressed`](#imgui-iskeypressed) | ImGui.IsKeyPressed reports whether key pressed for the current ImGui frame. |
| [`ImGui.IsKeyReleased`](#imgui-iskeyreleased) | ImGui.IsKeyReleased reports whether key released for the current ImGui frame. |
| [`ImGui.IsMouseClicked`](#imgui-ismouseclicked) | ImGui.IsMouseClicked reports whether mouse clicked for the current ImGui frame. |
| [`ImGui.IsMouseDoubleClicked`](#imgui-ismousedoubleclicked) | ImGui.IsMouseDoubleClicked reports whether mouse double clicked for the current ImGui frame. |
| [`ImGui.IsMouseDown`](#imgui-ismousedown) | ImGui.IsMouseDown reports whether mouse down for the current ImGui frame. |
| [`ImGui.IsMouseDragging`](#imgui-ismousedragging) | ImGui.IsMouseDragging reports whether mouse dragging for the current ImGui frame. |
| [`ImGui.IsMouseReleased`](#imgui-ismousereleased) | ImGui.IsMouseReleased reports whether mouse released for the current ImGui frame. |
| [`ImGui.IsPopupOpen`](#imgui-ispopupopen) | ImGui.IsPopupOpen reports whether popup open for the current ImGui frame. |
| [`ImGui.IsWindowAppearing`](#imgui-iswindowappearing) | ImGui.IsWindowAppearing reports whether window appearing for the current ImGui frame. |
| [`ImGui.IsWindowCollapsed`](#imgui-iswindowcollapsed) | ImGui.IsWindowCollapsed reports whether window collapsed for the current ImGui frame. |
| [`ImGui.IsWindowFocused`](#imgui-iswindowfocused) | ImGui.IsWindowFocused reports whether window focused for the current ImGui frame. |
| [`ImGui.IsWindowHovered`](#imgui-iswindowhovered) | ImGui.IsWindowHovered reports whether window hovered for the current ImGui frame. |
| [`ImGui.ListBox`](#imgui-listbox) | ImGui.ListBox draws a scrollable list of labels and returns the selected index together with a changed flag. |
| [`ImGui.MenuItem`](#imgui-menuitem) | ImGui.MenuItem adds an item to the current menu and returns its selected state together with an activation flag. |
| [`ImGui.NewLine`](#imgui-newline) | ImGui.NewLine moves the cursor to a new line. |
| [`ImGui.OnRender`](#imgui-onrender) | ImGui.OnRender registers a function that records ImGui commands each render frame. |
| [`ImGui.OpenPopup`](#imgui-openpopup) | ImGui.OpenPopup opens the ImGui popup. |
| [`ImGui.PlotHistogram`](#imgui-plothistogram) | ImGui.PlotHistogram draws numeric samples as vertical histogram bars. |
| [`ImGui.PlotLines`](#imgui-plotlines) | ImGui.PlotLines draws numeric samples as a connected line graph. |
| [`ImGui.PopFont`](#imgui-popfont) | ImGui.PopFont removes the most recently pushed font from the matching ImGui stack. |
| [`ImGui.PopID`](#imgui-popid) | ImGui.PopID removes the most recently pushed i d from the matching ImGui stack. |
| [`ImGui.PopItemFlag`](#imgui-popitemflag) | ImGui.PopItemFlag removes the most recently pushed item flag from the matching ImGui stack. |
| [`ImGui.PopItemWidth`](#imgui-popitemwidth) | ImGui.PopItemWidth removes the most recently pushed item width from the matching ImGui stack. |
| [`ImGui.PopStyleColor`](#imgui-popstylecolor) | ImGui.PopStyleColor removes the most recently pushed style color from the matching ImGui stack. |
| [`ImGui.PopStyleVar`](#imgui-popstylevar) | ImGui.PopStyleVar removes the most recently pushed style var from the matching ImGui stack. |
| [`ImGui.PopTextWrapPos`](#imgui-poptextwrappos) | ImGui.PopTextWrapPos removes the most recently pushed text wrap pos from the matching ImGui stack. |
| [`ImGui.ProgressBar`](#imgui-progressbar) | ImGui.ProgressBar draws a progress indicator for fraction, normally from 0 to 1, with optional size and overlay text. |
| [`ImGui.PushFont`](#imgui-pushfont) | ImGui.PushFont pushes font onto the matching ImGui stack. |
| [`ImGui.PushID`](#imgui-pushid) | ImGui.PushID pushes i d onto the matching ImGui stack. |
| [`ImGui.PushItemFlag`](#imgui-pushitemflag) | ImGui.PushItemFlag pushes item flag onto the matching ImGui stack. |
| [`ImGui.PushItemWidth`](#imgui-pushitemwidth) | ImGui.PushItemWidth pushes item width onto the matching ImGui stack. |
| [`ImGui.PushStyleColor`](#imgui-pushstylecolor) | ImGui.PushStyleColor pushes style color onto the matching ImGui stack. |
| [`ImGui.PushStyleVar`](#imgui-pushstylevar) | ImGui.PushStyleVar pushes style var onto the matching ImGui stack. |
| [`ImGui.PushTextWrapPos`](#imgui-pushtextwrappos) | ImGui.PushTextWrapPos pushes text wrap pos onto the matching ImGui stack. |
| [`ImGui.RadioButton`](#imgui-radiobutton) | ImGui.RadioButton draws a radio button and reports whether it was selected. |
| [`ImGui.ResetMouseDragDelta`](#imgui-resetmousedragdelta) | ImGui.ResetMouseDragDelta resets the ImGui mouse drag delta. |
| [`ImGui.SameLine`](#imgui-sameline) | ImGui.SameLine places the next item on the current line. |
| [`ImGui.Selectable`](#imgui-selectable) | ImGui.Selectable draws a row that can be selected and returns its current state together with an activation flag. |
| [`ImGui.Separator`](#imgui-separator) | ImGui.Separator draws a separator on the current layout axis. |
| [`ImGui.SeparatorText`](#imgui-separatortext) | ImGui.SeparatorText draws a labeled separator. |
| [`ImGui.SetClipboardText`](#imgui-setclipboardtext) | ImGui.SetClipboardText sets clipboard text in the current ImGui context. |
| [`ImGui.SetCursorPos`](#imgui-setcursorpos) | ImGui.SetCursorPos sets cursor pos in the current ImGui context. |
| [`ImGui.SetCursorPosX`](#imgui-setcursorposx) | ImGui.SetCursorPosX sets cursor pos x in the current ImGui context. |
| [`ImGui.SetCursorPosY`](#imgui-setcursorposy) | ImGui.SetCursorPosY sets cursor pos y in the current ImGui context. |
| [`ImGui.SetCursorScreenPos`](#imgui-setcursorscreenpos) | ImGui.SetCursorScreenPos sets cursor screen pos in the current ImGui context. |
| [`ImGui.SetDragDropPayload`](#imgui-setdragdroppayload) | ImGui.SetDragDropPayload sets drag drop payload in the current ImGui context. |
| [`ImGui.SetItemAllowOverlap`](#imgui-setitemallowoverlap) | ImGui.SetItemAllowOverlap sets item allow overlap in the current ImGui context. |
| [`ImGui.SetItemDefaultFocus`](#imgui-setitemdefaultfocus) | ImGui.SetItemDefaultFocus sets item default focus in the current ImGui context. |
| [`ImGui.SetItemTooltip`](#imgui-setitemtooltip) | ImGui.SetItemTooltip sets item tooltip in the current ImGui context. |
| [`ImGui.SetKeyboardFocusHere`](#imgui-setkeyboardfocushere) | ImGui.SetKeyboardFocusHere sets keyboard focus here in the current ImGui context. |
| [`ImGui.SetMouseCursor`](#imgui-setmousecursor) | ImGui.SetMouseCursor sets mouse cursor in the current ImGui context. |
| [`ImGui.SetNextItemOpen`](#imgui-setnextitemopen) | ImGui.SetNextItemOpen sets item open for the next matching ImGui item or window. |
| [`ImGui.SetNextItemShortcut`](#imgui-setnextitemshortcut) | ImGui.SetNextItemShortcut sets item shortcut for the next matching ImGui item or window. |
| [`ImGui.SetNextItemWidth`](#imgui-setnextitemwidth) | ImGui.SetNextItemWidth sets item width for the next matching ImGui item or window. |
| [`ImGui.SetNextWindowBgAlpha`](#imgui-setnextwindowbgalpha) | ImGui.SetNextWindowBgAlpha sets window bg alpha for the next matching ImGui item or window. |
| [`ImGui.SetNextWindowCollapsed`](#imgui-setnextwindowcollapsed) | ImGui.SetNextWindowCollapsed sets window collapsed for the next matching ImGui item or window. |
| [`ImGui.SetNextWindowContentSize`](#imgui-setnextwindowcontentsize) | ImGui.SetNextWindowContentSize sets window content size for the next matching ImGui item or window. |
| [`ImGui.SetNextWindowFocus`](#imgui-setnextwindowfocus) | ImGui.SetNextWindowFocus sets window focus for the next matching ImGui item or window. |
| [`ImGui.SetNextWindowPos`](#imgui-setnextwindowpos) | ImGui.SetNextWindowPos sets window pos for the next matching ImGui item or window. |
| [`ImGui.SetNextWindowScroll`](#imgui-setnextwindowscroll) | ImGui.SetNextWindowScroll sets window scroll for the next matching ImGui item or window. |
| [`ImGui.SetNextWindowSize`](#imgui-setnextwindowsize) | ImGui.SetNextWindowSize sets window size for the next matching ImGui item or window. |
| [`ImGui.SetNextWindowSizeConstraints`](#imgui-setnextwindowsizeconstraints) | ImGui.SetNextWindowSizeConstraints sets window size constraints for the next matching ImGui item or window. |
| [`ImGui.SetScrollHereX`](#imgui-setscrollherex) | ImGui.SetScrollHereX sets scroll here x in the current ImGui context. |
| [`ImGui.SetScrollHereY`](#imgui-setscrollherey) | ImGui.SetScrollHereY sets scroll here y in the current ImGui context. |
| [`ImGui.SetScrollX`](#imgui-setscrollx) | ImGui.SetScrollX sets scroll x in the current ImGui context. |
| [`ImGui.SetScrollY`](#imgui-setscrolly) | ImGui.SetScrollY sets scroll y in the current ImGui context. |
| [`ImGui.SetTabItemClosed`](#imgui-settabitemclosed) | ImGui.SetTabItemClosed sets tab item closed in the current ImGui context. |
| [`ImGui.SetTooltip`](#imgui-settooltip) | ImGui.SetTooltip sets tooltip in the current ImGui context. |
| [`ImGui.Shortcut`](#imgui-shortcut) | ImGui.Shortcut tests an ImGui key chord in the current input context and returns true when the shortcut is triggered. |
| [`ImGui.SliderAngle`](#imgui-sliderangle) | ImGui.SliderAngle draws an angle slider and returns its value and change state. |
| [`ImGui.SliderFloat`](#imgui-sliderfloat) | ImGui.SliderFloat draws a number slider and returns its value and change state. |
| [`ImGui.SliderInt`](#imgui-sliderint) | ImGui.SliderInt draws an integer slider and returns its value and change state. |
| [`ImGui.SmallButton`](#imgui-smallbutton) | ImGui.SmallButton draws a compact button and reports whether it was clicked. |
| [`ImGui.Spacing`](#imgui-spacing) | ImGui.Spacing adds one item-spacing unit to the layout. |
| [`ImGui.StringBuffer`](#imgui-stringbuffer) | ImGui.StringBuffer creates mutable text storage for ImGui input widgets. |
| [`ImGui.StyleColorsClassic`](#imgui-stylecolorsclassic) | ImGui.StyleColorsClassic applies the ImGui colors classic preset. |
| [`ImGui.StyleColorsDark`](#imgui-stylecolorsdark) | ImGui.StyleColorsDark applies the ImGui colors dark preset. |
| [`ImGui.StyleColorsLight`](#imgui-stylecolorslight) | ImGui.StyleColorsLight applies the ImGui colors light preset. |
| [`ImGui.TabItemButton`](#imgui-tabitembutton) | ImGui.TabItemButton places a button in the current tab bar and returns true when it is activated. |
| [`ImGui.TableGetColumnCount`](#imgui-tablegetcolumncount) | ImGui.TableGetColumnCount returns the number of columns in the current table. |
| [`ImGui.TableGetColumnFlags`](#imgui-tablegetcolumnflags) | ImGui.TableGetColumnFlags returns the status flags for a column in the current table. |
| [`ImGui.TableGetColumnIndex`](#imgui-tablegetcolumnindex) | ImGui.TableGetColumnIndex returns the zero-based index of the current table column. |
| [`ImGui.TableGetColumnName`](#imgui-tablegetcolumnname) | ImGui.TableGetColumnName returns the display name of a column in the current table. |
| [`ImGui.TableGetRowIndex`](#imgui-tablegetrowindex) | ImGui.TableGetRowIndex returns the zero-based index of the current table row. |
| [`ImGui.TableHeader`](#imgui-tableheader) | ImGui.TableHeader draws one header cell using the current table column settings. |
| [`ImGui.TableHeadersRow`](#imgui-tableheadersrow) | ImGui.TableHeadersRow draws the complete header row for the current table. |
| [`ImGui.TableNextColumn`](#imgui-tablenextcolumn) | ImGui.TableNextColumn advances to the next enabled table column and reports whether that column is visible. |
| [`ImGui.TableNextRow`](#imgui-tablenextrow) | ImGui.TableNextRow starts a new table row with optional row flags and minimum height. |
| [`ImGui.TableSetBgColor`](#imgui-tablesetbgcolor) | ImGui.TableSetBgColor changes a row or cell background color in the current table. |
| [`ImGui.TableSetColumnEnabled`](#imgui-tablesetcolumnenabled) | ImGui.TableSetColumnEnabled changes whether a table column is enabled. |
| [`ImGui.TableSetColumnIndex`](#imgui-tablesetcolumnindex) | ImGui.TableSetColumnIndex selects a zero-based table column and reports whether it is visible. |
| [`ImGui.TableSetupColumn`](#imgui-tablesetupcolumn) | ImGui.TableSetupColumn defines a table column before the first row, including its label, flags, width or weight, and optional user ID. |
| [`ImGui.TableSetupScrollFreeze`](#imgui-tablesetupscrollfreeze) | ImGui.TableSetupScrollFreeze keeps the requested leading columns and rows visible while the table scrolls. |
| [`ImGui.Text`](#imgui-text) | ImGui.Text draws unformatted text. |
| [`ImGui.TextColored`](#imgui-textcolored) | ImGui.TextColored draws text in the specified color. |
| [`ImGui.TextDisabled`](#imgui-textdisabled) | ImGui.TextDisabled draws text using the disabled-text style. |
| [`ImGui.TextEx`](#imgui-textex) | ImGui.TextEx draws text with optional handling for the ## identifier suffix. |
| [`ImGui.TextWrapped`](#imgui-textwrapped) | ImGui.TextWrapped draws text that wraps at the current content boundary. |
| [`ImGui.TreeNode`](#imgui-treenode) | ImGui.TreeNode draws an expandable tree node and returns true while its child contents should be submitted. |
| [`ImGui.TreeNodeEx`](#imgui-treenodeex) | ImGui.TreeNodeEx draws an expandable tree node with optional flags and ID. |
| [`ImGui.TreePop`](#imgui-treepop) | ImGui.TreePop closes the most recent open tree-node scope. |
| [`ImGui.Unindent`](#imgui-unindent) | ImGui.Unindent moves the current layout cursor to the left. |

## `ImGui.AcceptDragDropPayload`

### Description

ImGui.AcceptDragDropPayload accepts a drag-and-drop payload with the requested type while a drag target is active. It returns the payload data and whether delivery occurred.

### Syntax

```luau
ImGui.AcceptDragDropPayload(type: string, flags?: integer) -> (string?, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | Payload or object type name. |
| `flags` | `integer?` | Bitwise ImGuiDragDropFlags value controlling payload acceptance. |

### Returns

Returns `(string?, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `type` has an unsupported type or value.

### Notes

Call this function only while ImGui.BeginDragDropTarget is active. Payload delivery becomes true when the user completes the drop.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Button("Drag source")
    if ImGui.BeginDragDropSource() then
        ImGui.SetDragDropPayload("DOCS", "example payload")
        ImGui.Text("Drag this value")
        ImGui.EndDragDropSource()
    end

    ImGui.Button("Drop target")
    if ImGui.BeginDragDropTarget() then
        local payload, delivered = ImGui.AcceptDragDropPayload("DOCS")
        if delivered then
            print(payload) -- expected: "example payload"
        end
        ImGui.EndDragDropTarget()
    end
end)
```

## `ImGui.AlignTextToFramePadding`

### Description

ImGui.AlignTextToFramePadding moves the current text baseline to match framed widgets on the same row.

### Syntax

```luau
ImGui.AlignTextToFramePadding() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.AlignTextToFramePadding() -- expected: the operation completes without returning a value
end)
```

## `ImGui.ArrowButton`

### Description

ImGui.ArrowButton draws an arrow button and reports whether it was clicked.

### Syntax

```luau
ImGui.ArrowButton(label: string, direction: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `direction` | `integer` | ImGuiDir value selecting the arrow direction. |

### Returns

Returns true when it was clicked, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `direction` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.ArrowButton("Documentation", 1) -- expected: boolean
end)
```

## `ImGui.ArrowButtonEx`

### Description

ImGui.ArrowButtonEx draws a directional button with an explicit size and returns true on activation.

### Syntax

```luau
ImGui.ArrowButtonEx(label: string, direction: integer, size: Vector2, flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `direction` | `integer` | ImGuiDir value selecting the arrow direction. |
| `size` | `Vector2` | Requested size, byte count, or dimensions. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `direction` or `size` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.ArrowButtonEx("Documentation", 1, Vector2.new(120, 24)) -- expected: boolean
end)
```

## `ImGui.Begin`

### Description

ImGui.Begin starts  for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.Begin(title: string, open?: boolean, flags?: integer) -> (boolean, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `title` | `string` | Console or window title. |
| `open` | `boolean?` | Current open state supplied to the widget. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(boolean, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `title` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local visible = ImGui.Begin("Documentation")
    if visible then
        ImGui.Text("Window contents")
    end
    ImGui.End()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginChild`

### Description

ImGui.BeginChild starts child for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginChild(id: string, size?: Vector2, child_flags?: integer, window_flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Identifier used to locate or distinguish the object. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |
| `child_flags` | `integer?` | Bitwise ImGuiChildFlags value applied to the child window. |
| `window_flags` | `integer?` | Bitwise ImGuiWindowFlags value applied to the window. |

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `id` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.BeginChild("docs-child", Vector2.new(200, 100))
    ImGui.Text("Child contents")
    ImGui.EndChild()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginCombo`

### Description

ImGui.BeginCombo starts combo for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginCombo(label: string, preview: string, flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `preview` | `string` | Text displayed in the closed combo box. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `preview` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginCombo("Mode", "Default") then
        ImGui.Selectable("Default", true)
        ImGui.EndCombo()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginDragDropSource`

### Description

ImGui.BeginDragDropSource starts drag drop source for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginDragDropSource(flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginDragDropSource() then
        ImGui.SetDragDropPayload("DOCS", "payload")
        ImGui.Text("Dragging payload")
        ImGui.EndDragDropSource()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginDragDropTarget`

### Description

ImGui.BeginDragDropTarget starts drag drop target for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginDragDropTarget() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginDragDropTarget() then
        ImGui.AcceptDragDropPayload("DOCS")
        ImGui.EndDragDropTarget()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginGroup`

### Description

ImGui.BeginGroup starts group for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginGroup() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.BeginGroup()
    ImGui.Text("Grouped text")
    ImGui.EndGroup()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginItemTooltip`

### Description

ImGui.BeginItemTooltip starts item tooltip for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginItemTooltip() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginItemTooltip() then
        ImGui.Text("Item details")
        ImGui.EndTooltip()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginListBox`

### Description

ImGui.BeginListBox starts list box for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginListBox(label: string, size?: Vector2) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginListBox("Items") then
        ImGui.Selectable("First", true)
        ImGui.EndListBox()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginMainMenuBar`

### Description

ImGui.BeginMainMenuBar starts main menu bar for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginMainMenuBar() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginMainMenuBar() then
        ImGui.Text("Main menu")
        ImGui.EndMainMenuBar()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginMenu`

### Description

ImGui.BeginMenu starts menu for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginMenu(label: string, enabled?: boolean) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `enabled` | `boolean?` | Whether the feature or connection should be enabled. |

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginMenu("File") then
        ImGui.MenuItem("Close")
        ImGui.EndMenu()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginMenuBar`

### Description

ImGui.BeginMenuBar starts menu bar for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginMenuBar() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginMenuBar() then
        ImGui.Text("Menu bar")
        ImGui.EndMenuBar()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginPopup`

### Description

ImGui.BeginPopup starts popup for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginPopup(id: string, flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Identifier used to locate or distinguish the object. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `id` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.OpenPopup("docs-popup")
    if ImGui.BeginPopup("docs-popup") then
        ImGui.Text("Popup contents")
        ImGui.EndPopup()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginPopupContextItem`

### Description

ImGui.BeginPopupContextItem starts popup context item for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginPopupContextItem() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginPopupContextItem() then
        ImGui.Text("Item menu")
        ImGui.EndPopup()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginPopupContextVoid`

### Description

ImGui.BeginPopupContextVoid starts popup context void for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginPopupContextVoid() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginPopupContextVoid() then
        ImGui.Text("Background menu")
        ImGui.EndPopup()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginPopupContextWindow`

### Description

ImGui.BeginPopupContextWindow starts popup context window for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginPopupContextWindow() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginPopupContextWindow() then
        ImGui.Text("Window menu")
        ImGui.EndPopup()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginPopupModal`

### Description

ImGui.BeginPopupModal starts popup modal for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginPopupModal(name: string, open?: boolean, flags?: integer) -> (boolean, boolean, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Case-sensitive name used by the operation. |
| `open` | `boolean?` | Current open state supplied to the widget. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(boolean, boolean, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `name` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local visible = ImGui.BeginPopupModal("Confirm")
    if visible then
        ImGui.Text("Confirm action")
        ImGui.EndPopup()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginTabBar`

### Description

ImGui.BeginTabBar starts tab bar for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginTabBar(id: string, flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Identifier used to locate or distinguish the object. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `id` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTabBar("docs-tabs") then
        ImGui.TabItemButton("Overview")
        ImGui.EndTabBar()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginTabItem`

### Description

ImGui.BeginTabItem starts tab item for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginTabItem(label: string, open?: boolean, flags?: integer) -> (boolean, boolean, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `open` | `boolean?` | Current open state supplied to the widget. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(boolean, boolean, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTabItem("Overview") then
        ImGui.Text("Tab contents")
        ImGui.EndTabItem()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginTable`

### Description

ImGui.BeginTable starts table for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginTable(id: string, columns: integer, flags?: integer, size?: Vector2, inner_width?: number) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Identifier used to locate or distinguish the object. |
| `columns` | `integer` | Number of columns created by the table. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |
| `inner_width` | `number?` | Scrollable inner width of the table. Zero uses the available width. |

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `id` or `columns` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        ImGui.TableNextColumn()
        ImGui.Text("First column")
        ImGui.EndTable()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginTooltip`

### Description

ImGui.BeginTooltip starts tooltip for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginTooltip() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.BeginTooltip()
    ImGui.Text("Tooltip text")
    ImGui.EndTooltip()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginTooltipEx`

### Description

ImGui.BeginTooltipEx starts tooltip ex for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginTooltipEx() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTooltipEx() then
        ImGui.Text("Tooltip text")
        ImGui.EndTooltip()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.BeginTooltipHidden`

### Description

ImGui.BeginTooltipHidden starts tooltip hidden for the current frame and reports whether its contents should be submitted.

### Syntax

```luau
ImGui.BeginTooltipHidden() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when its contents should be submitted, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTooltipHidden() then
        ImGui.Text("Hidden tooltip")
        ImGui.EndTooltip()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.Bullet`

### Description

ImGui.Bullet draws a bullet marker at the current cursor position without adding text.

### Syntax

```luau
ImGui.Bullet() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Bullet() -- expected: the operation completes without returning a value
end)
```

## `ImGui.BulletText`

### Description

ImGui.BulletText draws text with a leading bullet.

### Syntax

```luau
ImGui.BulletText(value: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.BulletText("sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.Button`

### Description

ImGui.Button draws a button and reports whether it was clicked.

### Syntax

```luau
ImGui.Button(label: string, size?: Vector2) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |

### Returns

Returns true when it was clicked, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.Button("Run") then
        print("Run clicked") -- expected: printed after a click
    end
end)
```

## `ImGui.ButtonEx`

### Description

ImGui.ButtonEx draws a button with the supplied label and flags and returns true on activation.

### Syntax

```luau
ImGui.ButtonEx(label: string, size?: Vector2, flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.ButtonEx("Documentation") -- expected: boolean
end)
```

## `ImGui.CalcTextSize`

### Description

ImGui.CalcTextSize returns the display size of the supplied text.

### Syntax

```luau
ImGui.CalcTextSize(value: string, hide_hash?: boolean, wrap_width?: number) -> Vector2
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |
| `hide_hash` | `boolean?` | Whether text after ## is hidden instead of used as an ID suffix. |
| `wrap_width` | `number?` | Width at which text wraps. Zero uses the current window width. |

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.CalcTextSize("sample") -- expected: Vector2
end)
```

## `ImGui.Checkbox`

### Description

ImGui.Checkbox draws a checkbox and returns its value and change state.

### Syntax

```luau
ImGui.Checkbox(label: string, input?: boolean) -> (boolean, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `boolean?` | Current value displayed by the widget. |

### Returns

Returns `(boolean, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.Checkbox("Documentation") -- expected: (boolean, boolean)
end)
```

## `ImGui.CloseCurrentPopup`

### Description

ImGui.CloseCurrentPopup closes the ImGui current popup.

### Syntax

```luau
ImGui.CloseCurrentPopup() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.CloseCurrentPopup() -- expected: the operation completes without returning a value
end)
```

## `ImGui.CollapsingHeader`

### Description

ImGui.CollapsingHeader draws a header that the user can expand or collapse. It returns true while the contents should be shown.

### Syntax

```luau
ImGui.CollapsingHeader(label: string, flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.CollapsingHeader("Documentation") -- expected: boolean
end)
```

## `ImGui.ColorButton`

### Description

ImGui.ColorButton draws a clickable color swatch and returns true when the swatch is activated.

### Syntax

```luau
ImGui.ColorButton(label: string, color: Color3 | integer, flags?: integer, size?: Vector2) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `color` | `Color3 | integer` | Color applied to the item. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `color` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.ColorButton("Documentation", Color3.fromRGB(255, 255, 255)) -- expected: boolean
end)
```

## `ImGui.ColorEdit3`

### Description

ImGui.ColorEdit3 draws an RGB editor and returns its color and change state.

### Syntax

```luau
ImGui.ColorEdit3(label: string, input: Color3 | integer, flags?: integer) -> (Color3, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `Color3 | integer` | Current value displayed by the widget. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(Color3, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `input` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local color = Color3.fromRGB(90, 160, 255)
local connection = ImGui.OnRender(function()
    local changed
    color, changed = ImGui.ColorEdit3("Tint", color)
    if changed then
        print(color) -- expected: the selected Color3
    end
end)
```

## `ImGui.ColorEdit4`

### Description

ImGui.ColorEdit4 draws an RGBA editor and returns its color and change state.

### Syntax

```luau
ImGui.ColorEdit4(label: string, input: Color3 | integer, flags?: integer) -> (Color3, boolean, number)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `Color3 | integer` | Current value displayed by the widget. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(Color3, boolean, number)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `input` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local color = Color3.fromRGB(90, 160, 255)
local alpha = 1
local connection = ImGui.OnRender(function()
    local changed
    color, changed, alpha = ImGui.ColorEdit4("Tint", color)
    if changed then
        print(color, alpha) -- expected: Color3 and opacity
    end
end)
```

## `ImGui.ColorPicker3`

### Description

ImGui.ColorPicker3 draws an RGB picker and returns its color and change state.

### Syntax

```luau
ImGui.ColorPicker3(label: string, input: Color3 | integer, flags?: integer) -> (Color3, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `Color3 | integer` | Current value displayed by the widget. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(Color3, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `input` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local color = Color3.fromRGB(90, 160, 255)
local connection = ImGui.OnRender(function()
    local changed
    color, changed = ImGui.ColorPicker3("Tint", color)
    if changed then
        print(color) -- expected: the selected Color3
    end
end)
```

## `ImGui.ColorPicker4`

### Description

ImGui.ColorPicker4 draws an RGBA picker and returns its color and change state.

### Syntax

```luau
ImGui.ColorPicker4(label: string, input: Color3 | integer, flags?: integer) -> (Color3, boolean, number)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `Color3 | integer` | Current value displayed by the widget. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(Color3, boolean, number)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `input` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local color = Color3.fromRGB(90, 160, 255)
local alpha = 1
local connection = ImGui.OnRender(function()
    local changed
    color, changed, alpha = ImGui.ColorPicker4("Tint", color)
    if changed then
        print(color, alpha) -- expected: Color3 and opacity
    end
end)
```

## `ImGui.Combo`

### Description

ImGui.Combo draws a combo box and returns its selected index and change state.

### Syntax

```luau
ImGui.Combo(label: string, input: integer, items: {string}) -> (integer, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `integer` | Current value displayed by the widget. |
| `items` | `{string}` | Ordered labels displayed by the selector. |

### Returns

Returns `(integer, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `input` or `items` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.Combo("Documentation", 50, {}) -- expected: (integer, boolean)
end)
```

## `ImGui.DockSpace`

### Description

ImGui.DockSpace creates a docking node in the current window using the supplied identifier, size, and docking flags.

### Syntax

```luau
ImGui.DockSpace(id: string, size?: Vector2, flags?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Identifier used to locate or distinguish the object. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `id` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.DockSpace("sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.DragFloat`

### Description

ImGui.DragFloat draws a draggable number input and returns its value and change state.

### Syntax

```luau
ImGui.DragFloat(label: string, input: number, speed?: number, minimum?: number, maximum?: number, format?: string, flags?: integer) -> (number, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `number` | Current value displayed by the widget. |
| `speed` | `number?` | Amount added per unit of drag movement. |
| `minimum` | `number?` | Lower bound. |
| `maximum` | `number?` | Upper bound or maximum radius. |
| `format` | `string?` | ImGui numeric format string. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(number, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `input` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.DragFloat("Documentation", 50) -- expected: (number, boolean)
end)
```

## `ImGui.DragInt`

### Description

ImGui.DragInt draws a draggable integer input and returns its value and change state.

### Syntax

```luau
ImGui.DragInt(label: string, input: integer, speed?: number, minimum?: integer, maximum?: integer, format?: string, flags?: integer) -> (integer, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `integer` | Current value displayed by the widget. |
| `speed` | `number?` | Amount added per unit of drag movement. |
| `minimum` | `integer?` | Lower bound. |
| `maximum` | `integer?` | Upper bound or maximum radius. |
| `format` | `string?` | ImGui numeric format string. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(integer, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `input` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.DragInt("Documentation", 50) -- expected: (integer, boolean)
end)
```

## `ImGui.DrawCircle`

### Description

ImGui.DrawCircle adds circle to the current window draw list.

### Syntax

```luau
ImGui.DrawCircle(center: Vector2, radius: number, color: Color3 | integer, segments?: integer, thickness?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `center` | `Vector2` | Center point in screen coordinates. |
| `radius` | `number` | Circle radius in screen pixels. |
| `color` | `Color3 | integer` | Color applied to the item. |
| `segments` | `integer?` | Number of segments used to draw the circle. |
| `thickness` | `number?` | Stroke width in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `center` or `radius` or `color` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.DrawCircle(Vector2.new(120, 24), 1.0, Color3.fromRGB(255, 255, 255)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.DrawCircleFilled`

### Description

ImGui.DrawCircleFilled adds circle filled to the current window draw list.

### Syntax

```luau
ImGui.DrawCircleFilled(center: Vector2, radius: number, color: Color3 | integer, segments?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `center` | `Vector2` | Center point in screen coordinates. |
| `radius` | `number` | Circle radius in screen pixels. |
| `color` | `Color3 | integer` | Color applied to the item. |
| `segments` | `integer?` | Number of segments used to draw the circle. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `center` or `radius` or `color` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.DrawCircleFilled(Vector2.new(120, 24), 1.0, Color3.fromRGB(255, 255, 255)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.DrawLine`

### Description

ImGui.DrawLine adds line to the current window draw list.

### Syntax

```luau
ImGui.DrawLine(first: Vector2, second: Vector2, color: Color3 | integer, thickness?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `first` | `Vector2` | First endpoint in screen coordinates. |
| `second` | `Vector2` | Second endpoint in screen coordinates. |
| `color` | `Color3 | integer` | Color applied to the item. |
| `thickness` | `number?` | Stroke width in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `first` or `second` or `color` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.DrawLine(Vector2.new(120, 24), Vector2.new(120, 24), Color3.fromRGB(255, 255, 255)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.DrawRect`

### Description

ImGui.DrawRect adds rect to the current window draw list.

### Syntax

```luau
ImGui.DrawRect(minimum: Vector2, maximum: Vector2, color: Color3 | integer, rounding?: number, flags?: integer, thickness?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `minimum` | `Vector2` | Lower bound. |
| `maximum` | `Vector2` | Upper bound or maximum radius. |
| `color` | `Color3 | integer` | Color applied to the item. |
| `rounding` | `number?` | Corner radius in screen pixels. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |
| `thickness` | `number?` | Stroke width in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `minimum` or `maximum` or `color` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.DrawRect(0, 100, Color3.fromRGB(255, 255, 255)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.DrawRectFilled`

### Description

ImGui.DrawRectFilled adds rect filled to the current window draw list.

### Syntax

```luau
ImGui.DrawRectFilled(minimum: Vector2, maximum: Vector2, color: Color3 | integer, rounding?: number, flags?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `minimum` | `Vector2` | Lower bound. |
| `maximum` | `Vector2` | Upper bound or maximum radius. |
| `color` | `Color3 | integer` | Color applied to the item. |
| `rounding` | `number?` | Corner radius in screen pixels. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `minimum` or `maximum` or `color` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.DrawRectFilled(0, 100, Color3.fromRGB(255, 255, 255)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.DrawText`

### Description

ImGui.DrawText adds text to the current window draw list.

### Syntax

```luau
ImGui.DrawText(position: Vector2, color: Color3 | integer, value: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `Vector2` | Screen or layout position. |
| `color` | `Color3 | integer` | Color applied to the item. |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `position` or `color` or `value` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.DrawText(Vector2.new(20, 20), Color3.fromRGB(255, 255, 255), "sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.Dummy`

### Description

ImGui.Dummy adds an invisible item of the specified size.

### Syntax

```luau
ImGui.Dummy(size: Vector2) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | `Vector2` | Requested size, byte count, or dimensions. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `size` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Dummy(Vector2.new(120, 24)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.End`

### Description

ImGui.End closes the current  scope.

### Syntax

```luau
ImGui.End() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Begin("Documentation")
    ImGui.Text("Window contents")
    ImGui.End()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndChild`

### Description

ImGui.EndChild closes the current child scope.

### Syntax

```luau
ImGui.EndChild() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.BeginChild("docs-child", Vector2.new(200, 100))
    ImGui.Text("Child contents")
    ImGui.EndChild()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndCombo`

### Description

ImGui.EndCombo closes the current combo scope.

### Syntax

```luau
ImGui.EndCombo() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginCombo("Mode", "Default") then
        ImGui.Selectable("Default", true)
        ImGui.EndCombo()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndDragDropSource`

### Description

ImGui.EndDragDropSource closes the current drag drop source scope.

### Syntax

```luau
ImGui.EndDragDropSource() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginDragDropSource() then
        ImGui.SetDragDropPayload("DOCS", "payload")
        ImGui.EndDragDropSource()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndDragDropTarget`

### Description

ImGui.EndDragDropTarget closes the current drag drop target scope.

### Syntax

```luau
ImGui.EndDragDropTarget() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginDragDropTarget() then
        ImGui.AcceptDragDropPayload("DOCS")
        ImGui.EndDragDropTarget()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndGroup`

### Description

ImGui.EndGroup closes the current group scope.

### Syntax

```luau
ImGui.EndGroup() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.BeginGroup()
    ImGui.Text("Grouped text")
    ImGui.EndGroup()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndListBox`

### Description

ImGui.EndListBox closes the current list box scope.

### Syntax

```luau
ImGui.EndListBox() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginListBox("Items") then
        ImGui.Selectable("First", true)
        ImGui.EndListBox()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndMainMenuBar`

### Description

ImGui.EndMainMenuBar closes the current main menu bar scope.

### Syntax

```luau
ImGui.EndMainMenuBar() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginMainMenuBar() then
        ImGui.EndMainMenuBar()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndMenu`

### Description

ImGui.EndMenu closes the current menu scope.

### Syntax

```luau
ImGui.EndMenu() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginMenu("File") then
        ImGui.MenuItem("Close")
        ImGui.EndMenu()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndMenuBar`

### Description

ImGui.EndMenuBar closes the current menu bar scope.

### Syntax

```luau
ImGui.EndMenuBar() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginMenuBar() then
        ImGui.EndMenuBar()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndPopup`

### Description

ImGui.EndPopup closes the current popup scope.

### Syntax

```luau
ImGui.EndPopup() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginPopup("docs-popup") then
        ImGui.Text("Popup contents")
        ImGui.EndPopup()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndTabBar`

### Description

ImGui.EndTabBar closes the current tab bar scope.

### Syntax

```luau
ImGui.EndTabBar() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTabBar("docs-tabs") then
        ImGui.EndTabBar()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndTabItem`

### Description

ImGui.EndTabItem closes the current tab item scope.

### Syntax

```luau
ImGui.EndTabItem() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTabItem("Details") then
        ImGui.Text("Tab contents")
        ImGui.EndTabItem()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndTable`

### Description

ImGui.EndTable closes the current table scope.

### Syntax

```luau
ImGui.EndTable() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        ImGui.TableNextColumn()
        ImGui.Text("First column")
        ImGui.EndTable()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.EndTooltip`

### Description

ImGui.EndTooltip closes the current tooltip scope.

### Syntax

```luau
ImGui.EndTooltip() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.BeginTooltip()
    ImGui.Text("Tooltip text")
    ImGui.EndTooltip()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.GetClipboardText`

### Description

ImGui.GetClipboardText returns the current clipboard text from ImGui.

### Syntax

```luau
ImGui.GetClipboardText() -> string
```

### Parameters

This function has no parameters.

### Returns

Returns `string`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetClipboardText() -- expected: string
end)
```

## `ImGui.GetColorU32`

### Description

ImGui.GetColorU32 returns the current color u32 from ImGui.

### Syntax

```luau
ImGui.GetColorU32(red?: number, green?: number, blue?: number, alpha?: number) -> integer
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `red` | `number?` | Red channel from 0 to 1. |
| `green` | `number?` | Green channel from 0 to 1. |
| `blue` | `number?` | Blue channel from 0 to 1. |
| `alpha` | `number?` | Opacity value, normally between 0 and 1. |

### Returns

Returns `integer`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetColorU32() -- expected: integer
end)
```

## `ImGui.GetContentRegionAvail`

### Description

ImGui.GetContentRegionAvail returns the current content region avail from ImGui.

### Syntax

```luau
ImGui.GetContentRegionAvail() -> Vector2
```

### Parameters

This function has no parameters.

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetContentRegionAvail() -- expected: Vector2
end)
```

## `ImGui.GetCursorPos`

### Description

ImGui.GetCursorPos returns the current cursor pos from ImGui.

### Syntax

```luau
ImGui.GetCursorPos() -> Vector2
```

### Parameters

This function has no parameters.

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetCursorPos() -- expected: Vector2
end)
```

## `ImGui.GetCursorPosX`

### Description

ImGui.GetCursorPosX returns the current cursor pos x from ImGui.

### Syntax

```luau
ImGui.GetCursorPosX() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetCursorPosX() -- expected: number
end)
```

## `ImGui.GetCursorPosY`

### Description

ImGui.GetCursorPosY returns the current cursor pos y from ImGui.

### Syntax

```luau
ImGui.GetCursorPosY() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetCursorPosY() -- expected: number
end)
```

## `ImGui.GetCursorScreenPos`

### Description

ImGui.GetCursorScreenPos returns the current cursor screen pos from ImGui.

### Syntax

```luau
ImGui.GetCursorScreenPos() -> Vector2
```

### Parameters

This function has no parameters.

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetCursorScreenPos() -- expected: Vector2
end)
```

## `ImGui.GetCursorStartPos`

### Description

ImGui.GetCursorStartPos returns the current cursor start pos from ImGui.

### Syntax

```luau
ImGui.GetCursorStartPos() -> Vector2
```

### Parameters

This function has no parameters.

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetCursorStartPos() -- expected: Vector2
end)
```

## `ImGui.GetFontSize`

### Description

ImGui.GetFontSize returns the current font size from ImGui.

### Syntax

```luau
ImGui.GetFontSize() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetFontSize() -- expected: number
end)
```

## `ImGui.GetFrameCount`

### Description

ImGui.GetFrameCount returns the current frame count from ImGui.

### Syntax

```luau
ImGui.GetFrameCount() -> integer
```

### Parameters

This function has no parameters.

### Returns

Returns `integer`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetFrameCount() -- expected: integer
end)
```

## `ImGui.GetFrameHeight`

### Description

ImGui.GetFrameHeight returns the current frame height from ImGui.

### Syntax

```luau
ImGui.GetFrameHeight() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetFrameHeight() -- expected: number
end)
```

## `ImGui.GetFrameHeightWithSpacing`

### Description

ImGui.GetFrameHeightWithSpacing returns the current frame height with spacing from ImGui.

### Syntax

```luau
ImGui.GetFrameHeightWithSpacing() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetFrameHeightWithSpacing() -- expected: number
end)
```

## `ImGui.GetID`

### Description

ImGui.GetID returns the current i d from ImGui.

### Syntax

```luau
ImGui.GetID(value: string) -> integer
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |

### Returns

Returns `integer`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetID("sample") -- expected: integer
end)
```

## `ImGui.GetItemRectMax`

### Description

ImGui.GetItemRectMax returns the current item rect max from ImGui.

### Syntax

```luau
ImGui.GetItemRectMax() -> Vector2
```

### Parameters

This function has no parameters.

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetItemRectMax() -- expected: Vector2
end)
```

## `ImGui.GetItemRectMin`

### Description

ImGui.GetItemRectMin returns the current item rect min from ImGui.

### Syntax

```luau
ImGui.GetItemRectMin() -> Vector2
```

### Parameters

This function has no parameters.

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetItemRectMin() -- expected: Vector2
end)
```

## `ImGui.GetItemRectSize`

### Description

ImGui.GetItemRectSize returns the current item rect size from ImGui.

### Syntax

```luau
ImGui.GetItemRectSize() -> Vector2
```

### Parameters

This function has no parameters.

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetItemRectSize() -- expected: Vector2
end)
```

## `ImGui.GetMouseCursor`

### Description

ImGui.GetMouseCursor returns the current mouse cursor from ImGui.

### Syntax

```luau
ImGui.GetMouseCursor() -> integer
```

### Parameters

This function has no parameters.

### Returns

Returns `integer`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetMouseCursor() -- expected: integer
end)
```

## `ImGui.GetMouseDragDelta`

### Description

ImGui.GetMouseDragDelta returns the current mouse drag delta from ImGui.

### Syntax

```luau
ImGui.GetMouseDragDelta(button?: integer, threshold?: number) -> Vector2
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `integer?` | ImGui mouse-button constant. |
| `threshold` | `number?` | Minimum drag distance in pixels. |

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetMouseDragDelta() -- expected: Vector2
end)
```

## `ImGui.GetMousePos`

### Description

ImGui.GetMousePos returns the current mouse pos from ImGui.

### Syntax

```luau
ImGui.GetMousePos() -> Vector2
```

### Parameters

This function has no parameters.

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetMousePos() -- expected: Vector2
end)
```

## `ImGui.GetScrollMaxX`

### Description

ImGui.GetScrollMaxX returns the current scroll max x from ImGui.

### Syntax

```luau
ImGui.GetScrollMaxX() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetScrollMaxX() -- expected: number
end)
```

## `ImGui.GetScrollMaxY`

### Description

ImGui.GetScrollMaxY returns the current scroll max y from ImGui.

### Syntax

```luau
ImGui.GetScrollMaxY() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetScrollMaxY() -- expected: number
end)
```

## `ImGui.GetScrollX`

### Description

ImGui.GetScrollX returns the current scroll x from ImGui.

### Syntax

```luau
ImGui.GetScrollX() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetScrollX() -- expected: number
end)
```

## `ImGui.GetScrollY`

### Description

ImGui.GetScrollY returns the current scroll y from ImGui.

### Syntax

```luau
ImGui.GetScrollY() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetScrollY() -- expected: number
end)
```

## `ImGui.GetTextLineHeight`

### Description

ImGui.GetTextLineHeight returns the current text line height from ImGui.

### Syntax

```luau
ImGui.GetTextLineHeight() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetTextLineHeight() -- expected: number
end)
```

## `ImGui.GetTextLineHeightWithSpacing`

### Description

ImGui.GetTextLineHeightWithSpacing returns the current text line height with spacing from ImGui.

### Syntax

```luau
ImGui.GetTextLineHeightWithSpacing() -> number
```

### Parameters

This function has no parameters.

### Returns

Returns `number`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetTextLineHeightWithSpacing() -- expected: number
end)
```

## `ImGui.GetWindowPos`

### Description

ImGui.GetWindowPos returns the current window pos from ImGui.

### Syntax

```luau
ImGui.GetWindowPos() -> Vector2
```

### Parameters

This function has no parameters.

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetWindowPos() -- expected: Vector2
end)
```

## `ImGui.GetWindowSize`

### Description

ImGui.GetWindowSize returns the current window size from ImGui.

### Syntax

```luau
ImGui.GetWindowSize() -> Vector2
```

### Parameters

This function has no parameters.

### Returns

Returns `Vector2`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.GetWindowSize() -- expected: Vector2
end)
```

## `ImGui.Image`

### Description

ImGui.Image draws an image.

### Syntax

```luau
ImGui.Image(texture: userdata, size: Vector2, uv0?: Vector2, uv1?: Vector2, tint?: Color3, border?: Color3) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `texture` | `userdata` | Texture identifier accepted by the renderer. |
| `size` | `Vector2` | Requested size, byte count, or dimensions. |
| `uv0` | `Vector2?` | Texture coordinate for the image's upper-left corner. |
| `uv1` | `Vector2?` | Texture coordinate for the image's lower-right corner. |
| `tint` | `Color3?` | Color multiplied with the texture. |
| `border` | `Color3?` | Border color around the image. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `texture` or `size` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Image("sample", Vector2.new(120, 24)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.ImageButton`

### Description

ImGui.ImageButton draws an image button and reports whether it was clicked.

### Syntax

```luau
ImGui.ImageButton(texture: userdata, size: Vector2, uv0?: Vector2, uv1?: Vector2, background?: Color3, tint?: Color3) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `texture` | `userdata` | Texture identifier accepted by the renderer. |
| `size` | `Vector2` | Requested size, byte count, or dimensions. |
| `uv0` | `Vector2?` | Texture coordinate for the image's upper-left corner. |
| `uv1` | `Vector2?` | Texture coordinate for the image's lower-right corner. |
| `background` | `Color3?` | Background color behind the image button. |
| `tint` | `Color3?` | Color multiplied with the texture. |

### Returns

Returns true when it was clicked, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `texture` or `size` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.ImageButton("sample", Vector2.new(120, 24)) -- expected: boolean
end)
```

## `ImGui.Indent`

### Description

ImGui.Indent moves the current layout cursor to the right.

### Syntax

```luau
ImGui.Indent(width?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `width` | `number?` | Width in screen pixels. A negative ImGui width uses the remaining region. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Indent() -- expected: the operation completes without returning a value
end)
```

## `ImGui.InputFloat`

### Description

ImGui.InputFloat draws a number input and returns its value and change state.

### Syntax

```luau
ImGui.InputFloat(label: string, input: number, step?: number, fast_step?: number, format?: string, flags?: integer) -> (number, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `number` | Current value displayed by the widget. |
| `step` | `number?` | Increment used by the input controls. |
| `fast_step` | `number?` | Increment used by the faster input controls. |
| `format` | `string?` | ImGui numeric format string. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(number, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `input` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.InputFloat("Documentation", 50) -- expected: (number, boolean)
end)
```

## `ImGui.InputInt`

### Description

ImGui.InputInt draws an integer input and returns its value and change state.

### Syntax

```luau
ImGui.InputInt(label: string, input: integer, step?: integer, fast_step?: integer, flags?: integer) -> (integer, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `integer` | Current value displayed by the widget. |
| `step` | `integer?` | Increment used by the input controls. |
| `fast_step` | `integer?` | Increment used by the faster input controls. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(integer, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `input` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.InputInt("Documentation", 50) -- expected: (integer, boolean)
end)
```

## `ImGui.InputText`

### Description

ImGui.InputText draws a text input and returns its change state and text.

### Syntax

```luau
ImGui.InputText(label: string, state: ImGuiStringBuffer, flags?: integer) -> (string, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `state` | `ImGuiStringBuffer` | ImGuiStringBuffer that stores editable text between frames. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(string, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `state` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local buffer = ImGui.StringBuffer("initial text", 256)
local connection = ImGui.OnRender(function()
    local text, changed = ImGui.InputText("Name", buffer)
    if changed then
        print(text) -- expected: current input text
    end
end)
```

## `ImGui.InputTextMultiline`

### Description

ImGui.InputTextMultiline draws a multiline text input and returns its change state and text.

### Syntax

```luau
ImGui.InputTextMultiline(label: string, state: ImGuiStringBuffer, size?: Vector2, flags?: integer) -> (string, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `state` | `ImGuiStringBuffer` | ImGuiStringBuffer that stores editable text between frames. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(string, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `state` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.InputTextMultiline("Documentation", nil) -- expected: (string, boolean)
end)
```

## `ImGui.InputTextWithHint`

### Description

ImGui.InputTextWithHint draws a text input with hint text and returns its change state and text.

### Syntax

```luau
ImGui.InputTextWithHint(label: string, hint: string, state: ImGuiStringBuffer, flags?: integer) -> (string, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `hint` | `string` | Placeholder text shown while the input is empty. |
| `state` | `ImGuiStringBuffer` | ImGuiStringBuffer that stores editable text between frames. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(string, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `hint` or `state` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local buffer = ImGui.StringBuffer("", 256)
local connection = ImGui.OnRender(function()
    local text, changed = ImGui.InputTextWithHint("Name", "Enter a name", buffer)
    if changed then
        print(text) -- expected: current input text
    end
end)
```

## `ImGui.InvisibleButton`

### Description

ImGui.InvisibleButton creates an invisible button and reports whether it was activated.

### Syntax

```luau
ImGui.InvisibleButton(size: Vector2, flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | `Vector2` | Requested size, byte count, or dimensions. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when it was activated, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `size` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.InvisibleButton(Vector2.new(120, 24)) -- expected: boolean
end)
```

## `ImGui.IsAnyItemActive`

### Description

ImGui.IsAnyItemActive reports whether any item active for the current ImGui frame.

### Syntax

```luau
ImGui.IsAnyItemActive() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when any item active for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsAnyItemActive() -- expected: boolean
end)
```

## `ImGui.IsAnyItemFocused`

### Description

ImGui.IsAnyItemFocused reports whether any item focused for the current ImGui frame.

### Syntax

```luau
ImGui.IsAnyItemFocused() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when any item focused for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsAnyItemFocused() -- expected: boolean
end)
```

## `ImGui.IsAnyItemHovered`

### Description

ImGui.IsAnyItemHovered reports whether any item hovered for the current ImGui frame.

### Syntax

```luau
ImGui.IsAnyItemHovered() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when any item hovered for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsAnyItemHovered() -- expected: boolean
end)
```

## `ImGui.IsItemActivated`

### Description

ImGui.IsItemActivated reports whether item activated for the current ImGui frame.

### Syntax

```luau
ImGui.IsItemActivated() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when item activated for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsItemActivated() -- expected: boolean
end)
```

## `ImGui.IsItemActive`

### Description

ImGui.IsItemActive reports whether item active for the current ImGui frame.

### Syntax

```luau
ImGui.IsItemActive() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when item active for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsItemActive() -- expected: boolean
end)
```

## `ImGui.IsItemClicked`

### Description

ImGui.IsItemClicked reports whether item clicked for the current ImGui frame.

### Syntax

```luau
ImGui.IsItemClicked(button?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `integer?` | ImGui mouse-button constant. |

### Returns

Returns true when item clicked for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsItemClicked() -- expected: boolean
end)
```

## `ImGui.IsItemDeactivated`

### Description

ImGui.IsItemDeactivated reports whether item deactivated for the current ImGui frame.

### Syntax

```luau
ImGui.IsItemDeactivated() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when item deactivated for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsItemDeactivated() -- expected: boolean
end)
```

## `ImGui.IsItemDeactivatedAfterEdit`

### Description

ImGui.IsItemDeactivatedAfterEdit reports whether item deactivated after edit for the current ImGui frame.

### Syntax

```luau
ImGui.IsItemDeactivatedAfterEdit() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when item deactivated after edit for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsItemDeactivatedAfterEdit() -- expected: boolean
end)
```

## `ImGui.IsItemEdited`

### Description

ImGui.IsItemEdited reports whether item edited for the current ImGui frame.

### Syntax

```luau
ImGui.IsItemEdited() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when item edited for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsItemEdited() -- expected: boolean
end)
```

## `ImGui.IsItemFocused`

### Description

ImGui.IsItemFocused reports whether item focused for the current ImGui frame.

### Syntax

```luau
ImGui.IsItemFocused() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when item focused for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsItemFocused() -- expected: boolean
end)
```

## `ImGui.IsItemHovered`

### Description

ImGui.IsItemHovered reports whether item hovered for the current ImGui frame.

### Syntax

```luau
ImGui.IsItemHovered() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when item hovered for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsItemHovered() -- expected: boolean
end)
```

## `ImGui.IsItemToggledOpen`

### Description

ImGui.IsItemToggledOpen reports whether item toggled open for the current ImGui frame.

### Syntax

```luau
ImGui.IsItemToggledOpen() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when item toggled open for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsItemToggledOpen() -- expected: boolean
end)
```

## `ImGui.IsItemVisible`

### Description

ImGui.IsItemVisible reports whether item visible for the current ImGui frame.

### Syntax

```luau
ImGui.IsItemVisible() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when item visible for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsItemVisible() -- expected: boolean
end)
```

## `ImGui.IsKeyDown`

### Description

ImGui.IsKeyDown reports whether key down for the current ImGui frame.

### Syntax

```luau
ImGui.IsKeyDown(key: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `integer` | Encryption or authentication key. |

### Returns

Returns true when key down for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `key` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsKeyDown(1) -- expected: boolean
end)
```

## `ImGui.IsKeyPressed`

### Description

ImGui.IsKeyPressed reports whether key pressed for the current ImGui frame.

### Syntax

```luau
ImGui.IsKeyPressed(key: integer, repeat?: boolean) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `integer` | Encryption or authentication key. |
| `repeat` | `boolean?` | Whether the key or mouse press should repeat while held. |

### Returns

Returns true when key pressed for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `key` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsKeyPressed(1) -- expected: boolean
end)
```

## `ImGui.IsKeyReleased`

### Description

ImGui.IsKeyReleased reports whether key released for the current ImGui frame.

### Syntax

```luau
ImGui.IsKeyReleased(key: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `integer` | Encryption or authentication key. |

### Returns

Returns true when key released for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `key` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsKeyReleased(1) -- expected: boolean
end)
```

## `ImGui.IsMouseClicked`

### Description

ImGui.IsMouseClicked reports whether mouse clicked for the current ImGui frame.

### Syntax

```luau
ImGui.IsMouseClicked(button: integer, repeat?: boolean) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `integer` | ImGui mouse-button constant. |
| `repeat` | `boolean?` | Whether the key or mouse press should repeat while held. |

### Returns

Returns true when mouse clicked for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `button` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsMouseClicked(1) -- expected: boolean
end)
```

## `ImGui.IsMouseDoubleClicked`

### Description

ImGui.IsMouseDoubleClicked reports whether mouse double clicked for the current ImGui frame.

### Syntax

```luau
ImGui.IsMouseDoubleClicked(button: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `integer` | ImGui mouse-button constant. |

### Returns

Returns true when mouse double clicked for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `button` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsMouseDoubleClicked(1) -- expected: boolean
end)
```

## `ImGui.IsMouseDown`

### Description

ImGui.IsMouseDown reports whether mouse down for the current ImGui frame.

### Syntax

```luau
ImGui.IsMouseDown(button: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `integer` | ImGui mouse-button constant. |

### Returns

Returns true when mouse down for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `button` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsMouseDown(1) -- expected: boolean
end)
```

## `ImGui.IsMouseDragging`

### Description

ImGui.IsMouseDragging reports whether mouse dragging for the current ImGui frame.

### Syntax

```luau
ImGui.IsMouseDragging(button: integer, threshold?: number) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `integer` | ImGui mouse-button constant. |
| `threshold` | `number?` | Minimum drag distance in pixels. |

### Returns

Returns true when mouse dragging for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `button` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsMouseDragging(1) -- expected: boolean
end)
```

## `ImGui.IsMouseReleased`

### Description

ImGui.IsMouseReleased reports whether mouse released for the current ImGui frame.

### Syntax

```luau
ImGui.IsMouseReleased(button: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `integer` | ImGui mouse-button constant. |

### Returns

Returns true when mouse released for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `button` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsMouseReleased(1) -- expected: boolean
end)
```

## `ImGui.IsPopupOpen`

### Description

ImGui.IsPopupOpen reports whether popup open for the current ImGui frame.

### Syntax

```luau
ImGui.IsPopupOpen(id: string, flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Identifier used to locate or distinguish the object. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when popup open for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `id` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsPopupOpen("sample") -- expected: boolean
end)
```

## `ImGui.IsWindowAppearing`

### Description

ImGui.IsWindowAppearing reports whether window appearing for the current ImGui frame.

### Syntax

```luau
ImGui.IsWindowAppearing() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when window appearing for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsWindowAppearing() -- expected: boolean
end)
```

## `ImGui.IsWindowCollapsed`

### Description

ImGui.IsWindowCollapsed reports whether window collapsed for the current ImGui frame.

### Syntax

```luau
ImGui.IsWindowCollapsed() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when window collapsed for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsWindowCollapsed() -- expected: boolean
end)
```

## `ImGui.IsWindowFocused`

### Description

ImGui.IsWindowFocused reports whether window focused for the current ImGui frame.

### Syntax

```luau
ImGui.IsWindowFocused(flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when window focused for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsWindowFocused() -- expected: boolean
end)
```

## `ImGui.IsWindowHovered`

### Description

ImGui.IsWindowHovered reports whether window hovered for the current ImGui frame.

### Syntax

```luau
ImGui.IsWindowHovered(flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when window hovered for the current ImGui frame, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.IsWindowHovered() -- expected: boolean
end)
```

## `ImGui.ListBox`

### Description

ImGui.ListBox draws a scrollable list of labels and returns the selected index together with a changed flag.

### Syntax

```luau
ImGui.ListBox(label: string, input: integer, items: {string}, height?: integer) -> (integer, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `integer` | Zero-based index of the currently selected item. |
| `items` | `{string}` | Ordered labels displayed by the selector. |
| `height` | `integer?` | Number of list rows displayed without scrolling. |

### Returns

Returns `(integer, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `input` or `items` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.ListBox("Documentation", 50, {}) -- expected: (integer, boolean)
end)
```

## `ImGui.MenuItem`

### Description

ImGui.MenuItem adds an item to the current menu and returns its selected state together with an activation flag.

### Syntax

```luau
ImGui.MenuItem(label: string, shortcut?: string, selected?: boolean, enabled?: boolean) -> (boolean, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `shortcut` | `string?` | Shortcut label displayed beside the menu item. |
| `selected` | `boolean?` | Current selected state of the menu item. |
| `enabled` | `boolean?` | Whether the feature or connection should be enabled. |

### Returns

Returns `(boolean, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function between a successful ImGui.BeginMenu call and its matching ImGui.EndMenu.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginMenu("File") then
        local selected, activated = ImGui.MenuItem("Save", "Ctrl+S")
        if activated then
            print(selected) -- expected: the current selected state
        end
        ImGui.EndMenu()
    end
end)
```

## `ImGui.NewLine`

### Description

ImGui.NewLine moves the cursor to a new line.

### Syntax

```luau
ImGui.NewLine() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.NewLine() -- expected: the operation completes without returning a value
end)
```

## `ImGui.OnRender`

### Description

ImGui.OnRender registers a function that records ImGui commands each render frame.

### Syntax

```luau
ImGui.OnRender(callback: function) -> MadiumConnection
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `callback` | `function` | Function invoked when the event or hook runs. |

### Returns

Returns `MadiumConnection`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `callback` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Text("Rendered every frame")
end)

print(typeof(connection)) -- expected: "userdata"
```

## `ImGui.OpenPopup`

### Description

ImGui.OpenPopup opens the ImGui popup.

### Syntax

```luau
ImGui.OpenPopup(id: string, flags?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Identifier used to locate or distinguish the object. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `id` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.OpenPopup("sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.PlotHistogram`

### Description

ImGui.PlotHistogram draws numeric samples as vertical histogram bars. Offset, scale bounds, overlay text, and graph size are optional.

### Syntax

```luau
ImGui.PlotHistogram(label: string, values: {number}, offset?: integer, overlay?: string, minimum?: number, maximum?: number, size?: Vector2) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `values` | `{number}` | Numeric samples displayed by the plot. |
| `offset` | `integer?` | Starting value index used by the plot. |
| `overlay` | `string?` | Optional text drawn over the plot or progress bar. |
| `minimum` | `number?` | Lower bound. |
| `maximum` | `number?` | Upper bound or maximum radius. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `values` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local samples = { 2, 5, 3, 8 }
local connection = ImGui.OnRender(function()
    ImGui.PlotHistogram("Counts", samples)
end)

-- expected: a histogram with four bars
```

## `ImGui.PlotLines`

### Description

ImGui.PlotLines draws numeric samples as a connected line graph. Offset, scale bounds, overlay text, and graph size are optional.

### Syntax

```luau
ImGui.PlotLines(label: string, values: {number}, offset?: integer, overlay?: string, minimum?: number, maximum?: number, size?: Vector2) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `values` | `{number}` | Numeric samples displayed by the plot. |
| `offset` | `integer?` | Starting value index used by the plot. |
| `overlay` | `string?` | Optional text drawn over the plot or progress bar. |
| `minimum` | `number?` | Lower bound. |
| `maximum` | `number?` | Upper bound or maximum radius. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` or `values` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local samples = { 0.1, 0.4, 0.2, 0.8 }
local connection = ImGui.OnRender(function()
    ImGui.PlotLines("Frame time", samples)
end)

-- expected: a line plot with four samples
```

## `ImGui.PopFont`

### Description

ImGui.PopFont removes the most recently pushed font from the matching ImGui stack.

### Syntax

```luau
ImGui.PopFont() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushFont()
    ImGui.PopFont()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PopID`

### Description

ImGui.PopID removes the most recently pushed i d from the matching ImGui stack.

### Syntax

```luau
ImGui.PopID() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushID("docs")
    ImGui.PopID()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PopItemFlag`

### Description

ImGui.PopItemFlag removes the most recently pushed item flag from the matching ImGui stack.

### Syntax

```luau
ImGui.PopItemFlag() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushItemFlag(ImGuiItemFlags_Disabled, true)
    ImGui.PopItemFlag()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PopItemWidth`

### Description

ImGui.PopItemWidth removes the most recently pushed item width from the matching ImGui stack.

### Syntax

```luau
ImGui.PopItemWidth() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushItemWidth(180)
    ImGui.PopItemWidth()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PopStyleColor`

### Description

ImGui.PopStyleColor removes the most recently pushed style color from the matching ImGui stack.

### Syntax

```luau
ImGui.PopStyleColor(count?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `count` | `integer?` | Number of entries removed from the matching stack. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushStyleColor(ImGuiCol_Text, Color3.fromRGB(255, 220, 120))
    ImGui.PopStyleColor()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PopStyleVar`

### Description

ImGui.PopStyleVar removes the most recently pushed style var from the matching ImGui stack.

### Syntax

```luau
ImGui.PopStyleVar(count?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `count` | `integer?` | Number of entries removed from the matching stack. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushStyleVar(ImGuiStyleVar_WindowPadding, Vector2.new(8, 8))
    ImGui.PopStyleVar()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PopTextWrapPos`

### Description

ImGui.PopTextWrapPos removes the most recently pushed text wrap pos from the matching ImGui stack.

### Syntax

```luau
ImGui.PopTextWrapPos() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushTextWrapPos(240)
    ImGui.PopTextWrapPos()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.ProgressBar`

### Description

ImGui.ProgressBar draws a progress indicator for fraction, normally from 0 to 1, with optional size and overlay text.

### Syntax

```luau
ImGui.ProgressBar(fraction: number, size?: Vector2, overlay?: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `fraction` | `number` | Progress value, normally from 0 to 1. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |
| `overlay` | `string?` | Optional text drawn over the plot or progress bar. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `fraction` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.ProgressBar(1.0) -- expected: the operation completes without returning a value
end)
```

## `ImGui.PushFont`

### Description

ImGui.PushFont pushes font onto the matching ImGui stack.

### Syntax

```luau
ImGui.PushFont(index?: integer, size?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `integer?` | One-based element, constant, upvalue, proto, or stack-slot index. |
| `size` | `number?` | Requested size, byte count, or dimensions. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushFont()
    ImGui.Text("Custom font")
    ImGui.PopFont()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PushID`

### Description

ImGui.PushID pushes i d onto the matching ImGui stack.

### Syntax

```luau
ImGui.PushID(id: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Identifier used to locate or distinguish the object. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `id` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushID("docs")
    ImGui.Button("Run")
    ImGui.PopID()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PushItemFlag`

### Description

ImGui.PushItemFlag pushes item flag onto the matching ImGui stack.

### Syntax

```luau
ImGui.PushItemFlag(flag: integer, enabled: boolean) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `flag` | `integer` | Single ImGui item flag to push. |
| `enabled` | `boolean` | Whether the feature or connection should be enabled. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `flag` or `enabled` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushItemFlag(ImGuiItemFlags_Disabled, true)
    ImGui.Button("Disabled")
    ImGui.PopItemFlag()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PushItemWidth`

### Description

ImGui.PushItemWidth pushes item width onto the matching ImGui stack.

### Syntax

```luau
ImGui.PushItemWidth(width: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `width` | `number` | Width in screen pixels. A negative ImGui width uses the remaining region. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `width` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushItemWidth(180)
    ImGui.InputInt("Count", 1)
    ImGui.PopItemWidth()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PushStyleColor`

### Description

ImGui.PushStyleColor pushes style color onto the matching ImGui stack.

### Syntax

```luau
ImGui.PushStyleColor(color_id: integer, color: Color3 | integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `color_id` | `integer` | ImGuiCol value selecting the style color. |
| `color` | `Color3 | integer` | Color applied to the item. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `color_id` or `color` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushStyleColor(ImGuiCol_Text, Color3.fromRGB(255, 220, 120))
    ImGui.Text("Tinted text")
    ImGui.PopStyleColor()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PushStyleVar`

### Description

ImGui.PushStyleVar pushes style var onto the matching ImGui stack.

### Syntax

```luau
ImGui.PushStyleVar(style: integer, value: Vector2) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `integer` | ImGuiStyleVar value selecting the style field. |
| `value` | `Vector2` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `style` or `value` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushStyleVar(ImGuiStyleVar_WindowPadding, Vector2.new(8, 8))
    ImGui.Text("Styled content")
    ImGui.PopStyleVar()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.PushTextWrapPos`

### Description

ImGui.PushTextWrapPos pushes text wrap pos onto the matching ImGui stack.

### Syntax

```luau
ImGui.PushTextWrapPos(position?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `number?` | Screen or layout position. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.PushTextWrapPos(240)
    ImGui.TextWrapped("Text wraps at the selected position.")
    ImGui.PopTextWrapPos()
end)

-- expected: the scope is balanced each frame
```

## `ImGui.RadioButton`

### Description

ImGui.RadioButton draws a radio button and reports whether it was selected.

### Syntax

```luau
ImGui.RadioButton(label: string, active?: boolean) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `active` | `boolean?` | Whether the item is currently active. |

### Returns

Returns true when it was selected, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.RadioButton("Documentation") -- expected: boolean
end)
```

## `ImGui.ResetMouseDragDelta`

### Description

ImGui.ResetMouseDragDelta resets the ImGui mouse drag delta.

### Syntax

```luau
ImGui.ResetMouseDragDelta(button?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `integer?` | ImGui mouse-button constant. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.ResetMouseDragDelta() -- expected: the operation completes without returning a value
end)
```

## `ImGui.SameLine`

### Description

ImGui.SameLine places the next item on the current line.

### Syntax

```luau
ImGui.SameLine(offset?: number, spacing?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `offset` | `number?` | Starting value index used by the plot. |
| `spacing` | `number?` | Spacing between repeated items in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SameLine() -- expected: the operation completes without returning a value
end)
```

## `ImGui.Selectable`

### Description

ImGui.Selectable draws a row that can be selected and returns its current state together with an activation flag.

### Syntax

```luau
ImGui.Selectable(label: string, input?: boolean, flags?: integer, size?: Vector2) -> (boolean, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `boolean?` | Current value displayed by the widget. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |
| `size` | `Vector2?` | Requested size, byte count, or dimensions. |

### Returns

Returns `(boolean, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.Selectable("Documentation") -- expected: (boolean, boolean)
end)
```

## `ImGui.Separator`

### Description

ImGui.Separator draws a separator on the current layout axis.

### Syntax

```luau
ImGui.Separator() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Separator() -- expected: the operation completes without returning a value
end)
```

## `ImGui.SeparatorText`

### Description

ImGui.SeparatorText draws a labeled separator.

### Syntax

```luau
ImGui.SeparatorText(label: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SeparatorText("Documentation") -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetClipboardText`

### Description

ImGui.SetClipboardText sets clipboard text in the current ImGui context.

### Syntax

```luau
ImGui.SetClipboardText(value: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetClipboardText("sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetCursorPos`

### Description

ImGui.SetCursorPos sets cursor pos in the current ImGui context.

### Syntax

```luau
ImGui.SetCursorPos(position: Vector2) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `Vector2` | Screen or layout position. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `position` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetCursorPos(Vector2.new(20, 20)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetCursorPosX`

### Description

ImGui.SetCursorPosX sets cursor pos x in the current ImGui context.

### Syntax

```luau
ImGui.SetCursorPosX(position: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `number` | Screen or layout position. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `position` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetCursorPosX(Vector2.new(20, 20)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetCursorPosY`

### Description

ImGui.SetCursorPosY sets cursor pos y in the current ImGui context.

### Syntax

```luau
ImGui.SetCursorPosY(position: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `number` | Screen or layout position. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `position` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetCursorPosY(Vector2.new(20, 20)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetCursorScreenPos`

### Description

ImGui.SetCursorScreenPos sets cursor screen pos in the current ImGui context.

### Syntax

```luau
ImGui.SetCursorScreenPos(position: Vector2) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `Vector2` | Screen or layout position. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `position` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetCursorScreenPos(Vector2.new(20, 20)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetDragDropPayload`

### Description

ImGui.SetDragDropPayload sets drag drop payload in the current ImGui context.

### Syntax

```luau
ImGui.SetDragDropPayload(type: string, data: string, condition?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | Payload or object type name. |
| `data` | `string` | Input bytes. Luau strings may contain zero bytes. |
| `condition` | `integer?` | ImGuiCond flags controlling when the setting is applied. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `type` or `data` have an unsupported type or value.

### Notes

Call this function only while ImGui.BeginDragDropSource is active. The payload is copied for the current drag operation.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Button("Drag source")
    if ImGui.BeginDragDropSource() then
        ImGui.SetDragDropPayload("DOCS", "example payload")
        ImGui.Text("Drag this value")
        ImGui.EndDragDropSource()
    end
end)

-- expected: the text payload is attached while dragging
```

## `ImGui.SetItemAllowOverlap`

### Description

ImGui.SetItemAllowOverlap sets item allow overlap in the current ImGui context.

### Syntax

```luau
ImGui.SetItemAllowOverlap() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetItemAllowOverlap() -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetItemDefaultFocus`

### Description

ImGui.SetItemDefaultFocus sets item default focus in the current ImGui context.

### Syntax

```luau
ImGui.SetItemDefaultFocus() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetItemDefaultFocus() -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetItemTooltip`

### Description

ImGui.SetItemTooltip sets item tooltip in the current ImGui context.

### Syntax

```luau
ImGui.SetItemTooltip(value: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetItemTooltip("sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetKeyboardFocusHere`

### Description

ImGui.SetKeyboardFocusHere sets keyboard focus here in the current ImGui context.

### Syntax

```luau
ImGui.SetKeyboardFocusHere(offset?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `offset` | `integer?` | Starting value index used by the plot. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetKeyboardFocusHere() -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetMouseCursor`

### Description

ImGui.SetMouseCursor sets mouse cursor in the current ImGui context.

### Syntax

```luau
ImGui.SetMouseCursor(cursor: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `cursor` | `integer` | ImGuiMouseCursor value to display. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `cursor` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetMouseCursor(1) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextItemOpen`

### Description

ImGui.SetNextItemOpen sets item open for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextItemOpen(open: boolean, condition?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `open` | `boolean` | Current open state supplied to the widget. |
| `condition` | `integer?` | ImGuiCond flags controlling when the setting is applied. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `open` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextItemOpen(true) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextItemShortcut`

### Description

ImGui.SetNextItemShortcut sets item shortcut for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextItemShortcut(chord: integer, flags?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `chord` | `integer` | ImGuiKeyChord value tested for a shortcut. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `chord` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextItemShortcut(1) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextItemWidth`

### Description

ImGui.SetNextItemWidth sets item width for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextItemWidth(width: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `width` | `number` | Width in screen pixels. A negative ImGui width uses the remaining region. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `width` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextItemWidth(1.0) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextWindowBgAlpha`

### Description

ImGui.SetNextWindowBgAlpha sets window bg alpha for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextWindowBgAlpha(alpha: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `alpha` | `number` | Opacity value, normally between 0 and 1. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `alpha` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextWindowBgAlpha(1.0) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextWindowCollapsed`

### Description

ImGui.SetNextWindowCollapsed sets window collapsed for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextWindowCollapsed(collapsed: boolean, condition?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `collapsed` | `boolean` | Whether the next window starts collapsed. |
| `condition` | `integer?` | ImGuiCond flags controlling when the setting is applied. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `collapsed` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextWindowCollapsed(true) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextWindowContentSize`

### Description

ImGui.SetNextWindowContentSize sets window content size for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextWindowContentSize(size: Vector2) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | `Vector2` | Requested size, byte count, or dimensions. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `size` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextWindowContentSize(Vector2.new(120, 24)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextWindowFocus`

### Description

ImGui.SetNextWindowFocus sets window focus for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextWindowFocus() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextWindowFocus() -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextWindowPos`

### Description

ImGui.SetNextWindowPos sets window pos for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextWindowPos(position: Vector2, condition?: integer, pivot?: Vector2) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `Vector2` | Screen or layout position. |
| `condition` | `integer?` | ImGuiCond flags controlling when the setting is applied. |
| `pivot` | `Vector2?` | Normalized pivot used to position the next window. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `position` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextWindowPos(Vector2.new(20, 20)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextWindowScroll`

### Description

ImGui.SetNextWindowScroll sets window scroll for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextWindowScroll(scroll: Vector2) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `scroll` | `Vector2` | Horizontal and vertical scroll position. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `scroll` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextWindowScroll(Vector2.new(120, 24)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextWindowSize`

### Description

ImGui.SetNextWindowSize sets window size for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextWindowSize(size: Vector2, condition?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | `Vector2` | Requested size, byte count, or dimensions. |
| `condition` | `integer?` | ImGuiCond flags controlling when the setting is applied. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `size` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextWindowSize(Vector2.new(120, 24)) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetNextWindowSizeConstraints`

### Description

ImGui.SetNextWindowSizeConstraints sets window size constraints for the next matching ImGui item or window.

### Syntax

```luau
ImGui.SetNextWindowSizeConstraints(minimum: Vector2, maximum: Vector2) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `minimum` | `Vector2` | Lower bound. |
| `maximum` | `Vector2` | Upper bound or maximum radius. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `minimum` or `maximum` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetNextWindowSizeConstraints(0, 100) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetScrollHereX`

### Description

ImGui.SetScrollHereX sets scroll here x in the current ImGui context.

### Syntax

```luau
ImGui.SetScrollHereX(ratio?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `ratio` | `number?` | Initial split ratio from 0 to 1. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetScrollHereX() -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetScrollHereY`

### Description

ImGui.SetScrollHereY sets scroll here y in the current ImGui context.

### Syntax

```luau
ImGui.SetScrollHereY(ratio?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `ratio` | `number?` | Initial split ratio from 0 to 1. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetScrollHereY() -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetScrollX`

### Description

ImGui.SetScrollX sets scroll x in the current ImGui context.

### Syntax

```luau
ImGui.SetScrollX(value: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `number` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetScrollX(1.0) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetScrollY`

### Description

ImGui.SetScrollY sets scroll y in the current ImGui context.

### Syntax

```luau
ImGui.SetScrollY(value: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `number` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetScrollY(1.0) -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetTabItemClosed`

### Description

ImGui.SetTabItemClosed sets tab item closed in the current ImGui context.

### Syntax

```luau
ImGui.SetTabItemClosed(label: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetTabItemClosed("Documentation") -- expected: the operation completes without returning a value
end)
```

## `ImGui.SetTooltip`

### Description

ImGui.SetTooltip sets tooltip in the current ImGui context.

### Syntax

```luau
ImGui.SetTooltip(value: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.SetTooltip("sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.Shortcut`

### Description

ImGui.Shortcut tests an ImGui key chord in the current input context and returns true when the shortcut is triggered.

### Syntax

```luau
ImGui.Shortcut(chord: integer, flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `chord` | `integer` | ImGuiKeyChord value tested for a shortcut. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `chord` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.Shortcut(1) -- expected: boolean
end)
```

## `ImGui.SliderAngle`

### Description

ImGui.SliderAngle draws an angle slider and returns its value and change state.

### Syntax

```luau
ImGui.SliderAngle(label: string, input?: number, minimum?: number, maximum?: number, format?: string, flags?: integer) -> (number, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `number?` | Current value displayed by the widget. |
| `minimum` | `number?` | Lower bound. |
| `maximum` | `number?` | Upper bound or maximum radius. |
| `format` | `string?` | ImGui numeric format string. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(number, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.SliderAngle("Documentation") -- expected: (number, boolean)
end)
```

## `ImGui.SliderFloat`

### Description

ImGui.SliderFloat draws a number slider and returns its value and change state.

### Syntax

```luau
ImGui.SliderFloat(label: string, input?: number, minimum?: number, maximum?: number, format?: string, flags?: integer) -> (number, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `number?` | Current value displayed by the widget. |
| `minimum` | `number?` | Lower bound. |
| `maximum` | `number?` | Upper bound or maximum radius. |
| `format` | `string?` | ImGui numeric format string. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(number, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.SliderFloat("Documentation") -- expected: (number, boolean)
end)
```

## `ImGui.SliderInt`

### Description

ImGui.SliderInt draws an integer slider and returns its value and change state.

### Syntax

```luau
ImGui.SliderInt(label: string, input?: integer, minimum?: integer, maximum?: integer, format?: string, flags?: integer) -> (integer, boolean)
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `input` | `integer?` | Current value displayed by the widget. |
| `minimum` | `integer?` | Lower bound. |
| `maximum` | `integer?` | Upper bound or maximum radius. |
| `format` | `string?` | ImGui numeric format string. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns `(integer, boolean)`.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.SliderInt("Documentation") -- expected: (integer, boolean)
end)
```

## `ImGui.SmallButton`

### Description

ImGui.SmallButton draws a compact button and reports whether it was clicked.

### Syntax

```luau
ImGui.SmallButton(label: string) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |

### Returns

Returns true when it was clicked, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    local result = ImGui.SmallButton("Documentation") -- expected: boolean
end)
```

## `ImGui.Spacing`

### Description

ImGui.Spacing adds one item-spacing unit to the layout.

### Syntax

```luau
ImGui.Spacing() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Spacing() -- expected: the operation completes without returning a value
end)
```

## `ImGui.StringBuffer`

### Description

ImGui.StringBuffer creates mutable text storage for ImGui input widgets. The buffer keeps its contents across render frames.

### Syntax

```luau
ImGui.StringBuffer(initial?: string, max_size?: integer) -> ImGuiStringBuffer
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `initial` | `string?` | Initial text stored in the string buffer. |
| `max_size` | `integer?` | Maximum number of bytes stored by the string buffer. |

### Returns

Returns `ImGuiStringBuffer`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local buffer = ImGui.StringBuffer("initial text", 256)
local connection = ImGui.OnRender(function()
    local text, changed = ImGui.InputText("Name", buffer)
    if changed then
        print(text) -- expected: the edited text
    end
end)
```

## `ImGui.StyleColorsClassic`

### Description

ImGui.StyleColorsClassic applies the ImGui colors classic preset.

### Syntax

```luau
ImGui.StyleColorsClassic() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.StyleColorsClassic() -- expected: the operation completes without returning a value
end)
```

## `ImGui.StyleColorsDark`

### Description

ImGui.StyleColorsDark applies the ImGui colors dark preset.

### Syntax

```luau
ImGui.StyleColorsDark() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.StyleColorsDark() -- expected: the operation completes without returning a value
end)
```

## `ImGui.StyleColorsLight`

### Description

ImGui.StyleColorsLight applies the ImGui colors light preset.

### Syntax

```luau
ImGui.StyleColorsLight() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.StyleColorsLight() -- expected: the operation completes without returning a value
end)
```

## `ImGui.TabItemButton`

### Description

ImGui.TabItemButton places a button in the current tab bar and returns true when it is activated.

### Syntax

```luau
ImGui.TabItemButton(label: string, flags?: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function between a successful ImGui.BeginTabBar call and its matching ImGui.EndTabBar.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTabBar("docs-tabs") then
        if ImGui.TabItemButton("Add") then
            print("Add clicked") -- expected: printed after a click
        end
        ImGui.EndTabBar()
    end
end)
```

## `ImGui.TableGetColumnCount`

### Description

ImGui.TableGetColumnCount returns the number of columns in the current table.

### Syntax

```luau
ImGui.TableGetColumnCount() -> integer
```

### Parameters

This function has no parameters.

### Returns

Returns `integer`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        local result = ImGui.TableGetColumnCount() -- expected: integer
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableGetColumnFlags`

### Description

ImGui.TableGetColumnFlags returns the status flags for a column in the current table. Omitting column selects the current column.

### Syntax

```luau
ImGui.TableGetColumnFlags(column?: integer) -> integer
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `column` | `integer?` | Zero-based table column index. |

### Returns

Returns `integer`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        local result = ImGui.TableGetColumnFlags() -- expected: integer
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableGetColumnIndex`

### Description

ImGui.TableGetColumnIndex returns the zero-based index of the current table column.

### Syntax

```luau
ImGui.TableGetColumnIndex() -> integer
```

### Parameters

This function has no parameters.

### Returns

Returns `integer`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        local result = ImGui.TableGetColumnIndex() -- expected: integer
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableGetColumnName`

### Description

ImGui.TableGetColumnName returns the display name of a column in the current table. Omitting column selects the current column.

### Syntax

```luau
ImGui.TableGetColumnName(column?: integer) -> string
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `column` | `integer?` | Zero-based table column index. |

### Returns

Returns `string`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        local result = ImGui.TableGetColumnName() -- expected: string
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableGetRowIndex`

### Description

ImGui.TableGetRowIndex returns the zero-based index of the current table row.

### Syntax

```luau
ImGui.TableGetRowIndex() -> integer
```

### Parameters

This function has no parameters.

### Returns

Returns `integer`.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        local result = ImGui.TableGetRowIndex() -- expected: integer
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableHeader`

### Description

ImGui.TableHeader draws one header cell using the current table column settings.

### Syntax

```luau
ImGui.TableHeader(label: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        ImGui.TableHeader("Documentation") -- expected: the operation completes without returning a value
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableHeadersRow`

### Description

ImGui.TableHeadersRow draws the complete header row for the current table.

### Syntax

```luau
ImGui.TableHeadersRow() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        ImGui.TableHeadersRow() -- expected: the operation completes without returning a value
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableNextColumn`

### Description

ImGui.TableNextColumn advances to the next enabled table column and reports whether that column is visible.

### Syntax

```luau
ImGui.TableNextColumn() -> boolean
```

### Parameters

This function has no parameters.

### Returns

Returns true when that column is visible, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        local result = ImGui.TableNextColumn() -- expected: boolean
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableNextRow`

### Description

ImGui.TableNextRow starts a new table row with optional row flags and minimum height.

### Syntax

```luau
ImGui.TableNextRow(flags?: integer, height?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `flags` | `integer?` | Bitwise ImGuiTableRowFlags value applied to the new row. |
| `height` | `number?` | Minimum row height in screen pixels. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        ImGui.TableNextRow() -- expected: the operation completes without returning a value
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableSetBgColor`

### Description

ImGui.TableSetBgColor changes a row or cell background color in the current table.

### Syntax

```luau
ImGui.TableSetBgColor(target: integer, color: Color3 | integer, column?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `integer` | ImGuiTableBgTarget value selecting the row or cell background layer. |
| `color` | `Color3 | integer` | Color applied to the item. |
| `column` | `integer?` | Zero-based column index, or -1 for the current column. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `target` or `color` have an unsupported type or value.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        ImGui.TableSetBgColor(1, Color3.fromRGB(255, 255, 255)) -- expected: the operation completes without returning a value
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableSetColumnEnabled`

### Description

ImGui.TableSetColumnEnabled changes whether a table column is enabled.

### Syntax

```luau
ImGui.TableSetColumnEnabled(column: integer, enabled: boolean) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `column` | `integer` | Zero-based table column index. |
| `enabled` | `boolean` | Whether the feature or connection should be enabled. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `column` or `enabled` have an unsupported type or value.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        ImGui.TableSetColumnEnabled(1, true) -- expected: the operation completes without returning a value
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableSetColumnIndex`

### Description

ImGui.TableSetColumnIndex selects a zero-based table column and reports whether it is visible.

### Syntax

```luau
ImGui.TableSetColumnIndex(column: integer) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `column` | `integer` | Zero-based table column index. |

### Returns

Returns true when it is visible, otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `column` has an unsupported type or value.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        local result = ImGui.TableSetColumnIndex(1) -- expected: boolean
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableSetupColumn`

### Description

ImGui.TableSetupColumn defines a table column before the first row, including its label, flags, width or weight, and optional user ID.

### Syntax

```luau
ImGui.TableSetupColumn(label: string, flags?: integer, width?: number, user_id?: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |
| `width` | `number?` | Initial fixed width or stretch weight, depending on the column flags. |
| `user_id` | `integer?` | Optional application-defined table column identifier. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        ImGui.TableSetupColumn("Documentation") -- expected: the operation completes without returning a value
        ImGui.EndTable()
    end
end)
```

## `ImGui.TableSetupScrollFreeze`

### Description

ImGui.TableSetupScrollFreeze keeps the requested leading columns and rows visible while the table scrolls.

### Syntax

```luau
ImGui.TableSetupScrollFreeze(columns: integer, rows: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `columns` | `integer` | Number of leading columns kept visible while scrolling. |
| `rows` | `integer` | Number of leading rows kept visible while scrolling. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `columns` or `rows` have an unsupported type or value.

### Notes

Call this function between a successful ImGui.BeginTable call and its matching ImGui.EndTable during the same render frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.BeginTable("docs-table", 2) then
        ImGui.TableSetupScrollFreeze(1, 1) -- expected: the operation completes without returning a value
        ImGui.EndTable()
    end
end)
```

## `ImGui.Text`

### Description

ImGui.Text draws unformatted text.

### Syntax

```luau
ImGui.Text(value: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Text("sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.TextColored`

### Description

ImGui.TextColored draws text in the specified color.

### Syntax

```luau
ImGui.TextColored(color: Color3 | integer, value: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `color` | `Color3 | integer` | Color applied to the item. |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `color` or `value` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.TextColored(Color3.fromRGB(255, 255, 255), "sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.TextDisabled`

### Description

ImGui.TextDisabled draws text using the disabled-text style.

### Syntax

```luau
ImGui.TextDisabled(value: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.TextDisabled("sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.TextEx`

### Description

ImGui.TextEx draws text with optional handling for the ## identifier suffix.

### Syntax

```luau
ImGui.TextEx(value: string, flags: integer) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |
| `flags` | `integer` | Bitwise combination of flags accepted by this command. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` or `flags` have an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.TextEx("sample", 1) -- expected: the operation completes without returning a value
end)
```

## `ImGui.TextWrapped`

### Description

ImGui.TextWrapped draws text that wraps at the current content boundary.

### Syntax

```luau
ImGui.TextWrapped(value: string) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `string` | Value read, written, displayed, or passed to the operation. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `value` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.TextWrapped("sample") -- expected: the operation completes without returning a value
end)
```

## `ImGui.TreeNode`

### Description

ImGui.TreeNode draws an expandable tree node and returns true while its child contents should be submitted.

### Syntax

```luau
ImGui.TreeNode(label: string, id?: string) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `id` | `string?` | Identifier used to locate or distinguish the object. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.TreeNode("Details") then
        ImGui.Text("Visible child")
        ImGui.TreePop()
    end
end)

-- expected: an expandable tree node
```

## `ImGui.TreeNodeEx`

### Description

ImGui.TreeNodeEx draws an expandable tree node with optional flags and ID. It returns true while its child contents should be submitted.

### Syntax

```luau
ImGui.TreeNodeEx(label: string, flags?: integer, id?: string) -> boolean
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Visible label and ImGui identifier for the item. |
| `flags` | `integer?` | Bitwise combination of flags accepted by this command. |
| `id` | `string?` | Identifier used to locate or distinguish the object. |

### Returns

Returns true when the operation succeeds or its condition is met; otherwise false.

### Errors

Raises an error when called outside `ImGui.OnRender` or when `label` has an unsupported type or value.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.TreeNodeEx("Details", ImGuiTreeNodeFlags_DefaultOpen) then
        ImGui.Text("Visible child")
        ImGui.TreePop()
    end
end)

-- expected: an initially open tree node
```

## `ImGui.TreePop`

### Description

ImGui.TreePop closes the most recent open tree-node scope. Call it only when the matching tree-node function returned true.

### Syntax

```luau
ImGui.TreePop() -> ()
```

### Parameters

This function has no parameters.

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Keep its Begin/End or Push/Pop scope balanced during the same frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    if ImGui.TreeNode("Details") then
        ImGui.Text("Visible child")
        ImGui.TreePop()
    end
end)

-- expected: the scope is balanced each frame
```

## `ImGui.Unindent`

### Description

ImGui.Unindent moves the current layout cursor to the left.

### Syntax

```luau
ImGui.Unindent(width?: number) -> ()
```

### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `width` | `number?` | Width in screen pixels. A negative ImGui width uses the remaining region. |

### Returns

This function does not return a value.

### Errors

Raises an error when called outside `ImGui.OnRender` or without the ImGui state required by the operation.

### Notes

Call this function from ImGui.OnRender. Returned state applies to the current frame.

### Example

```luau
local connection = ImGui.OnRender(function()
    ImGui.Unindent() -- expected: the operation completes without returning a value
end)
```

---
name: safari-visual-qa
description: Verify a web flow or reproduce a layout regression in Safari Technology Preview at desktop and mobile widths, with screenshots and steps to reproduce.
---

# Check a user flow in Safari Technology Preview

Choose the task, route and expected result from the request. Use an approved local or preview build with non-sensitive test data. Record the build and browser version so another person can repeat the check.

## Establish the browser

Use Safari MCP when connected to Safari Technology Preview, or the project's browser harness with Technology Preview's bundled WebDriver. Confirm the running browser. If unavailable, report the missing capability and which checks remain open. A generic WebKit run cannot establish Safari behavior.

Use the reported viewport first. Otherwise start with a narrow phone width and a desktop width, such as 390 and 1440 CSS pixels. Measure the actual content viewport after resizing. If the window cannot get that narrow, use responsive design mode when available or report the achieved width. Label emulation separately from physical device testing.

## Follow the task

1. Keep data, zoom, theme and starting state consistent. Wait for the relevant content and fonts to settle. Capture the initial view and the state where the issue appears, keeping personal data out of captures.
2. Perform the same task at both widths. Check whether the primary action stays reachable after scrolling, focusing a field or opening an overlay. Traverse the controls with the keyboard and check where focus returns.
3. For clipping or overflow, compare the viewport and document widths, then inspect the offending element's bounds and nearest clipping ancestor. Distinguish an intentional scrolling table from page-wide scrolling. Resize around the failing breakpoint to locate the transition.
4. For a blank or stale view, check the relevant request status and console errors before attributing it to CSS. Avoid collecting response bodies or credentials.

Report each confirmed issue with the route, actual viewport, steps, expected and observed behavior, user impact and a safe screenshot reference. If a fix is requested, repeat the same steps at the failing width and the other width. State any untested states or device limitations.

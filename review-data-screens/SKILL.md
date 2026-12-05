---
name: review-data-screens
description: Review a dashboard, report, or data-entry screen by tracing one question from the selected filters to an exact record and back. Use when users may misread an amount, lose their selection, or mistake missing data for zero.
---

# Review a data screen

Start with a question someone uses this screen to answer, such as “Which category cost the most last month?” Follow the task in the existing interface. Note what the person selected, what answer they saw, and how they could verify it. Use the product’s own components, typography, spacing, and colors.

- **Make the answer verifiable.** Keep the amount, unit, period, and active filters together. Use bars for category comparisons, a line for change over time, and labeled rows for exact values. Check that someone can inspect a value without hovering or distinguishing colors.
- **Check what zero means.** Compare a period with no records, a period with records that net to zero, and a request that failed. Determine record presence from the underlying records or counts, not from the total. Each case should tell the user something different; retry should use the same filters.
- **Keep the person’s place.** Change a filter, inspect a record, and go back. Check the filter, scroll position, and keyboard focus. For a shareable report, reopen its link and verify that it shows the same selection.
- **Exercise the controls.** Use the keyboard to reach the filter, drill-down, and return path. Check that focus stays visible and a dialog returns focus to its opener. For an edit or import, try a recoverable error: the message should identify what to fix, retain the input where possible, and prevent duplicate submission while pending.
- **Try content that strains the layout.** Pair a long name with a large or negative amount at narrow width and enlarged text. Keep the amount and its label associated. Check that fixed controls never cover the final row and that loading new data does not move an action under the pointer.

Report each verified issue as a task, an observed result, and the expected result. If asked to fix it, make the smallest change in the existing interface and repeat the same walkthrough. State which conditions were checked in a browser and which were checked only in source or tests.

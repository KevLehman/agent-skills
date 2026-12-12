---
name: adapt-layout
description: Adapt an existing interface across widths or input modes when its desktop layout obscures a task on a smaller screen or its compact layout wastes useful space.
---

# Adapt a layout

Name the task that must survive the change in space. For a transaction list, comparing merchants and amounts is a different task from inspecting every property of one transaction. Decide which facts must remain visible together and which can move into details.

Locate the first width where the content fails, using representative labels and values. Inspect that width and its neighbors instead of choosing a breakpoint from a device name. Try a smaller structural change first: allow a label to wrap, stack a toolbar, or give a value column enough room. Change the arrangement when the task itself needs it. Turning rows into cards may help inspection while making comparison harder.

Preserve meaning across arrangements. Keep units attached to values, labels associated with controls, and the current filter visible or discoverable. A detail moved behind disclosure still needs an obvious way in and a predictable way back. Check reading order and keyboard focus when the visual order changes; give hover-only controls an equivalent for touch.

For a review, name the failing width, task, and tradeoff. For an edit, compare the same content at compact, transition, and wide widths. Check one long value and complete the main action with the relevant input method. Report any width or interaction you could not inspect.

Design reference: Impeccable’s adaptation playbook by Paul Bakaus.

---
name: clarify-ui-copy
description: Rewrite interface labels, hints, errors, and confirmations when users cannot tell what an action does, what happened, or how to recover.
---

# Clarify UI copy

Read the words in context: the control just used, the visible state, and the next action the product actually supports. Establish what the system knows before drafting a message. An error code might establish that a file could not be read; it might say nothing about whether earlier rows were saved.

Match the wording to its job:

- On a button, name the immediate effect. “Review transactions” fits a step that opens a preview; “Import transactions” fits the step that saves them.
- For a field error, identify the specific correction beside the field. Use an example only when it matches the accepted format.
- For a result, put the outcome first. “12 transactions imported. 2 rows need attention.” is useful only if both counts are available. Offer a next step the user can take here.
- For a confirmation, name the affected item and the consequence. Use the same verb on the confirming control so the person can recognize their choice.

Keep established product terms, accessible names, translation placeholders, and plural forms consistent. If the next action or saved state is unknown, flag that gap instead of inventing a promise.

For a review, show the original and proposed text together and explain the ambiguity resolved. For an edit, read the new wording in its surrounding screen, including its narrowest layout and any singular or zero-count variant that applies.

Design reference: Impeccable’s clarification playbook by Paul Bakaus.

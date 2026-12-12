---
name: harden-screen
description: Review or fix an existing screen when slow responses, partial results, repeated actions, or unusual data could leave the user unsure what happened.
---

# Harden a screen

Start with the promise the screen makes. For an import, that promise might be “I can tell which rows were saved.” Trace the displayed result back to the data or response that supports it. A timeout can mean the outcome is unknown; a failed read is not proof that the account is empty.

Pick the few states most likely to break that promise. Follow one action from start to finish: what appears while it is pending, what survives an interruption, and what the user sees on return. Try representative boundary values where they change meaning: a zero balance versus a missing balance, a negative amount, or a merchant name longer than the available space.

For each defect, record the trigger, what the visitor sees, and the misleading conclusion they could draw. Prioritize a false success or unsafe retry over cosmetic overflow. Offer a retry only if the operation makes it safe; when the saved result is unknown, prefer an existing way to check it. Identify any missing service guarantee separately rather than concealing it with reassuring copy.

For a review, give the smallest reproducible case. For a fix, use existing test data or fixtures to check both that case and the normal path. State which outcomes were observed and which remain uncertain.

Design reference: Impeccable’s hardening playbook by Paul Bakaus.

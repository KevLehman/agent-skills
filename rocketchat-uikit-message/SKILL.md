---
name: rocketchat-uikit-message
description: Use when asked to send a rich report, summary, status update, incident write-up or any formatted "artifact" as a Rocket.Chat message, or to post UIKit blocks to a Rocket.Chat room or DM through the REST API, on any Rocket.Chat server.
---

# Rocket.Chat UIKit message

Turns content into a Rocket.Chat message built from UIKit blocks (cards, tables, charts, plans, collapsible sections) and sends it with `chat.sendMessage`. No app is needed: a user's own token can post blocks.

## Ask the user only for

1. **Credentials in the environment.** `RC_URL` (the server, e.g. `https://chat.example.com`), `RC_USER_ID` and `RC_TOKEN` (a personal access token from *My Account > Personal Access Tokens*). Check they are set without printing them: `node -e "process.exit(['RC_URL','RC_USER_ID','RC_TOKEN'].every(k=>process.env[k])?0:1)"`. If not, tell the user to export them and stop. Never ask for the token in chat, print it, or write it to a file.
2. **Where to send.** A room ID, or the ID of the user to DM. Your own user ID as the target sends to your own DM, which is also the preview room. With `--dm <userId>`, `send.mjs` finds the DM itself: it tries the two user IDs sorted and joined (the room ID older DMs have), and otherwise opens the DM with `im.create`, which returns its real ID (newer servers give new DMs a random ID).

Everything else (structure, wording, which blocks) is your call.

## Workflow

1. **Write the content first**, as plain facts: what happened, the evidence, the impact, what's next. Mark what is verified and what is not. The blocks only present it.
2. **Pick blocks for each part** from [blocks.md](blocks.md). Use the richest block that fits the shape of the data: a comparison is a `data_table`, numbers over categories a `data_visualization`, a few headline points a `layout` of `card`s, next steps a `plan`, long detail a collapsible `container`. Start from [examples/release-status.json](examples/release-status.json), which renders like this:

   ![The example message rendered in the Rocket.Chat web client](images/release-status.png)

3. **Check the limits** in blocks.md: the server rejects some violations (`Invalid blocks: <path> ...`) but accepts others and renders them wrong, so the preview is the real check.
4. **Write the blocks to a JSON file** (an array). Write `--text` too: it is the plain message text that notifications, search, mobile previews and older clients show. Make it a one-line title, without sensitive details.
5. **Dry run**, then **preview to the user's own DM**:
   ```sh
   node <skill-dir>/send.mjs --blocks report.json --text "Release 4.2.0: go / no-go" --dm "$RC_USER_ID" --dry-run
   node <skill-dir>/send.mjs --blocks report.json --text "Release 4.2.0: go / no-go" --dm "$RC_USER_ID"
   ```
   Ask the user to look at it. If they are happy, send to the target with `--rid <roomId>` or `--dm <userId>`. Sending to other people is the user's call: confirm the target before the final send.
6. If the server rejects a block, read the path in the error, fix that block, and resend. If a block renders as nothing, the server is older than the block: replace it using the fallbacks in blocks.md.

## Rules

- Content that is sensitive (security findings, customer data) goes only to a private room or DM, and the `--text` line stays generic.
- One message holds at most 50 blocks, nested ones included. Split a longer report into a summary message and a thread reply, or link out.
- Never put secrets, tokens or internal hostnames into blocks; anyone in the room can copy them.

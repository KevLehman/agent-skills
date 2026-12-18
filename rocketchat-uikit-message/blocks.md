# Blocks for a message

What renders in a message on a current Rocket.Chat web client, which block fits which content, the limits the server enforces, and the gotchas found by sending and looking. Source of truth: `packages/ui-kit` and `docs/features/uikit/` in the Rocket.Chat repo.

## Pick by content

| Content | Block | Why |
| --- | --- | --- |
| Title | `header` | Large, at most 150 chars. Repeat it in `--text`. |
| Labels: severity, area, state | `rich_text` with `tag` elements | Coloured chips in one line. |
| The one sentence to remember | `alert` (`level`: `info`, `warning`, `error`, `success`) | Framed and iconed; at most 200 chars. |
| Two or three headline points | `layout` of `card`s | Side by side, wraps on narrow screens. |
| A comparison, rows of facts | `data_table` | Filter box, sortable columns, paging. |
| A small fixed grid | `table` | No filter or paging; first row is the header. |
| Numbers per category, a trend | `data_visualization` (`bar`, `line`, `area`, `pie`) | Real chart with legend. |
| Next steps, checklist with state | `plan` (tasks: `pending`, `in_progress`, `complete`, `error`) | Icons and status labels per task. |
| Long detail most readers skip | `container` with `is_collapsible: true` | Collapsed header, expands in place. |
| Code, payloads, commands | `rich_text` > `rich_text_preformatted` | Code block. |
| Formatted paragraph | `markdown` or `section` with `mrkdwn` | Bold, italic, code, links. |
| Key-value pairs | `section` with `fields` | Two-column grid. |
| Links to act on | `actions` with `button`s that have `url` | Renders as link buttons; no app needed. |
| Footnote, provenance, date | `context` | Small grey text. |
| Visual break | `divider` | |

## Shapes that work

Copy from [examples/release-status.json](examples/release-status.json). Minimal shapes:

```json
{ "type": "rich_text", "elements": [{ "type": "rich_text_section", "elements": [
  { "type": "tag", "text": "Security", "color": "red" }, { "type": "text", "text": " " },
  { "type": "tag", "text": "Unfixed", "color": "gray" } ] }] }

{ "type": "layout", "label": "Impact", "is_label_visible": true, "rows": [{ "items": [
  { "width": "standard", "block": { "type": "card", "title": { "type": "plain_text", "text": "Title" },
    "body": { "type": "mrkdwn", "text": "Body" }, "subtext": { "type": "plain_text", "text": "Small print" } } } ] }] }

{ "type": "data_table", "caption": "Shown above the table", "page_size": 10, "rows": [
  [{ "type": "raw_text", "text": "Header A" }, { "type": "raw_text", "text": "Header B" }],
  [{ "type": "raw_text", "text": "a" }, { "type": "raw_number", "value": 3 }] ] }

{ "type": "data_visualization", "title": "Accepted calls", "chart": { "type": "bar",
  "series": [{ "name": "Accepted", "data": [{ "label": "A", "value": 1 }, { "label": "B", "value": 300 }] }],
  "axis_config": { "categories": ["A", "B"], "y_label": "Calls" } } }

{ "type": "container", "title": { "type": "plain_text", "text": "Details" }, "is_collapsible": true, "width": "full",
  "child_blocks": [{ "type": "rich_text", "elements": [{ "type": "rich_text_preformatted", "elements": [{ "type": "text", "text": "{\"a\":1}" }] }] }] }

{ "type": "plan", "title": "Next steps", "tasks": [
  { "task_id": "1", "title": "Fix it", "status": "pending",
    "details": { "type": "rich_text", "elements": [{ "type": "rich_text_section", "elements": [{ "type": "text", "text": "Why" }] }] } } ] }

{ "type": "actions", "elements": [{ "type": "button", "text": { "type": "plain_text", "text": "Open the PR" },
  "url": "https://github.com/org/repo/pull/1", "style": "primary" }] }
```

## Limits

Breaking one either gets the whole message rejected (`Invalid blocks: <path> ...`) or is accepted and renders wrong: a `data_table` with rows of different widths and a `markdown` block inside a `container` were both accepted on send. Check them yourself before sending.


- 50 blocks per message, nested blocks included.
- `header`, card `title`/`subtitle`, container title, layout label: 150 chars. Card `body`/`subtext`: 200. `alert`: 200. `section` text: 3000, each field 2000. Button text: 75.
- `layout`: 1 to 5 rows, 1 to 3 items each; at most one of `carousel`, `data_table`, `data_visualization` per row, and a chart must take more than half of its row. Layouts and containers nest at most 2 deep.
- `container`: 1 to 10 `child_blocks`, only `actions`, `context`, `divider`, `file`, `header`, `image`, `input`, `layout`, `rich_text`, `section`, `table`, `video`. A `markdown` or `alert` child is not drawn: use `rich_text` or `section`.
- `data_table`: 2 to 201 rows, 1 to 20 columns, every row the same width, header row only `raw_text`/`raw_number`, 20,000 chars total, `page_size` 1 to 100 (default 5, so set it).
- `data_visualization`: at most 2 per message; title 50 chars; 1 to 12 series or pie segments; 1 to 20 categories; labels and series names 20 chars; every series has exactly one point per category.
- `card`: at most 3 action buttons; image URLs 3000 chars.
- `plan`: at most 50 tasks; `task_id` unique.
- `tag` colours: `gray`, `brown`, `purple`, `indigo`, `blue`, `green`, `yellow`, `orange`, `red`.

## Gotchas found by rendering

![Link buttons, section fields, and a markdown block whose lists and quote lost their markers](images/gotchas.png)

- **Lists lose their markers.** In a `markdown` block, `- item` and `1. item` render as plain lines, and `rich_text_list` draws no bullets or numbers either. Put the marker in the text: a `text` element `"• "` or a bold `"1. "` before each item. In `markdown`, separate items with a blank line and start each with `**1.**`.
- **Quotes lose their bar** in `markdown` (`> text` is only indented). Use a `callout` or `alert` to set text apart.
- **A plain URL in `context` or `markdown` becomes a link**, including bare hostnames. Wrap it in backticks to keep it text.
- **Two-series bar charts read badly** when one series is near zero: the legend colours sit next to the wrong bars at a glance. Prefer one series that answers one question.
- **`alert`, `callout`, `plan` and narrow containers are capped at message width** (368px); `layout`, `data_table`, charts and `width: "full"` containers use the full width. Put wide content in the wide blocks.
- **Buttons with `url` need no `appId`, `blockId` or `actionId`**: they render as links. Buttons without `url` do nothing without an app.
- **`--text` is what most surfaces show**: push and desktop notifications, the room list preview, search, and clients that can't draw blocks.

## Older servers and other clients

`data_visualization`, `data_table`, `layout`, `card`, `carousel`, `container`, `plan`, `task_card`, `alert` and `tag` are recent. A server too old for a block rejects it (`Invalid blocks`) or renders nothing in its place; Livechat and mobile clients draw fewer blocks than the web client. That is why you preview to your own DM first. Fallbacks:

| Block | Fallback |
| --- | --- |
| `data_visualization` | `table` or `section` `fields` with the numbers |
| `data_table` | `table` (`rows` of `raw_text` cells) |
| `layout` of `card`s | `section` with `fields`, one field per card |
| `container` | `header` plus the child blocks |
| `plan` | `section` per task, the state in bold first |
| `alert` | `callout` with `variant` |
| `tag` | `context` with the labels in bold |

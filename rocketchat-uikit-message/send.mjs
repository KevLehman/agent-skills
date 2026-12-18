#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

const { values } = parseArgs({
	options: {
		blocks: { type: 'string' },
		text: { type: 'string' },
		rid: { type: 'string' },
		dm: { type: 'string' },
		'dry-run': { type: 'boolean', default: false },
	},
});

const { RC_URL, RC_USER_ID, RC_TOKEN } = process.env;
const fail = (message) => {
	console.error(message);
	process.exit(1);
};

if (!RC_URL || !RC_USER_ID || !RC_TOKEN) fail('Set RC_URL, RC_USER_ID and RC_TOKEN in the environment.');
if (!values.blocks || !values.text) fail('Usage: send.mjs --blocks <file.json> --text <notification text> (--rid <roomId> | --dm <userId>) [--dry-run]');
if (Boolean(values.rid) === Boolean(values.dm)) fail('Pass exactly one of --rid or --dm.');

const base = RC_URL.replace(/\/+$/, '');
const headers = { 'X-User-Id': RC_USER_ID, 'X-Auth-Token': RC_TOKEN, 'Content-Type': 'application/json' };
const api = async (method, path, body) => {
	const res = await fetch(`${base}/api/v1/${path}`, { method, headers, redirect: 'error', ...(body && { body: JSON.stringify(body) }) });
	const json = await res.json().catch(() => ({ success: false, error: `HTTP ${res.status}` }));
	return { status: res.status, ...json };
};

const resolveDm = async (otherId, dryRun) => {
	const rid = [RC_USER_ID, otherId].sort().join('');
	const info = await api('GET', `rooms.info?roomId=${encodeURIComponent(rid)}`);
	if (info.success) return rid;
	if (dryRun) return `(would open a DM with ${otherId}; ${rid} does not exist)`;
	const user = await api('GET', `users.info?userId=${encodeURIComponent(otherId)}`);
	if (!user.success) fail(`Could not find user ${otherId}: ${user.error}`);
	const created = await api('POST', 'im.create', { username: user.user.username });
	if (!created.success) fail(`Could not open the DM: ${created.error}`);
	return created.room._id;
};

const blocks = JSON.parse(await readFile(values.blocks, 'utf8'));
if (!Array.isArray(blocks)) fail('The blocks file must hold a JSON array of blocks.');

const rid = values.rid ?? (await resolveDm(values.dm, values['dry-run']));
const payload = { message: { rid, msg: values.text, blocks } };

if (values['dry-run']) {
	console.log(JSON.stringify({ url: `${base}/api/v1/chat.sendMessage`, rid, blocks: blocks.length }, null, 2));
	process.exit(0);
}

const sent = await api('POST', 'chat.sendMessage', payload);
if (!sent.success) fail(`Send failed (${sent.status}): ${sent.error ?? JSON.stringify(sent)}`);
console.log(JSON.stringify({ success: true, rid, messageId: sent.message._id }));

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

function executableAvailable(command) {
  if (!command || (path.dirname(command) !== "." && !path.isAbsolute(command))) return null;
  if (command.startsWith("." + path.sep)) return null;
  const dirs = path.isAbsolute(command) ? [""] : (process.env.PATH || "").split(path.delimiter);
  const extensions = process.platform === "win32" ? ["", ...(process.env.PATHEXT || ".EXE;.CMD").split(";")] : [""];
  return dirs.some(dir => extensions.some(ext => {
    const file = path.join(dir, command + ext);
    try {
      fs.accessSync(file, fs.constants.X_OK);
      return fs.statSync(file).isFile();
    } catch {
      return false;
    }
  }));
}

function readCodex(section) {
  const output = execFileSync("codex", [section, "list", "--json"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    timeout: 30000,
    maxBuffer: 8 * 1024 * 1024,
  });
  return JSON.parse(output);
}

function inventory(read = readCodex) {
  const errors = [];
  const report = { errors };
  // Use an allowlist because CLI output can contain credentials, including in errors.
  try {
    report.servers = read("mcp").map(({ name, enabled, transport }) => ({
      name, enabled, transport: transport.type,
      executableAvailable: enabled && transport.type === "stdio"
        ? executableAvailable(transport.command) : null,
    }));
  } catch {
    errors.push("MCP inventory unavailable");
  }
  try {
    report.plugins = read("plugin").installed.map(({ pluginId, version, enabled }) => ({
      pluginId, version, enabled,
    }));
  } catch {
    errors.push("Plugin inventory unavailable");
  }
  return report;
}

if (require.main === module) {
  const report = inventory();
  console.log(JSON.stringify(report, null, 2));
  if (report.errors.length) process.exitCode = 1;
}

module.exports = { inventory };

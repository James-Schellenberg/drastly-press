import { execSync, spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

function killPort(port) {
  try {
    const pids = execSync(`lsof -ti:${port}`, { encoding: "utf8" }).trim();
    if (!pids) return;
    for (const pid of pids.split(/\s+/)) {
      try {
        process.kill(Number(pid), "SIGKILL");
      } catch {
        /* gone */
      }
    }
  } catch {
    /* nothing on port */
  }
}

try {
  execSync('pkill -9 -f "next/dist/bin/next dev" 2>/dev/null || true', {
    stdio: "ignore",
  });
} catch {
  /* none */
}
killPort(3000);

console.log(`\n→ Drastly dev server (${root})`);
console.log("→ Wait for: Local: http://localhost:3000\n");

const child = spawn(process.execPath, [nextBin, "dev", "-p", "3000"], {
  stdio: "inherit",
  cwd: root,
  env: {
    ...process.env,
    NEXT_TELEMETRY_DISABLED: "1",
    DEV_LIGHTWEIGHT: "1",
    WATCHPACK_POLLING: "true",
    CHOKIDAR_USEPOLLING: "1",
  },
});

function waitForPortThenOpen(port) {
  const started = Date.now();
  const maxMs = 15 * 60 * 1000;
  const tick = () => {
    try {
      const out = execSync(`lsof -iTCP:${port} -sTCP:LISTEN`, {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      });
      if (out.trim()) {
        console.log(`\n✓ http://localhost:${port}\n`);
        if (process.platform === "darwin") {
          try {
            execSync(`open http://localhost:${port}`, { stdio: "ignore" });
          } catch {
            /* optional */
          }
        }
        return;
      }
    } catch {
      /* not up */
    }
    if (Date.now() - started < maxMs) {
      setTimeout(tick, 2000);
    } else {
      console.error(
        "\nServer did not open the port within 15 minutes. If the folder is in iCloud Documents, try moving the project to ~/Developer/v1.\n",
      );
    }
  };
  setTimeout(tick, 3000);
}

waitForPortThenOpen(3000);

child.on("exit", (code) => process.exit(code ?? 0));
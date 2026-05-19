import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

function runCommand(command, args, options = {}) {
  const commandEnv = { ...process.env, ...options.env };
  delete commandEnv.ELECTRON_RUN_AS_NODE;

  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: "inherit",
      shell: process.platform === "win32",
      env: commandEnv,
      ...options
    });

    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(`${command} exited with code ${code}`));
    });

    child.on("error", reject);
  });
}

const server = spawn(process.execPath, ["scripts/serve.mjs"], {
  stdio: "inherit",
  shell: false
});

try {
  await delay(1200);
  await runCommand("npx", ["cypress", "run"]);
} finally {
  server.kill();
}

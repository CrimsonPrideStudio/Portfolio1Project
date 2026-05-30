import { spawn } from "node:child_process";
import process from "node:process";

const children = [];

function run(label, command, args, cwd) {
  const child = spawn(command, args, {
    cwd,
    stdio: "inherit",
    shell: true
  });

  child.on("exit", (code) => {
    if (code && code !== 0) {
      console.error(`[${label}] exited with code ${code}`);
      process.exitCode = code;
      for (const c of children) {
        c.kill("SIGTERM");
      }
    }
  });

  children.push(child);
  return child;
}

run("backend", "npm", ["--prefix", "backend", "run", "dev"], process.cwd());
run("frontend", "npm", ["--prefix", "frontend", "run", "dev"], process.cwd());

function shutdown(signal) {
  for (const c of children) {
    c.kill(signal);
  }
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

"use strict";

const fs = require("fs");
const os = require("os");

function readPositiveNumber(file) {
  try {
    const raw = fs.readFileSync(file, "utf8").trim();
    if (!raw || raw === "max") return null;
    const val = Number(raw);
    return Number.isFinite(val) && val > 0 ? val : null;
  } catch {
    return null;
  }
}

function getContainerTotalMem() {
  const hostMem = os.totalmem();
  let limit = readPositiveNumber("/sys/fs/cgroup/memory.max")
    || readPositiveNumber("/sys/fs/cgroup/memory/memory.limit_in_bytes");
  if (limit && limit > hostMem) limit = null;
  if (!limit && process.env.VORTEX_MEMORY_LIMIT_MB) {
    const mb = Number(process.env.VORTEX_MEMORY_LIMIT_MB);
    if (Number.isFinite(mb) && mb > 0) limit = mb * 1024 * 1024;
  }
  return limit || hostMem;
}

module.exports = { getContainerTotalMem };

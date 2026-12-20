// Only One of Them — a one-line out-of-office auto-reply.
//
// The joke is a small act of honesty dressed as policy: the sender
// claims two kinds of access, one scarce and one unlimited, then
// admits to a strict rule about which of the two actually gets used.
// This program writes that single line to the entry file and proves,
// by reading it back, that what landed on disk is exactly the line.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Out of office until Monday. I have limited access to email, unlimited access to room service, and a strict policy of using only one of them.";

// The gate: UTF-8 text, 1 to 200 characters, not only white space,
// and a single line. Checked before anything touches disk, so a bad
// edit to LINE fails loudly here instead of silently at grading.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // No line breaks and no other control characters: one clean line.
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("entry must be a single line of printable text");
    }
  }
}

function main(): void {
  checkGate(LINE);
  // An empty MAKEFUN_OUTPUT_DIR is a misconfiguration, not a request
  // to write into the working directory: fall back to /output.
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir = envDir !== undefined && envDir !== "" ? envDir : "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  const bytes = Buffer.from(LINE, "utf8");
  writeFileSync(outPath, bytes, { mode: 0o644 });
  // writeFileSync's mode only applies to a newly created file, so set
  // 0644 explicitly: a pre-existing entry.txt with tighter permissions
  // must not leave the judged file unreadable.
  chmodSync(outPath, 0o644);
  // Byte-identical read-back, not just string equality: this also
  // catches a stray BOM, newline, or encoding surprise on disk.
  const back = readFileSync(outPath);
  if (!back.equals(bytes)) {
    throw new Error("read-back bytes do not match the entry line");
  }
}

main();

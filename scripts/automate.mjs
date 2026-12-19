import {execSync} from "node:child_process";
for(const cmd of ["node tests/run-tests.mjs","node scripts/check-secrets.mjs"]){console.log("$",cmd);execSync(cmd,{stdio:"inherit"})}
console.log("pipeline OK: tests + secret scan");

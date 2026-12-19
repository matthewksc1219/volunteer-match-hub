import {readdirSync,readFileSync,statSync} from "node:fs";import {join} from "node:path";
const root=new URL("..",import.meta.url).pathname;const skip=new Set([".git","node_modules"]);
const patterns=[/sk-[A-Za-z0-9]{20,}/,/ghp_[A-Za-z0-9]{20,}/,/github_pat_[A-Za-z0-9_]{20,}/,/AKIA[0-9A-Z]{16}/,/-----BEGIN (RSA |EC )?PRIVATE KEY-----/,/xox[baprs]-[A-Za-z0-9-]{10,}/];
let bad=0,files=0;
function walk(d){for(const n of readdirSync(d)){if(skip.has(n))continue;const p=join(d,n);const s=statSync(p);
 if(s.isDirectory())walk(p);else if(/\.(html|js|mjs|json|md|yml|yaml|svg|webmanifest)$/.test(n)){files++;const txt=readFileSync(p,"utf8");
  for(const re of patterns)if(re.test(txt)){console.error("SECRET-LIKE:",p,re);bad++}}}}
walk(root);console.log(`secret scan: ${files} files, ${bad} findings`);process.exit(bad?1:0);

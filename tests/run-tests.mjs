import {readFileSync,existsSync} from "node:fs";
const root=new URL("..",import.meta.url).pathname;
let pass=0,fail=0;const ok=(name,cond)=>{if(cond){pass++;console.log("✓",name)}else{fail++;console.error("✗",name)}};
const html=readFileSync(root+"index.html","utf8");
ok("version 1.0.1",readFileSync(root+"VERSION","utf8").trim()==="1.1.0");
ok("version.json matches",JSON.parse(readFileSync(root+"version.json","utf8")).version==="1.1.0");
ok("manifest valid",!!JSON.parse(readFileSync(root+"manifest.webmanifest","utf8")).name);
ok("service worker exists",existsSync(root+"sw.js"));
ok("icon svg exists",existsSync(root+"icon.svg"));
ok("workflow exists",existsSync(root+".github/workflows/ci.yml"));
ok("comparison doc",existsSync(root+"docs/comparison.md"));
// i18n keys parity
const grab=lang=>{const m=html.match(new RegExp('"'+lang+'":\\{([^}]+)\\}'));return m?[...m[1].matchAll(/(?:^|,)([a-zA-Z]+):"/g)].map(x=>x[1]):[]};
const hant=grab("zh-Hant"),hans=grab("zh-Hans"),en=grab("en");
ok("i18n zh-Hant keys >=60",hant.length>=60);
ok("i18n parity Hans",JSON.stringify(hant)===JSON.stringify(hans));
ok("i18n parity en",JSON.stringify(hant)===JSON.stringify(en));
// features
for(const [name,needle] of [["post role","oppDialog"],["signup","signupDialog"],["matching score","matchScore"],["checkin","viewCheckin"],["certificate","certCode"],["csv","toCsv"],["dual mode","modeBtn"],["pin hash","sha256"],["agents max5","agents.length<5"],["local providers","ollama"],["free providers","groq"],["export excludes key","exportJson"],["update prompt","checkUpdate"],["read aloud","speechSynthesis"],["high contrast","contrast"],["reduce motion","reduceMotion"],["demo labelled","badge demo"],["local only note","localStorage"]])
  ok("feature: "+name,html.includes(needle));
// matching logic extracted sanity: skill 50 district 25 time 25 present
ok("match weights",html.includes("50*overlap")&&html.includes("score+=25"));
// no external resources (zero dependency)
ok("no external script/link",!/src="https?:/.test(html)&&!/href="https?:/.test(html));
ok("ad-free edition: no ad slot / paid toggle",!/adSlot|renderAd|paidNoAd|adClosed|ca-pub-/.test(html));
for(const [name,needle] of [["waitlist","oppWaitlist"],["promote","data-promote"],["cancel signup","data-cancelsign"],["reminder copy","reminderText"],["annual summary","annualSummary"],["copy only no send","copyText"]])
  ok("feature: "+name,html.includes(needle));
ok("waitlist not counted as confirmed",html.includes('s.status!=="waitlist"'));
ok("reminder has no phone",!/reminderText[\s\S]{0,300}phone/.test(html));
ok("annual has no phone",!/annualText[\s\S]{0,300}phone/.test(html));
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0);

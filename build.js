'use strict';
// Inline Three.js (core + module, scope-wrapped) into one offline HTML file.
const fs=require('fs');
const B='/home/hatch/workspace/roblox-drone-game/skins/proof-v2/node_modules/three/build/';
let core=fs.readFileSync(B+'three.core.js','utf8');
let mod=fs.readFileSync(B+'three.module.js','utf8');
function splitExport(src,label){
  const m=src.match(/export\s*\{([\s\S]*?)\};?\s*$/);
  if(!m){console.error('export block not found in',label);process.exit(1);}
  return {body:src.slice(0,m.index),names:m[1].split(',').map(s=>s.trim()).filter(Boolean)};
}
const c=splitExport(core,'core');
const coreReturn=c.names.map(s=>{const p=s.split(/\s+as\s+/);return p.length===2?`${p[1]}:${p[0]}`:s;}).join(',');
const imp=mod.match(/^import\s*\{([\s\S]*?)\}\s*from\s*'\.\/three\.core\.js';/m);
if(!imp){console.error('core import not found');process.exit(1);}
const importNames=imp[1].split(',').map(s=>s.trim()).filter(Boolean).join(',');
mod=mod.replace(imp[0],'');
mod=mod.replace(/^export\s*\{[\s\S]*?\}\s*from\s*'\.\/three\.core\.js';/m,'');
const mm=splitExport(mod,'module');
const modReturn=mm.names.map(s=>{const p=s.split(/\s+as\s+/);return p.length===2?`${p[1]}:${p[0]}`:s;}).join(',');
let three=
`const THREE=(()=>{\nconst __core=(()=>{\n${c.body}\nreturn {${coreReturn}};\n})();\n`+
`const {${importNames}}=__core;\n${mm.body}\nreturn Object.assign({},__core,{${modReturn}});\n})();\n`;
// The sandboxed iframe blocks dialog(); Three's EventDispatcher doc comment
// contains an alert() example that trips the audit scan. Rewrite the comment.
three=three.replace('alert( event.message );','console.log( event.message );');
if(/\b(alert|confirm|prompt)\s*\(/.test(three)){console.error('dialog call remains in inlined three');process.exit(1);}
let src=fs.readFileSync('game-src.html','utf8');
src=src.replace(/<script type="importmap">[\s\S]*?<\/script>\n/,'');
// Private rendering refuses module scripts: the inlined bundle is a classic script.
src=src.replace('<script type="module">',"<script>\n(function(){'use strict';");
src=src.replace(/<\/script>\s*<\/body>/,'})();\n</script>\n</body>');
src=src.replace("import * as THREE from 'three';",()=>'/* Three.js r187 inlined (MIT) — offline capable */\n'+three);
if(src.includes("from 'three'")){console.error('import not replaced');process.exit(1);}
fs.writeFileSync('index.html',src);
console.log('built index.html',src.length,'bytes');

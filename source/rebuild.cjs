// Run from source/ with Node 22+ and npm ci --ignore-scripts. No postinstall required.
const fs = require('node:fs'), path = require('node:path'), {createHash} = require('node:crypto');
const {rollup}=require('rollup'),esbuild=require('esbuild');
process.chdir(__dirname);
const home=path.resolve('index.js'), dest=path.resolve('../dist/js');
const text=p=>fs.readFileSync(p,'utf8').replace(/\r\n?/g,'\n');
const relative=f=>path.relative(__dirname,f).replaceAll('\\','/');
const hash=txt=>createHash('sha256').update(txt).digest('hex').slice(0,12);
const header='/*! st-mate 1.1.37 · Ayan Atelier · private mobile build. See source/ and NOTICE.md */';
async function build(){
const bundle=await rollup({
 input:home, external:["/script.js"], preserveEntrySignatures:'allow-extension',
 onwarn(msg,warn){if(msg.code==='UNRESOLVED_IMPORT')throw new Error(msg.message);warn(msg)},
 plugins:[{
   name:'local-source-only',
   resolveId(spec,from){
    if(!from||!spec.startsWith('.'))return null;
    const id=path.resolve(path.dirname(from),spec.split('?')[0]);
    if(!id.startsWith(__dirname+path.sep)){
      if(spec==='../../../../tags.js')return {id:spec,external:true};
      throw Error('Unexpected path: '+spec);
    }
    return id;
   },
   load(id){ if(id.startsWith(__dirname+path.sep))return text(id); },
   async renderChunk(code,chunk){
     const out=await esbuild.transform(code,{loader:'js',minify:true,target:'es2020',charset:'utf8',legalComments:'inline',keepNames:true});
     return {code:header+'\n'+out.code,map:null};
   }
 }]
});
let first=new Set();
function decide(id,api){
 if(!first.size){
  const mark=f=>{if(first.has(f)||!f.startsWith(__dirname))return;first.add(f);for(const next of api.getModuleInfo(f).importedIds)mark(next)};
  mark(home);
 }
 if(first.has(id))return 'home';
 const rel=relative(id);
 if(rel.startsWith('lens/'))return 'lens';
}
const generated=await bundle.generate({
 format:'es',entryFileNames:'app-[hash].js',chunkFileNames:'[name]-[hash].js',
 manualChunks:decide,onlyExplicitManualChunks:true,hashCharacters:'hex'
});
await bundle.close();
fs.mkdirSync(dest,{recursive:true});
const outputs=generated.output;
const main=outputs.find(o=>o.isEntry);
if(!main||!main.exports.includes('onEnable')||!main.exports.includes('onDisable'))throw Error('Entry hooks missing');
const list=new Set();
for(const piece of outputs){
 if(piece.type!=='chunk')throw Error('Unexpected asset');
 if(!/^[\w-]+\.js$/.test(piece.fileName))throw Error(piece.fileName);
 fs.writeFileSync(path.join(dest,piece.fileName),piece.code);
 list.add(piece.fileName);
 console.log(piece.fileName,Buffer.byteLength(piece.code),piece.imports.length,'static deps',piece.dynamicImports.length,'lazy');
}
const extra='.stm-personal-times{margin:12px 0;display:grid;gap:5px}.stm-personal-stat{display:flex;flex-wrap:wrap;justify-content:space-between;gap:3px 10px;font-size:0.92em;line-height:1.55;padding:4px 0;border-bottom:1px solid #8883}.stm-personal-stat b{font-variant-numeric:tabular-nums}';
const css=await esbuild.transform(text('style.css')+'\n'+text('lens/style.css')+'\n'+extra,{loader:'css',minifyWhitespace:true,charset:'utf8',legalComments:'inline'});
if(css.warnings.length)console.warn(css.warnings.map(w=>w.text));
const style='dist/mobile-'+hash(css.code)+'.css';
fs.writeFileSync('../'+style,header+'\n'+css.code);
const meta={display_name:'SillyTavern 伴侣 · 个人优化版',loading_order:120,requires:[],optional:[],js:'dist/js/'+main.fileName,css:style,author:'砚台 (ayan-atelier) · 私人优化',version:'1.1.37-mobile.1',minimum_client_version:'1.12.0',homePage:'https://github.com/qizhanxingyue/st-mate-personal',auto_update:false,hooks:{enable:'onEnable',disable:'onDisable'}};
fs.writeFileSync('../manifest.json',JSON.stringify(meta,null,2)+'\n');
console.log('Initial',main.fileName,main.imports,'CSS',Buffer.byteLength(css.code));
if(process.env.BUILD_LIST)fs.writeFileSync(path.resolve(process.env.BUILD_LIST),JSON.stringify([...list].map(f=>'dist/js/'+f).concat(style)));
for(const f of fs.readdirSync(dest))if(!list.has(f))console.log('Stale, exclude:',f);
}
build().catch(e=>{console.error(e);process.exitCode=1});


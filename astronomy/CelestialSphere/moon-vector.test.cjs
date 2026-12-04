const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const context=vm.createContext({});
for(const file of ['lunar-vector.js','moon-vector.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+file,'utf8'),context);
const svg={style:{},setAttribute(name,value){this[name]=value;}};
context.svg=svg;
for(const phase of [-1,-.5,0,.5,1])for(const radius of [20,400,1500]){
 context.phase=phase;context.radius=radius;
 vm.runInContext(`drawVectorMoon(svg,{point:[800,450],radius,light:[Math.sqrt(1-phase*phase),0,phase],northX:0,northY:1,
 atmosphere:{day:0,tint:[239,240,236],daylightTint:[248,250,254],transmission:1},sky:[38,67,105],shadowX:.4,shadowY:.2,umbra:1.3,penumbra:2.3})`,context);
 assert.equal(svg.style.width,radius*2+'px');
 assert.equal(svg.viewBox,'-1 -1 2 2');
 assert.match(svg.innerHTML,/<path d="M/);
 assert.doesNotMatch(svg.innerHTML,/NaN|Infinity|<image|<canvas|data:image/);
 assert.match(svg.innerHTML,phase===0?/L0 -1/:new RegExp(`A${Math.abs(phase)} 1 0 0 ${phase>0?1:0} 0 -1`));
}
const page=fs.readFileSync(__dirname+'/index.html','utf8');
for(const match of page.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))new vm.Script(match[1]);
assert.match(page,/const useLunarPhoto=!telescopeView/);
assert.match(page,/if\(telescopeView\)\{[\s\S]*?drawVectorMoon\([\s\S]*?\}else\{\s*const n=/);
console.log('PASS: vector-only Moon at five phases and three sizes; page JavaScript parses.');

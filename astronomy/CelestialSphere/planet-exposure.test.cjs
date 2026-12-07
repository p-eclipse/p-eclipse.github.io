const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const page=fs.readFileSync(__dirname+'/index.html','utf8');
const context=vm.createContext({sin:Math.sin,cos:Math.cos,lat:37*Math.PI/180,
 planets:{Jupiter:['목성',69911,'#f5dfbf']},planetState:()=>({Jupiter:{az:1.2,alt:.6,mag:-2.4}})});
vm.runInContext(page.match(/function planetExposurePoints\([^]*?\n\}/)[0],context);
for(const sid of [0,2*Math.PI-.001,2*Math.PI+.001]){
 const [x,y,z,r,g,b,mag]=vm.runInContext(`planetExposurePoints(0,${sid})[0]`,context);
 const k=x*Math.cos(sid)+y*Math.sin(sid),east=-x*Math.sin(sid)+y*Math.cos(sid);
 const north=Math.cos(context.lat)*z-Math.sin(context.lat)*k;
 const up=Math.sin(context.lat)*z+Math.cos(context.lat)*k;
 assert.ok(Math.abs(Math.atan2(east,north)-1.2)<1e-12);
 assert.ok(Math.abs(Math.asin(up)-.6)<1e-12);
 assert.ok(Math.abs(Math.hypot(x,y,z)-1)<1e-12);
 assert.equal(mag,-2.4);assert.equal(r,245/255);assert.equal(g,223/255);assert.equal(b,191/255);
}
console.log('PASS: planetary exposure preserves horizon position, sidereal wrap, magnitude and color.');

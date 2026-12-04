const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const page=fs.readFileSync(__dirname+'/index.html','utf8');
const form={},query={value:''},status={textContent:''};let tracked=0;
const context=vm.createContext({el:()=>form,telescopeQuery:query,telescopeSearchStatus:status,
 searchableTargets:[{value:'sun',text:'태양'},{value:'moon',text:'달'},{value:'123',text:'Sirius'}],
 selectedTarget:'sun',telescopeView:null,setTracking(enabled){if(enabled)tracked++;},invalidate(){}});
vm.runInContext(page.match(/el\('telescope-search'\)\.onsubmit=event=>\{[\s\S]*?\n\};/)[0],context);
const submit=value=>{query.value=value;form.onsubmit({preventDefault(){}});};
submit('달');assert.equal(context.selectedTarget,'moon');assert.equal(tracked,1);
submit('sirius');assert.equal(context.selectedTarget,'123');assert.equal(query.value,'Sirius');assert.equal(tracked,2);
submit('missing');assert.equal(context.selectedTarget,'123');assert.equal(tracked,2);assert.equal(status.textContent,'검색 결과가 없습니다.');
assert.doesNotMatch(page,/<select id="target"|id="find"|천체 찾기|el\('telescope-search'\)\.hidden/);
assert.match(page,/<form id="telescope-search" role="search">/);
console.log('PASS: upper search works outside telescope, resolves case-insensitive names, and rejects missing targets.');

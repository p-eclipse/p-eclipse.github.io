import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const p=await b.newPage({viewport:{width:1440,height:900}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(12000)
 await p.goto(process.env.LAB_URL||new URL('../free.html',import.meta.url).href)
 await p.locator('#plate canvas').waitFor()
 await p.click('#run')
 await p.click('#restart');await p.click('#one')
 await p.waitForTimeout(300)
 assert.match(await p.innerText('#status'),/조속 연결/)
 if(process.argv[2])await p.screenshot({path:process.argv[2]})
 const box=await p.locator('#plate canvas').boundingBox()
 const x=box.x+box.width/2,y=box.y+box.height/2
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x,y-160,{steps:5});await p.mouse.up()
 await p.waitForTimeout(300)
 assert.match(await p.innerText('#status'),/경로 없음/)
 await p.click('#undo');await p.click('#save');await p.click('#clear');await p.click('#add')
 await p.selectOption('#kind','motor');await p.click('#add');await p.click('#pairs button')
 await p.click('#one');await p.waitForTimeout(300)
 assert.match(await p.innerText('#read'),/-0.01667/)
 await p.click('#load');await p.click('#iso')
 assert.equal(await p.locator('#list button').count(),5)
 assert.deepEqual(errors,[])
 console.log('browser assembly OK')
}finally{await b.close()}

import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage({viewport:{width:1440,height:900}})
 p.setDefaultTimeout(10000)
 const errors=[]
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 await p.goto(process.env.LAB_URL||'http://127.0.0.1:8736/')
 await p.waitForSelector('#host canvas')
 await p.waitForTimeout(500)
 if(process.argv[2])await p.screenshot({path:process.argv[2]})
 console.log(await p.locator('#live').innerText())
 await p.click('#a');await p.selectOption('#preset',{index:2});await p.click('#apply');await p.click('#b')
 console.log(await p.locator('#compare').innerText())
 assert.match(await p.locator('#compare').innerText(),/150 \/ 106/)
 await p.click('aside:first-child summary');await p.click('#save');await p.reload()
 await p.click('aside:first-child summary');await p.click('#load')
 assert.equal(await p.getByLabel(/밸런스 관성/).inputValue(),'2')
 await p.click('#dial');await p.click('#explode')
 await p.getByLabel('조립 상태').selectOption('fork');await p.click('#apply')
 await p.waitForTimeout(400)
 assert.deepEqual(errors,[])
}finally{await browser.close()}

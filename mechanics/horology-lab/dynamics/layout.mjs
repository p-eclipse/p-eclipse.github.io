export const moduleSize=.32 // mm
export const tolerance=.04
export const shafts=['배럴','2번차','3번차','4번차','제어축']
export const modules={spring:'태엽',lever:'기계식 탈진기',cell:'전지',crystal:'수정진동자 · IC',motor:'스테핑 모터',glide:'발전 글라이드 휠',brake:'전자기 브레이크'}
export const packs={
 mechanical:['spring','lever'],
 quartz:['cell','crystal','motor'],
 drive:['spring','crystal','glide','brake']
}
export function assembly(c){
 const parts=c.modules??packs.mechanical
 if(!Array.isArray(parts)||parts.some(p=>typeof p!=='string'||!Object.hasOwn(modules,p))||new Set(parts).size!==parts.length)throw Error('모듈 목록 오류')
 const has=p=>parts.includes(p)
 const type=has('motor')||has('cell')?'quartz':has('glide')||has('brake')||has('crystal')?'drive':'mechanical'
 const need=packs[type],extra=parts.filter(p=>!need.includes(p)),missing=need.filter(p=>!has(p))
 const loose=type==='drive'&&has('spring')&&has('glide')&&!extra.length&&missing.length>0
 const issue=extra.length?'호환 불가 · '+extra.map(p=>modules[p]).join(', '):missing.length?'미장착 · '+missing.map(p=>modules[p]).join(', '):''
 const teeth=[c.barrel,80,c.third,c.fourth,type==='mechanical'?c.escape:24]
 const pin=[0,12,10,10,8],r=teeth.map((z,i)=>z*(i===4?.36:moduleSize/2))
 const distances=pin.map((z,i)=>i?r[i-1]+moduleSize*z/2:0)
 const auto=[[0,0],[0,0]]
 function point(i,from,angle){
  const a=angle*Math.PI/180
  return [from[0]+distances[i]*Math.cos(a),from[1]+distances[i]*Math.sin(a)]
 }
 auto[0]=point(1,auto[1],136)
 for(let i=2;i<=4;i++)auto[i]=point(i,auto[i-1],[0,0,45,-40,-116][i])
 const xy=c.xy??auto
 if(!Array.isArray(xy)||xy.length!==5||xy.some(v=>!Array.isArray(v)||v.length!==2||v.some(x=>!Number.isFinite(x)||Math.abs(x)>50)))throw Error('축 좌표 오류')
 const start=type==='quartz'?1:0
 const links=[],errors=[]
 for(let i=start;i<5;i++){
  const [x,y]=xy[i]
  if(Math.hypot(x,y)+r[i]+moduleSize>46)errors.push(shafts[i]+' 외곽 이탈')
  for(let j=start;j<i;j++){
   const d=Math.hypot(x-xy[j][0],y-xy[j][1])
   if(j===i-1){
    const delta=d-distances[i],bad=Math.abs(delta)>tolerance
    links.push({i,d,target:distances[i],delta,bad})
    if(bad)errors.push(shafts[j]+' ↔ '+shafts[i]+(delta>0?' 이격 ':' 간섭 ')+Math.abs(delta).toFixed(2)+' mm')
   }else if(d<Math.max(r[i],r[j])+moduleSize+.32)errors.push(shafts[j]+' ↔ '+shafts[i]+' 축 간섭')
  }
 }
 if(type!=='mechanical'&&c.fault!=='none')errors.push('전자식 시험은 조립 상태를 정상으로 설정하세요')
 const blocked=errors[0]||(!loose&&issue)||''
 return {type,parts,loose,issue,blocked,errors,r,pin,teeth,distances,auto,xy,links,start}
}

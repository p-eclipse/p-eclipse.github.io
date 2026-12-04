// SVG geometry is rendered at the displayed size, including during zoom previews.
function drawVectorMoon(svg,{point,radius,light,northX,northY,atmosphere,sky,shadowX,shadowY,umbra,penumbra}){
 const day=atmosphere.day;
 const rgb=values=>'rgb('+values.map(v=>Math.round(v)).join(',')+')';
 const tint=atmosphere.tint.map((v,i)=>(1-day)*v*atmosphere.transmission+day*atmosphere.daylightTint[i]);
 const dark=atmosphere.tint.map((v,i)=>(1-day)*v*.025*atmosphere.transmission+day*sky[i]*.93);
 const phase=Math.max(-1,Math.min(1,light[2]));
 // The terminator is an ellipse: its signed width follows the Sun's direction.
 const terminator=Math.abs(phase)<1e-6?'L0 -1':`A${Math.abs(phase)} 1 0 0 ${phase>0?1:0} 0 -1`;
 const litPath=`M0 -1 A1 1 0 0 1 0 1 ${terminator}Z`;
 const angle=Math.atan2(-light[1],light[0])*180/Math.PI;
 const northAngle=Math.atan2(northX,northY)*180/Math.PI;
 const shadowRadius=Math.max(0,penumbra),core=shadowRadius?Math.max(0,Math.min(.98,umbra/shadowRadius)):0;
 svg.setAttribute('viewBox','-1 -1 2 2');
 svg.style.width=svg.style.height=radius*2+'px';
 svg.style.left=point[0]-radius+'px';svg.style.top=point[1]-radius+'px';
 svg.innerHTML=`<defs>
  <clipPath id="moon-vector-disc"><circle r="1"/></clipPath>
  <clipPath id="moon-vector-lit"><path d="${litPath}" transform="rotate(${angle})"/></clipPath>
  <radialGradient id="moon-vector-shading" cx="${50+light[0]*35}%" cy="${50-light[1]*35}%" r="100%">
   <stop stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".55"/>
  </radialGradient>
  <radialGradient id="moon-vector-shadow" gradientUnits="userSpaceOnUse" cx="${shadowX}" cy="${-shadowY}" r="${shadowRadius||1}">
   <stop stop-color="#461008" stop-opacity=".96"/><stop offset="${core*.85}" stop-color="#642315" stop-opacity=".93"/>
   <stop offset="${core}" stop-color="#41221a" stop-opacity=".80"/><stop offset="1" stop-color="#17100e" stop-opacity="0"/>
  </radialGradient>
  <g id="moon-vector-surface"><circle r="1" fill="${rgb(tint)}"/>
   <g transform="rotate(${northAngle})" fill="#24252a" fill-opacity=".10" fill-rule="evenodd">${lunarVectorContours.map(d=>`<path d="${d}"/>`).join('')}</g>
  </g>
 </defs>
 <g clip-path="url(#moon-vector-disc)" style="isolation:isolate">
  <circle r="1" fill="${rgb(dark)}"/>
  <g clip-path="url(#moon-vector-lit)"><use href="#moon-vector-surface"/>
   <circle r="1" fill="url(#moon-vector-shading)" opacity="${1-day*.7}"/>
  </g>
  ${shadowRadius>0?`<circle r="1" fill="url(#moon-vector-shadow)" opacity="${1-day*.8}" style="mix-blend-mode:multiply"/>`:''}
 </g>`;
}

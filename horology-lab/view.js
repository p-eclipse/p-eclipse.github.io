(()=>{var tA=Object.create;var Kv=Object.defineProperty;var eA=Object.getOwnPropertyDescriptor;var nA=Object.getOwnPropertyNames;var iA=Object.getPrototypeOf,sA=Object.prototype.hasOwnProperty;var ha=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var aA=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of nA(t))!sA.call(e,s)&&s!==n&&Kv(e,s,{get:()=>t[s],enumerable:!(i=eA(t,s))||i.enumerable});return e};var Jv=(e,t,n)=>(n=e!=null?tA(iA(e)):{},aA(t||!e||!e.__esModule?Kv(n,"default",{value:e,enumerable:!0}):n,e));var cy=ha(Yt=>{"use strict";var Xp=Symbol.for("react.transitional.element"),rA=Symbol.for("react.portal"),oA=Symbol.for("react.fragment"),lA=Symbol.for("react.strict_mode"),cA=Symbol.for("react.profiler"),uA=Symbol.for("react.consumer"),hA=Symbol.for("react.context"),fA=Symbol.for("react.forward_ref"),dA=Symbol.for("react.suspense"),pA=Symbol.for("react.memo"),ey=Symbol.for("react.lazy"),mA=Symbol.for("react.activity"),gA=Symbol.for("react.view_transition"),jv=Symbol.iterator;function _A(e){return e===null||typeof e!="object"?null:(e=jv&&e[jv]||e["@@iterator"],typeof e=="function"?e:null)}var ny={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},iy=Object.assign,sy={};function Qr(e,t,n){this.props=e,this.context=t,this.refs=sy,this.updater=n||ny}Qr.prototype.isReactComponent={};Qr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Qr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ay(){}ay.prototype=Qr.prototype;function Wp(e,t,n){this.props=e,this.context=t,this.refs=sy,this.updater=n||ny}var qp=Wp.prototype=new ay;qp.constructor=Wp;iy(qp,Qr.prototype);qp.isPureReactComponent=!0;var Qv=Array.isArray;function kp(){}var Le={H:null,A:null,T:null,S:null},ry=Object.prototype.hasOwnProperty;function Yp(e,t,n){var i=n.ref;return{$$typeof:Xp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function vA(e,t){return Yp(e.type,t,e.props)}function Zp(e){return typeof e=="object"&&e!==null&&e.$$typeof===Xp}function yA(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var $v=/\/+/g;function Vp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?yA(""+e.key):t.toString(36)}function xA(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(kp,kp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function jr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Xp:case rA:r=!0;break;case ey:return r=e._init,jr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Vp(e,0):i,Qv(s)?(n="",r!=null&&(n=r.replace($v,"$&/")+"/"),jr(s,t,n,"",function(c){return c})):s!=null&&(Zp(s)&&(s=vA(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace($v,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(Qv(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Vp(i,l),r+=jr(i,t,n,a,s);else if(l=_A(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Vp(i,l++),r+=jr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return jr(xA(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Hu(e,t,n){if(e==null)return e;var i=[],s=0;return jr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function SA(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ty=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function oy(e){var t=Le.T,n={};n.types=t!==null?t.types:null,Le.T=n;try{var i=e(),s=Le.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(kp,ty)}catch(a){ty(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Le.T=t}}function ly(e){var t=Le.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else oy(ly.bind(null,e))}var MA={map:Hu,forEach:function(e,t,n){Hu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Hu(e,function(){t++}),t},toArray:function(e){return Hu(e,function(t){return t})||[]},only:function(e){if(!Zp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Yt.Activity=mA;Yt.Children=MA;Yt.Component=Qr;Yt.Fragment=oA;Yt.Profiler=cA;Yt.PureComponent=Wp;Yt.StrictMode=lA;Yt.Suspense=dA;Yt.ViewTransition=gA;Yt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Le;Yt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Le.H.useMemoCache(e)}};Yt.addTransitionType=ly;Yt.cache=function(e){return function(){return e.apply(null,arguments)}};Yt.cacheSignal=function(){return null};Yt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=iy({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!ry.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return Yp(e.type,s,i)};Yt.createContext=function(e){return e={$$typeof:hA,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:uA,_context:e},e};Yt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)ry.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Yp(e,a,s)};Yt.createRef=function(){return{current:null}};Yt.forwardRef=function(e){return{$$typeof:fA,render:e}};Yt.isValidElement=Zp;Yt.lazy=function(e){return{$$typeof:ey,_payload:{_status:-1,_result:e},_init:SA}};Yt.memo=function(e,t){return{$$typeof:pA,type:e,compare:t===void 0?null:t}};Yt.startTransition=oy;Yt.unstable_useCacheRefresh=function(){return Le.H.useCacheRefresh()};Yt.use=function(e){return Le.H.use(e)};Yt.useActionState=function(e,t,n){return Le.H.useActionState(e,t,n)};Yt.useCallback=function(e,t){return Le.H.useCallback(e,t)};Yt.useContext=function(e){return Le.H.useContext(e)};Yt.useDebugValue=function(){};Yt.useDeferredValue=function(e,t){return Le.H.useDeferredValue(e,t)};Yt.useEffect=function(e,t){return Le.H.useEffect(e,t)};Yt.useEffectEvent=function(e){return Le.H.useEffectEvent(e)};Yt.useId=function(){return Le.H.useId()};Yt.useImperativeHandle=function(e,t,n){return Le.H.useImperativeHandle(e,t,n)};Yt.useInsertionEffect=function(e,t){return Le.H.useInsertionEffect(e,t)};Yt.useLayoutEffect=function(e,t){return Le.H.useLayoutEffect(e,t)};Yt.useMemo=function(e,t){return Le.H.useMemo(e,t)};Yt.useOptimistic=function(e,t){return Le.H.useOptimistic(e,t)};Yt.useReducer=function(e,t,n){return Le.H.useReducer(e,t,n)};Yt.useRef=function(e){return Le.H.useRef(e)};Yt.useState=function(e){return Le.H.useState(e)};Yt.useSyncExternalStore=function(e,t,n){return Le.H.useSyncExternalStore(e,t,n)};Yt.useTransition=function(){return Le.H.useTransition()};Yt.version="19.3.1"});var Gu=ha((UO,uy)=>{"use strict";uy.exports=cy()});var xy=ha(He=>{"use strict";function Qp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Vu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function is(e){return e.length===0?null:e[0]}function Xu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>Vu(o,n))l<s&&0>Vu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>Vu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function Vu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}He.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(hy=performance,He.unstable_now=function(){return hy.now()}):(Kp=Date,fy=Kp.now(),He.unstable_now=function(){return Kp.now()-fy});var hy,Kp,fy,Os=[],fa=[],bA=1,Ti=null,Nn=3,$p=!1,Ll=!1,Ul=!1,tm=!1,my=typeof setTimeout=="function"?setTimeout:null,gy=typeof clearTimeout=="function"?clearTimeout:null,dy=typeof setImmediate<"u"?setImmediate:null;function ku(e){for(var t=is(fa);t!==null;){if(t.callback===null)Xu(fa);else if(t.startTime<=e)Xu(fa),t.sortIndex=t.expirationTime,Qp(Os,t);else break;t=is(fa)}}function em(e){if(Ul=!1,ku(e),!Ll)if(is(Os)!==null)Ll=!0,to||(to=!0,$r());else{var t=is(fa);t!==null&&nm(em,t.startTime-e)}}var to=!1,Ol=-1,_y=5,vy=-1;function yy(){return tm?!0:!(He.unstable_now()-vy<_y)}function Jp(){if(tm=!1,to){var e=He.unstable_now();vy=e;var t=!0;try{t:{Ll=!1,Ul&&(Ul=!1,gy(Ol),Ol=-1),$p=!0;var n=Nn;try{e:{for(ku(e),Ti=is(Os);Ti!==null&&!(Ti.expirationTime>e&&yy());){var i=Ti.callback;if(typeof i=="function"){Ti.callback=null,Nn=Ti.priorityLevel;var s=i(Ti.expirationTime<=e);if(e=He.unstable_now(),typeof s=="function"){Ti.callback=s,ku(e),t=!0;break e}Ti===is(Os)&&Xu(Os),ku(e)}else Xu(Os);Ti=is(Os)}if(Ti!==null)t=!0;else{var a=is(fa);a!==null&&nm(em,a.startTime-e),t=!1}}break t}finally{Ti=null,Nn=n,$p=!1}t=void 0}}finally{t?$r():to=!1}}}var $r;typeof dy=="function"?$r=function(){dy(Jp)}:typeof MessageChannel<"u"?(jp=new MessageChannel,py=jp.port2,jp.port1.onmessage=Jp,$r=function(){py.postMessage(null)}):$r=function(){my(Jp,0)};var jp,py;function nm(e,t){Ol=my(function(){e(He.unstable_now())},t)}He.unstable_IdlePriority=5;He.unstable_ImmediatePriority=1;He.unstable_LowPriority=4;He.unstable_NormalPriority=3;He.unstable_Profiling=null;He.unstable_UserBlockingPriority=2;He.unstable_cancelCallback=function(e){e.callback=null};He.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_y=0<e?Math.floor(1e3/e):5};He.unstable_getCurrentPriorityLevel=function(){return Nn};He.unstable_next=function(e){switch(Nn){case 1:case 2:case 3:var t=3;break;default:t=Nn}var n=Nn;Nn=t;try{return e()}finally{Nn=n}};He.unstable_requestPaint=function(){tm=!0};He.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Nn;Nn=e;try{return t()}finally{Nn=n}};He.unstable_scheduleCallback=function(e,t,n){var i=He.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:bA++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Qp(fa,e),is(Os)===null&&e===is(fa)&&(Ul?(gy(Ol),Ol=-1):Ul=!0,nm(em,n-i))):(e.sortIndex=s,Qp(Os,e),Ll||$p||(Ll=!0,to||(to=!0,$r()))),e};He.unstable_shouldYield=yy;He.unstable_wrapCallback=function(e){var t=Nn;return function(){var n=Nn;Nn=t;try{return e.apply(this,arguments)}finally{Nn=n}}}});var My=ha((IO,Sy)=>{"use strict";Sy.exports=xy()});var Ey=ha(Ln=>{"use strict";var TA=Gu();function Ty(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function da(){}var Bn={d:{f:da,r:function(){throw Error(Ty(522))},D:da,C:da,L:da,m:da,X:da,S:da,M:da},p:0,findDOMNode:null},EA=Symbol.for("react.portal"),AA=Symbol.for("react.recoverable"),by=Symbol.for("react.optimistic_key");function wA(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:EA,key:i==null?null:i===by?by:""+i,children:e,containerInfo:t,implementation:n}}var Il=TA.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Wu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Bn;Ln.browser=function(e){return{$$typeof:AA,_reason:e}};Ln.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Ty(299));return wA(e,t,null,n)};Ln.flushSync=function(e){var t=Il.T,n=Bn.p;try{if(Il.T=null,Bn.p=2,e)return e()}finally{Il.T=t,Bn.p=n,Bn.d.f()}};Ln.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Bn.d.C(e,t))};Ln.prefetchDNS=function(e){typeof e=="string"&&Bn.d.D(e)};Ln.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Wu(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Bn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Bn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ln.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Wu(t.as,t.crossOrigin);Bn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Bn.d.M(e)};Ln.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Wu(n,t.crossOrigin);Bn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ln.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Wu(t.as,t.crossOrigin);Bn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Bn.d.m(e)};Ln.requestFormReset=function(e){Bn.d.r(e)};Ln.unstable_batchedUpdates=function(e,t){return e(t)};Ln.useFormState=function(e,t,n){return Il.H.useFormState(e,t,n)};Ln.useFormStatus=function(){return Il.H.useHostTransitionStatus()};Ln.version="19.3.1"});var Cy=ha((zO,wy)=>{"use strict";function Ay(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ay)}catch(e){console.error(e)}}Ay(),wy.exports=Ey()});var pb=ha(wf=>{"use strict";var on=My(),dS=Gu(),CA=Cy();function $(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function pS(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Mc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function mS(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function gS(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ry(e){if(Mc(e)!==e)throw Error($(188))}function RA(e){var t=e.alternate;if(!t){if(t=Mc(e),t===null)throw Error($(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Ry(s),e;if(a===i)return Ry(s),t;a=a.sibling}throw Error($(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error($(189))}}if(n.alternate!==i)throw Error($(190))}if(n.tag!==3)throw Error($(188));return n.stateNode.current===n?e:t}function _S(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=_S(e),t!==null)return t;e=e.sibling}return null}function jn(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&jn(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function Nr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Dy(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function vS(e){var t=[null,null],n=Nr(e);return n===null||yS(t,e,n.child,{foundSelf:!1}),t}function yS(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&yS(e,t,n.child,i))return!0;n=n.sibling}return!1}function rn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error($(559))}}var oo=null,Om=null;function DA(e,t,n){return e===n?!0:e===t?(oo=e,!0):!1}function NA(e,t,n){return e===n?(Om=e,!1):e===t?(Om!==null&&(oo=e),!0):!1}function Ny(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Im(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var De=Object.assign,LA=Symbol.for("react.element"),qu=Symbol.for("react.transitional.element"),Vl=Symbol.for("react.portal"),lo=Symbol.for("react.fragment"),xS=Symbol.for("react.strict_mode"),Pm=Symbol.for("react.profiler"),SS=Symbol.for("react.consumer"),cs=Symbol.for("react.context"),W0=Symbol.for("react.forward_ref"),zm=Symbol.for("react.suspense"),Bm=Symbol.for("react.suspense_list"),q0=Symbol.for("react.memo"),_a=Symbol.for("react.lazy"),Fm=Symbol.for("react.activity"),UA=Symbol.for("react.legacy_hidden"),OA=Symbol.for("react.memo_cache_sentinel"),Hm=Symbol.for("react.view_transition"),IA=Symbol.for("react.recoverable"),Ly=Symbol.iterator;function Pl(e){return e===null||typeof e!="object"?null:(e=Ly&&e[Ly]||e["@@iterator"],typeof e=="function"?e:null)}var PA=Symbol.for("react.client.reference");function Gm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===PA?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case lo:return"Fragment";case Pm:return"Profiler";case xS:return"StrictMode";case zm:return"Suspense";case Bm:return"SuspenseList";case Fm:return"Activity";case Hm:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Vl:return"Portal";case cs:return e.displayName||"Context";case SS:return(e._context.displayName||"Context")+".Consumer";case W0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case q0:return t=e.displayName||null,t!==null?t:Gm(e.type)||"Memo";case _a:t=e._payload,e=e._init;try{return Gm(e(t))}catch{}}return null}var kl=Array.isArray,kt=dS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_e=CA.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,vr={pending:!1,data:null,method:null,action:null},Vm=[],co=-1;function gs(e){return{current:e}}function bn(e){0>co||(e.current=Vm[co],Vm[co]=null,co--)}function Ie(e,t){co++,Vm[co]=e.current,e.current=t}var ds=gs(null),rc=gs(null),Aa=gs(null),Lh=gs(null);function Uh(e,t){switch(Ie(Aa,t),Ie(rc,e),Ie(ds,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?qx(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=qx(t),e=k1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}bn(ds),Ie(ds,e)}function Do(){bn(ds),bn(rc),bn(Aa)}function km(e){var t=e.memoizedState;t!==null&&(Ho._currentValue=t.memoizedState,Ie(Lh,e)),t=ds.current;var n=k1(t,e.type);t!==n&&(Ie(rc,e),Ie(ds,n))}function Oh(e){rc.current===e&&(bn(ds),bn(rc)),Lh.current===e&&(bn(Lh),Ho._currentValue=vr)}var im,Uy;function ma(e){if(im===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);im=t&&t[1]||"",Uy=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+im+e+Uy}var sm=!1;function am(e,t){if(!e||sm)return"";sm=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var f=function(){throw Error()};if(Object.defineProperty(f.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(f,[])}catch(m){var h=m}Reflect.construct(e,[],f)}else{try{f.call()}catch(m){h=m}f=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),f=!0,new e}finally{f&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(m){h=m}(f=e())&&typeof f.catch=="function"&&f.catch(function(){})}}catch(m){if(m&&h&&typeof m.stack=="string")return[m.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var u=`
`+l[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=s);break}}}finally{sm=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ma(n):""}function zA(e,t){switch(e.tag){case 26:case 27:case 5:return ma(e.type);case 16:return ma("Lazy");case 13:return e.child!==t&&t!==null?ma("Suspense Fallback"):ma("Suspense");case 19:return ma("SuspenseList");case 0:case 15:return am(e.type,!1);case 11:return am(e.type.render,!1);case 1:return am(e.type,!0);case 31:return ma("Activity");case 30:return ma("ViewTransition");default:return""}}function Oy(e){try{var t="",n=null;do t+=zA(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Xm=Object.prototype.hasOwnProperty,Y0=on.unstable_scheduleCallback,rm=on.unstable_cancelCallback,BA=on.unstable_shouldYield,FA=on.unstable_requestPaint,li=on.unstable_now,HA=on.unstable_getCurrentPriorityLevel,MS=on.unstable_ImmediatePriority,bS=on.unstable_UserBlockingPriority,Ih=on.unstable_NormalPriority,GA=on.unstable_LowPriority,TS=on.unstable_IdlePriority,VA=on.log,kA=on.unstable_setDisableYieldValue,bc=null,ci=null;function xa(e){if(typeof VA=="function"&&kA(e),ci&&typeof ci.setStrictMode=="function")try{ci.setStrictMode(bc,e)}catch{}}var ui=Math.clz32?Math.clz32:qA,XA=Math.log,WA=Math.LN2;function qA(e){return e>>>=0,e===0?32:31-(XA(e)/WA|0)|0}var Yu=256,Zu=262144,Ku=4194304;function dr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function lf(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=dr(i):(r&=o,r!==0?s=dr(r):n||(n=o&~e,n!==0&&(s=dr(n))))):(o=i&~a,o!==0?s=dr(o):r!==0?s=dr(r):n||(n=i&~e,n!==0&&(s=dr(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function Tc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ES(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-ui(n),s=1<<i;t|=e[i],n&=~s}return t}function YA(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function AS(){var e=Ku;return Ku<<=1,(Ku&62914560)===0&&(Ku=4194304),e}function om(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ec(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ZA(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var u=31-ui(n),f=1<<u;o[u]=0,l[u]=-1;var h=c[u];if(h!==null)for(c[u]=null,u=0;u<h.length;u++){var p=h[u];p!==null&&(p.lane&=-536870913)}n&=~f}i!==0&&wS(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function wS(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ui(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function CS(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ui(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function RS(e,t){var n=t&-t;return n=(n&42)!==0?1:Z0(n),(n&(e.suspendedLanes|t))!==0?0:n}function Z0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function K0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function DS(){var e=_e.p;return e!==0?e:(e=window.event,e===void 0?32:hb(e.type))}function Iy(e,t){var n=_e.p;try{return _e.p=e,t()}finally{_e.p=n}}var Ys=Math.random().toString(36).slice(2),Sn="__reactFiber$"+Ys,Qn="__reactProps$"+Ys,ko="__reactContainer$"+Ys,Py="__reactEvents$"+Ys,KA="__reactListeners$"+Ys,JA="__reactHandles$"+Ys,zy="__reactResources$"+Ys,Ac="__reactMarker$"+Ys,Ph="__reactLoad$"+Ys;function cf(e){delete e[Sn],delete e[Qn],delete e[KA],delete e[JA]}function gr(e){var t;if(t=e[Sn])return t;for(var n=e.parentNode;n;){if(t=n[ko]||n[Sn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=tS(e);e!==null;){if(n=e[Sn])return n;e=tS(e)}return t}e=n,n=e.parentNode}return null}function Xo(e){if(e=e[Sn]||e[ko]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Xl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error($(33))}function xo(e){var t=e[zy];return t||(t=e[zy]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function gn(e){e[Ac]=!0}function NS(e){e[Ph]=void 0}var LS=new Set,US={};function Lr(e,t){No(e,t),No(e+"Capture",t)}function No(e,t){for(US[e]=t,e=0;e<t.length;e++)LS.add(t[e])}var jA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),By={},Fy={};function QA(e){return Xm.call(Fy,e)?!0:Xm.call(By,e)?!1:jA.test(e)?Fy[e]=!0:(By[e]=!0,!1)}var pe=!1;function Hy(){var e=pe;return pe=!1,e}function dh(e,t,n){if(QA(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Ju(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Is(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function si(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function OS(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function $A(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wm(e){if(!e._valueTracker){var t=OS(e)?"checked":"value";e._valueTracker=$A(e,t,""+e[t])}}function IS(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=OS(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var tw=/[\n"\\]/g;function Ri(e){return e.replace(tw,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function qm(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+si(t)):e.value!==""+si(t)&&(e.value=""+si(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?lm(e,si(e.value)):lm(e,si(t)):n!=null?lm(e,si(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+si(o):e.removeAttribute("name")}function PS(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Wm(e);return}n=n!=null?""+si(n):"",t=t!=null?""+si(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Wm(e)}function lm(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function So(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+si(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function zS(e,t,n){if(t!=null&&(t=""+si(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+si(n):""}function BS(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error($(92));if(kl(i)){if(1<i.length)throw Error($(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=si(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Wm(e)}function Lo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ew=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gy(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||ew.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function FS(e,t,n){if(t!=null&&typeof t!="object")throw Error($(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",pe=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(Gy(e,s,i),pe=!0)}else for(var a in t)t.hasOwnProperty(a)&&Gy(e,a,t[a])}function J0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),iw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ph(e){return iw.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function us(){}var Ym=null;function j0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var uo=null,Mo=null;function Vy(e){var t=Xo(e);if(t&&(e=t.stateNode)){var n=e[Qn]||null;t:switch(e=t.stateNode,t.type){case"input":if(qm(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ri(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[Qn]||null;if(!s)throw Error($(90));qm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&IS(i)}break t;case"textarea":zS(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&So(e,!!n.multiple,t,!1)}}}var cm=!1;function HS(e,t,n){if(cm)return e(t,n);cm=!0;try{var i=e(t);return i}finally{if(cm=!1,(uo!==null||Mo!==null)&&(bf(),uo&&(t=uo,e=Mo,Mo=uo=null,Vy(t),e)))for(t=0;t<e.length;t++)Vy(e[t])}}function oc(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Qn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error($(231,t,typeof n));return n}var Gs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zm=!1;if(Gs)try{eo={},Object.defineProperty(eo,"passive",{get:function(){Zm=!0}}),window.addEventListener("test",eo,eo),window.removeEventListener("test",eo,eo)}catch{Zm=!1}var eo,Sa=null,Q0=null,mh=null;function GS(){if(mh)return mh;var e,t=Q0,n=t.length,i,s="value"in Sa?Sa.value:Sa.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return mh=s.slice(e,1<i?1-i:void 0)}function gh(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ju(){return!0}function ky(){return!1}function Vn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?ju:ky,this.isPropagationStopped=ky,this}return De(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ju)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ju)},persist:function(){},isPersistent:ju}),t}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},uf=Vn(Ga),wc=De({},Ga,{view:0,detail:0}),sw=Vn(wc),um,hm,zl,hf=De({},wc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==zl&&(zl&&e.type==="mousemove"?(um=e.screenX-zl.screenX,hm=e.screenY-zl.screenY):hm=um=0,zl=e),um)},movementY:function(e){return"movementY"in e?e.movementY:hm}}),Xy=Vn(hf),aw=De({},hf,{dataTransfer:0}),rw=Vn(aw),ow=De({},wc,{relatedTarget:0}),fm=Vn(ow),lw=De({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),cw=Vn(lw),uw=De({},Ga,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hw=Vn(uw),fw=De({},Ga,{data:0}),Wy=Vn(fw),dw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gw(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=mw[e])?!!t[e]:!1}function $0(){return gw}var _w=De({},wc,{key:function(e){if(e.key){var t=dw[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=gh(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?pw[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$0,charCode:function(e){return e.type==="keypress"?gh(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?gh(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),vw=Vn(_w),yw=De({},hf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qy=Vn(yw),xw=De({},Ga,{submitter:0}),Sw=Vn(xw),Mw=De({},wc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$0}),bw=Vn(Mw),Tw=De({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ew=Vn(Tw),Aw=De({},hf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ww=Vn(Aw),Cw=De({},Ga,{newState:0,oldState:0,source:0}),Rw=Vn(Cw),Dw=[9,13,27,32],tg=Gs&&"CompositionEvent"in window,Yl=null;Gs&&"documentMode"in document&&(Yl=document.documentMode);var Nw=Gs&&"TextEvent"in window&&!Yl,VS=Gs&&(!tg||Yl&&8<Yl&&11>=Yl),Yy=" ",Zy=!1;function kS(e,t){switch(e){case"keyup":return Dw.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function XS(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ho=!1;function Lw(e,t){switch(e){case"compositionend":return XS(t);case"keypress":return t.which!==32?null:(Zy=!0,Yy);case"textInput":return e=t.data,e===Yy&&Zy?null:e;default:return null}}function Uw(e,t){if(ho)return e==="compositionend"||!tg&&kS(e,t)?(e=GS(),mh=Q0=Sa=null,ho=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return VS&&t.locale!=="ko"?null:t.data;default:return null}}var Ow={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ky(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ow[e.type]:t==="textarea"}function WS(e,t,n,i){uo?Mo?Mo.push(i):Mo=[i]:uo=i,t=af(t,"onChange"),0<t.length&&(n=new uf("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Zl=null,lc=null;function Iw(e){H1(e,0)}function ff(e){var t=Xl(e);if(IS(t))return e}function Jy(e,t){if(e==="change")return t}var qS=!1;Gs&&(Gs?($u="oninput"in document,$u||(dm=document.createElement("div"),dm.setAttribute("oninput","return;"),$u=typeof dm.oninput=="function"),Qu=$u):Qu=!1,qS=Qu&&(!document.documentMode||9<document.documentMode));var Qu,$u,dm;function jy(){Zl&&(Zl.detachEvent("onpropertychange",YS),lc=Zl=null)}function YS(e){if(e.propertyName==="value"&&ff(lc)){var t=[];WS(t,lc,e,j0(e)),HS(Iw,t)}}function Pw(e,t,n){e==="focusin"?(jy(),Zl=t,lc=n,Zl.attachEvent("onpropertychange",YS)):e==="focusout"&&jy()}function zw(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ff(lc)}function Bw(e,t){if(e==="click")return ff(t)}function Fw(e,t){if(e==="input"||e==="change")return ff(t)}function Hw(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var fi=typeof Object.is=="function"?Object.is:Hw;function cc(e,t){if(fi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Xm.call(t,s)||!fi(e[s],t[s]))return!1}return!0}function Km(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Qy(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $y(e,t){var n=Qy(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Qy(n)}}function ZS(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ZS(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function KS(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Km(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Km(e.document)}return t}function eg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Gw=Gs&&"documentMode"in document&&11>=document.documentMode,fo=null,Jm=null,Kl=null,jm=!1;function tx(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;jm||fo==null||fo!==Km(i)||(i=fo,"selectionStart"in i&&eg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Kl&&cc(Kl,i)||(Kl=i,i=af(Jm,"onSelect"),0<i.length&&(t=new uf("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=fo)))}function hr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var po={animationend:hr("Animation","AnimationEnd"),animationiteration:hr("Animation","AnimationIteration"),animationstart:hr("Animation","AnimationStart"),transitionrun:hr("Transition","TransitionRun"),transitionstart:hr("Transition","TransitionStart"),transitioncancel:hr("Transition","TransitionCancel"),transitionend:hr("Transition","TransitionEnd")},pm={},JS={};Gs&&(JS=document.createElement("div").style,"AnimationEvent"in window||(delete po.animationend.animation,delete po.animationiteration.animation,delete po.animationstart.animation),"TransitionEvent"in window||delete po.transitionend.transition);function Ur(e){if(pm[e])return pm[e];if(!po[e])return e;var t=po[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in JS)return pm[e]=t[n];return e}var jS=Ur("animationend"),QS=Ur("animationiteration"),$S=Ur("animationstart"),Vw=Ur("transitionrun"),kw=Ur("transitionstart"),Xw=Ur("transitioncancel"),tM=Ur("transitionend"),eM=new Map,Qm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qm.push("scrollEnd");function qi(e,t){eM.set(e,t),Lr(t,[e])}var Ww=0;function Vs(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Wi.identifierPrefix;var n=Ww++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function ex(e){if(e==null||typeof e=="string")return e;var t=null,n=Ro;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function Zs(e,t){return e=ex(e),t=ex(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var zh=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ai=[],mo=0,ng=0;function df(){for(var e=mo,t=ng=mo=0;t<e;){var n=Ai[t];Ai[t++]=null;var i=Ai[t];Ai[t++]=null;var s=Ai[t];Ai[t++]=null;var a=Ai[t];if(Ai[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&nM(n,s,a)}}function pf(e,t,n,i){Ai[mo++]=e,Ai[mo++]=t,Ai[mo++]=n,Ai[mo++]=i,ng|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function ig(e,t,n,i){return pf(e,t,n,i),Bh(e)}function Or(e,t){return pf(e,null,null,t),Bh(e)}function nM(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-ui(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function Bh(e){if(50<ac)throw ac=0,Ah=null,Error($(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var go={};function qw(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(e,t,n,i){return new qw(e,t,n,i)}function sg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Fs(e,t){var n=e.alternate;return n===null?(n=Kn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function iM(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function _h(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")sg(i)&&(r=1);else if(typeof i=="string")r=vR(e,n,ds.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Fm:return e=Kn(31,n,t,s),e.elementType=Fm,e.lanes=a,e;case lo:return yr(n.children,s,a,t);case xS:r=8,s|=24;break;case Pm:return e=Kn(12,n,t,s|2),e.elementType=Pm,e.lanes=a,e;case zm:return e=Kn(13,n,t,s),e.elementType=zm,e.lanes=a,e;case Bm:return e=Kn(19,n,t,s),e.elementType=Bm,e.lanes=a,e;case UA:case Hm:return e=s|32,e=Kn(30,n,t,e),e.elementType=Hm,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case cs:r=10;break t;case SS:r=9;break t;case W0:r=11;break t;case q0:r=14;break t;case _a:r=16,i=null;break t}r=29,n=Error($(130,e===null?"null":typeof e,"")),i=null}return t=Kn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function yr(e,t,n,i){return e=Kn(7,e,i,t),e.lanes=n,e}function mm(e,t,n){return e=Kn(6,e,null,t),e.lanes=n,e}function sM(e){var t=Kn(18,null,null,0);return t.stateNode=e,t}function gm(e,t,n){return t=Kn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var nx=new WeakMap;function Di(e,t){if(typeof e=="object"&&e!==null){var n=nx.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Oy(t)},nx.set(e,t),t)}return{value:e,source:t,stack:Oy(t)}}var _o=[],vo=0,Fh=null,uc=0,wi=[],Ci=0,Pa=null,hs=1,fs="";function zs(e,t){_o[vo++]=uc,_o[vo++]=Fh,Fh=e,uc=t}function aM(e,t,n){wi[Ci++]=hs,wi[Ci++]=fs,wi[Ci++]=Pa,Pa=e;var i=hs;e=fs;var s=32-ui(i)-1;i&=~(1<<s),n+=1;var a=32-ui(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,hs=1<<32-ui(t)+s|n<<s|i,fs=a+e}else hs=1<<a|n<<s|i,fs=e}function mf(e){e.return!==null&&(zs(e,1),aM(e,1,0))}function ag(e){for(;e===Fh;)Fh=_o[--vo],_o[vo]=null,uc=_o[--vo],_o[vo]=null;for(;e===Pa;)Pa=wi[--Ci],wi[Ci]=null,fs=wi[--Ci],wi[Ci]=null,hs=wi[--Ci],wi[Ci]=null}function rM(e,t){wi[Ci++]=hs,wi[Ci++]=fs,wi[Ci++]=Pa,hs=t.id,fs=t.overflow,Pa=e}var _n=null,Oe=null,ee=!1,wa=null,Ni=!1,$m=Error($(519));function za(e){var t=Error($(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw hc(Di(t,e)),$m}function ix(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[Sn]=e,t[Qn]=i,n){case"dialog":ae("cancel",t),ae("close",t);break;case"iframe":case"object":case"embed":ae("load",t);break;case"video":case"audio":for(n=0;n<mc.length;n++)ae(mc[n],t);break;case"source":ae("error",t);break;case"img":case"image":case"link":ae("error",t),ae("load",t);break;case"details":ae("toggle",t);break;case"input":ae("invalid",t),PS(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ae("invalid",t);break;case"textarea":ae("invalid",t),BS(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||V1(t.textContent,n)?(i.popover!=null&&(ae("beforetoggle",t),ae("toggle",t)),i.onScroll!=null&&ae("scroll",t),i.onScrollEnd!=null&&ae("scrollend",t),i.onClick!=null&&(t.onclick=us),t=!0):t=!1,t||za(e,!0)}function Hh(e){for(_n=e.return;_n;)switch(_n.tag){case 5:case 31:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:_n=_n.return}}function no(e){if(e!==_n)return!1;if(!ee)return Hh(e),ee=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||z0(e.type,e.memoizedProps)),n=!n),n&&Oe&&za(e),Hh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(317));Oe=$x(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(317));Oe=$x(e)}else t===27?(t=Oe,Va(e.type)?(e=G0,G0=null,Oe=e):Oe=t):Oe=_n?Li(e.stateNode.nextSibling):null;return!0}function br(){Oe=_n=null,ee=!1}function _m(){var e=wa;return e!==null&&(Yn===null?Yn=e:Yn.push.apply(Yn,e),wa=null),e}function hc(e){wa===null?wa=[e]:wa.push(e)}var t0=gs(null),Ir=null,Bs=null;function Ma(e,t,n){Ie(t0,t._currentValue),t._currentValue=n}function Hs(e){e._currentValue=t0.current,bn(t0)}function vh(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function e0(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),vh(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error($(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),vh(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),vh(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Tr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error($(387));if(r=r.memoizedProps,r!==null){var o=s.type;fi(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===Lh.current){if(r=s.alternate,r===null)throw Error($(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Ho):e=[Ho])}s=s.return}return e!==null&&e0(t,e,n,i),t.flags|=262144,e!==null}function Gh(e){for(e=e.firstContext;e!==null;){if(!fi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Er(e){Ir=e,Bs=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Mn(e){return oM(Ir,e)}function th(e,t){return Ir===null&&Er(e),oM(e,t)}function oM(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Bs===null){if(e===null)throw Error($(308));Bs=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Bs=Bs.next=t;return n}var Yw=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Zw=on.unstable_scheduleCallback,Kw=on.unstable_NormalPriority,tn={$$typeof:cs,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rg(){return{controller:new Yw,data:new Map,refCount:0}}function Cc(e){e.refCount--,e.refCount===0&&Zw(Kw,function(){e.controller.abort()})}function sx(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Wl=null;function Jw(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Jl=null,n0=0,Ar=0,bo=null;function jw(e,t){if(Jl===null){var n=Jl=[];n0=0,Ar=Og(),bo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return n0++,t.then(ax,ax),t}function ax(){if(--n0===0&&(Wl=null,Jl!==null)){bo!==null&&(bo.status="fulfilled");var e=Jl;Jl=null,Ar=0,bo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Qw(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var rx=kt.S;kt.S=function(e,t){if(E1=li(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&jw(e,t),Wl!==null)for(var n=zo;n!==null;)sx(n,Wl),n=n.next;if(n=e.types,n!==null){for(var i=zo;i!==null;)sx(i,n),i=i.next;if(Ar!==0){i=Wl,i===null&&(i=Wl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}rx!==null&&rx(e,t)};var xr=gs(null);function og(){var e=xr.current;return e!==null?e:Re.pooledCache}function yh(e,t){t===null?Ie(xr,xr.current):Ie(xr,t.pool)}function lM(){var e=og();return e===null?null:{parent:tn._currentValue,pool:e}}var Wo=Error($(460)),lg=Error($(474)),gf=Error($(542)),Vh={then:function(){}};function ox(e){return e=e.status,e==="fulfilled"||e==="rejected"}function cM(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(us,us),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,cx(e),e===void 0&&!("reason"in t)?Error($(600)):e;default:if(typeof t.status=="string")t.then(us,us);else{if(e=Re,e!==null&&100<e.shellSuspendCounter)throw Error($(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,cx(e),e}throw Sr=t,Wo}}function pr(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Sr=n,Wo):n}}var Sr=null;function lx(){if(Sr===null)throw Error($(459));var e=Sr;return Sr=null,e}function cx(e){if(e===Wo||e===gf)throw Error($(483))}var To=null,fc=0;function eh(e){var t=fc;return fc+=1,To===null&&(To=[]),cM(To,e,t)}function pa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function nh(e,t){throw t.$$typeof===LA?Error($(525)):(e=Object.prototype.toString.call(t),Error($(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function uM(e){function t(d,v){if(e){var y=d.deletions;y===null?(d.deletions=[v],d.flags|=16):y.push(v)}}function n(d,v){if(!e)return null;for(;v!==null;)t(d,v),v=v.sibling;return null}function i(d){for(var v=new Map;d!==null;)d.key===null?v.set(d.index,d):v.set(d.key,d),d=d.sibling;return v}function s(d,v){return d=Fs(d,v),d.index=0,d.sibling=null,d}function a(d,v,y){return d.index=y,e?(y=d.alternate,y!==null?(y=y.index,y<v?(d.flags|=2,v):y):(d.flags|=134217730,v)):(d.flags|=1048576,v)}function r(d){return e&&d.alternate===null&&(d.flags|=134217730),d}function o(d,v,y,x){return v===null||v.tag!==6?(v=mm(y,d.mode,x),v.return=d,v):(v=s(v,y),v.return=d,v)}function l(d,v,y,x){var A=y.type;return A===lo?(d=u(d,v,y.props.children,x,y.key),pa(d,y),d):v!==null&&(v.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===_a&&pr(A)===v.type)?(v=s(v,y.props),pa(v,y),v.return=d,v):(v=_h(y.type,y.key,y.props,null,d.mode,x),pa(v,y),v.return=d,v)}function c(d,v,y,x){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=gm(y,d.mode,x),v.return=d,v):(v=s(v,y.children||[]),v.return=d,v)}function u(d,v,y,x,A){return v===null||v.tag!==7?(v=yr(y,d.mode,x,A),v.return=d,v):(v=s(v,y),v.return=d,v)}function f(d,v,y){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=mm(""+v,d.mode,y),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case qu:return y=_h(v.type,v.key,v.props,null,d.mode,y),pa(y,v),y.return=d,y;case Vl:return v=gm(v,d.mode,y),v.return=d,v;case _a:return v=pr(v),f(d,v,y)}if(kl(v)||Pl(v))return v=yr(v,d.mode,y,null),v.return=d,v;if(typeof v.then=="function")return f(d,eh(v),y);if(v.$$typeof===cs)return f(d,th(d,v),y);nh(d,v)}return null}function h(d,v,y,x){var A=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return A!==null?null:o(d,v,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case qu:return y.key===A?l(d,v,y,x):null;case Vl:return y.key===A?c(d,v,y,x):null;case _a:return y=pr(y),h(d,v,y,x)}if(kl(y)||Pl(y))return A!==null?null:u(d,v,y,x,null);if(typeof y.then=="function")return h(d,v,eh(y),x);if(y.$$typeof===cs)return h(d,v,th(d,y),x);nh(d,y)}return null}function p(d,v,y,x,A){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return d=d.get(y)||null,o(v,d,""+x,A);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case qu:return d=d.get(x.key===null?y:x.key)||null,l(v,d,x,A);case Vl:return d=d.get(x.key===null?y:x.key)||null,c(v,d,x,A);case _a:return x=pr(x),p(d,v,y,x,A)}if(kl(x)||Pl(x))return d=d.get(y)||null,u(v,d,x,A,null);if(typeof x.then=="function")return p(d,v,y,eh(x),A);if(x.$$typeof===cs)return p(d,v,y,th(v,x),A);nh(v,x)}return null}function m(d,v,y,x){for(var A=null,E=null,g=v,S=v=0,L=null;g!==null&&S<y.length;S++){g.index>S?(L=g,g=null):L=g.sibling;var w=h(d,g,y[S],x);if(w===null){g===null&&(g=L);break}e&&g&&w.alternate===null&&t(d,g),v=a(w,v,S),E===null?A=w:E.sibling=w,E=w,g=L}if(S===y.length)return n(d,g),ee&&zs(d,S),A;if(g===null){for(;S<y.length;S++)g=f(d,y[S],x),g!==null&&(v=a(g,v,S),E===null?A=g:E.sibling=g,E=g);return ee&&zs(d,S),A}for(g=i(g);S<y.length;S++)L=p(g,d,S,y[S],x),L!==null&&(e&&(w=L.alternate,w!==null&&g.delete(w.key===null?S:w.key)),v=a(L,v,S),E===null?A=L:E.sibling=L,E=L);return e&&g.forEach(function(C){return t(d,C)}),ee&&zs(d,S),A}function M(d,v,y,x){if(y==null)throw Error($(151));for(var A=null,E=null,g=v,S=v=0,L=null,w=y.next();g!==null&&!w.done;S++,w=y.next()){g.index>S?(L=g,g=null):L=g.sibling;var C=h(d,g,w.value,x);if(C===null){g===null&&(g=L);break}e&&g&&C.alternate===null&&t(d,g),v=a(C,v,S),E===null?A=C:E.sibling=C,E=C,g=L}if(w.done)return n(d,g),ee&&zs(d,S),A;if(g===null){for(;!w.done;S++,w=y.next())w=f(d,w.value,x),w!==null&&(v=a(w,v,S),E===null?A=w:E.sibling=w,E=w);return ee&&zs(d,S),A}for(g=i(g);!w.done;S++,w=y.next())w=p(g,d,S,w.value,x),w!==null&&(e&&(L=w.alternate,L!==null&&g.delete(L.key===null?S:L.key)),v=a(w,v,S),E===null?A=w:E.sibling=w,E=w);return e&&g.forEach(function(D){return t(d,D)}),ee&&zs(d,S),A}function _(d,v,y,x){if(typeof y=="object"&&y!==null&&y.type===lo&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case qu:t:{for(var A=y.key;v!==null;){if(v.key===A){if(A=y.type,A===lo){if(v.tag===7){n(d,v.sibling),x=s(v,y.props.children),pa(x,y),x.return=d,d=x;break t}}else if(v.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===_a&&pr(A)===v.type){n(d,v.sibling),x=s(v,y.props),pa(x,y),x.return=d,d=x;break t}n(d,v);break}else t(d,v);v=v.sibling}y.type===lo?(x=yr(y.props.children,d.mode,x,y.key),pa(x,y),x.return=d,d=x):(x=_h(y.type,y.key,y.props,null,d.mode,x),pa(x,y),x.return=d,d=x)}return r(d);case Vl:t:{for(A=y.key;v!==null;){if(v.key===A)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){n(d,v.sibling),x=s(v,y.children||[]),x.return=d,d=x;break t}else{n(d,v);break}else t(d,v);v=v.sibling}x=gm(y,d.mode,x),x.return=d,d=x}return r(d);case _a:return y=pr(y),_(d,v,y,x)}if(kl(y))return m(d,v,y,x);if(Pl(y)){if(A=Pl(y),typeof A!="function")throw Error($(150));return y=A.call(y),M(d,v,y,x)}if(typeof y.then=="function")return _(d,v,eh(y),x);if(y.$$typeof===cs)return _(d,v,th(d,y),x);nh(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,v!==null&&v.tag===6?(n(d,v.sibling),x=s(v,y),x.return=d,d=x):(n(d,v),x=mm(y,d.mode,x),x.return=d,d=x),r(d)):n(d,v)}return function(d,v,y,x){try{fc=0;var A=_(d,v,y,x);return To=null,A}catch(g){if(g===Wo||g===gf)throw g;var E=Kn(29,g,null,d.mode);return E.lanes=x,E.return=d,E}}}var wr=uM(!0),hM=uM(!1),va=!1;function cg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function i0(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ca(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ra(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ge&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Bh(e),nM(e,null,n),t}return pf(e,i,t,n),Bh(e)}function jl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,CS(e,n)}}function vm(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var s0=!1;function Ql(){if(s0){var e=bo;if(e!==null)throw e}}function $l(e,t,n,i){s0=!1;var s=e.updateQueue;va=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var u=e.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==r&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(a!==null){var f=s.baseState;r=0,u=c=l=null,o=a;do{var h=o.lane&-536870913,p=h!==o.lane;if(p?(ue&h)===h:(i&h)===h){h!==0&&h===Ar&&(s0=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var m=e,M=o;h=t;var _=n;switch(M.tag){case 1:if(m=M.payload,typeof m=="function"){f=m.call(_,f,h);break t}f=m;break t;case 3:m.flags=m.flags&-65537|128;case 0:if(m=M.payload,h=typeof m=="function"?m.call(_,f,h):m,h==null)break t;f=De({},f,h);break t;case 2:va=!0}}h=o.callback,h!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[h]:p.push(h))}else p={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,r|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);u===null&&(l=f),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=u,a===null&&(s.shared.lanes=0),Ha|=r,e.lanes=r,e.memoizedState=f}}function fM(e,t){if(typeof e!="function")throw Error($(191,e));e.call(t)}function dM(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)fM(n[e],t)}var Ba=gs(null),kh=gs(0);function ux(e,t){e=qs,Ie(kh,e),Ie(Ba,t),qs=e|t.baseLanes}function a0(){Ie(kh,qs),Ie(Ba,Ba.current)}function ug(){qs=kh.current,bn(Ba),bn(kh)}var An=gs(null),Un=null;function Da(e){var t=e.alternate;Ie(Tn,Tn.current&1),Ie(An,e),Un===null&&(t===null||Ba.current!==null||t.memoizedState!==null)&&(Un=e)}function r0(e){Ie(Tn,Tn.current),Ie(An,e),Un===null&&(Un=e)}function pM(e){e.tag===22?(Ie(Tn,Tn.current),Ie(An,e),Un===null&&(Un=e)):Na()}function Na(){Ie(Tn,Tn.current),Ie(An,An.current)}function ai(e){bn(An),Un===e&&(Un=null),bn(Tn)}var Tn=gs(0);function dc(e,t){Ie(An,An.current),Ie(Tn,t)}function hg(e){bn(Tn),bn(An),Un===e&&(Un=null)}function Xh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||H0(n)||Bg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ks=0,Kt=null,Ae=null,$e=null,Wh=!1,Eo=!1,Cr=!1,qh=0,pc=0,Ao=null,$w=0;function Ze(){throw Error($(321))}function fg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!fi(e[n],t[n]))return!1;return!0}function dg(e,t,n,i,s,a){return ks=a,Kt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,kt.H=e===null||e.memoizedState===null?WM:qM,Cr=!1,a=n(i,s),Cr=!1,Eo&&(a=gM(t,n,i,s)),mM(e),a}function mM(e){kt.H=Yh;var t=Ae!==null&&Ae.next!==null;if(ks=0,$e=Ae=Kt=null,Wh=!1,pc=0,Ao=null,t)throw Error($(300));e===null||en||(e=e.dependencies,e!==null&&Gh(e)&&(en=!0))}function gM(e,t,n,i){Kt=e;var s=0;do{if(Eo&&(Ao=null),pc=0,Eo=!1,25<=s)throw Error($(301));if(s+=1,$e=Ae=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}kt.H=oC,a=t(n,i)}while(Eo);return a}function tC(){var e=kt.H,t=e.useState()[0];return t=typeof t.then=="function"?Rc(t):t,e=e.useState()[0],(Ae!==null?Ae.memoizedState:null)!==e&&(Kt.flags|=1024),t}function pg(){var e=qh!==0;return qh=0,e}function mg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function gg(e){if(Wh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Wh=!1}ks=0,$e=Ae=Kt=null,Eo=!1,pc=qh=0,Ao=null}function Gn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $e===null?Kt.memoizedState=$e=e:$e=$e.next=e,$e}function Je(){if(Ae===null){var e=Kt.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=$e===null?Kt.memoizedState:$e.next;if(t!==null)$e=t,Ae=e;else{if(e===null)throw Kt.alternate===null?Error($(467)):Error($(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},$e===null?Kt.memoizedState=$e=e:$e=$e.next=e}return $e}function _f(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Rc(e){var t=pc;return pc+=1,Ao===null&&(Ao=[]),e=cM(Ao,e,t),t=Kt,($e===null?t.memoizedState:$e.next)===null&&(t=t.alternate,kt.H=t===null||t.memoizedState===null?WM:qM),e}function vf(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Rc(e);if(e.$$typeof===IA)return;if(e.$$typeof===cs)return Mn(e)}throw Error($(438,String(e)))}function _g(e){var t=null,n=Kt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Kt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=_f(),Kt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=OA;return t.index++,n}function Xs(e,t){return typeof t=="function"?t(e):t}function xh(e){var t=Je();return vg(t,Ae,e)}function vg(e,t,n){var i=e.queue;if(i===null)throw Error($(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,u=!1;do{var f=c.lane&-536870913;if(f!==c.lane?(ue&f)===f:(ks&f)===f){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),f===Ar&&(u=!0);else if((ks&h)===h){c=c.next,h===Ar&&(u=!0);continue}else f={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=a):l=l.next=f,Kt.lanes|=h,Ha|=h;f=c.action,Cr&&n(a,f),a=c.hasEagerState?c.eagerState:n(a,f)}else h={lane:f,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,r=a):l=l.next=h,Kt.lanes|=f,Ha|=f;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!fi(a,e.memoizedState)&&(en=!0,u&&(n=bo,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function ym(e){var t=Je(),n=t.queue;if(n===null)throw Error($(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);fi(a,t.memoizedState)||(en=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function _M(e,t,n){var i=Kt,s=Je(),a=ee;if(a){if(n===void 0)throw Error($(407));n=n()}else n=t();var r=!fi((Ae||s).memoizedState,n);if(r&&(s.memoizedState=n,en=!0),s=s.queue,yg(xM.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||$e!==null&&($e.memoizedState.tag&1)!==0,Uo(e?9:8,{destroy:void 0},yM.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Re===null)throw Error($(349));a||(ks&127)!==0||vM(i,t,n)}return n}function vM(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Kt.updateQueue,t===null?(t=_f(),Kt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function yM(e,t,n,i){t.value=n,t.getSnapshot=i,SM(t)&&MM(e)}function xM(e,t,n){return n(function(){SM(t)&&MM(e)})}function SM(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!fi(e,n)}catch{return!0}}function MM(e){var t=Or(e,2);t!==null&&Jn(t,e,2)}function o0(e){var t=Gn();if(typeof e=="function"){var n=e;if(e=n(),Cr){xa(!0);try{n()}finally{xa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xs,lastRenderedState:e},t}function bM(e,t,n,i){return e.baseState=n,vg(e,Ae,typeof i=="function"?i:Xs)}function eC(e,t,n,i,s){if(xf(e))throw Error($(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};kt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,TM(t,a)):(a.next=n.next,t.pending=n.next=a)}}function TM(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=kt.T,r={};r.types=a!==null?a.types:null,kt.T=r;try{var o=n(s,i),l=kt.S;l!==null&&l(r,o),hx(e,t,o)}catch(c){l0(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),kt.T=a}}else try{a=n(s,i),hx(e,t,a)}catch(c){l0(e,t,c)}}function hx(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){fx(e,t,i)},function(i){return l0(e,t,i)}):fx(e,t,n)}function fx(e,t,n){t.status="fulfilled",t.value=n,EM(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,TM(e,n)))}function l0(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,EM(t),t=t.next;while(t!==i)}e.action=null}function EM(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function AM(e,t){return t}function dx(e,t){if(ee){var n=Re.formState;if(n!==null){t:{var i=Kt;if(ee){if(Oe){e:{for(var s=Oe,a=Ni;s.nodeType!==8;){if(!a){s=null;break e}if(s=Li(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Oe=Li(s.nextSibling),i=s.data==="F!";break t}}za(i)}i=!1}i&&(t=n[0])}}return n=Gn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:AM,lastRenderedState:t},n.queue=i,n=VM.bind(null,Kt,i),i.dispatch=n,i=o0(!1),a=bg.bind(null,Kt,!1,i.queue),i=Gn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=eC.bind(null,Kt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function px(e){var t=Je();return wM(t,Ae,e)}function wM(e,t,n){if(t=vg(e,t,AM)[0],e=xh(Xs)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Rc(t)}catch(r){throw r===Wo?gf:r}else i=t;t=Je();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Kt.flags|=2048,Uo(9,{destroy:void 0},nC.bind(null,s,n),null)),[i,a,e]}function nC(e,t){e.action=t}function mx(e){var t=Je(),n=Ae;if(n!==null)return wM(t,n,e);Je(),t=t.memoizedState,n=Je();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Uo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Kt.updateQueue,t===null&&(t=_f(),Kt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function CM(){return Je().memoizedState}function Sh(e,t,n,i){var s=Gn();Kt.flags|=e,s.memoizedState=Uo(1|t,{destroy:void 0},n,i===void 0?null:i)}function yf(e,t,n,i){var s=Je();i=i===void 0?null:i;var a=s.memoizedState.inst;Ae!==null&&i!==null&&fg(i,Ae.memoizedState.deps)?s.memoizedState=Uo(t,a,n,i):(Kt.flags|=e,s.memoizedState=Uo(1|t,a,n,i))}function gx(e,t){Sh(8390656,8,e,t)}function yg(e,t){yf(2048,8,e,t)}function iC(e){Kt.flags|=4;var t=Kt.updateQueue;if(t===null)t=_f(),Kt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function RM(e){var t=Je().memoizedState;return iC({ref:t,nextImpl:e}),function(){if((ge&2)!==0)throw Error($(440));return t.impl.apply(void 0,arguments)}}function DM(e,t){return yf(4,2,e,t)}function NM(e,t){return yf(4,4,e,t)}function LM(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function UM(e,t,n){n=n!=null?n.concat([e]):null,yf(4,4,LM.bind(null,t,e),n)}function xg(){}function OM(e,t){var n=Je();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&fg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function IM(e,t){var n=Je();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&fg(t,i[1]))return i[0];if(i=e(),Cr){xa(!0);try{e()}finally{xa(!1)}}return n.memoizedState=[i,t],i}function Sg(e,t,n){return n===void 0||(ks&1073741824)!==0&&(ue&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=w1(),Kt.lanes|=e,Ha|=e,n)}function PM(e,t,n,i){return fi(n,t)?n:Ba.current!==null?(e=Sg(e,n,i),fi(e,t)||(en=!0),e):(ks&106)===0||(ks&1073741824)!==0&&(ue&261930)===0?(en=!0,e.memoizedState=n):(e=w1(),Kt.lanes|=e,Ha|=e,t)}function zM(e,t,n,i,s){var a=_e.p;_e.p=a!==0&&8>a?a:8;var r=kt.T,o={};o.types=r!==null?r.types:null,kt.T=o,bg(e,!1,t,n);try{var l=s(),c=kt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=Qw(l,i);tc(e,t,u,hi(e))}else tc(e,t,i,hi(e))}catch(f){tc(e,t,{then:function(){},status:"rejected",reason:f},hi())}finally{_e.p=a,r!==null&&o.types!==null&&(r.types=o.types),kt.T=r}}function sC(){}function c0(e,t,n,i){if(e.tag!==5)throw Error($(476));var s=BM(e).queue;zM(e,s,t,vr,n===null?sC:function(){return FM(e),n(i)})}function BM(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:vr,baseState:vr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xs,lastRenderedState:vr},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function FM(e){var t=BM(e);t.next===null&&(t=e.alternate.memoizedState),tc(e,t.next.queue,{},hi())}function Mg(){return Mn(Ho)}function HM(){return Je().memoizedState}function GM(){return Je().memoizedState}function aC(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=hi();e=Ca(n);var i=Ra(t,e,n);i!==null&&(Jn(i,t,n),jl(i,t,n)),t={cache:rg()},e.payload=t;return}t=t.return}}function rC(e,t,n){var i=hi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},xf(e)?kM(t,n):(n=ig(e,t,n,i),n!==null&&(Jn(n,e,i),XM(n,t,i)))}function VM(e,t,n){var i=hi();tc(e,t,n,i)}function tc(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(xf(e))kM(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,fi(o,r))return pf(e,t,s,0),Re===null&&df(),!1}catch{}if(n=ig(e,t,s,i),n!==null)return Jn(n,e,i),XM(n,t,i),!0}return!1}function bg(e,t,n,i){if(i={lane:2,revertLane:Og(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},xf(e)){if(t)throw Error($(479))}else t=ig(e,n,i,2),t!==null&&Jn(t,e,2)}function xf(e){var t=e.alternate;return e===Kt||t!==null&&t===Kt}function kM(e,t){Eo=Wh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function XM(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,CS(e,n)}}var Yh={readContext:Mn,use:vf,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useLayoutEffect:Ze,useInsertionEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useSyncExternalStore:Ze,useId:Ze,useHostTransitionStatus:Ze,useFormState:Ze,useActionState:Ze,useOptimistic:Ze,useMemoCache:Ze,useCacheRefresh:Ze,useEffectEvent:Ze},WM={readContext:Mn,use:vf,useCallback:function(e,t){return Gn().memoizedState=[e,t===void 0?null:t],e},useContext:Mn,useEffect:gx,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Sh(4194308,4,LM.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Sh(4194308,4,e,t)},useInsertionEffect:function(e,t){Sh(4,2,e,t)},useMemo:function(e,t){var n=Gn();t=t===void 0?null:t;var i=e();if(Cr){xa(!0);try{e()}finally{xa(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Gn();if(n!==void 0){var s=n(t);if(Cr){xa(!0);try{n(t)}finally{xa(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=rC.bind(null,Kt,e),[i.memoizedState,e]},useRef:function(e){var t=Gn();return e={current:e},t.memoizedState=e},useState:function(e){e=o0(e);var t=e.queue,n=VM.bind(null,Kt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:xg,useDeferredValue:function(e,t){var n=Gn();return Sg(n,e,t)},useTransition:function(){var e=o0(!1);return e=zM.bind(null,Kt,e.queue,!0,!1),Gn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Kt,s=Gn();if(ee){if(n===void 0)throw Error($(407));n=n()}else{if(n=t(),Re===null)throw Error($(349));(ue&127)!==0||vM(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,gx(xM.bind(null,i,a,e),[e]),i.flags|=2048,Uo(9,{destroy:void 0},yM.bind(null,i,a,n,t),null),n},useId:function(){var e=Gn(),t=Re.identifierPrefix;if(ee){var n=fs,i=hs;n=(i&~(1<<32-ui(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=qh++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=$w++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Mg,useFormState:dx,useActionState:dx,useOptimistic:function(e){var t=Gn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=bg.bind(null,Kt,!0,n),n.dispatch=t,[e,t]},useMemoCache:_g,useCacheRefresh:function(){return Gn().memoizedState=aC.bind(null,Kt)},useEffectEvent:function(e){var t=Gn(),n={impl:e};return t.memoizedState=n,function(){if((ge&2)!==0)throw Error($(440));return n.impl.apply(void 0,arguments)}}},qM={readContext:Mn,use:vf,useCallback:OM,useContext:Mn,useEffect:yg,useImperativeHandle:UM,useInsertionEffect:DM,useLayoutEffect:NM,useMemo:IM,useReducer:xh,useRef:CM,useState:function(){return xh(Xs)},useDebugValue:xg,useDeferredValue:function(e,t){var n=Je();return PM(n,Ae.memoizedState,e,t)},useTransition:function(){var e=xh(Xs)[0],t=Je().memoizedState;return[typeof e=="boolean"?e:Rc(e),t]},useSyncExternalStore:_M,useId:HM,useHostTransitionStatus:Mg,useFormState:px,useActionState:px,useOptimistic:function(e,t){var n=Je();return bM(n,Ae,e,t)},useMemoCache:_g,useCacheRefresh:GM,useEffectEvent:RM},oC={readContext:Mn,use:vf,useCallback:OM,useContext:Mn,useEffect:yg,useImperativeHandle:UM,useInsertionEffect:DM,useLayoutEffect:NM,useMemo:IM,useReducer:ym,useRef:CM,useState:function(){return ym(Xs)},useDebugValue:xg,useDeferredValue:function(e,t){var n=Je();return Ae===null?Sg(n,e,t):PM(n,Ae.memoizedState,e,t)},useTransition:function(){var e=ym(Xs)[0],t=Je().memoizedState;return[typeof e=="boolean"?e:Rc(e),t]},useSyncExternalStore:_M,useId:HM,useHostTransitionStatus:Mg,useFormState:mx,useActionState:mx,useOptimistic:function(e,t){var n=Je();return Ae!==null?bM(n,Ae,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:_g,useCacheRefresh:GM,useEffectEvent:RM};function xm(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:De({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var u0={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=hi(),s=Ca(i);s.payload=t,n!=null&&(s.callback=n),t=Ra(e,s,i),t!==null&&(Jn(t,e,i),jl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=hi(),s=Ca(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Ra(e,s,i),t!==null&&(Jn(t,e,i),jl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=hi(),i=Ca(n);i.tag=2,t!=null&&(i.callback=t),t=Ra(e,i,n),t!==null&&(Jn(t,e,n),jl(t,e,n))}};function _x(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!cc(n,i)||!cc(s,a):!0}function vx(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&u0.enqueueReplaceState(t,t.state,null)}function Rr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=De({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function YM(e){zh(e)}function ZM(e){console.error(e)}function KM(e){zh(e)}function Zh(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function yx(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function h0(e,t,n){return n=Ca(n),n.tag=3,n.payload={element:null},n.callback=function(){Zh(e,t)},n}function JM(e){return e=Ca(e),e.tag=3,e}function jM(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){yx(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){yx(t,n,i),typeof s!="function"&&(La===null?La=new Set([this]):La.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function lC(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Tr(t,n,s,!0),n=An.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Un===null?nf():n.alternate===null&&Ke===0&&(Ke=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Vh?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),wm(e,i,s)),!1;case 22:return n.flags|=65536,i===Vh?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),wm(e,i,s)),!1}throw Error($(435,n.tag))}return wm(e,i,s),nf(),!1}if(ee)return t=An.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==$m&&(e=Error($(422),{cause:i}),hc(Di(e,n)))):(i!==$m&&(t=Error($(423),{cause:i}),hc(Di(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Di(i,n),s=h0(e.stateNode,i,s),vm(e,s),Ke!==4&&(Ke=2)),!1;var a=Error($(520),{cause:i});if(a=Di(a,n),sc===null?sc=[a]:sc.push(a),Ke!==4&&(Ke=2),t===null)return!0;i=Di(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=h0(n.stateNode,i,e),vm(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(La===null||!La.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=JM(s),jM(s,e,n,i),vm(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Tg=Error($(461)),en=!1;function an(e,t,n,i){t.child=e===null?hM(t,null,n,i):wr(t,e.child,n,i)}function xx(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Er(t),i=dg(e,t,n,r,a,s),o=pg(),e!==null&&!en?(mg(e,t,s),Ws(e,t,s)):(ee&&o&&mf(t),t.flags|=1,an(e,t,i,s),t.child)}function Sx(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!sg(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,QM(e,t,a,i,s)):(e=_h(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Ag(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:cc,n(r,i)&&e.ref===t.ref)return Ws(e,t,s)}return t.flags|=1,e=Fs(a,i),e.ref=t.ref,e.return=t,t.child=e}function QM(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(cc(a,i)&&e.ref===t.ref)if(en=!1,t.pendingProps=i=a,Ag(e,s))(e.flags&131072)!==0&&(en=!0);else return t.lanes=e.lanes,Ws(e,t,s)}return f0(e,t,n,i,s)}function $M(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return Mx(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&yh(t,a!==null?a.cachePool:null),a!==null?ux(t,a):a0(),pM(t);else return i=t.lanes=536870912,Mx(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(yh(t,a.cachePool),ux(t,a),Na(),t.memoizedState=null):(e!==null&&yh(t,null),a0(),Na());return an(e,t,s,n),t.child}function ec(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Mx(e,t,n,i,s){var a=og();return a=a===null?null:{parent:tn._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&yh(t,null),a0(),pM(t),e!==null&&Tr(e,t,i,!0),t.childLanes=s,null}function Mh(e,t){return t=Sf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function bx(e,t,n){return wr(t,e.child,null,n),e=Mh(t,t.pendingProps),e.flags|=2,ai(t),t.memoizedState=null,e}function cC(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ee){if(i.mode==="hidden")return e=Mh(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ec(null,e);if(r0(t),(e=Oe)?(e=$1(e,Ni),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Pa!==null?{id:hs,overflow:fs}:null,retryLane:536870912,hydrationErrors:null},n=sM(e),n.return=t,t.child=n,_n=t,Oe=null)):e=null,e===null)throw za(t);return t.lanes=536870912,null}return Mh(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(r0(t),s)if(t.flags&256)t.flags&=-257,t=bx(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error($(558));else if(en||Tr(e,t,n,!1),s=(n&e.childLanes)!==0,en||s){if(Ba.current===null){if(i=Re,i!==null&&(r=RS(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Or(e,r),Jn(i,e,r),Tg;nf()}t=bx(e,t,n)}else e=a.treeContext,Oe=Li(r.nextSibling),_n=t,ee=!0,wa=null,Ni=!1,e!==null&&rM(t,e),t=Mh(t,i),t.flags|=134221824;return t}return e=Fs(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function so(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error($(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function f0(e,t,n,i,s){return Er(t),n=dg(e,t,n,i,void 0,s),i=pg(),e!==null&&!en?(mg(e,t,s),Ws(e,t,s)):(ee&&i&&mf(t),t.flags|=1,an(e,t,n,s),t.child)}function Tx(e,t,n,i,s,a){return Er(t),t.updateQueue=null,n=gM(t,i,n,s),mM(e),i=pg(),e!==null&&!en?(mg(e,t,a),Ws(e,t,a)):(ee&&i&&mf(t),t.flags|=1,an(e,t,n,a),t.child)}function Ex(e,t,n,i,s){if(Er(t),t.stateNode===null){var a=go,r=n.contextType;typeof r=="object"&&r!==null&&(a=Mn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=u0,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},cg(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?Mn(r):go,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(xm(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&u0.enqueueReplaceState(a,a.state,null),$l(t,i,a,s),Ql(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=Rr(n,o);a.props=l;var c=a.context,u=n.contextType;r=go,typeof u=="object"&&u!==null&&(r=Mn(u));var f=n.getDerivedStateFromProps;u=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&vx(t,a,i,r),va=!1;var h=t.memoizedState;a.state=h,$l(t,i,a,s),Ql(),c=t.memoizedState,o||h!==c||va?(typeof f=="function"&&(xm(t,n,f,i),c=t.memoizedState),(l=va||_x(t,n,l,i,h,c,r))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,i0(e,t),r=t.memoizedProps,u=Rr(n,r),a.props=u,f=t.pendingProps,h=a.context,c=n.contextType,l=go,typeof c=="object"&&c!==null&&(l=Mn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==f||h!==l)&&vx(t,a,i,l),va=!1,h=t.memoizedState,a.state=h,$l(t,i,a,s),Ql();var p=t.memoizedState;r!==f||h!==p||va||e!==null&&e.dependencies!==null&&Gh(e.dependencies)?(typeof o=="function"&&(xm(t,n,o,i),p=t.memoizedState),(u=va||_x(t,n,u,i,h,p,l)||e!==null&&e.dependencies!==null&&Gh(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),a.props=i,a.state=p,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,so(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=wr(t,e.child,null,s),t.child=wr(t,null,n,s)):an(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Ws(e,t,s),e}function Ax(e,t,n,i){return br(),t.flags|=256,an(e,t,n,i),t.child}var d0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function p0(e){return{baseLanes:e,cachePool:lM()}}function m0(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=oi),e}function t1(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(Tn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ee){if(s?Da(t):Na(),(e=Oe)?(e=$1(e,Ni),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Pa!==null?{id:hs,overflow:fs}:null,retryLane:536870912,hydrationErrors:null},n=sM(e),n.return=t,t.child=n,_n=t,Oe=null)):e=null,e===null)throw za(t);return Bg(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(Na(),s=t.mode,a=Sf({mode:"hidden",children:a},s),i=yr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=p0(n),i.childLanes=m0(e,r,n),t.memoizedState=d0,ec(null,i)):(Da(t),Eg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return uC(e,t,a,r,i,l,o,n)}return s?(Na(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Fs(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Fs(l,s):(s=yr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,ec(null,i),i=t.child,s=e.child.memoizedState,s===null?s=p0(n):(a=s.cachePool,a!==null?(o=tn._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=lM(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=m0(e,r,n),t.memoizedState=d0,ec(e.child,i)):(Da(t),n=e.child,e=n.sibling,n=Fs(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Eg(e,t){return t=Sf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Sf(e,t){return e=Kn(22,e,null,t),e.lanes=0,e}function ih(e,t,n){return wr(t,e.child,null,n),e=Eg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function uC(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(Da(t),t.flags&=-257,ih(e,t,o)):t.memoizedState!==null?(Na(),t.child=e.child,t.flags|=128,null):(Na(),a=s.fallback,r=t.mode,s=Sf({mode:"visible",children:s.children},r),a=yr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,wr(t,e.child,null,o),s=t.child,s.memoizedState=p0(o),s.childLanes=m0(e,i,o),t.memoizedState=d0,ec(null,s));if(Da(t),Bg(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error($(419)),s.stack="",s.digest=i,hc({value:s,source:null,stack:null})),ih(e,t,o)}if(en||Tr(e,t,o,!1),i=(o&e.childLanes)!==0,en||i){if(Ba.current!==null)return ih(e,t,o);if(i=Re,i!==null&&(s=RS(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Or(e,s),Jn(i,e,s),Tg;return H0(a)||nf(),ih(e,t,o)}return H0(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Oe=Li(a.nextSibling),_n=t,ee=!0,wa=null,Ni=!1,e!==null&&rM(t,e),t=Eg(t,s.children),t.flags|=134221824,t)}function wx(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),vh(e.return,t,n)}function Cx(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Xh(n)===null&&(t=e),e=e.sibling}return t}function sh(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Sm(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function g0(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=Tn.current;if(t.flags&128)return dc(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,dc(t,r),s==="backwards"&&e!==null?(Sm(e),an(e,t,i,n),Sm(e)):an(e,t,i,n),i=ee?uc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&wx(e,n,t);else if(e.tag===19)wx(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=Cx(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Sm(t)),sh(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Xh(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}sh(t,!0,n,null,a,i);break;case"together":sh(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Cx(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),sh(t,!1,s,n,a,i)}return t.child}function Rx(e,t,n){var i=t.pendingProps;return Ma(t,t.type,i.value),an(e,t,i.children,n),t.child}function Ws(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ha|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Tr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error($(153));if(t.child!==null){for(e=t.child,n=Fs(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Fs(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ag(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Gh(e)))}function hC(e,t,n){switch(t.tag){case 3:Uh(t,t.stateNode.containerInfo),Ma(t,tn,e.memoizedState.cache),br();break;case 27:case 5:km(t);break;case 4:Uh(t,t.stateNode.containerInfo);break;case 10:Ma(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,r0(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Da(t),t.flags|=128,null;i=Tr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?t1(e,t,n):(Da(t),e=Ws(e,t,n),e!==null?e.sibling:null)}Da(t);break;case 19:if(t.flags&128)return g0(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(Tr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return g0(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),dc(t,Tn.current),i)break;return null;case 22:return t.lanes=0,$M(e,t,n,t.pendingProps);case 24:Ma(t,tn,e.memoizedState.cache)}return Ws(e,t,n)}function e1(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)en=!0;else{if(!Ag(e,n)&&(t.flags&128)===0)return en=!1,hC(e,t,n);en=(e.flags&131072)!==0}else en=!1,ee&&(t.flags&1048576)!==0&&aM(t,uc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=pr(t.elementType),t.type=e,typeof e=="function")sg(e)?(i=Rr(e,i),t.tag=1,t=Ex(null,t,e,i,n)):(t.tag=0,t=f0(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===W0){t.tag=11,t=xx(null,t,e,i,n);break t}else if(s===q0){t.tag=14,t=Sx(null,t,e,i,n);break t}else if(s===cs){t.tag=10,t.type=e,t=Rx(null,t,n);break t}}throw t=Gm(e)||e,Error($(306,t,""))}}return t;case 0:return f0(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=Rr(i,t.pendingProps),Ex(e,t,i,s,n);case 3:t:{if(Uh(t,t.stateNode.containerInfo),e===null)throw Error($(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,i0(e,t),$l(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Ma(t,tn,i),i!==a.cache&&e0(t,[tn],n,!0),Ql(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Ax(e,t,i,n);break t}else if(i!==s){s=Di(Error($(424)),t),hc(s),t=Ax(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Oe=Li(e.firstChild),_n=t,ee=!0,wa=null,Ni=!0,n=hM(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(br(),i===s){t=Ws(e,t,n);break t}an(e,t,i,n)}t=t.child}return t;case 26:return so(e,t),e===null?(n=nS(t.type,null,t.pendingProps,null))?t.memoizedState=n:ee||(t.stateNode=X1(t.type,t.pendingProps,Aa.current,t)):t.memoizedState=nS(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return km(t),e===null&&ee&&(i=t.stateNode=tb(t.type,t.pendingProps,Aa.current),_n=t,Ni=!0,s=Oe,Va(t.type)?(G0=s,Oe=Li(i.firstChild)):Oe=s),an(e,t,t.pendingProps.children,n),so(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ee&&((s=i=Oe)&&(i=iR(i,t.type,t.pendingProps,Ni),i!==null?(t.stateNode=i,_n=t,Oe=Li(i.firstChild),Ni=!1,s=!0):s=!1),s||za(t)),km(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,z0(s,a)?i=null:r!==null&&z0(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=dg(e,t,tC,null,null,n),Ho._currentValue=s),so(e,t),an(e,t,i,n),t.child;case 6:return e===null&&ee&&((e=n=Oe)&&(n=sR(n,t.pendingProps,Ni),n!==null?(t.stateNode=n,_n=t,Oe=null,e=!0):e=!1),e||za(t)),null;case 13:return t1(e,t,n);case 4:return Uh(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=wr(t,null,i,n):an(e,t,i,n),t.child;case 11:return xx(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,so(e,t),an(e,t,i,n),t.child;case 8:return an(e,t,t.pendingProps.children,n),t.child;case 12:return an(e,t,t.pendingProps.children,n),t.child;case 10:return Rx(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,Er(t),s=Mn(s),i=i(s),t.flags|=1,an(e,t,i,n),t.child;case 14:return Sx(e,t,t.type,t.pendingProps,n);case 15:return QM(e,t,t.type,t.pendingProps,n);case 19:return g0(e,t,n);case 31:return cC(e,t,n);case 22:return $M(e,t,n,t.pendingProps);case 24:return Er(t),i=Mn(tn),e===null?(s=og(),s===null&&(s=Re,a=rg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},cg(t),Ma(t,tn,s)):((e.lanes&n)!==0&&(i0(e,t),$l(t,null,null,n),Ql()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Ma(t,tn,i)):(i=a.cache,Ma(t,tn,i),i!==s.cache&&e0(t,[tn],n,!0))),an(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:ee&&mf(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:so(e,t),an(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error($(156,t.tag))}function Ps(e){e.flags|=4}function Mm(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?aS(t,i):aS(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(D1())e.flags|=8192;else throw Sr=Vh,lg}else e.flags&=-16777217}function Dx(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!sb(t))if(D1())e.flags|=8192;else throw Sr=Vh,lg}function ah(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?AS():536870912,e.lanes|=t,Oo|=t)}function Bl(e,t){if(!ee)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function fC(e,t,n){var i=t.pendingProps;switch(ag(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Ue(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Hs(tn),Do(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(no(t)?Ps(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,_m())),Ue(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Ps(t),a!==null?(Ue(t),Dx(t,a)):(Ue(t),Mm(t,s,null,i,n))):a?a!==e.memoizedState?(Ps(t),Ue(t),Dx(t,a)):(Ue(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ps(t),Ue(t),Mm(t,s,e,i,n)),null;case 27:if(Oh(t),n=Aa.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ps(t);else{if(!i){if(t.stateNode===null)throw Error($(166));return Ue(t),t.subtreeFlags&=-33554433,null}e=ds.current,no(t)?ix(t,e):(e=tb(s,i,n),t.stateNode=e,Ps(t))}return Ue(t),t.subtreeFlags&=-33554433,null;case 5:if(Oh(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ps(t);else{if(!i){if(t.stateNode===null)throw Error($(166));return Ue(t),t.subtreeFlags&=-33554433,null}if(a=ds.current,no(t))ix(t,a);else{var r=_c(Aa.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[Sn]=t,a[Qn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(En(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ps(t)}}return Ue(t),t.subtreeFlags&=-33554433,Mm(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ps(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error($(166));if(e=Aa.current,no(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=_n,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[Sn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||V1(e.nodeValue,n)),e||za(t,!0)}else e=_c(e).createTextNode(i),e[Sn]=t,t.stateNode=e}return Ue(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=no(t),n!==null){if(e===null){if(!i)throw Error($(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(557));e[Sn]=t}else br(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),e=!1}else n=_m(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ai(t),t):(ai(t),null);if((t.flags&128)!==0)throw Error($(558))}return Ue(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=no(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error($(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error($(317));s[Sn]=t}else br(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),s=!1}else s=_m(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ai(t),t):(ai(t),null)}return ai(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ah(t,t.updateQueue),Ue(t),null);case 4:return Do(),e===null&&Ig(t.stateNode.containerInfo),t.flags|=67108864,Ue(t),null;case 10:return Hs(t.type),Ue(t),null;case 19:if(hg(t),i=t.memoizedState,i===null)return Ue(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Bl(i,!1);else{if(Ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=Xh(e),a!==null){for(t.flags|=128,Bl(i,!1),e=a.updateQueue,t.updateQueue=e,ah(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)iM(n,e),n=n.sibling;return dc(t,Tn.current&1|2),ee&&zs(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&li()>tf&&(t.flags|=128,s=!0,Bl(i,!1),t.lanes=4194304)}else{if(!s)if(e=Xh(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,ah(t,e),Bl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!ee)return Ue(t),null}else 2*li()-i.renderingStartTime>tf&&n!==536870912&&(t.flags|=128,s=!0,Bl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=li(),e.sibling=null,a=Tn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||ee?dc(t,a):(n=a,Ie(An,t),Ie(Tn,n),Un===null&&(Un=t)),ee&&zs(t,i.treeForkCount),e}return Ue(t),null;case 22:case 23:return ai(t),ug(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),n=t.updateQueue,n!==null&&ah(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&bn(xr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Hs(tn),Ue(t),null;case 25:return null;case 30:return t.flags|=33554432,Ue(t),null}throw Error($(156,t.tag))}function dC(e,t){switch(ag(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Hs(tn),Do(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Oh(t),null;case 31:if(t.memoizedState!==null){if(ai(t),t.alternate===null)throw Error($(340));br()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ai(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error($(340));br()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return hg(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Do(),null;case 10:return Hs(t.type),null;case 22:case 23:return ai(t),ug(),e!==null&&bn(xr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Hs(tn),null;case 25:return null;default:return null}}function n1(e,t){switch(ag(t),t.tag){case 3:Hs(tn),Do();break;case 26:case 27:case 5:Oh(t);break;case 4:Do();break;case 31:t.memoizedState!==null&&ai(t);break;case 13:ai(t);break;case 19:hg(t);break;case 10:Hs(t.type);break;case 22:case 23:ai(t),ug(),e!==null&&bn(xr);break;case 24:Hs(tn)}}function Dc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Ee(t,t.return,o)}}function Fa(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(u){Ee(s,l,u)}}}i=i.next}while(i!==a)}}catch(u){Ee(t,t.return,u)}}function i1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{dM(t,n)}catch(i){Ee(e,e.return,i)}}}function s1(e,t,n){n.props=Rr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Ee(e,t,i)}}function os(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Vs(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=Z1(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new di(e);jn(e.child,!1,eR,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){Ee(e,t,o)}}function xn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Ee(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Ee(e,t,s)}else n.current=null}function Kh(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Q1(e.stateNode,t[n])}function Nx(e){for(var t=e.return;t!==null&&(Cg(t)&&Q1(e.stateNode,t.stateNode),!wg(t));)t=t.return}function nc(e){for(var t=e.return;t!==null&&(Cg(t)&&nR(e.stateNode,t.stateNode),!wg(t));)t=t.return}function wg(e){return e.tag===5||e.tag===3||e.tag===27}function Cg(e){return e&&e.tag===7&&e.stateNode!==null}function _0(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Ee(e,e.return,s)}}function bm(e,t,n){try{var i=e.stateNode;zC(i,e.type,n,t),i[Qn]=t}catch(s){Ee(e,e.return,s)}}function a1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Va(e.type)||e.tag===4}function Tm(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||a1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Va(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function v0(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=us)),Kh(e,i),pe=!0;else if(s!==4&&(s===27&&(Kh(e,i),i=null,Va(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(v0(e,t,n,i),e=e.sibling;e!==null;)v0(e,t,n,i),e=e.sibling}function Jh(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),Kh(e,i),pe=!0;else if(s!==4&&(s===27&&(Kh(e,i),i=null,Va(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Jh(e,t,n,i),e=e.sibling;e!==null;)Jh(e,t,n,i),e=e.sibling}function r1(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);En(t,i,n),t[Sn]=e,t[Qn]=n}catch(a){Ee(e,e.return,a)}}var jh=!1,ri=null;function Lx(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(jh=!0)}var ls=null;function Ux(){var e=ls;return ls=null,e}var Zn=0;function qo(e,t,n,i,s){return Zn=0,o1(e.child,t,n,i,s)}function o1(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=B0(r);i.push(o),o.view&&(a=!0)}else a||B0(r).view&&(a=!0);jh=!0,W1(r,Zn===0?t:t+"_"+Zn,n),Zn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||o1(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function ms(e,t){for(;e!==null;)e.tag===5?q1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ms(e.child,t)),e=e.sibling}function bh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(bh(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error($(544));var n=t.name;t=Zs(t.default,t.share),t!=="none"&&(qo(e,n,t,null,!1)||ms(e.child,!1))}e=e.sibling}}function y0(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Vs(i,n),a=Zs(i.default,n.paired?i.share:i.enter);a!=="none"?qo(e,s,a,null,!1)?(bh(e),n.paired||t||Io(e,i.onEnter)):ms(e.child,!1):bh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)y0(e,t),e=e.sibling;else bh(e)}function x0(e){if(ri!==null&&ri.size!==0){var t=ri;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Zs(n.default,n.share);if(a!=="none"&&(qo(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,Io(e,n.onShare)):ms(e.child,!1)),t.delete(i),t.size===0)break}}}x0(e)}e=e.sibling}}}function S0(e){if(e.tag===30){var t=e.memoizedProps,n=Vs(t,e.stateNode),i=ri!==null?ri.get(n):void 0,s=Zs(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(qo(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,ri.delete(n),Io(e,t.onShare)):Io(e,t.onExit):ms(e.child,!1)),ri!==null&&x0(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)S0(e),e=e.sibling;else ri!==null&&x0(e)}function l1(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Vs(t,e.stateNode);t=Zs(t.default,t.update),e.flags&=-5,t!=="none"&&qo(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&l1(e);e=e.sibling}}function M0(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,ms(e.child,!1))}M0(e)}e=e.sibling}}function Th(e){if(e.tag===30)e.stateNode.paired=null,ms(e.child,!1),M0(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Th(e),e=e.sibling;else M0(e)}function c1(e){for(e=e.child;e!==null;)e.tag===30?ms(e.child,!1):(e.subtreeFlags&33554432)!==0&&c1(e),e=e.sibling}function Rg(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&Zn<a.length){var c=a[Zn],u=B0(l);(c.view||u.view)&&(o=!0);var f;if(f=(e.flags&4)===0)if(u.clip)f=!0;else{f=c.rect;var h=u.rect;f=f.y!==h.y||f.x!==h.x||f.height!==h.height||f.width!==h.width}f&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&W1(l,Zn===0?n:n+"_"+Zn,s),o&&(e.flags&4)!==0||(ls===null&&(ls=[]),ls.push(l,Zn===0?i:i+"_"+Zn,t.memoizedProps)),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Rg(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function u1(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Vs(n,i),a=Zs(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(kC)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;Zn=0,s=Rg(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||Io(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&u1(e,t);e=e.sibling}}var pn=!1,Se=!1,ss=!1,Em=!1,Ox=typeof WeakSet=="function"?WeakSet:Set,mn=null,as=!1,ql=!1,Qh=!1,b0=!1;function pC(e,t,n){if(e=e.containerInfo,I0=Go,e=KS(e),eg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,u=0,f=0,h=e,p=null;e:for(;;){for(var m;h!==i||a!==0&&h.nodeType!==3||(l=o+a),h!==r||s!==0&&h.nodeType!==3||(c=o+s),h.nodeType===3&&(o+=h.nodeValue.length),(m=h.firstChild)!==null;)p=h,h=m;for(;;){if(h===e)break e;if(p===i&&++u===a&&(l=o),p===r&&++f===s&&(c=o),(m=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=m}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(P0={focusedElem:e,selectionRange:i},Go=!1,n=(n&335544064)===n,mn=t,t=n?9270:1024;mn!==null;){if(e=mn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&S0(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&Lx(e),rh(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&S0(i),rh(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Lx(e),rh(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,mn=i):(n&&l1(e),rh(n))}}ri=null}function rh(e){for(;mn!==null;){var t=mn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=Rr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){Ee(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)F0(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":F0(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Vs(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Zs(s.default,s.update),s!=="none"&&qo(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error($(163))}if(i=t.sibling,i!==null){i.return=t.return,mn=i;break}mn=t.return}}function h1(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:rs(e,n),i&4&&Dc(5,n);break;case 1:if(rs(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Ee(n,n.return,r)}else{var s=Rr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Ee(n,n.return,r)}}i&64&&i1(n),i&512&&os(n,n.return);break;case 3:if(rs(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{dM(e,t)}catch(r){Ee(n,n.return,r)}}break;case 27:t===null&&i&4&&r1(n);case 26:case 5:rs(e,n),t===null&&i&4&&_0(n),i&512&&os(n,n.return);break;case 12:rs(e,n);break;case 31:rs(e,n),i&4&&m1(e,n);break;case 13:rs(e,n),i&4&&g1(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=AC.bind(null,n),aR(e,n))));break;case 22:if(i=n.memoizedState!==null||pn,!i){var a=t!==null&&t.memoizedState!==null||Se;t=pn,s=Se,pn=i,(Se=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Vi(e,n,i)):rs(e,n),pn=t,Se=s}break;case 30:rs(e,n),i&512&&os(n,n.return);break;case 7:i&512&&os(n,n.return);default:rs(e,n)}}function T0(e,t){for(e=e.child;e!==null;)f1(e,t),e=e.sibling}function f1(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){Ee(e,e.return,l)}E0(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,pe=!0}catch(l){Ee(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?Jx(o,!0):Jx(e.stateNode,!1)}catch(l){Ee(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&T0(e,t);break;default:T0(e,t)}}function E0(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:f1(n,i);break t;case 22:n.memoizedState===null&&E0(n,i);break t;default:E0(n,i)}}e=e.sibling}}function d1(e){var t=e.alternate;t!==null&&(e.alternate=null,d1(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&cf(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ge=null,qn=!1;function Gi(e,t,n){for(n=n.child;n!==null;)p1(e,t,n),n=n.sibling}function p1(e,t,n){if(ci&&typeof ci.onCommitFiberUnmount=="function")try{ci.onCommitFiberUnmount(bc,n)}catch{}switch(n.tag){case 26:Se||xn(n,t),Gi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Se&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Se||xn(n,t),nc(n);var i=Ge,s=qn;Va(n.type)&&(Ge=n.stateNode,qn=!1),Gi(e,t,n),eb(n.stateNode,n.type,n.memoizedProps),Ge=i,qn=s;break;case 5:Se||xn(n,t),nc(n);case 6:if(n.tag===6&&nc(n),i=Ge,s=qn,Ge=null,Gi(e,t,n),Ge=i,qn=s,Ge!==null)if(qn)try{(Ge.nodeType===9?Ge.body:Ge.nodeName==="HTML"?Ge.ownerDocument.body:Ge).removeChild(n.stateNode),pe=!0}catch(a){Ee(n,t,a)}else try{Ge.removeChild(n.stateNode),pe=!0}catch(a){Ee(n,t,a)}break;case 18:Ge!==null&&(qn?(e=Ge,Kx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Vo(e)):Kx(Ge,n.stateNode));break;case 4:i=Ge,s=qn,Ge=n.stateNode.containerInfo,qn=!0,Gi(e,t,n),Ge=i,qn=s;break;case 0:case 11:case 14:case 15:Fa(2,n,t),Se||Fa(4,n,t),Gi(e,t,n);break;case 1:Se||(xn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&s1(n,t,i)),Gi(e,t,n);break;case 21:Gi(e,t,n);break;case 22:Se=(i=Se)||n.memoizedState!==null,Gi(e,t,n),Se=i;break;case 30:xn(n,t),Gi(e,t,n);break;case 7:Se||xn(n,t),Gi(e,t,n);break;default:Gi(e,t,n)}}function m1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Vo(e)}catch(n){Ee(t,t.return,n)}}}function g1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Vo(e)}catch(n){Ee(t,t.return,n)}}function mC(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ox),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ox),t;default:throw Error($(435,e.tag))}}function oh(e,t){var n=mC(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=wC.bind(null,e,i);i.then(s,s)}})}function Fn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Va(l.type)){Ge=l.stateNode,qn=!1;break t}break;case 5:Ge=l.stateNode,qn=!1;break t;case 3:case 4:Ge=l.stateNode.containerInfo,qn=!0;break t}l=l.return}if(Ge===null)throw Error($(160));p1(r,o,a),Ge=null,qn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_1(t,e,n),t=t.sibling}var ki=null;function _1(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Fn(t,e,n),Hn(e),s&4&&(Fa(3,e,e.return),Dc(3,e),Fa(5,e,e.return));break;case 1:Fn(t,e,n),Hn(e),s&512&&(Se||i===null||xn(i,i.return)),s&64&&pn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ki,Fn(t,e,n),Hn(e),s&512&&(Se||i===null||xn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(pn)e.stateNode=X1(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[Ac]||i[Sn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),En(i,t,n),i[Sn]=e,gn(i),t=i;break t;case"link":if(a=sS("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),En(i,t,n),s.head.appendChild(i);break;case"meta":if(a=sS("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),En(i,t,n),s.head.appendChild(i);break;default:throw Error($(468,t))}i[Sn]=e,gn(i),t=i}e.stateNode=t}else pn||V0(a,e.type,e.stateNode);else e.stateNode=iS(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||Se||t.parentNode.removeChild(t)):s.count--,n===null?pn||V0(a,e.type,e.stateNode):iS(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&bm(e,e.memoizedProps,i.memoizedProps);break;case 27:Fn(t,e,n),Hn(e),s&512&&(Se||i===null||xn(i,i.return)),i!==null&&s&4&&bm(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=ss,ss=!1,Fn(t,e,n),ss=a,Hn(e),s&512&&(Se||i===null||xn(i,i.return)),e.flags&32){t=e.stateNode;try{Lo(t,""),pe=!0}catch(u){Ee(e,e.return,u)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,bm(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Em=!0);break;case 6:if(Fn(t,e,n),Hn(e),s&4){if(e.stateNode===null)throw Error($(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,pe=!0}catch(u){Ee(e,e.return,u)}}break;case 3:if(pe=!1,Ch=null,a=ki,ki=vc(t.containerInfo),Fn(t,e,n),ki=a,Hn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Vo(t.containerInfo)}catch(u){Ee(e,e.return,u)}Em&&(Em=!1,v1(e)),pe=!1;break;case 4:s=ss,ss=pn,i=Hy(),a=ki,ki=vc(e.stateNode.containerInfo),Fn(t,e,n),Hn(e),ki=a,pe&&ql&&(Qh=!0),pe=i,ss=s;break;case 12:Fn(t,e,n),Hn(e);break;case 31:Fn(t,e,n),Hn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,oh(e,t)));break;case 13:Fn(t,e,n),Hn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Mf=li()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,oh(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=pn,l=Se,c=ss;pn=o||a,ss=c||a,Se=l||r,Fn(t,e,n),Se=l,ss=c,pn=o,Hn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||pn||Se||(t=r||Se,n=pn,i=Se,pn=a||pn,Se=t,ga(e,2),pn=n,Se=i),!a&&ss||T0(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,oh(e,n))));break;case 19:Fn(t,e,n),Hn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,oh(e,t)));break;case 30:s&512&&(Se||i===null||xn(i,i.return)),s=Hy(),a=ql,r=(n&335544064)===n,o=e.memoizedProps,ql=r&&Zs(o.default,o.update)!=="none",Fn(t,e,n),Hn(e),r&&i!==null&&pe&&(e.flags|=4),ql=a,pe=s;break;case 21:break;case 7:s&512&&(Se||i===null||xn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Fn(t,e,n),Hn(e)}}function Hn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(a1(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(Cg(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(wg(s))break;s=s.return}var r=i;if(n==null)throw Error($(160));switch(n.tag){case 27:var o=n.stateNode,l=Tm(e);Jh(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(Lo(c,""),n.flags&=-33);var u=Tm(e);Jh(e,u,c,r);break;case 3:case 4:var f=n.stateNode.containerInfo,h=Tm(e);v0(e,h,f,r);break;default:throw Error($(161))}}catch(p){Ee(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function v1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;v1(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Go=!0,t.reset(),Go=!1),e=e.sibling}}function io(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)y1(t,e),t=t.sibling;else u1(t,!1)}function y1(e,t){var n=e.alternate;if(n===null)y0(e,!1);else switch(e.tag){case 3:if(b0=as=!1,Ux(),io(t,e),!as&&!Qh){if(e=ls,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];q1(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),b0=!0}ls=null;break;case 5:io(t,e);break;case 4:i=as,as=!1,io(t,e),as&&(Qh=!0),as=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?y0(e,!1):io(t,e));break;case 30:i=as,s=Ux(),as=!1,io(t,e),as&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Vs(a,r),r=Vs(n.memoizedProps,r);var o=Zs(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Zn=0,t=Rg(e,n,t,r,o,a,!0),Zn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Io(e,e.memoizedProps.onUpdate),ls=s):s!==null&&(s.push.apply(s,ls),ls=s),as=(e.flags&32)!==0?!0:i;break;default:io(t,e)}}function rs(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)h1(e,t.alternate,t),t=t.sibling}function ga(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Fa(4,n,n.return),ga(n,i);break;case 1:xn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&s1(n,n.return,s),ga(n,i);break;case 27:(i&2)!==0&&eb(n.stateNode,n.type,n.memoizedProps);case 5:xn(n,n.return),n.tag!==5&&n.tag!==27||nc(n),ga(n,i);break;case 6:nc(n);break;case 26:xn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||Se||s.parentNode.removeChild(s),ga(n,i);break;case 22:n.memoizedState===null&&ga(n,i);break;case 30:xn(n,n.return),ga(n,i);break;case 7:xn(n,n.return);default:ga(n,i)}e=e.sibling}}function Vi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Vi(s,a,n),Dc(4,a);break;case 1:if(Vi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(u){Ee(i,i.return,u)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)fM(c[s],l)}catch(u){Ee(i,i.return,u)}}o&&r&64&&i1(a),os(a,a.return);break;case 27:(n&2)!==0&&r1(a);case 5:a.tag!==5&&a.tag!==27||Nx(a),Vi(s,a,n),o&&i===null&&r&4&&_0(a),os(a,a.return);break;case 6:Nx(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||pn||V0(vc(l.ownerDocument),a.type,l),Vi(s,a,n),o&&i===null&&r&4&&_0(a),os(a,a.return);break;case 12:Vi(s,a,n);break;case 31:Vi(s,a,n),o&&r&4&&m1(s,a);break;case 13:Vi(s,a,n),o&&r&4&&g1(s,a);break;case 22:a.memoizedState===null&&Vi(s,a,n),os(a,a.return);break;case 30:Vi(s,a,n),os(a,a.return);break;case 7:os(a,a.return);default:Vi(s,a,n)}t=t.sibling}}function Dg(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Cc(n))}function Ng(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Cc(e))}function Ei(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)x1(e,t,n,i),t=t.sibling;else s&&c1(t)}function x1(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Th(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ei(e,t,n,i),a&2048&&Dc(9,t);break;case 1:Ei(e,t,n,i);break;case 3:Ei(e,t,n,i),s&&b0&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Cc(a)));break;case 12:if(a&2048){Ei(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){Ee(t,t.return,c)}}else Ei(e,t,n,i);break;case 31:Ei(e,t,n,i);break;case 13:Ei(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&Th(o),r._visibility&2?Ei(e,t,n,i):ic(e,t)):(s&&o!==null&&o.memoizedState!==null&&Th(t),r._visibility&2?Ei(e,t,n,i):(r._visibility|=2,ao(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&Dg(o,t);break;case 24:Ei(e,t,n,i),a&2048&&Ng(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(ms(a.child,!0),ms(t.child,!0))),Ei(e,t,n,i);break;default:Ei(e,t,n,i)}}function ao(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:ao(a,r,o,l,s),Dc(8,r);break;case 23:break;case 22:var u=r.stateNode;r.memoizedState!==null?u._visibility&2?ao(a,r,o,l,s):ic(a,r):(u._visibility|=2,ao(a,r,o,l,s)),s&&c&2048&&Dg(r.alternate,r);break;case 24:ao(a,r,o,l,s),s&&c&2048&&Ng(r.alternate,r);break;default:ao(a,r,o,l,s)}t=t.sibling}}function ic(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:ic(n,i),s&2048&&Dg(i.alternate,i);break;case 24:ic(n,i),s&2048&&Ng(i.alternate,i);break;default:ic(n,i)}t=t.sibling}}var mr=8192;function fr(e,t,n){if(e.subtreeFlags&mr)for(e=e.child;e!==null;)S1(e,t,n),e=e.sibling}function S1(e,t,n){switch(e.tag){case 26:fr(e,t,n),e.flags&mr&&(e.memoizedState!==null?yR(n,ki,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&rS(n,e)));break;case 5:fr(e,t,n),e.flags&mr&&(e=e.stateNode,(t&335544128)===t&&rS(n,e));break;case 3:case 4:var i=ki;ki=vc(e.stateNode.containerInfo),fr(e,t,n),ki=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=mr,mr=16777216,fr(e,t,n),mr=i):fr(e,t,n));break;case 30:if((e.flags&mr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,ri===null&&(ri=new Map),ri.set(i,s)}fr(e,t,n);break;default:fr(e,t,n)}}function M1(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Fl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];mn=i,T1(i,e)}M1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)b1(e),e=e.sibling}function b1(e){switch(e.tag){case 0:case 11:case 15:Fl(e),e.flags&2048&&Fa(9,e,e.return);break;case 3:Fl(e);break;case 12:Fl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Eh(e)):Fl(e);break;default:Fl(e)}}function Eh(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];mn=i,T1(i,e)}M1(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Fa(8,t,t.return),Eh(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Eh(t));break;default:Eh(t)}e=e.sibling}}function T1(e,t){for(;mn!==null;){var n=mn;switch(n.tag){case 0:case 11:case 15:Fa(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Cc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,mn=i;else t:for(n=e;mn!==null;){i=mn;var s=i.sibling,a=i.return;if(d1(i),i===n){mn=null;break t}if(s!==null){s.return=a,mn=s;break t}mn=a}}}var gC={getCacheForType:function(e){var t=Mn(tn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Mn(tn).controller.signal}},_C=typeof WeakMap=="function"?WeakMap:Map,ge=0,Re=null,re=null,ue=0,be=0,ii=null,ba=!1,Yo=!1,Lg=!1,qs=0,Ke=0,Ha=0,Mr=0,$h=0,oi=0,Oo=0,sc=null,Yn=null,A0=!1,Mf=0,E1=0,tf=1/0,ef=null,La=null,Ve=0,Wi=null,Dr=null,ps=0,w0=0,C0=null,A1=null,wo=null,Co=null,Ro=null,ac=0,Ah=null;function hi(){return(ge&2)!==0&&ue!==0?ue&-ue:kt.T!==null?Og():DS()}function w1(){if(oi===0)if((ue&536870912)===0||ee){var e=Zu;Zu<<=1,(Zu&3932160)===0&&(Zu=262144),oi=e}else oi=536870912;return e=An.current,e!==null&&(e.flags|=32),oi}function Io(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=Z1(Vs(e.memoizedProps,n))),Co===null&&(Co=[]),Co.push(t.bind(null,i))}}function Jn(e,t,n){(e===Re&&(be===2||be===9)||e.cancelPendingCommit!==null)&&(Po(e,0),Ta(e,ue,oi,!1)),Ec(e,n),((ge&2)===0||e!==Re)&&(e===Re&&((ge&2)===0&&(Mr|=n),Ke===4&&Ta(e,ue,oi,!1)),_s(e))}function C1(e,t,n){if((ge&6)!==0)throw Error($(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Tc(e,t),s=i?xC(e,t):Am(e,t,!0),a=i;do{if(s===0){Yo&&!i&&Ta(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!vC(n)){s=Am(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=sc;var l=o.current.memoizedState.isDehydrated;if(l&&(Po(o,r).flags|=256),r=Am(o,r,!1),r!==2&&r!==6){if(Lg&&!l){o.errorRecoveryDisabledLanes|=a,Mr|=a,s=4;break t}a=Yn,Yn=s,a!==null&&(Yn===null?Yn=a:Yn.push.apply(Yn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Po(e,0),Ta(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error($(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ta(i,t,oi,!ba);break t;case 2:Yn=null;break;case 3:case 5:break;default:throw Error($(329))}if((t&62914560)===t&&(s=Mf+300-li(),10<s)){if(Ta(i,t,oi,!ba),lf(i,0,!0)!==0)break t;ps=t,i.timeoutHandle=Pg(Ix.bind(null,i,n,Yn,ef,A0,t,oi,Mr,Oo,ba,a,"Throttled",-0,0),s);break t}Ix(i,n,Yn,ef,A0,t,oi,Mr,Oo,ba,a,null,-0,0)}}break}while(!0);_s(e)}function Ix(e,t,n,i,s,a,r,o,l,c,u,f,h,p){e.timeoutHandle=-1;var m=t.subtreeFlags,M=(a&335544064)===a;if(f=null,(M||m&8192||(m&16785408)===16785408)&&(f={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:us},ri=null,S1(t,a,f),M&&(m=f,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(m.count++,m.waitingForViewTransition=!0,m=yc.bind(m),M.finished.then(m,m))),m=(a&62914560)===a?Mf-li():(a&4194048)===a?E1-li():0,m=xR(f,m),m!==null)){ps=a,e.cancelPendingCommit=m(zx.bind(null,e,t,a,n,i,s,r,o,l,c,u,f,null,h,p)),Ta(e,a,r,!c);return}zx(e,t,a,n,i,s,r,o,l,c,u,f)}function vC(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!fi(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ta(e,t,n,i){t=ES(e,t),t&=~$h,t&=~Mr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-ui(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&wS(e,n,t)}function bf(){return(ge&6)===0?(Nc(0,!1),!1):!0}function Ug(){if(re!==null){if(be===0)var e=re.return;else e=re,Bs=Ir=null,gg(e),To=null,fc=0,e=re;for(;e!==null;)n1(e.alternate,e),e=e.return;re=null}}function Po(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,HC(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ps=0,Ug(),Re=e,re=n=Fs(e.current,null),ue=t,be=0,ii=null,ba=!1,Yo=Tc(e,t),Lg=!1,Oo=oi=$h=Mr=Ha=Ke=0,Yn=sc=null,A0=!1,qs=ES(e,t),df(),n}function R1(e,t){Kt=null,kt.H=Yh,t===Wo||t===gf?(t=lx(),be=3):t===lg?(t=lx(),be=4):be=t===Tg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ii=t,re===null&&(Ke=1,Zh(e,Di(t,e.current)))}function D1(){var e=An.current;return e===null?!0:(ue&4194048)===ue?Un===null:(ue&62914560)===ue||(ue&536870912)!==0?e===Un:!1}function N1(){var e=kt.H;return kt.H=Yh,e===null?Yh:e}function L1(){var e=kt.A;return kt.A=gC,e}function nf(){Ke=4,ba||(ue&4194048)!==ue&&An.current!==null||(Yo=!0),(Ha&134217727)===0&&(Mr&134217727)===0||Re===null||Ta(Re,ue,oi,!1)}function Am(e,t,n){var i=ge;ge|=2;var s=N1(),a=L1();(Re!==e||ue!==t)&&(ef=null,Po(e,t)),t=!1;var r=Ke;t:do try{if(be!==0&&re!==null){var o=re,l=ii;switch(be){case 8:Ug(),r=6;break t;case 3:case 2:case 9:case 6:An.current===null&&(t=!0);var c=be;if(be=0,ii=null,yo(e,o,l,c),n&&Yo){r=0;break t}break;default:c=be,be=0,ii=null,yo(e,o,l,c)}}yC(),r=Ke;break}catch(u){R1(e,u)}while(!0);return t&&e.shellSuspendCounter++,Bs=Ir=null,ge=i,kt.H=s,kt.A=a,re===null&&(Re=null,ue=0,df()),r}function yC(){for(;re!==null;)U1(re)}function xC(e,t){var n=ge;ge|=2;var i=N1(),s=L1();Re!==e||ue!==t?(ef=null,tf=li()+500,Po(e,t)):Yo=Tc(e,t);t:do try{if(be!==0&&re!==null){t=re;var a=ii;e:switch(be){case 1:be=0,ii=null,yo(e,t,a,1);break;case 2:case 9:if(ox(a)){be=0,ii=null,Px(t);break}t=function(){be!==2&&be!==9||Re!==e||(be=7),_s(e)},a.then(t,t);break t;case 3:be=7;break t;case 4:be=5;break t;case 7:ox(a)?(be=0,ii=null,Px(t)):(be=0,ii=null,yo(e,t,a,7));break;case 5:var r=null;switch(re.tag){case 26:r=re.memoizedState;case 5:case 27:var o=re;if(r?sb(r):o.stateNode.complete){be=0,ii=null;var l=o.sibling;if(l!==null)re=l;else{var c=o.return;c!==null?(re=c,Tf(c)):re=null}break e}}be=0,ii=null,yo(e,t,a,5);break;case 6:be=0,ii=null,yo(e,t,a,6);break;case 8:Ug(),Ke=6;break t;default:throw Error($(462))}}SC();break}catch(u){R1(e,u)}while(!0);return Bs=Ir=null,kt.H=i,kt.A=s,ge=n,re!==null?0:(Re=null,ue=0,df(),Ke)}function SC(){for(;re!==null&&!BA();)U1(re)}function U1(e){var t=e1(e.alternate,e,qs);e.memoizedProps=e.pendingProps,t===null?Tf(e):re=t}function Px(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Tx(n,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=Tx(n,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:gg(t);var i=t;i===_n&&(ee?(Hh(i),i.tag===5&&i.stateNode!=null&&(Oe=i.stateNode)):(Hh(i),ee=!0));default:n1(n,t),t=re=iM(t,qs),t=e1(n,t,qs)}e.memoizedProps=e.pendingProps,t===null?Tf(e):re=t}function yo(e,t,n,i){Bs=Ir=null,gg(t),To=null,fc=0;var s=t.return;try{if(lC(e,s,t,n,ue)){Ke=1,Zh(e,Di(n,e.current)),re=null;return}}catch(a){if(s!==null)throw re=s,a;Ke=1,Zh(e,Di(n,e.current)),re=null;return}t.flags&32768?(ee||i===1?e=!0:Yo||(ue&536870912)!==0?e=!1:(ba=e=!0,(i===2||i===9||i===3||i===6)&&(i=An.current,i!==null&&i.tag===13&&(i.flags|=16384))),O1(t,e)):Tf(t)}function Tf(e){var t=e;do{if((t.flags&32768)!==0){O1(t,ba);return}e=t.return;var n=fC(t.alternate,t,qs);if(n!==null){re=n;return}if(t=t.sibling,t!==null){re=t;return}re=t=e}while(t!==null);Ke===0&&(Ke=5)}function O1(e,t){do{var n=dC(e.alternate,e);if(n!==null){n.flags&=32767,re=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){re=e;return}re=e=n}while(e!==null);Ke=6,re=null}function zx(e,t,n,i,s,a,r,o,l,c,u,f){e.cancelPendingCommit=null;do Ef();while(Ve!==0);if((ge&6)!==0)throw Error($(327));if(t!==null){if(t===e.current)throw Error($(177));e===Re&&(re=Re=null,ue=0),Dr=t,Wi=e,ps=n,C0=s,A1=i,MC(e,t,n,r,o,l,f)}}function MC(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(w0=o,o|=ng,ZA(e,n,o,i,s,a),Co=null,(n&335544064)===n?(Ro=Jw(e),i=10262):(Ro=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,CC(Ih,function(){return L0(),null})):(e.callbackNode=null,e.callbackPriority=0),jh=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=kt.T,kt.T=null,s=_e.p,_e.p=2,a=ge,ge|=4;try{pC(e,t,n)}finally{ge=a,_e.p=s,kt.T=i}}Ve=1,jh?wo=qC(r,e.containerInfo,Ro,R0,D0,TC,N0,L0,bC,null,null):(R0(),D0(),N0())}function bC(e){if(Ve!==0){var t=Wi.onRecoverableError;t(e,{componentStack:null})}}function TC(){Ve===3&&(Ve=0,y1(Dr,Wi),Ve=4)}function R0(){if(Ve===1){Ve=0;var e=Wi,t=Dr,n=ps,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=kt.T,kt.T=null;var s=_e.p;_e.p=2;var a=ge;ge|=4;try{ql=Qh=!1,_1(t,e,n),n=P0;var r=KS(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&ZS(o.ownerDocument.documentElement,o)){if(l!==null&&eg(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var f=o.ownerDocument||document,h=f&&f.defaultView||window;if(h.getSelection){var p=h.getSelection(),m=o.textContent.length,M=Math.min(l.start,m),_=l.end===void 0?M:Math.min(l.end,m);!p.extend&&M>_&&(r=_,_=M,M=r);var d=$y(o,M),v=$y(o,_);if(d&&v&&(p.rangeCount!==1||p.anchorNode!==d.node||p.anchorOffset!==d.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=f.createRange();y.setStart(d.node,d.offset),p.removeAllRanges(),M>_?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(f=[],p=o;p=p.parentNode;)p.nodeType===1&&f.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<f.length;o++){var x=f[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Go=!!I0,P0=I0=null}finally{ge=a,_e.p=s,kt.T=i}}e.current=t,Ve=2}}function D0(){if(Ve===2){Ve=0;var e=Wi,t=Dr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=kt.T,kt.T=null;var i=_e.p;_e.p=2;var s=ge;ge|=4;try{h1(e,t.alternate,t)}finally{ge=s,_e.p=i,kt.T=n}}Ve=3}}function N0(){if(Ve===4||Ve===3){Ve=0;var e=wo;wo=null,FA();var t=Wi,n=Dr,i=ps,s=A1,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Ve=5:(Ve=0,Dr=Wi=null,I1(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(La=null),K0(i),n=n.stateNode,ci&&typeof ci.onCommitFiberRoot=="function")try{ci.onCommitFiberRoot(bc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=kt.T,a=_e.p,_e.p=2,kt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{kt.T=n,_e.p=a}}if(s=Co,r=Ro,Ro=null,s!==null&&(Co=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(ps&3)!==0&&Ef(),_s(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===Ah?ac++:(ac=0,Ah=t):(ac=0,Ah=null),Nc(0,!1)}}function I1(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Cc(t)))}function Ef(){return wo!==null&&(wo.skipTransition(),wo=null),R0(),D0(),N0(),L0()}function L0(){if(Ve!==5)return!1;var e=Wi,t=w0;w0=0;var n=K0(ps),i=kt.T,s=_e.p;try{_e.p=32>n?32:n,kt.T=null,n=C0,C0=null;var a=Wi,r=ps;if(Ve=0,Dr=Wi=null,ps=0,(ge&6)!==0)throw Error($(331));var o=ge;if(ge|=4,b1(a.current),x1(a,a.current,r,n),ge=o,Nc(0,!1),ci&&typeof ci.onPostCommitFiberRoot=="function")try{ci.onPostCommitFiberRoot(bc,a)}catch{}return!0}finally{_e.p=s,kt.T=i,I1(e,t)}}function Bx(e,t,n){t=Di(n,t),t=h0(e.stateNode,t,2),e=Ra(e,t,2),e!==null&&(Ec(e,2),_s(e))}function Ee(e,t,n){if(e.tag===3)Bx(e,e,n);else for(;t!==null;){if(t.tag===3){Bx(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(La===null||!La.has(i))){e=Di(n,e),n=JM(2),i=Ra(t,n,2),i!==null&&(jM(n,i,t,e),Ec(i,2),_s(i));break}}t=t.return}}function wm(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new _C;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(Lg=!0,s.add(n),e=EC.bind(null,e,t,n),t.then(e,e))}function EC(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Re===e&&(ue&n)===n&&((Ke===4||Ke===3&&(ue&62914560)===ue&&300>li()-Mf)&&(ge&2)===0?Po(e,0):$h|=n,Oo===ue&&(Oo=0)),_s(e)}function P1(e,t){t===0&&(t=AS()),e=Or(e,t),e!==null&&(Ec(e,t),_s(e))}function AC(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),P1(e,n)}function wC(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error($(314))}i!==null&&i.delete(t),P1(e,n)}function CC(e,t){return Y0(e,t)}var zo=null,ro=null,U0=!1,sf=!1,Cm=!1,Ea=0;function _s(e){e!==ro&&e.next===null&&(ro===null?zo=ro=e:ro=ro.next=e),sf=!0,U0||(U0=!0,DC())}function Nc(e,t){if(!Cm&&sf){Cm=!0;do for(var n=!1,i=zo;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-ui(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Fx(i,a))}else a=ue,a=lf(i,i===Re?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Tc(i,a)||(n=!0,Fx(i,a));i=i.next}while(n);Cm=!1}}function RC(){z1()}function z1(){sf=U0=!1;var e=0;Ea!==0&&FC()&&(e=Ea);for(var t=li(),n=null,i=zo;i!==null;){var s=i.next,a=B1(i,t);a===0?(i.next=null,n===null?zo=s:n.next=s,s===null&&(ro=n)):(n=i,(e!==0||(a&3)!==0)&&(sf=!0)),i=s}Ve!==0&&Ve!==5||Nc(e,!1),Ea!==0&&(Ea=0)}function B1(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-ui(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=YA(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Re,n=ue,n=lf(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(be===2||be===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&rm(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Tc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&rm(i),K0(n)){case 2:case 8:n=bS;break;case 32:n=Ih;break;case 268435456:n=TS;break;default:n=Ih}return i=F1.bind(null,e),n=Y0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&rm(i),e.callbackPriority=2,e.callbackNode=null,2}function F1(e,t){if(Ve!==0&&Ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ef()&&e.callbackNode!==n)return null;var i=ue;return i=lf(e,e===Re?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(C1(e,i,t),B1(e,li()),e.callbackNode!=null&&e.callbackNode===n?F1.bind(null,e):null)}function Fx(e,t){if(Ef())return null;C1(e,t,!0)}function DC(){GC(function(){(ge&6)!==0?Y0(MS,RC):z1()})}function Og(){if(Ea===0){var e=Ar;e===0&&(e=Yu,Yu<<=1,(Yu&261888)===0&&(Yu=256)),Ea=e}return Ea}function Hx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ph(e)}function NC(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Hx((s[Qn]||null).action),r=i.submitter;r&&(t=(t=r[Qn]||null)?Hx(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new uf("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Ea!==0){var l=new FormData(s,r);c0(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),c0(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(lh=0;lh<Qm.length;lh++)ch=Qm[lh],Gx=ch.toLowerCase(),Vx=ch[0].toUpperCase()+ch.slice(1),qi(Gx,"on"+Vx);var ch,Gx,Vx,lh;qi(jS,"onAnimationEnd");qi(QS,"onAnimationIteration");qi($S,"onAnimationStart");qi("dblclick","onDoubleClick");qi("focusin","onFocus");qi("focusout","onBlur");qi(Vw,"onTransitionRun");qi(kw,"onTransitionStart");qi(Xw,"onTransitionCancel");qi(tM,"onTransitionEnd");No("onMouseEnter",["mouseout","mouseover"]);No("onMouseLeave",["mouseout","mouseover"]);No("onPointerEnter",["pointerout","pointerover"]);No("onPointerLeave",["pointerout","pointerover"]);Lr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Lr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Lr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Lr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Lr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Lr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),LC=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mc));function H1(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){zh(u)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){zh(u)}s.currentTarget=null,a=l}}}}function ae(e,t){var n=t[Py];n===void 0&&(n=t[Py]=new Set);var i=e+"__bubble";n.has(i)||(G1(t,e,2,!1),n.add(i))}function Rm(e,t,n){var i=0;t&&(i|=4),G1(n,e,i,t)}var uh="_reactListening"+Math.random().toString(36).slice(2);function Ig(e){if(!e[uh]){e[uh]=!0,LS.forEach(function(n){n!=="selectionchange"&&(LC.has(n)||Rm(n,!1,e),Rm(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[uh]||(t[uh]=!0,Rm("selectionchange",!1,t))}}function G1(e,t,n,i){switch(hb(t)){case 2:var s=TR;break;case 8:s=ER;break;default:s=Vg}n=s.bind(null,t,n,e),s=void 0,!Zm||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Dm(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=gr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}HS(function(){var c=a,u=j0(n),f=[];t:{var h=eM.get(e);if(h!==void 0){var p=uf,m=e;switch(e){case"keypress":if(gh(n)===0)break t;case"keydown":case"keyup":p=vw;break;case"focusin":m="focus",p=fm;break;case"focusout":m="blur",p=fm;break;case"beforeblur":case"afterblur":p=fm;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Xy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=rw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=bw;break;case jS:case QS:case $S:p=cw;break;case tM:p=Ew;break;case"scroll":case"scrollend":p=sw;break;case"wheel":p=ww;break;case"copy":case"cut":case"paste":p=hw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=qy;break;case"submit":p=Sw;break;case"toggle":case"beforetoggle":p=Rw}var M=(t&4)!==0,_=!M&&(e==="scroll"||e==="scrollend"),d=M?h!==null?h+"Capture":null:h;M=[];for(var v=c,y;v!==null;){var x=v;if(y=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||y===null||d===null||(x=oc(v,d),x!=null&&M.push(gc(v,x,y))),_)break;v=v.return}0<M.length&&(h=new p(h,m,null,n,u),f.push({event:h,listeners:M}))}}if((t&7)===0){t:{if(p=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",p&&n!==Ym&&(m=n.relatedTarget||n.fromElement)&&(gr(m)||m[ko]))break t;(h||p)&&(m=u.window===u?u:(p=u.ownerDocument)?p.defaultView||p.parentWindow:window,h?(p=n.relatedTarget||n.toElement,h=c,p=p?gr(p):null,p!==null&&(_=Mc(p),M=p.tag,p!==_||M!==5&&M!==27&&M!==6)&&(p=null)):(h=null,p=c),h!==p&&(M=Xy,x="onMouseLeave",d="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(M=qy,x="onPointerLeave",d="onPointerEnter",v="pointer"),_=h==null?m:Xl(h),y=p==null?m:Xl(p),m=new M(x,v+"leave",h,n,u),m.target=_,m.relatedTarget=y,x=null,gr(u)===c&&(M=new M(d,v+"enter",p,n,u),M.target=y,M.relatedTarget=_,x=M),_=x,M=h&&p?Im(h,p,UC):null,h!==null&&kx(f,m,h,M,!1),p!==null&&_!==null&&kx(f,_,p,M,!0)))}t:{if(h=c?Xl(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var A=Jy;else if(Ky(h))if(qS)A=Fw;else{A=zw;var E=Pw}else p=h.nodeName,!p||p.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&J0(c.elementType)&&(A=Jy):A=Bw;if(A&&(A=A(e,c))){WS(f,A,n,u);break t}E&&E(e,h,c)}switch(E=c?Xl(c):window,e){case"focusin":(Ky(E)||E.contentEditable==="true")&&(fo=E,Jm=c,Kl=null);break;case"focusout":Kl=Jm=fo=null;break;case"mousedown":jm=!0;break;case"contextmenu":case"mouseup":case"dragend":jm=!1,tx(f,n,u);break;case"selectionchange":if(Gw)break;case"keydown":case"keyup":tx(f,n,u)}var g;if(tg)t:{switch(e){case"compositionstart":var S="onCompositionStart";break t;case"compositionend":S="onCompositionEnd";break t;case"compositionupdate":S="onCompositionUpdate";break t}S=void 0}else ho?kS(e,n)&&(S="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(VS&&n.locale!=="ko"&&(ho||S!=="onCompositionStart"?S==="onCompositionEnd"&&ho&&(g=GS()):(Sa=u,Q0="value"in Sa?Sa.value:Sa.textContent,ho=!0)),E=af(c,S),0<E.length&&(S=new Wy(S,e,null,n,u),f.push({event:S,listeners:E}),g?S.data=g:(g=XS(n),g!==null&&(S.data=g)))),(g=Nw?Lw(e,n):Uw(e,n))&&(S=af(c,"onBeforeInput"),0<S.length&&(E=new Wy("onBeforeInput","beforeinput",null,n,u),f.push({event:E,listeners:S}),E.data=g)),NC(f,e,c,n,u)}H1(f,t)})}function gc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function af(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=oc(e,n),s!=null&&i.unshift(gc(e,s,a)),s=oc(e,t),s!=null&&i.push(gc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function UC(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function kx(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=oc(n,a),c!=null&&r.unshift(gc(n,c,l))):s||(c=oc(n,a),c!=null&&r.push(gc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var OC=/\r\n?/g,IC=/\u0000|\uFFFD/g;function Xx(e){return(typeof e=="string"?e:""+e).replace(OC,`
`).replace(IC,"")}function V1(e,t){return t=Xx(t),Xx(e)===t}function Te(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Lo(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Lo(e,""+i);else return;break;case"className":Ju(e,"class",i);break;case"tabIndex":Ju(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Ju(e,n,i);break;case"style":FS(e,i,a);return;case"data":if(t!=="object"){Ju(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ph(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&Te(e,t,"name",s.name,s,null),Te(e,t,"formEncType",s.formEncType,s,null),Te(e,t,"formMethod",s.formMethod,s,null),Te(e,t,"formTarget",s.formTarget,s,null)):(Te(e,t,"encType",s.encType,s,null),Te(e,t,"method",s.method,s,null),Te(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ph(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=us);return;case"onScroll":i!=null&&ae("scroll",e);return;case"onScrollEnd":i!=null&&ae("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error($(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error($(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=ph(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ae("beforetoggle",e),ae("toggle",e),dh(e,"popover",i);break;case"xlinkActuate":Is(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Is(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Is(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Is(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Is(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Is(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Is(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Is(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Is(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":dh(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=nw.get(n)||n,dh(e,n,i);else return}pe=!0}function O0(e,t,n,i,s,a){switch(n){case"style":FS(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error($(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error($(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Lo(e,i);else if(typeof i=="number"||typeof i=="bigint")Lo(e,""+i);else return;break;case"onScroll":i!=null&&ae("scroll",e);return;case"onScrollEnd":i!=null&&ae("scrollend",e);return;case"onClick":i!=null&&(e.onclick=us);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!US.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[Qn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}pe=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):dh(e,n,i)}return}pe=!0}function En(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ae("error",e),ae("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error($(137,t));default:Te(e,t,a,r,n,null)}}s&&Te(e,t,"srcSet",n.srcSet,n,null),i&&Te(e,t,"src",n.src,n,null);return;case"input":ae("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":s=u;break;case"type":r=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":a=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error($(137,t));break;default:Te(e,t,i,u,n,null)}}PS(e,a,o,l,c,r,s,!1);return;case"select":ae("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Te(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?So(e,!!i,t,!1):n!=null&&So(e,!!i,n,!0);return;case"textarea":ae("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error($(91));break;default:Te(e,t,r,o,n,null)}BS(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Te(e,t,l,i,n,null));return;case"dialog":ae("beforetoggle",e),ae("toggle",e),ae("cancel",e),ae("close",e);break;case"iframe":case"object":ae("load",e);break;case"video":case"audio":for(i=0;i<mc.length;i++)ae(mc[i],e);break;case"image":ae("error",e),ae("load",e);break;case"details":ae("toggle",e);break;case"embed":case"source":case"link":ae("error",e),ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error($(137,t));default:Te(e,t,c,i,n,null)}return;default:if(J0(t)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&O0(e,t,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Te(e,t,o,i,n,null))}var PC={};function zC(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,u=null;for(p in n){var f=n[p];if(n.hasOwnProperty(p)&&f!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=f;default:i.hasOwnProperty(p)||Te(e,t,p,null,i,f)}}for(var h in i){var p=i[h];if(f=n[h],i.hasOwnProperty(h)&&(p!=null||f!=null))switch(h){case"type":p!==f&&(pe=!0),a=p;break;case"name":p!==f&&(pe=!0),s=p;break;case"checked":p!==f&&(pe=!0),c=p;break;case"defaultChecked":p!==f&&(pe=!0),u=p;break;case"value":p!==f&&(pe=!0),r=p;break;case"defaultValue":p!==f&&(pe=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error($(137,t));break;default:p!==f&&Te(e,t,h,p,i,f)}}qm(e,r,o,l,c,u,a,s);return;case"select":p=r=o=h=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||Te(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(pe=!0),h=a;break;case"defaultValue":a!==l&&(pe=!0),o=a;break;case"multiple":a!==l&&(pe=!0),r=a;default:a!==l&&Te(e,t,s,a,i,l)}t=o,n=r,i=p,h!=null?So(e,!!n,h,!1):!!i!=!!n&&(t!=null?So(e,!!n,t,!0):So(e,!!n,n?[]:"",!1));return;case"textarea":p=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Te(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(pe=!0),h=s;break;case"defaultValue":s!==a&&(pe=!0),p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error($(91));break;default:s!==a&&Te(e,t,r,s,i,a)}zS(e,h,p);return;case"option":for(var m in n)h=n[m],n.hasOwnProperty(m)&&h!=null&&!i.hasOwnProperty(m)&&(m==="selected"?e.selected=!1:Te(e,t,m,null,i,h));for(l in i)h=i[l],p=n[l],i.hasOwnProperty(l)&&h!==p&&(h!=null||p!=null)&&(l==="selected"?(h!==p&&(pe=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol"):Te(e,t,l,h,i,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)h=n[M],n.hasOwnProperty(M)&&h!=null&&!i.hasOwnProperty(M)&&Te(e,t,M,null,i,h);for(c in i)if(h=i[c],p=n[c],i.hasOwnProperty(c)&&h!==p&&(h!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error($(137,t));break;default:Te(e,t,c,h,i,p)}return;default:if(J0(t)){for(var _ in n)h=n[_],n.hasOwnProperty(_)&&h!==void 0&&!i.hasOwnProperty(_)&&O0(e,t,_,void 0,i,h);for(u in i)h=i[u],p=n[u],!i.hasOwnProperty(u)||h===p||h===void 0&&p===void 0||O0(e,t,u,h,i,p);return}}for(var d in n)h=n[d],n.hasOwnProperty(d)&&h!=null&&!i.hasOwnProperty(d)&&Te(e,t,d,null,i,h);for(f in i)h=i[f],p=n[f],!i.hasOwnProperty(f)||h===p||h==null&&p==null||Te(e,t,f,h,i,p)}function Wx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function BC(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&Wx(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var u=l.transferSize,f=l.initiatorType;u&&Wx(f)&&(l=l.responseEnd,r+=u*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var I0=null,P0=null;function _c(e){return e.nodeType===9?e:e.ownerDocument}function qx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function k1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function X1(e,t,n,i){return n=_c(n).createElement(e),n[Sn]=i,n[Qn]=t,En(n,e,t),gn(n),n}function z0(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Nm=null;function FC(){var e=window.event;return e&&e.type==="popstate"?e===Nm?!1:(Nm=e,!0):(Nm=null,!1)}var Pg=typeof setTimeout=="function"?setTimeout:void 0,HC=typeof clearTimeout=="function"?clearTimeout:void 0,Yx=typeof Promise=="function"?Promise:void 0,Zx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Pg,GC=typeof queueMicrotask=="function"?queueMicrotask:typeof Yx<"u"?function(e){return Yx.resolve(null).then(e).catch(VC)}:Pg;function VC(e){setTimeout(function(){throw e})}function Va(e){return e==="head"}function Kx(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Vo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Um(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Um(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Ac]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Um(e.ownerDocument.body);n=s}while(n);Vo(t)}function Jx(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function W1(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function q1(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Y1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function B0(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Y1(t,n,e)}function kC(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Y1(t,n,e)}function XC(e){return e.documentElement.clientHeight}function WC(e){this.addEventListener("load",e),this.addEventListener("error",e)}function qC(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var h=c.defaultView,p=h.navigation&&h.navigation.transition,m=c.fonts.status;i();var M=[];if(m==="loaded"&&(XC(c),c.fonts.status==="loading"&&M.push(c.fonts.ready)),m=M.length,e!==null)for(var _=e.suspenseyImages,d=0,v=0;v<_.length;v++){var y=_[v];if(!y.complete){var x=y.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<h.innerHeight&&x.left<h.innerWidth){if(d+=ab(y),d>Rh){M.length=m;break}y=new Promise(WC.bind(y)),M.push(y)}}}if(0<M.length)return h=Promise.race([Promise.all(M),new Promise(function(A){return setTimeout(A,500)})]).then(s,s),(p?Promise.allSettled([p.finished,h]):h).then(a,a);if(s(),p)return p.finished.then(a,a);a()},types:n});c.__reactViewTransition=u;var f=[];return u.ready.then(function(){for(var h=c.documentElement.getAnimations({subtree:!0}),p=0;p<h.length;p++){var m=h[p],M=m.effect,_=M.pseudoElement;if(_!=null&&_.startsWith("::view-transition")){f.push(m),m=M.getKeyframes();for(var d=_=void 0,v=!0,y=0;y<m.length;y++){var x=m[y],A=x.width;if(_===void 0)_=A;else if(_!==A){v=!1;break}if(A=x.height,d===void 0)d=A;else if(d!==A){v=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}v&&_!==void 0&&d!==void 0&&(M.setKeyframes(m),v=getComputedStyle(M.target,M.pseudoElement),v.width!==_||v.height!==d)&&(v=m[0],v.width=_,v.height=d,v=m[m.length-1],v.width=_,v.height=d,M.setKeyframes(m))}}r()},function(h){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&l(h)}finally{i(),s(),r()}}),u.finished.finally(function(){for(var h=0;h<f.length;h++)f[h].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),o()}),u}catch{return i(),s(),r(),null}}function _r(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}_r.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:De({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};_r.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};_r.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Z1(e){return{name:e,group:new _r("group",e),imagePair:new _r("image-pair",e),old:new _r("old",e),new:new _r("new",e)}}function di(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}di.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(K1(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Bo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),jn(this._fragmentFiber.child,!1,YC,e,o,i)}this._eventListeners=a}};function YC(e,t,n,i){return rn(e).addEventListener(t,n,i),!1}di.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=K1(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Bo(s.optionsOrUseCapture),jn(this._fragmentFiber.child,!1,ZC,e,n,s),i.splice(t,1),a!==null&&a()}};function ZC(e,t,n,i){return rn(e).removeEventListener(t,n,i),!1}function Bo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function jx(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function K1(e,t,n,i){if(e.length===0)return-1;i=jx(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&jx(a.optionsOrUseCapture)===i)return s}return-1}di.prototype.dispatchEvent=function(e){var t=Nr(this._fragmentFiber);if(t===null)return!0;t=rn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Bo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Bo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};di.prototype.focus=function(e){jn(this._fragmentFiber.child,!0,J1,e,void 0,void 0)};function J1(e,t){return e.tag===6?!1:(e=rn(e),rR(e,t))}di.prototype.focusLast=function(e){var t=[];jn(this._fragmentFiber.child,!0,zg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!J1(t[n],e);n--);};function zg(e,t){return t.push(e),!1}di.prototype.blur=function(){var e=Nr(this._fragmentFiber);e!==null&&(e=rn(e),e=_c(e).activeElement,e!==null&&jn(this._fragmentFiber.child,!1,KC,e,void 0,void 0))};function KC(e,t){return e.tag===6?!1:(e=rn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}di.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),jn(this._fragmentFiber.child,!1,JC,e,void 0,void 0)};function JC(e,t){return e.tag===6||(e=rn(e),t.observe(e)),!1}di.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),jn(this._fragmentFiber.child,!1,jC,e,void 0,void 0);for(var n=t=0;n<Xi.length;n++){var i=Xi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Xi[t++]=i}Xi.length=t}};function jC(e,t){return e.tag===6||(e=rn(e),t.unobserve(e)),!1}var Xi=[],Lm=!1;function QC(e,t,n){Xi.push({fragmentInstance:e,observer:t,instance:n}),Lm||(Lm=!0,oR(function(){Lm=!1;var i=Xi;Xi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}di.prototype.getClientRects=function(){var e=[];return jn(this._fragmentFiber.child,!1,$C,e,void 0,void 0),e};function $C(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=rn(e),t.push.apply(t,e.getClientRects());return!1}di.prototype.getRootNode=function(e){var t=Nr(this._fragmentFiber);return t===null?this:rn(t).getRootNode(e)};di.prototype.compareDocumentPosition=function(e){var t=Nr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];jn(this._fragmentFiber.child,!1,zg,n,void 0,void 0);var i=rn(t);if(n.length===0){if(n=i,Dy(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=vS(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=rn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=rn(n[0]),s=rn(n[n.length-1]);var a=Dy(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||tR(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function tR(e,t,n,i,s){var a=gr(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=Nr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=Im(n,a,Ny),t===null?t=!1:(jn(t,!0,DA,a,n),a=oo,oo=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=Im(i,a,Ny),t===null?t=!1:(jn(t,!0,NA,a,i),a=oo,Om=oo=null,t=a!==null)),t):!1}function Qx(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}di.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error($(566));var t=[];jn(this._fragmentFiber.child,!1,zg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=vS(this._fragmentFiber);if(i=n?i[1]||i[0]||Nr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=rn(i),Qx(e,n);return}if(i=rn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=rn(s),Qx(s,n)):rn(s).scrollIntoView(e),i+=n?-1:1}};function eR(e,t){return e=rn(e),j1(e,t),!1}function j1(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Q1(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Bo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Xi.length;o++){var l=Xi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Xi[r++]=l)}Xi.length=r,a.observe(e)}),j1(e,t))}function nR(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Bo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?QC(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function F0(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":F0(n),cf(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function iR(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Ac])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Li(e.nextSibling),e===null)break}return null}function sR(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Li(e.nextSibling),e===null))return null;return e}function $1(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Li(e.nextSibling),e===null))return null;return e}function H0(e){return e.data==="$?"||e.data==="$~"}function Bg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function aR(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Li(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var G0=null;function $x(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Li(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function tS(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function rR(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function oR(e){Zx(function(){Zx(function(t){return e(t)})})}function tb(e,t,n){switch(t=_c(n),e){case"html":if(e=t.documentElement,!e)throw Error($(452));return e;case"head":if(e=t.head,!e)throw Error($(453));return e;case"body":if(e=t.body,!e)throw Error($(454));return e;default:throw Error($(451))}}function eb(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&Te(e,t,i,null,PC,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===us&&(e.onclick=null),cf(e)}function Um(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);cf(e)}var Ui=new Map,eS=new Set;function vc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Ks=_e.d;_e.d={f:lR,r:cR,D:uR,C:hR,L:fR,m:dR,X:mR,S:pR,M:gR};function lR(){var e=Ks.f(),t=bf();return e||t}function cR(e){var t=Xo(e);t!==null&&t.tag===5&&t.type==="form"?FM(t):Ks.r(e)}var Zo=typeof document>"u"?null:document;function nb(e,t,n){var i=Zo;if(i&&typeof t=="string"&&t){var s=Ri(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),eS.has(s)||(eS.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),En(t,"link",e),gn(t),i.head.appendChild(t)))}}function uR(e){Ks.D(e),nb("dns-prefetch",e,null)}function hR(e,t){Ks.C(e,t),nb("preconnect",e,t)}function fR(e,t,n){Ks.L(e,t,n);var i=Zo;if(i&&e&&t){var s='link[rel="preload"][as="'+Ri(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Ri(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Ri(n.imageSizes)+'"]')):s+='[href="'+Ri(e)+'"]';var a=s;switch(t){case"style":a=Fo(e);break;case"script":a=Ko(e)}if(!(Ui.has(a)||(e=De({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ui.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Lc(a))||t==="script"&&i.querySelector(Uc(a))))){var r=i.createElement("link");En(r,"link",e),t==="style"&&(r[Ph]=!0,r.onload=r.onerror=function(){NS(r)}),gn(r),i.head.appendChild(r)}}}function dR(e,t){Ks.m(e,t);var n=Zo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Ri(i)+'"][href="'+Ri(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Ko(e)}if(!Ui.has(a)&&(e=De({rel:"modulepreload",href:e},t),Ui.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Uc(a)))return}i=n.createElement("link"),En(i,"link",e),gn(i),n.head.appendChild(i)}}}function pR(e,t,n){Ks.S(e,t,n);var i=Zo;if(i&&e){var s=xo(i).hoistableStyles,a=Fo(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Lc(a)))o.loading=5;else{e=De({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ui.get(a))&&Fg(e,n);var l=r=i.createElement("link");gn(l),En(l,"link",e),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,wh(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function mR(e,t){Ks.X(e,t);var n=Zo;if(n&&e){var i=xo(n).hoistableScripts,s=Ko(e),a=i.get(s);a||(a=n.querySelector(Uc(s)),a||(e=De({src:e,async:!0},t),(t=Ui.get(s))&&Hg(e,t),a=n.createElement("script"),gn(a),En(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function gR(e,t){Ks.M(e,t);var n=Zo;if(n&&e){var i=xo(n).hoistableScripts,s=Ko(e),a=i.get(s);a||(a=n.querySelector(Uc(s)),a||(e=De({src:e,async:!0,type:"module"},t),(t=Ui.get(s))&&Hg(e,t),a=n.createElement("script"),gn(a),En(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function nS(e,t,n,i){var s=(s=Aa.current)?vc(s):null;if(!s)throw Error($(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Fo(n.href),t=xo(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Fo(n.href);var a=xo(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Lc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Ui.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ui.set(e,a)),_R(s,e,a,r.state))),t&&i===null)throw Error($(528,""));return r}if(t&&i!==null)throw Error($(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ko(n),t=xo(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error($(444,e))}}function Fo(e){return'href="'+Ri(e)+'"'}function Lc(e){return'link[rel="stylesheet"]['+e+"]"}function ib(e){return De({},e,{"data-precedence":e.precedence,precedence:null})}function _R(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Ph]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Ph]=!0,t.onload=t.onerror=NS.bind(null,t),En(t,"link",n),gn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Ko(e){return'[src="'+Ri(e)+'"]'}function Uc(e){return"script[async]"+e}function iS(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ri(n.href)+'"]');if(i)return t.instance=i,gn(i),i;var s=De({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),gn(i),En(i,"style",s),wh(i,n.precedence,e),t.instance=i;case"stylesheet":s=Fo(n.href);var a=e.querySelector(Lc(s));if(a)return t.state.loading|=4,t.instance=a,gn(a),a;i=ib(n),(s=Ui.get(s))&&Fg(i,s),a=(e.ownerDocument||e).createElement("link"),gn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),En(a,"link",i),t.state.loading|=4,wh(a,n.precedence,e),t.instance=a;case"script":return a=Ko(n.src),(s=e.querySelector(Uc(a)))?(t.instance=s,gn(s),s):(i=n,(s=Ui.get(a))&&(i=De({},n),Hg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),gn(s),En(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error($(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,wh(i,n.precedence,e));return t.instance}function wh(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Fg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Hg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ch=null;function sS(e,t,n){if(Ch===null){var i=new Map,s=Ch=new Map;s.set(n,i)}else s=Ch,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Ac]||a[Sn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function V0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function vR(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function aS(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function sb(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ab(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function rS(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=ab(t),e.suspenseyImages.push(t)),e=SR.bind(e),t.decode().then(e,e))}function yR(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Fo(i.href),a=t.querySelector(Lc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=yc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,gn(a);return}a=t.ownerDocument||t,i=ib(i),(s=Ui.get(s))&&Fg(i,s),a=a.createElement("link"),gn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),En(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=yc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Rh=0;function xR(e,t){return e.stylesheets&&e.count===0&&Dh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Dh(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&Rh===0&&(Rh=62500*BC());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Dh(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>Rh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function rb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Dh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function yc(){this.count--,rb(this)}function SR(){this.imgCount--,rb(this)}var rf=null;function Dh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,rf=new Map,t.forEach(MR,e),rf=null,yc.call(e))}function MR(e,t){if(!(t.state.loading&4)){var n=rf.get(e);if(n)var i=n.get(null);else{n=new Map,rf.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=yc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Ho={$$typeof:cs,Provider:null,Consumer:null,_currentValue:vr,_currentValue2:vr,_threadCount:0};function bR(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=om(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=om(0),this.hiddenUpdates=om(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function ob(e,t,n,i,s,a,r,o,l,c,u,f){return e=new bR(e,t,n,r,l,c,u,f,o),t=1,a===!0&&(t|=24),a=Kn(3,null,null,t),e.current=a,a.stateNode=e,t=rg(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},cg(a),e}function lb(e){return e?(e=go,e):go}function cb(e,t,n,i,s,a){s=lb(s),i.context===null?i.context=s:i.pendingContext=s,i=Ca(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Ra(e,i,t),n!==null&&(Jn(n,e,t),jl(n,e,t))}function oS(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Gg(e,t){oS(e,t),(e=e.alternate)&&oS(e,t)}function ub(e){if(e.tag===13||e.tag===31){var t=Or(e,67108864);t!==null&&Jn(t,e,67108864),Gg(e,67108864)}}function lS(e){if(e.tag===13||e.tag===31){var t=hi();t=Z0(t);var n=Or(e,t);n!==null&&Jn(n,e,t),Gg(e,t)}}var Go=!0;function TR(e,t,n,i){var s=kt.T;kt.T=null;var a=_e.p;try{_e.p=2,Vg(e,t,n,i)}finally{_e.p=a,kt.T=s}}function ER(e,t,n,i){var s=kt.T;kt.T=null;var a=_e.p;try{_e.p=8,Vg(e,t,n,i)}finally{_e.p=a,kt.T=s}}function Vg(e,t,n,i){if(Go){var s=k0(i);if(s===null)Dm(e,t,i,of,n),cS(e,i);else if(wR(s,e,t,n,i))i.stopPropagation();else if(cS(e,i),t&4&&-1<AR.indexOf(e)){for(;s!==null;){var a=Xo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=dr(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-ui(r);o.entanglements[1]|=l,r&=~l}_s(a),(ge&6)===0&&(tf=li()+500,Nc(0,!1))}}break;case 31:case 13:o=Or(a,2),o!==null&&Jn(o,a,2),bf(),Gg(a,2)}if(a=k0(i),a===null&&Dm(e,t,i,of,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Dm(e,t,i,null,n)}}function k0(e){return e=j0(e),kg(e)}var of=null;function kg(e){if(of=null,e=gr(e),e!==null){var t=Mc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=mS(t),e!==null)return e;e=null}else if(n===31){if(e=gS(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return of=e,null}function hb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(HA()){case MS:return 2;case bS:return 8;case Ih:case GA:return 32;case TS:return 268435456;default:return 32}default:return 32}}var X0=!1,Ua=null,Oa=null,Ia=null,xc=new Map,Sc=new Map,ya=[],AR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function cS(e,t){switch(e){case"focusin":case"focusout":Ua=null;break;case"dragenter":case"dragleave":Oa=null;break;case"mouseover":case"mouseout":Ia=null;break;case"pointerover":case"pointerout":xc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sc.delete(t.pointerId)}}function Hl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Xo(t),t!==null&&ub(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function wR(e,t,n,i,s){switch(t){case"focusin":return Ua=Hl(Ua,e,t,n,i,s),!0;case"dragenter":return Oa=Hl(Oa,e,t,n,i,s),!0;case"mouseover":return Ia=Hl(Ia,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return xc.set(a,Hl(xc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Sc.set(a,Hl(Sc.get(a)||null,e,t,n,i,s)),!0}return!1}function fb(e){var t=gr(e.target);if(t!==null){var n=Mc(t);if(n!==null){if(t=n.tag,t===13){if(t=mS(n),t!==null){e.blockedOn=t,Iy(e.priority,function(){lS(n)});return}}else if(t===31){if(t=gS(n),t!==null){e.blockedOn=t,Iy(e.priority,function(){lS(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Nh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=k0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Ym=i,n.target.dispatchEvent(i),Ym=null}else return t=Xo(n),t!==null&&ub(t),e.blockedOn=n,!1;t.shift()}return!0}function uS(e,t,n){Nh(e)&&n.delete(t)}function CR(){X0=!1,Ua!==null&&Nh(Ua)&&(Ua=null),Oa!==null&&Nh(Oa)&&(Oa=null),Ia!==null&&Nh(Ia)&&(Ia=null),xc.forEach(uS),Sc.forEach(uS)}function hh(e,t){e.blockedOn===t&&(e.blockedOn=null,X0||(X0=!0,on.unstable_scheduleCallback(on.unstable_NormalPriority,CR)))}var fh=null;function hS(e){fh!==e&&(fh=e,on.unstable_scheduleCallback(on.unstable_NormalPriority,function(){fh===e&&(fh=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(kg(i||n)===null)continue;break}var a=Xo(n);a!==null&&(e.splice(t,3),t-=3,c0(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Vo(e){function t(l){return hh(l,e)}Ua!==null&&hh(Ua,e),Oa!==null&&hh(Oa,e),Ia!==null&&hh(Ia,e),xc.forEach(t),Sc.forEach(t);for(var n=0;n<ya.length;n++){var i=ya[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ya.length&&(n=ya[0],n.blockedOn===null);)fb(n),n.blockedOn===null&&ya.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[Qn]||null;if(typeof a=="function")r||hS(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[Qn]||null)o=r.formAction;else if(kg(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),hS(n)}}}function db(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function Xg(e){this._internalRoot=e}Af.prototype.render=Xg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error($(409));var n=t.current,i=hi();cb(n,i,e,t,null,null)};Af.prototype.unmount=Xg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;cb(e.current,2,null,e,null,null),bf(),t[ko]=null}};function Af(e){this._internalRoot=e}Af.prototype.unstable_scheduleHydration=function(e){if(e){var t=DS();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ya.length&&t!==0&&t<ya[n].priority;n++);ya.splice(n,0,e),n===0&&fb(e)}};var fS=dS.version;if(fS!=="19.3.1")throw Error($(527,fS,"19.3.1"));_e.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error($(188)):(e=Object.keys(e).join(","),Error($(268,e)));return e=RA(t),e=e!==null?_S(e):null,e=e===null?null:e.stateNode,e};var RR={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:kt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Gl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Gl.isDisabled&&Gl.supportsFiber))try{bc=Gl.inject(RR),ci=Gl}catch{}var Gl;wf.createRoot=function(e,t){if(!pS(e))throw Error($(299));var n=!1,i="",s=YM,a=ZM,r=KM;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=ob(e,1,!1,null,null,n,i,null,s,a,r,db),e[ko]=t.current,Ig(e),new Xg(t)};wf.hydrateRoot=function(e,t,n){if(!pS(e))throw Error($(299));var i=!1,s="",a=YM,r=ZM,o=KM,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=ob(e,1,!0,t,n??null,i,s,l,a,r,o,db),t.context=lb(null),n=t.current,i=hi(),i=Z0(i),s=Ca(i),s.callback=null,Ra(n,s,i),n=i,t.current.lanes=n,Ec(t,n),_s(t),e[ko]=t.current,Ig(e),new Af(t)};wf.version="19.3.1"});var _b=ha((FO,gb)=>{"use strict";function mb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mb)}catch(e){console.error(e)}}mb(),gb.exports=pb()});var Et=Jv(Gu(),1),YE=Jv(_b(),1);var ke=Uint8Array,pi=Uint16Array,t_=Int32Array,Df=new ke([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Nf=new ke([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Zg=new ke([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),bb=function(e,t){for(var n=new pi(31),i=0;i<31;++i)n[i]=t+=1<<e[i-1];for(var s=new t_(n[30]),i=1;i<30;++i)for(var a=n[i];a<n[i+1];++a)s[a]=a-n[i]<<5|i;return{b:n,r:s}},Tb=bb(Df,2),Eb=Tb.b,Kg=Tb.r;Eb[28]=258,Kg[258]=28;var Ab=bb(Nf,0),DR=Ab.b,vb=Ab.r,Jg=new pi(32768);for(ve=0;ve<32768;++ve)Js=(ve&43690)>>1|(ve&21845)<<1,Js=(Js&52428)>>2|(Js&13107)<<2,Js=(Js&61680)>>4|(Js&3855)<<4,Jg[ve]=((Js&65280)>>8|(Js&255)<<8)>>1;var Js,ve,ys=(function(e,t,n){for(var i=e.length,s=0,a=new pi(t);s<i;++s)e[s]&&++a[e[s]-1];var r=new pi(t);for(s=1;s<t;++s)r[s]=r[s-1]+a[s-1]<<1;var o;if(n){o=new pi(1<<t);var l=15-t;for(s=0;s<i;++s)if(e[s])for(var c=s<<4|e[s],u=t-e[s],f=r[e[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Jg[f]>>l]=c}else for(o=new pi(i),s=0;s<i;++s)e[s]&&(o[s]=Jg[r[e[s]-1]++]>>15-e[s]);return o}),Xa=new ke(288);for(ve=0;ve<144;++ve)Xa[ve]=8;var ve;for(ve=144;ve<256;++ve)Xa[ve]=9;var ve;for(ve=256;ve<280;++ve)Xa[ve]=7;var ve;for(ve=280;ve<288;++ve)Xa[ve]=8;var ve,zc=new ke(32);for(ve=0;ve<32;++ve)zc[ve]=5;var ve,NR=ys(Xa,9,0),LR=ys(Xa,9,1),UR=ys(zc,5,0),OR=ys(zc,5,1),Wg=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},Yi=function(e,t,n){var i=t/8|0;return(e[i]|e[i+1]<<8)>>(t&7)&n},qg=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},e_=function(e){return(e+7)/8|0},Bc=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new ke(e.subarray(t,n))};var IR=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],vn=function(e,t,n){var i=new Error(t||IR[e]);if(i.code=e,Error.captureStackTrace&&Error.captureStackTrace(i,vn),!n)throw i;return i},PR=function(e,t,n,i){var s=e.length,a=i?i.length:0,r=s*8,o=!n,l=t.i,c=o||l!=2,u=t.f||0,f=t.p||0,h=t.b||0,p=t.l,m=t.d,M=t.m,_=t.n;if(!s||u&&!p)return o?new ke(0):n.subarray(0,t.b||0);o&&(n=new ke(s*3));var d=function(It){var qt=n.length;if(It>qt){var te=new ke(Math.max(qt*2,It));te.set(n),n=te}};do{if(!p){u=Yi(e,f,1);var v=Yi(e,f+1,3);if(f+=3,v)if(v==1)p=LR,m=OR,M=9,_=5;else if(v==2){var E=Yi(e,f,31)+257,g=Yi(e,f+10,15)+4,S=E+Yi(e,f+5,31)+1;f+=14;for(var L=new ke(S),w=new ke(19),C=0;C<g;++C)w[Zg[C]]=Yi(e,f+C*3,7);f+=g*3;for(var D=Wg(w),N=(1<<D)-1,P=ys(w,D,1),C=0;C<S;){var B=P[Yi(e,f,N)];f+=B&15;var y=B>>4;if(y<16)L[C++]=y;else{var k=0,z=0;for(y==16?(z=3+Yi(e,f,3),f+=2,k=L[C-1]):y==17?(z=3+Yi(e,f,7),f+=3):y==18&&(z=11+Yi(e,f,127),f+=7);z--;)L[C++]=k}}var q=L.subarray(0,E),H=L.subarray(E);M=Wg(q),_=Wg(H),p=ys(q,M,1),m=ys(H,_,1)}else vn(1);else{var y=e_(f)+4,x=e[y-4]|e[y-3]<<8,A=y+x;if(A>s){l&&vn(0);break}c&&d(h+x),n.set(e.subarray(y,Math.min(A,y+n.length-h)),h),t.b=h+=x,t.p=f=A*8,t.f=u;continue}if(f>r){l&&vn(0);break}}c&&d(h+131072);for(var K=(1<<M)-1,et=(1<<_)-1,lt=f;;lt=f){var k=p[qg(e,f)&K],At=k>>4;if(f+=k&15,f>r){l&&vn(0);break}if(k||vn(2),At<256)n[h++]=At;else if(At==256){lt=f,p=null;break}else{var W=At-254;if(At>264){var C=At-257,nt=Df[C];W=Yi(e,f,(1<<nt)-1)+Eb[C],f+=nt}var xt=m[qg(e,f)&et],Nt=xt>>4;xt||vn(3),f+=xt&15;var H=DR[Nt];if(Nt>3){var nt=Nf[Nt];H+=qg(e,f)&(1<<nt)-1,f+=nt}if(f>r){l&&vn(0);break}c&&d(h+131072);var ht=h+W;if(h<H){var Ot=a-H,xe=Math.min(H,ht);for(Ot+h<0&&vn(3);h<xe;++h)n[h]=i[Ot+h]}for(;h<ht;++h)n[h]=n[h-H]}}t.l=p,t.p=lt,t.b=h,t.f=u,p&&(u=1,t.m=M,t.d=m,t.n=_)}while(!u&&(c||h<n.length));return h!=n.length&&o?Bc(n,0,h):n.subarray(0,h)},js=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8},Oc=function(e,t,n){n<<=t&7;var i=t/8|0;e[i]|=n,e[i+1]|=n>>8,e[i+2]|=n>>16},Yg=function(e,t){for(var n=[],i=0;i<e.length;++i)e[i]&&n.push({s:i,f:e[i]});var s=n.length,a=n.slice();if(s<=1){var r=s&&n[0].s,o=new ke(r+1);return o[r]=1,{t:o,l:1}}n.sort(function(E,g){return E.f-g.f}),n.push({s:-1,f:25001});var l=n[0],c=n[1],u=0,f=1,h=2;for(n[0]={s:-1,f:l.f+c.f,l,r:c};f!=s-1;)l=n[n[u].f<n[h].f?u++:h++],c=n[u!=f&&n[u].f<n[h].f?u++:h++],n[f++]={s:-1,f:l.f+c.f,l,r:c};for(var p=a[0].s,i=1;i<s;++i)a[i].s>p&&(p=a[i].s);var m=new pi(p+1),M=jg(n[f-1],m,0);if(M>t){var i=0,_=0,d=M-t,v=1<<d;for(a.sort(function(g,S){return m[S.s]-m[g.s]||g.f-S.f});i<s;++i){var y=a[i].s;if(m[y]>t)_+=v-(1<<M-m[y]),m[y]=t;else break}for(_>>=d;_>0;){var x=a[i].s;m[x]<t?_-=1<<t-m[x]++-1:++i}for(;i>=0&&_;--i){var A=a[i].s;m[A]==t&&(--m[A],++_)}M=t}return{t:new ke(m),l:M}},jg=function(e,t,n){return e.s==-1?Math.max(jg(e.l,t,n+1),jg(e.r,t,n+1)):t[e.s]=n},yb=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new pi(++t),i=0,s=e[0],a=1,r=function(l){n[i++]=l},o=1;o<=t;++o)if(e[o]==s&&o!=t)++a;else{if(!s&&a>2){for(;a>138;a-=138)r(32754);a>2&&(r(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(r(s),--a;a>6;a-=6)r(8304);a>2&&(r(a-3<<5|8208),a=0)}for(;a--;)r(s);a=1,s=e[o]}return{c:n.subarray(0,i),n:t}},Ic=function(e,t){for(var n=0,i=0;i<t.length;++i)n+=e[i]*t[i];return n},wb=function(e,t,n){var i=n.length,s=e_(t+2);e[s]=i,e[s+1]=i>>8,e[s+2]=e[s]^255,e[s+3]=e[s+1]^255;for(var a=0;a<i;++a)e[s+a+4]=n[a];return(s+4+i)*8},xb=function(e,t,n,i,s,a,r,o,l,c,u){js(t,u++,n),++s[256];for(var f=Yg(s,15),h=f.t,p=f.l,m=Yg(a,15),M=m.t,_=m.l,d=yb(h),v=d.c,y=d.n,x=yb(M),A=x.c,E=x.n,g=new pi(19),S=0;S<v.length;++S)++g[v[S]&31];for(var S=0;S<A.length;++S)++g[A[S]&31];for(var L=Yg(g,7),w=L.t,C=L.l,D=19;D>4&&!w[Zg[D-1]];--D);var N=c+5<<3,P=Ic(s,Xa)+Ic(a,zc)+r,B=Ic(s,h)+Ic(a,M)+r+14+3*D+Ic(g,w)+2*g[16]+3*g[17]+7*g[18];if(l>=0&&N<=P&&N<=B)return wb(t,u,e.subarray(l,l+c));var k,z,q,H;if(js(t,u,1+(B<P)),u+=2,B<P){k=ys(h,p,0),z=h,q=ys(M,_,0),H=M;var K=ys(w,C,0);js(t,u,y-257),js(t,u+5,E-1),js(t,u+10,D-4),u+=14;for(var S=0;S<D;++S)js(t,u+3*S,w[Zg[S]]);u+=3*D;for(var et=[v,A],lt=0;lt<2;++lt)for(var At=et[lt],S=0;S<At.length;++S){var W=At[S]&31;js(t,u,K[W]),u+=w[W],W>15&&(js(t,u,At[S]>>5&127),u+=At[S]>>12)}}else k=NR,z=Xa,q=UR,H=zc;for(var S=0;S<o;++S){var nt=i[S];if(nt>255){var W=nt>>18&31;Oc(t,u,k[W+257]),u+=z[W+257],W>7&&(js(t,u,nt>>23&31),u+=Df[W]);var xt=nt&31;Oc(t,u,q[xt]),u+=H[xt],xt>3&&(Oc(t,u,nt>>5&8191),u+=Nf[xt])}else Oc(t,u,k[nt]),u+=z[nt]}return Oc(t,u,k[256]),u+z[256]},zR=new t_([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),BR=new ke(0),FR=function(e,t,n,i,s,a){var r=a.z==null?e.length:a.z,o=new ke(i+r+5*(1+Math.ceil(r/7e3))+s),l=o.subarray(i,o.length-s),c=a.l,u=(a.r||0)&7,f=a.w||0;if(t){u&&(l[0]=a.r>>3);for(var h=zR[t-1],p=h>>13,m=h&8191,M=(1<<n)-1,_=a.p||new pi(32768),d=a.h||new pi(M+1),v=Math.ceil(n/3),y=2*v,x=function(ct){return(e[ct]^e[ct+1]<<v^e[ct+2]<<y)&M},A=new t_(25e3),E=new pi(288),g=new pi(32),S=0,L=0,w=a.i||0,C=0,D=f;w+2<r;++w){var N=x(w),P=w&32767,B=d[N];if(_[P]=B,d[N]=P,f<=w){var k=r-w;if((S>7e3||C>24576)&&(k>423||!c)){u=xb(e,l,0,A,E,g,L,C,D,w-D,u),C=S=L=0,D=w;for(var z=0;z<286;++z)E[z]=0;for(var z=0;z<30;++z)g[z]=0}var q=2,H=0,K=m,et=P-B&32767;if(k>2&&N==x(w-et))for(var lt=Math.min(p,k)-1,At=Math.min(32767,w),W=Math.min(258,k);et<=At&&--K&&P!=B;){if(e[w+q]==e[w+q-et]){for(var nt=0;nt<W&&e[w+nt]==e[w+nt-et];++nt);if(nt>q){if(q=nt,H=et,nt>lt)break;for(var xt=Math.min(et,nt-2),Nt=0,z=0;z<xt;++z){var ht=w-et+z&32767,Ot=_[ht],xe=ht-Ot&32767;xe>Nt&&(Nt=xe,B=ht)}}}P=B,B=_[P],et+=P-B&32767}if(H){A[C++]=268435456|Kg[q]<<18|vb[H];var It=Kg[q]&31,qt=vb[H]&31;L+=Df[It]+Nf[qt],++E[257+It],++g[qt],f=w+q,++S}else A[C++]=e[w],++E[e[w]]}}for(w=Math.max(w,f);w<r;++w)A[C++]=e[w],++E[e[w]];u=xb(e,l,c,A,E,g,L,C,D,w-D,u),c||(a.r=u&7|l[u/8|0]<<3,u-=7,a.h=d,a.p=_,a.i=w)}else{for(var te=Math.max(r,f+c),w=f;w<te;w+=65535){var tt=w+65535;tt>=r&&(l[u/8|0]=c,tt=r),u=wb(l,u+1,e.subarray(w,tt))}a.i=r}return Bc(o,0,i+e_(u)+s)},HR=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,i=9;--i;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),GR=function(){var e=-1;return{p:function(t){for(var n=e,i=0;i<t.length;++i)n=HR[n&255^t[i]]^n>>>8;e=n},d:function(){return~e}}};var VR=function(e,t,n,i,s){if(!s&&(s={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),r=new ke(a.length+e.length);r.set(a),r.set(e,a.length),e=r,s.w=a.length}return FR(e,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,i,s)},n_=function(e,t){var n={};for(var i in e)n[i]=e[i];for(var i in t)n[i]=t[i];return n};var vs=function(e,t){return e[t]|e[t+1]<<8},Oi=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Pc=function(e,t){return Oi(e,t)+Oi(e,t+4)*4294967296},ln=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},ka=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256};function kR(e,t){return VR(e,t||{},0,0)}function XR(e,t){return PR(e,{i:2},t&&t.out,t&&t.dictionary)}var Cb=function(e,t,n,i){for(var s in e){var a=e[s],r=t+s,o=i;Array.isArray(a)&&(o=n_(i,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[r]=[a,o]:(n[r+="/"]=[new ke(0),o],Cb(a,r,n,i))}},Sb=typeof TextEncoder<"u"&&new TextEncoder,Qg=typeof TextDecoder<"u"&&new TextDecoder,WR=0;try{Qg.decode(BR,{stream:!0}),WR=1}catch{}var qR=function(e){for(var t="",n=0;;){var i=e[n++],s=(i>127)+(i>223)+(i>239);if(n+s>e.length)return{s:t,r:Bc(e,n-1)};s?s==3?(i=((i&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?t+=String.fromCharCode((i&31)<<6|e[n++]&63):t+=String.fromCharCode((i&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(i)}};function Cf(e,t){if(t){for(var n=new ke(e.length),i=0;i<e.length;++i)n[i]=e.charCodeAt(i);return n}if(Sb)return Sb.encode(e);for(var s=e.length,a=new ke(e.length+(e.length>>1)),r=0,o=function(u){a[r++]=u},i=0;i<s;++i){if(r+5>a.length){var l=new ke(r+8+(s-i<<1));l.set(a),a=l}var c=e.charCodeAt(i);c<128||t?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++i)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return Bc(a,0,r)}function Rf(e,t){if(t){for(var n="",i=0;i<e.length;i+=16384)n+=String.fromCharCode.apply(null,e.subarray(i,i+16384));return n}else{if(Qg)return Qg.decode(e);var s=qR(e),a=s.s,n=s.r;return n.length&&vn(8),a}}var YR=function(e,t){return t+30+vs(e,t+26)+vs(e,t+28)},ZR=function(e,t,n){return t?Rf(e):n?n(e):Rf(e,!0)},KR=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)},JR=function(e,t,n){var i=vs(e,t+28),s=vs(e,t+30),a=ZR(e.subarray(t+46,t+46+i),vs(e,t+8)&2048,n),r=t+46+i,o=jR(e,r,s,Oi(e,t+20),Oi(e,t+24),Oi(e,t+42)),l=o[0],c=o[1],u=o[2];return[vs(e,t+10),KR(Oi(e,t+12)),l,c,a,r+s+vs(e,t+32),Oi(e,t+38),u]},jR=function(e,t,n,i,s,a){var r=i==4294967295,o=s==4294967295,l=a==4294967295,c=t+n,u=r+o+l;if(u){for(;t+4<c;t+=4+vs(e,t+2))if(vs(e,t)==1)return[r?Pc(e,t+4+8*o):i,o?Pc(e,t+4):s,l?Pc(e,t+4+8*(o+r)):a,1]}return[i,s,a,0]},Rb=function(e){var t=0;if(e)for(var n in e){var i=e[n].length;t+=i+4}return t>65535&&vn(9),t},$g=function(e,t,n){return Math.max(e,t,n)>4294967295?n<0?20:28:0},Mb=function(e,t,n,i,s,a,r,o){var l=i.length,c=o&&o.length,u=n.extra,f=n.size;u&&u[1]&&vn(9),ln(e,t,r>=0?33639248:67324752),t+=4,r>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=s&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var h=new Date(n.mtime==null?Date.now():n.mtime),p=h.getFullYear()-1980;if((p<0||p>119)&&vn(10),ln(e,t,p<<25|h.getMonth()+1<<21|h.getDate()<<16|h.getHours()<<11|h.getMinutes()<<5|h.getSeconds()>>1),t+=4,a>=0){var m=$g(f,a,r);if(m){var M=new ke(m-4);u=n_(u||{},{1:M}),ka(M,0,f),ka(M,8,a),r>=0&&(ka(M,16,r),r=4294967295),f=a=4294967295}ln(e,t,n.crc),ln(e,t+4,a),ln(e,t+8,f)}ln(e,t+12,l),ln(e,t+14,Rb(u)),t+=16,r>=0&&(ln(e,t,c),ln(e,t+6,n.attrs),ln(e,t+10,r),t+=14),e.set(i,t),t+=l;for(var _ in u){var d=u[_],v=d.length;ln(e,t,+_),ln(e,t+2,v),e.set(d,t+4),t+=4+v}return c&&(e.set(o,t),t+=c),t},QR=function(e,t){return e>65535||t>4294967295?98:22},$R=function(e,t,n,i,s,a){(i>65535||a>4294967295)&&(ln(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,ka(e,t+24,i),ka(e,t+32,i),ka(e,t+40,s),ka(e,t+48,a),ln(e,t+56,117853008),ka(e,t+64,t+n),e[t+72]=1,i=65535,s=a=4294967295,t+=76),ln(e,t,101010256),ln(e,t+8,i),ln(e,t+10,i),ln(e,t+12,s),ln(e,t+16,a)};function Db(e,t){t||(t={});var n=Object.create(null),i=[];Cb(e,"",n,t);var s=0,a=0;for(var r in n){var o=n[r],l=o[0],c=o[1],u=c.level==0?0:8,f=Cf(r),h=f.length,p=c.comment,m=p&&Cf(p),M=m?m.length:0,_=Rb(c.extra);h>65535&&vn(11),M>65535&&vn(15);var d=u?kR(l,c):l,v=d.length,y=GR();y.p(l),i.push(n_(c,{size:l.length,crc:y.d(),c:d,f,m,u:h!=r.length||m&&p.length!=M,o:s,compression:u}));var x=30+h+_+$g(l.length,v,-1)+v;a+=x+46+h+_+$g(l.length,v,s)+M,s+=x}for(var A=new ke(a+QR(i.length,s)),E=s,g=a-s,S=0;S<i.length;++S){var f=i[S];A.set(f.c,Mb(A,f.o,f,f.f,f.u,f.c.length,-1)),s=Mb(A,s,f,f.f,f.u,f.c.length,f.o,f.m)}return $R(A,s,0,i.length,g,E),A}function Nb(e,t){for(var n=Object.create(null),i=e.length,s=i-22;Oi(e,s)!=101010256;--s)(s<0||i-s>65558)&&vn(13);var a=vs(e,s+8),r=Oi(e,s+16);if(Oi(e,s-20)==117853008){var o=Pc(e,s-12);Oi(e,o)==101075792&&(a=Oi(e,o+32),r=Pc(e,o+48))}if(!a)return n;for(var l=t&&t.filter,c=t&&t.filenameDecoder,u=0;u<a;++u){var f=JR(e,r,c),h=f[0],p=f[1],m=f[2],M=f[3],_=f[4],d=f[5],v=f[6],y=f[7],x=YR(e,y);r=d,(r>i||x+m>i||h==8&&M>m*1032)&&vn(13),(!l||l({name:_,compression:h,mtime:p,attrs:v,size:m,originalSize:M}))&&(h?h==8?n[_]=XR(e.subarray(x,x+m),{out:new ke(M)}):vn(14,"unknown compression type "+h):n[_]=Bc(e,x,x+m))}return n}var cn=Math.PI/180,Lb=.0098,Lf=9.81,i_=[-1/480,1/60,-1/7.5,1];function Ub(e,t,n=Lb,i=i_){let s=-n*i[0],a=t.reduce((o,l,c)=>o+l*i[c]**2,e*s**2),r=e*Lf*s;return{travel:s,inertia:a,torque:r,acceleration:r/a}}function s_(e,t=!0){let n=t?.03:0,i=t?.045:0,s=Math.hypot(30-n,i),a=Math.atan2(i,30-n)+(e===1?42.5:132.5)*cn,r=42.4264;function o(v,y){let x=a+v-e*y;return[s*Math.cos(x)-r*Math.sin(e*y),s*Math.sin(x)-r*Math.cos(y)]}let l=-.85*cn,c=1.15*cn,[u,f]=o(0,l),[h,p]=o(5*cn,c),m=Math.atan2(p-f,h-u)-Math.PI/2,M=u*Math.cos(m)+f*Math.sin(m),_=Math.hypot(u,f)-e*n;function d(v){let y=m+e*v,x=(M+r*Math.sin(y))/s,A=Math.sqrt(1-x*x),E=r*Math.cos(y)*e/s;return{x:y-Math.acos(x)-a+Math.round((a-y+Math.acos(x))/(2*Math.PI))*2*Math.PI,slope:e+E/A,curvature:-r*Math.sin(y)/(s*A)+x*E*E/A**3}}return{side:e,start:l,end:c,point:o,face:d,lockRadius:_,radius:n,sx:u,sy:f,ex:h,ey:p,beta:m}}var t3=[s_(1),s_(-1)],Jo={mass:.25,amplitude:3,Q:2e3,dt:.001,side:1,inertias:[12e-5,42e-6,26e-6,5e-6],bob:.994,anchor:12e-6,drag:0,height:1.5};function Fc(e={}){let t={...Jo,...e};if(![t.mass,t.Q,t.bob,t.drag,t.anchor,t.dt,t.height,t.amplitude,...t.inertias].every(Number.isFinite)||t.mass<0||t.bob<=0||t.anchor<0||t.drag<0||t.drag>=1||t.Q<=0||t.dt<=0||t.dt>.001||t.height<=0||t.inertias.length!==4||t.inertias.some(i=>i<=0)||![1,-1].includes(t.side)||t.amplitude<.85||t.amplitude>3.5)throw Error("\uC785\uB825 \uBC94\uC704 \uC624\uB958");let n={t:0,a:-t.side*t.amplitude*cn,v:0,x:0,w:0,side:t.side,mode:"lock",beats:0,loss:0,work:0,peak:t.amplitude,minimum:1/0,stop:"",step:0};return{p:t,s:n}}function e3(e){let t=.006586906666666667+.2*(e.bob**2+8e-4)+e.anchor,n=(.00994+.2*e.bob)*Lf,i=Ub(e.mass,e.inertias);return{I:t,K:n,c:Math.sqrt(t*n)/e.Q,J:i.inertia,T:i.torque*(1-e.drag),travel:i.travel}}function Ob(e,t,n=()=>{},i=1/0){let{p:s,s:a}=e,r=e3(s),{I:o,K:l,c,J:u,T:f}=r,h=a.t+t,p=s.tol??1e-8;for(;!a.stop&&a.t<h&&a.beats<i;){let E=function(C){let D=d,N=0;for(let H=0;H<10;H++){let K=_+C*D/2,et=-l*Math.sin(K)-c*D,lt=et/o;if(y){let{slope:W,curvature:nt}=M.face(K);lt=(et+W*(f-u*nt*D*D))/(o+u*W*W),N=f-u*(W*lt+nt*D*D)}let At=d+C*lt/2;if(Math.abs(At-D)<1e-15){D=At;break}if(H===9)throw Error("\uC911\uC810 \uC218\uB834 \uC2E4\uD328 "+a.t);D=At}let P=_+C*D,B=2*D-d,k=y?M.face(P):null,z=k?v+k.x:x?a.x+C*(a.w+C*f/(2*u)):a.x,q=k?k.slope*B:x?a.w+C*f/u:a.w;return{a:P,b:B,x:z,w:q,reaction:N,loss:c*D*D*C}},m=a.side,M=t3[m===1?0:1],_=m*a.a,d=m*a.v,v=a.beats*6*cn,y=a.mode==="push",x=a.mode==="chase"||a.mode==="drop",A=o*d*d/2+2*l*Math.sin(_/2)**2,g=Math.min(s.dt,h-a.t),S=E(g),L="",w;if(a.mode==="lock"&&S.a>=M.start&&S.b>0?(L="unlock",w=C=>C.a-M.start):a.mode==="chase"&&S.x>=v+M.face(S.a).x?(L="catch",w=C=>C.x-v-M.face(C.a).x):y&&S.a>=M.end?(L="release",w=C=>C.a-M.end):a.mode==="drop"&&S.x>=(a.beats+1)*6*cn?(L="lock",w=C=>C.x-(a.beats+1)*6*cn):d<0&&S.b>=0&&(L="peak",w=C=>C.b),L){let C=0,D=g;for(;D-C>p/100;){let N=(C+D)/2;w(E(N))>=0?D=N:C=N}g=D,S=E(g)}if(y&&S.b<=0){a.stop="\uCDA9\uACA9\uBA74\uC5D0\uC11C \uC5ED\uC804";break}if(y&&S.reaction<0){a.stop="\uC811\uCD09 \uBC18\uB825 \uC18C\uBA78";break}if(y&&(a.work+=o*S.b*S.b/2+2*l*Math.sin(S.a/2)**2-A+S.loss,a.minimum=Math.min(a.minimum,S.reaction)),a.a=m*S.a,a.v=m*S.b,a.t+=g,a.x=S.x,a.w=S.w,a.loss+=S.loss,a.step++,L==="unlock"&&(a.mode="chase",a.work=0),L==="catch"){let{slope:C}=M.face(S.a),D=o*S.b**2/2+u*S.w**2/2,N=(o*S.b+u*C*S.w)/(o+u*C**2);a.v=m*N,a.w=C*N,a.loss+=D-o*N**2/2-u*a.w**2/2,a.work+=o*(N**2-S.b**2)/2,a.mode="push"}L==="release"&&(a.mode="drop"),L==="lock"&&(a.margin=Math.min(S.a+M.start,3.5*cn-S.a),a.margin<=0?a.stop="\uD3EC\uCC29 \uC2E4\uD328":(a.loss+=u*S.w*S.w/2,a.w=0,a.beats++,a.x=a.beats*6*cn,a.side=-m,a.mode="lock")),L==="peak"&&(a.peak=Math.abs(S.a)/cn),Math.abs(a.a)>3.5*cn&&(a.stop="\uC6D0\uD638 \uBC94\uC704 \uCD08\uACFC"),a.mode==="chase"&&S.a>M.end&&(a.stop="\uCDA9\uACA9\uBA74 \uC774\uD0C8"),a.mode==="chase"&&S.b<=0&&(a.stop="\uAE30\uB3D9 \uC2E4\uD328"),a.x*r.travel>=s.height&&(a.stop="\uB099\uD558 \uD55C\uACC4"),L&&n(L,a)}return a}function Ib(e){return[-e,-e/60,-e/720]}function Pb(e,t=[2e-7,6e-7,4e-7]){let[n,i,s,a]=e;return[n,i+t[1]+t[2]/144,s,a+t[0]]}function zb(e){return i_.map(t=>t*e.x)}var nr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ir={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_T=0,G_=1,vT=2;var Eu=1,yT=2,Tl=3,sr=0,Xn=1,Cs=2,Wr=0,El=1,V_=2,k_=3,X_=4,xT=5;var qr=100,ST=101,MT=102,bT=103,TT=104,ET=200,AT=201,wT=202,CT=203,W_=204,q_=205,RT=206,DT=207,NT=208,LT=209,UT=210,OT=211,IT=212,PT=213,zT=214,ld=0,cd=1,ud=2,hl=3,hd=4,fd=5,dd=6,pd=7,Y_=0,BT=1,FT=2,Rs=0,Z_=1,K_=2,J_=3,j_=4,Q_=5,$_=6,tv=7;var ev=300,oa=301,ar=302,Au=303,wu=304,md=1e3,Ms=1001,gd=1002,We=1003,Wd=1004;var nv=1005;var kn=1006,HT=1007;var Yr=1008;var ei=1009,iv=1010,sv=1011,Al=1012,qd=1013,$i=1014,Bi=1015,ts=1016,Yd=1017,Zd=1018,Zr=1020,av=35902,rv=35899,ov=1021,lv=1022,es=1023,Es=1026,Ds=1027,cv=1028,Kd=1029,rr=1030,Jd=1031;var jd=1033,Cu=33776,Ru=33777,Du=33778,Nu=33779,Qd=35840,$d=35841,tp=35842,ep=35843,np=36196,ip=37492,sp=37496,ap=37488,rp=37489,Lu=37490,op=37491,lp=37808,cp=37809,up=37810,hp=37811,fp=37812,dp=37813,pp=37814,mp=37815,gp=37816,_p=37817,vp=37818,yp=37819,xp=37820,Sp=37821,Mp=36492,bp=36494,Tp=36495,Ep=36283,Ap=36284,Uu=36285,wp=36286;var Kc=2300,_d=2301,rd=2302,D_=2303,N_=2400,L_=2401,U_=2402;var GT=3200;var Cp=0,VT=1,la="",_i="srgb",Jc="srgb-linear",jc="linear",Me="srgb";var od=7680;var kT=519,XT=512,WT=513,qT=514,uv=515,YT=516,ZT=517,hv=518,fv=519,KT=35044;var dv="300 es",Pi=2e3,fl=2001;function n3(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var i3={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(i3.Float16Array=Float16Array);function s3(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function JT(){let e=Qc("canvas");return e.style.display="block",e}var Bb={},dl=null;function pv(...e){let t="THREE."+e.shift();dl?dl("log",t,...e):console.log(t,...e)}function jT(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ht(...e){e=jT(e);let t="THREE."+e.shift();if(dl)dl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ft(...e){e=jT(e);let t="THREE."+e.shift();if(dl)dl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bs(...e){let t=e.join(" ");t in Bb||(Bb[t]=!0,Ht(...e))}function QT(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var $T={[ld]:ld,[ud]:dd,[hd]:hd,[hl]:fd,[cd]:cd,[dd]:ud,[pd]:pd,[fd]:hl},Qi=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fb=1234567,Wc=Math.PI/180,pl=180/Math.PI;function Kr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[e&255]+On[e>>8&255]+On[e>>16&255]+On[e>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[n&63|128]+On[n>>8&255]+"-"+On[n>>16&255]+On[n>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function jt(e,t,n){return Math.max(t,Math.min(n,e))}function mv(e,t){return(e%t+t)%t}function a3(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function r3(e,t,n){return e!==t?(n-e)/(t-e):0}function qc(e,t,n){return(1-n)*e+n*t}function o3(e,t,n,i){return qc(e,t,1-Math.exp(-n*i))}function l3(e,t=1){return t-Math.abs(mv(e,t*2)-t)}function c3(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function u3(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function h3(e,t){return e+Math.floor(Math.random()*(t-e+1))}function f3(e,t){return e+Math.random()*(t-e)}function d3(e){return e*(.5-Math.random())}function p3(e){e!==void 0&&(Fb=e);let t=Fb+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function m3(e){return e*Wc}function g3(e){return e*pl}function _3(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function v3(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Ou(e){return Math.pow(2,Math.floor(Math.log2(e)))}function y3(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),u=r((t+i)/2),f=a((t-i)/2),h=r((t-i)/2),p=a((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":e.set(o*u,l*f,l*h,o*c);break;case"YZY":e.set(l*h,o*u,l*f,o*c);break;case"ZXZ":e.set(l*f,l*h,o*u,o*c);break;case"XZX":e.set(o*u,l*m,l*p,o*c);break;case"YXY":e.set(l*p,o*u,l*m,o*c);break;case"ZYZ":e.set(l*m,l*p,o*u,o*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gv(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tE(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=gv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function eE(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=gv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var _v={DEG2RAD:Wc,RAD2DEG:pl,generateUUID:Kr,clamp:jt,euclideanModulo:mv,mapLinear:a3,inverseLerp:r3,lerp:qc,damp:o3,pingpong:l3,smoothstep:c3,smootherstep:u3,randInt:h3,randFloat:f3,randFloatSpread:d3,seededRandom:p3,degToRad:m3,radToDeg:g3,isPowerOfTwo:_3,ceilPowerOfTwo:v3,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:y3,normalize:eE,denormalize:tE},rt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=jt(this.x,t.x,n.x),this.y=jt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=jt(this.x,t,n),this.y=jt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=a[r+0],p=a[r+1],m=a[r+2],M=a[r+3];if(f!==M||l!==h||c!==p||u!==m){let _=l*h+c*p+u*m+f*M;_<0&&(h=-h,p=-p,m=-m,M=-M,_=-_);let d=1-o;if(_<.9995){let v=Math.acos(_),y=Math.sin(v);d=Math.sin(d*v)/y,o=Math.sin(o*v)/y,l=l*d+h*o,c=c*d+p*o,u=u*d+m*o,f=f*d+M*o}else{l=l*d+h*o,c=c*d+p*o,u=u*d+m*o,f=f*d+M*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=a[r],h=a[r+1],p=a[r+2],m=a[r+3];return t[n]=o*m+u*f+l*p-c*h,t[n+1]=l*m+u*h+c*f-o*p,t[n+2]=c*m+u*p+o*h-l*f,t[n+3]=u*m-o*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(a/2),h=l(i/2),p=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"YXZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"ZXY":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"ZYX":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"YZX":this._x=h*u*f+c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f-h*p*m;break;case"XZY":this._x=h*u*f-c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f+h*p*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],u=n[6],f=n[10],h=i+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Hb.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Hb.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),u=2*(o*n-a*s),f=2*(a*i-r*n);return this.x=n+l*c+r*f-o*u,this.y=i+l*u+o*c-a*f,this.z=s+l*f+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=jt(this.x,t.x,n.x),this.y=jt(this.y,t.y,n.y),this.z=jt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=jt(this.x,t,n),this.y=jt(this.y,t,n),this.z=jt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return a_.copy(this).projectOnVector(t),this.sub(a_)}reflect(t){return this.sub(a_.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},a_=new F,Hb=new xi,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],m=i[8],M=s[0],_=s[3],d=s[6],v=s[1],y=s[4],x=s[7],A=s[2],E=s[5],g=s[8];return a[0]=r*M+o*v+l*A,a[3]=r*_+o*y+l*E,a[6]=r*d+o*x+l*g,a[1]=c*M+u*v+f*A,a[4]=c*_+u*y+f*E,a[7]=c*d+u*x+f*g,a[2]=h*M+p*v+m*A,a[5]=h*_+p*y+m*E,a[8]=h*d+p*x+m*g,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*r*u-n*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*r-o*c,h=o*l-u*a,p=c*a-r*l,m=n*f+i*h+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=f*M,t[1]=(s*c-u*i)*M,t[2]=(o*i-s*r)*M,t[3]=h*M,t[4]=(u*n-s*l)*M,t[5]=(s*a-o*n)*M,t[6]=p*M,t[7]=(i*l-c*n)*M,t[8]=(r*n-i*a)*M,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(r_.makeScale(t,n)),this}rotate(t){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(r_.makeRotation(-t)),this}translate(t,n){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(r_.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},r_=new Wt,Gb=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vb=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x3(){let e={enabled:!0,workingColorSpace:Jc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Me&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Me&&(s.r=ul(s.r),s.g=ul(s.g),s.b=ul(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===la?jc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Jc]:{primaries:t,whitePoint:i,transfer:jc,toXYZ:Gb,fromXYZ:Vb,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Gb,fromXYZ:Vb,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),e}var he=x3();function sa(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ul(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var jo,vd=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{jo===void 0&&(jo=Qc("canvas")),jo.width=t.width,jo.height=t.height;let s=jo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=jo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Qc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=sa(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(sa(n[i]/255)*255):n[i]=sa(n[i]);return{data:n,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},S3=0,ml=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S3++}),this.uuid=Kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(o_(s[r].image)):a.push(o_(s[r]))}else a=o_(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function o_(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?vd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var M3=0,l_=new F,$n=class e extends Qi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Ms,s=Ms,a=kn,r=Yr,o=es,l=ei,c=e.DEFAULT_ANISOTROPY,u=la){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M3++}),this.uuid=Kr(),this.name="",this.source=new ml(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(l_).x}get height(){return this.source.getSize(l_).y}get depth(){return this.source.getSize(l_).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ht(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ht(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ev)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case md:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case gd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case md:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case gd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=ev;$n.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let n=jt(t.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],m=l[9],M=l[2],_=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(m-_)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(m+_)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,x=(p+1)/2,A=(d+1)/2,E=(u+h)/4,g=(f+M)/4,S=(m+_)/4;return y>x&&y>A?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=E/i,a=g/i):x>A?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=E/s,a=S/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=g/a,s=S/a),this.set(i,s,a,n),this}let v=Math.sqrt((_-m)*(_-m)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(_-m)/v,this.y=(f-M)/v,this.z=(h-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=jt(this.x,t.x,n.x),this.y=jt(this.y,t.y,n.y),this.z=jt(this.z,t.z,n.z),this.w=jt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=jt(this.x,t,n),this.y=jt(this.y,t,n),this.z=jt(this.z,t,n),this.w=jt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yd=class extends Qi{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Pe(0,0,t,n),this.scissorTest=!1,this.viewport=new Pe(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new $n({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new ml(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends yd{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},$c=class extends $n{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xd=class extends $n{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,a,r,o,l,c,u,f,h,p,m,M,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,u,f,h,p,m,M,_)}set(t,n,i,s,a,r,o,l,c,u,f,h,p,m,M,_){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=a,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=m,d[11]=M,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Qo.setFromMatrixColumn(t,0).length(),a=1/Qo.setFromMatrixColumn(t,1).length(),r=1/Qo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let h=r*u,p=r*f,m=o*u,M=o*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=p+m*c,n[5]=h-M*c,n[9]=-o*l,n[2]=M-h*c,n[6]=m+p*c,n[10]=r*l}else if(t.order==="YXZ"){let h=l*u,p=l*f,m=c*u,M=c*f;n[0]=h+M*o,n[4]=m*o-p,n[8]=r*c,n[1]=r*f,n[5]=r*u,n[9]=-o,n[2]=p*o-m,n[6]=M+h*o,n[10]=r*l}else if(t.order==="ZXY"){let h=l*u,p=l*f,m=c*u,M=c*f;n[0]=h-M*o,n[4]=-r*f,n[8]=m+p*o,n[1]=p+m*o,n[5]=r*u,n[9]=M-h*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let h=r*u,p=r*f,m=o*u,M=o*f;n[0]=l*u,n[4]=m*c-p,n[8]=h*c+M,n[1]=l*f,n[5]=M*c+h,n[9]=p*c-m,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let h=r*l,p=r*c,m=o*l,M=o*c;n[0]=l*u,n[4]=M-h*f,n[8]=m*f+p,n[1]=f,n[5]=r*u,n[9]=-o*u,n[2]=-c*u,n[6]=p*f+m,n[10]=h-M*f}else if(t.order==="XZY"){let h=r*l,p=r*c,m=o*l,M=o*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=h*f+M,n[5]=r*u,n[9]=p*f-m,n[2]=m*f-p,n[6]=o*u,n[10]=M*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b3,t,T3)}lookAt(t,n,i){let s=this.elements;return mi.subVectors(t,n),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Wa.crossVectors(i,mi),Wa.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Wa.crossVectors(i,mi)),Wa.normalize(),Uf.crossVectors(mi,Wa),s[0]=Wa.x,s[4]=Uf.x,s[8]=mi.x,s[1]=Wa.y,s[5]=Uf.y,s[9]=mi.y,s[2]=Wa.z,s[6]=Uf.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],m=i[2],M=i[6],_=i[10],d=i[14],v=i[3],y=i[7],x=i[11],A=i[15],E=s[0],g=s[4],S=s[8],L=s[12],w=s[1],C=s[5],D=s[9],N=s[13],P=s[2],B=s[6],k=s[10],z=s[14],q=s[3],H=s[7],K=s[11],et=s[15];return a[0]=r*E+o*w+l*P+c*q,a[4]=r*g+o*C+l*B+c*H,a[8]=r*S+o*D+l*k+c*K,a[12]=r*L+o*N+l*z+c*et,a[1]=u*E+f*w+h*P+p*q,a[5]=u*g+f*C+h*B+p*H,a[9]=u*S+f*D+h*k+p*K,a[13]=u*L+f*N+h*z+p*et,a[2]=m*E+M*w+_*P+d*q,a[6]=m*g+M*C+_*B+d*H,a[10]=m*S+M*D+_*k+d*K,a[14]=m*L+M*N+_*z+d*et,a[3]=v*E+y*w+x*P+A*q,a[7]=v*g+y*C+x*B+A*H,a[11]=v*S+y*D+x*k+A*K,a[15]=v*L+y*N+x*z+A*et,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],m=t[3],M=t[7],_=t[11],d=t[15],v=l*p-c*h,y=o*p-c*f,x=o*h-l*f,A=r*p-c*u,E=r*h-l*u,g=r*f-o*u;return n*(M*v-_*y+d*x)-i*(m*v-_*A+d*E)+s*(m*y-M*A+d*g)-a*(m*x-M*E+_*g)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return n*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],m=t[12],M=t[13],_=t[14],d=t[15],v=n*o-i*r,y=n*l-s*r,x=n*c-a*r,A=i*l-s*o,E=i*c-a*o,g=s*c-a*l,S=u*M-f*m,L=u*_-h*m,w=u*d-p*m,C=f*_-h*M,D=f*d-p*M,N=h*d-p*_,P=v*N-y*D+x*C+A*w-E*L+g*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(o*N-l*D+c*C)*B,t[1]=(s*D-i*N-a*C)*B,t[2]=(M*g-_*E+d*A)*B,t[3]=(h*E-f*g-p*A)*B,t[4]=(l*w-r*N-c*L)*B,t[5]=(n*N-s*w+a*L)*B,t[6]=(_*x-m*g-d*y)*B,t[7]=(u*g-h*x+p*y)*B,t[8]=(r*D-o*w+c*S)*B,t[9]=(i*w-n*D-a*S)*B,t[10]=(m*E-M*x+d*v)*B,t[11]=(f*x-u*E-p*v)*B,t[12]=(o*L-r*C-l*S)*B,t[13]=(n*C-i*L+s*S)*B,t[14]=(M*y-m*A-_*v)*B,t[15]=(u*A-f*y+h*v)*B,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,u=r+r,f=o+o,h=a*c,p=a*u,m=a*f,M=r*u,_=r*f,d=o*f,v=l*c,y=l*u,x=l*f,A=i.x,E=i.y,g=i.z;return s[0]=(1-(M+d))*A,s[1]=(p+x)*A,s[2]=(m-y)*A,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(h+d))*E,s[6]=(_+v)*E,s[7]=0,s[8]=(m+y)*g,s[9]=(_-v)*g,s[10]=(1-(h+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Qo.set(s[0],s[1],s[2]).length(),o=Qo.set(s[4],s[5],s[6]).length(),l=Qo.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Zi.copy(this);let c=1/r,u=1/o,f=1/l;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=u,Zi.elements[5]*=u,Zi.elements[6]*=u,Zi.elements[8]*=f,Zi.elements[9]*=f,Zi.elements[10]*=f,n.setFromRotationMatrix(Zi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Pi,l=!1){let c=this.elements,u=2*a/(n-t),f=2*a/(i-s),h=(n+t)/(n-t),p=(i+s)/(i-s),m,M;if(l)m=a/(r-a),M=r*a/(r-a);else if(o===Pi)m=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===fl)m=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Pi,l=!1){let c=this.elements,u=2/(n-t),f=2/(i-s),h=-(n+t)/(n-t),p=-(i+s)/(i-s),m,M;if(l)m=1/(r-a),M=r/(r-a);else if(o===Pi)m=-2/(r-a),M=-(r+a)/(r-a);else if(o===fl)m=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Qo=new F,Zi=new Fe,b3=new F(0,0,0),T3=new F(1,1,1),Wa=new F,Uf=new F,mi=new F,kb=new Fe,Xb=new xi,aa=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return kb.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kb,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Xb.setFromEuler(this),this.setFromQuaternion(Xb,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};aa.DEFAULT_ORDER="XYZ";var tu=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},E3=0,Wb=new F,$o=new xi,Qs=new Fe,Of=new F,Hc=new F,A3=new F,w3=new xi,qb=new F(1,0,0),Yb=new F(0,1,0),Zb=new F(0,0,1),Kb={type:"added"},C3={type:"removed"},tl={type:"childadded",child:null},c_={type:"childremoved",child:null},u_=!0,h_=!0,ti=class e extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E3++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new aa,i=new xi,s=new F(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Wt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=u_,this.matrixWorldAutoUpdate=h_,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return $o.setFromAxisAngle(t,n),this.quaternion.multiply($o),this}rotateOnWorldAxis(t,n){return $o.setFromAxisAngle(t,n),this.quaternion.premultiply($o),this}rotateX(t){return this.rotateOnAxis(qb,t)}rotateY(t){return this.rotateOnAxis(Yb,t)}rotateZ(t){return this.rotateOnAxis(Zb,t)}translateOnAxis(t,n){return Wb.copy(t).applyQuaternion(this.quaternion),this.position.add(Wb.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(qb,t)}translateY(t){return this.translateOnAxis(Yb,t)}translateZ(t){return this.translateOnAxis(Zb,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Of.copy(t):Of.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Hc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qs.lookAt(Hc,Of,this.up):Qs.lookAt(Of,Hc,this.up),this.quaternion.setFromRotationMatrix(Qs),s&&(Qs.extractRotation(s.matrixWorld),$o.setFromRotationMatrix(Qs),this.quaternion.premultiply($o.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kb),tl.child=t,this.dispatchEvent(tl),tl.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(C3),c_.child=t,this.dispatchEvent(c_),c_.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kb),tl.child=t,this.dispatchEvent(tl),tl.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hc,t,A3),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hc,w3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),f=r(t.shapes),h=r(t.skeletons),p=r(t.animations),m=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),u_}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),u_=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),h_}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),h_=t}};ti.DEFAULT_UP=new F(0,1,0);var ia=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},R3={type:"move"},gl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ia,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ia,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ia,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let M of t.hand.values()){let _=n.getJointPose(M,i),d=this._getHandJoint(c,M);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R3)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new ia;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},nE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function f_(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var oe=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=_i){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=he.workingColorSpace){return this.r=t,this.g=n,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=he.workingColorSpace){if(t=mv(t,1),n=jt(n,0,1),i=jt(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=f_(r,a,t+1/3),this.g=f_(r,a,t),this.b=f_(r,a,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,n=_i){function i(a){a!==void 0&&parseFloat(a)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=_i){let i=nE[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sa(t.r),this.g=sa(t.g),this.b=sa(t.b),this}copyLinearToSRGB(t){return this.r=ul(t.r),this.g=ul(t.g),this.b=ul(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_i){return he.workingToColorSpace(In.copy(this),t),Math.round(jt(In.r*255,0,255))*65536+Math.round(jt(In.g*255,0,255))*256+Math.round(jt(In.b*255,0,255))}getHexString(t=_i){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.workingToColorSpace(In.copy(this),n);let i=In.r,s=In.g,a=In.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let f=r-o;switch(c=u<=.5?f/(r+o):f/(2-r-o),r){case i:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-i)/f+2;break;case a:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=he.workingColorSpace){return he.workingToColorSpace(In.copy(this),n),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=_i){he.workingToColorSpace(In.copy(this),t);let n=In.r,i=In.g,s=In.b;return t!==_i?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+n,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ki),t.getHSL(Pr),Ki.s===0&&(Ki.h=Pr.h),Pr.s===0&&(Pr.h=Ki.h);let i=qc(Ki.h,Pr.h,n),s=qc(Ki.s,Pr.s,n),a=qc(Ki.l,Pr.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new oe;oe.NAMES=nE;var eu=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new aa,this.environmentIntensity=1,this.environmentRotation=new aa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Ji=new F,$s=new F,d_=new F,ta=new F,el=new F,nl=new F,Jb=new F,p_=new F,m_=new F,g_=new F,__=new Pe,v_=new Pe,y_=new Pe,nu=class e{constructor(t=new F,n=new F,i=new F){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Ji.subVectors(t,n),s.cross(Ji);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Ji.subVectors(s,n),$s.subVectors(i,n),d_.subVectors(t,n);let r=Ji.dot(Ji),o=Ji.dot($s),l=Ji.dot(d_),c=$s.dot($s),u=$s.dot(d_),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,m=(r*u-o*l)*h;return a.set(1-p-m,m,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ta)===null?!1:ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,ta)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ta.x),l.addScaledVector(r,ta.y),l.addScaledVector(o,ta.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return __.setScalar(0),v_.setScalar(0),y_.setScalar(0),__.fromBufferAttribute(t,n),v_.fromBufferAttribute(t,i),y_.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(__,a.x),r.addScaledVector(v_,a.y),r.addScaledVector(y_,a.z),r}static isFrontFacing(t,n,i,s){return Ji.subVectors(i,n),$s.subVectors(t,n),Ji.cross($s).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),$s.subVectors(this.a,this.b),Ji.cross($s).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;el.subVectors(s,i),nl.subVectors(a,i),p_.subVectors(t,i);let l=el.dot(p_),c=nl.dot(p_);if(l<=0&&c<=0)return n.copy(i);m_.subVectors(t,s);let u=el.dot(m_),f=nl.dot(m_);if(u>=0&&f<=u)return n.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),n.copy(i).addScaledVector(el,r);g_.subVectors(t,a);let p=el.dot(g_),m=nl.dot(g_);if(m>=0&&p<=m)return n.copy(a);let M=p*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(nl,o);let _=u*m-p*f;if(_<=0&&f-u>=0&&p-m>=0)return Jb.subVectors(a,s),o=(f-u)/(f-u+(p-m)),n.copy(s).addScaledVector(Jb,o);let d=1/(_+M+h);return r=M*d,o=h*d,n.copy(i).addScaledVector(el,r).addScaledVector(nl,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ka=class{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ji.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ji.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ji.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ji):ji.fromBufferAttribute(a,r),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),If.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),If.copy(i.boundingBox)),If.applyMatrix4(t.matrixWorld),this.union(If)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gc),Pf.subVectors(this.max,Gc),il.subVectors(t.a,Gc),sl.subVectors(t.b,Gc),al.subVectors(t.c,Gc),!x_(D3,il,sl,al,Pf)))return!1;qa.subVectors(sl,il),Ya.subVectors(al,sl),zr.subVectors(il,al);let n=[0,-qa.z,qa.y,0,-Ya.z,Ya.y,0,-zr.z,zr.y,qa.z,0,-qa.x,Ya.z,0,-Ya.x,zr.z,0,-zr.x,-qa.y,qa.x,0,-Ya.y,Ya.x,0,-zr.y,zr.x,0];return x_(n,il,sl,al,Pf)?(zf.crossVectors(qa,Ya),n=[zf.x,zf.y,zf.z],x_(n,il,sl,al,Pf)):!1}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ea),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ea=[new F,new F,new F,new F,new F,new F,new F,new F],ji=new F,If=new Ka,il=new F,sl=new F,al=new F,qa=new F,Ya=new F,zr=new F,Gc=new F,Pf=new F,zf=new F,Br=new F,D3=[1,0,0,0,1,0,0,0,1];function x_(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Br.fromArray(e,a);let o=s.x*Math.abs(Br.x)+s.y*Math.abs(Br.y)+s.z*Math.abs(Br.z),l=t.dot(Br),c=n.dot(Br),u=i.dot(Br);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var nn=new F,Bf=new rt,N3=0,Ts=class extends Qi{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N3++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=KT,this.updateRanges=[],this.gpuType=Bi,this.version=0,this._normalizationScale=t!==void 0?gv(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Bf.fromBufferAttribute(this,n),Bf.applyMatrix3(t),this.setXY(n,Bf.x,Bf.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix3(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix4(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyNormalMatrix(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.transformDirection(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):tE(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):eE(t,this.array)}};var iu=class extends Ts{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var su=class extends Ts{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var wn=class extends Ts{constructor(t,n,i){super(new Float32Array(t),n,i)}},L3=new Ka,Vc=new F,S_=new F,_l=class{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):L3.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vc.subVectors(t,this.center);let n=Vc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Vc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(S_.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vc.copy(t.center).add(S_)),this.expandByPoint(Vc.copy(t.center).sub(S_))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},U3=0,Ii=new Fe,M_=new ti,rl=new F,gi=new Ka,kc=new Ka,xs=new F,Ff=new F,Hf=new F,As=class e extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U3++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n3(t)?su:iu)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Wt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,n,i){return Ii.makeTranslation(t,n,i),this.applyMatrix4(Ii),this}scale(t,n,i){return Ii.makeScale(t,n,i),this.applyMatrix4(Ii),this}lookAt(t){return M_.lookAt(t),M_.updateMatrix(),this.applyMatrix4(M_.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rl).negate(),this.translate(rl.x,rl.y,rl.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new wn(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ka);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];gi.setFromBufferAttribute(a),this.morphTargetsRelative?(Ff.addVectors(this.boundingBox.min,gi.min),Hf.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Ff),this.boundingBox.expandByPoint(Hf)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _l);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];kc.setFromBufferAttribute(o),this.morphTargetsRelative?(Ff.addVectors(gi.min,kc.min),Hf.addVectors(gi.max,kc.max),gi.expandByPoint(Ff),gi.expandByPoint(Hf)):(gi.expandByPoint(kc.min),gi.expandByPoint(kc.max))}gi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)xs.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(xs));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xs.fromBufferAttribute(o,c),l&&(rl.fromBufferAttribute(t,c),xs.add(rl)),s=Math.max(s,i.distanceToSquared(xs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ts(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new F,l[L]=new F;let u=new F,f=new F,h=new F,p=new rt,m=new rt,M=new rt,_=new F,d=new F;function v(L,w,C){c[L]=c[w]=c[C]=1,u.fromBufferAttribute(i,L),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,C),p.fromBufferAttribute(a,L),m.fromBufferAttribute(a,w),M.fromBufferAttribute(a,C),f.sub(u),h.sub(u),m.sub(p),M.sub(p);let D=1/(m.x*M.y-M.x*m.y);isFinite(D)&&(_.copy(f).multiplyScalar(M.y).addScaledVector(h,-m.y).multiplyScalar(D),d.copy(h).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(D),o[L].add(_),o[w].add(_),o[C].add(_),l[L].add(d),l[w].add(d),l[C].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,w=y.length;L<w;++L){let C=y[L],D=C.start,N=C.count;for(let P=D,B=Math.min(t.count,D+N);P<B;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let x=new F,A=new F,E=new F,g=new F;function S(L){E.fromBufferAttribute(s,L),g.copy(E);let w=o[L];x.copy(w),x.sub(E.multiplyScalar(E.dot(w))).normalize(),x.lengthSq()===0&&(Math.abs(g.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(g,x).normalize()),A.crossVectors(g,w);let D=A.dot(l[L])<0?-1:1;r.setXYZW(L,x.x,x.y,x.z,D)}for(let L=0,w=i.count;L<w;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ts(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new F,a=new F,r=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(t)for(let h=0,p=t.count;h<p;h+=3){let m=t.getX(h+0),M=t.getX(h+1),_=t.getX(h+2);s.fromBufferAttribute(n,m),a.fromBufferAttribute(n,M),r.fromBufferAttribute(n,_),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,_),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)s.fromBufferAttribute(n,h+0),a.fromBufferAttribute(n,h+1),r.fromBufferAttribute(n,h+2),u.subVectors(r,a),f.subVectors(s,a),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)xs.fromBufferAttribute(t,n),xs.normalize(),t.setXYZ(n,xs.x,xs.y,xs.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,m=0;for(let M=0,_=l.length;M<_;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*u;for(let d=0;d<u;d++)h[m++]=c[p++]}return new Ts(h,u,f)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=t(h,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let a=t.morphAttributes;for(let c in a){let u=[],f=a[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,u=r.length;c<u;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var b_=new F,O3=new F,I3=new Wt,vi=class{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=b_.subVectors(i,n).cross(O3.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(b_),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||I3.getNormalMatrix(t),s=this.coplanarPoint(b_).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},P3=0,Ja=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P3++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=El,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=W_,this.blendDst=q_,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=hl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=od,this.stencilZFail=od,this.stencilZPass=od,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ht(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ht(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var na=new F,T_=new F,Gf=new F,Vf=new F,vl=class{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,na)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=na.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(na.copy(this.origin).addScaledVector(this.direction,n),na.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){T_.copy(t).add(n).multiplyScalar(.5),Gf.copy(n).sub(t).normalize(),Vf.copy(this.origin).sub(T_);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Gf),o=Vf.dot(this.direction),l=-Vf.dot(Gf),c=Vf.lengthSq(),u=Math.abs(1-r*r),f,h,p,m;if(u>0)if(f=r*l-o,h=r*o-l,m=a*u,f>=0)if(h>=-m)if(h<=m){let M=1/u;f*=M,h*=M,p=f*(f+r*h+2*o)+h*(r*f+h+2*l)+c}else h=a,f=Math.max(0,-(r*h+o)),p=-f*f+h*(h+2*l)+c;else h=-a,f=Math.max(0,-(r*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-r*a+o)),h=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(f=Math.max(0,-(r*a+o)),h=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+h*(h+2*l)+c);else h=r>0?-a:a,f=Math.max(0,-(r*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(T_).addScaledVector(Gf,h),p}intersectSphere(t,n){if(t.radius<0)return null;na.subVectors(t.center,this.origin);let i=na.dot(this.direction),s=na.dot(na)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(a=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(a=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,na)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-r.x,h=t.y-r.y,p=t.z-r.z,m=n.x-r.x,M=n.y-r.y,_=n.z-r.z,d=i.x-r.x,v=i.y-r.y,y=i.z-r.z,x=Math.abs(l),A=Math.abs(c),E=Math.abs(u),g,S,L,w,C,D,N,P,B,k,z,q;if(x>=A&&x>=E?(L=l,D=f,B=m,q=d,l>=0?(g=c,S=u,w=h,C=p,N=M,P=_,k=v,z=y):(g=u,S=c,w=p,C=h,N=_,P=M,k=y,z=v)):A>=E?(L=c,D=h,B=M,q=v,c>=0?(g=u,S=l,w=p,C=f,N=_,P=m,k=y,z=d):(g=l,S=u,w=f,C=p,N=m,P=_,k=d,z=y)):(L=u,D=p,B=_,q=y,u>=0?(g=l,S=c,w=f,C=h,N=m,P=M,k=d,z=v):(g=c,S=l,w=h,C=f,N=M,P=m,k=v,z=d)),L===0)return null;let H=g/L,K=S/L,et=1/L,lt=w-H*D,At=C-K*D,W=N-H*B,nt=P-K*B,xt=k-H*q,Nt=z-K*q,ht=xt*nt-Nt*W,Ot=lt*Nt-At*xt,xe=W*At-nt*lt;if(s){if(ht<0||Ot<0||xe<0)return null}else if((ht<0||Ot<0||xe<0)&&(ht>0||Ot>0||xe>0))return null;let It=ht+Ot+xe;if(It===0)return null;let qt=et*(ht*D+Ot*B+xe*q);return(It>0?qt<0:qt>0)?null:this.at(qt/It,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sd=class extends Ja{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.combine=Y_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jb=new Fe,Fr=new vl,kf=new _l,Qb=new F,Xf=new F,Wf=new F,qf=new F,$b=new F,tT=new F,eT=new F,Yf=new rt,Zf=new rt,Kf=new rt,E_=new Pe,Jf=new Pe,nT=new F,jf=new F,zi=class extends ti{constructor(t=new As,n=new Sd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){return this.getVertexAttribute("position",t,n)}getVertexAttribute(t,n,i){let s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(a,n);let l=this.morphTargetInfluences;if(r&&l){Jf.setScalar(0);for(let c=0,u=r.length;c<u;c++){let f=l[c];f!==0&&(E_.fromBufferAttribute(r[c],n),o?Jf.addScaledVector(E_,f):Jf.addScaledVector(E_.sub(i),f))}i.add(Jf)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kf.copy(i.boundingSphere),kf.applyMatrix4(a),Fr.copy(t.ray).recast(t.near),!(kf.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(kf,Qb)===null||Fr.origin.distanceToSquared(Qb)>(t.far-t.near)**2))&&(jb.copy(a).invert(),Fr.copy(t.ray).applyMatrix4(jb),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Fr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,M=h.length;m<M;m++){let _=h[m],d=r[_.materialIndex],v=Math.max(_.start,p.start),y=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let x=v,A=y;x<A;x+=3){let E=o.getX(x),g=o.getX(x+1),S=o.getX(x+2);s=Qf(this,d,t,i,c,u,f,E,g,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let _=m,d=M;_<d;_+=3){let v=o.getX(_),y=o.getX(_+1),x=o.getX(_+2);s=Qf(this,r,t,i,c,u,f,v,y,x),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,M=h.length;m<M;m++){let _=h[m],d=r[_.materialIndex],v=Math.max(_.start,p.start),y=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let x=v,A=y;x<A;x+=3){let E=x,g=x+1,S=x+2;s=Qf(this,d,t,i,c,u,f,E,g,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let _=m,d=M;_<d;_+=3){let v=_,y=_+1,x=_+2;s=Qf(this,r,t,i,c,u,f,v,y,x),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}}};function z3(e,t,n,i,s,a,r,o){let l;if(t.side===Xn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===sr,o),l===null)return null;jf.copy(o),jf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(jf);return c<n.near||c>n.far?null:{distance:c,point:jf.clone(),object:e}}function Qf(e,t,n,i,s,a,r,o,l,c){e.getVertexAttribute("position",o,Xf),e.getVertexAttribute("position",l,Wf),e.getVertexAttribute("position",c,qf);let u=z3(e,t,n,i,Xf,Wf,qf,nT);if(u){let f=new F;nu.getBarycoord(nT,Xf,Wf,qf,f),s&&(e.getVertexAttribute("uv",o,Yf),e.getVertexAttribute("uv",l,Zf),e.getVertexAttribute("uv",c,Kf),u.uv=new rt().addScaledVector(Yf,f.x).addScaledVector(Zf,f.y).addScaledVector(Kf,f.z)),a&&(e.getVertexAttribute("uv1",o,Yf),e.getVertexAttribute("uv1",l,Zf),e.getVertexAttribute("uv1",c,Kf),u.uv1=new rt().addScaledVector(Yf,f.x).addScaledVector(Zf,f.y).addScaledVector(Kf,f.z)),r&&(e.getVertexAttribute("normal",o,$b),e.getVertexAttribute("normal",l,tT),e.getVertexAttribute("normal",c,eT),u.normal=new F().addScaledVector($b,f.x).addScaledVector(tT,f.y).addScaledVector(eT,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};nu.getNormal(Xf,Wf,qf,h.normal),u.face=h,u.barycoord=f}return u}var Md=class extends $n{constructor(t=null,n=1,i=1,s,a,r,o,l,c=We,u=We,f,h){super(null,r,o,l,c,u,s,a,f,h),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=new _l,B3=new rt(.5,.5),$f=new F,ja=class{constructor(t=new vi,n=new vi,i=new vi,s=new vi,a=new vi,r=new vi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Pi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],f=a[5],h=a[6],p=a[7],m=a[8],M=a[9],_=a[10],d=a[11],v=a[12],y=a[13],x=a[14],A=a[15];if(s[0].setComponents(c-r,p-u,d-m,A-v).normalize(),s[1].setComponents(c+r,p+u,d+m,A+v).normalize(),s[2].setComponents(c+o,p+f,d+M,A+y).normalize(),s[3].setComponents(c-o,p-f,d-M,A-y).normalize(),i)s[4].setComponents(l,h,_,x).normalize(),s[5].setComponents(c-l,p-h,d-_,A-x).normalize();else if(s[4].setComponents(c-l,p-h,d-_,A-x).normalize(),n===Pi)s[5].setComponents(c+l,p+h,d+_,A+x).normalize();else if(n===fl)s[5].setComponents(l,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(t){Hr.center.set(0,0,0);let n=B3.distanceTo(t.center);return Hr.radius=.7071067811865476+n,Hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if($f.x=s.normal.x>0?t.max.x:t.min.x,$f.y=s.normal.y>0?t.max.y:t.min.y,$f.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($f)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iT=new Fe,bd=class e{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];iT.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new ja),i[s].setFromProjectionMatrix(iT,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new ja),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var au=class extends $n{constructor(t=[],n=oa,i,s,a,r,o,l,c,u){super(t,n,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ra=class extends $n{constructor(t,n,i=$i,s,a,r,o=We,l=We,c,u=Es,f=1){if(u!==Es&&u!==Ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:f};super(h,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ml(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},ru=class extends ra{constructor(t,n=$i,i=oa,s,a,r=We,o=We,l,c=Es){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,n,i,s,a,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ou=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qa=class e extends As{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],f=[],h=0,p=0;m("z","y","x",-1,-1,i,n,t,r,a,0),m("z","y","x",1,-1,i,n,-t,r,a,1),m("x","z","y",1,1,t,i,n,s,r,2),m("x","z","y",1,-1,t,i,-n,s,r,3),m("x","y","z",1,-1,t,n,i,s,a,4),m("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new wn(c,3)),this.setAttribute("normal",new wn(u,3)),this.setAttribute("uv",new wn(f,2));function m(M,_,d,v,y,x,A,E,g,S,L){let w=x/g,C=A/S,D=x/2,N=A/2,P=E/2,B=g+1,k=S+1,z=0,q=0,H=new F;for(let K=0;K<k;K++){let et=K*C-N;for(let lt=0;lt<B;lt++){let At=lt*w-D;H[M]=At*v,H[_]=et*y,H[d]=P,c.push(H.x,H.y,H.z),H[M]=0,H[_]=0,H[d]=E>0?1:-1,u.push(H.x,H.y,H.z),f.push(lt/g),f.push(1-K/S),z+=1}}for(let K=0;K<S;K++)for(let et=0;et<g;et++){let lt=h+et+B*K,At=h+et+B*(K+1),W=h+(et+1)+B*(K+1),nt=h+(et+1)+B*K;l.push(lt,At,nt),l.push(At,W,nt),q+=6}o.addGroup(p,q,L),p+=q,h+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var lu=class e extends As{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],f=[],h=[],p=[],m=0,M=[],_=i/2,d=0;v(),r===!1&&(t>0&&y(!0),n>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new wn(f,3)),this.setAttribute("normal",new wn(h,3)),this.setAttribute("uv",new wn(p,2));function v(){let x=new F,A=new F,E=0,g=(n-t)/i;for(let S=0;S<=a;S++){let L=[],w=S/a,C=w*(n-t)+t;for(let D=0;D<=s;D++){let N=D/s,P=N*l+o,B=Math.sin(P),k=Math.cos(P);A.x=C*B,A.y=-w*i+_,A.z=C*k,f.push(A.x,A.y,A.z),x.set(B,g,k).normalize(),h.push(x.x,x.y,x.z),p.push(N,1-w),L.push(m++)}M.push(L)}for(let S=0;S<s;S++)for(let L=0;L<a;L++){let w=M[L][S],C=M[L+1][S],D=M[L+1][S+1],N=M[L][S+1];(t>0||L!==0)&&(u.push(w,C,N),E+=3),(n>0||L!==a-1)&&(u.push(C,D,N),E+=3)}c.addGroup(d,E,0),d+=E}function y(x){let A=m,E=new rt,g=new F,S=0,L=x===!0?t:n,w=x===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,_*w,0),h.push(0,w,0),p.push(.5,.5),m++;let C=m;for(let D=0;D<=s;D++){let P=D/s*l+o,B=Math.cos(P),k=Math.sin(P);g.x=L*k,g.y=_*w,g.z=L*B,f.push(g.x,g.y,g.z),h.push(0,w,0),E.x=B*.5+.5,E.y=k*.5*w+.5,p.push(E.x,E.y),m++}for(let D=0;D<s;D++){let N=A+D,P=C+D;x===!0?u.push(P,P+1,N):u.push(P+1,P,N),S+=3}c.addGroup(d,S,x===!0?1:2),d+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),a=0;n.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(s),n.push(a),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,a=i.length,r;n?r=n:r=t*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let u=i[s],h=i[s+1]-u,p=(r-u)/h;return(s+p)/(a-1)}getTangent(t,n){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=n||(r.isVector2?new rt:new F);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new F,s=[],a=[],r=[],o=new F,l=new Fe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new F)}a[0]=new F,r[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(jt(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,m))}r[p].crossVectors(s[p],a[p])}if(n===!0){let p=Math.acos(jt(a[0].dot(a[t]),-1,1));p/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(p=-p);for(let m=1;m<=t;m++)a[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),r[m].crossVectors(s[m],a[m])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yl=class extends Mi{constructor(t=0,n=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new rt){let i=n,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+t*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Td=class extends yl{constructor(t,n,i,s,a,r){super(t,n,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function vv(){let e=0,t=0,n=0,i=0;function s(a,r,o,l){e=a,t=o,n=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,f){let h=(r-a)/c-(o-a)/(c+u)+(o-r)/u,p=(o-r)/u-(l-r)/(u+f)+(l-o)/f;h*=u,p*=u,s(r,o,h,p)},calc:function(a){let r=a*a,o=r*a;return e+t*a+n*r+i*o}}}var sT=new F,aT=new F,A_=new vv,w_=new vv,C_=new vv,Ed=class extends Mi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new F){let i=n,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(aT.subVectors(s[0],s[1]).add(s[0]),c=aT);let f=s[o%a],h=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(sT.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=sT),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(u),p);M<1e-4&&(M=1),m<1e-4&&(m=M),_<1e-4&&(_=M),A_.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,M,_),w_.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,M,_),C_.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,M,_)}else this.curveType==="catmullrom"&&(A_.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),w_.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),C_.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(A_.calc(l),w_.calc(l),C_.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rT(e,t,n,i,s){let a=(i-t)*.5,r=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+a+r)*l+(-3*n+3*i-2*a-r)*o+a*e+n}function F3(e,t){let n=1-e;return n*n*t}function H3(e,t){return 2*(1-e)*e*t}function G3(e,t){return e*e*t}function Yc(e,t,n,i){return F3(e,t)+H3(e,n)+G3(e,i)}function V3(e,t){let n=1-e;return n*n*n*t}function k3(e,t){let n=1-e;return 3*n*n*e*t}function X3(e,t){return 3*(1-e)*e*e*t}function W3(e,t){return e*e*e*t}function Zc(e,t,n,i,s){return V3(e,t)+k3(e,n)+X3(e,i)+W3(e,s)}var cu=class extends Mi{constructor(t=new rt,n=new rt,i=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new rt){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Zc(t,s.x,a.x,r.x,o.x),Zc(t,s.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ad=class extends Mi{constructor(t=new F,n=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new F){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Zc(t,s.x,a.x,r.x,o.x),Zc(t,s.y,a.y,r.y,o.y),Zc(t,s.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uu=class extends Mi{constructor(t=new rt,n=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new rt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new rt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wd=class extends Mi{constructor(t=new F,n=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new F){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new F){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hu=class extends Mi{constructor(t=new rt,n=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new rt){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(Yc(t,s.x,a.x,r.x),Yc(t,s.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cd=class extends Mi{constructor(t=new F,n=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new F){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(Yc(t,s.x,a.x,r.x),Yc(t,s.y,a.y,r.y),Yc(t,s.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fu=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new rt){let i=n,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(rT(o,l.x,c.x,u.x,f.x),rT(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new rt().fromArray(s))}return this}},O_=Object.freeze({__proto__:null,ArcCurve:Td,CatmullRomCurve3:Ed,CubicBezierCurve:cu,CubicBezierCurve3:Ad,EllipseCurve:yl,LineCurve:uu,LineCurve3:wd,QuadraticBezierCurve:hu,QuadraticBezierCurve3:Cd,SplineCurve:fu}),Rd=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new O_[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new O_[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vr=class extends Rd{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new uu(this.currentPoint.clone(),new rt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let a=new hu(this.currentPoint.clone(),new rt(t,n),new rt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,a,r){let o=new cu(this.currentPoint.clone(),new rt(t,n),new rt(i,s),new rt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new fu(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,n+l,i,s,a,r),this}absarc(t,n,i,s,a,r){return this.absellipse(t,n,i,i,s,a,r),this}ellipse(t,n,i,s,a,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,n+u,i,s,a,r,o,l),this}absellipse(t,n,i,s,a,r,o,l){let c=new yl(t,n,i,s,a,r,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xl=class extends Vr{constructor(t){super(t),this.uuid=Kr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Vr().fromJSON(s))}return this}};function q3(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,a=iE(e,0,s,n,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=j3(e,t,a,n)),e.length>80*n){o=e[0],l=e[1];let u=o,f=l;for(let h=n;h<s;h+=n){let p=e[h],m=e[h+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return du(a,r,n,o,l,c,0),r}function iE(e,t,n,i,s){let a;if(s===l2(e,t,n,i)>0)for(let r=t;r<n;r+=i)a=oT(r/i|0,e[r],e[r+1],a);else for(let r=n-i;r>=t;r-=i)a=oT(r/i|0,e[r],e[r+1],a);return a&&Sl(a,a.next)&&(mu(a),a=a.next),a}function kr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Sl(n,n.next)||Xe(n.prev,n,n.next)===0)){if(mu(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function du(e,t,n,i,s,a,r){if(!e)return;!r&&a&&n2(e,i,s,a);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(a?Z3(e,i,s,a):Y3(e)){t.push(l.i,e.i,c.i),mu(e),e=c.next,o=c.next;continue}if(e=c,e===o){r?r===1?(e=K3(kr(e),t),du(e,t,n,i,s,a,2)):r===2&&J3(e,t,n,i,s,a):du(kr(e),t,n,i,s,a,1);break}}}function Y3(e){let t=e.prev,n=e,i=e.next;if(Xe(t,n,i)>=0)return!1;let s=t.x,a=n.x,r=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(s,a,r),f=Math.min(o,l,c),h=Math.max(s,a,r),p=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=p&&Xc(s,o,a,l,r,c,m.x,m.y)&&Xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Z3(e,t,n,i){let s=e.prev,a=e,r=e.next;if(Xe(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,u=s.y,f=a.y,h=r.y,p=Math.min(o,l,c),m=Math.min(u,f,h),M=Math.max(o,l,c),_=Math.max(u,f,h),d=I_(p,m,t,n,i),v=I_(M,_,t,n,i),y=e.prevZ,x=e.nextZ;for(;y&&y.z>=d&&x&&x.z<=v;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=_&&y!==s&&y!==r&&Xc(o,u,l,f,c,h,y.x,y.y)&&Xe(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=M&&x.y>=m&&x.y<=_&&x!==s&&x!==r&&Xc(o,u,l,f,c,h,x.x,x.y)&&Xe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=_&&y!==s&&y!==r&&Xc(o,u,l,f,c,h,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=M&&x.y>=m&&x.y<=_&&x!==s&&x!==r&&Xc(o,u,l,f,c,h,x.x,x.y)&&Xe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function K3(e,t){let n=e;do{let i=n.prev,s=n.next.next;!Sl(i,s)&&aE(i,n,n.next,s)&&pu(i,s)&&pu(s,i)&&(t.push(i.i,n.i,s.i),mu(n),mu(n.next),n=e=s),n=n.next}while(n!==e);return kr(n)}function J3(e,t,n,i,s,a){let r=e;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&a2(r,o)){let l=rE(r,o);r=kr(r,r.next),l=kr(l,l.next),du(r,t,n,i,s,a,0),du(l,t,n,i,s,a,0);return}o=o.next}r=r.next}while(r!==e)}function j3(e,t,n,i){let s=[];for(let a=0,r=t.length;a<r;a++){let o=t[a]*i,l=a<r-1?t[a+1]*i:e.length,c=iE(e,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(s2(c))}s.sort(Q3);for(let a=0;a<s.length;a++)n=$3(s[a],n);return n}function Q3(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function $3(e,t){let n=t2(e,t);if(!n)return t;let i=rE(n,e);return kr(i,i.next),kr(n,n.next)}function t2(e,t){let n=t,i=e.x,s=e.y,a=-1/0,r;if(Sl(e,n))return n;do{if(Sl(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>a&&(a=f,r=n.x<n.next.x?n:n.next,f===i))return r}n=n.next}while(n!==t);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0;n=r;do{if(i>=n.x&&n.x>=l&&i!==n.x&&sE(s<c?i:a,s,l,c,s<c?a:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);pu(n,e)&&(f<u||f===u&&(n.x>r.x||n.x===r.x&&e2(r,n)))&&(r=n,u=f)}n=n.next}while(n!==o);return r}function e2(e,t){return Xe(e.prev,e,t.prev)<0&&Xe(t.next,e,e.next)<0}function n2(e,t,n,i){let s=e;do s.z===0&&(s.z=I_(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,i2(s)}function i2(e){let t,n=1;do{let i=e,s;e=null;let a=null;for(t=0;i;){t++;let r=i,o=0;for(let c=0;c<n&&(o++,r=r.nextZ,!!r);c++);let l=n;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:e=s,s.prevZ=a,a=s;i=r}a.nextZ=null,n*=2}while(t>1);return e}function I_(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function s2(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function sE(e,t,n,i,s,a,r,o){return(s-r)*(t-o)>=(e-r)*(a-o)&&(e-r)*(i-o)>=(n-r)*(t-o)&&(n-r)*(a-o)>=(s-r)*(i-o)}function Xc(e,t,n,i,s,a,r,o){return!(e===r&&t===o)&&sE(e,t,n,i,s,a,r,o)}function a2(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!r2(e,t)&&(pu(e,t)&&pu(t,e)&&o2(e,t)&&(Xe(e.prev,e,t.prev)||Xe(e,t.prev,t))||Sl(e,t)&&Xe(e.prev,e,e.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sl(e,t){return e.x===t.x&&e.y===t.y}function aE(e,t,n,i){let s=ed(Xe(e,t,n)),a=ed(Xe(e,t,i)),r=ed(Xe(n,i,e)),o=ed(Xe(n,i,t));return!!(s!==a&&r!==o||s===0&&td(e,n,t)||a===0&&td(e,i,t)||r===0&&td(n,e,i)||o===0&&td(n,t,i))}function td(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ed(e){return e>0?1:e<0?-1:0}function r2(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&aE(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function pu(e,t){return Xe(e.prev,e,e.next)<0?Xe(e,t,e.next)>=0&&Xe(e,e.prev,t)>=0:Xe(e,t,e.prev)<0||Xe(e,e.next,t)<0}function o2(e,t){let n=e,i=!1,s=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function rE(e,t){let n=P_(e.i,e.x,e.y),i=P_(t.i,t.x,t.y),s=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function oT(e,t,n,i){let s=P_(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function mu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function P_(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l2(e,t,n,i){let s=0;for(let a=t,r=n-i;a<n;a+=i)s+=(e[r]-e[a])*(e[a+1]+e[r+1]),r=a;return s}var z_=class{static triangulate(t,n,i=2){return q3(t,n,i)}},Gr=class e{static area(t){let n=t.length,i=0;for(let s=n-1,a=0;a<n;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],a=[];lT(t),cT(i,t);let r=t.length;n.forEach(lT);for(let l=0;l<n.length;l++)s.push(r),r+=n[l].length,cT(i,n[l]);let o=z_.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function lT(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cT(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var gu=class e extends As{constructor(t=new xl([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];r(c)}this.setAttribute("position",new wn(s,3)),this.setAttribute("uv",new wn(a,2)),this.computeVertexNormals();function r(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1,h=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:p-.1,M=n.bevelOffset!==void 0?n.bevelOffset:0,_=n.bevelSegments!==void 0?n.bevelSegments:3,d=n.extrudePath,v=n.UVGenerator!==void 0?n.UVGenerator:c2,y,x=!1,A,E,g,S;if(d){y=d.getSpacedPoints(u),x=!0,h=!1;let tt=d.isCatmullRomCurve3?d.closed:!1;A=d.computeFrenetFrames(u,tt),E=new F,g=new F,S=new F}h||(_=0,p=0,m=0,M=0);let L=o.extractPoints(c),w=L.shape,C=L.holes;!Gr.isClockWise(w)&&(w=w.reverse());for(let tt=0,ct=C.length;tt<ct;tt++){let ut=C[tt];Gr.isClockWise(ut)&&(C[tt]=ut.reverse())}function N(tt){let ut=10000000000000001e-36,wt=tt[0];for(let vt=1;vt<=tt.length;vt++){let Zt=vt%tt.length,Pt=tt[Zt],ne=Pt.x-wt.x,le=Pt.y-wt.y,de=ne*ne+le*le,I=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(wt.x),Math.abs(wt.y)),je=ut*I*I;if(de<=je){tt.splice(Zt,1),vt--;continue}wt=Pt}}N(w),C.forEach(N);let P=C.length,B=w;for(let tt=0;tt<P;tt++){let ct=C[tt];w=w.concat(ct)}function k(tt,ct,ut){return ct||Ft("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ct,ut)}let z=w.length;function q(tt,ct,ut){let wt,vt,Zt,Pt=tt.x-ct.x,ne=tt.y-ct.y,le=ut.x-tt.x,de=ut.y-tt.y,I=Pt*Pt+ne*ne,je=Pt*de-ne*le;if(Math.abs(je)>Number.EPSILON){let ie=Math.sqrt(I),we=Math.sqrt(le*le+de*de),ft=ct.x-ne/ie,qe=ct.y+Pt/ie,Bt=ut.x-de/we,Xt=ut.y+le/we,R=((Bt-ft)*de-(Xt-qe)*le)/(Pt*de-ne*le);wt=ft+Pt*R-tt.x,vt=qe+ne*R-tt.y;let b=wt*wt+vt*vt;if(b<=2)return new rt(wt,vt);Zt=Math.sqrt(b/2)}else{let ie=!1;Pt>Number.EPSILON?le>Number.EPSILON&&(ie=!0):Pt<-Number.EPSILON?le<-Number.EPSILON&&(ie=!0):Math.sign(ne)===Math.sign(de)&&(ie=!0),ie?(wt=-ne,vt=Pt,Zt=Math.sqrt(I)):(wt=Pt,vt=ne,Zt=Math.sqrt(I/2))}return new rt(wt/Zt,vt/Zt)}let H=[];for(let tt=0,ct=B.length,ut=ct-1,wt=tt+1;tt<ct;tt++,ut++,wt++)ut===ct&&(ut=0),wt===ct&&(wt=0),H[tt]=q(B[tt],B[ut],B[wt]);let K=[],et,lt=H.concat();for(let tt=0,ct=P;tt<ct;tt++){let ut=C[tt];et=[];for(let wt=0,vt=ut.length,Zt=vt-1,Pt=wt+1;wt<vt;wt++,Zt++,Pt++)Zt===vt&&(Zt=0),Pt===vt&&(Pt=0),et[wt]=q(ut[wt],ut[Zt],ut[Pt]);K.push(et),lt=lt.concat(et)}let At;if(_===0)At=Gr.triangulateShape(B,C);else{let tt=[],ct=[];for(let ut=0;ut<_;ut++){let wt=ut/_,vt=p*Math.cos(wt*Math.PI/2),Zt=m*Math.sin(wt*Math.PI/2)+M;for(let Pt=0,ne=B.length;Pt<ne;Pt++){let le=k(B[Pt],H[Pt],Zt);Ot(le.x,le.y,-vt),wt===0&&tt.push(le)}for(let Pt=0,ne=P;Pt<ne;Pt++){let le=C[Pt];et=K[Pt];let de=[];for(let I=0,je=le.length;I<je;I++){let ie=k(le[I],et[I],Zt);Ot(ie.x,ie.y,-vt),wt===0&&de.push(ie)}wt===0&&ct.push(de)}}At=Gr.triangulateShape(tt,ct)}let W=At.length,nt=m+M;for(let tt=0;tt<z;tt++){let ct=h?k(w[tt],lt[tt],nt):w[tt];x?(g.copy(A.normals[0]).multiplyScalar(ct.x),E.copy(A.binormals[0]).multiplyScalar(ct.y),S.copy(y[0]).add(g).add(E),Ot(S.x,S.y,S.z)):Ot(ct.x,ct.y,0)}for(let tt=1;tt<=u;tt++)for(let ct=0;ct<z;ct++){let ut=h?k(w[ct],lt[ct],nt):w[ct];x?(g.copy(A.normals[tt]).multiplyScalar(ut.x),E.copy(A.binormals[tt]).multiplyScalar(ut.y),S.copy(y[tt]).add(g).add(E),Ot(S.x,S.y,S.z)):Ot(ut.x,ut.y,f/u*tt)}for(let tt=_-1;tt>=0;tt--){let ct=tt/_,ut=p*Math.cos(ct*Math.PI/2),wt=m*Math.sin(ct*Math.PI/2)+M;for(let vt=0,Zt=B.length;vt<Zt;vt++){let Pt=k(B[vt],H[vt],wt);Ot(Pt.x,Pt.y,f+ut)}for(let vt=0,Zt=C.length;vt<Zt;vt++){let Pt=C[vt];et=K[vt];for(let ne=0,le=Pt.length;ne<le;ne++){let de=k(Pt[ne],et[ne],wt);x?Ot(de.x,de.y+y[u-1].y,y[u-1].x+ut):Ot(de.x,de.y,f+ut)}}}xt(),Nt();function xt(){let tt=s.length/3;if(h){let ct=0,ut=z*ct;for(let wt=0;wt<W;wt++){let vt=At[wt];xe(vt[2]+ut,vt[1]+ut,vt[0]+ut)}ct=u+_*2,ut=z*ct;for(let wt=0;wt<W;wt++){let vt=At[wt];xe(vt[0]+ut,vt[1]+ut,vt[2]+ut)}}else{for(let ct=0;ct<W;ct++){let ut=At[ct];xe(ut[2],ut[1],ut[0])}for(let ct=0;ct<W;ct++){let ut=At[ct];xe(ut[0]+z*u,ut[1]+z*u,ut[2]+z*u)}}i.addGroup(tt,s.length/3-tt,0)}function Nt(){let tt=s.length/3,ct=0;ht(B,ct),ct+=B.length;for(let ut=0,wt=C.length;ut<wt;ut++){let vt=C[ut];ht(vt,ct),ct+=vt.length}i.addGroup(tt,s.length/3-tt,1)}function ht(tt,ct){let ut=tt.length;for(;--ut>=0;){let wt=ut,vt=ut-1;vt<0&&(vt=tt.length-1);for(let Zt=0,Pt=u+_*2;Zt<Pt;Zt++){let ne=z*Zt,le=z*(Zt+1),de=ct+wt+ne,I=ct+vt+ne,je=ct+vt+le,ie=ct+wt+le;It(de,I,je,ie)}}}function Ot(tt,ct,ut){l.push(tt),l.push(ct),l.push(ut)}function xe(tt,ct,ut){qt(tt),qt(ct),qt(ut);let wt=s.length/3,vt=v.generateTopUV(i,s,wt-3,wt-2,wt-1);te(vt[0]),te(vt[1]),te(vt[2])}function It(tt,ct,ut,wt){qt(tt),qt(ct),qt(wt),qt(ct),qt(ut),qt(wt);let vt=s.length/3,Zt=v.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);te(Zt[0]),te(Zt[1]),te(Zt[3]),te(Zt[1]),te(Zt[2]),te(Zt[3])}function qt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function te(tt){a.push(tt.x),a.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return u2(n,i,t)}static fromJSON(t,n){let i=[];for(let a=0,r=t.shapes.length;a<r;a++){let o=n[t.shapes[a]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new O_[s.type]().fromJSON(s)),new e(i,t.options)}},c2={generateTopUV:function(e,t,n,i,s){let a=t[n*3],r=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new rt(a,r),new rt(o,l),new rt(c,u)]},generateSideWallUV:function(e,t,n,i,s,a){let r=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],p=t[s*3+1],m=t[s*3+2],M=t[a*3],_=t[a*3+1],d=t[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new rt(r,1-l),new rt(c,1-f),new rt(h,1-m),new rt(M,1-d)]:[new rt(o,1-l),new rt(u,1-f),new rt(p,1-m),new rt(_,1-d)]}};function u2(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var _u=class e extends As{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=n/l,p=[],m=[],M=[],_=[];for(let d=0;d<u;d++){let v=d*h-r;for(let y=0;y<c;y++){let x=y*f-a;m.push(x,-v,0),M.push(0,0,1),_.push(y/o),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let y=v+c*d,x=v+c*(d+1),A=v+1+c*(d+1),E=v+1+c*d;p.push(y,x,E),p.push(x,A,E)}this.setIndex(p),this.setAttribute("position",new wn(m,3)),this.setAttribute("normal",new wn(M,3)),this.setAttribute("uv",new wn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Jr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(uT(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(uT(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Pn(e){let t={};for(let n=0;n<e.length;n++){let i=Jr(e[n]);for(let s in i)t[s]=i[s]}return t}function uT(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function h2(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var oE={clone:Jr,merge:Pn},f2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ws=class extends Ja{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f2,this.fragmentShader=d2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jr(t.uniforms),this.uniformsGroups=h2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Dd=class extends ws{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vu=class extends Ja{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cp,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Nd=class extends Ja{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=GT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ld=class extends Ja{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ol(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function nd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var $a=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ud=class extends $a{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:N_,endingEnd:N_}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case L_:a=t,o=2*n-i;break;case U_:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case L_:r=t,l=2*i-n;break;case U_:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(i-n)/(s-n),M=m*m,_=M*m,d=-h*_+2*h*M-h*m,v=(1+h)*_+(-1.5-2*h)*M+(-.5+h)*m+1,y=(-1-p)*_+(1.5+p)*M+.5*m,x=p*_-p*M;for(let A=0;A!==o;++A)a[A]=d*r[u+A]+v*r[c+A]+y*r[l+A]+x*r[f+A];return a}},Od=class extends $a{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(s-n),f=1-u;for(let h=0;h!==o;++h)a[h]=r[c+h]*f+r[l+h]*u;return a}},Id=class extends $a{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pd=class extends $a{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-n)/(s-n),M=1-m;for(let _=0;_!==o;++_)a[_]=r[c+_]*M+r[l+_]*m;return a}let h=o*2,p=t-1;for(let m=0;m!==o;++m){let M=r[c+m],_=r[l+m],d=p*h+m*2,v=f[d],y=f[d+1],x=t*h+m*2,A=u[x],E=u[x+1],g=m2(i,n,v,A,s);a[m]=lE(g,M,y,E,_)}return a}};function lE(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function p2(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function m2(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=lE(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=p2(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var bi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ol(n,this.TimeBufferType),this.values=ol(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ol(t.times,Array),values:ol(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),nd(t.settings)&&(i.settings={inTangents:ol(t.settings.inTangents,Array),outTangents:ol(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Id(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Od(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ud(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Pd(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Kc:n=this.InterpolantFactoryMethodDiscrete;break;case _d:n=this.InterpolantFactoryMethodLinear;break;case rd:n=this.InterpolantFactoryMethodSmooth;break;case D_:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kc;case this.InterpolantFactoryMethodLinear:return _d;case this.InterpolantFactoryMethodSmooth:return rd;case this.InterpolantFactoryMethodBezier:return D_}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;nd(this.settings)&&(hT(this.settings.inTangents,t),hT(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;nd(this.settings)&&(fT(this.settings.inTangents,t),fT(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&s3(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rd,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,p=f+i;for(let m=0;m!==i;++m){let M=n[f+m];if(M!==n[h+m]||M!==n[p+m]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let f=o*i,h=r*i;for(let p=0;p!==i;++p)n[h+p]=n[f+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,nd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hT(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function fT(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=_d;var tr=class extends bi{constructor(t,n,i){super(t,n,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Kc;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var zd=class extends bi{constructor(t,n,i,s){super(t,n,i,s)}};zd.prototype.ValueTypeName="color";var Bd=class extends bi{constructor(t,n,i,s){super(t,n,i,s)}};Bd.prototype.ValueTypeName="number";var Fd=class extends $a{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let u=c+o;c!==u;c+=4)xi.slerpFlat(a,0,r,c-o,r,c,l);return a}},yu=class extends bi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Fd(this.times,this.values,this.getValueSize(),t)}};yu.prototype.ValueTypeName="quaternion";yu.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends bi{constructor(t,n,i){super(t,n,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Kc;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Hd=class extends bi{constructor(t,n,i,s){super(t,n,i,s)}};Hd.prototype.ValueTypeName="vector";var Gd=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cE=new Gd,Vd=class{constructor(t){this.manager=t!==void 0?t:cE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vd.DEFAULT_MATERIAL_NAME="__DEFAULT";var xu=class extends ti{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Su=class extends xu{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},R_=new Fe,dT=new F,pT=new F,kd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;dT.setFromMatrixPosition(t.matrixWorld),n.position.copy(dT),pT.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(pT),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){R_.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(R_,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===fl||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(R_)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},id=new F,sd=new xi,Ss=new F,Mu=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(id,sd,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(id,sd,Ss.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){let s=super.updateWorldMatrix(t,n,i);return this.matrixWorld.decompose(id,sd,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(id,sd,Ss.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Za=new F,mT=new rt,gT=new rt,yi=class extends Mu{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Za.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Za.x,Za.y).multiplyScalar(-t/Za.z),Za.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Za.x,Za.y).multiplyScalar(-t/Za.z)}getViewSize(t,n){return this.getViewBounds(t,mT,gT),n.subVectors(gT,mT)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Wc*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var Xr=class extends Mu{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},B_=class extends kd{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bu=class extends xu{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.target=new ti,this.shadow=new B_}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var ll=-90,cl=1,Ml=class extends ti{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yi(ll,cl,t,n);s.layers=this.layers,this.add(s);let a=new yi(ll,cl,t,n);a.layers=this.layers,this.add(a);let r=new yi(ll,cl,t,n);r.layers=this.layers,this.add(r);let o=new yi(ll,cl,t,n);o.layers=this.layers,this.add(o);let l=new yi(ll,cl,t,n);l.layers=this.layers,this.add(l);let c=new yi(ll,cl,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(f,h,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Xd=class extends yi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xv="\\[\\]\\.:\\/",g2=new RegExp("["+xv+"]","g"),Sv="[^"+xv+"]",_2="[^"+xv.replace("\\.","")+"]",v2=/((?:WC+[\/:])*)/.source.replace("WC",Sv),y2=/(WCOD+)?/.source.replace("WCOD",_2),x2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sv),S2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sv),M2=new RegExp("^"+v2+y2+x2+S2+"$"),b2=["material","materials","bones","map"],ad=["__proto__","constructor","prototype"],F_=class{constructor(t,n,i){let s=i||Be.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Be=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(g2,"")}static parseTrackName(t){let n=M2.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);b2.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(ad.includes(i)||ad.includes(n.objectIndex)||ad.includes(s)||ad.includes(a)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(r[a]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=F_;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YO=new Float32Array(1);var bl=class{constructor(t=1,n=0,i=0){this.radius=t,this.phi=n,this.theta=i}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(jt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var H_=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};var Tu=class extends Qi{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Mv(e,t,n,i){let s=T2(i);switch(n){case ov:return e*t;case cv:return e*t/s.components*s.byteLength;case Kd:return e*t/s.components*s.byteLength;case rr:return e*t*2/s.components*s.byteLength;case Jd:return e*t*2/s.components*s.byteLength;case lv:return e*t*3/s.components*s.byteLength;case es:return e*t*4/s.components*s.byteLength;case jd:return e*t*4/s.components*s.byteLength;case Cu:case Ru:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Du:case Nu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $d:case ep:return Math.max(e,16)*Math.max(t,8)/4;case Qd:case tp:return Math.max(e,8)*Math.max(t,8)/2;case np:case ip:case ap:case rp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case sp:case Lu:case op:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case up:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case mp:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _p:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case vp:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case yp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Sp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Mp:case bp:case Tp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ep:case Ap:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Uu:case wp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function T2(e){switch(e){case ei:case iv:return{byteLength:1,components:1};case Al:case sv:case ts:return{byteLength:2,components:1};case Yd:case Zd:return{byteLength:2,components:4};case $i:case qd:case Bi:return{byteLength:4,components:1};case av:case rv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function NE(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function A2(e){let t=new WeakMap;function n(l,c){let u=l.array,f=l.usage,h=u.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=e.HALF_FLOAT;else if(u instanceof Uint16Array)m=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=e.SHORT;else if(u instanceof Uint32Array)m=e.UNSIGNED_INT;else if(u instanceof Int32Array)m=e.INT;else if(u instanceof Int8Array)m=e.BYTE;else if(u instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(e.bindBuffer(u,l),h.length===0)e.bufferSubData(u,0,f);else{h.sort(s);let p=0;for(let m=1;m<h.length;m++){let M=h[p],_=h[m];_.start<=M.start+M.count+1?M.count=Math.max(M.count,_.start+_.count-M.start):(++p,h[p]=_)}h.length=p+1;for(let m=0,M=h.length;m<M;m++){let _=h[m];e.bufferSubData(u,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(e.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:a,remove:r,update:o}}var w2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,R2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,O2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,P2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,H2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,G2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,V2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,k2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,J2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,j2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Q2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nD="gl_FragColor = linearToOutputTexel( gl_FragColor );",iD=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sD=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,aD=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rD=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,oD=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lD=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cD=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uD=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hD=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fD=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dD=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pD=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mD=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gD=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_D=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,vD=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yD=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xD=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SD=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MD=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bD=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,TD=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ED=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,AD=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CD=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,RD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,DD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ND=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,UD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ID=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,PD=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HD=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VD=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,WD=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,KD=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,JD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QD=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$D=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eN=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lN=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cN=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,uN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hN=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dN=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mN=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_N=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yN=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xN=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,SN=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,MN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,TN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,EN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,AN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wN=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RN=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LN=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,UN=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ON=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,IN=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,PN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BN=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,FN=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,HN=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,GN=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VN=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kN=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XN=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,WN=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qN=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,YN=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ZN=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,KN=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JN=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jN=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QN=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$N=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tL=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eL=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nL=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iL=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sL=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,aL=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:w2,alphahash_pars_fragment:C2,alphamap_fragment:R2,alphamap_pars_fragment:D2,alphatest_fragment:N2,alphatest_pars_fragment:L2,aomap_fragment:U2,aomap_pars_fragment:O2,batching_pars_vertex:I2,batching_vertex:P2,begin_vertex:z2,beginnormal_vertex:B2,bsdfs:F2,iridescence_fragment:H2,bumpmap_pars_fragment:G2,clipping_planes_fragment:V2,clipping_planes_pars_fragment:k2,clipping_planes_pars_vertex:X2,clipping_planes_vertex:W2,color_fragment:q2,color_pars_fragment:Y2,color_pars_vertex:Z2,color_vertex:K2,common:J2,defaultnormal_vertex:j2,displacementmap_pars_vertex:Q2,displacementmap_vertex:$2,emissivemap_fragment:tD,emissivemap_pars_fragment:eD,colorspace_fragment:nD,colorspace_pars_fragment:iD,envmap_fragment:sD,envmap_common_pars_fragment:aD,envmap_pars_fragment:rD,envmap_pars_vertex:oD,envmap_physical_pars_fragment:vD,envmap_vertex:lD,fog_vertex:cD,fog_pars_vertex:uD,fog_fragment:hD,fog_pars_fragment:fD,gradientmap_pars_fragment:dD,lightmap_pars_fragment:pD,lights_lambert_fragment:mD,lights_lambert_pars_fragment:gD,lights_pars_begin:_D,lights_toon_fragment:yD,lights_toon_pars_fragment:xD,lights_phong_fragment:SD,lights_phong_pars_fragment:MD,lights_physical_fragment:bD,lights_physical_pars_fragment:TD,lights_fragment_begin:ED,lights_fragment_maps:AD,lights_fragment_end:wD,lightprobes_pars_fragment:CD,logdepthbuf_fragment:RD,logdepthbuf_pars_fragment:DD,logdepthbuf_pars_vertex:ND,logdepthbuf_vertex:LD,map_fragment:UD,map_pars_fragment:OD,map_particle_fragment:ID,map_particle_pars_fragment:PD,metalnessmap_fragment:zD,metalnessmap_pars_fragment:BD,morphinstance_vertex:FD,morphcolor_vertex:HD,morphnormal_vertex:GD,morphtarget_pars_vertex:VD,morphtarget_vertex:kD,normal_fragment_begin:XD,normal_fragment_maps:WD,normal_pars_fragment:qD,normal_pars_vertex:YD,normal_vertex:ZD,normalmap_pars_fragment:KD,clearcoat_normal_fragment_begin:JD,clearcoat_normal_fragment_maps:jD,clearcoat_pars_fragment:QD,iridescence_pars_fragment:$D,opaque_fragment:tN,packing:eN,premultiplied_alpha_fragment:nN,project_vertex:iN,dithering_fragment:sN,dithering_pars_fragment:aN,roughnessmap_fragment:rN,roughnessmap_pars_fragment:oN,shadowmap_pars_fragment:lN,shadowmap_pars_vertex:cN,shadowmap_vertex:uN,shadowmask_pars_fragment:hN,skinbase_vertex:fN,skinning_pars_vertex:dN,skinning_vertex:pN,skinnormal_vertex:mN,specularmap_fragment:gN,specularmap_pars_fragment:_N,tonemapping_fragment:vN,tonemapping_pars_fragment:yN,transmission_fragment:xN,transmission_pars_fragment:SN,uv_pars_fragment:MN,uv_pars_vertex:bN,uv_vertex:TN,worldpos_vertex:EN,background_vert:AN,background_frag:wN,backgroundCube_vert:CN,backgroundCube_frag:RN,cube_vert:DN,cube_frag:NN,depth_vert:LN,depth_frag:UN,distance_vert:ON,distance_frag:IN,equirect_vert:PN,equirect_frag:zN,linedashed_vert:BN,linedashed_frag:FN,meshbasic_vert:HN,meshbasic_frag:GN,meshlambert_vert:VN,meshlambert_frag:kN,meshmatcap_vert:XN,meshmatcap_frag:WN,meshnormal_vert:qN,meshnormal_frag:YN,meshphong_vert:ZN,meshphong_frag:KN,meshphysical_vert:JN,meshphysical_frag:jN,meshtoon_vert:QN,meshtoon_frag:$N,points_vert:tL,points_frag:eL,shadow_vert:nL,shadow_frag:iL,sprite_vert:sL,sprite_frag:aL},zu=class extends Si{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new au(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Qa(5,5,5),a=new ws({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:Wr});a.uniforms.tEquirect.value=n;let r=new zi(s,a),o=n.minFilter;return n.minFilter===Yr&&(n.minFilter=kn),new Ml(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Np=class{constructor(t,n){this._renderer=t,this._name=n,this._cubeCamera=new Ml(1,10,null),this._boxMesh=new zi(new Qa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,n){let i;return t.mapping===oa||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=hE(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uE(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(n,0,i),n}render(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hE(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uE(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lp(e,t,n){return new zu(e,{minFilter:Yr,generateMipmaps:t,type:ts,colorSpace:Jc,depthBuffer:n})}function Cl(e,t,n){return new ws({name:e,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:n,side:Xn,blending:Wr,depthTest:!1,depthWrite:!1})}function uE(e){return Cl(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hE(e){return Cl(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rL=256,fE=256,oL=512,Ev=class{constructor(t){this._cubeMapGenerator=new Np(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,n,i=null){let s=n*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Ou(6/a),16),rL),o=Math.min(2*r,fE),l=2/o,c=2/r,u=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Lp(r,!1,!1),i.texture.minFilter=kn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lL());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let n=t.image,s=t.mapping===oa||t.mapping===ar?n[0].width||n[0].image.width:n.width/8,a=Math.min(Math.max(Ou(s),fE),oL);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lp(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function lL(){return Cl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ls={basic:{uniforms:Pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Pn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Pn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new oe(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Pn([bt.points,bt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Pn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Pn([bt.common,bt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Pn([bt.sprite,bt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Pn([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Pn([bt.lights,bt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Ls.physical={uniforms:Pn([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Rp={r:0,b:0,g:0},cL=new Fe,LE=new Wt;LE.set(-1,0,0,0,1,0,0,0,1);function uL(e,t,n,i,s,a){let r=new oe(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,p=new WeakMap,m=null;function M(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let g=E.mapping;(g===oa||g===ar||g===Au||g===wu)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=_(A):E=t.get(E)}return E}function _(A){let E=A.background,g=p.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(A,g));let S=A.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==S){let L=E.image;if(!(L&&(E.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new Ev(e)),g.renderTarget=m.fromTexture(E,S,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function d(A){let E=!1,g=M(A);g===null?y(r,o):g&&g.isColor&&(y(g,1),E=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(A,E){let g=M(E);g&&g.isCubeTexture?(c===void 0&&(c=new zi(new Qa(1,1,1),new ws({name:"BackgroundCubeMaterial",uniforms:Jr(Ls.backgroundCube.uniforms),vertexShader:Ls.backgroundCube.vertexShader,fragmentShader:Ls.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cL.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(LE),c.material.toneMapped=he.getTransfer(g.colorSpace)!==Me,(u!==g||f!==g.version||h!==e.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=e.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new zi(new _u(2,2),new ws({name:"BackgroundMaterial",uniforms:Jr(Ls.background.uniforms),vertexShader:Ls.background.vertexShader,fragmentShader:Ls.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=he.getTransfer(g.colorSpace)!==Me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=e.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,E){A.getRGB(Rp,yv(e)),n.buffers.color.setClear(Rp.r,Rp.g,Rp.b,E,a)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return r},setClearColor:function(A,E=1){r.set(A),o=E,y(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(r,o)},render:d,addToRenderList:v,dispose:x}}function hL(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(C,D,N,P,B){let k=!1,z=f(C,P,N,D);a!==z&&(a=z,c(a.object)),k=p(C,P,N,B),k&&m(C,P,N,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,x(C,D,N,P),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function u(C){return e.deleteVertexArray(C)}function f(C,D,N,P){let B=P.wireframe===!0,k=i[D.id];k===void 0&&(k={},i[D.id]=k);let z=C.isInstancedMesh===!0?C.id:0,q=k[z];q===void 0&&(q={},k[z]=q);let H=q[N.id];H===void 0&&(H={},q[N.id]=H);let K=H[B];return K===void 0&&(K=h(l()),H[B]=K),K}function h(C){let D=[],N=[],P=[];for(let B=0;B<n;B++)D[B]=0,N[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:P,object:C,attributes:{},index:null}}function p(C,D,N,P){let B=a.attributes,k=D.attributes,z=0,q=N.getAttributes();for(let H in q)if(q[H].location>=0){let et=B[H],lt=k[H];if(lt===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;z++}return a.attributesNum!==z||a.index!==P}function m(C,D,N,P){let B={},k=D.attributes,z=0,q=N.getAttributes();for(let H in q)if(q[H].location>=0){let et=k[H];et===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(et=C.instanceColor));let lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),B[H]=lt,z++}a.attributes=B,a.attributesNum=z,a.index=P}function M(){let C=a.newAttributes;for(let D=0,N=C.length;D<N;D++)C[D]=0}function _(C){d(C,0)}function d(C,D){let N=a.newAttributes,P=a.enabledAttributes,B=a.attributeDivisors;N[C]=1,P[C]===0&&(e.enableVertexAttribArray(C),P[C]=1),B[C]!==D&&(e.vertexAttribDivisor(C,D),B[C]=D)}function v(){let C=a.newAttributes,D=a.enabledAttributes;for(let N=0,P=D.length;N<P;N++)D[N]!==C[N]&&(e.disableVertexAttribArray(N),D[N]=0)}function y(C,D,N,P,B,k,z){z===!0?e.vertexAttribIPointer(C,D,N,B,k):e.vertexAttribPointer(C,D,N,P,B,k)}function x(C,D,N,P){M();let B=P.attributes,k=N.getAttributes(),z=D.defaultAttributeValues;for(let q in k){let H=k[q];if(H.location>=0){let K=B[q];if(K===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let et=K.normalized,lt=K.itemSize,At=t.get(K);if(At===void 0)continue;let W=At.buffer,nt=At.type,xt=At.bytesPerElement,Nt=nt===e.INT||nt===e.UNSIGNED_INT||K.gpuType===qd;if(K.isInterleavedBufferAttribute){let ht=K.data,Ot=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,xe=K.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let It=0;It<H.locationSize;It++)d(H.location+It,ht.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let It=0;It<H.locationSize;It++)_(H.location+It);e.bindBuffer(e.ARRAY_BUFFER,W);for(let It=0;It<H.locationSize;It++)y(H.location+It,lt/H.locationSize,nt,et,Ot*xt,(xe+lt/H.locationSize*It)*xt,Nt)}else{if(K.isInstancedBufferAttribute){for(let ht=0;ht<H.locationSize;ht++)d(H.location+ht,K.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ht=0;ht<H.locationSize;ht++)_(H.location+ht);e.bindBuffer(e.ARRAY_BUFFER,W);for(let ht=0;ht<H.locationSize;ht++)y(H.location+ht,lt/H.locationSize,nt,et,lt*xt,lt/H.locationSize*ht*xt,Nt)}}else if(z!==void 0){let et=z[q];if(et!==void 0)switch(et.length){case 2:e.vertexAttrib2fv(H.location,et);break;case 3:e.vertexAttrib3fv(H.location,et);break;case 4:e.vertexAttrib4fv(H.location,et);break;default:e.vertexAttrib1fv(H.location,et)}}}}v()}function A(){L();for(let C in i){let D=i[C];for(let N in D){let P=D[N];for(let B in P){let k=P[B];for(let z in k)u(k[z].object),delete k[z];delete P[B]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;let D=i[C.id];for(let N in D){let P=D[N];for(let B in P){let k=P[B];for(let z in k)u(k[z].object),delete k[z];delete P[B]}}delete i[C.id]}function g(C){for(let D in i){let N=i[D];for(let P in N){let B=N[P];if(B[C.id]===void 0)continue;let k=B[C.id];for(let z in k)u(k[z].object),delete k[z];delete B[C.id]}}}function S(C){for(let D in i){let N=i[D],P=C.isInstancedMesh===!0?C.id:0,B=N[P];if(B!==void 0){for(let k in B){let z=B[k];for(let q in z)u(z[q].object),delete z[q];delete B[k]}delete N[P],Object.keys(N).length===0&&delete i[D]}}}function L(){w(),r=!0,a!==s&&(a=s,c(a.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:_,disableUnusedAttributes:v}}function fL(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,u){u!==0&&(e.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];n.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function dL(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==es&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ei&&g!==Bi&&!S&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,maxSamples:A,samples:E}}function pL(e){let t=this,n=null,i=0,s=!1,a=!1,r=new vi,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){n=u(f,h,0)},this.setState=function(f,h,p){let m=f.clippingPlanes,M=f.clipIntersection,_=f.clipShadows,d=e.get(f);if(!s||m===null||m.length===0||a&&!_)a?u(null):c();else{let v=a?0:i,y=v*4,x=d.clippingState||null;l.value=x,x=u(m,h,y,p);for(let A=0;A!==y;++A)x[A]=n[A];d.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,p,m){let M=f!==null?f.length:0,_=null;if(M!==0){if(_=l.value,m!==!0||_===null){let d=p+M*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<d)&&(_=new Float32Array(d));for(let y=0,x=p;y!==M;++y,x+=4)r.copy(f[y]).applyMatrix4(v,o),r.normal.toArray(_,x),_[x+3]=r.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,_}}var dE=256,mL=3,gL=20,UE=256,OE=16,_L=3,vL=new F,yL=new oe,Up=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Np(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=vL}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(yL));let _=new Ml(i,s,u);return _.position.copy(o),_.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,t.background=M,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(dE,Ou(t))}_fromTexture(t,n){t.mapping===oa||t.mapping===ar?this._setSize(t.image.length===0?dE:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=Lp(t,!1,!1),i=Math.log2(t)-mL;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lp(n,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xL(),this._integrationMaterial=SL());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/OE);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-_L)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(UE*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=ML());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,i)}};function xL(){return Cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${UE}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function SL(){return Cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:OE}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ML(){return Cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gL}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bL(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?r(h):a(h)}function a(h){if(h&&h.isTexture){let p=h.mapping;if(p===Au||p===wu)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let M=new zu(m.height);return M.fromEquirectangularTexture(e,h),t.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,m=p===Au||p===wu,M=p===oa||p===ar;if(m||M){let _=n.get(h),d=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Up(e)),_=m?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,n.set(h,_),_.texture;if(_!==void 0)return _.texture;{let v=h.image;return m&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new Up(e)),_=m?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,n.set(h,_),h.addEventListener("dispose",u),_.texture):null}}}return h}function o(h,p){return p===Au?h.mapping=oa:p===wu&&(h.mapping=ar),h}function l(h){let p=0,m=6;for(let M=0;M<m;M++)h[M]!==void 0&&p++;return p===m}function c(h){let p=h.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let m=n.get(p);m!==void 0&&(n.delete(p),m.dispose())}function f(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function TL(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&bs("WebGLRenderer: "+i+" extension not supported."),s}}}function EL(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete s[m.id],r.unregister(m);let M=a.get(m);M&&(t.remove(M),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),r.register(M,M.id,M),n.memory.geometries++),M}function u(m){let M=m.attributes;for(let _ in M)t.update(M[_],e.ARRAY_BUFFER)}function f(m){let M=m.index,_=m.attributes.position,d=0;if(_===void 0)return;let v=M!==null?M.count:_.count-1,y=_.count>=65535?su:iu,x=new y(Math.ceil(v/3)*6,1),A=x.array;if(M!==null){let g=M.array;d=M.version;for(let S=0,L=0;S<v;S+=3){let w=g[S+0],C=g[S+1],D=g[S+2];A[L++]=w,A[L++]=C,A[L++]=C,A[L++]=D,A[L++]=D,A[L++]=w}}else{d=_.version;for(let g=0,S=0;g<v;g+=3){let L=g+0,w=g+1,C=g+2;A[S++]=L,A[S++]=w,A[S++]=w,A[S++]=C,A[S++]=C,A[S++]=L}}x.version=d;let E=a.get(m);E&&t.remove(E),a.set(m,x)}function h(m){let M=a.get(m);if(M){let _=m.index;_!==null&&M.version<_.version&&f(m)}else f(m);return a.get(m)}function p(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function AL(e,t,n){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,h){e.drawElements(i,h,a,f*r),n.update(h,i,1)}function c(f,h,p){p!==0&&(e.drawElementsInstanced(i,h,a,f*r,p),n.update(h,i,p))}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,f,0,p);let M=0;for(let _=0;_<p;_++)M+=h[_];n.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function wL(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Ft("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function CL(e,t,n){let i=new WeakMap,s=new Pe;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let L=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),M===!0&&(y=3);let x=o.attributes.position.count*y,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*A*4*f),g=new $c(E,x,A,f);g.type=Bi,g.needsUpdate=!0;let S=y*4;for(let w=0;w<f;w++){let C=_[w],D=d[w],N=v[w],P=x*A*4*w;for(let B=0;B<C.count;B++){let k=B*S;p===!0&&(s.fromBufferAttribute(C,B),E[P+k+0]=s.x,E[P+k+1]=s.y,E[P+k+2]=s.z,E[P+k+3]=0),m===!0&&(s.fromBufferAttribute(D,B),E[P+k+4]=s.x,E[P+k+5]=s.y,E[P+k+6]=s.z,E[P+k+7]=0),M===!0&&(s.fromBufferAttribute(N,B),E[P+k+8]=s.x,E[P+k+9]=s.y,E[P+k+10]=s.z,E[P+k+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:g,size:new rt(x,A)},i.set(o,h),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:a}}function RL(e,t,n,i,s){let a=new WeakMap;function r(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(a.get(h)!==u&&(t.update(h),a.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==u&&(p.update(),a.set(p,u))}return h}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:r,dispose:o}}var DL={[Z_]:"LINEAR_TONE_MAPPING",[K_]:"REINHARD_TONE_MAPPING",[J_]:"CINEON_TONE_MAPPING",[j_]:"ACES_FILMIC_TONE_MAPPING",[$_]:"AGX_TONE_MAPPING",[tv]:"NEUTRAL_TONE_MAPPING",[Q_]:"CUSTOM_TONE_MAPPING"};function NL(e,t,n,i,s,a){let r=new Si(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new As;u.setAttribute("position",new wn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wn([0,2,0,0,2,0],2));let f=new Dd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new zi(u,f),p=new Xr(-1,1,1,-1,0,1),m=null,M=null,_=!1,d,v=null,y=[],x=!1,A=performance.now();this.setSize=function(E,g){r.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let S=0;S<y.length;S++){let L=y[S];L.setSize&&L.setSize(E,g)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;let g=r.width,S=r.height;y.length>0&&o===null&&(o=new Si(g,S,{type:ts,depthBuffer:!1,stencilBuffer:!1}),l=new Si(g,S,{type:ts,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&y.some(w=>w.needsDepthTexture===!0);L!==(r.depthTexture!==null)&&(L===!0&&c===null&&(c=new ra(g,S),a===!0&&(c.format=Ds,c.type=Zr)),r.dispose(),r.depthTexture=L?c:null,r.resolveDepthBuffer=L,r.storeMultisampledDepthBuffer=L);for(let w=0;w<y.length;w++){let C=y[w];C.setSize&&C.setSize(g,S),L&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,g){if(_||E.toneMapping===Rs&&y.length===0)return!1;if(v=g,g!==null){let S=g.width,L=g.height;(r.width!==S||r.height!==L)&&this.setSize(S,L)}return x===!1&&E.setRenderTarget(r),d=E.toneMapping,E.toneMapping=Rs,!0},this.hasRenderPass=function(){return x},this.end=function(E){E.toneMapping=d,_=!0;let g=performance.now(),S=(g-A)/1e3;A=g;let L=r,w=o;for(let C=0;C<y.length;C++){let D=y[C];D.enabled!==!1&&(D.render(E,w,L,S),D.needsSwap!==!1&&(L=w,w=w===o?l:o))}if(m!==E.outputColorSpace||M!==E.toneMapping){m=E.outputColorSpace,M=E.toneMapping,f.defines={},he.getTransfer(m)===Me&&(f.defines.SRGB_TRANSFER="");let C=DL[M];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,E.setRenderTarget(v),E.render(h,p),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var IE=new $n,PE=new ra(1,1),zE=new ru(1),BE=new $c,FE=new xd,HE=new au,pE=[],mE=[],gE=new Float32Array(16),_E=new Float32Array(9),vE=new Float32Array(4);function Rl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=pE[s];if(a===void 0&&(a=new Float32Array(s),pE[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function un(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function hn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ip(e,t){let n=mE[t];n===void 0&&(n=new Int32Array(t),mE[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function LL(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function UL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2fv(this.addr,t),hn(n,t)}}function OL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(un(n,t))return;e.uniform3fv(this.addr,t),hn(n,t)}}function IL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4fv(this.addr,t),hn(n,t)}}function PL(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hn(n,t)}else{if(un(n,i))return;vE.set(i),e.uniformMatrix2fv(this.addr,!1,vE),hn(n,i)}}function zL(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hn(n,t)}else{if(un(n,i))return;_E.set(i),e.uniformMatrix3fv(this.addr,!1,_E),hn(n,i)}}function BL(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hn(n,t)}else{if(un(n,i))return;gE.set(i),e.uniformMatrix4fv(this.addr,!1,gE),hn(n,i)}}function FL(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function HL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2iv(this.addr,t),hn(n,t)}}function GL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3iv(this.addr,t),hn(n,t)}}function VL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4iv(this.addr,t),hn(n,t)}}function kL(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function XL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2uiv(this.addr,t),hn(n,t)}}function WL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3uiv(this.addr,t),hn(n,t)}}function qL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4uiv(this.addr,t),hn(n,t)}}function Pp(e){return e.version===0&&(e.compareFunction=fv,e.needsUpdate=!0),e}function YL(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=Pp(PE):a=IE,n.setTexture2D(t||a,s)}function ZL(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||FE,s)}function KL(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Pp(zE):a=HE,n.setTextureCube(t||a,s)}function JL(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||BE,s)}function jL(e){switch(e){case 5126:return LL;case 35664:return UL;case 35665:return OL;case 35666:return IL;case 35674:return PL;case 35675:return zL;case 35676:return BL;case 5124:case 35670:return FL;case 35667:case 35671:return HL;case 35668:case 35672:return GL;case 35669:case 35673:return VL;case 5125:return kL;case 36294:return XL;case 36295:return WL;case 36296:return qL;case 35678:case 36198:case 36298:case 36306:case 35682:return YL;case 35679:case 36299:case 36307:return ZL;case 35680:case 36300:case 36308:case 36293:return KL;case 36289:case 36303:case 36311:case 36292:return JL}}function QL(e,t){e.uniform1fv(this.addr,t)}function $L(e,t){let n=Rl(t,this.size,2);e.uniform2fv(this.addr,n)}function tU(e,t){let n=Rl(t,this.size,3);e.uniform3fv(this.addr,n)}function eU(e,t){let n=Rl(t,this.size,4);e.uniform4fv(this.addr,n)}function nU(e,t){let n=Rl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function iU(e,t){let n=Rl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sU(e,t){let n=Rl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function aU(e,t){e.uniform1iv(this.addr,t)}function rU(e,t){e.uniform2iv(this.addr,t)}function oU(e,t){e.uniform3iv(this.addr,t)}function lU(e,t){e.uniform4iv(this.addr,t)}function cU(e,t){e.uniform1uiv(this.addr,t)}function uU(e,t){e.uniform2uiv(this.addr,t)}function hU(e,t){e.uniform3uiv(this.addr,t)}function fU(e,t){e.uniform4uiv(this.addr,t)}function dU(e,t,n){let i=this.cache,s=t.length,a=Ip(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=Pp(PE):r=IE;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function pU(e,t,n){let i=this.cache,s=t.length,a=Ip(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||FE,a[r])}function mU(e,t,n){let i=this.cache,s=t.length,a=Ip(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Pp(zE):r=HE;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function gU(e,t,n){let i=this.cache,s=t.length,a=Ip(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||BE,a[r])}function _U(e){switch(e){case 5126:return QL;case 35664:return $L;case 35665:return tU;case 35666:return eU;case 35674:return nU;case 35675:return iU;case 35676:return sU;case 5124:case 35670:return aU;case 35667:case 35671:return rU;case 35668:case 35672:return oU;case 35669:case 35673:return lU;case 5125:return cU;case 36294:return uU;case 36295:return hU;case 36296:return fU;case 35678:case 36198:case 36298:case 36306:case 35682:return dU;case 35679:case 36299:case 36307:return pU;case 35680:case 36300:case 36308:case 36293:return mU;case 36289:case 36303:case 36311:case 36292:return gU}}var Av=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=jL(n.type)}},wv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=_U(n.type)}},Cv=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},bv=/(\w+)(\])?(\[|\.)?/g;function yE(e,t){e.seq.push(t),e.map[t.id]=t}function vU(e,t,n){let i=e.name,s=i.length;for(bv.lastIndex=0;;){let a=bv.exec(i),r=bv.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){yE(n,c===void 0?new Av(o,e,t):new wv(o,e,t));break}else{let f=n.map[o];f===void 0&&(f=new Cv(o),yE(n,f)),n=f}}}var wl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);vU(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function xE(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var yU=37297,xU=0;function SU(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var SE=new Wt;function MU(e){he._getMatrix(SE,he.workingColorSpace,e);let t=`mat3( ${SE.elements.map(n=>n.toFixed(4))} )`;switch(he.getTransfer(e)){case jc:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ME(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+SU(e.getShaderSource(t),o)}else return a}function bU(e,t){let n=MU(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var TU={[Z_]:"Linear",[K_]:"Reinhard",[J_]:"Cineon",[j_]:"ACESFilmic",[$_]:"AgX",[tv]:"Neutral",[Q_]:"Custom"};function EU(e,t){let n=TU[t];return n===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Dp=new F;function AU(){he.getLuminanceCoefficients(Dp);let e=Dp.x.toFixed(4),t=Dp.y.toFixed(4),n=Dp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wU(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pu).join(`
`)}function CU(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function RU(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Pu(e){return e!==""}function bE(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function TE(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var DU=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rv(e){return e.replace(DU,NU)}function NU(e,t){let n=$t[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rv(n)}var LU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function EE(e){return e.replace(LU,UU)}function UU(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function AE(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var OU={[Eu]:"SHADOWMAP_TYPE_PCF",[Tl]:"SHADOWMAP_TYPE_VSM"};function IU(e){return OU[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PU={[ar]:"ENVMAP_MODE_REFRACTION"};function zU(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":PU[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BU={[Y_]:"ENVMAP_BLENDING_MULTIPLY",[BT]:"ENVMAP_BLENDING_MIX",[FT]:"ENVMAP_BLENDING_ADD"};function FU(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":BU[e.combine]||"ENVMAP_BLENDING_NONE"}function HU(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=IU(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zU(n),f=FU(n),h=wU(n),p=CU(a),m=s.createProgram(),M,_,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Pu).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Pu).join(`
`),_.length>0&&(_+=`
`)):(M=[AE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pu).join(`
`),_=[AE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Rs?"#define TONE_MAPPING":"",n.toneMapping!==Rs?$t.tonemapping_pars_fragment:"",n.toneMapping!==Rs?EU("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,bU("linearToOutputTexel",n.outputColorSpace),AU(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Pu).join(`
`)),r=Rv(r),r=bE(r,n),r=TE(r,n),o=Rv(o),o=bE(o,n),o=TE(o,n),r=EE(r),o=EE(o),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",n.glslVersion===dv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===dv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=d+M+r,y=d+_+o,x=xE(s,s.VERTEX_SHADER,v),A=xE(s,s.FRAGMENT_SHADER,y);s.attachShader(m,x),s.attachShader(m,A),n.index0AttributeName!==void 0?s.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(w){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(x)||"",N=s.getShaderInfoLog(A)||"",P=C.trim(),B=D.trim(),k=N.trim(),z=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,m,x,A);else{let H=ME(s,x,"vertex"),K=ME(s,A,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+H+`
`+K)}else P!==""?Ht("WebGLProgram: Program Info Log:",P):(B===""||k==="")&&(q=!1);q&&(w.diagnostics={runnable:z,programLog:P,vertexShader:{log:B,prefix:M},fragmentShader:{log:k,prefix:_}})}s.deleteShader(x),s.deleteShader(A),g=new wl(s,m),S=RU(s,m)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,yU)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xU++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=A,this}var GU=0,Dv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Nv(t),n.set(t,i)),i}},Nv=class{constructor(t){this.id=GU++,this.code=t,this.usedTimes=0}};function VU(e){return e===rr||e===Lu||e===Uu}function kU(e,t,n,i,s,a){let r=new tu,o=new Dv,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,L,w,C,D){let N=w.fog,P=C.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||B,k),q=h[g.type],H=i.precision;g.precision!==null&&(H=i.getMaxPrecision(g.precision),H!==g.precision&&Ht("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=K!==void 0?K.length:0,lt=0;P.morphAttributes.position!==void 0&&(lt=1),P.morphAttributes.normal!==void 0&&(lt=2),P.morphAttributes.color!==void 0&&(lt=3);let At,W,nt,xt;if(q){let Mt=Ls[q];At=Mt.vertexShader,W=Mt.fragmentShader}else{At=g.vertexShader,W=g.fragmentShader;let Mt=o.getVertexShaderStage(g),Qt=o.getFragmentShaderStage(g);o.update(g,Mt,Qt),nt=Mt.id,xt=Qt.id}let Nt=e.getRenderTarget(),ht=e.state.buffers.depth.getReversed(),Ot=C.isInstancedMesh===!0,xe=C.isBatchedMesh===!0,It=!!g.map,qt=!!g.matcap,te=!!z,tt=te&&z.isPMREMTexture===!0,ct=!!g.aoMap,ut=!!g.lightMap,wt=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,Zt=!!g.displacementMap,Pt=!!g.emissiveMap,ne=!!g.metalnessMap,le=!!g.roughnessMap,de=g.anisotropy>0,I=g.clearcoat>0,je=g.diffuseRoughness>0,ie=g.dispersion>0,we=g.retroreflectivity>0,ft=g.iridescence>0,qe=g.sheen>0,Bt=g.transmission>0,Xt=de&&!!g.anisotropyMap,R=I&&!!g.clearcoatMap,b=I&&!!g.clearcoatNormalMap,G=I&&!!g.clearcoatRoughnessMap,it=je&&!!g.diffuseRoughnessMap,Q=ft&&!!g.iridescenceMap,dt=ft&&!!g.iridescenceThicknessMap,mt=qe&&!!g.sheenColorMap,J=qe&&!!g.sheenRoughnessMap,j=!!g.specularMap,pt=!!g.specularColorMap,Ct=!!g.specularIntensityMap,U=Bt&&!!g.transmissionMap,Z=Bt&&!!g.thicknessMap,st=!!g.gradientMap,ot=!!g.alphaMap,yt=g.alphaTest>0,St=!!g.alphaHash,Gt=!!g.extensions,at=Rs;g.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(at=e.toneMapping);let Jt=tt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ut={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:At,fragmentShader:W,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:xt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:xe,batchingColor:xe&&C._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&C.instanceColor!==null,instancingMorph:Ot&&C.morphTexture!==null,outputColorSpace:Nt===null?e.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:It,matcap:qt,envMap:te,envMapMode:te&&z.mapping,envMapPMREM:tt,envMapMaxLod:tt?Jt.length-1:null,envMapSize:tt?Jt[0].width:null,aoMap:ct,lightMap:ut,bumpMap:wt,normalMap:vt,displacementMap:Zt,emissiveMap:Pt,normalMapObjectSpace:vt&&g.normalMapType===VT,normalMapTangentSpace:vt&&g.normalMapType===Cp,packedNormalMap:vt&&g.normalMapType===Cp&&VU(g.normalMap.format),metalnessMap:ne,roughnessMap:le,anisotropy:de,anisotropyMap:Xt,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:je,diffuseRoughnessMap:it,dispersion:ie,retroreflection:we,iridescence:ft,iridescenceMap:Q,iridescenceThicknessMap:dt,sheen:qe,sheenColorMap:mt,sheenRoughnessMap:J,specularMap:j,specularColorMap:pt,specularIntensityMap:Ct,transmission:Bt,transmissionMap:U,thicknessMap:Z,gradientMap:st,opaque:g.transparent===!1&&g.blending===El&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:yt,alphaHash:St,combine:g.combine,mapUv:It&&p(g.map.channel),aoMapUv:ct&&p(g.aoMap.channel),lightMapUv:ut&&p(g.lightMap.channel),bumpMapUv:wt&&p(g.bumpMap.channel),normalMapUv:vt&&p(g.normalMap.channel),displacementMapUv:Zt&&p(g.displacementMap.channel),emissiveMapUv:Pt&&p(g.emissiveMap.channel),metalnessMapUv:ne&&p(g.metalnessMap.channel),roughnessMapUv:le&&p(g.roughnessMap.channel),anisotropyMapUv:Xt&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(g.sheenRoughnessMap.channel),specularMapUv:j&&p(g.specularMap.channel),specularColorMapUv:pt&&p(g.specularColorMap.channel),specularIntensityMapUv:Ct&&p(g.specularIntensityMap.channel),transmissionMapUv:U&&p(g.transmissionMap.channel),thicknessMapUv:Z&&p(g.thicknessMap.channel),alphaMapUv:ot&&p(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(vt||de),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(It||ot),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:It&&g.map.isVideoTexture===!0&&he.getTransfer(g.map.colorSpace)===Me,decodeVideoTextureEmissive:Pt&&g.emissiveMap.isVideoTexture===!0&&he.getTransfer(g.emissiveMap.colorSpace)===Me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Cs,flipSided:g.side===Xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Gt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&g.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function M(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)S.push(L),S.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(_(S,g),d(S,g)),S.push(g.customProgramCacheKey),S.join()}function _(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function d(g,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function v(g){let S=h[g.type],L;if(S){let w=Ls[S];L=oE.clone(w.uniforms)}else L=g.uniforms;return L}function y(g,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new HU(e,S,g,s),c.push(L),u.set(S,L)),L}function x(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:v,acquireProgram:y,releaseProgram:x,releaseShaderCache:A,programs:c,dispose:E}}function XU(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function WU(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function wE(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function CE(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,m,M,_,d){let v=e[t];return v===void 0?(v={id:h.id,object:h,geometry:p,material:m,materialVariant:r(h),groupOrder:M,renderOrder:h.renderOrder,z:_,group:d},e[t]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=m,v.materialVariant=r(h),v.groupOrder=M,v.renderOrder=h.renderOrder,v.z=_,v.group=d),t++,v}function l(h,p,m,M,_,d,v){v.reversedDepth===!0&&(_=-_);let y=o(h,p,m,M,_,d);m.transmission>0?i.push(y):m.transparent===!0?s.push(y):n.push(y)}function c(h,p,m,M,_,d){let v=o(h,p,m,M,_,d);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):n.unshift(v)}function u(h,p){n.length>1&&n.sort(h||WU),i.length>1&&i.sort(p||wE),s.length>1&&s.sort(p||wE)}function f(){for(let h=t,p=e.length;h<p;h++){let m=e[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:f,sort:u}}function qU(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new CE,e.set(i,[r])):s>=a.length?(r=new CE,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function YU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new F,color:new oe};break;case"SpotLight":n={position:new F,direction:new F,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new oe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":n={color:new oe,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function ZU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var KU=0;function JU(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function jU(e){let t=new YU,n=ZU(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,a=new Fe,r=new Fe;function o(c){let u=0,f=0,h=0,p=0,m=0,M=0,_=0,d=0,v=0,y=0,x=0,A=0,E=0,g=0,S=0,L=0;c.sort(JU);for(let C=0,D=c.length;C<D;C++){let N=c[C],P=N.color,B=N.intensity,k=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===rr?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=P.r*B,f+=P.g*B,h+=P.b*B;else if(N.isSunLight){let q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,K=n.get(N);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=K,i.sunShadowMap[m]=z;let et=H.getViewportCount();for(let lt=0;lt<et;lt++)i.sunShadowMatrix[M+lt]=H.getMatrix(lt),i.sunShadowCascade[M+lt]=H._cascadeData[lt];M+=et,m++}i.sun[p]=q,p++}else if(N.isDirectionalLight){let q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,K=n.get(N);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,i.directionalShadow[_]=K,i.directionalShadowMap[_]=z,i.directionalShadowMatrix[_]=N.shadow.matrix,A++}i.directional[_]=q,_++}else if(N.isSpotLight){let q=t.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(P).multiplyScalar(B),q.distance=k,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,i.spot[v]=q;let H=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,H.updateMatrices(N),N.castShadow&&L++),i.spotLightMatrix[v]=H.matrix,N.castShadow){let K=n.get(N);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=z,g++}v++}else if(N.isRectAreaLight){let q=t.get(N);q.color.copy(P).multiplyScalar(B),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=q,y++}else if(N.isPointLight){let q=t.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){let H=N.shadow,K=n.get(N);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,i.pointShadow[d]=K,i.pointShadowMap[d]=z,i.pointShadowMatrix[d]=N.shadow.matrix,E++}i.point[d]=q,d++}else if(N.isHemisphereLight){let q=t.get(N);q.skyColor.copy(N.color).multiplyScalar(B),q.groundColor.copy(N.groundColor).multiplyScalar(B),i.hemi[x]=q,x++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let w=i.hash;(w.sunLength!==p||w.directionalLength!==_||w.pointLength!==d||w.spotLength!==v||w.rectAreaLength!==y||w.hemiLength!==x||w.numSunShadows!==m||w.numDirectionalShadows!==A||w.numPointShadows!==E||w.numSpotShadows!==g||w.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=_,i.spot.length=v,i.rectArea.length=y,i.point.length=d,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,w.sunLength=p,w.directionalLength=_,w.pointLength=d,w.spotLength=v,w.rectAreaLength=y,w.hemiLength=x,w.numSunShadows=m,w.numDirectionalShadows=A,w.numPointShadows=E,w.numSpotShadows=g,w.numSpotMaps=S,i.version=KU++)}function l(c,u){let f=0,h=0,p=0,m=0,M=0,_=0,d=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let x=c[v];if(x.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(d),f++}else if(x.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),h++}else if(x.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),m++}else if(x.isRectAreaLight){let A=i.rectArea[M];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(d),r.identity(),a.copy(x.matrixWorld),a.premultiply(d),r.extractRotation(a),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),M++}else if(x.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){let A=i.hemi[_];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(d),_++}}}return{setup:o,setupView:l,state:i}}function RE(e){let t=new jU(e),n=[],i=[],s=[];function a(f){u.camera=f,n.length=0,i.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):n.push(f)}function o(f){i.push(f)}function l(){t.setup(n),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(n,f)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function QU(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new RE(e),t.set(s,[o])):a>=r.length?(o=new RE(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var $U=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tO=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,eO=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],nO=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],DE=new Fe,Iu=new F,Tv=new F;function iO(e,t,n){let i=new ja,s=new rt,a=new rt,r=new Pe,o=new Nd,l=new Ld,c={},u=n.maxTextureSize,f={[sr]:Xn,[Xn]:sr,[Cs]:Cs},h=new ws({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:$U,fragmentShader:tO}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new As;m.setAttribute("position",new Ts(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new zi(m,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let d=this.type;this.render=function(E,g,S){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||E.length===0)return;this.type===yT&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Eu);let L=e.getRenderTarget(),w=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),D=e.state;D.setBlending(Wr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=d!==this.type;N&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=E.length;P<B;P++){let k=E[P],z=k.shadow;if(z===void 0){Ht("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let q=z.getFrameExtents();s.multiply(q),a.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/q.x),s.x=a.x*q.x,z.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/q.y),s.y=a.y*q.y,z.mapSize.y=a.y));let H=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Tl){if(k.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Si(s.x,s.y,{format:rr,type:ts,minFilter:kn,magFilter:kn,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new ra(s.x,s.y,Bi),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Es,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We}else k.isPointLight?(z.map=new zu(s.x),z.map.depthTexture=new ru(s.x,$i)):(z.map=new Si(s.x,s.y),z.map.depthTexture=new ra(s.x,s.y,$i)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Es,this.type===Eu?(z.map.depthTexture.compareFunction=H?hv:uv,z.map.depthTexture.minFilter=kn,z.map.depthTexture.magFilter=kn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,S);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let lt=0;lt<K;lt++){let At=z.getCamera(lt);if(k.isPointLight){let W=z.camera,nt=z.matrix,xt=k.distance||W.far;xt!==W.far&&(W.far=xt,W.updateProjectionMatrix()),Iu.setFromMatrixPosition(k.matrixWorld),W.position.copy(Iu),Tv.copy(W.position),Tv.add(eO[lt]),W.up.copy(nO[lt]),W.lookAt(Tv),W.updateMatrixWorld(),nt.makeTranslation(-Iu.x,-Iu.y,-Iu.z),DE.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(DE,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,lt),e.clear();else{lt===0&&(e.setRenderTarget(z.map),e.clear());let W=z.getViewport(lt);r.set(a.x*W.x,a.y*W.y,a.x*W.z,a.y*W.w),D.viewport(r)}i=z.getFrustum(lt),x(g,S,At,k,et,this.type)}z.isPointLightShadow!==!0&&this.type===Tl&&v(z,S),z.needsUpdate=!1}d=this.type,_.needsUpdate=!1,e.setRenderTarget(L,w,C)};function v(E,g){let S=t.update(M);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Si(s.x,s.y,{format:rr,type:ts}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(g,null,S,h,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(g,null,S,p,M,null)}function y(E,g,S,L){let w=null,C=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)w=C;else if(w=S.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=w.uuid,N=g.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let B=P[N];B===void 0&&(B=w.clone(),P[N]=B,g.addEventListener("dispose",A)),w=B}if(w.visible=g.visible,w.wireframe=g.wireframe,L===Tl?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:f[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=e.properties.get(w);D.light=S}return w}function x(E,g,S,L,w,C){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Tl)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let P=t.update(E),B=E.material;if(Array.isArray(B)){let k=P.groups;for(let z=0,q=k.length;z<q;z++){let H=k[z],K=B[H.materialIndex];if(K&&K.visible){let et=y(E,K,L,C);E.onBeforeShadow(e,E,g,S,P,et,H),e.renderBufferDirect(S,null,P,et,E,H),E.onAfterShadow(e,E,g,S,P,et,H)}}}else if(B.visible){let k=y(E,B,L,C);E.onBeforeShadow(e,E,g,S,P,k,null),e.renderBufferDirect(S,null,P,k,E,null),E.onAfterShadow(e,E,g,S,P,k,null)}}let N=E.children;for(let P=0,B=N.length;P<B;P++)x(N[P],g,S,L,w,C)}function A(E){E.target.removeEventListener("dispose",A);for(let S in c){let L=c[S],w=E.target.uuid;w in L&&(L[w].dispose(),delete L[w])}}}function sO(e,t){function n(){let U=!1,Z=new Pe,st=null,ot=new Pe(0,0,0,0);return{setMask:function(yt){st!==yt&&!U&&(e.colorMask(yt,yt,yt,yt),st=yt)},setLocked:function(yt){U=yt},setClear:function(yt,St,Gt,at,Jt){Jt===!0&&(yt*=at,St*=at,Gt*=at),Z.set(yt,St,Gt,at),ot.equals(Z)===!1&&(e.clearColor(yt,St,Gt,at),ot.copy(Z))},reset:function(){U=!1,st=null,ot.set(-1,0,0,0)}}}function i(){let U=!1,Z=!1,st=null,ot=null,yt=null;return{setReversed:function(St){if(Z!==St){let Gt=t.get("EXT_clip_control");St?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Z=St;let at=yt;yt=null,this.setClear(at)}},getReversed:function(){return Z},setTest:function(St){St?ht(e.DEPTH_TEST):Ot(e.DEPTH_TEST)},setMask:function(St){st!==St&&!U&&(e.depthMask(St),st=St)},setFunc:function(St){if(Z&&(St=$T[St]),ot!==St){switch(St){case ld:e.depthFunc(e.NEVER);break;case cd:e.depthFunc(e.ALWAYS);break;case ud:e.depthFunc(e.LESS);break;case hl:e.depthFunc(e.LEQUAL);break;case hd:e.depthFunc(e.EQUAL);break;case fd:e.depthFunc(e.GEQUAL);break;case dd:e.depthFunc(e.GREATER);break;case pd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ot=St}},setLocked:function(St){U=St},setClear:function(St){yt!==St&&(yt=St,Z&&(St=1-St),e.clearDepth(St))},reset:function(){U=!1,st=null,ot=null,yt=null,Z=!1}}}function s(){let U=!1,Z=null,st=null,ot=null,yt=null,St=null,Gt=null,at=null,Jt=null;return{setTest:function(Ut){U||(Ut?ht(e.STENCIL_TEST):Ot(e.STENCIL_TEST))},setMask:function(Ut){Z!==Ut&&!U&&(e.stencilMask(Ut),Z=Ut)},setFunc:function(Ut,Mt,Qt){(st!==Ut||ot!==Mt||yt!==Qt)&&(e.stencilFunc(Ut,Mt,Qt),st=Ut,ot=Mt,yt=Qt)},setOp:function(Ut,Mt,Qt){(St!==Ut||Gt!==Mt||at!==Qt)&&(e.stencilOp(Ut,Mt,Qt),St=Ut,Gt=Mt,at=Qt)},setLocked:function(Ut){U=Ut},setClear:function(Ut){Jt!==Ut&&(e.clearStencil(Ut),Jt=Ut)},reset:function(){U=!1,Z=null,st=null,ot=null,yt=null,St=null,Gt=null,at=null,Jt=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},p=new WeakMap,m=[],M=null,_=!1,d=null,v=null,y=null,x=null,A=null,E=null,g=null,S=new oe(0,0,0),L=0,w=!1,C=null,D=null,N=null,P=null,B=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=q>=2);let K=null,et={},lt=e.getParameter(e.SCISSOR_BOX),At=e.getParameter(e.VIEWPORT),W=new Pe().fromArray(lt),nt=new Pe().fromArray(At);function xt(U,Z,st,ot){let yt=new Uint8Array(4),St=e.createTexture();e.bindTexture(U,St),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Gt=0;Gt<st;Gt++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(Z,0,e.RGBA,1,1,ot,0,e.RGBA,e.UNSIGNED_BYTE,yt):e.texImage2D(Z+Gt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,yt);return St}let Nt={};Nt[e.TEXTURE_2D]=xt(e.TEXTURE_2D,e.TEXTURE_2D,1),Nt[e.TEXTURE_CUBE_MAP]=xt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[e.TEXTURE_2D_ARRAY]=xt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Nt[e.TEXTURE_3D]=xt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ht(e.DEPTH_TEST),r.setFunc(hl),vt(!1),Zt(G_),ht(e.CULL_FACE),ut(Wr);function ht(U){u[U]!==!0&&(e.enable(U),u[U]=!0)}function Ot(U){u[U]!==!1&&(e.disable(U),u[U]=!1)}function xe(U,Z){return U===e.FRAMEBUFFER?h[e.DRAW_FRAMEBUFFER]===Z&&h[e.READ_FRAMEBUFFER]===Z?!1:(e.bindFramebuffer(e.FRAMEBUFFER,Z),h[e.DRAW_FRAMEBUFFER]=Z,h[e.READ_FRAMEBUFFER]=Z,!0):h[U]===Z?!1:(e.bindFramebuffer(U,Z),h[U]=Z,!0)}function It(U){return U===e.FRAMEBUFFER&&(U=e.DRAW_FRAMEBUFFER),h[U]||null}function qt(U,Z){let st=m,ot=!1;if(U){st=p.get(Z),st===void 0&&(st=[],p.set(Z,st));let yt=U.textures;if(st.length!==yt.length||st[0]!==e.COLOR_ATTACHMENT0){for(let St=0,Gt=yt.length;St<Gt;St++)st[St]=e.COLOR_ATTACHMENT0+St;st.length=yt.length,ot=!0}}else st[0]!==e.BACK&&(st[0]=e.BACK,ot=!0);ot&&e.drawBuffers(st)}function te(U){return M!==U?(e.useProgram(U),M=U,!0):!1}let tt={[qr]:e.FUNC_ADD,[ST]:e.FUNC_SUBTRACT,[MT]:e.FUNC_REVERSE_SUBTRACT};tt[bT]=e.MIN,tt[TT]=e.MAX;let ct={[ET]:e.ZERO,[AT]:e.ONE,[wT]:e.SRC_COLOR,[W_]:e.SRC_ALPHA,[UT]:e.SRC_ALPHA_SATURATE,[NT]:e.DST_COLOR,[RT]:e.DST_ALPHA,[CT]:e.ONE_MINUS_SRC_COLOR,[q_]:e.ONE_MINUS_SRC_ALPHA,[LT]:e.ONE_MINUS_DST_COLOR,[DT]:e.ONE_MINUS_DST_ALPHA,[OT]:e.CONSTANT_COLOR,[IT]:e.ONE_MINUS_CONSTANT_COLOR,[PT]:e.CONSTANT_ALPHA,[zT]:e.ONE_MINUS_CONSTANT_ALPHA};function ut(U,Z,st,ot,yt,St,Gt,at,Jt,Ut){if(U===Wr){_===!0&&(Ot(e.BLEND),_=!1);return}if(_===!1&&(ht(e.BLEND),_=!0),U!==xT){if(U!==d||Ut!==w){if((v!==qr||A!==qr)&&(e.blendEquation(e.FUNC_ADD),v=qr,A=qr),Ut)switch(U){case El:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case V_:e.blendFunc(e.ONE,e.ONE);break;case k_:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case X_:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ft("WebGLState: Invalid blending: ",U);break}else switch(U){case El:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case V_:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case k_:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case X_:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",U);break}y=null,x=null,E=null,g=null,S.set(0,0,0),L=0,d=U,w=Ut}return}yt=yt||Z,St=St||st,Gt=Gt||ot,(Z!==v||yt!==A)&&(e.blendEquationSeparate(tt[Z],tt[yt]),v=Z,A=yt),(st!==y||ot!==x||St!==E||Gt!==g)&&(e.blendFuncSeparate(ct[st],ct[ot],ct[St],ct[Gt]),y=st,x=ot,E=St,g=Gt),(at.equals(S)===!1||Jt!==L)&&(e.blendColor(at.r,at.g,at.b,Jt),S.copy(at),L=Jt),d=U,w=!1}function wt(U,Z){U.side===Cs?Ot(e.CULL_FACE):ht(e.CULL_FACE);let st=U.side===Xn;Z&&(st=!st),vt(st),U.blending===El&&U.transparent===!1?ut(Wr):ut(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);let ot=U.stencilWrite;o.setTest(ot),ot&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ht(e.SAMPLE_ALPHA_TO_COVERAGE):Ot(e.SAMPLE_ALPHA_TO_COVERAGE)}function vt(U){C!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),C=U)}function Zt(U){U!==_T?(ht(e.CULL_FACE),U!==D&&(U===G_?e.cullFace(e.BACK):U===vT?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ot(e.CULL_FACE),D=U}function Pt(U){U!==N&&(z&&e.lineWidth(U),N=U)}function ne(U,Z,st){U?(ht(e.POLYGON_OFFSET_FILL),(P!==Z||B!==st)&&(P=Z,B=st,r.getReversed()&&(Z=-Z,st=-st),e.polygonOffset(Z,st))):Ot(e.POLYGON_OFFSET_FILL)}function le(U){U?ht(e.SCISSOR_TEST):Ot(e.SCISSOR_TEST)}function de(U){U===void 0&&(U=e.TEXTURE0+k-1),K!==U&&(e.activeTexture(U),K=U)}function I(U,Z,st){st===void 0&&(K===null?st=e.TEXTURE0+k-1:st=K);let ot=et[st];ot===void 0&&(ot={type:void 0,texture:void 0},et[st]=ot),(ot.type!==U||ot.texture!==Z)&&(K!==st&&(e.activeTexture(st),K=st),e.bindTexture(U,Z||Nt[U]),ot.type=U,ot.texture=Z)}function je(){let U=et[K];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ie(){try{e.compressedTexImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function ft(){try{e.texSubImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function qe(){try{e.texSubImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function Bt(){try{e.compressedTexSubImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function Xt(){try{e.compressedTexSubImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function R(){try{e.texStorage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function b(){try{e.texStorage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function G(){try{e.texImage2D(...arguments)}catch(U){Ft("WebGLState:",U)}}function it(){try{e.texImage3D(...arguments)}catch(U){Ft("WebGLState:",U)}}function Q(U){return f[U]!==void 0?f[U]:e.getParameter(U)}function dt(U,Z){f[U]!==Z&&(e.pixelStorei(U,Z),f[U]=Z)}function mt(U){W.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),W.copy(U))}function J(U){nt.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),nt.copy(U))}function j(U,Z){let st=c.get(Z);st===void 0&&(st=new WeakMap,c.set(Z,st));let ot=st.get(U);ot===void 0&&(ot=e.getUniformBlockIndex(Z,U.name),e.uniformBlockBinding(Z,ot,ot),st.set(U,ot))}function pt(U,Z,st){let yt=c.get(Z).get(U);l[yt]!==st&&(e.bindBufferBase(e.UNIFORM_BUFFER,yt,st),l[yt]=st)}function Ct(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},f={},K=null,et={},h={},l={},p=new WeakMap,m=[],M=null,_=!1,d=null,v=null,y=null,x=null,A=null,E=null,g=null,S=new oe(0,0,0),L=0,w=!1,C=null,D=null,N=null,P=null,B=null,W.set(0,0,e.canvas.width,e.canvas.height),nt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ht,disable:Ot,bindFramebuffer:xe,getBoundFramebuffer:It,drawBuffers:qt,useProgram:te,setBlending:ut,setMaterial:wt,setFlipSided:vt,setCullFace:Zt,setLineWidth:Pt,setPolygonOffset:ne,setScissorTest:le,activeTexture:de,bindTexture:I,unbindTexture:je,compressedTexImage2D:ie,compressedTexImage3D:we,texImage2D:G,texImage3D:it,pixelStorei:dt,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:pt,texStorage2D:R,texStorage3D:b,texSubImage2D:ft,texSubImage3D:qe,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Xt,scissor:mt,viewport:J,reset:Ct}}function aO(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,f=new Set,h,p=new WeakMap,m=new Set,M=new FinalizationRegistry(R=>m.delete(R)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,b){return _?new OffscreenCanvas(R,b):Qc("canvas")}function v(R,b,G){let it=1,Q=Xt(R);if((Q.width>G||Q.height>G)&&(it=G/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(it*Q.width),mt=Math.floor(it*Q.height);h===void 0&&(h=d(dt,mt));let J=b?d(dt,mt):h;return J.width=dt,J.height=mt,J.getContext("2d").drawImage(R,0,0,dt,mt),Ht("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+dt+"x"+mt+")."),J}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function y(R){return R.type===Bi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){e.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(R,b,G,it,Q,dt=!1){if(R!==null){if(e[R]!==void 0)return e[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let mt;it&&(mt=t.get("EXT_texture_norm16"),mt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===e.RED&&(G===e.FLOAT&&(J=e.R32F),G===e.HALF_FLOAT&&(J=e.R16F),G===e.UNSIGNED_BYTE&&(J=e.R8),G===e.UNSIGNED_SHORT&&mt&&(J=mt.R16_EXT),G===e.SHORT&&mt&&(J=mt.R16_SNORM_EXT)),b===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(J=e.R8UI),G===e.UNSIGNED_SHORT&&(J=e.R16UI),G===e.UNSIGNED_INT&&(J=e.R32UI),G===e.BYTE&&(J=e.R8I),G===e.SHORT&&(J=e.R16I),G===e.INT&&(J=e.R32I)),b===e.RG&&(G===e.FLOAT&&(J=e.RG32F),G===e.HALF_FLOAT&&(J=e.RG16F),G===e.UNSIGNED_BYTE&&(J=e.RG8),G===e.UNSIGNED_SHORT&&mt&&(J=mt.RG16_EXT),G===e.SHORT&&mt&&(J=mt.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(J=e.RG8UI),G===e.UNSIGNED_SHORT&&(J=e.RG16UI),G===e.UNSIGNED_INT&&(J=e.RG32UI),G===e.BYTE&&(J=e.RG8I),G===e.SHORT&&(J=e.RG16I),G===e.INT&&(J=e.RG32I)),b===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(J=e.RGB8UI),G===e.UNSIGNED_SHORT&&(J=e.RGB16UI),G===e.UNSIGNED_INT&&(J=e.RGB32UI),G===e.BYTE&&(J=e.RGB8I),G===e.SHORT&&(J=e.RGB16I),G===e.INT&&(J=e.RGB32I)),b===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),G===e.UNSIGNED_INT&&(J=e.RGBA32UI),G===e.BYTE&&(J=e.RGBA8I),G===e.SHORT&&(J=e.RGBA16I),G===e.INT&&(J=e.RGBA32I)),b===e.RGB&&(G===e.UNSIGNED_SHORT&&mt&&(J=mt.RGB16_EXT),G===e.SHORT&&mt&&(J=mt.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),b===e.RGBA){let j=dt?jc:he.getTransfer(Q);G===e.FLOAT&&(J=e.RGBA32F),G===e.HALF_FLOAT&&(J=e.RGBA16F),G===e.UNSIGNED_BYTE&&(J=j===Me?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&mt&&(J=mt.RGBA16_EXT),G===e.SHORT&&mt&&(J=mt.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(R,b){let G;return R?b===null||b===$i||b===Zr?G=e.DEPTH24_STENCIL8:b===Bi?G=e.DEPTH32F_STENCIL8:b===Al&&(G=e.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$i||b===Zr?G=e.DEPTH_COMPONENT24:b===Bi?G=e.DEPTH_COMPONENT32F:b===Al&&(G=e.DEPTH_COMPONENT16),G}function S(R,b){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==We&&R.minFilter!==kn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function L(R){let b=new WeakRef(R);i.get(R).__ref=b,m.add(b),M.register(R,b,b)}function w(R){let b=i.get(R).__ref;b!==void 0&&(m.delete(b),M.unregister(b))}function C(R){N(R.target)}function D(R){P(R.target)}function N(R){R.removeEventListener("dispose",C),w(R),k(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function P(R){R.removeEventListener("dispose",D),w(R),q(R)}function B(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):N(b))}m.clear(),f.clear()}function k(R){let b=i.get(R);if(b.__webglInit===void 0)return;let G=R.source,it=p.get(G);if(it){let Q=it[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(R),Object.keys(it).length===0&&p.delete(G)}i.remove(R)}function z(R){let b=i.get(R);e.deleteTexture(b.__webglTexture);let G=R.source,it=p.get(G);delete it[b.__cacheKey],r.memory.textures--}function q(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&N(G),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let dt=0;dt<b.__webglFramebuffer[Q].length;dt++)e.deleteFramebuffer(b.__webglFramebuffer[Q][dt]);else e.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)e.deleteFramebuffer(b.__webglFramebuffer[Q]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=R.textures;for(let Q=0,dt=it.length;Q<dt;Q++){let mt=i.get(it[Q]);mt.__webglTexture&&(e.deleteTexture(mt.__webglTexture),r.memory.textures--),i.remove(it[Q])}i.remove(R)}let H=0;function K(){H=0}function et(){return H}function lt(R){H=R}function At(){let R=H;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function W(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function nt(R,b){let G=i.get(R);if(R.isVideoTexture&&qe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let it=R.image;if(it===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+b)}function xt(R,b){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ut(G,R,b);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+b)}function Nt(R,b){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ut(G,R,b);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+b)}function ht(R,b){let G=i.get(R);if(R.version>0&&G.__version!==R.version){wt(G,R,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+b)}let Ot={[md]:e.REPEAT,[Ms]:e.CLAMP_TO_EDGE,[gd]:e.MIRRORED_REPEAT},xe={[We]:e.NEAREST,[Wd]:e.NEAREST_MIPMAP_NEAREST,[nv]:e.NEAREST_MIPMAP_LINEAR,[kn]:e.LINEAR,[HT]:e.LINEAR_MIPMAP_NEAREST,[Yr]:e.LINEAR_MIPMAP_LINEAR},It={[XT]:e.NEVER,[fv]:e.ALWAYS,[WT]:e.LESS,[uv]:e.LEQUAL,[qT]:e.EQUAL,[hv]:e.GEQUAL,[YT]:e.GREATER,[ZT]:e.NOTEQUAL};function qt(R,b){let G=b.magFilter,it=b.minFilter;if(b.type===Bi&&b.format!==Es&&b.format!==Ds&&t.has("OES_texture_float_linear")===!1&&((G!==We||it!==We&&it!==Wd)&&bs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=We,it=it!==We&&it!==kn&&b.mipmaps.length>0?Wd:We),e.texParameteri(R,e.TEXTURE_WRAP_S,Ot[b.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Ot[b.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Ot[b.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,xe[G]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,xe[it]),b.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,It[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===We||b.minFilter!==nv&&b.minFilter!==Yr||b.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function te(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",C),L(b));let it=b.source,Q=p.get(it);Q===void 0&&(Q={},p.set(it,Q));let dt=W(b);if(dt!==R.__cacheKey){Q[dt]===void 0&&(Q[dt]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,G=!0),Q[dt].usedTimes++;let mt=Q[R.__cacheKey];mt!==void 0&&(Q[R.__cacheKey].usedTimes--,mt.usedTimes===0&&z(b)),R.__cacheKey=dt,R.__webglTexture=Q[dt].texture}return G}function tt(R,b,G){return Math.floor(Math.floor(R/G)/b)}function ct(R,b,G,it){let dt=R.updateRanges;if(dt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,G,it,b.data);else{dt.sort((Ct,U)=>Ct.start-U.start);let mt=0;for(let Ct=1;Ct<dt.length;Ct++){let U=dt[mt],Z=dt[Ct],st=U.start+U.count,ot=tt(Z.start,b.width,4),yt=tt(U.start,b.width,4);Z.start<=st+1&&ot===yt&&tt(Z.start+Z.count-1,b.width,4)===ot?U.count=Math.max(U.count,Z.start+Z.count-U.start):(++mt,dt[mt]=Z)}dt.length=mt+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),j=n.getParameter(e.UNPACK_SKIP_PIXELS),pt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Ct=0,U=dt.length;Ct<U;Ct++){let Z=dt[Ct],st=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),yt=st%b.width,St=Math.floor(st/b.width),Gt=ot,at=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,yt),n.pixelStorei(e.UNPACK_SKIP_ROWS,St),n.texSubImage2D(e.TEXTURE_2D,0,yt,St,Gt,at,G,it,b.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,j),n.pixelStorei(e.UNPACK_SKIP_ROWS,pt)}}function ut(R,b,G){let it=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=e.TEXTURE_3D);let Q=te(R,b),dt=b.source;n.bindTexture(it,R.__webglTexture,e.TEXTURE0+G);let mt=i.get(dt);if(dt.version!==mt.__version||Q===!0){if(n.activeTexture(e.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let at=he.getPrimaries(he.workingColorSpace),Jt=b.colorSpace===la?null:he.getPrimaries(b.colorSpace),Ut=b.colorSpace===la||at===Jt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let j=v(b.image,!1,s.maxTextureSize);j=Bt(b,j);let pt=a.convert(b.format,b.colorSpace),Ct=a.convert(b.type),U=E(b.internalFormat,pt,Ct,b.normalized,b.colorSpace,b.isVideoTexture);qt(it,b);let Z,st=b.mipmaps,ot=b.isVideoTexture!==!0,yt=mt.__version===void 0||Q===!0,St=dt.dataReady,Gt=S(b,j);if(b.isDepthTexture)U=g(b.format===Ds,b.type),yt&&(ot?n.texStorage2D(e.TEXTURE_2D,1,U,j.width,j.height):n.texImage2D(e.TEXTURE_2D,0,U,j.width,j.height,0,pt,Ct,null));else if(b.isDataTexture)if(st.length>0){ot&&yt&&n.texStorage2D(e.TEXTURE_2D,Gt,U,st[0].width,st[0].height);for(let at=0,Jt=st.length;at<Jt;at++)Z=st[at],ot?St&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,Z.width,Z.height,pt,Ct,Z.data):n.texImage2D(e.TEXTURE_2D,at,U,Z.width,Z.height,0,pt,Ct,Z.data);b.generateMipmaps=!1}else ot?(yt&&n.texStorage2D(e.TEXTURE_2D,Gt,U,j.width,j.height),St&&ct(b,j,pt,Ct)):n.texImage2D(e.TEXTURE_2D,0,U,j.width,j.height,0,pt,Ct,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&yt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Gt,U,st[0].width,st[0].height,j.depth);for(let at=0,Jt=st.length;at<Jt;at++)if(Z=st[at],b.format!==es)if(pt!==null)if(ot){if(St)if(b.layerUpdates.size>0){let Ut=Mv(Z.width,Z.height,b.format,b.type);for(let Mt of b.layerUpdates){let Qt=Z.data.subarray(Mt*Ut/Z.data.BYTES_PER_ELEMENT,(Mt+1)*Ut/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,Mt,Z.width,Z.height,1,pt,Qt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,j.depth,pt,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,at,U,Z.width,Z.height,j.depth,0,Z.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?St&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,j.depth,pt,Ct,Z.data):n.texImage3D(e.TEXTURE_2D_ARRAY,at,U,Z.width,Z.height,j.depth,0,pt,Ct,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&yt&&n.texStorage2D(e.TEXTURE_2D,Gt,U,st[0].width,st[0].height);for(let at=0,Jt=st.length;at<Jt;at++)Z=st[at],b.format!==es?pt!==null?ot?St&&n.compressedTexSubImage2D(e.TEXTURE_2D,at,0,0,Z.width,Z.height,pt,Z.data):n.compressedTexImage2D(e.TEXTURE_2D,at,U,Z.width,Z.height,0,Z.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?St&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,Z.width,Z.height,pt,Ct,Z.data):n.texImage2D(e.TEXTURE_2D,at,U,Z.width,Z.height,0,pt,Ct,Z.data)}else if(b.isDataArrayTexture)if(ot){if(yt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Gt,U,j.width,j.height,j.depth),St)if(b.layerUpdates.size>0){let at=Mv(j.width,j.height,b.format,b.type);for(let Jt of b.layerUpdates){let Ut=j.data.subarray(Jt*at/j.data.BYTES_PER_ELEMENT,(Jt+1)*at/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Jt,j.width,j.height,1,pt,Ct,Ut)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pt,Ct,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,U,j.width,j.height,j.depth,0,pt,Ct,j.data);else if(b.isData3DTexture)ot?(yt&&n.texStorage3D(e.TEXTURE_3D,Gt,U,j.width,j.height,j.depth),St&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pt,Ct,j.data)):n.texImage3D(e.TEXTURE_3D,0,U,j.width,j.height,j.depth,0,pt,Ct,j.data);else if(b.isFramebufferTexture){if(yt)if(ot)n.texStorage2D(e.TEXTURE_2D,Gt,U,j.width,j.height);else{let at=j.width,Jt=j.height;for(let Ut=0;Ut<Gt;Ut++)n.texImage2D(e.TEXTURE_2D,Ut,U,at,Jt,0,pt,Ct,null),at>>=1,Jt>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let at=e.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==at){at.appendChild(j),f.add(b),at.onpaint=Qt=>{let Qe=Qt.changedElements;for(let Fi of f)Qe.includes(Fi.image)&&(Fi.needsUpdate=!0)},at.requestPaint();return}let Jt;try{Jt=at.getElementImageDefaultSize(j)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;at.requestPaint();return}let Ut=Math.ceil(Jt.width),Mt=Math.ceil(Jt.height);if(Ut===0||Mt===0)return;(yt||R.__width!==Ut||R.__height!==Mt)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ut,Mt,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=Ut,R.__height=Mt),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,j,{width:Ut,height:Mt}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(st.length>0){if(ot&&yt){let at=Xt(st[0]);n.texStorage2D(e.TEXTURE_2D,Gt,U,at.width,at.height)}for(let at=0,Jt=st.length;at<Jt;at++)Z=st[at],ot?St&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,pt,Ct,Z):n.texImage2D(e.TEXTURE_2D,at,U,pt,Ct,Z);b.generateMipmaps=!1}else if(ot){if(yt){let at=Xt(j);n.texStorage2D(e.TEXTURE_2D,Gt,U,at.width,at.height)}St&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,pt,Ct,j)}else n.texImage2D(e.TEXTURE_2D,0,U,pt,Ct,j);y(b)&&b.mipmapsAutoUpdate===!0&&x(it),mt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function wt(R,b,G){if(b.image.length!==6)return;let it=te(R,b),Q=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+G);let dt=i.get(Q);if(Q.version!==dt.__version||it===!0){n.activeTexture(e.TEXTURE0+G);let mt=he.getPrimaries(he.workingColorSpace),J=b.colorSpace===la?null:he.getPrimaries(b.colorSpace),j=b.colorSpace===la||mt===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ct=b.image[0]&&b.image[0].isDataTexture,U=[];for(let Mt=0;Mt<6;Mt++)!pt&&!Ct?U[Mt]=v(b.image[Mt],!0,s.maxCubemapSize):U[Mt]=Ct?b.image[Mt].image:b.image[Mt],U[Mt]=Bt(b,U[Mt]);let Z=U[0],st=a.convert(b.format,b.colorSpace),ot=a.convert(b.type),yt=E(b.internalFormat,st,ot,b.normalized,b.colorSpace),St=b.isVideoTexture!==!0,Gt=dt.__version===void 0||it===!0,at=Q.dataReady,Jt=S(b,Z);qt(e.TEXTURE_CUBE_MAP,b);let Ut;if(b.isDepthTexture){if(yt=g(b.format===Ds,b.type),Gt)if(St)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let Mt=0;Mt<6;Mt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,Z.width,Z.height,0,st,ot,null)}else if(pt){St&&Gt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Jt,yt,Z.width,Z.height);for(let Mt=0;Mt<6;Mt++){Ut=U[Mt].mipmaps;for(let Qt=0;Qt<Ut.length;Qt++){let Qe=Ut[Qt];b.format!==es?st!==null?St?at&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,0,0,Qe.width,Qe.height,st,Qe.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,yt,Qe.width,Qe.height,0,Qe.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,0,0,Qe.width,Qe.height,st,ot,Qe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,yt,Qe.width,Qe.height,0,st,ot,Qe.data)}}}else{if(Ut=b.mipmaps,St&&Gt){Ut.length>0&&Jt++;let Mt=Xt(U[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Jt,yt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Ct){St?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,U[Mt].width,U[Mt].height,st,ot,U[Mt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,U[Mt].width,U[Mt].height,0,st,ot,U[Mt].data);for(let Qt=0;Qt<Ut.length;Qt++){let Fi=Ut[Qt].image[Mt].image;St?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,0,0,Fi.width,Fi.height,st,ot,Fi.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,yt,Fi.width,Fi.height,0,st,ot,Fi.data)}}else{St?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,st,ot,U[Mt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,st,ot,U[Mt]);for(let Qt=0;Qt<Ut.length;Qt++){let Qe=Ut[Qt];St?at&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,0,0,st,ot,Qe.image[Mt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,yt,st,ot,Qe.image[Mt])}}}y(b)&&b.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),dt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function vt(R,b,G,it,Q,dt){let mt=a.convert(G.format,G.colorSpace),J=a.convert(G.type),j=E(G.internalFormat,mt,J,G.normalized,G.colorSpace),pt=i.get(b),Ct=i.get(G);if(Ct.__renderTarget=b,!pt.__hasExternalTextures){let U=Math.max(1,b.width>>dt),Z=Math.max(1,b.height>>dt);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?n.texImage3D(Q,dt,j,U,Z,b.depth,0,mt,J,null):n.texImage2D(Q,dt,j,U,Z,0,mt,J,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),ft(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,it,Q,Ct.__webglTexture,0,we(b)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,it,Q,Ct.__webglTexture,dt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Zt(R,b,G){if(e.bindRenderbuffer(e.RENDERBUFFER,R),b.depthBuffer){let it=b.depthTexture,Q=it&&it.isDepthTexture?it.type:null,dt=g(b.stencilBuffer,Q),mt=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ft(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(b),dt,b.width,b.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(b),dt,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,dt,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,mt,e.RENDERBUFFER,R)}else{let it=b.textures;for(let Q=0;Q<it.length;Q++){let dt=it[Q],mt=a.convert(dt.format,dt.colorSpace),J=a.convert(dt.type),j=E(dt.internalFormat,mt,J,dt.normalized,dt.colorSpace);ft(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(b),j,b.width,b.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(b),j,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,j,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Pt(R,b,G){let it=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(b.depthTexture);Q.__renderTarget=b;let dt=it?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),it?ht(b.depthTexture,0):nt(b.depthTexture,0);let mt=Q.__webglTexture,J=we(b),j=it?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,pt=b.depthTexture.format===Ds?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Es)ft(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pt,j,mt,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,pt,j,mt,0);else if(b.depthTexture.format===Ds)ft(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pt,j,mt,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,pt,j,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(R){let b=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=it}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)Pt(b.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Pt(b.__webglFramebuffer[0],R,0):Pt(b.__webglFramebuffer,R,0);else if(G){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=e.createRenderbuffer(),Zt(b.__webglDepthbuffer[it],R,!1);else{let Q=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[it];e.bindRenderbuffer(e.RENDERBUFFER,dt),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Zt(b.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,dt),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,dt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(R,b,G){let it=i.get(R);b!==void 0&&vt(it.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&ne(R)}function de(R){let b=R.texture,G=i.get(R),it=i.get(b);R.addEventListener("dispose",D),L(R);let Q=R.textures,dt=R.isWebGLCubeRenderTarget===!0,mt=Q.length>1;if(mt||(it.__webglTexture===void 0&&(it.__webglTexture=e.createTexture()),it.__version=b.version,r.memory.textures++),dt){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let j=0;j<b.mipmaps.length;j++)G.__webglFramebuffer[J][j]=e.createFramebuffer()}else G.__webglFramebuffer[J]=e.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)G.__webglFramebuffer[J]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(mt)for(let J=0,j=Q.length;J<j;J++){let pt=i.get(Q[J]);pt.__webglTexture===void 0&&(pt.__webglTexture=e.createTexture(),r.memory.textures++)}if(R.samples>0&&ft(R)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let j=Q[J];G.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let pt=a.convert(j.format,j.colorSpace),Ct=a.convert(j.type),U=E(j.internalFormat,pt,Ct,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),Z=we(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,U,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,G.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Zt(G.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(dt){n.bindTexture(e.TEXTURE_CUBE_MAP,it.__webglTexture),qt(e.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)vt(G.__webglFramebuffer[J][j],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else vt(G.__webglFramebuffer[J],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(b)?x(e.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(mt){for(let J=0,j=Q.length;J<j;J++){let pt=Q[J],Ct=i.get(pt),U=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(U,Ct.__webglTexture),qt(U,pt),vt(G.__webglFramebuffer,R,pt,e.COLOR_ATTACHMENT0+J,U,0),y(pt)&&x(U)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(J,it.__webglTexture),qt(J,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)vt(G.__webglFramebuffer[j],R,b,e.COLOR_ATTACHMENT0,J,j);else vt(G.__webglFramebuffer,R,b,e.COLOR_ATTACHMENT0,J,0);y(b)?x(J):b.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&ne(R)}function I(R){let b=R.textures;for(let G=0,it=b.length;G<it;G++){let Q=b[G];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let dt=A(R),mt=i.get(Q).__webglTexture;n.bindTexture(dt,mt),x(dt),n.unbindTexture()}}}let je=[];function ie(R){if(R.samples>0){if(ft(R)===!1){let b=R.textures,G=R.width,it=R.height,Q=e.COLOR_BUFFER_BIT,dt=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,mt=i.get(R),J=b.length>1;if(J)for(let pt=0;pt<b.length;pt++)n.bindFramebuffer(e.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,mt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Ct=i.get(b[pt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ct,0)}e.blitFramebuffer(0,0,G,it,0,0,G,it,Q,e.NEAREST),l===!0&&(je.length=0,je.push(e.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&je.push(dt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let pt=0;pt<b.length;pt++){n.bindFramebuffer(e.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.RENDERBUFFER,mt.__webglColorRenderbuffer[pt]);let Ct=i.get(b[pt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,mt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pt,e.TEXTURE_2D,Ct,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function we(R){return Math.min(s.maxSamples,R.samples)}function ft(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function qe(R){let b=r.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Bt(R,b){let G=R.colorSpace,it=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Jc&&G!==la&&(he.getTransfer(G)===Me?(it!==es||Q!==ei)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",G)),b}function Xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=K,this.getTextureUnits=et,this.setTextureUnits=lt,this.setTexture2D=nt,this.setTexture2DArray=xt,this.setTexture3D=Nt,this.setTextureCube=ht,this.rebindTextures=le,this.setupRenderTarget=de,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ft,this.dispose=B}function rO(e,t){function n(i,s=la){let a,r=he.getTransfer(s);if(i===ei)return e.UNSIGNED_BYTE;if(i===Yd)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Zd)return e.UNSIGNED_SHORT_5_5_5_1;if(i===av)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===rv)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===iv)return e.BYTE;if(i===sv)return e.SHORT;if(i===Al)return e.UNSIGNED_SHORT;if(i===qd)return e.INT;if(i===$i)return e.UNSIGNED_INT;if(i===Bi)return e.FLOAT;if(i===ts)return e.HALF_FLOAT;if(i===ov)return e.ALPHA;if(i===lv)return e.RGB;if(i===es)return e.RGBA;if(i===Es)return e.DEPTH_COMPONENT;if(i===Ds)return e.DEPTH_STENCIL;if(i===cv)return e.RED;if(i===Kd)return e.RED_INTEGER;if(i===rr)return e.RG;if(i===Jd)return e.RG_INTEGER;if(i===jd)return e.RGBA_INTEGER;if(i===Cu||i===Ru||i===Du||i===Nu)if(r===Me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Cu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ru)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Du)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Cu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ru)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Du)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qd||i===$d||i===tp||i===ep)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Qd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$d)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tp)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ep)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===np||i===ip||i===sp||i===ap||i===rp||i===Lu||i===op)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===np||i===ip)return r===Me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===sp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ap)return a.COMPRESSED_R11_EAC;if(i===rp)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Lu)return a.COMPRESSED_RG11_EAC;if(i===op)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lp||i===cp||i===up||i===hp||i===fp||i===dp||i===pp||i===mp||i===gp||i===_p||i===vp||i===yp||i===xp||i===Sp)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===lp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===up)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_p)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mp||i===bp||i===Tp)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Mp)return r===Me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bp)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tp)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ep||i===Ap||i===Uu||i===wp)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ep)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ap)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wp)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var oO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lO=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Lv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new ou(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new ws({vertexShader:oO,fragmentShader:lO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new zi(new _u(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uv=class extends Qi{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,m=null,M=typeof XRWebGLBinding<"u",_=new Lv,d={},v=n.getContextAttributes(),y=null,x=null,A=[],E=[],g=new rt,S=null,L=null,w=new yi;w.viewport=new Pe;let C=new yi;C.viewport=new Pe;let D=[w,C],N=new Xd,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let nt=A[W];return nt===void 0&&(nt=new gl,A[W]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(W){let nt=A[W];return nt===void 0&&(nt=new gl,A[W]=nt),nt.getGripSpace()},this.getHand=function(W){let nt=A[W];return nt===void 0&&(nt=new gl,A[W]=nt),nt.getHandSpace()};function k(W){let nt=E.indexOf(W.inputSource);if(nt===-1)return;let xt=A[nt];xt!==void 0&&(xt.update(W.inputSource,W.frame,c||r),xt.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let W=0;W<A.length;W++){let nt=E[W];nt!==null&&(E[W]=null,A[W].disconnect(nt))}P=null,B=null,_.reset();for(let W in d)delete d[W];if(t.setRenderTarget(y),p=null,h=null,f=null,s=null,x=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),L!==null){let W=L.camera;W.fov=L.fov,W.zoom=L.zoom,W.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await n.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Nt=null,ht=null;v.depth&&(ht=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,xt=v.stencil?Ds:Es,Nt=v.stencil?Zr:$i);let Ot={colorFormat:n.RGBA8,depthFormat:ht,scaleFactor:a};f=this.getBinding(),h=f.createProjectionLayer(Ot),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new Si(h.textureWidth,h.textureHeight,{format:es,type:ei,depthTexture:new ra(h.textureWidth,h.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,n,xt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Si(p.framebufferWidth,p.framebufferHeight,{format:es,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),At.setContext(s),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(W){for(let nt=0;nt<W.removed.length;nt++){let xt=W.removed[nt],Nt=E.indexOf(xt);Nt>=0&&(E[Nt]=null,A[Nt].disconnect(xt))}for(let nt=0;nt<W.added.length;nt++){let xt=W.added[nt],Nt=E.indexOf(xt);if(Nt===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=E.length){E.push(xt),Nt=Ot;break}else if(E[Ot]===null){E[Ot]=xt,Nt=Ot;break}if(Nt===-1)break}let ht=A[Nt];ht&&ht.connect(xt)}}function H(W,nt){nt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(nt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let nt=W.near,xt=W.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),N.near=C.near=w.near=nt,N.far=C.far=w.far=xt,(P!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,B=N.far),N.layers.mask=W.layers.mask|6,w.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let Nt=W.parent,ht=N.cameras;H(N,Nt);for(let Ot=0;Ot<ht.length;Ot++)H(ht[Ot],Nt);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),L===null&&W.isPerspectiveCamera&&(L={camera:W,fov:W.fov,zoom:W.zoom}),K(W,N,Nt)};function K(W,nt,xt){xt===null?W.matrix.copy(nt.matrixWorld):(W.matrix.copy(xt.matrixWorld),W.matrix.invert(),W.matrix.multiply(nt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=pl*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(W){return d[W]};let et=null;function lt(W,nt){if(u=nt.getViewerPose(c||r),m=nt,u!==null){let xt=u.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Nt=!1;xt.length!==N.cameras.length&&(N.cameras.length=0,Nt=!0);for(let It=0;It<xt.length;It++){let qt=xt[It],te=null;if(p!==null)te=p.getViewport(qt);else{let ct=f.getViewSubImage(h,qt);te=ct.viewport,It===0&&(t.setRenderTargetTextures(x,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(x))}let tt=D[It];tt===void 0&&(tt=new yi,tt.layers.enable(It),tt.viewport=new Pe,D[It]=tt),tt.matrix.fromArray(qt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(qt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(te.x,te.y,te.width,te.height),It===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Nt===!0&&N.cameras.push(tt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();let It=f.getDepthInformation(xt[0]);It&&It.isValid&&It.texture&&_.init(It,s.renderState)}if(ht&&ht.includes("camera-access")&&M){t.state.unbindTexture(),f=i.getBinding();for(let It=0;It<xt.length;It++){let qt=xt[It].camera;if(qt){let te=d[qt];te||(te=new ou,d[qt]=te);let tt=f.getCameraImage(qt);te.sourceTexture=tt}}}}for(let xt=0;xt<A.length;xt++){let Nt=E[xt],ht=A[xt];Nt!==null&&ht!==void 0&&ht.update(Nt,nt,c||r)}et&&et(W,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),m=null}let At=new NE;At.setAnimationLoop(lt),this.setAnimationLoop=function(W){et=W},this.dispose=function(){}}},cO=new Fe,GE=new Wt;GE.set(-1,0,0,0,1,0,0,0,1);function uO(e,t){function n(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,yv(e)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function s(_,d,v,y,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(_,d):d.isMeshLambertMaterial?(a(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(_,d),f(_,d)):d.isMeshPhongMaterial?(a(_,d),u(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(_,d),h(_,d),d.isMeshPhysicalMaterial&&p(_,d,x)):d.isMeshMatcapMaterial?(a(_,d),m(_,d)):d.isMeshDepthMaterial?a(_,d):d.isMeshDistanceMaterial?(a(_,d),M(_,d)):d.isMeshNormalMaterial?a(_,d):d.isLineBasicMaterial?(r(_,d),d.isLineDashedMaterial&&o(_,d)):d.isPointsMaterial?l(_,d,v,y):d.isSpriteMaterial?c(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,n(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,n(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===Xn&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,n(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===Xn&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,n(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,n(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,x=v.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4(cO.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(GE),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,_.aoMapTransform))}function r(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,n(d.map,_.mapTransform))}function o(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,v,y){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*v,_.scale.value=y*.5,d.map&&(_.map.value=d.map,n(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function c(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,n(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function u(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function f(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function h(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function p(_,d,v){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xn&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,d){d.matcap&&(_.matcap.value=d.matcap)}function M(_,d){let v=t.get(d).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hO(e,t,n,i){let s={},a={};function r(v,y){let x=y.program;i.uniformBlockBinding(v,x,s[v.id])}function o(v,y){let x=s[v.id];x===void 0&&(m(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",_));let A=y.program;i.updateUBOMapping(v,A);let E=t.render.frame;a[v.id]!==E&&(c(v),a[v.id]=E)}function l(v){let y=e.createBuffer(),x=v.__size,A=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,x,A),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],x=v.uniforms,A=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let E=0,g=x.length;E<g;E++){let S=x[E];if(Array.isArray(S))for(let L=0,w=S.length;L<w;L++)u(S[L],E,L,A);else u(S,E,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(v,y,x,A){if(h(v,y,x,A)===!0){let E=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let L=0;L<g.length;L++){let w=g[L],C=M(w,!0);f(w,v.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,v.__data)}}function f(v,y,x){typeof v=="number"||typeof v=="boolean"?y[x]=v:v.isMatrix3?(y[x]=v.elements[0],y[x+1]=v.elements[1],y[x+2]=v.elements[2],y[x+3]=0,y[x+4]=v.elements[3],y[x+5]=v.elements[4],y[x+6]=v.elements[5],y[x+7]=0,y[x+8]=v.elements[6],y[x+9]=v.elements[7],y[x+10]=v.elements[8],y[x+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-x),x):v.toArray(y,x)}function h(v,y,x,A){let E=v.value,g=y+"_"+x;if(Array.isArray(E)){A[g]===void 0&&(A[g]=[]);let S=A[g],L=!1;for(let w=0;w<E.length;w++)p(E[w],S,w)===!0&&(L=!0);return L}return p(E,A,g)}function p(v,y,x){if(y[x]===void 0)return typeof v=="number"||typeof v=="boolean"?y[x]=v:ArrayBuffer.isView(v)?y[x]=v.slice():y[x]=v.clone(),!0;{let A=y[x];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return y[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function m(v){let y=v.uniforms,x=0,A=16;for(let g=0,S=y.length;g<S;g++){let L=Array.isArray(y[g])?y[g]:[y[g]];for(let w=0,C=L.length;w<C;w++){let D=L[w],N=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(y[g])||Array.isArray(D.value),B=x;for(let z=0,q=N.length;z<q;z++){let H=N[z],K=M(H,P),et=x%A,lt=et%K.boundary,At=et+lt;x+=lt,At!==0&&A-At<K.storage&&(x+=A-At),z===0&&(B=x),x+=K.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((x-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let E=x%A;return E>0&&(x+=A-E),v.__size=x,v.__cache={},this}function M(v,y){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function _(v){let y=v.target;y.removeEventListener("dispose",_),e.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function d(){for(let v in s)e.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:d}}var fO=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ns=null;function dO(){return Ns===null&&(Ns=new Md(fO,16,16,rr,ts),Ns.name="DFG_LUT",Ns.minFilter=kn,Ns.magFilter=kn,Ns.wrapS=Ms,Ns.wrapT=Ms,Ns.generateMipmaps=!1,Ns.needsUpdate=!0),Ns}var Op=class{constructor(t={}){let{canvas:n=JT(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=ei}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;let M=p,_=new Set([jd,Jd,Kd]),d=new Set([ei,$i,Al,Zr,Yd,Zd]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,g=[],S=[],L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,D=null,N=null,P=null,B=null;this._outputColorSpace=_i;let k=0,z=0,q=null,H=-1,K=null,et=new Pe,lt=new Pe,At=null,W=new oe(0),nt=0,xt=n.width,Nt=n.height,ht=1,Ot=null,xe=null,It=new Pe(0,0,xt,Nt),qt=new Pe(0,0,xt,Nt),te=!1,tt=new ja,ct=new bd,ut=!1,wt=!1,vt=new Fe,Zt=new F,Pt=new Pe,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function de(){return q===null?ht:1}let I=i;function je(T,O){return n.getContext(T,O)}let ie,we,ft,qe,Bt,Xt,R,b,G,it,Q,dt,mt,J,j,pt,Ct,U,Z,st,ot,yt,St;try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Jt,!1),n.addEventListener("webglcontextrestored",Ut,!1),n.addEventListener("webglcontextcreationerror",Mt,!1),I===null){let O="webgl2";if(I=je(O,T),I===null)throw je(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw n.removeEventListener("webglcontextlost",Jt,!1),n.removeEventListener("webglcontextrestored",Ut,!1),n.removeEventListener("webglcontextcreationerror",Mt,!1),Ft("WebGLRenderer: "+T.message),T}function Gt(){ie=new TL(I),ie.init(),ot=new rO(I,ie),we=new dL(I,ie,t,ot),ft=new sO(I,ie),we.reversedDepthBuffer&&h&&ft.buffers.depth.setReversed(!0),N=I.createFramebuffer(),P=I.createFramebuffer(),B=I.createFramebuffer(),qe=new wL(I),Bt=new XU,Xt=new aO(I,ie,ft,Bt,we,ot,qe),R=new bL(w),b=new A2(I),yt=new hL(I,b),G=new EL(I,b,qe,yt),it=new RL(I,G,b,yt,qe),U=new CL(I,we,Xt),j=new pL(Bt),Q=new kU(w,R,ie,we,yt,j),dt=new uO(w,Bt),mt=new qU,J=new QU(ie),Ct=new uL(w,R,ft,it,m,l),pt=new iO(w,it,we),St=new hO(I,qe,we,ft),Z=new fL(I,ie,qe),st=new AL(I,ie,qe),qe.programs=Q.programs,w.capabilities=we,w.extensions=ie,w.properties=Bt,w.renderLists=mt,w.shadowMap=pt,w.state=ft,w.info=qe}M!==ei&&(L=new NL(M,n.width,n.height,o,s,a));let at=new Uv(w,I);this.xr=at,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(T){T===void 0||T===ht||(ht=T,this.setSize(xt,Nt,!1))},this.getSize=function(T){return T.set(xt,Nt)},this.setSize=function(T,O,Y=!0){if(at.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=T,Nt=O,n.width=Math.floor(T*ht),n.height=Math.floor(O*ht),Y===!0&&(n.style.width=T+"px",n.style.height=O+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(xt*ht,Nt*ht).floor()},this.setDrawingBufferSize=function(T,O,Y){xt=T,Nt=O,ht=Y,n.width=Math.floor(T*Y),n.height=Math.floor(O*Y),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(M===ei){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(et)},this.getViewport=function(T){return T.copy(It)},this.setViewport=function(T,O,Y,V){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,O,Y,V),ft.viewport(et.copy(It).multiplyScalar(de()).round())},this.getScissor=function(T){return T.copy(qt)},this.setScissor=function(T,O,Y,V){T.isVector4?qt.set(T.x,T.y,T.z,T.w):qt.set(T,O,Y,V),ft.scissor(lt.copy(qt).multiplyScalar(de()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(T){ft.setScissorTest(te=T)},this.setOpaqueSort=function(T){Ot=T},this.setTransparentSort=function(T){xe=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Y=!0){let V=0;if(T){let X=!1;if(q!==null){let gt=q.texture.format;X=_.has(gt)}if(X){let gt=q.texture.type,Rt=d.has(gt),_t=Ct.getClearColor(),Tt=Ct.getClearAlpha(),zt=_t.r,Vt=_t.g,ce=_t.b;Rt?(v[0]=zt,v[1]=Vt,v[2]=ce,v[3]=Tt,I.clearBufferuiv(I.COLOR,0,v)):(y[0]=zt,y[1]=Vt,y[2]=ce,y[3]=Tt,I.clearBufferiv(I.COLOR,0,y))}else V|=I.COLOR_BUFFER_BIT}O&&(V|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){n.removeEventListener("webglcontextlost",Jt,!1),n.removeEventListener("webglcontextrestored",Ut,!1),n.removeEventListener("webglcontextcreationerror",Mt,!1),L!==null&&L.dispose(),Ct.dispose(),mt.dispose(),J.dispose(),Xt.dispose(),Bt.dispose(),R.dispose(),it.dispose(),G.dispose(),yt.dispose(),St.dispose(),Q.dispose(),at.dispose(),at.removeEventListener("sessionstart",Fv),at.removeEventListener("sessionend",Hv),lr.stop()};function Jt(T){T.preventDefault(),pv("WebGLRenderer: Context Lost."),C=!0}function Ut(){pv("WebGLRenderer: Context Restored."),C=!1;let T=qe.autoReset,O=pt.enabled,Y=pt.autoUpdate,V=pt.needsUpdate,X=pt.type;Gt(),qe.autoReset=T,pt.enabled=O,pt.autoUpdate=Y,pt.needsUpdate=V,pt.type=X}function Mt(T){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qt(T){let O=T.target;O.removeEventListener("dispose",Qt),Qe(O)}function Qe(T){Fi(T),Bt.remove(T)}function Fi(T){let O=Bt.get(T).programs;O!==void 0&&(O.forEach(function(Y){Q.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,V,X,gt){O===null&&(O=ne);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=jE(T,O,Y,V,X);ft.setMaterial(V,Rt);let Tt=Y.index,zt=1;if(V.wireframe===!0){if(Tt=G.getWireframeAttribute(Y),Tt===void 0)return;zt=2}let Vt=Y.drawRange,ce=Y.attributes.position,Lt=Vt.start*zt,se=(Vt.start+Vt.count)*zt;gt!==null&&(Lt=Math.max(Lt,gt.start*zt),se=Math.min(se,(gt.start+gt.count)*zt)),Tt!==null?(Lt=Math.max(Lt,0),se=Math.min(se,Tt.count)):ce!=null&&(Lt=Math.max(Lt,0),se=Math.min(se,ce.count));let Ye=se-Lt;if(Ye<0||Ye===1/0)return;yt.setup(X,V,_t,Y,Tt);let Ne,Ce=Z;if(Tt!==null&&(Ne=b.get(Tt),Ce=st,Ce.setIndex(Ne)),X.isMesh)V.wireframe===!0?(ft.setLineWidth(V.wireframeLinewidth*de()),Ce.setMode(I.LINES)):Ce.setMode(I.TRIANGLES);else if(X.isLine){let Rn=V.linewidth;Rn===void 0&&(Rn=1),ft.setLineWidth(Rn*de()),X.isLineSegments?Ce.setMode(I.LINES):X.isLineLoop?Ce.setMode(I.LINE_LOOP):Ce.setMode(I.LINE_STRIP)}else X.isPoints?Ce.setMode(I.POINTS):X.isSprite&&Ce.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Rn=X._multiDrawStarts,Dt=X._multiDrawCounts,zn=X._multiDrawCount,me=Tt?b.get(Tt).bytesPerElement:1,cr=Bt.get(V).currentProgram.getUniforms();for(let Dn=0;Dn<zn;Dn++)cr.setValue(I,"_gl_DrawID",Dn),Ce.render(Rn[Dn]/me,Dt[Dn])}else if(X.isInstancedMesh)Ce.renderInstances(Lt,Ye,X.count);else if(Y.isInstancedBufferGeometry){let Rn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,Rn);Ce.renderInstances(Lt,Ye,Dt)}else Ce.render(Lt,Ye)};function Bv(T,O,Y,V){D!==null&&T.isNodeMaterial&&D.setObject(V,T),ut===!0&&j.setState(T,Y,!1),T.transparent===!0&&T.side===Cs&&T.forceSinglePass===!1?(T.side=Xn,T.needsUpdate=!0,Nl(T,O,V),T.side=sr,T.needsUpdate=!0,Nl(T,O,V),T.side=Cs):Nl(T,O,V)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),D!==null&&D.renderStart(T,O,Y),E=J.get(Y),E.init(O),S.push(E),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),wt=this.localClippingEnabled,ut=j.init(this.clippingPlanes,wt),ut===!0&&j.setGlobalState(this.clippingPlanes,O),D!==null&&pt.render(E.state.shadowsArray,Y,O);let V=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){let _t=gt[Rt];Bv(_t,Y,O,X),V.add(_t)}else Bv(gt,Y,O,X),V.add(gt)}),E=S.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(T,O,Y=null){let V=this.compile(T,O,Y);return new Promise(X=>{function gt(){if(V.forEach(function(Rt){let Tt=Bt.get(Rt).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(Rt)}),V.size===0){X(T);return}setTimeout(gt,10)}ie.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Hp=null;function KE(T){Hp&&Hp(T)}function Fv(){lr.stop()}function Hv(){lr.start()}let lr=new NE;lr.setAnimationLoop(KE),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(T){Hp=T,at.setAnimationLoop(T),T===null?lr.stop():lr.start()},at.addEventListener("sessionstart",Fv),at.addEventListener("sessionend",Hv),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(T,O);let Y=at.enabled===!0&&at.isPresenting===!0,V=L!==null&&(q===null||Y)&&L.begin(w,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,O,q),E=J.get(T,S.length),E.init(O),E.state.textureUnits=Xt.getTextureUnits(),S.push(E),vt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ct.setFromArrayCamera(O):tt.setFromProjectionMatrix(vt,Pi,O.reversedDepth),wt=this.localClippingEnabled,ut=j.init(this.clippingPlanes,wt),A=mt.get(T,g.length),A.init(),g.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Rt=w.xr.getDepthSensingMesh();Rt!==null&&Gp(Rt,O,-1/0,w.sortObjects)}Gp(T,O,0,w.sortObjects),A.finish(),D!==null&&D.updateLights(E.state.lightsArray),w.sortObjects===!0&&A.sort(Ot,xe),le=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,le&&Ct.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ut===!0&&j.beginShadows();let X=E.state.shadowsArray;if(pt.render(X,T,O),ut===!0&&j.endShadows(),(V&&L.hasRenderPass())===!1){let Rt=A.opaque,_t=A.transmissive;if(E.setupLights(),O.isArrayCamera){let Tt=O.cameras;if(_t.length>0)for(let zt=0,Vt=Tt.length;zt<Vt;zt++){let ce=Tt[zt];Vv(Rt,_t,T,ce)}le&&Ct.render(T);for(let zt=0,Vt=Tt.length;zt<Vt;zt++){let ce=Tt[zt];Gv(A,T,ce,ce.viewport)}}else _t.length>0&&Vv(Rt,_t,T,O),le&&Ct.render(T),Gv(A,T,O)}q!==null&&z===0&&(Xt.updateMultisampleRenderTarget(q),Xt.updateRenderTargetMipmap(q)),V&&L.end(w),T.isScene===!0&&T.onAfterRender(w,T,O),yt.resetDefaultState(),H=-1,K=null,S.pop(),S.length>0?(E=S[S.length-1],Xt.setTextureUnits(E.state.textureUnits),ut===!0&&j.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,D!==null&&D.renderEnd()};function Gp(T,O,Y,V){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Rt=O.isArrayCamera?ct:tt;if(!T.frustumCulled||T.intersectsFrustum(Rt)){V&&Pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let _t=it.update(T),Tt=T.material;Tt.visible&&A.push(T,_t,Tt,Y,Pt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Rt=O.isArrayCamera?ct:tt;if(!T.frustumCulled||T.intersectsFrustum(Rt)){let _t=it.update(T),Tt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pt.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Pt.copy(_t.boundingSphere.center)),Pt.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(Tt)){let zt=_t.groups;for(let Vt=0,ce=zt.length;Vt<ce;Vt++){let Lt=zt[Vt],se=Tt[Lt.materialIndex];se&&se.visible&&A.push(T,_t,se,Y,Pt.z,Lt,O)}}else Tt.visible&&A.push(T,_t,Tt,Y,Pt.z,null,O)}}}let gt=T.children;for(let Rt=0,_t=gt.length;Rt<_t;Rt++)Gp(gt[Rt],O,Y,V)}function Gv(T,O,Y,V){let{opaque:X,transmissive:gt,transparent:Rt}=T;E.setupLightsView(Y),ut===!0&&j.setGlobalState(w.clippingPlanes,Y),V&&ft.viewport(et.copy(V)),X.length>0&&Bu(X,O,Y),gt.length>0&&Bu(gt,O,Y),Rt.length>0&&Bu(Rt,O,Y),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Vv(T,O,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Lt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new Si(1,1,{generateMipmaps:!0,type:Lt?ts:ei,minFilter:Yr,samples:Math.max(4,we.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let gt=E.state.transmissionRenderTarget[V.id],Rt=V.viewport||et;gt.setSize(Rt.z*w.transmissionResolutionScale,Rt.w*w.transmissionResolutionScale);let _t=w.getRenderTarget(),Tt=w.getActiveCubeFace(),zt=w.getActiveMipmapLevel();w.setRenderTarget(gt),w.getClearColor(W),nt=w.getClearAlpha(),nt<1&&w.setClearColor(16777215,.5),w.clear(),le&&Ct.render(Y);let Vt=w.toneMapping;w.toneMapping=Rs;let ce=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),ut===!0&&j.setGlobalState(w.clippingPlanes,V),Bu(T,Y,V),Xt.updateMultisampleRenderTarget(gt),Xt.updateRenderTargetMipmap(gt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let se=0,Ye=O.length;se<Ye;se++){let Ne=O[se],{object:Ce,geometry:Rn,material:Dt,group:zn}=Ne;if(Dt.side===Cs&&Ce.layers.test(V.layers)){let me=Dt.side;Dt.side=Xn,Dt.needsUpdate=!0,kv(Ce,Y,V,Rn,Dt,zn),Dt.side=me,Dt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Xt.updateMultisampleRenderTarget(gt),Xt.updateRenderTargetMipmap(gt))}w.setRenderTarget(_t,Tt,zt),w.setClearColor(W,nt),ce!==void 0&&(V.viewport=ce),w.toneMapping=Vt}function Bu(T,O,Y){let V=O.isScene===!0?O.overrideMaterial:null;for(let X=0,gt=T.length;X<gt;X++){let Rt=T[X],{object:_t,geometry:Tt,group:zt}=Rt,Vt=Rt.material;Vt.allowOverride===!0&&V!==null&&(Vt=V),_t.layers.test(Y.layers)&&kv(_t,O,Y,Tt,Vt,zt)}}function kv(T,O,Y,V,X,gt){D!==null&&X.isNodeMaterial&&D.setObject(T,X),T.onBeforeRender(w,O,Y,V,X,gt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(w,O,Y,V,T,gt),X.transparent===!0&&X.side===Cs&&X.forceSinglePass===!1?(X.side=Xn,X.needsUpdate=!0,w.renderBufferDirect(Y,O,V,X,T,gt),X.side=sr,X.needsUpdate=!0,w.renderBufferDirect(Y,O,V,X,T,gt),X.side=Cs):w.renderBufferDirect(Y,O,V,X,T,gt),T.onAfterRender(w,O,Y,V,X,gt)}function Xv(T){let O=0;for(let Y of T)Y.texture!==null&&O++;return O}function Nl(T,O,Y){O.isScene!==!0&&(O=ne);let V=Bt.get(T),X=E.state.lights,gt=E.state.shadowsArray,Rt=X.state.version,_t=Q.getParameters(T,X.state,gt,O,Y,E.state.lightProbeGridArray),Tt=Q.getProgramCacheKey(_t),zt=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let Vt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=R.get(T.envMap||V.environment,Vt),V.envMapRotation=V.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",Qt),zt=new Map,V.programs=zt,V.programVariants=new Map);let ce=zt.get(Tt);if(ce!==void 0){if(V.currentProgram===ce&&V.lightsStateVersion===Rt)return qv(T,_t),ce}else _t.uniforms=Q.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Y,_t),T.onBeforeCompile(_t,w),ce=Q.acquireProgram(_t,Tt),zt.set(Tt,ce),V.uniforms=_t.uniforms;let Lt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=j.uniform),qv(T,_t),V.needsLights=$E(T),V.lightsStateVersion=Rt,V.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Xv(E.state.lightProbeGridArray),V.currentProgram=ce,V.uniformsList=null,ce}function JE(T,O,Y,V,X){let gt=Bt.get(T),Rt=gt.currentProgram.id+","+V+","+X,_t=gt.programVariants.get(Rt);return _t===void 0?(_t=Nl(T,O,Y),gt.programVariants.set(Rt,_t)):(gt.currentProgram=_t,gt.uniformsList=null,gt.outputColorSpace=V,gt.toneMapping=X),_t}function Wv(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=wl.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function qv(T,O){let Y=Bt.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function jE(T,O,Y,V,X){O.isScene!==!0&&(O=ne),Xt.resetTextureUnits();let gt=O.fog,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,_t=q===null?w.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:he.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,zt=R.get(V.envMap||Rt,Tt),Vt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ce=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,Ye=!!Y.morphAttributes.color,Ne=Rs;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ne=w.toneMapping);let Ce=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Rn=Ce!==void 0?Ce.length:0,Dt=Bt.get(V),zn=E.state.lights;if(ut===!0&&(wt===!0||T!==K)){let ze=T===K&&V.id===H;j.setState(V,T,ze)}let me=!1,cr=!1;V.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==zn.state.version||X.isBatchedMesh&&Dt.batching===!1||!X.isBatchedMesh&&Dt.batching===!0||X.isBatchedMesh&&Dt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Dt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Dt.instancing===!1||!X.isInstancedMesh&&Dt.instancing===!0||X.isSkinnedMesh&&Dt.skinning===!1||!X.isSkinnedMesh&&Dt.skinning===!0||X.isInstancedMesh&&Dt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Dt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Dt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Dt.instancingMorph===!1&&X.morphTexture!==null||Dt.envMap!==zt||V.fog===!0&&Dt.fog!==gt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==j.numPlanes||Dt.numIntersection!==j.numIntersection)||Dt.vertexAlphas!==Vt||Dt.vertexTangents!==ce||Dt.morphTargets!==Lt||Dt.morphNormals!==se||Dt.morphColors!==Ye||Dt.morphTargetsCount!==Rn||Dt.numLightProbeGrids!==Xv(E.state.lightProbeGridArray)?me=!0:(Dt.outputColorSpace!==_t||Dt.toneMapping!==Ne)&&(cr=!0):(me=!0,Dt.__version=V.version);let Dn=Dt.currentProgram;(me===!0||cr===!0)&&(Dn=cr===!0?JE(V,O,X,_t,Ne):Nl(V,O,X),D&&V.isNodeMaterial&&D.onUpdateProgram(V,Dn,Dt));let Fu=!1,ua=!1,ur=!1,fe=Dn.getUniforms(),dn=Dt.uniforms;if(ft.useProgram(Dn.program)&&(Fu=!0,ua=!0,ur=!0),V.id!==H&&(H=V.id,ua=!0),Fu||K!==T){ft.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),fe.setValue(I,"projectionMatrix",T.projectionMatrix),fe.setValue(I,"viewMatrix",T.matrixWorldInverse);let sn=fe.map.cameraPosition;sn!==void 0&&sn.setValue(I,Zt.setFromMatrixPosition(T.matrixWorld)),we.logarithmicDepthBuffer&&fe.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&fe.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,ua=!0,ur=!0)}if(Dt.needsLights&&(zn.state.sunShadowMap.length>0&&fe.setValue(I,"sunShadowMap",zn.state.sunShadowMap,Xt),zn.state.directionalShadowMap.length>0&&fe.setValue(I,"directionalShadowMap",zn.state.directionalShadowMap,Xt),zn.state.spotShadowMap.length>0&&fe.setValue(I,"spotShadowMap",zn.state.spotShadowMap,Xt),zn.state.pointShadowMap.length>0&&fe.setValue(I,"pointShadowMap",zn.state.pointShadowMap,Xt)),X.isSkinnedMesh){fe.setOptional(I,X,"bindMatrix"),fe.setOptional(I,X,"bindMatrixInverse");let ze=X.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),fe.setValue(I,"boneTexture",ze.boneTexture,Xt))}X.isBatchedMesh&&(fe.setOptional(I,X,"batchingTexture"),fe.setValue(I,"batchingTexture",X._matricesTexture,Xt),fe.setOptional(I,X,"batchingIdTexture"),fe.setValue(I,"batchingIdTexture",X._indirectTexture,Xt),fe.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&fe.setValue(I,"batchingColorTexture",X._colorsTexture,Xt));let Hi=Y.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&U.update(X,Y,Dn),(ua||Dt.receiveShadow!==X.receiveShadow)&&(Dt.receiveShadow=X.receiveShadow,fe.setValue(I,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(dn.envMapIntensity.value=O.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=dO()),ua){if(fe.setValue(I,"toneMappingExposure",w.toneMappingExposure),Dt.needsLights&&QE(dn,ur),gt&&V.fog===!0&&dt.refreshFogUniforms(dn,gt),dt.refreshMaterialUniforms(dn,V,ht,Nt,E.state.transmissionRenderTarget[T.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let ze=x,sn=0;for(let ns of E.state.lightProbeGridArray)ns.texture!==null&&(ze.textures[sn]=ns.texture,ze.min[sn]=ns.boundingBox.min,ze.max[sn]=ns.boundingBox.max,ze.resolution[sn]=ns.resolution,ze.intensity[sn]=ns.intensity,sn++);for(let ns in ze)ze[ns].length=sn;dn.probesSH.value=ze.textures,dn.probesMin.value=ze.min,dn.probesMax.value=ze.max,dn.probesResolution.value=ze.resolution,dn.probesIntensity.value=ze.intensity}wl.upload(I,Wv(Dt),dn,Xt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(wl.upload(I,Wv(Dt),dn,Xt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&fe.setValue(I,"center",X.center),fe.setValue(I,"modelViewMatrix",X.modelViewMatrix),fe.setValue(I,"normalMatrix",X.normalMatrix),fe.setValue(I,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let ze=V.uniformsGroups;for(let sn=0,ns=ze.length;sn<ns;sn++){let Zv=ze[sn];St.update(Zv,Dn),St.bind(Zv,Dn)}}return Dn}function QE(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function $E(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,O,Y){let V=Bt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Bt.get(T.texture).__webglTexture=O,Bt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Y=Bt.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Y=0){q=T,k=O,z=Y;let V=null,X=!1,gt=!1;if(T){let _t=Bt.get(T);if(_t.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(I.FRAMEBUFFER,_t.__webglFramebuffer),et.copy(T.viewport),lt.copy(T.scissor),At=T.scissorTest,ft.viewport(et),ft.scissor(lt),ft.setScissorTest(At),H=-1;return}else if(_t.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(_t.__hasExternalTextures)Xt.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Vt=T.depthTexture;if(_t.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(T.width!==Vt.image.width||T.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(gt=!0);let zt=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?V=zt[O][Y]:V=zt[O],X=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?V=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?V=zt[Y]:V=zt,et.copy(T.viewport),lt.copy(T.scissor),At=T.scissorTest}else et.copy(It).multiplyScalar(ht).round(),lt.copy(qt).multiplyScalar(ht).round(),At=te;if(Y!==0&&(V=N),ft.bindFramebuffer(I.FRAMEBUFFER,V)&&ft.drawBuffers(T,V),ft.viewport(et),ft.scissor(lt),ft.setScissorTest(At),X){let _t=Bt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,_t.__webglTexture,Y)}else if(gt){let _t=O;for(let Tt=0;Tt<T.textures.length;Tt++){let zt=Bt.get(T.textures[Tt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Tt,zt.__webglTexture,Y,_t)}}else if(T!==null&&Y!==0){let _t=Bt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,Y)}H=-1};function Yv(T){let O=Bt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=we.textureFormatReadable(T.format),O.__typeReadable=we.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Y,V,X,gt,Rt,_t=0){if(!(T&&T.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let zt=ft.getBoundFramebuffer(I.READ_FRAMEBUFFER);ft.bindFramebuffer(I.READ_FRAMEBUFFER,Tt);try{let Vt=T.textures[_t],ce=Vt.format,Lt=Vt.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_t);let se=Yv(Vt);if(se.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-V&&Y>=0&&Y<=T.height-X&&I.readPixels(O,Y,V,X,ot.convert(ce),ot.convert(Lt),gt)}finally{ft.bindFramebuffer(I.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,V,X,gt,Rt,_t=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(O>=0&&O<=T.width-V&&Y>=0&&Y<=T.height-X){let zt=ft.getBoundFramebuffer(I.READ_FRAMEBUFFER);ft.bindFramebuffer(I.READ_FRAMEBUFFER,Tt);let Vt=T.textures[_t],ce=Vt.format,Lt=Vt.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+_t);let se=Yv(Vt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.bufferData(I.PIXEL_PACK_BUFFER,gt.byteLength,I.STREAM_READ),I.readPixels(O,Y,V,X,ot.convert(ce),ot.convert(Lt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(I.READ_FRAMEBUFFER,zt);let Ne=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await QT(I,Ne,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,gt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Ye),I.deleteSync(Ne),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Y=0){let V=Math.pow(2,-Y),X=Math.floor(T.image.width*V),gt=Math.floor(T.image.height*V),Rt=O!==null?O.x:0,_t=O!==null?O.y:0;Xt.setTexture2D(T,0),ft.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Rt,_t,X,gt),ft.unbindTexture()},this.copyTextureToTexture=function(T,O,Y=null,V=null,X=0,gt=0){let Rt,_t,Tt,zt,Vt,ce,Lt,se,Ye,Ne=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(Y!==null)Rt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,zt=Y.min.x,Vt=Y.min.y,ce=Y.isBox3?Y.min.z:0;else{let fe=Math.pow(2,-X);Rt=Math.floor(T.width*fe),_t=Math.floor(T.height*fe),T.isDataArrayTexture?Tt=Ne.depth:T.isData3DTexture?Tt=Math.floor(Ne.depth*fe):Tt=1,zt=0,Vt=0,ce=0}V!==null?(Lt=V.x,se=V.y,Ye=V.z):(Lt=0,se=0,Ye=0);let Ce=ot.convert(O.format),Rn=ot.convert(O.type),Dt;O.isData3DTexture?(Xt.setTexture3D(O,0),Dt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xt.setTexture2DArray(O,0),Dt=I.TEXTURE_2D_ARRAY):(Xt.setTexture2D(O,0),Dt=I.TEXTURE_2D),ft.activeTexture(I.TEXTURE0),ft.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),ft.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ft.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let zn=ft.getParameter(I.UNPACK_ROW_LENGTH),me=ft.getParameter(I.UNPACK_IMAGE_HEIGHT),cr=ft.getParameter(I.UNPACK_SKIP_PIXELS),Dn=ft.getParameter(I.UNPACK_SKIP_ROWS),Fu=ft.getParameter(I.UNPACK_SKIP_IMAGES);ft.pixelStorei(I.UNPACK_ROW_LENGTH,Ne.width),ft.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ne.height),ft.pixelStorei(I.UNPACK_SKIP_PIXELS,zt),ft.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),ft.pixelStorei(I.UNPACK_SKIP_IMAGES,ce);let ua=T.isDataArrayTexture||T.isData3DTexture,ur=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let fe=Bt.get(T),dn=Bt.get(O),Hi=Bt.get(fe.__renderTarget),ze=Bt.get(dn.__renderTarget);ft.bindFramebuffer(I.READ_FRAMEBUFFER,Hi.__webglFramebuffer),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let sn=0;sn<Tt;sn++)ua&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,X,ce+sn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bt.get(O).__webglTexture,gt,Ye+sn)),I.blitFramebuffer(zt,Vt,zt+Rt,Vt+_t,Lt,se,Lt+Rt,se+_t,I.DEPTH_BUFFER_BIT,I.NEAREST);ft.bindFramebuffer(I.READ_FRAMEBUFFER,null),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Bt.has(T)){let fe=Bt.get(T),dn=Bt.get(O);ft.bindFramebuffer(I.READ_FRAMEBUFFER,P),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,B);for(let Hi=0;Hi<Tt;Hi++)ua?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fe.__webglTexture,X,ce+Hi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fe.__webglTexture,X),ur?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dn.__webglTexture,gt,Ye+Hi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dn.__webglTexture,gt),X!==0?I.blitFramebuffer(zt,Vt,zt+Rt,Vt+_t,Lt,se,Lt+Rt,se+_t,I.COLOR_BUFFER_BIT,I.NEAREST):ur?I.copyTexSubImage3D(Dt,gt,Lt,se,Ye+Hi,zt,Vt,Rt,_t):I.copyTexSubImage2D(Dt,gt,Lt,se,zt,Vt,Rt,_t);ft.bindFramebuffer(I.READ_FRAMEBUFFER,null),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ur?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Dt,gt,Lt,se,Ye,Rt,_t,Tt,Ce,Rn,Ne.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Dt,gt,Lt,se,Ye,Ne.width,Ne.height,Tt,Ce,Ne.data):I.texSubImage3D(Dt,gt,Lt,se,Ye,Rt,_t,Tt,Ce,Rn,Ne):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,gt,Lt,se,Rt,_t,Ce,Rn,Ne.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,gt,Lt,se,Ne.width,Ne.height,Ce,Ne.data):I.texSubImage2D(I.TEXTURE_2D,gt,Lt,se,Rt,_t,Ce,Rn,Ne);ft.pixelStorei(I.UNPACK_ROW_LENGTH,zn),ft.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me),ft.pixelStorei(I.UNPACK_SKIP_PIXELS,cr),ft.pixelStorei(I.UNPACK_SKIP_ROWS,Dn),ft.pixelStorei(I.UNPACK_SKIP_IMAGES,Fu),gt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&I.generateMipmap(Dt),ft.unbindTexture()},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){k=0,z=0,q=null,ft.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),n.unpackColorSpace=he._getUnpackColorSpace()}};var VE={type:"change"},Iv={type:"start"},XE={type:"end"},zp=new vl,kE=new vi,mO=Math.cos(70*_v.DEG2RAD),fn=new F,ni=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ov=1e-6,Bp=class extends Tu{constructor(t,n=null){super(t,n),this.state=ye.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:nr.ROTATE,MIDDLE:nr.DOLLY,RIGHT:nr.PAN},this.touches={ONE:ir.ROTATE,TWO:ir.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new xi,this._lastTargetPosition=new F,this._quat=new xi().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bl,this._sphericalDelta=new bl,this._scale=1,this._panOffset=new F,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new F,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_O.bind(this),this._onPointerDown=gO.bind(this),this._onPointerUp=vO.bind(this),this._onContextMenu=EO.bind(this),this._onMouseWheel=SO.bind(this),this._onKeyDown=MO.bind(this),this._onTouchStart=bO.bind(this),this._onTouchMove=TO.bind(this),this._onMouseDown=yO.bind(this),this._onMouseMove=xO.bind(this),this._interceptControlDown=AO.bind(this),this._interceptControlUp=wO.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(VE),this.update(),this.state=ye.NONE}pan(t,n){this._pan(t,n),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let n=this.object.position;fn.copy(n).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ni:i>Math.PI&&(i-=ni),s<-Math.PI?s+=ni:s>Math.PI&&(s-=ni),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),n.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=fn.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(zp.origin.copy(this.object.position),zp.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zp.direction))<mO?this.object.lookAt(this.target):(kE.setFromNormalAndCoplanarPoint(this.object.up,this.target),zp.intersectPlane(kE,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Ov||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ov||this._lastTargetPosition.distanceToSquared(this.target)>Ov?(this.dispatchEvent(VE),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ni/60*this.autoRotateSpeed*t:ni/60/60*this.autoRotateSpeed}_getZoomScale(t){let n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){fn.setFromMatrixColumn(n,0),fn.multiplyScalar(-t),this._panOffset.add(fn)}_panUp(t,n){this.screenSpacePanning===!0?fn.setFromMatrixColumn(n,1):(fn.setFromMatrixColumn(n,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(t),this._panOffset.add(fn)}_pan(t,n){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;fn.copy(s).sub(this.target);let a=fn.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*n*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,a=n-i.top,r=i.width,o=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/n.clientHeight),this._rotateUp(ni*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/n.clientHeight),this._rotateUp(ni*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+n.x)*.5,o=(t.pageY+n.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new rt,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){let n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function gO(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function _O(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function vO(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(XE),this.state=ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function yO(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case nr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ye.DOLLY;break;case nr.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ye.ROTATE}break;case nr.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Iv)}function xO(e){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function SO(e){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(e.preventDefault(),this.dispatchEvent(Iv),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(XE))}function MO(e){this.enabled!==!1&&this._handleKeyDown(e)}function bO(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case ir.ROTATE:if(this.enableRotate===!1){this.state=ye.NONE;break}this._handleTouchStartRotate(e),this.state=ye.TOUCH_ROTATE;break;case ir.PAN:if(this.enablePan===!1){this.state=ye.NONE;break}this._handleTouchStartPan(e),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case ir.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ye.TOUCH_DOLLY_PAN;break;case ir.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Iv)}function TO(e){switch(this._trackPointer(e),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ye.NONE}}function EO(e){this.enabled!==!1&&e.preventDefault()}function AO(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wO(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function WE(e){let t=new eu,n=new Xr(-150,150,150,-150,1,4e3),i=new Op({antialias:!0,alpha:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),e.append(i.domElement);let s=new Bp(n,i.domElement),a=new bu(16772044,3);a.position.set(-200,300,260),t.add(a,new Su(16775403,7837608,1.65));let r=13340995,o=15911295,l=8623771,c=2569271;function u(C,D,N,P,B,k){let z=new zi(D,new vu({color:N,metalness:.39,roughness:.32}));return C.add(z),z.position.set(P,B,k),z}function f(C,D,N,P,B,k,z,q){return u(C,new Qa(B,k,z),q,D,N,P)}function h(C,D,N,P,B,k,z){let q=u(C,new lu(B,B,k,64),z,D,N,P);return q.rotation.x=Math.PI/2,q}function p(C,D,N,P){let B=new ia;return C.add(B),B.position.set(D,N,P),B}function m(C,D,N,P,B,k=!1){let z=new xl,q=k?25:D-1.2;for(let H=0;H<N;H++)for(let[K,et]of[[-.5,q],[-.27,q],[-.16,D+1],[.16,D+1],[.27,q]]){let lt=(H+K)*(Math.PI*2/N),At=k&&et>q?30:et,W=k&&et>q?H*2*Math.PI/N+Math.sign(K)*.0025:lt;H===0&&K===-.5?z.moveTo(q*Math.cos(W),q*Math.sin(W)):z.lineTo(At*Math.cos(W),At*Math.sin(W))}if(z.closePath(),D>10){let H=new Vr;H.absarc(0,0,q-3,0,Math.PI*2,!0),z.holes.push(H);let K=N===96?6:5;for(let et=0;et<K;et++){let lt=p(C,0,0,P);lt.rotation.z=et*2*Math.PI/K,f(lt,0,(q-2)/2,0,D*.073,q-2,B,r)}}u(C,new gu(z,{depth:B,bevelEnabled:!1,curveSegments:48}),D>10?r:l,0,0,P-B/2),h(C,0,0,P,D>10?D*.16:2,B+1,o)}let M=p(t,0,0,-9);for(let C of[-1,1])f(M,C*61,75,0,6,260,5,c);for(let C of[-50,0,54,99,141.5,184,200]){f(M,0,C,0,125,6,4,c);for(let D of[-61,61])h(M,D,C,4,3,4,o)}let _=[0,54,99,141.5].map((C,D)=>{let N=p(t,0,C,0);return m(N,[48,40,37.5,30][D],[96,80,75,30][D],D*8,2,D===3),D&&m(N,D===1?6:5,D===1?12:10,(D-1)*8,3),h(N,0,0,10,1.6,45,l),N}),d=p(t,0,183.9264,28);for(let C of[-1,1]){let D=p(d,0,0,0);D.rotation.z=C*.79,f(D,0,-14,0,3,28,2,l),f(D,0,-29,-3,4,4,4,o)}h(d,0,0,2,4,4,r);let v=p(t,0,183.9264,-85);f(v,0,-500,0,5,1e3,4,o);let y=h(v,0,-994,0,40,10,r),x=f(t,9.8,-100,-32,1,200,1,l),A=h(t,9.8,-105,-32,15,24,o),E=p(t,95,100,35);h(E,0,0,0,27,2,c);for(let C=0;C<60;C++){let D=p(E,0,0,2);D.rotation.z=C*Math.PI/30,f(D,0,24,0,.6,C%5?1:3,.5,o)}let g=[22,19,13].map((C,D)=>{let N=p(E,0,0,6-D);return f(N,0,C/2,0,D+.7,C,.5,[15761496,15265252,o][D]),N}),S=315;function L(){let C=e.clientWidth,D=e.clientHeight,N=Math.max(S,S*.87*D/C)/2;n.top=N,n.bottom=-N,n.right=N*C/D,n.left=-n.right,n.updateProjectionMatrix(),i.setSize(C,D)}new ResizeObserver(L).observe(e);function w(C){S=C?1160:315;let D=C?-320:75;n.position.set(0,D,1500),n.zoom=1,s.target.set(0,D,0),s.update(),L()}return w(!1),{view:w,draw({s:C,p:D},N){(C.axes??zb(C)).forEach((P,B)=>{_[B].rotation.z=P+(B===3?(D.side===1?42.5:132.5)*cn:0),_[B].position.z=N?B*35:0}),d.position.z=28+(N?140:0),d.rotation.z=C.anchor??C.a,v.rotation.z=C.a,y.position.y=-D.bob*1e3,A.position.y=-105-(C.fall??C.x*.0098/480)*1e3,x.position.y=A.position.y/2,x.scale.y=-A.position.y/200,Ib(C.x).forEach((P,B)=>g[B].rotation.z=P),s.update(),i.render(t,n)}}}var ZE={lock:"\uC7A0\uAE08",chase:"\uCDA9\uACA9\uBA74 \uC811\uADFC",push:"\uB3D9\uB825 \uC804\uB2EC",drop:"\uC790\uC720 \uB099\uD558",impulse:"\uCDA9\uACA9\uBA74"},Cn=Fc(),Wn=!1,qE=1,Fp=!1,or=!0,Us=[],ca=[],Pv,yn=null,Dl=null;function zv(){Us.push({...Cn.s}),Us.length>500&&Us.shift()}function CO(){let e=Db({"project.json":Cf(JSON.stringify({version:"M1.1",clock:Cn,history:Us,samples:ca,support:or}))}),t=document.createElement("a");t.href=URL.createObjectURL(new Blob([e])),t.download="HL-G01.hlab",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}async function RO(e){if(!e||e.size>2e6)throw Error();let t=Nb(new Uint8Array(await e.arrayBuffer()),{filter:a=>a.name==="project.json"&&a.originalSize<2e6}),n=JSON.parse(Rf(t["project.json"]));if(n.version!=="M1.1"||n.history.length>500||n.samples.length>300)throw Error();let{p:i,s}=n.clock;if(Fc(i),![.001].includes(i.dt)||i.tol!==void 0||i.inertias.some(a=>a<1e-7)||i.Q<100||i.bob<.9||i.bob>1.1||i.mass>2)throw Error();for(let a of[s,...n.history]){if(![a.a,a.v,a.x,a.w,a.t,a.step,a.loss,a.beats,a.work,a.peak].every(Number.isFinite)||!Object.hasOwn(ZE,a.mode)||![1,-1].includes(a.side)||typeof a.stop!="string"||a.t<0||a.t>1e6||Math.abs(a.a)>.07||Math.abs(a.v)>1||Math.abs(a.w)>100||a.x<0)throw Error();a.minimum===null&&(a.minimum=1/0)}if(!n.samples.every(Number.isFinite))throw Error();Cn=n.clock,Us=n.history,ca=n.samples,or=n.support===!0}function DO(){let e=(0,Et.useRef)(),[t,n]=(0,Et.useState)(0),i=()=>n(d=>d+1),[s,a]=(0,Et.useState)({mass:250,amplitude:3,bob:994,Q:2e3,display:!1}),[r,o]=(0,Et.useState)(""),[l,c]=(0,Et.useState)(!1);function u(d=!1){try{let v=Cn.s.beats+1;for(let y=0;y<(d?500:1)&&(Ob(Cn,.01,(x,A)=>{x==="lock"&&zv()},d?v:1/0),ca.push(Cn.s.a/cn),ca.length>300&&ca.shift(),!(Cn.s.stop||d&&Cn.s.beats===v));y++);d&&Cn.s.beats<v&&!Cn.s.stop&&o("5\uCD08 \uB3D9\uC548 \uC7A0\uAE08 \uC5C6\uC74C"),Cn.s.stop&&(Wn=!1)}catch(v){Wn=!1,o(v.message)}}(0,Et.useEffect)(()=>{Pv=WE(e.current);let d=performance.now(),v=0;function y(x){if(document.hidden&&(Wn=!1),Wn){for(v+=Math.min(x-d,100)*qE;v>=10&&Wn;)u(),v-=10;i()}else v=0;d=x,Pv.draw(yn?{s:yn,p:Jo}:Cn,Fp),requestAnimationFrame(y)}document.addEventListener("visibilitychange",()=>{Wn=!1,i()}),requestAnimationFrame(y)},[]);function f(){Dl?.terminate(),Dl=null,yn=null,o(""),i()}function h(){Wn=!1,yn={...Fc().s},Dl=new Worker("./bench.js"),Dl.onmessage=({data:d})=>{d.error?o(d.error):d.done?o("\uC870\uB9BD \uC2DC\uD5D8 \uC885\uB8CC"):(yn=d,i())},Dl.onerror=()=>{f(),o("HTTP \uC11C\uBC84\uC5D0\uC11C \uC870\uB9BD \uC2DC\uD5D8\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694")},Dl.postMessage({backlash:5e-5,fork:5e-5,display:!0})}function p(){Wn=!1,Us=[],ca=[],o(""),Cn=Fc({...s,mass:s.mass/1e3,bob:s.bob/1e3,inertias:s.display?Pb(Jo.inertias):Jo.inertias}),zv(),i()}let m=yn??Cn.s,M=yn?Jo:Cn.p,_=!!yn||!or||!!m.stop;return Et.default.createElement(Et.default.Fragment,null,Et.default.createElement("header",null,Et.default.createElement("strong",null,"Horology Lab"),Et.default.createElement("small",null,"HL-G01\u3000/\u3000\uC911\uB825\uCD94\uC2DD \uC9C4\uC790\uC2DC\uACC4"),Et.default.createElement("div",{style:{flex:1}}),Et.default.createElement("button",{disabled:!!yn,onClick:CO},"\uAE30\uB85D \uC800\uC7A5"),Et.default.createElement("label",{className:"file"},"\uC5F4\uAE30",Et.default.createElement("input",{disabled:!!yn,hidden:!0,type:"file",accept:".hlab",onChange:async d=>{Wn=!1;try{await RO(d.target.files[0]),o("\uBCF5\uC6D0 \uC644\uB8CC");let v=Cn.p;a({mass:v.mass*1e3,bob:v.bob*1e3,amplitude:v.amplitude,Q:v.Q,display:!!v.display})}catch{o("\uD638\uD658\uB418\uB294 .hlab \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694")}d.target.value="",i()}}))),Et.default.createElement("main",null,Et.default.createElement("section",null,Et.default.createElement("div",{className:"stage",ref:e}),Et.default.createElement("div",{className:"flag"},M.mass*1e3," g \xB7 ",M.bob*1e3," mm \xB7 ",yn?"M3 \uC870\uB9BD \uC2DC\uD5D8":M.display?"\uD45C\uC2DC \uBD80\uD558 \uD3EC\uD568":"M1","\u3000/\u3000",or?m.stop||ZE[m.mode]:"\uCD95 \uC9C0\uC9C0 \uD574\uC81C"),Et.default.createElement("div",{className:"bar"},Et.default.createElement("button",{className:"primary",disabled:_,onClick:()=>{Wn=!Wn,i()}},Wn?"\uC77C\uC2DC\uC815\uC9C0":"\uC7AC\uC0DD"),Et.default.createElement("button",{disabled:_,onClick:()=>{Wn=!1,u(!0),i()}},"\uB2E4\uC74C \uBE44\uD2B8"),Et.default.createElement("select",{"aria-label":"\uBC30\uC18D",defaultValue:"1",onChange:d=>qE=+d.target.value},[.1,.5,1,5,20,100].map(d=>Et.default.createElement("option",{key:d,value:d},"\xD7",d))),Et.default.createElement("button",{onClick:()=>{Pv.view(!l),c(!l)}},l?"\uC724\uC5F4":"\uC9C4\uC790 \uC804\uCCB4"),Et.default.createElement("button",{onClick:()=>{Fp=!Fp,i()}},Fp?"\uC870\uB9BD \uBCF4\uAE30":"\uBD84\uD574 \uBCF4\uAE30"))),Et.default.createElement("aside",null,Et.default.createElement("small",null,"\uC2DC\uBBAC\uB808\uC774\uC158 \uACBD\uACFC"),Et.default.createElement("time",null,m.t.toFixed(3)," s"),Et.default.createElement("label",null,"\uAD50\uB300 \uC7A0\uAE08 ",Et.default.createElement("b",null,m.beats,"\uD68C")),Et.default.createElement("label",null,"\uD45C\uC2DC \uC624\uCC28 ",Et.default.createElement("b",null,(m.x/(6*cn)-m.t).toFixed(3)," s")),Et.default.createElement("label",null,yn?"\uC21C\uAC04 \uAC01\uB3C4":"\uCD5C\uADFC \uBC18\uC9C4\uD3ED"," ",Et.default.createElement("b",null,(yn?m.a/cn:m.peak).toFixed(4),"\xB0")),Et.default.createElement("label",null,"\uCD94 \uD558\uAC15 ",Et.default.createElement("b",null,((m.fall??m.x*.0098/480)*1e3).toFixed(4)," mm")),!yn&&Et.default.createElement(Et.default.Fragment,null,Et.default.createElement("h2",null,"\uC9C4\uC790 \uAC01\uB3C4\u3000\xB13.5\xB0"),Et.default.createElement("svg",{viewBox:"0 0 300 82"},Et.default.createElement("path",{d:"M0 41H300",stroke:"#43524f"}),Et.default.createElement("polyline",{points:ca.map((d,v)=>300-ca.length+v+","+(41-d*11)).join(" "),fill:"none",stroke:"#edc280",strokeWidth:"2"})),Et.default.createElement("div",{className:"row"},Et.default.createElement("small",null,"\uCD5C\uADFC \uC7A0\uAE08 \uAE30\uB85D"),Et.default.createElement("button",{disabled:Us.length<2,onClick:()=>{Wn=!1,Us.at(-1).t>=m.t-1e-8&&Us.pop(),Cn.s={...Us.at(-1)},ca=[],i()}},"\uC774\uC804 \uC7A0\uAE08 \uBCF5\uC6D0"))),Et.default.createElement("hr",null),Et.default.createElement("button",{disabled:!or,onClick:yn?f:h},yn?"M1 \uC2E4\uD5D8\uC73C\uB85C \uBCF5\uADC0":"M3 \uC870\uB9BD \uC2DC\uD5D8 \xB7 12\uCD08"),yn&&Et.default.createElement("p",null,"250 g \xB7 3\xB0 \xB7 \uC724\uC5F4 \uC720\uACA9\uACFC \uD3EC\uD06C \uAC04\uADF9 \uAC01\uAC01 0.05 mm \xB7 \uBC14\uB298 \uBD80\uD558 \uD3EC\uD568",Et.default.createElement("br",null),"\uCD5C\uC18C \uD3EC\uCC29 \uC5EC\uC720 ",Number.isFinite(m.margin)?m.margin.toFixed(4)+"\xB0":"\uCE21\uC815 \uC911"),Et.default.createElement("output",null,r),!yn&&Et.default.createElement(Et.default.Fragment,null,Et.default.createElement("hr",null),Et.default.createElement("h2",null,"\uC0C8 \uC2E4\uD5D8"),[["mass","\uB3D9\uB825\uCD94","g",100,2e3,50],["amplitude","\uCD08\uAE30 \uBC18\uC9C4\uD3ED","\xB0",1,3.5,.1],["bob","\uC9C4\uC790\uCD94 \uC911\uC2EC","mm",980,1020,1],["Q","\uD488\uC9C8 \uACC4\uC218","",1e3,4e3,100]].map(([d,v,y,x,A,E])=>Et.default.createElement("label",{key:d},v,Et.default.createElement("b",null,s[d]," ",y),Et.default.createElement("input",{type:"range",min:x,max:A,step:E,value:s[d],onChange:g=>a({...s,[d]:+g.target.value})}))),Et.default.createElement("label",null,Et.default.createElement("input",{type:"checkbox",checked:s.display,onChange:d=>a({...s,display:d.target.checked})})," \uBC14\uB298 \uAD00\uC131 \uBD80\uD558"),Et.default.createElement("div",{className:"row"},Et.default.createElement("button",{className:"primary",onClick:p},"\uC870\uAC74 \uC801\uC6A9 \xB7 \uCD08\uAE30\uD654"),Et.default.createElement("button",{onClick:()=>{Wn=!1,or=!or,i()}},or?"\uCD95 \uC9C0\uC9C0 \uD574\uC81C":"\uC9C0\uC9C0 \uBCF5\uAD6C"))),Et.default.createElement("p",null,"\uB4DC\uB798\uADF8\uB85C \uD68C\uC804\uD558\uACE0 \uD720\uB85C \uD655\uB300\uD569\uB2C8\uB2E4. \uAE30\uC5B4\uC640 \uBC14\uB298\uC740 \uAD00\uCC30\uC6A9 \uD615\uC0C1\uC785\uB2C8\uB2E4. \uBCF5\uC6D0 \uD6C4 \uC9C4\uD589\uD558\uBA74 \uC774\uD6C4 \uAE30\uB85D\uC744 \uB300\uCCB4\uD569\uB2C8\uB2E4."))))}zv();(0,YE.createRoot)(document.getElementById("app")).render(Et.default.createElement(DO,null));})();
/*! For license information please see view.js.LEGAL.txt */

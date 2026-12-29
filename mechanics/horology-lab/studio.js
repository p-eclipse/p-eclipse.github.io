(()=>{var XE=Object.create;var Jv=Object.defineProperty;var WE=Object.getOwnPropertyDescriptor;var qE=Object.getOwnPropertyNames;var YE=Object.getPrototypeOf,ZE=Object.prototype.hasOwnProperty;var aa=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var KE=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of qE(t))!ZE.call(e,s)&&s!==n&&Jv(e,s,{get:()=>t[s],enumerable:!(i=WE(t,s))||i.enumerable});return e};var jv=(e,t,n)=>(n=e!=null?XE(YE(e)):{},KE(t||!e||!e.__esModule?Jv(n,"default",{value:e,enumerable:!0}):n,e));var uy=aa(Qt=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im=Symbol.for("react.transitional.element"),JE=Symbol.for("react.portal"),jE=Symbol.for("react.fragment"),QE=Symbol.for("react.strict_mode"),$E=Symbol.for("react.profiler"),tA=Symbol.for("react.consumer"),eA=Symbol.for("react.context"),nA=Symbol.for("react.forward_ref"),iA=Symbol.for("react.suspense"),sA=Symbol.for("react.memo"),ny=Symbol.for("react.lazy"),aA=Symbol.for("react.activity"),rA=Symbol.for("react.view_transition"),Qv=Symbol.iterator;function oA(e){return e===null||typeof e!="object"?null:(e=Qv&&e[Qv]||e["@@iterator"],typeof e=="function"?e:null)}var iy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},sy=Object.assign,ay={};function jr(e,t,n){this.props=e,this.context=t,this.refs=ay,this.updater=n||iy}jr.prototype.isReactComponent={};jr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};jr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ry(){}ry.prototype=jr.prototype;function sm(e,t,n){this.props=e,this.context=t,this.refs=ay,this.updater=n||iy}var am=sm.prototype=new ry;am.constructor=sm;sy(am,jr.prototype);am.isPureReactComponent=!0;var $v=Array.isArray;function nm(){}var Oe={H:null,A:null,T:null,S:null},oy=Object.prototype.hasOwnProperty;function rm(e,t,n){var i=n.ref;return{$$typeof:im,type:e,key:t,ref:i!==void 0?i:null,props:n}}function lA(e,t){return rm(e.type,t,e.props)}function om(e){return typeof e=="object"&&e!==null&&e.$$typeof===im}function cA(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var ty=/\/+/g;function em(e,t){return typeof e=="object"&&e!==null&&e.key!=null?cA(""+e.key):t.toString(36)}function uA(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(nm,nm):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Jr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case im:case JE:r=!0;break;case ny:return r=e._init,Jr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+em(e,0):i,$v(s)?(n="",r!=null&&(n=r.replace(ty,"$&/")+"/"),Jr(s,t,n,"",function(c){return c})):s!=null&&(om(s)&&(s=lA(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(ty,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if($v(e))for(var l=0;l<e.length;l++)i=e[l],a=o+em(i,l),r+=Jr(i,t,n,a,s);else if(l=oA(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+em(i,l++),r+=Jr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Jr(uA(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function ju(e,t,n){if(e==null)return e;var i=[],s=0;return Jr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function hA(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ey=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function ly(e){var t=Oe.T,n={};n.types=t!==null?t.types:null,Oe.T=n;try{var i=e(),s=Oe.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(nm,ey)}catch(a){ey(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Oe.T=t}}function cy(e){var t=Oe.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ly(cy.bind(null,e))}var fA={map:ju,forEach:function(e,t,n){ju(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ju(e,function(){t++}),t},toArray:function(e){return ju(e,function(t){return t})||[]},only:function(e){if(!om(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Qt.Activity=aA;Qt.Children=fA;Qt.Component=jr;Qt.Fragment=jE;Qt.Profiler=$E;Qt.PureComponent=sm;Qt.StrictMode=QE;Qt.Suspense=iA;Qt.ViewTransition=rA;Qt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oe;Qt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Oe.H.useMemoCache(e)}};Qt.addTransitionType=cy;Qt.cache=function(e){return function(){return e.apply(null,arguments)}};Qt.cacheSignal=function(){return null};Qt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=sy({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!oy.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return rm(e.type,s,i)};Qt.createContext=function(e){return e={$$typeof:eA,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:tA,_context:e},e};Qt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)oy.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return rm(e,a,s)};Qt.createRef=function(){return{current:null}};Qt.forwardRef=function(e){return{$$typeof:nA,render:e}};Qt.isValidElement=om;Qt.lazy=function(e){return{$$typeof:ny,_payload:{_status:-1,_result:e},_init:hA}};Qt.memo=function(e,t){return{$$typeof:sA,type:e,compare:t===void 0?null:t}};Qt.startTransition=ly;Qt.unstable_useCacheRefresh=function(){return Oe.H.useCacheRefresh()};Qt.use=function(e){return Oe.H.use(e)};Qt.useActionState=function(e,t,n){return Oe.H.useActionState(e,t,n)};Qt.useCallback=function(e,t){return Oe.H.useCallback(e,t)};Qt.useContext=function(e){return Oe.H.useContext(e)};Qt.useDebugValue=function(){};Qt.useDeferredValue=function(e,t){return Oe.H.useDeferredValue(e,t)};Qt.useEffect=function(e,t){return Oe.H.useEffect(e,t)};Qt.useEffectEvent=function(e){return Oe.H.useEffectEvent(e)};Qt.useId=function(){return Oe.H.useId()};Qt.useImperativeHandle=function(e,t,n){return Oe.H.useImperativeHandle(e,t,n)};Qt.useInsertionEffect=function(e,t){return Oe.H.useInsertionEffect(e,t)};Qt.useLayoutEffect=function(e,t){return Oe.H.useLayoutEffect(e,t)};Qt.useMemo=function(e,t){return Oe.H.useMemo(e,t)};Qt.useOptimistic=function(e,t){return Oe.H.useOptimistic(e,t)};Qt.useReducer=function(e,t,n){return Oe.H.useReducer(e,t,n)};Qt.useRef=function(e){return Oe.H.useRef(e)};Qt.useState=function(e){return Oe.H.useState(e)};Qt.useSyncExternalStore=function(e,t,n){return Oe.H.useSyncExternalStore(e,t,n)};Qt.useTransition=function(){return Oe.H.useTransition()};Qt.version="19.3.1"});var Qu=aa((nO,hy)=>{"use strict";hy.exports=uy()});var Sy=aa(Ve=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function hm(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<$u(s,t))e[i]=t,e[n]=s,n=i;else break t}}function ts(e){return e.length===0?null:e[0]}function eh(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>$u(o,n))l<s&&0>$u(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>$u(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function $u(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ve.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(fy=performance,Ve.unstable_now=function(){return fy.now()}):(lm=Date,dy=lm.now(),Ve.unstable_now=function(){return lm.now()-dy});var fy,lm,dy,Rs=[],ra=[],dA=1,bi=null,Cn=3,fm=!1,Ol=!1,Il=!1,dm=!1,gy=typeof setTimeout=="function"?setTimeout:null,_y=typeof clearTimeout=="function"?clearTimeout:null,py=typeof setImmediate<"u"?setImmediate:null;function th(e){for(var t=ts(ra);t!==null;){if(t.callback===null)eh(ra);else if(t.startTime<=e)eh(ra),t.sortIndex=t.expirationTime,hm(Rs,t);else break;t=ts(ra)}}function pm(e){if(Il=!1,th(e),!Ol)if(ts(Rs)!==null)Ol=!0,$r||($r=!0,Qr());else{var t=ts(ra);t!==null&&mm(pm,t.startTime-e)}}var $r=!1,Pl=-1,vy=5,yy=-1;function xy(){return dm?!0:!(Ve.unstable_now()-yy<vy)}function cm(){if(dm=!1,$r){var e=Ve.unstable_now();yy=e;var t=!0;try{t:{Ol=!1,Il&&(Il=!1,_y(Pl),Pl=-1),fm=!0;var n=Cn;try{e:{for(th(e),bi=ts(Rs);bi!==null&&!(bi.expirationTime>e&&xy());){var i=bi.callback;if(typeof i=="function"){bi.callback=null,Cn=bi.priorityLevel;var s=i(bi.expirationTime<=e);if(e=Ve.unstable_now(),typeof s=="function"){bi.callback=s,th(e),t=!0;break e}bi===ts(Rs)&&eh(Rs),th(e)}else eh(Rs);bi=ts(Rs)}if(bi!==null)t=!0;else{var a=ts(ra);a!==null&&mm(pm,a.startTime-e),t=!1}}break t}finally{bi=null,Cn=n,fm=!1}t=void 0}}finally{t?Qr():$r=!1}}}var Qr;typeof py=="function"?Qr=function(){py(cm)}:typeof MessageChannel<"u"?(um=new MessageChannel,my=um.port2,um.port1.onmessage=cm,Qr=function(){my.postMessage(null)}):Qr=function(){gy(cm,0)};var um,my;function mm(e,t){Pl=gy(function(){e(Ve.unstable_now())},t)}Ve.unstable_IdlePriority=5;Ve.unstable_ImmediatePriority=1;Ve.unstable_LowPriority=4;Ve.unstable_NormalPriority=3;Ve.unstable_Profiling=null;Ve.unstable_UserBlockingPriority=2;Ve.unstable_cancelCallback=function(e){e.callback=null};Ve.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):vy=0<e?Math.floor(1e3/e):5};Ve.unstable_getCurrentPriorityLevel=function(){return Cn};Ve.unstable_next=function(e){switch(Cn){case 1:case 2:case 3:var t=3;break;default:t=Cn}var n=Cn;Cn=t;try{return e()}finally{Cn=n}};Ve.unstable_requestPaint=function(){dm=!0};Ve.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Cn;Cn=e;try{return t()}finally{Cn=n}};Ve.unstable_scheduleCallback=function(e,t,n){var i=Ve.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:dA++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,hm(ra,e),ts(Rs)===null&&e===ts(ra)&&(Il?(_y(Pl),Pl=-1):Il=!0,mm(pm,n-i))):(e.sortIndex=s,hm(Rs,e),Ol||fm||(Ol=!0,$r||($r=!0,Qr()))),e};Ve.unstable_shouldYield=xy;Ve.unstable_wrapCallback=function(e){var t=Cn;return function(){var n=Cn;Cn=t;try{return e.apply(this,arguments)}finally{Cn=n}}}});var by=aa((sO,My)=>{"use strict";My.exports=Sy()});var Ay=aa(Rn=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pA=Qu();function Ey(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function oa(){}var Pn={d:{f:oa,r:function(){throw Error(Ey(522))},D:oa,C:oa,L:oa,m:oa,X:oa,S:oa,M:oa},p:0,findDOMNode:null},mA=Symbol.for("react.portal"),gA=Symbol.for("react.recoverable"),Ty=Symbol.for("react.optimistic_key");function _A(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:mA,key:i==null?null:i===Ty?Ty:""+i,children:e,containerInfo:t,implementation:n}}var Bl=pA.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function nh(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Pn;Rn.browser=function(e){return{$$typeof:gA,_reason:e}};Rn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Ey(299));return _A(e,t,null,n)};Rn.flushSync=function(e){var t=Bl.T,n=Pn.p;try{if(Bl.T=null,Pn.p=2,e)return e()}finally{Bl.T=t,Pn.p=n,Pn.d.f()}};Rn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Pn.d.C(e,t))};Rn.prefetchDNS=function(e){typeof e=="string"&&Pn.d.D(e)};Rn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=nh(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Pn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Pn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Rn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=nh(t.as,t.crossOrigin);Pn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Pn.d.M(e)};Rn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=nh(n,t.crossOrigin);Pn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Rn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=nh(t.as,t.crossOrigin);Pn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Pn.d.m(e)};Rn.requestFormReset=function(e){Pn.d.r(e)};Rn.unstable_batchedUpdates=function(e,t){return e(t)};Rn.useFormState=function(e,t,n){return Bl.H.useFormState(e,t,n)};Rn.useFormStatus=function(){return Bl.H.useHostTransitionStatus()};Rn.version="19.3.1"});var Ry=aa((rO,Cy)=>{"use strict";function wy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(wy)}catch(e){console.error(e)}}wy(),Cy.exports=Ay()});var m1=aa(zf=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cn=by(),pS=Qu(),vA=Ry();function st(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function mS(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Tc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function gS(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function _S(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Dy(e){if(Tc(e)!==e)throw Error(st(188))}function yA(e){var t=e.alternate;if(!t){if(t=Tc(e),t===null)throw Error(st(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Dy(s),e;if(a===i)return Dy(s),t;a=a.sibling}throw Error(st(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(st(189))}}if(n.alternate!==i)throw Error(st(190))}if(n.tag!==3)throw Error(st(188));return n.stateNode.current===n?e:t}function vS(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=vS(e),t!==null)return t;e=e.sibling}return null}function Jn(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Jn(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function Mr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ny(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function yS(e){var t=[null,null],n=Mr(e);return n===null||xS(t,e,n.child,{foundSelf:!1}),t}function xS(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&xS(e,t,n.child,i))return!0;n=n.sibling}return!1}function ln(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(st(559))}}var ro=null,Ym=null;function xA(e,t,n){return e===n?!0:e===t?(ro=e,!0):!1}function SA(e,t,n){return e===n?(Ym=e,!1):e===t?(Ym!==null&&(ro=e),!0):!1}function Ly(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Zm(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ne=Object.assign,MA=Symbol.for("react.element"),ih=Symbol.for("react.transitional.element"),Xl=Symbol.for("react.portal"),oo=Symbol.for("react.fragment"),SS=Symbol.for("react.strict_mode"),Km=Symbol.for("react.profiler"),MS=Symbol.for("react.consumer"),rs=Symbol.for("react.context"),s0=Symbol.for("react.forward_ref"),Jm=Symbol.for("react.suspense"),jm=Symbol.for("react.suspense_list"),a0=Symbol.for("react.memo"),ha=Symbol.for("react.lazy"),Qm=Symbol.for("react.activity"),bA=Symbol.for("react.legacy_hidden"),TA=Symbol.for("react.memo_cache_sentinel"),$m=Symbol.for("react.view_transition"),EA=Symbol.for("react.recoverable"),Uy=Symbol.iterator;function zl(e){return e===null||typeof e!="object"?null:(e=Uy&&e[Uy]||e["@@iterator"],typeof e=="function"?e:null)}var AA=Symbol.for("react.client.reference");function tg(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===AA?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case oo:return"Fragment";case Km:return"Profiler";case SS:return"StrictMode";case Jm:return"Suspense";case jm:return"SuspenseList";case Qm:return"Activity";case $m:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Xl:return"Portal";case rs:return e.displayName||"Context";case MS:return(e._context.displayName||"Context")+".Consumer";case s0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case a0:return t=e.displayName||null,t!==null?t:tg(e.type)||"Memo";case ha:t=e._payload,e=e._init;try{return tg(e(t))}catch{}}return null}var Wl=Array.isArray,Kt=pS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe=vA.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,cr={pending:!1,data:null,method:null,action:null},eg=[],lo=-1;function ds(e){return{current:e}}function Sn(e){0>lo||(e.current=eg[lo],eg[lo]=null,lo--)}function Be(e,t){lo++,eg[lo]=e.current,e.current=t}var us=ds(null),lc=ds(null),xa=ds(null),kh=ds(null);function Xh(e,t){switch(Be(xa,t),Be(lc,e),Be(us,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Yx(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Yx(t),e=Xb(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Sn(us),Be(us,e)}function Ro(){Sn(us),Sn(lc),Sn(xa)}function ng(e){var t=e.memoizedState;t!==null&&(Fo._currentValue=t.memoizedState,Be(kh,e)),t=us.current;var n=Xb(t,e.type);t!==n&&(Be(lc,e),Be(us,n))}function Wh(e){lc.current===e&&(Sn(us),Sn(lc)),kh.current===e&&(Sn(kh),Fo._currentValue=cr)}var gm,Oy;function ca(e){if(gm===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);gm=t&&t[1]||"",Oy=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+gm+e+Oy}var _m=!1;function vm(e,t){if(!e||_m)return"";_m=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(_){var h=_}Reflect.construct(e,[],p)}else{try{p.call()}catch(_){h=_}p=!1;try{var f=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(f!==void 0?Object.defineProperty(e.prototype,"props",f):delete e.prototype.props)}}}else{try{throw Error()}catch(_){h=_}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(_){if(_&&h&&typeof _.stack=="string")return[_.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var u=`
`+l[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=s);break}}}finally{_m=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ca(n):""}function wA(e,t){switch(e.tag){case 26:case 27:case 5:return ca(e.type);case 16:return ca("Lazy");case 13:return e.child!==t&&t!==null?ca("Suspense Fallback"):ca("Suspense");case 19:return ca("SuspenseList");case 0:case 15:return vm(e.type,!1);case 11:return vm(e.type.render,!1);case 1:return vm(e.type,!0);case 31:return ca("Activity");case 30:return ca("ViewTransition");default:return""}}function Iy(e){try{var t="",n=null;do t+=wA(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var ig=Object.prototype.hasOwnProperty,r0=cn.unstable_scheduleCallback,ym=cn.unstable_cancelCallback,CA=cn.unstable_shouldYield,RA=cn.unstable_requestPaint,oi=cn.unstable_now,DA=cn.unstable_getCurrentPriorityLevel,bS=cn.unstable_ImmediatePriority,TS=cn.unstable_UserBlockingPriority,qh=cn.unstable_NormalPriority,NA=cn.unstable_LowPriority,ES=cn.unstable_IdlePriority,LA=cn.log,UA=cn.unstable_setDisableYieldValue,Ec=null,li=null;function pa(e){if(typeof LA=="function"&&UA(e),li&&typeof li.setStrictMode=="function")try{li.setStrictMode(Ec,e)}catch{}}var ci=Math.clz32?Math.clz32:PA,OA=Math.log,IA=Math.LN2;function PA(e){return e>>>=0,e===0?32:31-(OA(e)/IA|0)|0}var sh=256,ah=262144,rh=4194304;function sr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function yf(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=sr(i):(r&=o,r!==0?s=sr(r):n||(n=o&~e,n!==0&&(s=sr(n))))):(o=i&~a,o!==0?s=sr(o):r!==0?s=sr(r):n||(n=i&~e,n!==0&&(s=sr(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function Ac(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function AS(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-ci(n),s=1<<i;t|=e[i],n&=~s}return t}function BA(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wS(){var e=rh;return rh<<=1,(rh&62914560)===0&&(rh=4194304),e}function xm(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function wc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function zA(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var u=31-ci(n),p=1<<u;o[u]=0,l[u]=-1;var h=c[u];if(h!==null)for(c[u]=null,u=0;u<h.length;u++){var f=h[u];f!==null&&(f.lane&=-536870913)}n&=~p}i!==0&&CS(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function CS(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ci(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function RS(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ci(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function DS(e,t){var n=t&-t;return n=(n&42)!==0?1:o0(n),(n&(e.suspendedLanes|t))!==0?0:n}function o0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function l0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function NS(){var e=xe.p;return e!==0?e:(e=window.event,e===void 0?32:f1(e.type))}function Py(e,t){var n=xe.p;try{return xe.p=e,t()}finally{xe.p=n}}var Vs=Math.random().toString(36).slice(2),yn="__reactFiber$"+Vs,jn="__reactProps$"+Vs,Vo="__reactContainer$"+Vs,By="__reactEvents$"+Vs,FA="__reactListeners$"+Vs,HA="__reactHandles$"+Vs,zy="__reactResources$"+Vs,Cc="__reactMarker$"+Vs,Yh="__reactLoad$"+Vs;function xf(e){delete e[yn],delete e[jn],delete e[FA],delete e[HA]}function or(e){var t;if(t=e[yn])return t;for(var n=e.parentNode;n;){if(t=n[Vo]||n[yn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=eS(e);e!==null;){if(n=e[yn])return n;e=eS(e)}return t}e=n,n=e.parentNode}return null}function ko(e){if(e=e[yn]||e[Vo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function ql(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(st(33))}function yo(e){var t=e[zy];return t||(t=e[zy]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function gn(e){e[Cc]=!0}function LS(e){e[Yh]=void 0}var US=new Set,OS={};function br(e,t){Do(e,t),Do(e+"Capture",t)}function Do(e,t){for(OS[e]=t,e=0;e<t.length;e++)US.add(t[e])}var GA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Fy={},Hy={};function VA(e){return ig.call(Hy,e)?!0:ig.call(Fy,e)?!1:GA.test(e)?Hy[e]=!0:(Fy[e]=!0,!1)}var _e=!1;function Gy(){var e=_e;return _e=!1,e}function Th(e,t,n){if(VA(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function oh(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Ds(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ii(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function IS(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function kA(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function sg(e){if(!e._valueTracker){var t=IS(e)?"checked":"value";e._valueTracker=kA(e,t,""+e[t])}}function PS(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=IS(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var XA=/[\n"\\]/g;function Ci(e){return e.replace(XA,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function ag(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ii(t)):e.value!==""+ii(t)&&(e.value=""+ii(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Sm(e,ii(e.value)):Sm(e,ii(t)):n!=null?Sm(e,ii(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ii(o):e.removeAttribute("name")}function BS(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){sg(e);return}n=n!=null?""+ii(n):"",t=t!=null?""+ii(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),sg(e)}function Sm(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function xo(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ii(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function zS(e,t,n){if(t!=null&&(t=""+ii(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ii(n):""}function FS(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(st(92));if(Wl(i)){if(1<i.length)throw Error(st(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ii(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),sg(e)}function No(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var WA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Vy(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||WA.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function HS(e,t,n){if(t!=null&&typeof t!="object")throw Error(st(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",_e=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(Vy(e,s,i),_e=!0)}else for(var a in t)t.hasOwnProperty(a)&&Vy(e,a,t[a])}function c0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),YA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Eh(e){return YA.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function os(){}var rg=null;function u0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var co=null,So=null;function ky(e){var t=ko(e);if(t&&(e=t.stateNode)){var n=e[jn]||null;t:switch(e=t.stateNode,t.type){case"input":if(ag(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ci(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[jn]||null;if(!s)throw Error(st(90));ag(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&PS(i)}break t;case"textarea":zS(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&xo(e,!!n.multiple,t,!1)}}}var Mm=!1;function GS(e,t,n){if(Mm)return e(t,n);Mm=!0;try{var i=e(t);return i}finally{if(Mm=!1,(co!==null||So!==null)&&(Of(),co&&(t=co,e=So,So=co=null,ky(t),e)))for(t=0;t<e.length;t++)ky(e[t])}}function cc(e,t){var n=e.stateNode;if(n===null)return null;var i=n[jn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(st(231,t,typeof n));return n}var Ps=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),og=!1;if(Ps)try{to={},Object.defineProperty(to,"passive",{get:function(){og=!0}}),window.addEventListener("test",to,to),window.removeEventListener("test",to,to)}catch{og=!1}var to,ma=null,h0=null,Ah=null;function VS(){if(Ah)return Ah;var e,t=h0,n=t.length,i,s="value"in ma?ma.value:ma.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Ah=s.slice(e,1<i?1-i:void 0)}function wh(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function lh(){return!0}function Xy(){return!1}function Hn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?lh:Xy,this.isPropagationStopped=Xy,this}return Ne(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=lh)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=lh)},persist:function(){},isPersistent:lh}),t}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sf=Hn(Ia),Rc=Ne({},Ia,{view:0,detail:0}),ZA=Hn(Rc),bm,Tm,Fl,Mf=Ne({},Rc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:f0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Fl&&(Fl&&e.type==="mousemove"?(bm=e.screenX-Fl.screenX,Tm=e.screenY-Fl.screenY):Tm=bm=0,Fl=e),bm)},movementY:function(e){return"movementY"in e?e.movementY:Tm}}),Wy=Hn(Mf),KA=Ne({},Mf,{dataTransfer:0}),JA=Hn(KA),jA=Ne({},Rc,{relatedTarget:0}),Em=Hn(jA),QA=Ne({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),$A=Hn(QA),tw=Ne({},Ia,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ew=Hn(tw),nw=Ne({},Ia,{data:0}),qy=Hn(nw),iw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},aw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rw(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=aw[e])?!!t[e]:!1}function f0(){return rw}var ow=Ne({},Rc,{key:function(e){if(e.key){var t=iw[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=wh(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?sw[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:f0,charCode:function(e){return e.type==="keypress"?wh(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?wh(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),lw=Hn(ow),cw=Ne({},Mf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yy=Hn(cw),uw=Ne({},Ia,{submitter:0}),hw=Hn(uw),fw=Ne({},Rc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:f0}),dw=Hn(fw),pw=Ne({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),mw=Hn(pw),gw=Ne({},Mf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_w=Hn(gw),vw=Ne({},Ia,{newState:0,oldState:0,source:0}),yw=Hn(vw),xw=[9,13,27,32],d0=Ps&&"CompositionEvent"in window,Kl=null;Ps&&"documentMode"in document&&(Kl=document.documentMode);var Sw=Ps&&"TextEvent"in window&&!Kl,kS=Ps&&(!d0||Kl&&8<Kl&&11>=Kl),Zy=" ",Ky=!1;function XS(e,t){switch(e){case"keyup":return xw.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function WS(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var uo=!1;function Mw(e,t){switch(e){case"compositionend":return WS(t);case"keypress":return t.which!==32?null:(Ky=!0,Zy);case"textInput":return e=t.data,e===Zy&&Ky?null:e;default:return null}}function bw(e,t){if(uo)return e==="compositionend"||!d0&&XS(e,t)?(e=VS(),Ah=h0=ma=null,uo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return kS&&t.locale!=="ko"?null:t.data;default:return null}}var Tw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jy(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Tw[e.type]:t==="textarea"}function qS(e,t,n,i){co?So?So.push(i):So=[i]:co=i,t=gf(t,"onChange"),0<t.length&&(n=new Sf("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Jl=null,uc=null;function Ew(e){Gb(e,0)}function bf(e){var t=ql(e);if(PS(t))return e}function jy(e,t){if(e==="change")return t}var YS=!1;Ps&&(Ps?(uh="oninput"in document,uh||(Am=document.createElement("div"),Am.setAttribute("oninput","return;"),uh=typeof Am.oninput=="function"),ch=uh):ch=!1,YS=ch&&(!document.documentMode||9<document.documentMode));var ch,uh,Am;function Qy(){Jl&&(Jl.detachEvent("onpropertychange",ZS),uc=Jl=null)}function ZS(e){if(e.propertyName==="value"&&bf(uc)){var t=[];qS(t,uc,e,u0(e)),GS(Ew,t)}}function Aw(e,t,n){e==="focusin"?(Qy(),Jl=t,uc=n,Jl.attachEvent("onpropertychange",ZS)):e==="focusout"&&Qy()}function ww(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return bf(uc)}function Cw(e,t){if(e==="click")return bf(t)}function Rw(e,t){if(e==="input"||e==="change")return bf(t)}function Dw(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var hi=typeof Object.is=="function"?Object.is:Dw;function hc(e,t){if(hi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!ig.call(t,s)||!hi(e[s],t[s]))return!1}return!0}function lg(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $y(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function tx(e,t){var n=$y(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=$y(n)}}function KS(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?KS(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function JS(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=lg(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=lg(e.document)}return t}function p0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Nw=Ps&&"documentMode"in document&&11>=document.documentMode,ho=null,cg=null,jl=null,ug=!1;function ex(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ug||ho==null||ho!==lg(i)||(i=ho,"selectionStart"in i&&p0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),jl&&hc(jl,i)||(jl=i,i=gf(cg,"onSelect"),0<i.length&&(t=new Sf("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=ho)))}function nr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var fo={animationend:nr("Animation","AnimationEnd"),animationiteration:nr("Animation","AnimationIteration"),animationstart:nr("Animation","AnimationStart"),transitionrun:nr("Transition","TransitionRun"),transitionstart:nr("Transition","TransitionStart"),transitioncancel:nr("Transition","TransitionCancel"),transitionend:nr("Transition","TransitionEnd")},wm={},jS={};Ps&&(jS=document.createElement("div").style,"AnimationEvent"in window||(delete fo.animationend.animation,delete fo.animationiteration.animation,delete fo.animationstart.animation),"TransitionEvent"in window||delete fo.transitionend.transition);function Tr(e){if(wm[e])return wm[e];if(!fo[e])return e;var t=fo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in jS)return wm[e]=t[n];return e}var QS=Tr("animationend"),$S=Tr("animationiteration"),tM=Tr("animationstart"),Lw=Tr("transitionrun"),Uw=Tr("transitionstart"),Ow=Tr("transitioncancel"),eM=Tr("transitionend"),nM=new Map,hg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hg.push("scrollEnd");function Xi(e,t){nM.set(e,t),br(t,[e])}var Iw=0;function Bs(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ki.identifierPrefix;var n=Iw++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function nx(e){if(e==null||typeof e=="string")return e;var t=null,n=Co;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function ks(e,t){return e=nx(e),t=nx(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Zh=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ei=[],po=0,m0=0;function Tf(){for(var e=po,t=m0=po=0;t<e;){var n=Ei[t];Ei[t++]=null;var i=Ei[t];Ei[t++]=null;var s=Ei[t];Ei[t++]=null;var a=Ei[t];if(Ei[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&iM(n,s,a)}}function Ef(e,t,n,i){Ei[po++]=e,Ei[po++]=t,Ei[po++]=n,Ei[po++]=i,m0|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function g0(e,t,n,i){return Ef(e,t,n,i),Kh(e)}function Er(e,t){return Ef(e,null,null,t),Kh(e)}function iM(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-ci(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function Kh(e){if(50<oc)throw oc=0,Bh=null,Error(st(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var mo={};function Pw(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(e,t,n,i){return new Pw(e,t,n,i)}function _0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Os(e,t){var n=e.alternate;return n===null?(n=Zn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function sM(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ch(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")_0(i)&&(r=1);else if(typeof i=="string")r=lR(e,n,us.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Qm:return e=Zn(31,n,t,s),e.elementType=Qm,e.lanes=a,e;case oo:return ur(n.children,s,a,t);case SS:r=8,s|=24;break;case Km:return e=Zn(12,n,t,s|2),e.elementType=Km,e.lanes=a,e;case Jm:return e=Zn(13,n,t,s),e.elementType=Jm,e.lanes=a,e;case jm:return e=Zn(19,n,t,s),e.elementType=jm,e.lanes=a,e;case bA:case $m:return e=s|32,e=Zn(30,n,t,e),e.elementType=$m,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case rs:r=10;break t;case MS:r=9;break t;case s0:r=11;break t;case a0:r=14;break t;case ha:r=16,i=null;break t}r=29,n=Error(st(130,e===null?"null":typeof e,"")),i=null}return t=Zn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function ur(e,t,n,i){return e=Zn(7,e,i,t),e.lanes=n,e}function Cm(e,t,n){return e=Zn(6,e,null,t),e.lanes=n,e}function aM(e){var t=Zn(18,null,null,0);return t.stateNode=e,t}function Rm(e,t,n){return t=Zn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ix=new WeakMap;function Ri(e,t){if(typeof e=="object"&&e!==null){var n=ix.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Iy(t)},ix.set(e,t),t)}return{value:e,source:t,stack:Iy(t)}}var go=[],_o=0,Jh=null,fc=0,Ai=[],wi=0,Da=null,ls=1,cs="";function Ls(e,t){go[_o++]=fc,go[_o++]=Jh,Jh=e,fc=t}function rM(e,t,n){Ai[wi++]=ls,Ai[wi++]=cs,Ai[wi++]=Da,Da=e;var i=ls;e=cs;var s=32-ci(i)-1;i&=~(1<<s),n+=1;var a=32-ci(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,ls=1<<32-ci(t)+s|n<<s|i,cs=a+e}else ls=1<<a|n<<s|i,cs=e}function Af(e){e.return!==null&&(Ls(e,1),rM(e,1,0))}function v0(e){for(;e===Jh;)Jh=go[--_o],go[_o]=null,fc=go[--_o],go[_o]=null;for(;e===Da;)Da=Ai[--wi],Ai[wi]=null,cs=Ai[--wi],Ai[wi]=null,ls=Ai[--wi],Ai[wi]=null}function oM(e,t){Ai[wi++]=ls,Ai[wi++]=cs,Ai[wi++]=Da,ls=t.id,cs=t.overflow,Da=e}var _n=null,Pe=null,oe=!1,Sa=null,Di=!1,fg=Error(st(519));function Na(e){var t=Error(st(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw dc(Ri(t,e)),fg}function sx(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[yn]=e,t[jn]=i,n){case"dialog":ue("cancel",t),ue("close",t);break;case"iframe":case"object":case"embed":ue("load",t);break;case"video":case"audio":for(n=0;n<_c.length;n++)ue(_c[n],t);break;case"source":ue("error",t);break;case"img":case"image":case"link":ue("error",t),ue("load",t);break;case"details":ue("toggle",t);break;case"input":ue("invalid",t),BS(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ue("invalid",t);break;case"textarea":ue("invalid",t),FS(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||kb(t.textContent,n)?(i.popover!=null&&(ue("beforetoggle",t),ue("toggle",t)),i.onScroll!=null&&ue("scroll",t),i.onScrollEnd!=null&&ue("scrollend",t),i.onClick!=null&&(t.onclick=os),t=!0):t=!1,t||Na(e,!0)}function jh(e){for(_n=e.return;_n;)switch(_n.tag){case 5:case 31:case 13:Di=!1;return;case 27:case 3:Di=!0;return;default:_n=_n.return}}function eo(e){if(e!==_n)return!1;if(!oe)return jh(e),oe=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Jg(e.type,e.memoizedProps)),n=!n),n&&Pe&&Na(e),jh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(st(317));Pe=tS(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(st(317));Pe=tS(e)}else t===27?(t=Pe,Pa(e.type)?(e=t0,t0=null,Pe=e):Pe=t):Pe=_n?Ni(e.stateNode.nextSibling):null;return!0}function pr(){Pe=_n=null,oe=!1}function Dm(){var e=Sa;return e!==null&&(qn===null?qn=e:qn.push.apply(qn,e),Sa=null),e}function dc(e){Sa===null?Sa=[e]:Sa.push(e)}var dg=ds(null),Ar=null,Us=null;function ga(e,t,n){Be(dg,t._currentValue),t._currentValue=n}function Is(e){e._currentValue=dg.current,Sn(dg)}function Rh(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function pg(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Rh(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(st(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Rh(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),Rh(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function mr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(st(387));if(r=r.memoizedProps,r!==null){var o=s.type;hi(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===kh.current){if(r=s.alternate,r===null)throw Error(st(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Fo):e=[Fo])}s=s.return}return e!==null&&pg(t,e,n,i),t.flags|=262144,e!==null}function Qh(e){for(e=e.firstContext;e!==null;){if(!hi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function gr(e){Ar=e,Us=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xn(e){return lM(Ar,e)}function hh(e,t){return Ar===null&&gr(e),lM(e,t)}function lM(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Us===null){if(e===null)throw Error(st(308));Us=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Us=Us.next=t;return n}var Bw=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},zw=cn.unstable_scheduleCallback,Fw=cn.unstable_NormalPriority,nn={$$typeof:rs,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function y0(){return{controller:new Bw,data:new Map,refCount:0}}function Dc(e){e.refCount--,e.refCount===0&&zw(Fw,function(){e.controller.abort()})}function ax(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Yl=null;function Hw(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ql=null,mg=0,_r=0,Mo=null;function Gw(e,t){if(Ql===null){var n=Ql=[];mg=0,_r=Y0(),Mo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return mg++,t.then(rx,rx),t}function rx(){if(--mg===0&&(Yl=null,Ql!==null)){Mo!==null&&(Mo.status="fulfilled");var e=Ql;Ql=null,_r=0,Mo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Vw(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var ox=Kt.S;Kt.S=function(e,t){if(Ab=oi(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Gw(e,t),Yl!==null)for(var n=Po;n!==null;)ax(n,Yl),n=n.next;if(n=e.types,n!==null){for(var i=Po;i!==null;)ax(i,n),i=i.next;if(_r!==0){i=Yl,i===null&&(i=Yl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}ox!==null&&ox(e,t)};var hr=ds(null);function x0(){var e=hr.current;return e!==null?e:De.pooledCache}function Dh(e,t){t===null?Be(hr,hr.current):Be(hr,t.pool)}function cM(){var e=x0();return e===null?null:{parent:nn._currentValue,pool:e}}var Xo=Error(st(460)),S0=Error(st(474)),wf=Error(st(542)),$h={then:function(){}};function lx(e){return e=e.status,e==="fulfilled"||e==="rejected"}function uM(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(os,os),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ux(e),e===void 0&&!("reason"in t)?Error(st(600)):e;default:if(typeof t.status=="string")t.then(os,os);else{if(e=De,e!==null&&100<e.shellSuspendCounter)throw Error(st(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ux(e),e}throw fr=t,Xo}}function ar(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(fr=n,Xo):n}}var fr=null;function cx(){if(fr===null)throw Error(st(459));var e=fr;return fr=null,e}function ux(e){if(e===Xo||e===wf)throw Error(st(483))}var bo=null,pc=0;function fh(e){var t=pc;return pc+=1,bo===null&&(bo=[]),uM(bo,e,t)}function la(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function dh(e,t){throw t.$$typeof===MA?Error(st(525)):(e=Object.prototype.toString.call(t),Error(st(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function hM(e){function t(d,m){if(e){var y=d.deletions;y===null?(d.deletions=[m],d.flags|=16):y.push(m)}}function n(d,m){if(!e)return null;for(;m!==null;)t(d,m),m=m.sibling;return null}function i(d){for(var m=new Map;d!==null;)d.key===null?m.set(d.index,d):m.set(d.key,d),d=d.sibling;return m}function s(d,m){return d=Os(d,m),d.index=0,d.sibling=null,d}function a(d,m,y){return d.index=y,e?(y=d.alternate,y!==null?(y=y.index,y<m?(d.flags|=2,m):y):(d.flags|=134217730,m)):(d.flags|=1048576,m)}function r(d){return e&&d.alternate===null&&(d.flags|=134217730),d}function o(d,m,y,x){return m===null||m.tag!==6?(m=Cm(y,d.mode,x),m.return=d,m):(m=s(m,y),m.return=d,m)}function l(d,m,y,x){var A=y.type;return A===oo?(d=u(d,m,y.props.children,x,y.key),la(d,y),d):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===ha&&ar(A)===m.type)?(m=s(m,y.props),la(m,y),m.return=d,m):(m=Ch(y.type,y.key,y.props,null,d.mode,x),la(m,y),m.return=d,m)}function c(d,m,y,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Rm(y,d.mode,x),m.return=d,m):(m=s(m,y.children||[]),m.return=d,m)}function u(d,m,y,x,A){return m===null||m.tag!==7?(m=ur(y,d.mode,x,A),m.return=d,m):(m=s(m,y),m.return=d,m)}function p(d,m,y){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Cm(""+m,d.mode,y),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ih:return y=Ch(m.type,m.key,m.props,null,d.mode,y),la(y,m),y.return=d,y;case Xl:return m=Rm(m,d.mode,y),m.return=d,m;case ha:return m=ar(m),p(d,m,y)}if(Wl(m)||zl(m))return m=ur(m,d.mode,y,null),m.return=d,m;if(typeof m.then=="function")return p(d,fh(m),y);if(m.$$typeof===rs)return p(d,hh(d,m),y);dh(d,m)}return null}function h(d,m,y,x){var A=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return A!==null?null:o(d,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ih:return y.key===A?l(d,m,y,x):null;case Xl:return y.key===A?c(d,m,y,x):null;case ha:return y=ar(y),h(d,m,y,x)}if(Wl(y)||zl(y))return A!==null?null:u(d,m,y,x,null);if(typeof y.then=="function")return h(d,m,fh(y),x);if(y.$$typeof===rs)return h(d,m,hh(d,y),x);dh(d,y)}return null}function f(d,m,y,x,A){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return d=d.get(y)||null,o(m,d,""+x,A);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ih:return d=d.get(x.key===null?y:x.key)||null,l(m,d,x,A);case Xl:return d=d.get(x.key===null?y:x.key)||null,c(m,d,x,A);case ha:return x=ar(x),f(d,m,y,x,A)}if(Wl(x)||zl(x))return d=d.get(y)||null,u(m,d,x,A,null);if(typeof x.then=="function")return f(d,m,y,fh(x),A);if(x.$$typeof===rs)return f(d,m,y,hh(m,x),A);dh(m,x)}return null}function _(d,m,y,x){for(var A=null,E=null,g=m,b=m=0,D=null;g!==null&&b<y.length;b++){g.index>b?(D=g,g=null):D=g.sibling;var C=h(d,g,y[b],x);if(C===null){g===null&&(g=D);break}e&&g&&C.alternate===null&&t(d,g),m=a(C,m,b),E===null?A=C:E.sibling=C,E=C,g=D}if(b===y.length)return n(d,g),oe&&Ls(d,b),A;if(g===null){for(;b<y.length;b++)g=p(d,y[b],x),g!==null&&(m=a(g,m,b),E===null?A=g:E.sibling=g,E=g);return oe&&Ls(d,b),A}for(g=i(g);b<y.length;b++)D=f(g,d,b,y[b],x),D!==null&&(e&&(C=D.alternate,C!==null&&g.delete(C.key===null?b:C.key)),m=a(D,m,b),E===null?A=D:E.sibling=D,E=D);return e&&g.forEach(function(O){return t(d,O)}),oe&&Ls(d,b),A}function S(d,m,y,x){if(y==null)throw Error(st(151));for(var A=null,E=null,g=m,b=m=0,D=null,C=y.next();g!==null&&!C.done;b++,C=y.next()){g.index>b?(D=g,g=null):D=g.sibling;var O=h(d,g,C.value,x);if(O===null){g===null&&(g=D);break}e&&g&&O.alternate===null&&t(d,g),m=a(O,m,b),E===null?A=O:E.sibling=O,E=O,g=D}if(C.done)return n(d,g),oe&&Ls(d,b),A;if(g===null){for(;!C.done;b++,C=y.next())C=p(d,C.value,x),C!==null&&(m=a(C,m,b),E===null?A=C:E.sibling=C,E=C);return oe&&Ls(d,b),A}for(g=i(g);!C.done;b++,C=y.next())C=f(g,d,b,C.value,x),C!==null&&(e&&(D=C.alternate,D!==null&&g.delete(D.key===null?b:D.key)),m=a(C,m,b),E===null?A=C:E.sibling=C,E=C);return e&&g.forEach(function(B){return t(d,B)}),oe&&Ls(d,b),A}function v(d,m,y,x){if(typeof y=="object"&&y!==null&&y.type===oo&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case ih:t:{for(var A=y.key;m!==null;){if(m.key===A){if(A=y.type,A===oo){if(m.tag===7){n(d,m.sibling),x=s(m,y.props.children),la(x,y),x.return=d,d=x;break t}}else if(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===ha&&ar(A)===m.type){n(d,m.sibling),x=s(m,y.props),la(x,y),x.return=d,d=x;break t}n(d,m);break}else t(d,m);m=m.sibling}y.type===oo?(x=ur(y.props.children,d.mode,x,y.key),la(x,y),x.return=d,d=x):(x=Ch(y.type,y.key,y.props,null,d.mode,x),la(x,y),x.return=d,d=x)}return r(d);case Xl:t:{for(A=y.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(d,m.sibling),x=s(m,y.children||[]),x.return=d,d=x;break t}else{n(d,m);break}else t(d,m);m=m.sibling}x=Rm(y,d.mode,x),x.return=d,d=x}return r(d);case ha:return y=ar(y),v(d,m,y,x)}if(Wl(y))return _(d,m,y,x);if(zl(y)){if(A=zl(y),typeof A!="function")throw Error(st(150));return y=A.call(y),S(d,m,y,x)}if(typeof y.then=="function")return v(d,m,fh(y),x);if(y.$$typeof===rs)return v(d,m,hh(d,y),x);dh(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,m!==null&&m.tag===6?(n(d,m.sibling),x=s(m,y),x.return=d,d=x):(n(d,m),x=Cm(y,d.mode,x),x.return=d,d=x),r(d)):n(d,m)}return function(d,m,y,x){try{pc=0;var A=v(d,m,y,x);return bo=null,A}catch(g){if(g===Xo||g===wf)throw g;var E=Zn(29,g,null,d.mode);return E.lanes=x,E.return=d,E}}}var vr=hM(!0),fM=hM(!1),fa=!1;function M0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gg(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ma(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ba(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ye&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Kh(e),iM(e,null,n),t}return Ef(e,i,t,n),Kh(e)}function $l(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,RS(e,n)}}function Nm(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var _g=!1;function tc(){if(_g){var e=Mo;if(e!==null)throw e}}function ec(e,t,n,i){_g=!1;var s=e.updateQueue;fa=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var u=e.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==r&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,u=c=l=null,o=a;do{var h=o.lane&-536870913,f=h!==o.lane;if(f?(pe&h)===h:(i&h)===h){h!==0&&h===_r&&(_g=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=e,S=o;h=t;var v=n;switch(S.tag){case 1:if(_=S.payload,typeof _=="function"){p=_.call(v,p,h);break t}p=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=S.payload,h=typeof _=="function"?_.call(v,p,h):_,h==null)break t;p=Ne({},p,h);break t;case 2:fa=!0}}h=o.callback,h!==null&&(e.flags|=64,f&&(e.flags|=8192),f=s.callbacks,f===null?s.callbacks=[h]:f.push(h))}else f={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=p):u=u.next=f,r|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;f=o,o=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);u===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=u,a===null&&(s.shared.lanes=0),Oa|=r,e.lanes=r,e.memoizedState=p}}function dM(e,t){if(typeof e!="function")throw Error(st(191,e));e.call(t)}function pM(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)dM(n[e],t)}var La=ds(null),tf=ds(0);function hx(e,t){e=Gs,Be(tf,e),Be(La,t),Gs=e|t.baseLanes}function vg(){Be(tf,Gs),Be(La,La.current)}function b0(){Gs=tf.current,Sn(La),Sn(tf)}var Tn=ds(null),Dn=null;function Ta(e){var t=e.alternate;Be(Mn,Mn.current&1),Be(Tn,e),Dn===null&&(t===null||La.current!==null||t.memoizedState!==null)&&(Dn=e)}function yg(e){Be(Mn,Mn.current),Be(Tn,e),Dn===null&&(Dn=e)}function mM(e){e.tag===22?(Be(Mn,Mn.current),Be(Tn,e),Dn===null&&(Dn=e)):Ea()}function Ea(){Be(Mn,Mn.current),Be(Tn,Tn.current)}function si(e){Sn(Tn),Dn===e&&(Dn=null),Sn(Mn)}var Mn=ds(0);function mc(e,t){Be(Tn,Tn.current),Be(Mn,t)}function T0(e){Sn(Mn),Sn(Tn),Dn===e&&(Dn=null)}function ef(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||$g(n)||j0(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var zs=0,ne=null,Ce=null,en=null,nf=!1,To=!1,yr=!1,sf=0,gc=0,Eo=null,kw=0;function Je(){throw Error(st(321))}function E0(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!hi(e[n],t[n]))return!1;return!0}function A0(e,t,n,i,s,a){return zs=a,ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Kt.H=e===null||e.memoizedState===null?qM:YM,yr=!1,a=n(i,s),yr=!1,To&&(a=_M(t,n,i,s)),gM(e),a}function gM(e){Kt.H=af;var t=Ce!==null&&Ce.next!==null;if(zs=0,en=Ce=ne=null,nf=!1,gc=0,Eo=null,t)throw Error(st(300));e===null||sn||(e=e.dependencies,e!==null&&Qh(e)&&(sn=!0))}function _M(e,t,n,i){ne=e;var s=0;do{if(To&&(Eo=null),gc=0,To=!1,25<=s)throw Error(st(301));if(s+=1,en=Ce=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Kt.H=jw,a=t(n,i)}while(To);return a}function Xw(){var e=Kt.H,t=e.useState()[0];return t=typeof t.then=="function"?Nc(t):t,e=e.useState()[0],(Ce!==null?Ce.memoizedState:null)!==e&&(ne.flags|=1024),t}function w0(){var e=sf!==0;return sf=0,e}function C0(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function R0(e){if(nf){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}nf=!1}zs=0,en=Ce=ne=null,To=!1,gc=sf=0,Eo=null}function Fn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?ne.memoizedState=en=e:en=en.next=e,en}function Qe(){if(Ce===null){var e=ne.alternate;e=e!==null?e.memoizedState:null}else e=Ce.next;var t=en===null?ne.memoizedState:en.next;if(t!==null)en=t,Ce=e;else{if(e===null)throw ne.alternate===null?Error(st(467)):Error(st(310));Ce=e,e={memoizedState:Ce.memoizedState,baseState:Ce.baseState,baseQueue:Ce.baseQueue,queue:Ce.queue,next:null},en===null?ne.memoizedState=en=e:en=en.next=e}return en}function Cf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Nc(e){var t=gc;return gc+=1,Eo===null&&(Eo=[]),e=uM(Eo,e,t),t=ne,(en===null?t.memoizedState:en.next)===null&&(t=t.alternate,Kt.H=t===null||t.memoizedState===null?qM:YM),e}function Rf(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Nc(e);if(e.$$typeof===EA)return;if(e.$$typeof===rs)return xn(e)}throw Error(st(438,String(e)))}function D0(e){var t=null,n=ne.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=ne.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Cf(),ne.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=TA;return t.index++,n}function Fs(e,t){return typeof t=="function"?t(e):t}function Nh(e){var t=Qe();return N0(t,Ce,e)}function N0(e,t,n){var i=e.queue;if(i===null)throw Error(st(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,u=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(pe&p)===p:(zs&p)===p){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===_r&&(u=!0);else if((zs&h)===h){c=c.next,h===_r&&(u=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,ne.lanes|=h,Oa|=h;p=c.action,yr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else h={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,r=a):l=l.next=h,ne.lanes|=p,Oa|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!hi(a,e.memoizedState)&&(sn=!0,u&&(n=Mo,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Lm(e){var t=Qe(),n=t.queue;if(n===null)throw Error(st(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);hi(a,t.memoizedState)||(sn=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function vM(e,t,n){var i=ne,s=Qe(),a=oe;if(a){if(n===void 0)throw Error(st(407));n=n()}else n=t();var r=!hi((Ce||s).memoizedState,n);if(r&&(s.memoizedState=n,sn=!0),s=s.queue,L0(SM.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||en!==null&&(en.memoizedState.tag&1)!==0,Lo(e?9:8,{destroy:void 0},xM.bind(null,i,s,n,t),null),e){if(i.flags|=2048,De===null)throw Error(st(349));a||(zs&127)!==0||yM(i,t,n)}return n}function yM(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ne.updateQueue,t===null?(t=Cf(),ne.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xM(e,t,n,i){t.value=n,t.getSnapshot=i,MM(t)&&bM(e)}function SM(e,t,n){return n(function(){MM(t)&&bM(e)})}function MM(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!hi(e,n)}catch{return!0}}function bM(e){var t=Er(e,2);t!==null&&Kn(t,e,2)}function xg(e){var t=Fn();if(typeof e=="function"){var n=e;if(e=n(),yr){pa(!0);try{n()}finally{pa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:e},t}function TM(e,t,n,i){return e.baseState=n,N0(e,Ce,typeof i=="function"?i:Fs)}function Ww(e,t,n,i,s){if(Nf(e))throw Error(st(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Kt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,EM(t,a)):(a.next=n.next,t.pending=n.next=a)}}function EM(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Kt.T,r={};r.types=a!==null?a.types:null,Kt.T=r;try{var o=n(s,i),l=Kt.S;l!==null&&l(r,o),fx(e,t,o)}catch(c){Sg(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Kt.T=a}}else try{a=n(s,i),fx(e,t,a)}catch(c){Sg(e,t,c)}}function fx(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){dx(e,t,i)},function(i){return Sg(e,t,i)}):dx(e,t,n)}function dx(e,t,n){t.status="fulfilled",t.value=n,AM(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,EM(e,n)))}function Sg(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,AM(t),t=t.next;while(t!==i)}e.action=null}function AM(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function wM(e,t){return t}function px(e,t){if(oe){var n=De.formState;if(n!==null){t:{var i=ne;if(oe){if(Pe){e:{for(var s=Pe,a=Di;s.nodeType!==8;){if(!a){s=null;break e}if(s=Ni(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Pe=Ni(s.nextSibling),i=s.data==="F!";break t}}Na(i)}i=!1}i&&(t=n[0])}}return n=Fn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wM,lastRenderedState:t},n.queue=i,n=kM.bind(null,ne,i),i.dispatch=n,i=xg(!1),a=P0.bind(null,ne,!1,i.queue),i=Fn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=Ww.bind(null,ne,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function mx(e){var t=Qe();return CM(t,Ce,e)}function CM(e,t,n){if(t=N0(e,t,wM)[0],e=Nh(Fs)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Nc(t)}catch(r){throw r===Xo?wf:r}else i=t;t=Qe();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(ne.flags|=2048,Lo(9,{destroy:void 0},qw.bind(null,s,n),null)),[i,a,e]}function qw(e,t){e.action=t}function gx(e){var t=Qe(),n=Ce;if(n!==null)return CM(t,n,e);Qe(),t=t.memoizedState,n=Qe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Lo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=ne.updateQueue,t===null&&(t=Cf(),ne.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function RM(){return Qe().memoizedState}function Lh(e,t,n,i){var s=Fn();ne.flags|=e,s.memoizedState=Lo(1|t,{destroy:void 0},n,i===void 0?null:i)}function Df(e,t,n,i){var s=Qe();i=i===void 0?null:i;var a=s.memoizedState.inst;Ce!==null&&i!==null&&E0(i,Ce.memoizedState.deps)?s.memoizedState=Lo(t,a,n,i):(ne.flags|=e,s.memoizedState=Lo(1|t,a,n,i))}function _x(e,t){Lh(8390656,8,e,t)}function L0(e,t){Df(2048,8,e,t)}function Yw(e){ne.flags|=4;var t=ne.updateQueue;if(t===null)t=Cf(),ne.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function DM(e){var t=Qe().memoizedState;return Yw({ref:t,nextImpl:e}),function(){if((ye&2)!==0)throw Error(st(440));return t.impl.apply(void 0,arguments)}}function NM(e,t){return Df(4,2,e,t)}function LM(e,t){return Df(4,4,e,t)}function UM(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function OM(e,t,n){n=n!=null?n.concat([e]):null,Df(4,4,UM.bind(null,t,e),n)}function U0(){}function IM(e,t){var n=Qe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&E0(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function PM(e,t){var n=Qe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&E0(t,i[1]))return i[0];if(i=e(),yr){pa(!0);try{e()}finally{pa(!1)}}return n.memoizedState=[i,t],i}function O0(e,t,n){return n===void 0||(zs&1073741824)!==0&&(pe&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Cb(),ne.lanes|=e,Oa|=e,n)}function BM(e,t,n,i){return hi(n,t)?n:La.current!==null?(e=O0(e,n,i),hi(e,t)||(sn=!0),e):(zs&106)===0||(zs&1073741824)!==0&&(pe&261930)===0?(sn=!0,e.memoizedState=n):(e=Cb(),ne.lanes|=e,Oa|=e,t)}function zM(e,t,n,i,s){var a=xe.p;xe.p=a!==0&&8>a?a:8;var r=Kt.T,o={};o.types=r!==null?r.types:null,Kt.T=o,P0(e,!1,t,n);try{var l=s(),c=Kt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=Vw(l,i);nc(e,t,u,ui(e))}else nc(e,t,i,ui(e))}catch(p){nc(e,t,{then:function(){},status:"rejected",reason:p},ui())}finally{xe.p=a,r!==null&&o.types!==null&&(r.types=o.types),Kt.T=r}}function Zw(){}function Mg(e,t,n,i){if(e.tag!==5)throw Error(st(476));var s=FM(e).queue;zM(e,s,t,cr,n===null?Zw:function(){return HM(e),n(i)})}function FM(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:cr,baseState:cr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:cr},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function HM(e){var t=FM(e);t.next===null&&(t=e.alternate.memoizedState),nc(e,t.next.queue,{},ui())}function I0(){return xn(Fo)}function GM(){return Qe().memoizedState}function VM(){return Qe().memoizedState}function Kw(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ui();e=Ma(n);var i=ba(t,e,n);i!==null&&(Kn(i,t,n),$l(i,t,n)),t={cache:y0()},e.payload=t;return}t=t.return}}function Jw(e,t,n){var i=ui();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Nf(e)?XM(t,n):(n=g0(e,t,n,i),n!==null&&(Kn(n,e,i),WM(n,t,i)))}function kM(e,t,n){var i=ui();nc(e,t,n,i)}function nc(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Nf(e))XM(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,hi(o,r))return Ef(e,t,s,0),De===null&&Tf(),!1}catch{}if(n=g0(e,t,s,i),n!==null)return Kn(n,e,i),WM(n,t,i),!0}return!1}function P0(e,t,n,i){if(i={lane:2,revertLane:Y0(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Nf(e)){if(t)throw Error(st(479))}else t=g0(e,n,i,2),t!==null&&Kn(t,e,2)}function Nf(e){var t=e.alternate;return e===ne||t!==null&&t===ne}function XM(e,t){To=nf=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function WM(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,RS(e,n)}}var af={readContext:xn,use:Rf,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useLayoutEffect:Je,useInsertionEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useSyncExternalStore:Je,useId:Je,useHostTransitionStatus:Je,useFormState:Je,useActionState:Je,useOptimistic:Je,useMemoCache:Je,useCacheRefresh:Je,useEffectEvent:Je},qM={readContext:xn,use:Rf,useCallback:function(e,t){return Fn().memoizedState=[e,t===void 0?null:t],e},useContext:xn,useEffect:_x,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Lh(4194308,4,UM.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Lh(4194308,4,e,t)},useInsertionEffect:function(e,t){Lh(4,2,e,t)},useMemo:function(e,t){var n=Fn();t=t===void 0?null:t;var i=e();if(yr){pa(!0);try{e()}finally{pa(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Fn();if(n!==void 0){var s=n(t);if(yr){pa(!0);try{n(t)}finally{pa(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=Jw.bind(null,ne,e),[i.memoizedState,e]},useRef:function(e){var t=Fn();return e={current:e},t.memoizedState=e},useState:function(e){e=xg(e);var t=e.queue,n=kM.bind(null,ne,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:U0,useDeferredValue:function(e,t){var n=Fn();return O0(n,e,t)},useTransition:function(){var e=xg(!1);return e=zM.bind(null,ne,e.queue,!0,!1),Fn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=ne,s=Fn();if(oe){if(n===void 0)throw Error(st(407));n=n()}else{if(n=t(),De===null)throw Error(st(349));(pe&127)!==0||yM(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,_x(SM.bind(null,i,a,e),[e]),i.flags|=2048,Lo(9,{destroy:void 0},xM.bind(null,i,a,n,t),null),n},useId:function(){var e=Fn(),t=De.identifierPrefix;if(oe){var n=cs,i=ls;n=(i&~(1<<32-ci(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=sf++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=kw++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:I0,useFormState:px,useActionState:px,useOptimistic:function(e){var t=Fn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=P0.bind(null,ne,!0,n),n.dispatch=t,[e,t]},useMemoCache:D0,useCacheRefresh:function(){return Fn().memoizedState=Kw.bind(null,ne)},useEffectEvent:function(e){var t=Fn(),n={impl:e};return t.memoizedState=n,function(){if((ye&2)!==0)throw Error(st(440));return n.impl.apply(void 0,arguments)}}},YM={readContext:xn,use:Rf,useCallback:IM,useContext:xn,useEffect:L0,useImperativeHandle:OM,useInsertionEffect:NM,useLayoutEffect:LM,useMemo:PM,useReducer:Nh,useRef:RM,useState:function(){return Nh(Fs)},useDebugValue:U0,useDeferredValue:function(e,t){var n=Qe();return BM(n,Ce.memoizedState,e,t)},useTransition:function(){var e=Nh(Fs)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:Nc(e),t]},useSyncExternalStore:vM,useId:GM,useHostTransitionStatus:I0,useFormState:mx,useActionState:mx,useOptimistic:function(e,t){var n=Qe();return TM(n,Ce,e,t)},useMemoCache:D0,useCacheRefresh:VM,useEffectEvent:DM},jw={readContext:xn,use:Rf,useCallback:IM,useContext:xn,useEffect:L0,useImperativeHandle:OM,useInsertionEffect:NM,useLayoutEffect:LM,useMemo:PM,useReducer:Lm,useRef:RM,useState:function(){return Lm(Fs)},useDebugValue:U0,useDeferredValue:function(e,t){var n=Qe();return Ce===null?O0(n,e,t):BM(n,Ce.memoizedState,e,t)},useTransition:function(){var e=Lm(Fs)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:Nc(e),t]},useSyncExternalStore:vM,useId:GM,useHostTransitionStatus:I0,useFormState:gx,useActionState:gx,useOptimistic:function(e,t){var n=Qe();return Ce!==null?TM(n,Ce,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:D0,useCacheRefresh:VM,useEffectEvent:DM};function Um(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ne({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var bg={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=ui(),s=Ma(i);s.payload=t,n!=null&&(s.callback=n),t=ba(e,s,i),t!==null&&(Kn(t,e,i),$l(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=ui(),s=Ma(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=ba(e,s,i),t!==null&&(Kn(t,e,i),$l(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ui(),i=Ma(n);i.tag=2,t!=null&&(i.callback=t),t=ba(e,i,n),t!==null&&(Kn(t,e,n),$l(t,e,n))}};function vx(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!hc(n,i)||!hc(s,a):!0}function yx(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&bg.enqueueReplaceState(t,t.state,null)}function xr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ne({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function ZM(e){Zh(e)}function KM(e){console.error(e)}function JM(e){Zh(e)}function rf(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function xx(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Tg(e,t,n){return n=Ma(n),n.tag=3,n.payload={element:null},n.callback=function(){rf(e,t)},n}function jM(e){return e=Ma(e),e.tag=3,e}function QM(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){xx(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){xx(t,n,i),typeof s!="function"&&(Aa===null?Aa=new Set([this]):Aa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Qw(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&mr(t,n,s,!0),n=Tn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Dn===null?pf():n.alternate===null&&je===0&&(je=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===$h?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Hm(e,i,s)),!1;case 22:return n.flags|=65536,i===$h?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Hm(e,i,s)),!1}throw Error(st(435,n.tag))}return Hm(e,i,s),pf(),!1}if(oe)return t=Tn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==fg&&(e=Error(st(422),{cause:i}),dc(Ri(e,n)))):(i!==fg&&(t=Error(st(423),{cause:i}),dc(Ri(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Ri(i,n),s=Tg(e.stateNode,i,s),Nm(e,s),je!==4&&(je=2)),!1;var a=Error(st(520),{cause:i});if(a=Ri(a,n),rc===null?rc=[a]:rc.push(a),je!==4&&(je=2),t===null)return!0;i=Ri(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=Tg(n.stateNode,i,e),Nm(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Aa===null||!Aa.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=jM(s),QM(s,e,n,i),Nm(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var B0=Error(st(461)),sn=!1;function on(e,t,n,i){t.child=e===null?fM(t,null,n,i):vr(t,e.child,n,i)}function Sx(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return gr(t),i=A0(e,t,n,r,a,s),o=w0(),e!==null&&!sn?(C0(e,t,s),Hs(e,t,s)):(oe&&o&&Af(t),t.flags|=1,on(e,t,i,s),t.child)}function Mx(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!_0(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,$M(e,t,a,i,s)):(e=Ch(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!F0(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:hc,n(r,i)&&e.ref===t.ref)return Hs(e,t,s)}return t.flags|=1,e=Os(a,i),e.ref=t.ref,e.return=t,t.child=e}function $M(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(hc(a,i)&&e.ref===t.ref)if(sn=!1,t.pendingProps=i=a,F0(e,s))(e.flags&131072)!==0&&(sn=!0);else return t.lanes=e.lanes,Hs(e,t,s)}return Eg(e,t,n,i,s)}function tb(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return bx(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Dh(t,a!==null?a.cachePool:null),a!==null?hx(t,a):vg(),mM(t);else return i=t.lanes=536870912,bx(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Dh(t,a.cachePool),hx(t,a),Ea(),t.memoizedState=null):(e!==null&&Dh(t,null),vg(),Ea());return on(e,t,s,n),t.child}function ic(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function bx(e,t,n,i,s){var a=x0();return a=a===null?null:{parent:nn._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Dh(t,null),vg(),mM(t),e!==null&&mr(e,t,i,!0),t.childLanes=s,null}function Uh(e,t){return t=Lf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Tx(e,t,n){return vr(t,e.child,null,n),e=Uh(t,t.pendingProps),e.flags|=2,si(t),t.memoizedState=null,e}function $w(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(oe){if(i.mode==="hidden")return e=Uh(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ic(null,e);if(yg(t),(e=Pe)?(e=t1(e,Di),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Da!==null?{id:ls,overflow:cs}:null,retryLane:536870912,hydrationErrors:null},n=aM(e),n.return=t,t.child=n,_n=t,Pe=null)):e=null,e===null)throw Na(t);return t.lanes=536870912,null}return Uh(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(yg(t),s)if(t.flags&256)t.flags&=-257,t=Tx(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(st(558));else if(sn||mr(e,t,n,!1),s=(n&e.childLanes)!==0,sn||s){if(La.current===null){if(i=De,i!==null&&(r=DS(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Er(e,r),Kn(i,e,r),B0;pf()}t=Tx(e,t,n)}else e=a.treeContext,Pe=Ni(r.nextSibling),_n=t,oe=!0,Sa=null,Di=!1,e!==null&&oM(t,e),t=Uh(t,i),t.flags|=134221824;return t}return e=Os(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function io(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(st(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Eg(e,t,n,i,s){return gr(t),n=A0(e,t,n,i,void 0,s),i=w0(),e!==null&&!sn?(C0(e,t,s),Hs(e,t,s)):(oe&&i&&Af(t),t.flags|=1,on(e,t,n,s),t.child)}function Ex(e,t,n,i,s,a){return gr(t),t.updateQueue=null,n=_M(t,i,n,s),gM(e),i=w0(),e!==null&&!sn?(C0(e,t,a),Hs(e,t,a)):(oe&&i&&Af(t),t.flags|=1,on(e,t,n,a),t.child)}function Ax(e,t,n,i,s){if(gr(t),t.stateNode===null){var a=mo,r=n.contextType;typeof r=="object"&&r!==null&&(a=xn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=bg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},M0(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?xn(r):mo,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Um(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&bg.enqueueReplaceState(a,a.state,null),ec(t,i,a,s),tc(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=xr(n,o);a.props=l;var c=a.context,u=n.contextType;r=mo,typeof u=="object"&&u!==null&&(r=xn(u));var p=n.getDerivedStateFromProps;u=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&yx(t,a,i,r),fa=!1;var h=t.memoizedState;a.state=h,ec(t,i,a,s),tc(),c=t.memoizedState,o||h!==c||fa?(typeof p=="function"&&(Um(t,n,p,i),c=t.memoizedState),(l=fa||vx(t,n,l,i,h,c,r))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,gg(e,t),r=t.memoizedProps,u=xr(n,r),a.props=u,p=t.pendingProps,h=a.context,c=n.contextType,l=mo,typeof c=="object"&&c!==null&&(l=xn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||h!==l)&&yx(t,a,i,l),fa=!1,h=t.memoizedState,a.state=h,ec(t,i,a,s),tc();var f=t.memoizedState;r!==p||h!==f||fa||e!==null&&e.dependencies!==null&&Qh(e.dependencies)?(typeof o=="function"&&(Um(t,n,o,i),f=t.memoizedState),(u=fa||vx(t,n,u,i,h,f,l)||e!==null&&e.dependencies!==null&&Qh(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,f,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,f,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=f),a.props=i,a.state=f,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,io(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=vr(t,e.child,null,s),t.child=vr(t,null,n,s)):on(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Hs(e,t,s),e}function wx(e,t,n,i){return pr(),t.flags|=256,on(e,t,n,i),t.child}var Ag={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wg(e){return{baseLanes:e,cachePool:cM()}}function Cg(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ri),e}function eb(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(Mn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(oe){if(s?Ta(t):Ea(),(e=Pe)?(e=t1(e,Di),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Da!==null?{id:ls,overflow:cs}:null,retryLane:536870912,hydrationErrors:null},n=aM(e),n.return=t,t.child=n,_n=t,Pe=null)):e=null,e===null)throw Na(t);return j0(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(Ea(),s=t.mode,a=Lf({mode:"hidden",children:a},s),i=ur(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=wg(n),i.childLanes=Cg(e,r,n),t.memoizedState=Ag,ic(null,i)):(Ta(t),z0(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return tC(e,t,a,r,i,l,o,n)}return s?(Ea(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Os(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Os(l,s):(s=ur(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,ic(null,i),i=t.child,s=e.child.memoizedState,s===null?s=wg(n):(a=s.cachePool,a!==null?(o=nn._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=cM(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=Cg(e,r,n),t.memoizedState=Ag,ic(e.child,i)):(Ta(t),n=e.child,e=n.sibling,n=Os(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function z0(e,t){return t=Lf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Lf(e,t){return e=Zn(22,e,null,t),e.lanes=0,e}function ph(e,t,n){return vr(t,e.child,null,n),e=z0(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function tC(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(Ta(t),t.flags&=-257,ph(e,t,o)):t.memoizedState!==null?(Ea(),t.child=e.child,t.flags|=128,null):(Ea(),a=s.fallback,r=t.mode,s=Lf({mode:"visible",children:s.children},r),a=ur(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,vr(t,e.child,null,o),s=t.child,s.memoizedState=wg(o),s.childLanes=Cg(e,i,o),t.memoizedState=Ag,ic(null,s));if(Ta(t),j0(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(st(419)),s.stack="",s.digest=i,dc({value:s,source:null,stack:null})),ph(e,t,o)}if(sn||mr(e,t,o,!1),i=(o&e.childLanes)!==0,sn||i){if(La.current!==null)return ph(e,t,o);if(i=De,i!==null&&(s=DS(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Er(e,s),Kn(i,e,s),B0;return $g(a)||pf(),ph(e,t,o)}return $g(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Pe=Ni(a.nextSibling),_n=t,oe=!0,Sa=null,Di=!1,e!==null&&oM(t,e),t=z0(t,s.children),t.flags|=134221824,t)}function Cx(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Rh(e.return,t,n)}function Rx(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&ef(n)===null&&(t=e),e=e.sibling}return t}function mh(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Om(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Rg(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=Mn.current;if(t.flags&128)return mc(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,mc(t,r),s==="backwards"&&e!==null?(Om(e),on(e,t,i,n),Om(e)):on(e,t,i,n),i=oe?fc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cx(e,n,t);else if(e.tag===19)Cx(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=Rx(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Om(t)),mh(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&ef(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}mh(t,!0,n,null,a,i);break;case"together":mh(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Rx(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),mh(t,!1,s,n,a,i)}return t.child}function Dx(e,t,n){var i=t.pendingProps;return ga(t,t.type,i.value),on(e,t,i.children,n),t.child}function Hs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Oa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(mr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(st(153));if(t.child!==null){for(e=t.child,n=Os(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Os(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function F0(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Qh(e)))}function eC(e,t,n){switch(t.tag){case 3:Xh(t,t.stateNode.containerInfo),ga(t,nn,e.memoizedState.cache),pr();break;case 27:case 5:ng(t);break;case 4:Xh(t,t.stateNode.containerInfo);break;case 10:ga(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,yg(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Ta(t),t.flags|=128,null;i=mr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?eb(e,t,n):(Ta(t),e=Hs(e,t,n),e!==null?e.sibling:null)}Ta(t);break;case 19:if(t.flags&128)return Rg(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(mr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return Rg(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),mc(t,Mn.current),i)break;return null;case 22:return t.lanes=0,tb(e,t,n,t.pendingProps);case 24:ga(t,nn,e.memoizedState.cache)}return Hs(e,t,n)}function nb(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)sn=!0;else{if(!F0(e,n)&&(t.flags&128)===0)return sn=!1,eC(e,t,n);sn=(e.flags&131072)!==0}else sn=!1,oe&&(t.flags&1048576)!==0&&rM(t,fc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=ar(t.elementType),t.type=e,typeof e=="function")_0(e)?(i=xr(e,i),t.tag=1,t=Ax(null,t,e,i,n)):(t.tag=0,t=Eg(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===s0){t.tag=11,t=Sx(null,t,e,i,n);break t}else if(s===a0){t.tag=14,t=Mx(null,t,e,i,n);break t}else if(s===rs){t.tag=10,t.type=e,t=Dx(null,t,n);break t}}throw t=tg(e)||e,Error(st(306,t,""))}}return t;case 0:return Eg(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=xr(i,t.pendingProps),Ax(e,t,i,s,n);case 3:t:{if(Xh(t,t.stateNode.containerInfo),e===null)throw Error(st(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,gg(e,t),ec(t,i,null,n);var r=t.memoizedState;if(i=r.cache,ga(t,nn,i),i!==a.cache&&pg(t,[nn],n,!0),tc(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=wx(e,t,i,n);break t}else if(i!==s){s=Ri(Error(st(424)),t),dc(s),t=wx(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Pe=Ni(e.firstChild),_n=t,oe=!0,Sa=null,Di=!0,n=fM(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(pr(),i===s){t=Hs(e,t,n);break t}on(e,t,i,n)}t=t.child}return t;case 26:return io(e,t),e===null?(n=iS(t.type,null,t.pendingProps,null))?t.memoizedState=n:oe||(t.stateNode=Wb(t.type,t.pendingProps,xa.current,t)):t.memoizedState=iS(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ng(t),e===null&&oe&&(i=t.stateNode=e1(t.type,t.pendingProps,xa.current),_n=t,Di=!0,s=Pe,Pa(t.type)?(t0=s,Pe=Ni(i.firstChild)):Pe=s),on(e,t,t.pendingProps.children,n),io(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&oe&&((s=i=Pe)&&(i=YC(i,t.type,t.pendingProps,Di),i!==null?(t.stateNode=i,_n=t,Pe=Ni(i.firstChild),Di=!1,s=!0):s=!1),s||Na(t)),ng(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Jg(s,a)?i=null:r!==null&&Jg(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=A0(e,t,Xw,null,null,n),Fo._currentValue=s),io(e,t),on(e,t,i,n),t.child;case 6:return e===null&&oe&&((e=n=Pe)&&(n=ZC(n,t.pendingProps,Di),n!==null?(t.stateNode=n,_n=t,Pe=null,e=!0):e=!1),e||Na(t)),null;case 13:return eb(e,t,n);case 4:return Xh(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=vr(t,null,i,n):on(e,t,i,n),t.child;case 11:return Sx(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,io(e,t),on(e,t,i,n),t.child;case 8:return on(e,t,t.pendingProps.children,n),t.child;case 12:return on(e,t,t.pendingProps.children,n),t.child;case 10:return Dx(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,gr(t),s=xn(s),i=i(s),t.flags|=1,on(e,t,i,n),t.child;case 14:return Mx(e,t,t.type,t.pendingProps,n);case 15:return $M(e,t,t.type,t.pendingProps,n);case 19:return Rg(e,t,n);case 31:return $w(e,t,n);case 22:return tb(e,t,n,t.pendingProps);case 24:return gr(t),i=xn(nn),e===null?(s=x0(),s===null&&(s=De,a=y0(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},M0(t),ga(t,nn,s)):((e.lanes&n)!==0&&(gg(e,t),ec(t,null,null,n),tc()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),ga(t,nn,i)):(i=a.cache,ga(t,nn,i),i!==s.cache&&pg(t,[nn],n,!0))),on(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:oe&&Af(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:io(e,t),on(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(st(156,t.tag))}function Ns(e){e.flags|=4}function Im(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?rS(t,i):rS(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(Nb())e.flags|=8192;else throw fr=$h,S0}else e.flags&=-16777217}function Nx(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!a1(t))if(Nb())e.flags|=8192;else throw fr=$h,S0}function gh(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?wS():536870912,e.lanes|=t,Uo|=t)}function Hl(e,t){if(!oe)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ie(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function nC(e,t,n){var i=t.pendingProps;switch(v0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ie(t),null;case 1:return Ie(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Is(nn),Ro(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(eo(t)?Ns(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Dm())),Ie(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Ns(t),a!==null?(Ie(t),Nx(t,a)):(Ie(t),Im(t,s,null,i,n))):a?a!==e.memoizedState?(Ns(t),Ie(t),Nx(t,a)):(Ie(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ns(t),Ie(t),Im(t,s,e,i,n)),null;case 27:if(Wh(t),n=xa.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ns(t);else{if(!i){if(t.stateNode===null)throw Error(st(166));return Ie(t),t.subtreeFlags&=-33554433,null}e=us.current,eo(t)?sx(t,e):(e=e1(s,i,n),t.stateNode=e,Ns(t))}return Ie(t),t.subtreeFlags&=-33554433,null;case 5:if(Wh(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ns(t);else{if(!i){if(t.stateNode===null)throw Error(st(166));return Ie(t),t.subtreeFlags&=-33554433,null}if(a=us.current,eo(t))sx(t,a);else{var r=yc(xa.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[yn]=t,a[jn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(bn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ns(t)}}return Ie(t),t.subtreeFlags&=-33554433,Im(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ns(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(st(166));if(e=xa.current,eo(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=_n,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[yn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||kb(e.nodeValue,n)),e||Na(t,!0)}else e=yc(e).createTextNode(i),e[yn]=t,t.stateNode=e}return Ie(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=eo(t),n!==null){if(e===null){if(!i)throw Error(st(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(st(557));e[yn]=t}else pr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ie(t),e=!1}else n=Dm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(si(t),t):(si(t),null);if((t.flags&128)!==0)throw Error(st(558))}return Ie(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=eo(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(st(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(st(317));s[yn]=t}else pr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ie(t),s=!1}else s=Dm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(si(t),t):(si(t),null)}return si(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),gh(t,t.updateQueue),Ie(t),null);case 4:return Ro(),e===null&&Z0(t.stateNode.containerInfo),t.flags|=67108864,Ie(t),null;case 10:return Is(t.type),Ie(t),null;case 19:if(T0(t),i=t.memoizedState,i===null)return Ie(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Hl(i,!1);else{if(je!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=ef(e),a!==null){for(t.flags|=128,Hl(i,!1),e=a.updateQueue,t.updateQueue=e,gh(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)sM(n,e),n=n.sibling;return mc(t,Mn.current&1|2),oe&&Ls(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&oi()>ff&&(t.flags|=128,s=!0,Hl(i,!1),t.lanes=4194304)}else{if(!s)if(e=ef(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,gh(t,e),Hl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!oe)return Ie(t),null}else 2*oi()-i.renderingStartTime>ff&&n!==536870912&&(t.flags|=128,s=!0,Hl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=oi(),e.sibling=null,a=Mn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||oe?mc(t,a):(n=a,Be(Tn,t),Be(Mn,n),Dn===null&&(Dn=t)),oe&&Ls(t,i.treeForkCount),e}return Ie(t),null;case 22:case 23:return si(t),b0(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ie(t),t.subtreeFlags&6&&(t.flags|=8192)):Ie(t),n=t.updateQueue,n!==null&&gh(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Sn(hr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Is(nn),Ie(t),null;case 25:return null;case 30:return t.flags|=33554432,Ie(t),null}throw Error(st(156,t.tag))}function iC(e,t){switch(v0(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Is(nn),Ro(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Wh(t),null;case 31:if(t.memoizedState!==null){if(si(t),t.alternate===null)throw Error(st(340));pr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(si(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(st(340));pr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return T0(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ro(),null;case 10:return Is(t.type),null;case 22:case 23:return si(t),b0(),e!==null&&Sn(hr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Is(nn),null;case 25:return null;default:return null}}function ib(e,t){switch(v0(t),t.tag){case 3:Is(nn),Ro();break;case 26:case 27:case 5:Wh(t);break;case 4:Ro();break;case 31:t.memoizedState!==null&&si(t);break;case 13:si(t);break;case 19:T0(t);break;case 10:Is(t.type);break;case 22:case 23:si(t),b0(),e!==null&&Sn(hr);break;case 24:Is(nn)}}function Lc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){we(t,t.return,o)}}function Ua(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(u){we(s,l,u)}}}i=i.next}while(i!==a)}}catch(u){we(t,t.return,u)}}function sb(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{pM(t,n)}catch(i){we(e,e.return,i)}}}function ab(e,t,n){n.props=xr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){we(e,t,i)}}function ss(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Bs(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=Kb(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new fi(e);Jn(e.child,!1,WC,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){we(e,t,o)}}function vn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){we(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){we(e,t,s)}else n.current=null}function of(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)$b(e.stateNode,t[n])}function Lx(e){for(var t=e.return;t!==null&&(G0(t)&&$b(e.stateNode,t.stateNode),!H0(t));)t=t.return}function sc(e){for(var t=e.return;t!==null&&(G0(t)&&qC(e.stateNode,t.stateNode),!H0(t));)t=t.return}function H0(e){return e.tag===5||e.tag===3||e.tag===27}function G0(e){return e&&e.tag===7&&e.stateNode!==null}function Dg(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){we(e,e.return,s)}}function Pm(e,t,n){try{var i=e.stateNode;wC(i,e.type,n,t),i[jn]=t}catch(s){we(e,e.return,s)}}function rb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Pa(e.type)||e.tag===4}function Bm(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||rb(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Pa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ng(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=os)),of(e,i),_e=!0;else if(s!==4&&(s===27&&(of(e,i),i=null,Pa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Ng(e,t,n,i),e=e.sibling;e!==null;)Ng(e,t,n,i),e=e.sibling}function lf(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),of(e,i),_e=!0;else if(s!==4&&(s===27&&(of(e,i),i=null,Pa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(lf(e,t,n,i),e=e.sibling;e!==null;)lf(e,t,n,i),e=e.sibling}function ob(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);bn(t,i,n),t[yn]=e,t[jn]=n}catch(a){we(e,e.return,a)}}var cf=!1,ai=null;function Ux(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(cf=!0)}var as=null;function Ox(){var e=as;return as=null,e}var Yn=0;function Wo(e,t,n,i,s){return Yn=0,lb(e.child,t,n,i,s)}function lb(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=jg(r);i.push(o),o.view&&(a=!0)}else a||jg(r).view&&(a=!0);cf=!0,qb(r,Yn===0?t:t+"_"+Yn,n),Yn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||lb(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function fs(e,t){for(;e!==null;)e.tag===5?Yb(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||fs(e.child,t)),e=e.sibling}function Oh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Oh(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(st(544));var n=t.name;t=ks(t.default,t.share),t!=="none"&&(Wo(e,n,t,null,!1)||fs(e.child,!1))}e=e.sibling}}function Lg(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Bs(i,n),a=ks(i.default,n.paired?i.share:i.enter);a!=="none"?Wo(e,s,a,null,!1)?(Oh(e),n.paired||t||Oo(e,i.onEnter)):fs(e.child,!1):Oh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Lg(e,t),e=e.sibling;else Oh(e)}function Ug(e){if(ai!==null&&ai.size!==0){var t=ai;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=ks(n.default,n.share);if(a!=="none"&&(Wo(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,Oo(e,n.onShare)):fs(e.child,!1)),t.delete(i),t.size===0)break}}}Ug(e)}e=e.sibling}}}function Og(e){if(e.tag===30){var t=e.memoizedProps,n=Bs(t,e.stateNode),i=ai!==null?ai.get(n):void 0,s=ks(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Wo(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,ai.delete(n),Oo(e,t.onShare)):Oo(e,t.onExit):fs(e.child,!1)),ai!==null&&Ug(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Og(e),e=e.sibling;else ai!==null&&Ug(e)}function cb(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Bs(t,e.stateNode);t=ks(t.default,t.update),e.flags&=-5,t!=="none"&&Wo(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&cb(e);e=e.sibling}}function Ig(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,fs(e.child,!1))}Ig(e)}e=e.sibling}}function Ih(e){if(e.tag===30)e.stateNode.paired=null,fs(e.child,!1),Ig(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ih(e),e=e.sibling;else Ig(e)}function ub(e){for(e=e.child;e!==null;)e.tag===30?fs(e.child,!1):(e.subtreeFlags&33554432)!==0&&ub(e),e=e.sibling}function V0(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&Yn<a.length){var c=a[Yn],u=jg(l);(c.view||u.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(u.clip)p=!0;else{p=c.rect;var h=u.rect;p=p.y!==h.y||p.x!==h.x||p.height!==h.height||p.width!==h.width}p&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&qb(l,Yn===0?n:n+"_"+Yn,s),o&&(e.flags&4)!==0||(as===null&&(as=[]),as.push(l,Yn===0?i:i+"_"+Yn,t.memoizedProps)),Yn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:V0(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function hb(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Bs(n,i),a=ks(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(UC)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;Yn=0,s=V0(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||Oo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&hb(e,t);e=e.sibling}}var pn=!1,Me=!1,es=!1,zm=!1,Ix=typeof WeakSet=="function"?WeakSet:Set,mn=null,ns=!1,Zl=!1,uf=!1,Pg=!1;function sC(e,t,n){if(e=e.containerInfo,Zg=Ho,e=JS(e),p0(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,u=0,p=0,h=e,f=null;e:for(;;){for(var _;h!==i||a!==0&&h.nodeType!==3||(l=o+a),h!==r||s!==0&&h.nodeType!==3||(c=o+s),h.nodeType===3&&(o+=h.nodeValue.length),(_=h.firstChild)!==null;)f=h,h=_;for(;;){if(h===e)break e;if(f===i&&++u===a&&(l=o),f===r&&++p===s&&(c=o),(_=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=_}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Kg={focusedElem:e,selectionRange:i},Ho=!1,n=(n&335544064)===n,mn=t,t=n?9270:1024;mn!==null;){if(e=mn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&Og(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&Ux(e),_h(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Og(i),_h(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Ux(e),_h(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,mn=i):(n&&cb(e),_h(n))}}ai=null}function _h(e){for(;mn!==null;){var t=mn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=xr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){we(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)Qg(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Qg(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Bs(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=ks(s.default,s.update),s!=="none"&&Wo(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(st(163))}if(i=t.sibling,i!==null){i.return=t.return,mn=i;break}mn=t.return}}function fb(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:is(e,n),i&4&&Lc(5,n);break;case 1:if(is(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){we(n,n.return,r)}else{var s=xr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){we(n,n.return,r)}}i&64&&sb(n),i&512&&ss(n,n.return);break;case 3:if(is(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{pM(e,t)}catch(r){we(n,n.return,r)}}break;case 27:t===null&&i&4&&ob(n);case 26:case 5:is(e,n),t===null&&i&4&&Dg(n),i&512&&ss(n,n.return);break;case 12:is(e,n);break;case 31:is(e,n),i&4&&gb(e,n);break;case 13:is(e,n),i&4&&_b(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=gC.bind(null,n),KC(e,n))));break;case 22:if(i=n.memoizedState!==null||pn,!i){var a=t!==null&&t.memoizedState!==null||Me;t=pn,s=Me,pn=i,(Me=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Hi(e,n,i)):is(e,n),pn=t,Me=s}break;case 30:is(e,n),i&512&&ss(n,n.return);break;case 7:i&512&&ss(n,n.return);default:is(e,n)}}function Bg(e,t){for(e=e.child;e!==null;)db(e,t),e=e.sibling}function db(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){we(e,e.return,l)}zg(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,_e=!0}catch(l){we(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?jx(o,!0):jx(e.stateNode,!1)}catch(l){we(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Bg(e,t);break;default:Bg(e,t)}}function zg(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:db(n,i);break t;case 22:n.memoizedState===null&&zg(n,i);break t;default:zg(n,i)}}e=e.sibling}}function pb(e){var t=e.alternate;t!==null&&(e.alternate=null,pb(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&xf(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ke=null,Wn=!1;function Fi(e,t,n){for(n=n.child;n!==null;)mb(e,t,n),n=n.sibling}function mb(e,t,n){if(li&&typeof li.onCommitFiberUnmount=="function")try{li.onCommitFiberUnmount(Ec,n)}catch{}switch(n.tag){case 26:Me||vn(n,t),Fi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Me&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Me||vn(n,t),sc(n);var i=ke,s=Wn;Pa(n.type)&&(ke=n.stateNode,Wn=!1),Fi(e,t,n),n1(n.stateNode,n.type,n.memoizedProps),ke=i,Wn=s;break;case 5:Me||vn(n,t),sc(n);case 6:if(n.tag===6&&sc(n),i=ke,s=Wn,ke=null,Fi(e,t,n),ke=i,Wn=s,ke!==null)if(Wn)try{(ke.nodeType===9?ke.body:ke.nodeName==="HTML"?ke.ownerDocument.body:ke).removeChild(n.stateNode),_e=!0}catch(a){we(n,t,a)}else try{ke.removeChild(n.stateNode),_e=!0}catch(a){we(n,t,a)}break;case 18:ke!==null&&(Wn?(e=ke,Jx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Go(e)):Jx(ke,n.stateNode));break;case 4:i=ke,s=Wn,ke=n.stateNode.containerInfo,Wn=!0,Fi(e,t,n),ke=i,Wn=s;break;case 0:case 11:case 14:case 15:Ua(2,n,t),Me||Ua(4,n,t),Fi(e,t,n);break;case 1:Me||(vn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&ab(n,t,i)),Fi(e,t,n);break;case 21:Fi(e,t,n);break;case 22:Me=(i=Me)||n.memoizedState!==null,Fi(e,t,n),Me=i;break;case 30:vn(n,t),Fi(e,t,n);break;case 7:Me||vn(n,t),Fi(e,t,n);break;default:Fi(e,t,n)}}function gb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Go(e)}catch(n){we(t,t.return,n)}}}function _b(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Go(e)}catch(n){we(t,t.return,n)}}function aC(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ix),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ix),t;default:throw Error(st(435,e.tag))}}function vh(e,t){var n=aC(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=_C.bind(null,e,i);i.then(s,s)}})}function Bn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Pa(l.type)){ke=l.stateNode,Wn=!1;break t}break;case 5:ke=l.stateNode,Wn=!1;break t;case 3:case 4:ke=l.stateNode.containerInfo,Wn=!0;break t}l=l.return}if(ke===null)throw Error(st(160));mb(r,o,a),ke=null,Wn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vb(t,e,n),t=t.sibling}var Gi=null;function vb(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Bn(t,e,n),zn(e),s&4&&(Ua(3,e,e.return),Lc(3,e),Ua(5,e,e.return));break;case 1:Bn(t,e,n),zn(e),s&512&&(Me||i===null||vn(i,i.return)),s&64&&pn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Gi,Bn(t,e,n),zn(e),s&512&&(Me||i===null||vn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(pn)e.stateNode=Wb(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[Cc]||i[yn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),bn(i,t,n),i[yn]=e,gn(i),t=i;break t;case"link":if(a=aS("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),bn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=aS("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),bn(i,t,n),s.head.appendChild(i);break;default:throw Error(st(468,t))}i[yn]=e,gn(i),t=i}e.stateNode=t}else pn||e0(a,e.type,e.stateNode);else e.stateNode=sS(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||Me||t.parentNode.removeChild(t)):s.count--,n===null?pn||e0(a,e.type,e.stateNode):sS(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Pm(e,e.memoizedProps,i.memoizedProps);break;case 27:Bn(t,e,n),zn(e),s&512&&(Me||i===null||vn(i,i.return)),i!==null&&s&4&&Pm(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=es,es=!1,Bn(t,e,n),es=a,zn(e),s&512&&(Me||i===null||vn(i,i.return)),e.flags&32){t=e.stateNode;try{No(t,""),_e=!0}catch(u){we(e,e.return,u)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Pm(e,t,i!==null?i.memoizedProps:t)),s&1024&&(zm=!0);break;case 6:if(Bn(t,e,n),zn(e),s&4){if(e.stateNode===null)throw Error(st(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,_e=!0}catch(u){we(e,e.return,u)}}break;case 3:if(_e=!1,Fh=null,a=Gi,Gi=xc(t.containerInfo),Bn(t,e,n),Gi=a,zn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Go(t.containerInfo)}catch(u){we(e,e.return,u)}zm&&(zm=!1,yb(e)),_e=!1;break;case 4:s=es,es=pn,i=Gy(),a=Gi,Gi=xc(e.stateNode.containerInfo),Bn(t,e,n),zn(e),Gi=a,_e&&Zl&&(uf=!0),_e=i,es=s;break;case 12:Bn(t,e,n),zn(e);break;case 31:Bn(t,e,n),zn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,vh(e,t)));break;case 13:Bn(t,e,n),zn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Uf=oi()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,vh(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=pn,l=Me,c=es;pn=o||a,es=c||a,Me=l||r,Bn(t,e,n),Me=l,es=c,pn=o,zn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||pn||Me||(t=r||Me,n=pn,i=Me,pn=a||pn,Me=t,ua(e,2),pn=n,Me=i),!a&&es||Bg(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,vh(e,n))));break;case 19:Bn(t,e,n),zn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,vh(e,t)));break;case 30:s&512&&(Me||i===null||vn(i,i.return)),s=Gy(),a=Zl,r=(n&335544064)===n,o=e.memoizedProps,Zl=r&&ks(o.default,o.update)!=="none",Bn(t,e,n),zn(e),r&&i!==null&&_e&&(e.flags|=4),Zl=a,_e=s;break;case 21:break;case 7:s&512&&(Me||i===null||vn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Bn(t,e,n),zn(e)}}function zn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(rb(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(G0(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(H0(s))break;s=s.return}var r=i;if(n==null)throw Error(st(160));switch(n.tag){case 27:var o=n.stateNode,l=Bm(e);lf(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(No(c,""),n.flags&=-33);var u=Bm(e);lf(e,u,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,h=Bm(e);Ng(e,h,p,r);break;default:throw Error(st(161))}}catch(f){we(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yb(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yb(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ho=!0,t.reset(),Ho=!1),e=e.sibling}}function no(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)xb(t,e),t=t.sibling;else hb(t,!1)}function xb(e,t){var n=e.alternate;if(n===null)Lg(e,!1);else switch(e.tag){case 3:if(Pg=ns=!1,Ox(),no(t,e),!ns&&!uf){if(e=as,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];Yb(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Pg=!0}as=null;break;case 5:no(t,e);break;case 4:i=ns,ns=!1,no(t,e),ns&&(uf=!0),ns=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Lg(e,!1):no(t,e));break;case 30:i=ns,s=Ox(),ns=!1,no(t,e),ns&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Bs(a,r),r=Bs(n.memoizedProps,r);var o=ks(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Yn=0,t=V0(e,n,t,r,o,a,!0),Yn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Oo(e,e.memoizedProps.onUpdate),as=s):s!==null&&(s.push.apply(s,as),as=s),ns=(e.flags&32)!==0?!0:i;break;default:no(t,e)}}function is(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)fb(e,t.alternate,t),t=t.sibling}function ua(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Ua(4,n,n.return),ua(n,i);break;case 1:vn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&ab(n,n.return,s),ua(n,i);break;case 27:(i&2)!==0&&n1(n.stateNode,n.type,n.memoizedProps);case 5:vn(n,n.return),n.tag!==5&&n.tag!==27||sc(n),ua(n,i);break;case 6:sc(n);break;case 26:vn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||Me||s.parentNode.removeChild(s),ua(n,i);break;case 22:n.memoizedState===null&&ua(n,i);break;case 30:vn(n,n.return),ua(n,i);break;case 7:vn(n,n.return);default:ua(n,i)}e=e.sibling}}function Hi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Hi(s,a,n),Lc(4,a);break;case 1:if(Hi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(u){we(i,i.return,u)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)dM(c[s],l)}catch(u){we(i,i.return,u)}}o&&r&64&&sb(a),ss(a,a.return);break;case 27:(n&2)!==0&&ob(a);case 5:a.tag!==5&&a.tag!==27||Lx(a),Hi(s,a,n),o&&i===null&&r&4&&Dg(a),ss(a,a.return);break;case 6:Lx(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||pn||e0(xc(l.ownerDocument),a.type,l),Hi(s,a,n),o&&i===null&&r&4&&Dg(a),ss(a,a.return);break;case 12:Hi(s,a,n);break;case 31:Hi(s,a,n),o&&r&4&&gb(s,a);break;case 13:Hi(s,a,n),o&&r&4&&_b(s,a);break;case 22:a.memoizedState===null&&Hi(s,a,n),ss(a,a.return);break;case 30:Hi(s,a,n),ss(a,a.return);break;case 7:ss(a,a.return);default:Hi(s,a,n)}t=t.sibling}}function k0(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Dc(n))}function X0(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Dc(e))}function Ti(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)Sb(e,t,n,i),t=t.sibling;else s&&ub(t)}function Sb(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ih(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ti(e,t,n,i),a&2048&&Lc(9,t);break;case 1:Ti(e,t,n,i);break;case 3:Ti(e,t,n,i),s&&Pg&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Dc(a)));break;case 12:if(a&2048){Ti(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){we(t,t.return,c)}}else Ti(e,t,n,i);break;case 31:Ti(e,t,n,i);break;case 13:Ti(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&Ih(o),r._visibility&2?Ti(e,t,n,i):ac(e,t)):(s&&o!==null&&o.memoizedState!==null&&Ih(t),r._visibility&2?Ti(e,t,n,i):(r._visibility|=2,so(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&k0(o,t);break;case 24:Ti(e,t,n,i),a&2048&&X0(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(fs(a.child,!0),fs(t.child,!0))),Ti(e,t,n,i);break;default:Ti(e,t,n,i)}}function so(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:so(a,r,o,l,s),Lc(8,r);break;case 23:break;case 22:var u=r.stateNode;r.memoizedState!==null?u._visibility&2?so(a,r,o,l,s):ac(a,r):(u._visibility|=2,so(a,r,o,l,s)),s&&c&2048&&k0(r.alternate,r);break;case 24:so(a,r,o,l,s),s&&c&2048&&X0(r.alternate,r);break;default:so(a,r,o,l,s)}t=t.sibling}}function ac(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:ac(n,i),s&2048&&k0(i.alternate,i);break;case 24:ac(n,i),s&2048&&X0(i.alternate,i);break;default:ac(n,i)}t=t.sibling}}var rr=8192;function ir(e,t,n){if(e.subtreeFlags&rr)for(e=e.child;e!==null;)Mb(e,t,n),e=e.sibling}function Mb(e,t,n){switch(e.tag){case 26:ir(e,t,n),e.flags&rr&&(e.memoizedState!==null?cR(n,Gi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&oS(n,e)));break;case 5:ir(e,t,n),e.flags&rr&&(e=e.stateNode,(t&335544128)===t&&oS(n,e));break;case 3:case 4:var i=Gi;Gi=xc(e.stateNode.containerInfo),ir(e,t,n),Gi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=rr,rr=16777216,ir(e,t,n),rr=i):ir(e,t,n));break;case 30:if((e.flags&rr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,ai===null&&(ai=new Map),ai.set(i,s)}ir(e,t,n);break;default:ir(e,t,n)}}function bb(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Gl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];mn=i,Eb(i,e)}bb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Tb(e),e=e.sibling}function Tb(e){switch(e.tag){case 0:case 11:case 15:Gl(e),e.flags&2048&&Ua(9,e,e.return);break;case 3:Gl(e);break;case 12:Gl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ph(e)):Gl(e);break;default:Gl(e)}}function Ph(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];mn=i,Eb(i,e)}bb(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ua(8,t,t.return),Ph(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ph(t));break;default:Ph(t)}e=e.sibling}}function Eb(e,t){for(;mn!==null;){var n=mn;switch(n.tag){case 0:case 11:case 15:Ua(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Dc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,mn=i;else t:for(n=e;mn!==null;){i=mn;var s=i.sibling,a=i.return;if(pb(i),i===n){mn=null;break t}if(s!==null){s.return=a,mn=s;break t}mn=a}}}var rC={getCacheForType:function(e){var t=xn(nn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return xn(nn).controller.signal}},oC=typeof WeakMap=="function"?WeakMap:Map,ye=0,De=null,he=null,pe=0,Ee=0,ni=null,_a=!1,qo=!1,W0=!1,Gs=0,je=0,Oa=0,dr=0,hf=0,ri=0,Uo=0,rc=null,qn=null,Fg=!1,Uf=0,Ab=0,ff=1/0,df=null,Aa=null,Xe=0,ki=null,Sr=null,hs=0,Hg=0,Gg=null,wb=null,Ao=null,wo=null,Co=null,oc=0,Bh=null;function ui(){return(ye&2)!==0&&pe!==0?pe&-pe:Kt.T!==null?Y0():NS()}function Cb(){if(ri===0)if((pe&536870912)===0||oe){var e=ah;ah<<=1,(ah&3932160)===0&&(ah=262144),ri=e}else ri=536870912;return e=Tn.current,e!==null&&(e.flags|=32),ri}function Oo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=Kb(Bs(e.memoizedProps,n))),wo===null&&(wo=[]),wo.push(t.bind(null,i))}}function Kn(e,t,n){(e===De&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)&&(Io(e,0),va(e,pe,ri,!1)),wc(e,n),((ye&2)===0||e!==De)&&(e===De&&((ye&2)===0&&(dr|=n),je===4&&va(e,pe,ri,!1)),ps(e))}function Rb(e,t,n){if((ye&6)!==0)throw Error(st(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Ac(e,t),s=i?uC(e,t):Fm(e,t,!0),a=i;do{if(s===0){qo&&!i&&va(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!lC(n)){s=Fm(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=rc;var l=o.current.memoizedState.isDehydrated;if(l&&(Io(o,r).flags|=256),r=Fm(o,r,!1),r!==2&&r!==6){if(W0&&!l){o.errorRecoveryDisabledLanes|=a,dr|=a,s=4;break t}a=qn,qn=s,a!==null&&(qn===null?qn=a:qn.push.apply(qn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Io(e,0),va(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(st(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:va(i,t,ri,!_a);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(st(329))}if((t&62914560)===t&&(s=Uf+300-oi(),10<s)){if(va(i,t,ri,!_a),yf(i,0,!0)!==0)break t;hs=t,i.timeoutHandle=K0(Px.bind(null,i,n,qn,df,Fg,t,ri,dr,Uo,_a,a,"Throttled",-0,0),s);break t}Px(i,n,qn,df,Fg,t,ri,dr,Uo,_a,a,null,-0,0)}}break}while(!0);ps(e)}function Px(e,t,n,i,s,a,r,o,l,c,u,p,h,f){e.timeoutHandle=-1;var _=t.subtreeFlags,S=(a&335544064)===a;if(p=null,(S||_&8192||(_&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:os},ai=null,Mb(t,a,p),S&&(_=p,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(_.count++,_.waitingForViewTransition=!0,_=Sc.bind(_),S.finished.then(_,_))),_=(a&62914560)===a?Uf-oi():(a&4194048)===a?Ab-oi():0,_=uR(p,_),_!==null)){hs=a,e.cancelPendingCommit=_(zx.bind(null,e,t,a,n,i,s,r,o,l,c,u,p,null,h,f)),va(e,a,r,!c);return}zx(e,t,a,n,i,s,r,o,l,c,u,p)}function lC(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!hi(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function va(e,t,n,i){t=AS(e,t),t&=~hf,t&=~dr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-ci(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&CS(e,n,t)}function Of(){return(ye&6)===0?(Uc(0,!1),!1):!0}function q0(){if(he!==null){if(Ee===0)var e=he.return;else e=he,Us=Ar=null,R0(e),bo=null,pc=0,e=he;for(;e!==null;)ib(e.alternate,e),e=e.return;he=null}}function Io(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,DC(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),hs=0,q0(),De=e,he=n=Os(e.current,null),pe=t,Ee=0,ni=null,_a=!1,qo=Ac(e,t),W0=!1,Uo=ri=hf=dr=Oa=je=0,qn=rc=null,Fg=!1,Gs=AS(e,t),Tf(),n}function Db(e,t){ne=null,Kt.H=af,t===Xo||t===wf?(t=cx(),Ee=3):t===S0?(t=cx(),Ee=4):Ee=t===B0?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ni=t,he===null&&(je=1,rf(e,Ri(t,e.current)))}function Nb(){var e=Tn.current;return e===null?!0:(pe&4194048)===pe?Dn===null:(pe&62914560)===pe||(pe&536870912)!==0?e===Dn:!1}function Lb(){var e=Kt.H;return Kt.H=af,e===null?af:e}function Ub(){var e=Kt.A;return Kt.A=rC,e}function pf(){je=4,_a||(pe&4194048)!==pe&&Tn.current!==null||(qo=!0),(Oa&134217727)===0&&(dr&134217727)===0||De===null||va(De,pe,ri,!1)}function Fm(e,t,n){var i=ye;ye|=2;var s=Lb(),a=Ub();(De!==e||pe!==t)&&(df=null,Io(e,t)),t=!1;var r=je;t:do try{if(Ee!==0&&he!==null){var o=he,l=ni;switch(Ee){case 8:q0(),r=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(t=!0);var c=Ee;if(Ee=0,ni=null,vo(e,o,l,c),n&&qo){r=0;break t}break;default:c=Ee,Ee=0,ni=null,vo(e,o,l,c)}}cC(),r=je;break}catch(u){Db(e,u)}while(!0);return t&&e.shellSuspendCounter++,Us=Ar=null,ye=i,Kt.H=s,Kt.A=a,he===null&&(De=null,pe=0,Tf()),r}function cC(){for(;he!==null;)Ob(he)}function uC(e,t){var n=ye;ye|=2;var i=Lb(),s=Ub();De!==e||pe!==t?(df=null,ff=oi()+500,Io(e,t)):qo=Ac(e,t);t:do try{if(Ee!==0&&he!==null){t=he;var a=ni;e:switch(Ee){case 1:Ee=0,ni=null,vo(e,t,a,1);break;case 2:case 9:if(lx(a)){Ee=0,ni=null,Bx(t);break}t=function(){Ee!==2&&Ee!==9||De!==e||(Ee=7),ps(e)},a.then(t,t);break t;case 3:Ee=7;break t;case 4:Ee=5;break t;case 7:lx(a)?(Ee=0,ni=null,Bx(t)):(Ee=0,ni=null,vo(e,t,a,7));break;case 5:var r=null;switch(he.tag){case 26:r=he.memoizedState;case 5:case 27:var o=he;if(r?a1(r):o.stateNode.complete){Ee=0,ni=null;var l=o.sibling;if(l!==null)he=l;else{var c=o.return;c!==null?(he=c,If(c)):he=null}break e}}Ee=0,ni=null,vo(e,t,a,5);break;case 6:Ee=0,ni=null,vo(e,t,a,6);break;case 8:q0(),je=6;break t;default:throw Error(st(462))}}hC();break}catch(u){Db(e,u)}while(!0);return Us=Ar=null,Kt.H=i,Kt.A=s,ye=n,he!==null?0:(De=null,pe=0,Tf(),je)}function hC(){for(;he!==null&&!CA();)Ob(he)}function Ob(e){var t=nb(e.alternate,e,Gs);e.memoizedProps=e.pendingProps,t===null?If(e):he=t}function Bx(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Ex(n,t,t.pendingProps,t.type,void 0,pe);break;case 11:t=Ex(n,t,t.pendingProps,t.type.render,t.ref,pe);break;case 5:R0(t);var i=t;i===_n&&(oe?(jh(i),i.tag===5&&i.stateNode!=null&&(Pe=i.stateNode)):(jh(i),oe=!0));default:ib(n,t),t=he=sM(t,Gs),t=nb(n,t,Gs)}e.memoizedProps=e.pendingProps,t===null?If(e):he=t}function vo(e,t,n,i){Us=Ar=null,R0(t),bo=null,pc=0;var s=t.return;try{if(Qw(e,s,t,n,pe)){je=1,rf(e,Ri(n,e.current)),he=null;return}}catch(a){if(s!==null)throw he=s,a;je=1,rf(e,Ri(n,e.current)),he=null;return}t.flags&32768?(oe||i===1?e=!0:qo||(pe&536870912)!==0?e=!1:(_a=e=!0,(i===2||i===9||i===3||i===6)&&(i=Tn.current,i!==null&&i.tag===13&&(i.flags|=16384))),Ib(t,e)):If(t)}function If(e){var t=e;do{if((t.flags&32768)!==0){Ib(t,_a);return}e=t.return;var n=nC(t.alternate,t,Gs);if(n!==null){he=n;return}if(t=t.sibling,t!==null){he=t;return}he=t=e}while(t!==null);je===0&&(je=5)}function Ib(e,t){do{var n=iC(e.alternate,e);if(n!==null){n.flags&=32767,he=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){he=e;return}he=e=n}while(e!==null);je=6,he=null}function zx(e,t,n,i,s,a,r,o,l,c,u,p){e.cancelPendingCommit=null;do Pf();while(Xe!==0);if((ye&6)!==0)throw Error(st(327));if(t!==null){if(t===e.current)throw Error(st(177));e===De&&(he=De=null,pe=0),Sr=t,ki=e,hs=n,Gg=s,wb=i,fC(e,t,n,r,o,l,p)}}function fC(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(Hg=o,o|=m0,zA(e,n,o,i,s,a),wo=null,(n&335544064)===n?(Co=Hw(e),i=10262):(Co=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,vC(qh,function(){return Wg(),null})):(e.callbackNode=null,e.callbackPriority=0),cf=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Kt.T,Kt.T=null,s=xe.p,xe.p=2,a=ye,ye|=4;try{sC(e,t,n)}finally{ye=a,xe.p=s,Kt.T=i}}Xe=1,cf?Ao=PC(r,e.containerInfo,Co,Vg,kg,pC,Xg,Wg,dC,null,null):(Vg(),kg(),Xg())}function dC(e){if(Xe!==0){var t=ki.onRecoverableError;t(e,{componentStack:null})}}function pC(){Xe===3&&(Xe=0,xb(Sr,ki),Xe=4)}function Vg(){if(Xe===1){Xe=0;var e=ki,t=Sr,n=hs,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Kt.T,Kt.T=null;var s=xe.p;xe.p=2;var a=ye;ye|=4;try{Zl=uf=!1,vb(t,e,n),n=Kg;var r=JS(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&KS(o.ownerDocument.documentElement,o)){if(l!==null&&p0(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var p=o.ownerDocument||document,h=p&&p.defaultView||window;if(h.getSelection){var f=h.getSelection(),_=o.textContent.length,S=Math.min(l.start,_),v=l.end===void 0?S:Math.min(l.end,_);!f.extend&&S>v&&(r=v,v=S,S=r);var d=tx(o,S),m=tx(o,v);if(d&&m&&(f.rangeCount!==1||f.anchorNode!==d.node||f.anchorOffset!==d.offset||f.focusNode!==m.node||f.focusOffset!==m.offset)){var y=p.createRange();y.setStart(d.node,d.offset),f.removeAllRanges(),S>v?(f.addRange(y),f.extend(m.node,m.offset)):(y.setEnd(m.node,m.offset),f.addRange(y))}}}}for(p=[],f=o;f=f.parentNode;)f.nodeType===1&&p.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var x=p[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Ho=!!Zg,Kg=Zg=null}finally{ye=a,xe.p=s,Kt.T=i}}e.current=t,Xe=2}}function kg(){if(Xe===2){Xe=0;var e=ki,t=Sr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Kt.T,Kt.T=null;var i=xe.p;xe.p=2;var s=ye;ye|=4;try{fb(e,t.alternate,t)}finally{ye=s,xe.p=i,Kt.T=n}}Xe=3}}function Xg(){if(Xe===4||Xe===3){Xe=0;var e=Ao;Ao=null,RA();var t=ki,n=Sr,i=hs,s=wb,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Xe=5:(Xe=0,Sr=ki=null,Pb(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Aa=null),l0(i),n=n.stateNode,li&&typeof li.onCommitFiberRoot=="function")try{li.onCommitFiberRoot(Ec,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Kt.T,a=xe.p,xe.p=2,Kt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Kt.T=n,xe.p=a}}if(s=wo,r=Co,Co=null,s!==null&&(wo=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(hs&3)!==0&&Pf(),ps(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===Bh?oc++:(oc=0,Bh=t):(oc=0,Bh=null),Uc(0,!1)}}function Pb(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Dc(t)))}function Pf(){return Ao!==null&&(Ao.skipTransition(),Ao=null),Vg(),kg(),Xg(),Wg()}function Wg(){if(Xe!==5)return!1;var e=ki,t=Hg;Hg=0;var n=l0(hs),i=Kt.T,s=xe.p;try{xe.p=32>n?32:n,Kt.T=null,n=Gg,Gg=null;var a=ki,r=hs;if(Xe=0,Sr=ki=null,hs=0,(ye&6)!==0)throw Error(st(331));var o=ye;if(ye|=4,Tb(a.current),Sb(a,a.current,r,n),ye=o,Uc(0,!1),li&&typeof li.onPostCommitFiberRoot=="function")try{li.onPostCommitFiberRoot(Ec,a)}catch{}return!0}finally{xe.p=s,Kt.T=i,Pb(e,t)}}function Fx(e,t,n){t=Ri(n,t),t=Tg(e.stateNode,t,2),e=ba(e,t,2),e!==null&&(wc(e,2),ps(e))}function we(e,t,n){if(e.tag===3)Fx(e,e,n);else for(;t!==null;){if(t.tag===3){Fx(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Aa===null||!Aa.has(i))){e=Ri(n,e),n=jM(2),i=ba(t,n,2),i!==null&&(QM(n,i,t,e),wc(i,2),ps(i));break}}t=t.return}}function Hm(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new oC;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(W0=!0,s.add(n),e=mC.bind(null,e,t,n),t.then(e,e))}function mC(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,De===e&&(pe&n)===n&&((je===4||je===3&&(pe&62914560)===pe&&300>oi()-Uf)&&(ye&2)===0?Io(e,0):hf|=n,Uo===pe&&(Uo=0)),ps(e)}function Bb(e,t){t===0&&(t=wS()),e=Er(e,t),e!==null&&(wc(e,t),ps(e))}function gC(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Bb(e,n)}function _C(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(st(314))}i!==null&&i.delete(t),Bb(e,n)}function vC(e,t){return r0(e,t)}var Po=null,ao=null,qg=!1,mf=!1,Gm=!1,ya=0;function ps(e){e!==ao&&e.next===null&&(ao===null?Po=ao=e:ao=ao.next=e),mf=!0,qg||(qg=!0,xC())}function Uc(e,t){if(!Gm&&mf){Gm=!0;do for(var n=!1,i=Po;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-ci(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Hx(i,a))}else a=pe,a=yf(i,i===De?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Ac(i,a)||(n=!0,Hx(i,a));i=i.next}while(n);Gm=!1}}function yC(){zb()}function zb(){mf=qg=!1;var e=0;ya!==0&&RC()&&(e=ya);for(var t=oi(),n=null,i=Po;i!==null;){var s=i.next,a=Fb(i,t);a===0?(i.next=null,n===null?Po=s:n.next=s,s===null&&(ao=n)):(n=i,(e!==0||(a&3)!==0)&&(mf=!0)),i=s}Xe!==0&&Xe!==5||Uc(e,!1),ya!==0&&(ya=0)}function Fb(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-ci(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=BA(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=De,n=pe,n=yf(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&ym(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Ac(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&ym(i),l0(n)){case 2:case 8:n=TS;break;case 32:n=qh;break;case 268435456:n=ES;break;default:n=qh}return i=Hb.bind(null,e),n=r0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&ym(i),e.callbackPriority=2,e.callbackNode=null,2}function Hb(e,t){if(Xe!==0&&Xe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Pf()&&e.callbackNode!==n)return null;var i=pe;return i=yf(e,e===De?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Rb(e,i,t),Fb(e,oi()),e.callbackNode!=null&&e.callbackNode===n?Hb.bind(null,e):null)}function Hx(e,t){if(Pf())return null;Rb(e,t,!0)}function xC(){NC(function(){(ye&6)!==0?r0(bS,yC):zb()})}function Y0(){if(ya===0){var e=_r;e===0&&(e=sh,sh<<=1,(sh&261888)===0&&(sh=256)),ya=e}return ya}function Gx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Eh(e)}function SC(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Gx((s[jn]||null).action),r=i.submitter;r&&(t=(t=r[jn]||null)?Gx(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Sf("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ya!==0){var l=new FormData(s,r);Mg(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),Mg(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(yh=0;yh<hg.length;yh++)xh=hg[yh],Vx=xh.toLowerCase(),kx=xh[0].toUpperCase()+xh.slice(1),Xi(Vx,"on"+kx);var xh,Vx,kx,yh;Xi(QS,"onAnimationEnd");Xi($S,"onAnimationIteration");Xi(tM,"onAnimationStart");Xi("dblclick","onDoubleClick");Xi("focusin","onFocus");Xi("focusout","onBlur");Xi(Lw,"onTransitionRun");Xi(Uw,"onTransitionStart");Xi(Ow,"onTransitionCancel");Xi(eM,"onTransitionEnd");Do("onMouseEnter",["mouseout","mouseover"]);Do("onMouseLeave",["mouseout","mouseover"]);Do("onPointerEnter",["pointerout","pointerover"]);Do("onPointerLeave",["pointerout","pointerover"]);br("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));br("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));br("onBeforeInput",["compositionend","keypress","textInput","paste"]);br("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));br("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));br("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _c="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),MC=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_c));function Gb(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){Zh(u)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){Zh(u)}s.currentTarget=null,a=l}}}}function ue(e,t){var n=t[By];n===void 0&&(n=t[By]=new Set);var i=e+"__bubble";n.has(i)||(Vb(t,e,2,!1),n.add(i))}function Vm(e,t,n){var i=0;t&&(i|=4),Vb(n,e,i,t)}var Sh="_reactListening"+Math.random().toString(36).slice(2);function Z0(e){if(!e[Sh]){e[Sh]=!0,US.forEach(function(n){n!=="selectionchange"&&(MC.has(n)||Vm(n,!1,e),Vm(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Sh]||(t[Sh]=!0,Vm("selectionchange",!1,t))}}function Vb(e,t,n,i){switch(f1(t)){case 2:var s=pR;break;case 8:s=mR;break;default:s=e_}n=s.bind(null,t,n,e),s=void 0,!og||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function km(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=or(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}GS(function(){var c=a,u=u0(n),p=[];t:{var h=nM.get(e);if(h!==void 0){var f=Sf,_=e;switch(e){case"keypress":if(wh(n)===0)break t;case"keydown":case"keyup":f=lw;break;case"focusin":_="focus",f=Em;break;case"focusout":_="blur",f=Em;break;case"beforeblur":case"afterblur":f=Em;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Wy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=JA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=dw;break;case QS:case $S:case tM:f=$A;break;case eM:f=mw;break;case"scroll":case"scrollend":f=ZA;break;case"wheel":f=_w;break;case"copy":case"cut":case"paste":f=ew;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Yy;break;case"submit":f=hw;break;case"toggle":case"beforetoggle":f=yw}var S=(t&4)!==0,v=!S&&(e==="scroll"||e==="scrollend"),d=S?h!==null?h+"Capture":null:h;S=[];for(var m=c,y;m!==null;){var x=m;if(y=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||y===null||d===null||(x=cc(m,d),x!=null&&S.push(vc(m,x,y))),v)break;m=m.return}0<S.length&&(h=new f(h,_,null,n,u),p.push({event:h,listeners:S}))}}if((t&7)===0){t:{if(f=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",f&&n!==rg&&(_=n.relatedTarget||n.fromElement)&&(or(_)||_[Vo]))break t;(h||f)&&(_=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,h?(f=n.relatedTarget||n.toElement,h=c,f=f?or(f):null,f!==null&&(v=Tc(f),S=f.tag,f!==v||S!==5&&S!==27&&S!==6)&&(f=null)):(h=null,f=c),h!==f&&(S=Wy,x="onMouseLeave",d="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(S=Yy,x="onPointerLeave",d="onPointerEnter",m="pointer"),v=h==null?_:ql(h),y=f==null?_:ql(f),_=new S(x,m+"leave",h,n,u),_.target=v,_.relatedTarget=y,x=null,or(u)===c&&(S=new S(d,m+"enter",f,n,u),S.target=y,S.relatedTarget=v,x=S),v=x,S=h&&f?Zm(h,f,bC):null,h!==null&&Xx(p,_,h,S,!1),f!==null&&v!==null&&Xx(p,v,f,S,!0)))}t:{if(h=c?ql(c):window,f=h.nodeName&&h.nodeName.toLowerCase(),f==="select"||f==="input"&&h.type==="file")var A=jy;else if(Jy(h))if(YS)A=Rw;else{A=ww;var E=Aw}else f=h.nodeName,!f||f.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&c0(c.elementType)&&(A=jy):A=Cw;if(A&&(A=A(e,c))){qS(p,A,n,u);break t}E&&E(e,h,c)}switch(E=c?ql(c):window,e){case"focusin":(Jy(E)||E.contentEditable==="true")&&(ho=E,cg=c,jl=null);break;case"focusout":jl=cg=ho=null;break;case"mousedown":ug=!0;break;case"contextmenu":case"mouseup":case"dragend":ug=!1,ex(p,n,u);break;case"selectionchange":if(Nw)break;case"keydown":case"keyup":ex(p,n,u)}var g;if(d0)t:{switch(e){case"compositionstart":var b="onCompositionStart";break t;case"compositionend":b="onCompositionEnd";break t;case"compositionupdate":b="onCompositionUpdate";break t}b=void 0}else uo?XS(e,n)&&(b="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(kS&&n.locale!=="ko"&&(uo||b!=="onCompositionStart"?b==="onCompositionEnd"&&uo&&(g=VS()):(ma=u,h0="value"in ma?ma.value:ma.textContent,uo=!0)),E=gf(c,b),0<E.length&&(b=new qy(b,e,null,n,u),p.push({event:b,listeners:E}),g?b.data=g:(g=WS(n),g!==null&&(b.data=g)))),(g=Sw?Mw(e,n):bw(e,n))&&(b=gf(c,"onBeforeInput"),0<b.length&&(E=new qy("onBeforeInput","beforeinput",null,n,u),p.push({event:E,listeners:b}),E.data=g)),SC(p,e,c,n,u)}Gb(p,t)})}function vc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function gf(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=cc(e,n),s!=null&&i.unshift(vc(e,s,a)),s=cc(e,t),s!=null&&i.push(vc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function bC(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xx(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=cc(n,a),c!=null&&r.unshift(vc(n,c,l))):s||(c=cc(n,a),c!=null&&r.push(vc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var TC=/\r\n?/g,EC=/\u0000|\uFFFD/g;function Wx(e){return(typeof e=="string"?e:""+e).replace(TC,`
`).replace(EC,"")}function kb(e,t){return t=Wx(t),Wx(e)===t}function Ae(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||No(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&No(e,""+i);else return;break;case"className":oh(e,"class",i);break;case"tabIndex":oh(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":oh(e,n,i);break;case"style":HS(e,i,a);return;case"data":if(t!=="object"){oh(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Eh(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&Ae(e,t,"name",s.name,s,null),Ae(e,t,"formEncType",s.formEncType,s,null),Ae(e,t,"formMethod",s.formMethod,s,null),Ae(e,t,"formTarget",s.formTarget,s,null)):(Ae(e,t,"encType",s.encType,s,null),Ae(e,t,"method",s.method,s,null),Ae(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Eh(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=os);return;case"onScroll":i!=null&&ue("scroll",e);return;case"onScrollEnd":i!=null&&ue("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(st(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(st(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Eh(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ue("beforetoggle",e),ue("toggle",e),Th(e,"popover",i);break;case"xlinkActuate":Ds(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ds(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ds(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ds(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ds(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ds(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ds(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ds(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ds(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Th(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=qA.get(n)||n,Th(e,n,i);else return}_e=!0}function Yg(e,t,n,i,s,a){switch(n){case"style":HS(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(st(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(st(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")No(e,i);else if(typeof i=="number"||typeof i=="bigint")No(e,""+i);else return;break;case"onScroll":i!=null&&ue("scroll",e);return;case"onScrollEnd":i!=null&&ue("scrollend",e);return;case"onClick":i!=null&&(e.onclick=os);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!OS.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[jn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}_e=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Th(e,n,i)}return}_e=!0}function bn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ue("error",e),ue("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(st(137,t));default:Ae(e,t,a,r,n,null)}}s&&Ae(e,t,"srcSet",n.srcSet,n,null),i&&Ae(e,t,"src",n.src,n,null);return;case"input":ue("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":s=u;break;case"type":r=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":a=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(st(137,t));break;default:Ae(e,t,i,u,n,null)}}BS(e,a,o,l,c,r,s,!1);return;case"select":ue("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Ae(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?xo(e,!!i,t,!1):n!=null&&xo(e,!!i,n,!0);return;case"textarea":ue("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(st(91));break;default:Ae(e,t,r,o,n,null)}FS(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Ae(e,t,l,i,n,null));return;case"dialog":ue("beforetoggle",e),ue("toggle",e),ue("cancel",e),ue("close",e);break;case"iframe":case"object":ue("load",e);break;case"video":case"audio":for(i=0;i<_c.length;i++)ue(_c[i],e);break;case"image":ue("error",e),ue("load",e);break;case"details":ue("toggle",e);break;case"embed":case"source":case"link":ue("error",e),ue("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(st(137,t));default:Ae(e,t,c,i,n,null)}return;default:if(c0(t)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&Yg(e,t,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Ae(e,t,o,i,n,null))}var AC={};function wC(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,u=null;for(f in n){var p=n[f];if(n.hasOwnProperty(f)&&p!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(f)||Ae(e,t,f,null,i,p)}}for(var h in i){var f=i[h];if(p=n[h],i.hasOwnProperty(h)&&(f!=null||p!=null))switch(h){case"type":f!==p&&(_e=!0),a=f;break;case"name":f!==p&&(_e=!0),s=f;break;case"checked":f!==p&&(_e=!0),c=f;break;case"defaultChecked":f!==p&&(_e=!0),u=f;break;case"value":f!==p&&(_e=!0),r=f;break;case"defaultValue":f!==p&&(_e=!0),o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(st(137,t));break;default:f!==p&&Ae(e,t,h,f,i,p)}}ag(e,r,o,l,c,u,a,s);return;case"select":f=r=o=h=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":f=l;default:i.hasOwnProperty(a)||Ae(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(_e=!0),h=a;break;case"defaultValue":a!==l&&(_e=!0),o=a;break;case"multiple":a!==l&&(_e=!0),r=a;default:a!==l&&Ae(e,t,s,a,i,l)}t=o,n=r,i=f,h!=null?xo(e,!!n,h,!1):!!i!=!!n&&(t!=null?xo(e,!!n,t,!0):xo(e,!!n,n?[]:"",!1));return;case"textarea":f=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ae(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(_e=!0),h=s;break;case"defaultValue":s!==a&&(_e=!0),f=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(st(91));break;default:s!==a&&Ae(e,t,r,s,i,a)}zS(e,h,f);return;case"option":for(var _ in n)h=n[_],n.hasOwnProperty(_)&&h!=null&&!i.hasOwnProperty(_)&&(_==="selected"?e.selected=!1:Ae(e,t,_,null,i,h));for(l in i)h=i[l],f=n[l],i.hasOwnProperty(l)&&h!==f&&(h!=null||f!=null)&&(l==="selected"?(h!==f&&(_e=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol"):Ae(e,t,l,h,i,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)h=n[S],n.hasOwnProperty(S)&&h!=null&&!i.hasOwnProperty(S)&&Ae(e,t,S,null,i,h);for(c in i)if(h=i[c],f=n[c],i.hasOwnProperty(c)&&h!==f&&(h!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(st(137,t));break;default:Ae(e,t,c,h,i,f)}return;default:if(c0(t)){for(var v in n)h=n[v],n.hasOwnProperty(v)&&h!==void 0&&!i.hasOwnProperty(v)&&Yg(e,t,v,void 0,i,h);for(u in i)h=i[u],f=n[u],!i.hasOwnProperty(u)||h===f||h===void 0&&f===void 0||Yg(e,t,u,h,i,f);return}}for(var d in n)h=n[d],n.hasOwnProperty(d)&&h!=null&&!i.hasOwnProperty(d)&&Ae(e,t,d,null,i,h);for(p in i)h=i[p],f=n[p],!i.hasOwnProperty(p)||h===f||h==null&&f==null||Ae(e,t,p,h,i,f)}function qx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function CC(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&qx(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var u=l.transferSize,p=l.initiatorType;u&&qx(p)&&(l=l.responseEnd,r+=u*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Zg=null,Kg=null;function yc(e){return e.nodeType===9?e:e.ownerDocument}function Yx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Xb(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Wb(e,t,n,i){return n=yc(n).createElement(e),n[yn]=i,n[jn]=t,bn(n,e,t),gn(n),n}function Jg(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Xm=null;function RC(){var e=window.event;return e&&e.type==="popstate"?e===Xm?!1:(Xm=e,!0):(Xm=null,!1)}var K0=typeof setTimeout=="function"?setTimeout:void 0,DC=typeof clearTimeout=="function"?clearTimeout:void 0,Zx=typeof Promise=="function"?Promise:void 0,Kx=typeof requestAnimationFrame=="function"?requestAnimationFrame:K0,NC=typeof queueMicrotask=="function"?queueMicrotask:typeof Zx<"u"?function(e){return Zx.resolve(null).then(e).catch(LC)}:K0;function LC(e){setTimeout(function(){throw e})}function Pa(e){return e==="head"}function Jx(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Go(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")qm(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,qm(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Cc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&qm(e.ownerDocument.body);n=s}while(n);Go(t)}function jx(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function qb(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Yb(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Zb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function jg(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Zb(t,n,e)}function UC(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Zb(t,n,e)}function OC(e){return e.documentElement.clientHeight}function IC(e){this.addEventListener("load",e),this.addEventListener("error",e)}function PC(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var h=c.defaultView,f=h.navigation&&h.navigation.transition,_=c.fonts.status;i();var S=[];if(_==="loaded"&&(OC(c),c.fonts.status==="loading"&&S.push(c.fonts.ready)),_=S.length,e!==null)for(var v=e.suspenseyImages,d=0,m=0;m<v.length;m++){var y=v[m];if(!y.complete){var x=y.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<h.innerHeight&&x.left<h.innerWidth){if(d+=r1(y),d>Hh){S.length=_;break}y=new Promise(IC.bind(y)),S.push(y)}}}if(0<S.length)return h=Promise.race([Promise.all(S),new Promise(function(A){return setTimeout(A,500)})]).then(s,s),(f?Promise.allSettled([f.finished,h]):h).then(a,a);if(s(),f)return f.finished.then(a,a);a()},types:n});c.__reactViewTransition=u;var p=[];return u.ready.then(function(){for(var h=c.documentElement.getAnimations({subtree:!0}),f=0;f<h.length;f++){var _=h[f],S=_.effect,v=S.pseudoElement;if(v!=null&&v.startsWith("::view-transition")){p.push(_),_=S.getKeyframes();for(var d=v=void 0,m=!0,y=0;y<_.length;y++){var x=_[y],A=x.width;if(v===void 0)v=A;else if(v!==A){m=!1;break}if(A=x.height,d===void 0)d=A;else if(d!==A){m=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}m&&v!==void 0&&d!==void 0&&(S.setKeyframes(_),m=getComputedStyle(S.target,S.pseudoElement),m.width!==v||m.height!==d)&&(m=_[0],m.width=v,m.height=d,m=_[_.length-1],m.width=v,m.height=d,S.setKeyframes(_))}}r()},function(h){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&l(h)}finally{i(),s(),r()}}),u.finished.finally(function(){for(var h=0;h<p.length;h++)p[h].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),o()}),u}catch{return i(),s(),r(),null}}function lr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}lr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ne({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};lr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};lr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Kb(e){return{name:e,group:new lr("group",e),imagePair:new lr("image-pair",e),old:new lr("old",e),new:new lr("new",e)}}function fi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Jb(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Bo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),Jn(this._fragmentFiber.child,!1,BC,e,o,i)}this._eventListeners=a}};function BC(e,t,n,i){return ln(e).addEventListener(t,n,i),!1}fi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=Jb(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Bo(s.optionsOrUseCapture),Jn(this._fragmentFiber.child,!1,zC,e,n,s),i.splice(t,1),a!==null&&a()}};function zC(e,t,n,i){return ln(e).removeEventListener(t,n,i),!1}function Bo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Qx(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Jb(e,t,n,i){if(e.length===0)return-1;i=Qx(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&Qx(a.optionsOrUseCapture)===i)return s}return-1}fi.prototype.dispatchEvent=function(e){var t=Mr(this._fragmentFiber);if(t===null)return!0;t=ln(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Bo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Bo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};fi.prototype.focus=function(e){Jn(this._fragmentFiber.child,!0,jb,e,void 0,void 0)};function jb(e,t){return e.tag===6?!1:(e=ln(e),JC(e,t))}fi.prototype.focusLast=function(e){var t=[];Jn(this._fragmentFiber.child,!0,J0,t,void 0,void 0);for(var n=t.length-1;0<=n&&!jb(t[n],e);n--);};function J0(e,t){return t.push(e),!1}fi.prototype.blur=function(){var e=Mr(this._fragmentFiber);e!==null&&(e=ln(e),e=yc(e).activeElement,e!==null&&Jn(this._fragmentFiber.child,!1,FC,e,void 0,void 0))};function FC(e,t){return e.tag===6?!1:(e=ln(e),e===t||e.contains(t)?(t.blur(),!0):!1)}fi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Jn(this._fragmentFiber.child,!1,HC,e,void 0,void 0)};function HC(e,t){return e.tag===6||(e=ln(e),t.observe(e)),!1}fi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Jn(this._fragmentFiber.child,!1,GC,e,void 0,void 0);for(var n=t=0;n<Vi.length;n++){var i=Vi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Vi[t++]=i}Vi.length=t}};function GC(e,t){return e.tag===6||(e=ln(e),t.unobserve(e)),!1}var Vi=[],Wm=!1;function VC(e,t,n){Vi.push({fragmentInstance:e,observer:t,instance:n}),Wm||(Wm=!0,jC(function(){Wm=!1;var i=Vi;Vi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}fi.prototype.getClientRects=function(){var e=[];return Jn(this._fragmentFiber.child,!1,kC,e,void 0,void 0),e};function kC(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=ln(e),t.push.apply(t,e.getClientRects());return!1}fi.prototype.getRootNode=function(e){var t=Mr(this._fragmentFiber);return t===null?this:ln(t).getRootNode(e)};fi.prototype.compareDocumentPosition=function(e){var t=Mr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Jn(this._fragmentFiber.child,!1,J0,n,void 0,void 0);var i=ln(t);if(n.length===0){if(n=i,Ny(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=yS(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=ln(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=ln(n[0]),s=ln(n[n.length-1]);var a=Ny(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||XC(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function XC(e,t,n,i,s){var a=or(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=Mr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=Zm(n,a,Ly),t===null?t=!1:(Jn(t,!0,xA,a,n),a=ro,ro=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=Zm(i,a,Ly),t===null?t=!1:(Jn(t,!0,SA,a,i),a=ro,Ym=ro=null,t=a!==null)),t):!1}function $x(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(st(566));var t=[];Jn(this._fragmentFiber.child,!1,J0,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=yS(this._fragmentFiber);if(i=n?i[1]||i[0]||Mr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=ln(i),$x(e,n);return}if(i=ln(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=ln(s),$x(s,n)):ln(s).scrollIntoView(e),i+=n?-1:1}};function WC(e,t){return e=ln(e),Qb(e,t),!1}function Qb(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function $b(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Bo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Vi.length;o++){var l=Vi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Vi[r++]=l)}Vi.length=r,a.observe(e)}),Qb(e,t))}function qC(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Bo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?VC(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Qg(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Qg(n),xf(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function YC(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Cc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Ni(e.nextSibling),e===null)break}return null}function ZC(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ni(e.nextSibling),e===null))return null;return e}function t1(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ni(e.nextSibling),e===null))return null;return e}function $g(e){return e.data==="$?"||e.data==="$~"}function j0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function KC(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ni(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var t0=null;function tS(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ni(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function eS(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function JC(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function jC(e){Kx(function(){Kx(function(t){return e(t)})})}function e1(e,t,n){switch(t=yc(n),e){case"html":if(e=t.documentElement,!e)throw Error(st(452));return e;case"head":if(e=t.head,!e)throw Error(st(453));return e;case"body":if(e=t.body,!e)throw Error(st(454));return e;default:throw Error(st(451))}}function n1(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&Ae(e,t,i,null,AC,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===os&&(e.onclick=null),xf(e)}function qm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);xf(e)}var Li=new Map,nS=new Set;function xc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Xs=xe.d;xe.d={f:QC,r:$C,D:tR,C:eR,L:nR,m:iR,X:aR,S:sR,M:rR};function QC(){var e=Xs.f(),t=Of();return e||t}function $C(e){var t=ko(e);t!==null&&t.tag===5&&t.type==="form"?HM(t):Xs.r(e)}var Yo=typeof document>"u"?null:document;function i1(e,t,n){var i=Yo;if(i&&typeof t=="string"&&t){var s=Ci(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),nS.has(s)||(nS.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),bn(t,"link",e),gn(t),i.head.appendChild(t)))}}function tR(e){Xs.D(e),i1("dns-prefetch",e,null)}function eR(e,t){Xs.C(e,t),i1("preconnect",e,t)}function nR(e,t,n){Xs.L(e,t,n);var i=Yo;if(i&&e&&t){var s='link[rel="preload"][as="'+Ci(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Ci(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Ci(n.imageSizes)+'"]')):s+='[href="'+Ci(e)+'"]';var a=s;switch(t){case"style":a=zo(e);break;case"script":a=Zo(e)}if(!(Li.has(a)||(e=Ne({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Li.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Oc(a))||t==="script"&&i.querySelector(Ic(a))))){var r=i.createElement("link");bn(r,"link",e),t==="style"&&(r[Yh]=!0,r.onload=r.onerror=function(){LS(r)}),gn(r),i.head.appendChild(r)}}}function iR(e,t){Xs.m(e,t);var n=Yo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Ci(i)+'"][href="'+Ci(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Zo(e)}if(!Li.has(a)&&(e=Ne({rel:"modulepreload",href:e},t),Li.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ic(a)))return}i=n.createElement("link"),bn(i,"link",e),gn(i),n.head.appendChild(i)}}}function sR(e,t,n){Xs.S(e,t,n);var i=Yo;if(i&&e){var s=yo(i).hoistableStyles,a=zo(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Oc(a)))o.loading=5;else{e=Ne({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Li.get(a))&&Q0(e,n);var l=r=i.createElement("link");gn(l),bn(l,"link",e),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,zh(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function aR(e,t){Xs.X(e,t);var n=Yo;if(n&&e){var i=yo(n).hoistableScripts,s=Zo(e),a=i.get(s);a||(a=n.querySelector(Ic(s)),a||(e=Ne({src:e,async:!0},t),(t=Li.get(s))&&$0(e,t),a=n.createElement("script"),gn(a),bn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function rR(e,t){Xs.M(e,t);var n=Yo;if(n&&e){var i=yo(n).hoistableScripts,s=Zo(e),a=i.get(s);a||(a=n.querySelector(Ic(s)),a||(e=Ne({src:e,async:!0,type:"module"},t),(t=Li.get(s))&&$0(e,t),a=n.createElement("script"),gn(a),bn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function iS(e,t,n,i){var s=(s=xa.current)?xc(s):null;if(!s)throw Error(st(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=zo(n.href),t=yo(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=zo(n.href);var a=yo(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Oc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Li.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Li.set(e,a)),oR(s,e,a,r.state))),t&&i===null)throw Error(st(528,""));return r}if(t&&i!==null)throw Error(st(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Zo(n),t=yo(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(st(444,e))}}function zo(e){return'href="'+Ci(e)+'"'}function Oc(e){return'link[rel="stylesheet"]['+e+"]"}function s1(e){return Ne({},e,{"data-precedence":e.precedence,precedence:null})}function oR(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Yh]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Yh]=!0,t.onload=t.onerror=LS.bind(null,t),bn(t,"link",n),gn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Zo(e){return'[src="'+Ci(e)+'"]'}function Ic(e){return"script[async]"+e}function sS(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ci(n.href)+'"]');if(i)return t.instance=i,gn(i),i;var s=Ne({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),gn(i),bn(i,"style",s),zh(i,n.precedence,e),t.instance=i;case"stylesheet":s=zo(n.href);var a=e.querySelector(Oc(s));if(a)return t.state.loading|=4,t.instance=a,gn(a),a;i=s1(n),(s=Li.get(s))&&Q0(i,s),a=(e.ownerDocument||e).createElement("link"),gn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),bn(a,"link",i),t.state.loading|=4,zh(a,n.precedence,e),t.instance=a;case"script":return a=Zo(n.src),(s=e.querySelector(Ic(a)))?(t.instance=s,gn(s),s):(i=n,(s=Li.get(a))&&(i=Ne({},n),$0(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),gn(s),bn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(st(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,zh(i,n.precedence,e));return t.instance}function zh(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Q0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function $0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Fh=null;function aS(e,t,n){if(Fh===null){var i=new Map,s=Fh=new Map;s.set(n,i)}else s=Fh,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Cc]||a[yn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function e0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function lR(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function rS(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function a1(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function r1(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function oS(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=r1(t),e.suspenseyImages.push(t)),e=hR.bind(e),t.decode().then(e,e))}function cR(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=zo(i.href),a=t.querySelector(Oc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Sc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,gn(a);return}a=t.ownerDocument||t,i=s1(i),(s=Li.get(s))&&Q0(i,s),a=a.createElement("link"),gn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),bn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Sc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Hh=0;function uR(e,t){return e.stylesheets&&e.count===0&&Gh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Gh(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&Hh===0&&(Hh=62500*CC());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Gh(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>Hh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function o1(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Gh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Sc(){this.count--,o1(this)}function hR(){this.imgCount--,o1(this)}var _f=null;function Gh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,_f=new Map,t.forEach(fR,e),_f=null,Sc.call(e))}function fR(e,t){if(!(t.state.loading&4)){var n=_f.get(e);if(n)var i=n.get(null);else{n=new Map,_f.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Sc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Fo={$$typeof:rs,Provider:null,Consumer:null,_currentValue:cr,_currentValue2:cr,_threadCount:0};function dR(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xm(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xm(0),this.hiddenUpdates=xm(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function l1(e,t,n,i,s,a,r,o,l,c,u,p){return e=new dR(e,t,n,r,l,c,u,p,o),t=1,a===!0&&(t|=24),a=Zn(3,null,null,t),e.current=a,a.stateNode=e,t=y0(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},M0(a),e}function c1(e){return e?(e=mo,e):mo}function u1(e,t,n,i,s,a){s=c1(s),i.context===null?i.context=s:i.pendingContext=s,i=Ma(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=ba(e,i,t),n!==null&&(Kn(n,e,t),$l(n,e,t))}function lS(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function t_(e,t){lS(e,t),(e=e.alternate)&&lS(e,t)}function h1(e){if(e.tag===13||e.tag===31){var t=Er(e,67108864);t!==null&&Kn(t,e,67108864),t_(e,67108864)}}function cS(e){if(e.tag===13||e.tag===31){var t=ui();t=o0(t);var n=Er(e,t);n!==null&&Kn(n,e,t),t_(e,t)}}var Ho=!0;function pR(e,t,n,i){var s=Kt.T;Kt.T=null;var a=xe.p;try{xe.p=2,e_(e,t,n,i)}finally{xe.p=a,Kt.T=s}}function mR(e,t,n,i){var s=Kt.T;Kt.T=null;var a=xe.p;try{xe.p=8,e_(e,t,n,i)}finally{xe.p=a,Kt.T=s}}function e_(e,t,n,i){if(Ho){var s=n0(i);if(s===null)km(e,t,i,vf,n),uS(e,i);else if(_R(s,e,t,n,i))i.stopPropagation();else if(uS(e,i),t&4&&-1<gR.indexOf(e)){for(;s!==null;){var a=ko(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=sr(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-ci(r);o.entanglements[1]|=l,r&=~l}ps(a),(ye&6)===0&&(ff=oi()+500,Uc(0,!1))}}break;case 31:case 13:o=Er(a,2),o!==null&&Kn(o,a,2),Of(),t_(a,2)}if(a=n0(i),a===null&&km(e,t,i,vf,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else km(e,t,i,null,n)}}function n0(e){return e=u0(e),n_(e)}var vf=null;function n_(e){if(vf=null,e=or(e),e!==null){var t=Tc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=gS(t),e!==null)return e;e=null}else if(n===31){if(e=_S(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return vf=e,null}function f1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(DA()){case bS:return 2;case TS:return 8;case qh:case NA:return 32;case ES:return 268435456;default:return 32}default:return 32}}var i0=!1,wa=null,Ca=null,Ra=null,Mc=new Map,bc=new Map,da=[],gR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function uS(e,t){switch(e){case"focusin":case"focusout":wa=null;break;case"dragenter":case"dragleave":Ca=null;break;case"mouseover":case"mouseout":Ra=null;break;case"pointerover":case"pointerout":Mc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":bc.delete(t.pointerId)}}function Vl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=ko(t),t!==null&&h1(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function _R(e,t,n,i,s){switch(t){case"focusin":return wa=Vl(wa,e,t,n,i,s),!0;case"dragenter":return Ca=Vl(Ca,e,t,n,i,s),!0;case"mouseover":return Ra=Vl(Ra,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return Mc.set(a,Vl(Mc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,bc.set(a,Vl(bc.get(a)||null,e,t,n,i,s)),!0}return!1}function d1(e){var t=or(e.target);if(t!==null){var n=Tc(t);if(n!==null){if(t=n.tag,t===13){if(t=gS(n),t!==null){e.blockedOn=t,Py(e.priority,function(){cS(n)});return}}else if(t===31){if(t=_S(n),t!==null){e.blockedOn=t,Py(e.priority,function(){cS(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Vh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);rg=i,n.target.dispatchEvent(i),rg=null}else return t=ko(n),t!==null&&h1(t),e.blockedOn=n,!1;t.shift()}return!0}function hS(e,t,n){Vh(e)&&n.delete(t)}function vR(){i0=!1,wa!==null&&Vh(wa)&&(wa=null),Ca!==null&&Vh(Ca)&&(Ca=null),Ra!==null&&Vh(Ra)&&(Ra=null),Mc.forEach(hS),bc.forEach(hS)}function Mh(e,t){e.blockedOn===t&&(e.blockedOn=null,i0||(i0=!0,cn.unstable_scheduleCallback(cn.unstable_NormalPriority,vR)))}var bh=null;function fS(e){bh!==e&&(bh=e,cn.unstable_scheduleCallback(cn.unstable_NormalPriority,function(){bh===e&&(bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(n_(i||n)===null)continue;break}var a=ko(n);a!==null&&(e.splice(t,3),t-=3,Mg(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Go(e){function t(l){return Mh(l,e)}wa!==null&&Mh(wa,e),Ca!==null&&Mh(Ca,e),Ra!==null&&Mh(Ra,e),Mc.forEach(t),bc.forEach(t);for(var n=0;n<da.length;n++){var i=da[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<da.length&&(n=da[0],n.blockedOn===null);)d1(n),n.blockedOn===null&&da.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[jn]||null;if(typeof a=="function")r||fS(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[jn]||null)o=r.formAction;else if(n_(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),fS(n)}}}function p1(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function i_(e){this._internalRoot=e}Bf.prototype.render=i_.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(st(409));var n=t.current,i=ui();u1(n,i,e,t,null,null)};Bf.prototype.unmount=i_.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;u1(e.current,2,null,e,null,null),Of(),t[Vo]=null}};function Bf(e){this._internalRoot=e}Bf.prototype.unstable_scheduleHydration=function(e){if(e){var t=NS();e={blockedOn:null,target:e,priority:t};for(var n=0;n<da.length&&t!==0&&t<da[n].priority;n++);da.splice(n,0,e),n===0&&d1(e)}};var dS=pS.version;if(dS!=="19.3.1")throw Error(st(527,dS,"19.3.1"));xe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(st(188)):(e=Object.keys(e).join(","),Error(st(268,e)));return e=yA(t),e=e!==null?vS(e):null,e=e===null?null:e.stateNode,e};var yR={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Kt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(kl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!kl.isDisabled&&kl.supportsFiber))try{Ec=kl.inject(yR),li=kl}catch{}var kl;zf.createRoot=function(e,t){if(!mS(e))throw Error(st(299));var n=!1,i="",s=ZM,a=KM,r=JM;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=l1(e,1,!1,null,null,n,i,null,s,a,r,p1),e[Vo]=t.current,Z0(e),new i_(t)};zf.hydrateRoot=function(e,t,n){if(!mS(e))throw Error(st(299));var i=!1,s="",a=ZM,r=KM,o=JM,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=l1(e,1,!0,t,n??null,i,s,l,a,r,o,p1),t.context=c1(null),n=t.current,i=ui(),i=o0(i),s=Ma(i),s.callback=null,ba(n,s,i),n=i,t.current.lanes=n,wc(t,n),ps(t),e[Vo]=t.current,Z0(e),new Bf(t)};zf.version="19.3.1"});var v1=aa((lO,_1)=>{"use strict";function g1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g1)}catch(e){console.error(e)}}g1(),_1.exports=m1()});var et=jv(Qu(),1),PE=jv(v1(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ya={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Za={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sT=0,k_=1,aT=2;var Ru=1,rT=2,bl=3,Ka=0,En=1,Ts=2,Fr=0,Tl=1,X_=2,W_=3,q_=4,oT=5;var Hr=100,lT=101,cT=102,uT=103,hT=104,fT=200,dT=201,pT=202,mT=203,Y_=204,Z_=205,gT=206,_T=207,vT=208,yT=209,xT=210,ST=211,MT=212,bT=213,TT=214,_d=0,vd=1,yd=2,ul=3,xd=4,Sd=5,Md=6,bd=7,$d=0,ET=1,AT=2,Es=0,K_=1,J_=2,j_=3,Du=4,Q_=5,$_=6,tv=7;var ev=300,ta=301,Ja=302,Nu=303,Lu=304,Td=1e3,_s=1001,Ed=1002,qe=1003,tp=1004;var nv=1005;var Vn=1006,wT=1007;var Gr=1008;var ti=1009,iv=1010,sv=1011,El=1012,ep=1013,Ji=1014,Si=1015,ji=1016,np=1017,ip=1018,Vr=1020,av=35902,rv=35899,ov=1021,lv=1022,Qi=1023,ys=1026,As=1027,sp=1028,ap=1029,ja=1030,rp=1031;var op=1033,Uu=33776,Ou=33777,Iu=33778,Pu=33779,lp=35840,cp=35841,up=35842,hp=35843,fp=36196,dp=37492,pp=37496,mp=37488,gp=37489,Bu=37490,_p=37491,vp=37808,yp=37809,xp=37810,Sp=37811,Mp=37812,bp=37813,Tp=37814,Ep=37815,Ap=37816,wp=37817,Cp=37818,Rp=37819,Dp=37820,Np=37821,Lp=36492,Up=36494,Op=36495,Ip=36283,Pp=36284,zu=36285,Bp=36286;var Zc=2300,Ad=2301,md=2302,D_=2303,N_=2400,L_=2401,U_=2402;var CT=3200;var Fu=0,RT=1,ea="",Gn="srgb",Kc="srgb-linear",Jc="linear",be="srgb";var gd=7680;var DT=519,NT=512,LT=513,UT=514,cv=515,OT=516,IT=517,uv=518,hv=519,PT=35044;var fv="300 es",Oi=2e3,hl=2001;function xR(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var SR={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(SR.Float16Array=Float16Array);function MR(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function jc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function BT(){let e=jc("canvas");return e.style.display="block",e}var y1={},fl=null;function dv(...e){let t="THREE."+e.shift();fl?fl("log",t,...e):console.log(t,...e)}function zT(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Wt(...e){e=zT(e);let t="THREE."+e.shift();if(fl)fl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Xt(...e){e=zT(e);let t="THREE."+e.shift();if(fl)fl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vs(...e){let t=e.join(" ");t in y1||(y1[t]=!0,Wt(...e))}function FT(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var HT={[_d]:_d,[yd]:Md,[xd]:xd,[ul]:Sd,[vd]:vd,[Md]:yd,[bd]:bd,[Sd]:ul},Ki=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],x1=1234567,Xc=Math.PI/180,dl=180/Math.PI;function kr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[e&255]+Nn[e>>8&255]+Nn[e>>16&255]+Nn[e>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[n&63|128]+Nn[n>>8&255]+"-"+Nn[n>>16&255]+Nn[n>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function se(e,t,n){return Math.max(t,Math.min(n,e))}function pv(e,t){return(e%t+t)%t}function bR(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function TR(e,t,n){return e!==t?(n-e)/(t-e):0}function Wc(e,t,n){return(1-n)*e+n*t}function ER(e,t,n,i){return Wc(e,t,1-Math.exp(-n*i))}function AR(e,t=1){return t-Math.abs(pv(e,t*2)-t)}function wR(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function CR(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function RR(e,t){return e+Math.floor(Math.random()*(t-e+1))}function DR(e,t){return e+Math.random()*(t-e)}function NR(e){return e*(.5-Math.random())}function LR(e){e!==void 0&&(x1=e);let t=x1+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function UR(e){return e*Xc}function OR(e){return e*dl}function IR(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function PR(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Hu(e){return Math.pow(2,Math.floor(Math.log2(e)))}function BR(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),u=r((t+i)/2),p=a((t-i)/2),h=r((t-i)/2),f=a((i-t)/2),_=r((i-t)/2);switch(s){case"XYX":e.set(o*u,l*p,l*h,o*c);break;case"YZY":e.set(l*h,o*u,l*p,o*c);break;case"ZXZ":e.set(l*p,l*h,o*u,o*c);break;case"XZX":e.set(o*u,l*_,l*f,o*c);break;case"YXY":e.set(l*f,o*u,l*_,o*c);break;case"ZYZ":e.set(l*_,l*f,o*u,o*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mv(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function GT(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=mv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function VT(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=mv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Gu={DEG2RAD:Xc,RAD2DEG:dl,generateUUID:kr,clamp:se,euclideanModulo:pv,mapLinear:bR,inverseLerp:TR,lerp:Wc,damp:ER,pingpong:AR,smoothstep:wR,smootherstep:CR,randInt:RR,randFloat:DR,randFloatSpread:NR,seededRandom:LR,degToRad:UR,radToDeg:OR,isPowerOfTwo:IR,ceilPowerOfTwo:PR,floorPowerOfTwo:Hu,setQuaternionFromProperEuler:BR,normalize:VT,denormalize:GT},dt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],h=a[r+0],f=a[r+1],_=a[r+2],S=a[r+3];if(p!==S||l!==h||c!==f||u!==_){let v=l*h+c*f+u*_+p*S;v<0&&(h=-h,f=-f,_=-_,S=-S,v=-v);let d=1-o;if(v<.9995){let m=Math.acos(v),y=Math.sin(m);d=Math.sin(d*m)/y,o=Math.sin(o*m)/y,l=l*d+h*o,c=c*d+f*o,u=u*d+_*o,p=p*d+S*o}else{l=l*d+h*o,c=c*d+f*o,u=u*d+_*o,p=p*d+S*o;let m=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=m,c*=m,u*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=a[r],h=a[r+1],f=a[r+2],_=a[r+3];return t[n]=o*_+u*p+l*f-c*h,t[n+1]=l*_+u*h+c*p-o*f,t[n+2]=c*_+u*f+o*h-l*p,t[n+3]=u*_-o*p-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(a/2),h=l(i/2),f=l(s/2),_=l(a/2);switch(r){case"XYZ":this._x=h*u*p+c*f*_,this._y=c*f*p-h*u*_,this._z=c*u*_+h*f*p,this._w=c*u*p-h*f*_;break;case"YXZ":this._x=h*u*p+c*f*_,this._y=c*f*p-h*u*_,this._z=c*u*_-h*f*p,this._w=c*u*p+h*f*_;break;case"ZXY":this._x=h*u*p-c*f*_,this._y=c*f*p+h*u*_,this._z=c*u*_+h*f*p,this._w=c*u*p-h*f*_;break;case"ZYX":this._x=h*u*p-c*f*_,this._y=c*f*p+h*u*_,this._z=c*u*_-h*f*p,this._w=c*u*p+h*f*_;break;case"YZX":this._x=h*u*p+c*f*_,this._y=c*f*p+h*u*_,this._z=c*u*_-h*f*p,this._w=c*u*p-h*f*_;break;case"XZY":this._x=h*u*p-c*f*_,this._y=c*f*p-h*u*_,this._z=c*u*_+h*f*p,this._w=c*u*p+h*f*_;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],u=n[6],p=n[10],h=i+o+p;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(u-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(S1.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(S1.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),u=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*u,this.y=i+l*u+o*c-a*p,this.z=s+l*p+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this.z=se(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this.z=se(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return s_.copy(this).projectOnVector(t),this.sub(s_)}reflect(t){return this.sub(s_.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},s_=new I,S1=new _i,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],h=i[2],f=i[5],_=i[8],S=s[0],v=s[3],d=s[6],m=s[1],y=s[4],x=s[7],A=s[2],E=s[5],g=s[8];return a[0]=r*S+o*m+l*A,a[3]=r*v+o*y+l*E,a[6]=r*d+o*x+l*g,a[1]=c*S+u*m+p*A,a[4]=c*v+u*y+p*E,a[7]=c*d+u*x+p*g,a[2]=h*S+f*m+_*A,a[5]=h*v+f*y+_*E,a[8]=h*d+f*x+_*g,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*r*u-n*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*r-o*c,h=o*l-u*a,f=c*a-r*l,_=n*p+i*h+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=p*S,t[1]=(s*c-u*i)*S,t[2]=(o*i-s*r)*S,t[3]=h*S,t[4]=(u*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=f*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(a_.makeScale(t,n)),this}rotate(t){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(a_.makeRotation(-t)),this}translate(t,n){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(a_.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},a_=new jt,M1=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b1=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zR(){let e={enabled:!0,workingColorSpace:Kc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===be&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===be&&(s.r=cl(s.r),s.g=cl(s.g),s.b=cl(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ea?Jc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Kc]:{primaries:t,whitePoint:i,transfer:Jc,toXYZ:M1,fromXYZ:b1,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:t,whitePoint:i,transfer:be,toXYZ:M1,fromXYZ:b1,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),e}var me=zR();function js(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function cl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ko,wd=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ko===void 0&&(Ko=jc("canvas")),Ko.width=t.width,Ko.height=t.height;let s=Ko.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ko}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=jc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=js(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(js(n[i]/255)*255):n[i]=js(n[i]);return{data:n,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},FR=0,pl=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:FR++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(r_(s[r].image)):a.push(r_(s[r]))}else a=r_(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function r_(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?wd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var HR=0,o_=new I,kn=class e extends Ki{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=_s,s=_s,a=Vn,r=Gr,o=Qi,l=ti,c=e.DEFAULT_ANISOTROPY,u=ea){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:HR++}),this.uuid=kr(),this.name="",this.source=new pl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(o_).x}get height(){return this.source.getSize(o_).y}get depth(){return this.source.getSize(o_).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Wt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Wt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ev)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Td:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case Ed:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Td:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case Ed:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=ev;kn.DEFAULT_ANISOTROPY=1;var ze=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let n=se(t.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],u=l[4],p=l[8],h=l[1],f=l[5],_=l[9],S=l[2],v=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-S)<.01&&Math.abs(_-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+S)<.1&&Math.abs(_+v)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,x=(f+1)/2,A=(d+1)/2,E=(u+h)/4,g=(p+S)/4,b=(_+v)/4;return y>x&&y>A?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=E/i,a=g/i):x>A?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=E/s,a=b/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=g/a,s=b/a),this.set(i,s,a,n),this}let m=Math.sqrt((v-_)*(v-_)+(p-S)*(p-S)+(h-u)*(h-u));return Math.abs(m)<.001&&(m=1),this.x=(v-_)/m,this.y=(p-S)/m,this.z=(h-u)/m,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this.z=se(this.z,t.z,n.z),this.w=se(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this.z=se(this.z,t,n),this.w=se(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cd=class extends Ki{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ze(0,0,t,n),this.scissorTest=!1,this.viewport=new ze(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new kn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new pl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Cd{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Qc=class extends kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rd=class extends kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Te=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,a,r,o,l,c,u,p,h,f,_,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,u,p,h,f,_,S,v)}set(t,n,i,s,a,r,o,l,c,u,p,h,f,_,S,v){let d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=a,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=p,d[14]=h,d[3]=f,d[7]=_,d[11]=S,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Jo.setFromMatrixColumn(t,0).length(),a=1/Jo.setFromMatrixColumn(t,1).length(),r=1/Jo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let h=r*u,f=r*p,_=o*u,S=o*p;n[0]=l*u,n[4]=-l*p,n[8]=c,n[1]=f+_*c,n[5]=h-S*c,n[9]=-o*l,n[2]=S-h*c,n[6]=_+f*c,n[10]=r*l}else if(t.order==="YXZ"){let h=l*u,f=l*p,_=c*u,S=c*p;n[0]=h+S*o,n[4]=_*o-f,n[8]=r*c,n[1]=r*p,n[5]=r*u,n[9]=-o,n[2]=f*o-_,n[6]=S+h*o,n[10]=r*l}else if(t.order==="ZXY"){let h=l*u,f=l*p,_=c*u,S=c*p;n[0]=h-S*o,n[4]=-r*p,n[8]=_+f*o,n[1]=f+_*o,n[5]=r*u,n[9]=S-h*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let h=r*u,f=r*p,_=o*u,S=o*p;n[0]=l*u,n[4]=_*c-f,n[8]=h*c+S,n[1]=l*p,n[5]=S*c+h,n[9]=f*c-_,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let h=r*l,f=r*c,_=o*l,S=o*c;n[0]=l*u,n[4]=S-h*p,n[8]=_*p+f,n[1]=p,n[5]=r*u,n[9]=-o*u,n[2]=-c*u,n[6]=f*p+_,n[10]=h-S*p}else if(t.order==="XZY"){let h=r*l,f=r*c,_=o*l,S=o*c;n[0]=l*u,n[4]=-p,n[8]=c*u,n[1]=h*p+S,n[5]=r*u,n[9]=f*p-_,n[2]=_*p-f,n[6]=o*u,n[10]=S*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(GR,t,VR)}lookAt(t,n,i){let s=this.elements;return di.subVectors(t,n),di.lengthSq()===0&&(di.z=1),di.normalize(),Ba.crossVectors(i,di),Ba.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Ba.crossVectors(i,di)),Ba.normalize(),Ff.crossVectors(di,Ba),s[0]=Ba.x,s[4]=Ff.x,s[8]=di.x,s[1]=Ba.y,s[5]=Ff.y,s[9]=di.y,s[2]=Ba.z,s[6]=Ff.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],h=i[9],f=i[13],_=i[2],S=i[6],v=i[10],d=i[14],m=i[3],y=i[7],x=i[11],A=i[15],E=s[0],g=s[4],b=s[8],D=s[12],C=s[1],O=s[5],B=s[9],U=s[13],z=s[2],G=s[6],J=s[10],X=s[14],at=s[3],Y=s[7],rt=s[11],k=s[15];return a[0]=r*E+o*C+l*z+c*at,a[4]=r*g+o*O+l*G+c*Y,a[8]=r*b+o*B+l*J+c*rt,a[12]=r*D+o*U+l*X+c*k,a[1]=u*E+p*C+h*z+f*at,a[5]=u*g+p*O+h*G+f*Y,a[9]=u*b+p*B+h*J+f*rt,a[13]=u*D+p*U+h*X+f*k,a[2]=_*E+S*C+v*z+d*at,a[6]=_*g+S*O+v*G+d*Y,a[10]=_*b+S*B+v*J+d*rt,a[14]=_*D+S*U+v*X+d*k,a[3]=m*E+y*C+x*z+A*at,a[7]=m*g+y*O+x*G+A*Y,a[11]=m*b+y*B+x*J+A*rt,a[15]=m*D+y*U+x*X+A*k,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],h=t[10],f=t[14],_=t[3],S=t[7],v=t[11],d=t[15],m=l*f-c*h,y=o*f-c*p,x=o*h-l*p,A=r*f-c*u,E=r*h-l*u,g=r*p-o*u;return n*(S*m-v*y+d*x)-i*(_*m-v*A+d*E)+s*(_*y-S*A+d*g)-a*(_*x-S*E+v*g)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return n*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],h=t[10],f=t[11],_=t[12],S=t[13],v=t[14],d=t[15],m=n*o-i*r,y=n*l-s*r,x=n*c-a*r,A=i*l-s*o,E=i*c-a*o,g=s*c-a*l,b=u*S-p*_,D=u*v-h*_,C=u*d-f*_,O=p*v-h*S,B=p*d-f*S,U=h*d-f*v,z=m*U-y*B+x*O+A*C-E*D+g*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return t[0]=(o*U-l*B+c*O)*G,t[1]=(s*B-i*U-a*O)*G,t[2]=(S*g-v*E+d*A)*G,t[3]=(h*E-p*g-f*A)*G,t[4]=(l*C-r*U-c*D)*G,t[5]=(n*U-s*C+a*D)*G,t[6]=(v*x-_*g-d*y)*G,t[7]=(u*g-h*x+f*y)*G,t[8]=(r*B-o*C+c*b)*G,t[9]=(i*C-n*B-a*b)*G,t[10]=(_*E-S*x+d*m)*G,t[11]=(p*x-u*E-f*m)*G,t[12]=(o*D-r*O-l*b)*G,t[13]=(n*O-i*D+s*b)*G,t[14]=(S*y-_*A-v*m)*G,t[15]=(u*A-p*y+h*m)*G,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,u=r+r,p=o+o,h=a*c,f=a*u,_=a*p,S=r*u,v=r*p,d=o*p,m=l*c,y=l*u,x=l*p,A=i.x,E=i.y,g=i.z;return s[0]=(1-(S+d))*A,s[1]=(f+x)*A,s[2]=(_-y)*A,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(h+d))*E,s[6]=(v+m)*E,s[7]=0,s[8]=(_+y)*g,s[9]=(v-m)*g,s[10]=(1-(h+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Jo.set(s[0],s[1],s[2]).length(),o=Jo.set(s[4],s[5],s[6]).length(),l=Jo.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Wi.copy(this);let c=1/r,u=1/o,p=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=p,Wi.elements[9]*=p,Wi.elements[10]*=p,n.setFromRotationMatrix(Wi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Oi,l=!1){let c=this.elements,u=2*a/(n-t),p=2*a/(i-s),h=(n+t)/(n-t),f=(i+s)/(i-s),_,S;if(l)_=a/(r-a),S=r*a/(r-a);else if(o===Oi)_=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===hl)_=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Oi,l=!1){let c=this.elements,u=2/(n-t),p=2/(i-s),h=-(n+t)/(n-t),f=-(i+s)/(i-s),_,S;if(l)_=1/(r-a),S=r/(r-a);else if(o===Oi)_=-2/(r-a),S=-(r+a)/(r-a);else if(o===hl)_=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Jo=new I,Wi=new Te,GR=new I(0,0,0),VR=new I(1,1,1),Ba=new I,Ff=new I,di=new I,T1=new Te,E1=new _i,xs=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return T1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(T1,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return E1.setFromEuler(this),this.setFromQuaternion(E1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var ml=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kR=0,A1=new I,jo=new _i,Ws=new Te,Hf=new I,Pc=new I,XR=new I,WR=new _i,w1=new I(1,0,0),C1=new I(0,1,0),R1=new I(0,0,1),D1={type:"added"},qR={type:"removed"},Qo={type:"childadded",child:null},l_={type:"childremoved",child:null},c_=!0,u_=!0,Un=class e extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kR++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new xs,i=new _i,s=new I(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new jt}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=c_,this.matrixWorldAutoUpdate=u_,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return jo.setFromAxisAngle(t,n),this.quaternion.multiply(jo),this}rotateOnWorldAxis(t,n){return jo.setFromAxisAngle(t,n),this.quaternion.premultiply(jo),this}rotateX(t){return this.rotateOnAxis(w1,t)}rotateY(t){return this.rotateOnAxis(C1,t)}rotateZ(t){return this.rotateOnAxis(R1,t)}translateOnAxis(t,n){return A1.copy(t).applyQuaternion(this.quaternion),this.position.add(A1.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(w1,t)}translateY(t){return this.translateOnAxis(C1,t)}translateZ(t){return this.translateOnAxis(R1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ws.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Hf.copy(t):Hf.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ws.lookAt(Pc,Hf,this.up):Ws.lookAt(Hf,Pc,this.up),this.quaternion.setFromRotationMatrix(Ws),s&&(Ws.extractRotation(s.matrixWorld),jo.setFromRotationMatrix(Ws),this.quaternion.premultiply(jo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(D1),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(qR),l_.child=t,this.dispatchEvent(l_),l_.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(D1),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pc,t,XR),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pc,WR,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),p=r(t.shapes),h=r(t.skeletons),f=r(t.animations),_=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),c_}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),c_=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),u_}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),u_=t}};Un.DEFAULT_UP=new I(0,1,0);var Js=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},YR={type:"move"},gl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Js,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Js,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Js,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let v=n.getJointPose(S,i),d=this._getHandJoint(c,S);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),f=.02,_=.005;c.inputState.pinching&&h>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(YR)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Js;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},kT={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function h_(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var le=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=me.workingColorSpace){return this.r=t,this.g=n,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=me.workingColorSpace){if(t=pv(t,1),n=se(n,0,1),i=se(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=h_(r,a,t+1/3),this.g=h_(r,a,t),this.b=h_(r,a,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,n=Gn){function i(a){a!==void 0&&parseFloat(a)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Gn){let i=kT[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}copyLinearToSRGB(t){return this.r=cl(t.r),this.g=cl(t.g),this.b=cl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return me.workingToColorSpace(Ln.copy(this),t),Math.round(se(Ln.r*255,0,255))*65536+Math.round(se(Ln.g*255,0,255))*256+Math.round(se(Ln.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=me.workingColorSpace){me.workingToColorSpace(Ln.copy(this),n);let i=Ln.r,s=Ln.g,a=Ln.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=u<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=me.workingColorSpace){return me.workingToColorSpace(Ln.copy(this),n),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Gn){me.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,i=Ln.g,s=Ln.b;return t!==Gn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+n,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(qi),t.getHSL(wr),qi.s===0&&(qi.h=wr.h),wr.s===0&&(wr.h=qi.h);let i=Wc(qi.h,wr.h,n),s=Wc(qi.s,wr.s,n),a=Wc(qi.l,wr.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new le;le.NAMES=kT;var Ur=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Yi=new I,qs=new I,f_=new I,Ys=new I,$o=new I,tl=new I,N1=new I,d_=new I,p_=new I,m_=new I,g_=new ze,__=new ze,v_=new ze,$c=class e{constructor(t=new I,n=new I,i=new I){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Yi.subVectors(t,n),s.cross(Yi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Yi.subVectors(s,n),qs.subVectors(i,n),f_.subVectors(t,n);let r=Yi.dot(Yi),o=Yi.dot(qs),l=Yi.dot(f_),c=qs.dot(qs),u=qs.dot(f_),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let h=1/p,f=(c*l-o*u)*h,_=(r*u-o*l)*h;return a.set(1-f-_,_,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ys)===null?!1:Ys.x>=0&&Ys.y>=0&&Ys.x+Ys.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ys.x),l.addScaledVector(r,Ys.y),l.addScaledVector(o,Ys.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return g_.setScalar(0),__.setScalar(0),v_.setScalar(0),g_.fromBufferAttribute(t,n),__.fromBufferAttribute(t,i),v_.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(g_,a.x),r.addScaledVector(__,a.y),r.addScaledVector(v_,a.z),r}static isFrontFacing(t,n,i,s){return Yi.subVectors(i,n),qs.subVectors(t,n),Yi.cross(qs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),qs.subVectors(this.a,this.b),Yi.cross(qs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;$o.subVectors(s,i),tl.subVectors(a,i),d_.subVectors(t,i);let l=$o.dot(d_),c=tl.dot(d_);if(l<=0&&c<=0)return n.copy(i);p_.subVectors(t,s);let u=$o.dot(p_),p=tl.dot(p_);if(u>=0&&p<=u)return n.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),n.copy(i).addScaledVector($o,r);m_.subVectors(t,a);let f=$o.dot(m_),_=tl.dot(m_);if(_>=0&&f<=_)return n.copy(a);let S=f*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(tl,o);let v=u*_-f*p;if(v<=0&&p-u>=0&&f-_>=0)return N1.subVectors(a,s),o=(p-u)/(p-u+(f-_)),n.copy(s).addScaledVector(N1,o);let d=1/(v+S+h);return r=S*d,o=h*d,n.copy(i).addScaledVector($o,r).addScaledVector(tl,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Zi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Zi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Zi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Zi):Zi.fromBufferAttribute(a,r),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gf.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gf.copy(i.boundingBox)),Gf.applyMatrix4(t.matrixWorld),this.union(Gf)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Bc),Vf.subVectors(this.max,Bc),el.subVectors(t.a,Bc),nl.subVectors(t.b,Bc),il.subVectors(t.c,Bc),!y_(ZR,el,nl,il,Vf)))return!1;za.subVectors(nl,el),Fa.subVectors(il,nl),Cr.subVectors(el,il);let n=[0,-za.z,za.y,0,-Fa.z,Fa.y,0,-Cr.z,Cr.y,za.z,0,-za.x,Fa.z,0,-Fa.x,Cr.z,0,-Cr.x,-za.y,za.x,0,-Fa.y,Fa.x,0,-Cr.y,Cr.x,0];return y_(n,el,nl,il,Vf)?(kf.crossVectors(za,Fa),n=[kf.x,kf.y,kf.z],y_(n,el,nl,il,Vf)):!1}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zs=[new I,new I,new I,new I,new I,new I,new I,new I],Zi=new I,Gf=new Ii,el=new I,nl=new I,il=new I,za=new I,Fa=new I,Cr=new I,Bc=new I,Vf=new I,kf=new I,Rr=new I,ZR=[1,0,0,0,1,0,0,0,1];function y_(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Rr.fromArray(e,a);let o=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),l=t.dot(Rr),c=n.dot(Rr),u=i.dot(Rr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var an=new I,Xf=new dt,KR=0,gi=class extends Ki{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:KR++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=PT,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?mv(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Xf.fromBufferAttribute(this,n),Xf.applyMatrix3(t),this.setXY(n,Xf.x,Xf.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.applyMatrix3(t),this.setXYZ(n,an.x,an.y,an.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.applyMatrix4(t),this.setXYZ(n,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.applyNormalMatrix(t),this.setXYZ(n,an.x,an.y,an.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)an.fromBufferAttribute(this,n),an.transformDirection(t),this.setXYZ(n,an.x,an.y,an.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):GT(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):VT(t,this.array)}};var tu=class extends gi{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var eu=class extends gi{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var $e=class extends gi{constructor(t,n,i){super(new Float32Array(t),n,i)}},JR=new Ii,zc=new I,x_=new I,Qs=class{constructor(t=new I,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):JR.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zc.subVectors(t,this.center);let n=zc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(zc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(x_.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zc.copy(t.center).add(x_)),this.expandByPoint(zc.copy(t.center).sub(x_))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jR=0,Ui=new Te,S_=new Un,sl=new I,pi=new Ii,Fc=new Ii,ms=new I,Wf=new I,qf=new I,$n=class e extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jR++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xR(t)?eu:tu)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new jt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,n,i){return Ui.makeTranslation(t,n,i),this.applyMatrix4(Ui),this}scale(t,n,i){return Ui.makeScale(t,n,i),this.applyMatrix4(Ui),this}lookAt(t){return S_.lookAt(t),S_.updateMatrix(),this.applyMatrix4(S_.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sl).negate(),this.translate(sl.x,sl.y,sl.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];pi.setFromBufferAttribute(a),this.morphTargetsRelative?(Wf.addVectors(this.boundingBox.min,pi.min),qf.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Wf),this.boundingBox.expandByPoint(qf)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Fc.setFromBufferAttribute(o),this.morphTargetsRelative?(Wf.addVectors(pi.min,Fc.min),qf.addVectors(pi.max,Fc.max),pi.expandByPoint(Wf),pi.expandByPoint(qf)):(pi.expandByPoint(Fc.min),pi.expandByPoint(Fc.max))}pi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)ms.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(ms));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ms.fromBufferAttribute(o,c),l&&(sl.fromBufferAttribute(t,c),ms.add(sl)),s=Math.max(s,i.distanceToSquared(ms))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new gi(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new I,l[D]=new I;let u=new I,p=new I,h=new I,f=new dt,_=new dt,S=new dt,v=new I,d=new I;function m(D,C,O){c[D]=c[C]=c[O]=1,u.fromBufferAttribute(i,D),p.fromBufferAttribute(i,C),h.fromBufferAttribute(i,O),f.fromBufferAttribute(a,D),_.fromBufferAttribute(a,C),S.fromBufferAttribute(a,O),p.sub(u),h.sub(u),_.sub(f),S.sub(f);let B=1/(_.x*S.y-S.x*_.y);isFinite(B)&&(v.copy(p).multiplyScalar(S.y).addScaledVector(h,-_.y).multiplyScalar(B),d.copy(h).multiplyScalar(_.x).addScaledVector(p,-S.x).multiplyScalar(B),o[D].add(v),o[C].add(v),o[O].add(v),l[D].add(d),l[C].add(d),l[O].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,C=y.length;D<C;++D){let O=y[D],B=O.start,U=O.count;for(let z=B,G=Math.min(t.count,B+U);z<G;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let x=new I,A=new I,E=new I,g=new I;function b(D){E.fromBufferAttribute(s,D),g.copy(E);let C=o[D];x.copy(C),x.sub(E.multiplyScalar(E.dot(C))).normalize(),x.lengthSq()===0&&(Math.abs(g.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(g,x).normalize()),A.crossVectors(g,C);let B=A.dot(l[D])<0?-1:1;r.setXYZW(D,x.x,x.y,x.z,B)}for(let D=0,C=i.count;D<C;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new gi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new I,a=new I,r=new I,o=new I,l=new I,c=new I,u=new I,p=new I;if(t)for(let h=0,f=t.count;h<f;h+=3){let _=t.getX(h+0),S=t.getX(h+1),v=t.getX(h+2);s.fromBufferAttribute(n,_),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,v),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,v),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,f=n.count;h<f;h+=3)s.fromBufferAttribute(n,h+0),a.fromBufferAttribute(n,h+1),r.fromBufferAttribute(n,h+2),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)ms.fromBufferAttribute(t,n),ms.normalize(),t.setXYZ(n,ms.x,ms.y,ms.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),f=0,_=0;for(let S=0,v=l.length;S<v;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*u;for(let d=0;d<u;d++)h[_++]=c[f++]}return new gi(h,u,p)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],f=t(h,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let f=c[p];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let a=t.morphAttributes;for(let c in a){let u=[],p=a[c];for(let h=0,f=p.length;h<f;h++)u.push(p[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,u=r.length;c<u;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var M_=new I,QR=new I,$R=new jt,mi=class{constructor(t=new I(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=M_.subVectors(i,n).cross(QR.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(M_),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||$R.getNormalMatrix(t),s=this.coplanarPoint(M_).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},t3=0,Ss=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t3++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Tl,this.side=Ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Y_,this.blendDst=Z_,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=ul,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=DT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gd,this.stencilZFail=gd,this.stencilZPass=gd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Wt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Wt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ks=new I,b_=new I,Yf=new I,Zf=new I,Ga=class{constructor(t=new I,n=new I(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ks)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ks.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ks.copy(this.origin).addScaledVector(this.direction,n),Ks.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){b_.copy(t).add(n).multiplyScalar(.5),Yf.copy(n).sub(t).normalize(),Zf.copy(this.origin).sub(b_);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Yf),o=Zf.dot(this.direction),l=-Zf.dot(Yf),c=Zf.lengthSq(),u=Math.abs(1-r*r),p,h,f,_;if(u>0)if(p=r*l-o,h=r*o-l,_=a*u,p>=0)if(h>=-_)if(h<=_){let S=1/u;p*=S,h*=S,f=p*(p+r*h+2*o)+h*(r*p+h+2*l)+c}else h=a,p=Math.max(0,-(r*h+o)),f=-p*p+h*(h+2*l)+c;else h=-a,p=Math.max(0,-(r*h+o)),f=-p*p+h*(h+2*l)+c;else h<=-_?(p=Math.max(0,-(-r*a+o)),h=p>0?-a:Math.min(Math.max(-a,-l),a),f=-p*p+h*(h+2*l)+c):h<=_?(p=0,h=Math.min(Math.max(-a,-l),a),f=h*(h+2*l)+c):(p=Math.max(0,-(r*a+o)),h=p>0?a:Math.min(Math.max(-a,-l),a),f=-p*p+h*(h+2*l)+c);else h=r>0?-a:a,p=Math.max(0,-(r*h+o)),f=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(b_).addScaledVector(Yf,h),f}intersectSphere(t,n){if(t.radius<0)return null;Ks.subVectors(t.center,this.origin);let i=Ks.dot(this.direction),s=Ks.dot(Ks)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(a=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(a=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(o=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ks)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-r.x,h=t.y-r.y,f=t.z-r.z,_=n.x-r.x,S=n.y-r.y,v=n.z-r.z,d=i.x-r.x,m=i.y-r.y,y=i.z-r.z,x=Math.abs(l),A=Math.abs(c),E=Math.abs(u),g,b,D,C,O,B,U,z,G,J,X,at;if(x>=A&&x>=E?(D=l,B=p,G=_,at=d,l>=0?(g=c,b=u,C=h,O=f,U=S,z=v,J=m,X=y):(g=u,b=c,C=f,O=h,U=v,z=S,J=y,X=m)):A>=E?(D=c,B=h,G=S,at=m,c>=0?(g=u,b=l,C=f,O=p,U=v,z=_,J=y,X=d):(g=l,b=u,C=p,O=f,U=_,z=v,J=d,X=y)):(D=u,B=f,G=v,at=y,u>=0?(g=l,b=c,C=p,O=h,U=_,z=S,J=d,X=m):(g=c,b=l,C=h,O=p,U=S,z=_,J=m,X=d)),D===0)return null;let Y=g/D,rt=b/D,k=1/D,Z=C-Y*B,mt=O-rt*B,P=U-Y*G,j=z-rt*G,ot=J-Y*at,gt=X-rt*at,lt=ot*j-gt*P,vt=Z*gt-mt*ot,$t=P*mt-j*Z;if(s){if(lt<0||vt<0||$t<0)return null}else if((lt<0||vt<0||$t<0)&&(lt>0||vt>0||$t>0))return null;let Ut=lt+vt+$t;if(Ut===0)return null;let Ht=k*(lt*B+vt*G+$t*at);return(Ut>0?Ht<0:Ht>0)?null:this.at(Ht/Ut,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_l=class extends Ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=$d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},L1=new Te,Dr=new Ga,Kf=new Qs,U1=new I,Jf=new I,jf=new I,Qf=new I,O1=new I,I1=new I,P1=new I,$f=new dt,td=new dt,ed=new dt,T_=new ze,nd=new ze,B1=new I,id=new I,Ye=class extends Un{constructor(t=new $n,n=new _l){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){return this.getVertexAttribute("position",t,n)}getVertexAttribute(t,n,i){let s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(a,n);let l=this.morphTargetInfluences;if(r&&l){nd.setScalar(0);for(let c=0,u=r.length;c<u;c++){let p=l[c];p!==0&&(T_.fromBufferAttribute(r[c],n),o?nd.addScaledVector(T_,p):nd.addScaledVector(T_.sub(i),p))}i.add(nd)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kf.copy(i.boundingSphere),Kf.applyMatrix4(a),Dr.copy(t.ray).recast(t.near),!(Kf.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(Kf,U1)===null||Dr.origin.distanceToSquared(U1)>(t.far-t.near)**2))&&(L1.copy(a).invert(),Dr.copy(t.ray).applyMatrix4(L1),!(i.boundingBox!==null&&Dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Dr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,p=a.attributes.normal,h=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,S=h.length;_<S;_++){let v=h[_],d=r[v.materialIndex],m=Math.max(v.start,f.start),y=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let x=m,A=y;x<A;x+=3){let E=o.getX(x),g=o.getX(x+1),b=o.getX(x+2);s=sd(this,d,t,i,c,u,p,E,g,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let v=_,d=S;v<d;v+=3){let m=o.getX(v),y=o.getX(v+1),x=o.getX(v+2);s=sd(this,r,t,i,c,u,p,m,y,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,S=h.length;_<S;_++){let v=h[_],d=r[v.materialIndex],m=Math.max(v.start,f.start),y=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let x=m,A=y;x<A;x+=3){let E=x,g=x+1,b=x+2;s=sd(this,d,t,i,c,u,p,E,g,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let v=_,d=S;v<d;v+=3){let m=v,y=v+1,x=v+2;s=sd(this,r,t,i,c,u,p,m,y,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}}};function e3(e,t,n,i,s,a,r,o){let l;if(t.side===En?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Ka,o),l===null)return null;id.copy(o),id.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(id);return c<n.near||c>n.far?null:{distance:c,point:id.clone(),object:e}}function sd(e,t,n,i,s,a,r,o,l,c){e.getVertexAttribute("position",o,Jf),e.getVertexAttribute("position",l,jf),e.getVertexAttribute("position",c,Qf);let u=e3(e,t,n,i,Jf,jf,Qf,B1);if(u){let p=new I;$c.getBarycoord(B1,Jf,jf,Qf,p),s&&(e.getVertexAttribute("uv",o,$f),e.getVertexAttribute("uv",l,td),e.getVertexAttribute("uv",c,ed),u.uv=new dt().addScaledVector($f,p.x).addScaledVector(td,p.y).addScaledVector(ed,p.z)),a&&(e.getVertexAttribute("uv1",o,$f),e.getVertexAttribute("uv1",l,td),e.getVertexAttribute("uv1",c,ed),u.uv1=new dt().addScaledVector($f,p.x).addScaledVector(td,p.y).addScaledVector(ed,p.z)),r&&(e.getVertexAttribute("normal",o,O1),e.getVertexAttribute("normal",l,I1),e.getVertexAttribute("normal",c,P1),u.normal=new I().addScaledVector(O1,p.x).addScaledVector(I1,p.y).addScaledVector(P1,p.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};$c.getNormal(Jf,jf,Qf,h.normal),u.face=h,u.barycoord=p}return u}var nu=class extends kn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=qe,u=qe,p,h){super(null,r,o,l,c,u,s,a,p,h),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var iu=class extends gi{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},al=new Te,z1=new Te,ad=[],F1=new Ii,n3=new Te,Hc=new Ye,Gc=new Qs,su=class extends Ye{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new iu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n3)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,al),F1.copy(t.boundingBox).applyMatrix4(al),this.boundingBox.union(F1)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,al),Gc.copy(t.boundingSphere).applyMatrix4(al),this.boundingSphere.union(Gc)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(Hc.geometry=this.geometry,Hc.material=this.material,Hc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gc.copy(this.boundingSphere),Gc.applyMatrix4(i),t.ray.intersectsSphere(Gc)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,al),z1.multiplyMatrices(i,al),Hc.matrixWorld=z1,Hc.raycast(t,ad);for(let r=0,o=ad.length;r<o;r++){let l=ad[r];l.instanceId=a,l.object=this,n.push(l)}ad.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new iu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new nu(new Float32Array(s*this.count),s,this.count,sp,Si));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Nr=new Qs,i3=new dt(.5,.5),rd=new I,Va=class{constructor(t=new mi,n=new mi,i=new mi,s=new mi,a=new mi,r=new mi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Oi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],p=a[5],h=a[6],f=a[7],_=a[8],S=a[9],v=a[10],d=a[11],m=a[12],y=a[13],x=a[14],A=a[15];if(s[0].setComponents(c-r,f-u,d-_,A-m).normalize(),s[1].setComponents(c+r,f+u,d+_,A+m).normalize(),s[2].setComponents(c+o,f+p,d+S,A+y).normalize(),s[3].setComponents(c-o,f-p,d-S,A-y).normalize(),i)s[4].setComponents(l,h,v,x).normalize(),s[5].setComponents(c-l,f-h,d-v,A-x).normalize();else if(s[4].setComponents(c-l,f-h,d-v,A-x).normalize(),n===Oi)s[5].setComponents(c+l,f+h,d+v,A+x).normalize();else if(n===hl)s[5].setComponents(l,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){Nr.center.set(0,0,0);let n=i3.distanceTo(t.center);return Nr.radius=.7071067811865476+n,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(rd.x=s.normal.x>0?t.max.x:t.min.x,rd.y=s.normal.y>0?t.max.y:t.min.y,rd.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rd)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},H1=new Te,Dd=class e{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];H1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Va),i[s].setFromProjectionMatrix(H1,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Va),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var vl=class extends Ss{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nd=new I,Ld=new I,G1=new Te,Vc=new Ga,od=new Qs,E_=new I,V1=new I,au=class extends Un{constructor(t=new $n,n=new vl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let s=1,a=n.count;s<a;s++)Nd.fromBufferAttribute(n,s-1),Ld.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Nd.distanceTo(Ld);t.setAttribute("lineDistance",new $e(i,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),od.copy(i.boundingSphere),od.applyMatrix4(s),od.radius+=a,t.ray.intersectsSphere(od)===!1)return;G1.copy(s).invert(),Vc.copy(t.ray).applyMatrix4(G1);let o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,r.start),_=Math.min(u.count,r.start+r.count);for(let S=f,v=_-1;S<v;S+=c){let d=u.getX(S),m=u.getX(S+1),y=ld(this,t,Vc,l,d,m,S);y&&n.push(y)}if(this.isLineLoop){let S=u.getX(_-1),v=u.getX(f),d=ld(this,t,Vc,l,S,v,_-1);d&&n.push(d)}}else{let f=Math.max(0,r.start),_=Math.min(h.count,r.start+r.count);for(let S=f,v=_-1;S<v;S+=c){let d=ld(this,t,Vc,l,S,S+1,S);d&&n.push(d)}if(this.isLineLoop){let S=ld(this,t,Vc,l,_-1,f,_-1);S&&n.push(S)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function ld(e,t,n,i,s,a,r){let o=e.geometry.attributes.position;if(Nd.fromBufferAttribute(o,s),Ld.fromBufferAttribute(o,a),n.distanceSqToSegment(Nd,Ld,E_,V1)>i)return;E_.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(E_);if(!(c<t.near||c>t.far))return{distance:c,point:V1.clone().applyMatrix4(e.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:e}}var ru=class extends kn{constructor(t=[],n=ta,i,s,a,r,o,l,c,u){super(t,n,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ou=class extends kn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $s=class extends kn{constructor(t,n,i=Ji,s,a,r,o=qe,l=qe,c,u=ys,p=1){if(u!==ys&&u!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:p};super(h,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},lu=class extends $s{constructor(t,n=Ji,i=ta,s,a,r=qe,o=qe,l,c=ys){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},cu=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ms=class e extends $n{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],p=[],h=0,f=0;_("z","y","x",-1,-1,i,n,t,r,a,0),_("z","y","x",1,-1,i,n,-t,r,a,1),_("x","z","y",1,1,t,i,n,s,r,2),_("x","z","y",1,-1,t,i,-n,s,r,3),_("x","y","z",1,-1,t,n,i,s,a,4),_("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(p,2));function _(S,v,d,m,y,x,A,E,g,b,D){let C=x/g,O=A/b,B=x/2,U=A/2,z=E/2,G=g+1,J=b+1,X=0,at=0,Y=new I;for(let rt=0;rt<J;rt++){let k=rt*O-U;for(let Z=0;Z<G;Z++){let mt=Z*C-B;Y[S]=mt*m,Y[v]=k*y,Y[d]=z,c.push(Y.x,Y.y,Y.z),Y[S]=0,Y[v]=0,Y[d]=E>0?1:-1,u.push(Y.x,Y.y,Y.z),p.push(Z/g),p.push(1-rt/b),X+=1}}for(let rt=0;rt<b;rt++)for(let k=0;k<g;k++){let Z=h+k+G*rt,mt=h+k+G*(rt+1),P=h+(k+1)+G*(rt+1),j=h+(k+1)+G*rt;l.push(Z,mt,j),l.push(mt,P,j),at+=6}o.addGroup(f,at,D),f+=at,h+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var uu=class e extends $n{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],p=[],h=[],f=[],_=0,S=[],v=i/2,d=0;m(),r===!1&&(t>0&&y(!0),n>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(f,2));function m(){let x=new I,A=new I,E=0,g=(n-t)/i;for(let b=0;b<=a;b++){let D=[],C=b/a,O=C*(n-t)+t;for(let B=0;B<=s;B++){let U=B/s,z=U*l+o,G=Math.sin(z),J=Math.cos(z);A.x=O*G,A.y=-C*i+v,A.z=O*J,p.push(A.x,A.y,A.z),x.set(G,g,J).normalize(),h.push(x.x,x.y,x.z),f.push(U,1-C),D.push(_++)}S.push(D)}for(let b=0;b<s;b++)for(let D=0;D<a;D++){let C=S[D][b],O=S[D+1][b],B=S[D+1][b+1],U=S[D][b+1];(t>0||D!==0)&&(u.push(C,O,U),E+=3),(n>0||D!==a-1)&&(u.push(O,B,U),E+=3)}c.addGroup(d,E,0),d+=E}function y(x){let A=_,E=new dt,g=new I,b=0,D=x===!0?t:n,C=x===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,v*C,0),h.push(0,C,0),f.push(.5,.5),_++;let O=_;for(let B=0;B<=s;B++){let z=B/s*l+o,G=Math.cos(z),J=Math.sin(z);g.x=D*J,g.y=v*C,g.z=D*G,p.push(g.x,g.y,g.z),h.push(0,C,0),E.x=G*.5+.5,E.y=J*.5*C+.5,f.push(E.x,E.y),_++}for(let B=0;B<s;B++){let U=A+B,z=O+B;x===!0?u.push(z,z+1,U):u.push(z+1,z,U),b+=3}c.addGroup(d,b,x===!0?1:2),d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),a=0;n.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(s),n.push(a),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,a=i.length,r;n?r=n:r=t*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let u=i[s],h=i[s+1]-u,f=(r-u)/h;return(s+f)/(a-1)}getTangent(t,n){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=n||(r.isVector2?new dt:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new I,s=[],a=[],r=[],o=new I,l=new Te;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new I)}a[0]=new I,r[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=t;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(se(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,_))}r[f].crossVectors(s[f],a[f])}if(n===!0){let f=Math.acos(se(a[0].dot(a[t]),-1,1));f/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(f=-f);for(let _=1;_<=t;_++)a[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),r[_].crossVectors(s[_],a[_])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yl=class extends yi{constructor(t=0,n=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,n=new dt){let i=n,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+t*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*p+this.aX,c=h*p+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ud=class extends yl{constructor(t,n,i,s,a,r){super(t,n,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function gv(){let e=0,t=0,n=0,i=0;function s(a,r,o,l){e=a,t=o,n=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,p){let h=(r-a)/c-(o-a)/(c+u)+(o-r)/u,f=(o-r)/u-(l-r)/(u+p)+(l-o)/p;h*=u,f*=u,s(r,o,h,f)},calc:function(a){let r=a*a,o=r*a;return e+t*a+n*r+i*o}}}var k1=new I,X1=new I,A_=new gv,w_=new gv,C_=new gv,Od=class extends yi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new I){let i=n,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(X1.subVectors(s[0],s[1]).add(s[0]),c=X1);let p=s[o%a],h=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(k1.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=k1),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f);S<1e-4&&(S=1),_<1e-4&&(_=S),v<1e-4&&(v=S),A_.initNonuniformCatmullRom(c.x,p.x,h.x,u.x,_,S,v),w_.initNonuniformCatmullRom(c.y,p.y,h.y,u.y,_,S,v),C_.initNonuniformCatmullRom(c.z,p.z,h.z,u.z,_,S,v)}else this.curveType==="catmullrom"&&(A_.initCatmullRom(c.x,p.x,h.x,u.x,this.tension),w_.initCatmullRom(c.y,p.y,h.y,u.y,this.tension),C_.initCatmullRom(c.z,p.z,h.z,u.z,this.tension));return i.set(A_.calc(l),w_.calc(l),C_.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function W1(e,t,n,i,s){let a=(i-t)*.5,r=(s-n)*.5,o=e*e,l=e*o;return(2*n-2*i+a+r)*l+(-3*n+3*i-2*a-r)*o+a*e+n}function s3(e,t){let n=1-e;return n*n*t}function a3(e,t){return 2*(1-e)*e*t}function r3(e,t){return e*e*t}function qc(e,t,n,i){return s3(e,t)+a3(e,n)+r3(e,i)}function o3(e,t){let n=1-e;return n*n*n*t}function l3(e,t){let n=1-e;return 3*n*n*e*t}function c3(e,t){return 3*(1-e)*e*e*t}function u3(e,t){return e*e*e*t}function Yc(e,t,n,i,s){return o3(e,t)+l3(e,n)+c3(e,i)+u3(e,s)}var hu=class extends yi{constructor(t=new dt,n=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new dt){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Yc(t,s.x,a.x,r.x,o.x),Yc(t,s.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Id=class extends yi{constructor(t=new I,n=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new I){let i=n,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Yc(t,s.x,a.x,r.x,o.x),Yc(t,s.y,a.y,r.y,o.y),Yc(t,s.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fu=class extends yi{constructor(t=new dt,n=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new dt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new dt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pd=class extends yi{constructor(t=new I,n=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new I){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new I){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},du=class extends yi{constructor(t=new dt,n=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new dt){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(qc(t,s.x,a.x,r.x),qc(t,s.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bd=class extends yi{constructor(t=new I,n=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new I){let i=n,s=this.v0,a=this.v1,r=this.v2;return i.set(qc(t,s.x,a.x,r.x),qc(t,s.y,a.y,r.y),qc(t,s.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pu=class extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new dt){let i=n,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],p=s[r>s.length-3?s.length-1:r+2];return i.set(W1(o,l.x,c.x,u.x,p.x),W1(o,l.y,c.y,u.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new dt().fromArray(s))}return this}},O_=Object.freeze({__proto__:null,ArcCurve:Ud,CatmullRomCurve3:Od,CubicBezierCurve:hu,CubicBezierCurve3:Id,EllipseCurve:yl,LineCurve:fu,LineCurve3:Pd,QuadraticBezierCurve:du,QuadraticBezierCurve3:Bd,SplineCurve:pu}),zd=class extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new O_[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,n)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new O_[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Or=class extends zd{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new fu(this.currentPoint.clone(),new dt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let a=new du(this.currentPoint.clone(),new dt(t,n),new dt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,a,r){let o=new hu(this.currentPoint.clone(),new dt(t,n),new dt(i,s),new dt(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new pu(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,n+l,i,s,a,r),this}absarc(t,n,i,s,a,r){return this.absellipse(t,n,i,i,s,a,r),this}ellipse(t,n,i,s,a,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,n+u,i,s,a,r,o,l),this}absellipse(t,n,i,s,a,r,o,l){let c=new yl(t,n,i,s,a,r,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ir=class extends Or{constructor(t){super(t),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Or().fromJSON(s))}return this}};function h3(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,a=XT(e,0,s,n,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=g3(e,t,a,n)),e.length>80*n){o=e[0],l=e[1];let u=o,p=l;for(let h=n;h<s;h+=n){let f=e[h],_=e[h+1];f<o&&(o=f),_<l&&(l=_),f>u&&(u=f),_>p&&(p=_)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return mu(a,r,n,o,l,c,0),r}function XT(e,t,n,i,s){let a;if(s===w3(e,t,n,i)>0)for(let r=t;r<n;r+=i)a=q1(r/i|0,e[r],e[r+1],a);else for(let r=n-i;r>=t;r-=i)a=q1(r/i|0,e[r],e[r+1],a);return a&&xl(a,a.next)&&(_u(a),a=a.next),a}function Pr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(xl(n,n.next)||We(n.prev,n,n.next)===0)){if(_u(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function mu(e,t,n,i,s,a,r){if(!e)return;!r&&a&&S3(e,i,s,a);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(a?d3(e,i,s,a):f3(e)){t.push(l.i,e.i,c.i),_u(e),e=c.next,o=c.next;continue}if(e=c,e===o){r?r===1?(e=p3(Pr(e),t),mu(e,t,n,i,s,a,2)):r===2&&m3(e,t,n,i,s,a):mu(Pr(e),t,n,i,s,a,1);break}}}function f3(e){let t=e.prev,n=e,i=e.next;if(We(t,n,i)>=0)return!1;let s=t.x,a=n.x,r=i.x,o=t.y,l=n.y,c=i.y,u=Math.min(s,a,r),p=Math.min(o,l,c),h=Math.max(s,a,r),f=Math.max(o,l,c),_=i.next;for(;_!==t;){if(_.x>=u&&_.x<=h&&_.y>=p&&_.y<=f&&kc(s,o,a,l,r,c,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function d3(e,t,n,i){let s=e.prev,a=e,r=e.next;if(We(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,u=s.y,p=a.y,h=r.y,f=Math.min(o,l,c),_=Math.min(u,p,h),S=Math.max(o,l,c),v=Math.max(u,p,h),d=I_(f,_,t,n,i),m=I_(S,v,t,n,i),y=e.prevZ,x=e.nextZ;for(;y&&y.z>=d&&x&&x.z<=m;){if(y.x>=f&&y.x<=S&&y.y>=_&&y.y<=v&&y!==s&&y!==r&&kc(o,u,l,p,c,h,y.x,y.y)&&We(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=S&&x.y>=_&&x.y<=v&&x!==s&&x!==r&&kc(o,u,l,p,c,h,x.x,x.y)&&We(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=f&&y.x<=S&&y.y>=_&&y.y<=v&&y!==s&&y!==r&&kc(o,u,l,p,c,h,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=m;){if(x.x>=f&&x.x<=S&&x.y>=_&&x.y<=v&&x!==s&&x!==r&&kc(o,u,l,p,c,h,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function p3(e,t){let n=e;do{let i=n.prev,s=n.next.next;!xl(i,s)&&qT(i,n,n.next,s)&&gu(i,s)&&gu(s,i)&&(t.push(i.i,n.i,s.i),_u(n),_u(n.next),n=e=s),n=n.next}while(n!==e);return Pr(n)}function m3(e,t,n,i,s,a){let r=e;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&T3(r,o)){let l=YT(r,o);r=Pr(r,r.next),l=Pr(l,l.next),mu(r,t,n,i,s,a,0),mu(l,t,n,i,s,a,0);return}o=o.next}r=r.next}while(r!==e)}function g3(e,t,n,i){let s=[];for(let a=0,r=t.length;a<r;a++){let o=t[a]*i,l=a<r-1?t[a+1]*i:e.length,c=XT(e,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(b3(c))}s.sort(_3);for(let a=0;a<s.length;a++)n=v3(s[a],n);return n}function _3(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function v3(e,t){let n=y3(e,t);if(!n)return t;let i=YT(n,e);return Pr(i,i.next),Pr(n,n.next)}function y3(e,t){let n=t,i=e.x,s=e.y,a=-1/0,r;if(xl(e,n))return n;do{if(xl(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let p=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=i&&p>a&&(a=p,r=n.x<n.next.x?n:n.next,p===i))return r}n=n.next}while(n!==t);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0;n=r;do{if(i>=n.x&&n.x>=l&&i!==n.x&&WT(s<c?i:a,s,l,c,s<c?a:i,s,n.x,n.y)){let p=Math.abs(s-n.y)/(i-n.x);gu(n,e)&&(p<u||p===u&&(n.x>r.x||n.x===r.x&&x3(r,n)))&&(r=n,u=p)}n=n.next}while(n!==o);return r}function x3(e,t){return We(e.prev,e,t.prev)<0&&We(t.next,e,e.next)<0}function S3(e,t,n,i){let s=e;do s.z===0&&(s.z=I_(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,M3(s)}function M3(e){let t,n=1;do{let i=e,s;e=null;let a=null;for(t=0;i;){t++;let r=i,o=0;for(let c=0;c<n&&(o++,r=r.nextZ,!!r);c++);let l=n;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:e=s,s.prevZ=a,a=s;i=r}a.nextZ=null,n*=2}while(t>1);return e}function I_(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function b3(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function WT(e,t,n,i,s,a,r,o){return(s-r)*(t-o)>=(e-r)*(a-o)&&(e-r)*(i-o)>=(n-r)*(t-o)&&(n-r)*(a-o)>=(s-r)*(i-o)}function kc(e,t,n,i,s,a,r,o){return!(e===r&&t===o)&&WT(e,t,n,i,s,a,r,o)}function T3(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!E3(e,t)&&(gu(e,t)&&gu(t,e)&&A3(e,t)&&(We(e.prev,e,t.prev)||We(e,t.prev,t))||xl(e,t)&&We(e.prev,e,e.next)>0&&We(t.prev,t,t.next)>0)}function We(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function xl(e,t){return e.x===t.x&&e.y===t.y}function qT(e,t,n,i){let s=ud(We(e,t,n)),a=ud(We(e,t,i)),r=ud(We(n,i,e)),o=ud(We(n,i,t));return!!(s!==a&&r!==o||s===0&&cd(e,n,t)||a===0&&cd(e,i,t)||r===0&&cd(n,e,i)||o===0&&cd(n,t,i))}function cd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ud(e){return e>0?1:e<0?-1:0}function E3(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&qT(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function gu(e,t){return We(e.prev,e,e.next)<0?We(e,t,e.next)>=0&&We(e,e.prev,t)>=0:We(e,t,e.prev)<0||We(e,e.next,t)<0}function A3(e,t){let n=e,i=!1,s=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&s<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function YT(e,t){let n=P_(e.i,e.x,e.y),i=P_(t.i,t.x,t.y),s=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,a.next=i,i.prev=a,i}function q1(e,t,n,i){let s=P_(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _u(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function P_(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w3(e,t,n,i){let s=0;for(let a=t,r=n-i;a<n;a+=i)s+=(e[r]-e[a])*(e[a+1]+e[r+1]),r=a;return s}var B_=class{static triangulate(t,n,i=2){return h3(t,n,i)}},Lr=class e{static area(t){let n=t.length,i=0;for(let s=n-1,a=0;a<n;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],a=[];Y1(t),Z1(i,t);let r=t.length;n.forEach(Y1);for(let l=0;l<n.length;l++)s.push(r),r+=n[l].length,Z1(i,n[l]);let o=B_.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Y1(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Z1(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var vu=class e extends $n{constructor(t=new Ir([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];r(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(a,2)),this.computeVertexNormals();function r(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,h=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,_=n.bevelSize!==void 0?n.bevelSize:f-.1,S=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3,d=n.extrudePath,m=n.UVGenerator!==void 0?n.UVGenerator:C3,y,x=!1,A,E,g,b;if(d){y=d.getSpacedPoints(u),x=!0,h=!1;let tt=d.isCatmullRomCurve3?d.closed:!1;A=d.computeFrenetFrames(u,tt),E=new I,g=new I,b=new I}h||(v=0,f=0,_=0,S=0);let D=o.extractPoints(c),C=D.shape,O=D.holes;!Lr.isClockWise(C)&&(C=C.reverse());for(let tt=0,ft=O.length;tt<ft;tt++){let pt=O[tt];Lr.isClockWise(pt)&&(O[tt]=pt.reverse())}function U(tt){let pt=10000000000000001e-36,wt=tt[0];for(let xt=1;xt<=tt.length;xt++){let Vt=xt%tt.length,Ot=tt[Vt],ee=Ot.x-wt.x,Yt=Ot.y-wt.y,fe=ee*ee+Yt*Yt,N=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(wt.x),Math.abs(wt.y)),Fe=pt*N*N;if(fe<=Fe){tt.splice(Vt,1),xt--;continue}wt=Ot}}U(C),O.forEach(U);let z=O.length,G=C;for(let tt=0;tt<z;tt++){let ft=O[tt];C=C.concat(ft)}function J(tt,ft,pt){return ft||Xt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ft,pt)}let X=C.length;function at(tt,ft,pt){let wt,xt,Vt,Ot=tt.x-ft.x,ee=tt.y-ft.y,Yt=pt.x-tt.x,fe=pt.y-tt.y,N=Ot*Ot+ee*ee,Fe=Ot*fe-ee*Yt;if(Math.abs(Fe)>Number.EPSILON){let q=Math.sqrt(N),yt=Math.sqrt(Yt*Yt+fe*fe),nt=ft.x-ee/q,te=ft.y+Ot/q,Lt=pt.x-fe/yt,kt=pt.y+Yt/yt,w=((Lt-nt)*fe-(kt-te)*Yt)/(Ot*fe-ee*Yt);wt=nt+Ot*w-tt.x,xt=te+ee*w-tt.y;let M=wt*wt+xt*xt;if(M<=2)return new dt(wt,xt);Vt=Math.sqrt(M/2)}else{let q=!1;Ot>Number.EPSILON?Yt>Number.EPSILON&&(q=!0):Ot<-Number.EPSILON?Yt<-Number.EPSILON&&(q=!0):Math.sign(ee)===Math.sign(fe)&&(q=!0),q?(wt=-ee,xt=Ot,Vt=Math.sqrt(N)):(wt=Ot,xt=ee,Vt=Math.sqrt(N/2))}return new dt(wt/Vt,xt/Vt)}let Y=[];for(let tt=0,ft=G.length,pt=ft-1,wt=tt+1;tt<ft;tt++,pt++,wt++)pt===ft&&(pt=0),wt===ft&&(wt=0),Y[tt]=at(G[tt],G[pt],G[wt]);let rt=[],k,Z=Y.concat();for(let tt=0,ft=z;tt<ft;tt++){let pt=O[tt];k=[];for(let wt=0,xt=pt.length,Vt=xt-1,Ot=wt+1;wt<xt;wt++,Vt++,Ot++)Vt===xt&&(Vt=0),Ot===xt&&(Ot=0),k[wt]=at(pt[wt],pt[Vt],pt[Ot]);rt.push(k),Z=Z.concat(k)}let mt;if(v===0)mt=Lr.triangulateShape(G,O);else{let tt=[],ft=[];for(let pt=0;pt<v;pt++){let wt=pt/v,xt=f*Math.cos(wt*Math.PI/2),Vt=_*Math.sin(wt*Math.PI/2)+S;for(let Ot=0,ee=G.length;Ot<ee;Ot++){let Yt=J(G[Ot],Y[Ot],Vt);vt(Yt.x,Yt.y,-xt),wt===0&&tt.push(Yt)}for(let Ot=0,ee=z;Ot<ee;Ot++){let Yt=O[Ot];k=rt[Ot];let fe=[];for(let N=0,Fe=Yt.length;N<Fe;N++){let q=J(Yt[N],k[N],Vt);vt(q.x,q.y,-xt),wt===0&&fe.push(q)}wt===0&&ft.push(fe)}}mt=Lr.triangulateShape(tt,ft)}let P=mt.length,j=_+S;for(let tt=0;tt<X;tt++){let ft=h?J(C[tt],Z[tt],j):C[tt];x?(g.copy(A.normals[0]).multiplyScalar(ft.x),E.copy(A.binormals[0]).multiplyScalar(ft.y),b.copy(y[0]).add(g).add(E),vt(b.x,b.y,b.z)):vt(ft.x,ft.y,0)}for(let tt=1;tt<=u;tt++)for(let ft=0;ft<X;ft++){let pt=h?J(C[ft],Z[ft],j):C[ft];x?(g.copy(A.normals[tt]).multiplyScalar(pt.x),E.copy(A.binormals[tt]).multiplyScalar(pt.y),b.copy(y[tt]).add(g).add(E),vt(b.x,b.y,b.z)):vt(pt.x,pt.y,p/u*tt)}for(let tt=v-1;tt>=0;tt--){let ft=tt/v,pt=f*Math.cos(ft*Math.PI/2),wt=_*Math.sin(ft*Math.PI/2)+S;for(let xt=0,Vt=G.length;xt<Vt;xt++){let Ot=J(G[xt],Y[xt],wt);vt(Ot.x,Ot.y,p+pt)}for(let xt=0,Vt=O.length;xt<Vt;xt++){let Ot=O[xt];k=rt[xt];for(let ee=0,Yt=Ot.length;ee<Yt;ee++){let fe=J(Ot[ee],k[ee],wt);x?vt(fe.x,fe.y+y[u-1].y,y[u-1].x+pt):vt(fe.x,fe.y,p+pt)}}}ot(),gt();function ot(){let tt=s.length/3;if(h){let ft=0,pt=X*ft;for(let wt=0;wt<P;wt++){let xt=mt[wt];$t(xt[2]+pt,xt[1]+pt,xt[0]+pt)}ft=u+v*2,pt=X*ft;for(let wt=0;wt<P;wt++){let xt=mt[wt];$t(xt[0]+pt,xt[1]+pt,xt[2]+pt)}}else{for(let ft=0;ft<P;ft++){let pt=mt[ft];$t(pt[2],pt[1],pt[0])}for(let ft=0;ft<P;ft++){let pt=mt[ft];$t(pt[0]+X*u,pt[1]+X*u,pt[2]+X*u)}}i.addGroup(tt,s.length/3-tt,0)}function gt(){let tt=s.length/3,ft=0;lt(G,ft),ft+=G.length;for(let pt=0,wt=O.length;pt<wt;pt++){let xt=O[pt];lt(xt,ft),ft+=xt.length}i.addGroup(tt,s.length/3-tt,1)}function lt(tt,ft){let pt=tt.length;for(;--pt>=0;){let wt=pt,xt=pt-1;xt<0&&(xt=tt.length-1);for(let Vt=0,Ot=u+v*2;Vt<Ot;Vt++){let ee=X*Vt,Yt=X*(Vt+1),fe=ft+wt+ee,N=ft+xt+ee,Fe=ft+xt+Yt,q=ft+wt+Yt;Ut(fe,N,Fe,q)}}}function vt(tt,ft,pt){l.push(tt),l.push(ft),l.push(pt)}function $t(tt,ft,pt){Ht(tt),Ht(ft),Ht(pt);let wt=s.length/3,xt=m.generateTopUV(i,s,wt-3,wt-2,wt-1);Jt(xt[0]),Jt(xt[1]),Jt(xt[2])}function Ut(tt,ft,pt,wt){Ht(tt),Ht(ft),Ht(wt),Ht(ft),Ht(pt),Ht(wt);let xt=s.length/3,Vt=m.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);Jt(Vt[0]),Jt(Vt[1]),Jt(Vt[3]),Jt(Vt[1]),Jt(Vt[2]),Jt(Vt[3])}function Ht(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Jt(tt){a.push(tt.x),a.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return R3(n,i,t)}static fromJSON(t,n){let i=[];for(let a=0,r=t.shapes.length;a<r;a++){let o=n[t.shapes[a]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new O_[s.type]().fromJSON(s)),new e(i,t.options)}},C3={generateTopUV:function(e,t,n,i,s){let a=t[n*3],r=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new dt(a,r),new dt(o,l),new dt(c,u)]},generateSideWallUV:function(e,t,n,i,s,a){let r=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],u=t[i*3+1],p=t[i*3+2],h=t[s*3],f=t[s*3+1],_=t[s*3+2],S=t[a*3],v=t[a*3+1],d=t[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new dt(r,1-l),new dt(c,1-p),new dt(h,1-_),new dt(S,1-d)]:[new dt(o,1-l),new dt(u,1-p),new dt(f,1-_),new dt(v,1-d)]}};function R3(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let a=e[i];n.shapes.push(a.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Br=class e extends $n{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=t/o,h=n/l,f=[],_=[],S=[],v=[];for(let d=0;d<u;d++){let m=d*h-r;for(let y=0;y<c;y++){let x=y*p-a;_.push(x,-m,0),S.push(0,0,1),v.push(y/o),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<o;m++){let y=m+c*d,x=m+c*(d+1),A=m+1+c*(d+1),E=m+1+c*d;f.push(y,x,E),f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(S,3)),this.setAttribute("uv",new $e(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var yu=class e extends $n{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],p=[],h=new I,f=new I,_=new I;for(let S=0;S<=i;S++){let v=r+S/i*o;for(let d=0;d<=s;d++){let m=d/s*a;f.x=(t+n*Math.cos(v))*Math.cos(m),f.y=(t+n*Math.cos(v))*Math.sin(m),f.z=n*Math.sin(v),c.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),_.subVectors(f,h).normalize(),u.push(_.x,_.y,_.z),p.push(d/s),p.push(S/i)}}for(let S=1;S<=i;S++)for(let v=1;v<=s;v++){let d=(s+1)*S+v-1,m=(s+1)*(S-1)+v-1,y=(s+1)*(S-1)+v,x=(s+1)*S+v;l.push(d,m,x),l.push(m,y,x)}this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Xr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(K1(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(K1(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function On(e){let t={};for(let n=0;n<e.length;n++){let i=Xr(e[n]);for(let s in i)t[s]=i[s]}return t}function K1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function D3(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _v(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var ZT={clone:Xr,merge:On},N3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bs=class extends Ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N3,this.fragmentShader=L3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=D3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new le().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fd=class extends bs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ka=class extends Ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xu=class extends Ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=$d,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hd=class extends Ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=CT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gd=class extends Ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function hd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Xa=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vd=class extends Xa{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:N_,endingEnd:N_}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case L_:a=t,o=2*n-i;break;case U_:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case L_:r=t,l=2*i-n;break;case U_:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,f=this._weightNext,_=(i-n)/(s-n),S=_*_,v=S*_,d=-h*v+2*h*S-h*_,m=(1+h)*v+(-1.5-2*h)*S+(-.5+h)*_+1,y=(-1-f)*v+(1.5+f)*S+.5*_,x=f*v-f*S;for(let A=0;A!==o;++A)a[A]=d*r[u+A]+m*r[c+A]+y*r[l+A]+x*r[p+A];return a}},kd=class extends Xa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(s-n),p=1-u;for(let h=0;h!==o;++h)a[h]=r[c+h]*p+r[l+h]*u;return a}},Xd=class extends Xa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wd=class extends Xa{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let _=(i-n)/(s-n),S=1-_;for(let v=0;v!==o;++v)a[v]=r[c+v]*S+r[l+v]*_;return a}let h=o*2,f=t-1;for(let _=0;_!==o;++_){let S=r[c+_],v=r[l+_],d=f*h+_*2,m=p[d],y=p[d+1],x=t*h+_*2,A=u[x],E=u[x+1],g=O3(i,n,m,A,s);a[_]=KT(g,S,y,E,v)}return a}};function KT(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function U3(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function O3(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=KT(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=U3(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var xi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rl(n,this.TimeBufferType),this.values=rl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:rl(t.times,Array),values:rl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),hd(t.settings)&&(i.settings={inTangents:rl(t.settings.inTangents,Array),outTangents:rl(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Wd(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Zc:n=this.InterpolantFactoryMethodDiscrete;break;case Ad:n=this.InterpolantFactoryMethodLinear;break;case md:n=this.InterpolantFactoryMethodSmooth;break;case D_:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zc;case this.InterpolantFactoryMethodLinear:return Ad;case this.InterpolantFactoryMethodSmooth:return md;case this.InterpolantFactoryMethodBezier:return D_}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;hd(this.settings)&&(J1(this.settings.inTangents,t),J1(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;hd(this.settings)&&(j1(this.settings.inTangents,t),j1(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&MR(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===md,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,h=p-i,f=p+i;for(let _=0;_!==i;++_){let S=n[p+_];if(S!==n[h+_]||S!==n[f+_]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,h=r*i;for(let f=0;f!==i;++f)n[h+f]=n[p+f]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,hd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function J1(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function j1(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Ad;var Wa=class extends xi{constructor(t,n,i){super(t,n,i)}};Wa.prototype.ValueTypeName="bool";Wa.prototype.ValueBufferType=Array;Wa.prototype.DefaultInterpolation=Zc;Wa.prototype.InterpolantFactoryMethodLinear=void 0;Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var qd=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}};qd.prototype.ValueTypeName="color";var Yd=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}};Yd.prototype.ValueTypeName="number";var Zd=class extends Xa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let u=c+o;c!==u;c+=4)_i.slerpFlat(a,0,r,c-o,r,c,l);return a}},Su=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Zd(this.times,this.values,this.getValueSize(),t)}};Su.prototype.ValueTypeName="quaternion";Su.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends xi{constructor(t,n,i){super(t,n,i)}};qa.prototype.ValueTypeName="string";qa.prototype.ValueBufferType=Array;qa.prototype.DefaultInterpolation=Zc;qa.prototype.InterpolantFactoryMethodLinear=void 0;qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Kd=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}};Kd.prototype.ValueTypeName="vector";var Jd=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let f=c[p],_=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},JT=new Jd,jd=class{constructor(t){this.manager=t!==void 0?t:JT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mu=class extends Un{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var R_=new Te,Q1=new I,$1=new I,bu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;Q1.setFromMatrixPosition(t.matrixWorld),n.position.copy(Q1),$1.setFromMatrixPosition(t.target.matrixWorld),n.lookAt($1),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){R_.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(R_,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===hl||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(R_)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fd=new I,dd=new _i,gs=new I,Tu=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fd,dd,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fd,dd,gs.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){let s=super.updateWorldMatrix(t,n,i);return this.matrixWorld.decompose(fd,dd,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fd,dd,gs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ha=new I,tT=new dt,eT=new dt,Qn=class extends Tu{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=dl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dl*2*Math.atan(Math.tan(Xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z)}getViewSize(t,n){return this.getViewBounds(t,tT,eT),n.subVectors(eT,tT)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Xc*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var z_=class extends bu{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}},Eu=class extends Mu{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new z_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},zr=class extends Tu{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},F_=class extends bu{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Au=class extends Mu{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new F_}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var ol=-90,ll=1,Sl=class extends Un{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(ol,ll,t,n);s.layers=this.layers,this.add(s);let a=new Qn(ol,ll,t,n);a.layers=this.layers,this.add(a);let r=new Qn(ol,ll,t,n);r.layers=this.layers,this.add(r);let o=new Qn(ol,ll,t,n);o.layers=this.layers,this.add(o);let l=new Qn(ol,ll,t,n);l.layers=this.layers,this.add(l);let c=new Qn(ol,ll,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(p,h,f),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Qd=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vv="\\[\\]\\.:\\/",I3=new RegExp("["+vv+"]","g"),yv="[^"+vv+"]",P3="[^"+vv.replace("\\.","")+"]",B3=/((?:WC+[\/:])*)/.source.replace("WC",yv),z3=/(WCOD+)?/.source.replace("WCOD",P3),F3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yv),H3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yv),G3=new RegExp("^"+B3+z3+F3+H3+"$"),V3=["material","materials","bones","map"],pd=["__proto__","constructor","prototype"],H_=class{constructor(t,n,i){let s=i||Ge.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ge=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I3,"")}static parseTrackName(t){let n=G3.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);V3.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(pd.includes(i)||pd.includes(n.objectIndex)||pd.includes(s)||pd.includes(a)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(r[a]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=H_;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cO=new Float32Array(1);var nT=new Te,wu=class{constructor(t,n,i=0,s=1/0){this.ray=new Ga(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Xt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return nT.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nT),this}intersectObject(t,n=!0,i=[]){return G_(t,this,i,n),i.sort(iT),i}intersectObjects(t,n=!0,i=[]){for(let s=0,a=t.length;s<a;s++)G_(t[s],this,i,n);return i.sort(iT),i}};function iT(e,t){return e.distance-t.distance}function G_(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let a=e.children;for(let r=0,o=a.length;r<o;r++)G_(a[r],t,n,!0)}}var Ml=class{constructor(t=1,n=0,i=0){this.radius=t,this.phi=n,this.theta=i}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(se(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var V_=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};var Cu=class extends Ki{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function xv(e,t,n,i){let s=k3(i);switch(n){case ov:return e*t;case sp:return e*t/s.components*s.byteLength;case ap:return e*t/s.components*s.byteLength;case ja:return e*t*2/s.components*s.byteLength;case rp:return e*t*2/s.components*s.byteLength;case lv:return e*t*3/s.components*s.byteLength;case Qi:return e*t*4/s.components*s.byteLength;case op:return e*t*4/s.components*s.byteLength;case Uu:case Ou:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Iu:case Pu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cp:case hp:return Math.max(e,16)*Math.max(t,8)/4;case lp:case up:return Math.max(e,8)*Math.max(t,8)/2;case fp:case dp:case mp:case gp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pp:case Bu:case _p:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Sp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Mp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case bp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Tp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ep:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ap:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case wp:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Cp:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Rp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Dp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Np:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Lp:case Up:case Op:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ip:case Pp:return Math.ceil(e/4)*Math.ceil(t/4)*8;case zu:case Bp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function k3(e){switch(e){case ti:case iv:return{byteLength:1,components:1};case El:case sv:case ji:return{byteLength:2,components:1};case np:case ip:return{byteLength:2,components:4};case Ji:case ep:case Si:return{byteLength:4,components:1};case av:case rv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vE(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function W3(e){let t=new WeakMap;function n(l,c){let u=l.array,p=l.usage,h=u.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,u,p),l.onUploadCallback();let _;if(u instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=e.HALF_FLOAT;else if(u instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=e.SHORT;else if(u instanceof Uint32Array)_=e.UNSIGNED_INT;else if(u instanceof Int32Array)_=e.INT;else if(u instanceof Int8Array)_=e.BYTE;else if(u instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let p=c.array,h=c.updateRanges;if(e.bindBuffer(u,l),h.length===0)e.bufferSubData(u,0,p);else{h.sort(s);let f=0;for(let _=1;_<h.length;_++){let S=h[f],v=h[_];v.start<=S.start+S.count+1?S.count=Math.max(S.count,v.start+v.count-S.start):(++f,h[f]=v)}h.length=f+1;for(let _=0,S=h.length;_<S;_++){let v=h[_];e.bufferSubData(u,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(e.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:a,remove:r,update:o}}var q3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y3=`#ifdef USE_ALPHAHASH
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
#endif`,Z3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q3=`#ifdef USE_AOMAP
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
#endif`,$3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t2=`#ifdef USE_BATCHING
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
#endif`,e2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a2=`#ifdef USE_IRIDESCENCE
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
#endif`,r2=`#ifdef USE_BUMPMAP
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
#endif`,o2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m2=`#define PI 3.141592653589793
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
} // validated`,g2=`vec3 transformedNormal = objectNormal;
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
#endif`,_2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S2="gl_FragColor = linearToOutputTexel( gl_FragColor );",M2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b2=`#ifdef USE_ENVMAP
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
#endif`,T2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E2=`#ifdef USE_ENVMAP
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
#endif`,A2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w2=`#ifdef USE_ENVMAP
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
#endif`,C2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L2=`#ifdef USE_GRADIENTMAP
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
}`,U2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,B2=`#ifdef USE_ANISOTROPY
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
#endif`,z2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V2=`PhysicalMaterial material;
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
#endif`,k2=`uniform sampler2D dfgLUT;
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
}`,X2=`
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
#endif`,W2=`#if defined( RE_IndirectDiffuse )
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
#endif`,q2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eD=`#if defined( USE_POINTS_UV )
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
#endif`,nD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aD=`#if defined( USE_MORPHCOLORS )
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
#endif`,rD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oD=`#ifdef USE_MORPHTARGETS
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
#endif`,lD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uD=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pD=`#ifdef USE_NORMALMAP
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
#endif`,mD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_D=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vD=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yD=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xD=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ED=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DD=`float getShadowMask() {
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
}`,ND=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LD=`#ifdef USE_SKINNING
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
#endif`,UD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OD=`#ifdef USE_SKINNING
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
#endif`,ID=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,PD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zD=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,FD=`#ifdef USE_TRANSMISSION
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
#endif`,HD=`#ifdef USE_TRANSMISSION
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
#endif`,GD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WD=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qD=`uniform sampler2D t2D;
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
}`,YD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZD=`uniform float backgroundBlurriness;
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
}`,KD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JD=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jD=`#include <common>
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
}`,QD=`#if DEPTH_PACKING == 3200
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
}`,$D=`#define DISTANCE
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
}`,tN=`#define DISTANCE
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
}`,eN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iN=`uniform float scale;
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
}`,sN=`uniform vec3 diffuse;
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
}`,aN=`#include <common>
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
}`,rN=`uniform vec3 diffuse;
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
}`,oN=`#define LAMBERT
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
}`,lN=`#define LAMBERT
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
}`,cN=`#define MATCAP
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
}`,uN=`#define MATCAP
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
}`,hN=`#define NORMAL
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
}`,fN=`#define NORMAL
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
}`,dN=`#define PHONG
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
}`,pN=`#define PHONG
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
}`,mN=`#define STANDARD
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
}`,gN=`#define STANDARD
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
}`,_N=`#define TOON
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
}`,vN=`#define TOON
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
}`,yN=`uniform float size;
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
}`,xN=`uniform vec3 diffuse;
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
}`,SN=`#include <common>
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
}`,MN=`uniform vec3 color;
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
}`,bN=`uniform float rotation;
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
}`,TN=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:q3,alphahash_pars_fragment:Y3,alphamap_fragment:Z3,alphamap_pars_fragment:K3,alphatest_fragment:J3,alphatest_pars_fragment:j3,aomap_fragment:Q3,aomap_pars_fragment:$3,batching_pars_vertex:t2,batching_vertex:e2,begin_vertex:n2,beginnormal_vertex:i2,bsdfs:s2,iridescence_fragment:a2,bumpmap_pars_fragment:r2,clipping_planes_fragment:o2,clipping_planes_pars_fragment:l2,clipping_planes_pars_vertex:c2,clipping_planes_vertex:u2,color_fragment:h2,color_pars_fragment:f2,color_pars_vertex:d2,color_vertex:p2,common:m2,defaultnormal_vertex:g2,displacementmap_pars_vertex:_2,displacementmap_vertex:v2,emissivemap_fragment:y2,emissivemap_pars_fragment:x2,colorspace_fragment:S2,colorspace_pars_fragment:M2,envmap_fragment:b2,envmap_common_pars_fragment:T2,envmap_pars_fragment:E2,envmap_pars_vertex:A2,envmap_physical_pars_fragment:B2,envmap_vertex:w2,fog_vertex:C2,fog_pars_vertex:R2,fog_fragment:D2,fog_pars_fragment:N2,gradientmap_pars_fragment:L2,lightmap_pars_fragment:U2,lights_lambert_fragment:O2,lights_lambert_pars_fragment:I2,lights_pars_begin:P2,lights_toon_fragment:z2,lights_toon_pars_fragment:F2,lights_phong_fragment:H2,lights_phong_pars_fragment:G2,lights_physical_fragment:V2,lights_physical_pars_fragment:k2,lights_fragment_begin:X2,lights_fragment_maps:W2,lights_fragment_end:q2,lightprobes_pars_fragment:Y2,logdepthbuf_fragment:Z2,logdepthbuf_pars_fragment:K2,logdepthbuf_pars_vertex:J2,logdepthbuf_vertex:j2,map_fragment:Q2,map_pars_fragment:$2,map_particle_fragment:tD,map_particle_pars_fragment:eD,metalnessmap_fragment:nD,metalnessmap_pars_fragment:iD,morphinstance_vertex:sD,morphcolor_vertex:aD,morphnormal_vertex:rD,morphtarget_pars_vertex:oD,morphtarget_vertex:lD,normal_fragment_begin:cD,normal_fragment_maps:uD,normal_pars_fragment:hD,normal_pars_vertex:fD,normal_vertex:dD,normalmap_pars_fragment:pD,clearcoat_normal_fragment_begin:mD,clearcoat_normal_fragment_maps:gD,clearcoat_pars_fragment:_D,iridescence_pars_fragment:vD,opaque_fragment:yD,packing:xD,premultiplied_alpha_fragment:SD,project_vertex:MD,dithering_fragment:bD,dithering_pars_fragment:TD,roughnessmap_fragment:ED,roughnessmap_pars_fragment:AD,shadowmap_pars_fragment:wD,shadowmap_pars_vertex:CD,shadowmap_vertex:RD,shadowmask_pars_fragment:DD,skinbase_vertex:ND,skinning_pars_vertex:LD,skinning_vertex:UD,skinnormal_vertex:OD,specularmap_fragment:ID,specularmap_pars_fragment:PD,tonemapping_fragment:BD,tonemapping_pars_fragment:zD,transmission_fragment:FD,transmission_pars_fragment:HD,uv_pars_fragment:GD,uv_pars_vertex:VD,uv_vertex:kD,worldpos_vertex:XD,background_vert:WD,background_frag:qD,backgroundCube_vert:YD,backgroundCube_frag:ZD,cube_vert:KD,cube_frag:JD,depth_vert:jD,depth_frag:QD,distance_vert:$D,distance_frag:tN,equirect_vert:eN,equirect_frag:nN,linedashed_vert:iN,linedashed_frag:sN,meshbasic_vert:aN,meshbasic_frag:rN,meshlambert_vert:oN,meshlambert_frag:lN,meshmatcap_vert:cN,meshmatcap_frag:uN,meshnormal_vert:hN,meshnormal_frag:fN,meshphong_vert:dN,meshphong_frag:pN,meshphysical_vert:mN,meshphysical_frag:gN,meshtoon_vert:_N,meshtoon_frag:vN,points_vert:yN,points_frag:xN,shadow_vert:SN,shadow_frag:MN,sprite_vert:bN,sprite_frag:TN},Xu=class extends vi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ru(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),a=new bs({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Fr});a.uniforms.tEquirect.value=n;let r=new Ye(s,a),o=n.minFilter;return n.minFilter===Gr&&(n.minFilter=Vn),new Sl(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Hp=class{constructor(t,n){this._renderer=t,this._name=n,this._cubeCamera=new Sl(1,10,null),this._boxMesh=new Ye(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,n){let i;return t.mapping===ta||t.mapping===Ja?(this._cubemapMaterial===null&&(this._cubemapMaterial=QT(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jT(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(n,0,i),n}render(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=QT(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jT(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gp(e,t,n){return new Xu(e,{minFilter:Gr,generateMipmaps:t,type:ji,colorSpace:Kc,depthBuffer:n})}function Cl(e,t,n){return new bs({name:e,uniforms:t,vertexShader:re.cube_vert,fragmentShader:n,side:En,blending:Fr,depthTest:!1,depthWrite:!1})}function jT(e){return Cl(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function QT(e){return Cl(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var EN=256,$T=256,AN=512,bv=class{constructor(t){this._cubeMapGenerator=new Hp(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,n,i=null){let s=n*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Hu(6/a),16),EN),o=Math.min(2*r,$T),l=2/o,c=2/r,u=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Gp(r,!1,!1),i.texture.minFilter=Vn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wN());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let n=t.image,s=t.mapping===ta||t.mapping===Ja?n[0].width||n[0].image.width:n.width/8,a=Math.min(Math.max(Hu(s),$T),AN);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gp(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function wN(){return Cl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Cs={basic:{uniforms:On([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:On([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:On([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:On([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:On([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new le(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:On([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:On([Dt.points,Dt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:On([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:On([Dt.common,Dt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:On([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:On([Dt.sprite,Dt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:On([Dt.common,Dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:On([Dt.lights,Dt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Cs.physical={uniforms:On([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var zp={r:0,b:0,g:0},CN=new Te,yE=new jt;yE.set(-1,0,0,0,1,0,0,0,1);function RN(e,t,n,i,s,a){let r=new le(0),o=s===!0?0:1,l,c,u=null,p=0,h=null,f=new WeakMap,_=null;function S(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let g=E.mapping;(g===ta||g===Ja||g===Nu||g===Lu)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=v(A):E=t.get(E)}return E}function v(A){let E=A.background,g=f.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(A,g));let b=A.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==b){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new bv(e)),g.renderTarget=_.fromTexture(E,b,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function d(A){let E=!1,g=S(A);g===null?y(r,o):g&&g.isColor&&(y(g,1),E=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(A,E){let g=S(E);g&&g.isCubeTexture?(c===void 0&&(c=new Ye(new Ms(1,1,1),new bs({name:"BackgroundCubeMaterial",uniforms:Xr(Cs.backgroundCube.uniforms),vertexShader:Cs.backgroundCube.vertexShader,fragmentShader:Cs.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(CN.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yE),c.material.toneMapped=me.getTransfer(g.colorSpace)!==be,(u!==g||p!==g.version||h!==e.toneMapping)&&(c.material.needsUpdate=!0,u=g,p=g.version,h=e.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ye(new Br(2,2),new bs({name:"BackgroundMaterial",uniforms:Xr(Cs.background.uniforms),vertexShader:Cs.background.vertexShader,fragmentShader:Cs.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=me.getTransfer(g.colorSpace)!==be,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||p!==g.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,u=g,p=g.version,h=e.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,E){A.getRGB(zp,_v(e)),n.buffers.color.setClear(zp.r,zp.g,zp.b,E,a)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return r},setClearColor:function(A,E=1){r.set(A),o=E,y(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(r,o)},render:d,addToRenderList:m,dispose:x}}function DN(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(O,B,U,z,G){let J=!1,X=p(O,z,U,B);a!==X&&(a=X,c(a.object)),J=f(O,z,U,G),J&&_(O,z,U,G),G!==null&&t.update(G,e.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,x(O,B,U,z),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return e.createVertexArray()}function c(O){return e.bindVertexArray(O)}function u(O){return e.deleteVertexArray(O)}function p(O,B,U,z){let G=z.wireframe===!0,J=i[B.id];J===void 0&&(J={},i[B.id]=J);let X=O.isInstancedMesh===!0?O.id:0,at=J[X];at===void 0&&(at={},J[X]=at);let Y=at[U.id];Y===void 0&&(Y={},at[U.id]=Y);let rt=Y[G];return rt===void 0&&(rt=h(l()),Y[G]=rt),rt}function h(O){let B=[],U=[],z=[];for(let G=0;G<n;G++)B[G]=0,U[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:z,object:O,attributes:{},index:null}}function f(O,B,U,z){let G=a.attributes,J=B.attributes,X=0,at=U.getAttributes();for(let Y in at)if(at[Y].location>=0){let k=G[Y],Z=J[Y];if(Z===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(Z=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(Z=O.instanceColor)),k===void 0||k.attribute!==Z||Z&&k.data!==Z.data)return!0;X++}return a.attributesNum!==X||a.index!==z}function _(O,B,U,z){let G={},J=B.attributes,X=0,at=U.getAttributes();for(let Y in at)if(at[Y].location>=0){let k=J[Y];k===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(k=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(k=O.instanceColor));let Z={};Z.attribute=k,k&&k.data&&(Z.data=k.data),G[Y]=Z,X++}a.attributes=G,a.attributesNum=X,a.index=z}function S(){let O=a.newAttributes;for(let B=0,U=O.length;B<U;B++)O[B]=0}function v(O){d(O,0)}function d(O,B){let U=a.newAttributes,z=a.enabledAttributes,G=a.attributeDivisors;U[O]=1,z[O]===0&&(e.enableVertexAttribArray(O),z[O]=1),G[O]!==B&&(e.vertexAttribDivisor(O,B),G[O]=B)}function m(){let O=a.newAttributes,B=a.enabledAttributes;for(let U=0,z=B.length;U<z;U++)B[U]!==O[U]&&(e.disableVertexAttribArray(U),B[U]=0)}function y(O,B,U,z,G,J,X){X===!0?e.vertexAttribIPointer(O,B,U,G,J):e.vertexAttribPointer(O,B,U,z,G,J)}function x(O,B,U,z){S();let G=z.attributes,J=U.getAttributes(),X=B.defaultAttributeValues;for(let at in J){let Y=J[at];if(Y.location>=0){let rt=G[at];if(rt===void 0&&(at==="instanceMatrix"&&O.instanceMatrix&&(rt=O.instanceMatrix),at==="instanceColor"&&O.instanceColor&&(rt=O.instanceColor)),rt!==void 0){let k=rt.normalized,Z=rt.itemSize,mt=t.get(rt);if(mt===void 0)continue;let P=mt.buffer,j=mt.type,ot=mt.bytesPerElement,gt=j===e.INT||j===e.UNSIGNED_INT||rt.gpuType===ep;if(rt.isInterleavedBufferAttribute){let lt=rt.data,vt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,$t=rt.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Ut=0;Ut<Y.locationSize;Ut++)d(Y.location+Ut,lt.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ut=0;Ut<Y.locationSize;Ut++)v(Y.location+Ut);e.bindBuffer(e.ARRAY_BUFFER,P);for(let Ut=0;Ut<Y.locationSize;Ut++)y(Y.location+Ut,Z/Y.locationSize,j,k,vt*ot,($t+Z/Y.locationSize*Ut)*ot,gt)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<Y.locationSize;lt++)d(Y.location+lt,rt.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<Y.locationSize;lt++)v(Y.location+lt);e.bindBuffer(e.ARRAY_BUFFER,P);for(let lt=0;lt<Y.locationSize;lt++)y(Y.location+lt,Z/Y.locationSize,j,k,Z*ot,Z/Y.locationSize*lt*ot,gt)}}else if(X!==void 0){let k=X[at];if(k!==void 0)switch(k.length){case 2:e.vertexAttrib2fv(Y.location,k);break;case 3:e.vertexAttrib3fv(Y.location,k);break;case 4:e.vertexAttrib4fv(Y.location,k);break;default:e.vertexAttrib1fv(Y.location,k)}}}}m()}function A(){D();for(let O in i){let B=i[O];for(let U in B){let z=B[U];for(let G in z){let J=z[G];for(let X in J)u(J[X].object),delete J[X];delete z[G]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;let B=i[O.id];for(let U in B){let z=B[U];for(let G in z){let J=z[G];for(let X in J)u(J[X].object),delete J[X];delete z[G]}}delete i[O.id]}function g(O){for(let B in i){let U=i[B];for(let z in U){let G=U[z];if(G[O.id]===void 0)continue;let J=G[O.id];for(let X in J)u(J[X].object),delete J[X];delete G[O.id]}}}function b(O){for(let B in i){let U=i[B],z=O.isInstancedMesh===!0?O.id:0,G=U[z];if(G!==void 0){for(let J in G){let X=G[J];for(let at in X)u(X[at].object),delete X[at];delete G[J]}delete U[z],Object.keys(U).length===0&&delete i[B]}}}function D(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:v,disableUnusedAttributes:m}}function NN(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,u){u!==0&&(e.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];n.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function LN(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==Qi&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ti&&g!==Si&&!b&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:x,maxSamples:A,samples:E}}function UN(e){let t=this,n=null,i=0,s=!1,a=!1,r=new mi,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let f=p.length!==0||h||i!==0||s;return s=h,i=p.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,h){n=u(p,h,0)},this.setState=function(p,h,f){let _=p.clippingPlanes,S=p.clipIntersection,v=p.clipShadows,d=e.get(p);if(!s||_===null||_.length===0||a&&!v)a?u(null):c();else{let m=a?0:i,y=m*4,x=d.clippingState||null;l.value=x,x=u(_,h,y,f);for(let A=0;A!==y;++A)x[A]=n[A];d.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,h,f,_){let S=p!==null?p.length:0,v=null;if(S!==0){if(v=l.value,_!==!0||v===null){let d=f+S*4,m=h.matrixWorldInverse;o.getNormalMatrix(m),(v===null||v.length<d)&&(v=new Float32Array(d));for(let y=0,x=f;y!==S;++y,x+=4)r.copy(p[y]).applyMatrix4(m,o),r.normal.toArray(v,x),v[x+3]=r.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,v}}var tE=256,ON=3,IN=20,xE=256,SE=16,PN=3,BN=new I,zN=new le,wl=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hp(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=BN}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(zN));let v=new Sl(i,s,u);return v.position.copy(o),v.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=_,t.background=S,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(tE,Hu(t))}_fromTexture(t,n){t.mapping===ta||t.mapping===Ja?this._setSize(t.image.length===0?tE:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=Gp(t,!1,!1),i=Math.log2(t)-ON;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gp(n,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=FN(),this._integrationMaterial=HN());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/SE);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-PN)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(xE*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=GN());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,i)}};function FN(){return Cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xE}u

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
	`)}function HN(){return Cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:SE}},`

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
	`)}function GN(){return Cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${IN}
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
	`)}function VN(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?r(h):a(h)}function a(h){if(h&&h.isTexture){let f=h.mapping;if(f===Nu||f===Lu)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let S=new Xu(_.height);return S.fromEquirectangularTexture(e,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,_=f===Nu||f===Lu,S=f===ta||f===Ja;if(_||S){let v=n.get(h),d=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new wl(e)),v=_?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,n.set(h,v),v.texture;if(v!==void 0)return v.texture;{let m=h.image;return _&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new wl(e)),v=_?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,n.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function o(h,f){return f===Nu?h.mapping=ta:f===Lu&&(h.mapping=Ja),h}function l(h){let f=0,_=6;for(let S=0;S<_;S++)h[S]!==void 0&&f++;return f===_}function c(h){let f=h.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let _=n.get(f);_!==void 0&&(n.delete(f),_.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function kN(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&vs("WebGLRenderer: "+i+" extension not supported."),s}}}function XN(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let v in _.attributes)t.remove(_.attributes[v]);_.removeEventListener("dispose",o),delete s[_.id],r.unregister(_);let S=a.get(_);S&&(t.remove(S),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function u(_){let S=_.attributes;for(let v in S)t.update(S[v],e.ARRAY_BUFFER)}function p(_){let S=_.index,v=_.attributes.position,d=0;if(v===void 0)return;let m=S!==null?S.count:v.count-1,y=v.count>=65535?eu:tu,x=new y(Math.ceil(m/3)*6,1),A=x.array;if(S!==null){let g=S.array;d=S.version;for(let b=0,D=0;b<m;b+=3){let C=g[b+0],O=g[b+1],B=g[b+2];A[D++]=C,A[D++]=O,A[D++]=O,A[D++]=B,A[D++]=B,A[D++]=C}}else{d=v.version;for(let g=0,b=0;g<m;g+=3){let D=g+0,C=g+1,O=g+2;A[b++]=D,A[b++]=C,A[b++]=C,A[b++]=O,A[b++]=O,A[b++]=D}}x.version=d;let E=a.get(_);E&&t.remove(E),a.set(_,x)}function h(_){let S=a.get(_);if(S){let v=_.index;v!==null&&S.version<v.version&&p(_)}else p(_);return a.get(_)}function f(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function WN(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,h){e.drawElements(i,h,a,p*r),n.update(h,i,1)}function c(p,h,f){f!==0&&(e.drawElementsInstanced(i,h,a,p*r,f),n.update(h,i,f))}function u(p,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,p,0,f);let S=0;for(let v=0;v<f;v++)S+=h[v];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qN(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Xt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function YN(e,t,n){let i=new WeakMap,s=new ze;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==p){let D=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],y=0;f===!0&&(y=1),_===!0&&(y=2),S===!0&&(y=3);let x=o.attributes.position.count*y,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*A*4*p),g=new Qc(E,x,A,p);g.type=Si,g.needsUpdate=!0;let b=y*4;for(let C=0;C<p;C++){let O=v[C],B=d[C],U=m[C],z=x*A*4*C;for(let G=0;G<O.count;G++){let J=G*b;f===!0&&(s.fromBufferAttribute(O,G),E[z+J+0]=s.x,E[z+J+1]=s.y,E[z+J+2]=s.z,E[z+J+3]=0),_===!0&&(s.fromBufferAttribute(B,G),E[z+J+4]=s.x,E[z+J+5]=s.y,E[z+J+6]=s.z,E[z+J+7]=0),S===!0&&(s.fromBufferAttribute(U,G),E[z+J+8]=s.x,E[z+J+9]=s.y,E[z+J+10]=s.z,E[z+J+11]=U.itemSize===4?s.w:1)}}h={count:p,texture:g,size:new dt(x,A)},i.set(o,h),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:a}}function ZN(e,t,n,i,s){let a=new WeakMap;function r(c){let u=s.render.frame,p=c.geometry,h=t.get(c,p);if(a.get(h)!==u&&(t.update(h),a.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return h}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:r,dispose:o}}var KN={[K_]:"LINEAR_TONE_MAPPING",[J_]:"REINHARD_TONE_MAPPING",[j_]:"CINEON_TONE_MAPPING",[Du]:"ACES_FILMIC_TONE_MAPPING",[$_]:"AGX_TONE_MAPPING",[tv]:"NEUTRAL_TONE_MAPPING",[Q_]:"CUSTOM_TONE_MAPPING"};function JN(e,t,n,i,s,a){let r=new vi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new $n;u.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $e([0,2,0,0,2,0],2));let p=new Fd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ye(u,p),f=new zr(-1,1,1,-1,0,1),_=null,S=null,v=!1,d,m=null,y=[],x=!1,A=performance.now();this.setSize=function(E,g){r.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let b=0;b<y.length;b++){let D=y[b];D.setSize&&D.setSize(E,g)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;let g=r.width,b=r.height;y.length>0&&o===null&&(o=new vi(g,b,{type:ji,depthBuffer:!1,stencilBuffer:!1}),l=new vi(g,b,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&y.some(C=>C.needsDepthTexture===!0);D!==(r.depthTexture!==null)&&(D===!0&&c===null&&(c=new $s(g,b),a===!0&&(c.format=As,c.type=Vr)),r.dispose(),r.depthTexture=D?c:null,r.resolveDepthBuffer=D,r.storeMultisampledDepthBuffer=D);for(let C=0;C<y.length;C++){let O=y[C];O.setSize&&O.setSize(g,b),D&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(E,g){if(v||E.toneMapping===Es&&y.length===0)return!1;if(m=g,g!==null){let b=g.width,D=g.height;(r.width!==b||r.height!==D)&&this.setSize(b,D)}return x===!1&&E.setRenderTarget(r),d=E.toneMapping,E.toneMapping=Es,!0},this.hasRenderPass=function(){return x},this.end=function(E){E.toneMapping=d,v=!0;let g=performance.now(),b=(g-A)/1e3;A=g;let D=r,C=o;for(let O=0;O<y.length;O++){let B=y[O];B.enabled!==!1&&(B.render(E,C,D,b),B.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(_!==E.outputColorSpace||S!==E.toneMapping){_=E.outputColorSpace,S=E.toneMapping,p.defines={},me.getTransfer(_)===be&&(p.defines.SRGB_TRANSFER="");let O=KN[S];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(m),E.render(h,f),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var ME=new kn,bE=new $s(1,1),TE=new lu(1),EE=new Qc,AE=new Rd,wE=new ru,eE=[],nE=[],iE=new Float32Array(16),sE=new Float32Array(9),aE=new Float32Array(4);function Rl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=eE[s];if(a===void 0&&(a=new Float32Array(s),eE[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function un(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function hn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function kp(e,t){let n=nE[t];n===void 0&&(n=new Int32Array(t),nE[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function jN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function QN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2fv(this.addr,t),hn(n,t)}}function $N(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(un(n,t))return;e.uniform3fv(this.addr,t),hn(n,t)}}function tL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4fv(this.addr,t),hn(n,t)}}function eL(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hn(n,t)}else{if(un(n,i))return;aE.set(i),e.uniformMatrix2fv(this.addr,!1,aE),hn(n,i)}}function nL(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hn(n,t)}else{if(un(n,i))return;sE.set(i),e.uniformMatrix3fv(this.addr,!1,sE),hn(n,i)}}function iL(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hn(n,t)}else{if(un(n,i))return;iE.set(i),e.uniformMatrix4fv(this.addr,!1,iE),hn(n,i)}}function sL(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function aL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2iv(this.addr,t),hn(n,t)}}function rL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3iv(this.addr,t),hn(n,t)}}function oL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4iv(this.addr,t),hn(n,t)}}function lL(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2uiv(this.addr,t),hn(n,t)}}function uL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3uiv(this.addr,t),hn(n,t)}}function hL(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4uiv(this.addr,t),hn(n,t)}}function Xp(e){return e.version===0&&(e.compareFunction=hv,e.needsUpdate=!0),e}function fL(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=Xp(bE):a=ME,n.setTexture2D(t||a,s)}function dL(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||AE,s)}function pL(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Xp(TE):a=wE,n.setTextureCube(t||a,s)}function mL(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||EE,s)}function gL(e){switch(e){case 5126:return jN;case 35664:return QN;case 35665:return $N;case 35666:return tL;case 35674:return eL;case 35675:return nL;case 35676:return iL;case 5124:case 35670:return sL;case 35667:case 35671:return aL;case 35668:case 35672:return rL;case 35669:case 35673:return oL;case 5125:return lL;case 36294:return cL;case 36295:return uL;case 36296:return hL;case 35678:case 36198:case 36298:case 36306:case 35682:return fL;case 35679:case 36299:case 36307:return dL;case 35680:case 36300:case 36308:case 36293:return pL;case 36289:case 36303:case 36311:case 36292:return mL}}function _L(e,t){e.uniform1fv(this.addr,t)}function vL(e,t){let n=Rl(t,this.size,2);e.uniform2fv(this.addr,n)}function yL(e,t){let n=Rl(t,this.size,3);e.uniform3fv(this.addr,n)}function xL(e,t){let n=Rl(t,this.size,4);e.uniform4fv(this.addr,n)}function SL(e,t){let n=Rl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ML(e,t){let n=Rl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function bL(e,t){let n=Rl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function TL(e,t){e.uniform1iv(this.addr,t)}function EL(e,t){e.uniform2iv(this.addr,t)}function AL(e,t){e.uniform3iv(this.addr,t)}function wL(e,t){e.uniform4iv(this.addr,t)}function CL(e,t){e.uniform1uiv(this.addr,t)}function RL(e,t){e.uniform2uiv(this.addr,t)}function DL(e,t){e.uniform3uiv(this.addr,t)}function NL(e,t){e.uniform4uiv(this.addr,t)}function LL(e,t,n){let i=this.cache,s=t.length,a=kp(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=Xp(bE):r=ME;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function UL(e,t,n){let i=this.cache,s=t.length,a=kp(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||AE,a[r])}function OL(e,t,n){let i=this.cache,s=t.length,a=kp(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Xp(TE):r=wE;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function IL(e,t,n){let i=this.cache,s=t.length,a=kp(n,s);un(i,a)||(e.uniform1iv(this.addr,a),hn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||EE,a[r])}function PL(e){switch(e){case 5126:return _L;case 35664:return vL;case 35665:return yL;case 35666:return xL;case 35674:return SL;case 35675:return ML;case 35676:return bL;case 5124:case 35670:return TL;case 35667:case 35671:return EL;case 35668:case 35672:return AL;case 35669:case 35673:return wL;case 5125:return CL;case 36294:return RL;case 36295:return DL;case 36296:return NL;case 35678:case 36198:case 36298:case 36306:case 35682:return LL;case 35679:case 36299:case 36307:return UL;case 35680:case 36300:case 36308:case 36293:return OL;case 36289:case 36303:case 36311:case 36292:return IL}}var Tv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=gL(n.type)}},Ev=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=PL(n.type)}},Av=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},Sv=/(\w+)(\])?(\[|\.)?/g;function rE(e,t){e.seq.push(t),e.map[t.id]=t}function BL(e,t,n){let i=e.name,s=i.length;for(Sv.lastIndex=0;;){let a=Sv.exec(i),r=Sv.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){rE(n,c===void 0?new Tv(o,e,t):new Ev(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new Av(o),rE(n,p)),n=p}}}var Al=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);BL(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function oE(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var zL=37297,FL=0;function HL(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var lE=new jt;function GL(e){me._getMatrix(lE,me.workingColorSpace,e);let t=`mat3( ${lE.elements.map(n=>n.toFixed(4))} )`;switch(me.getTransfer(e)){case Jc:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function cE(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+HL(e.getShaderSource(t),o)}else return a}function VL(e,t){let n=GL(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kL={[K_]:"Linear",[J_]:"Reinhard",[j_]:"Cineon",[Du]:"ACESFilmic",[$_]:"AgX",[tv]:"Neutral",[Q_]:"Custom"};function XL(e,t){let n=kL[t];return n===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Fp=new I;function WL(){me.getLuminanceCoefficients(Fp);let e=Fp.x.toFixed(4),t=Fp.y.toFixed(4),n=Fp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qL(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ku).join(`
`)}function YL(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function ZL(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function ku(e){return e!==""}function uE(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hE(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var KL=/^[ \t]*#include +<([\w\d./]+)>/gm;function wv(e){return e.replace(KL,JL)}function JL(e,t){let n=re[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wv(n)}var jL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fE(e){return e.replace(jL,QL)}function QL(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function dE(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var $L={[Ru]:"SHADOWMAP_TYPE_PCF",[bl]:"SHADOWMAP_TYPE_VSM"};function tU(e){return $L[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eU={[Ja]:"ENVMAP_MODE_REFRACTION"};function nU(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":eU[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iU={[$d]:"ENVMAP_BLENDING_MULTIPLY",[ET]:"ENVMAP_BLENDING_MIX",[AT]:"ENVMAP_BLENDING_ADD"};function sU(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":iU[e.combine]||"ENVMAP_BLENDING_NONE"}function aU(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=tU(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=nU(n),p=sU(n),h=qL(n),f=YL(a),_=s.createProgram(),S,v,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(ku).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(ku).join(`
`),v.length>0&&(v+=`
`)):(S=[dE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ku).join(`
`),v=[dE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Es?"#define TONE_MAPPING":"",n.toneMapping!==Es?re.tonemapping_pars_fragment:"",n.toneMapping!==Es?XL("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,VL("linearToOutputTexel",n.outputColorSpace),WL(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ku).join(`
`)),r=wv(r),r=uE(r,n),r=hE(r,n),o=wv(o),o=uE(o,n),o=hE(o,n),r=fE(r),o=fE(o),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",n.glslVersion===fv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===fv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let m=d+S+r,y=d+v+o,x=oE(s,s.VERTEX_SHADER,m),A=oE(s,s.FRAGMENT_SHADER,y);s.attachShader(_,x),s.attachShader(_,A),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(C){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(x)||"",U=s.getShaderInfoLog(A)||"",z=O.trim(),G=B.trim(),J=U.trim(),X=!0,at=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,_,x,A);else{let Y=cE(s,x,"vertex"),rt=cE(s,A,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+Y+`
`+rt)}else z!==""?Wt("WebGLProgram: Program Info Log:",z):(G===""||J==="")&&(at=!1);at&&(C.diagnostics={runnable:X,programLog:z,vertexShader:{log:G,prefix:S},fragmentShader:{log:J,prefix:v}})}s.deleteShader(x),s.deleteShader(A),g=new Al(s,_),b=ZL(s,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,zL)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=FL++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=A,this}var rU=0,Cv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Rv(t),n.set(t,i)),i}},Rv=class{constructor(t){this.id=rU++,this.code=t,this.usedTimes=0}};function oU(e){return e===ja||e===Bu||e===zu}function lU(e,t,n,i,s,a){let r=new ml,o=new Cv,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,D,C,O,B){let U=C.fog,z=O.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,X=t.get(g.envMap||G,J),at=h[g.type],Y=i.precision;g.precision!==null&&(Y=i.getMaxPrecision(g.precision),Y!==g.precision&&Wt("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let rt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,k=rt!==void 0?rt.length:0,Z=0;z.morphAttributes.position!==void 0&&(Z=1),z.morphAttributes.normal!==void 0&&(Z=2),z.morphAttributes.color!==void 0&&(Z=3);let mt,P,j,ot;if(at){let Rt=Cs[at];mt=Rt.vertexShader,P=Rt.fragmentShader}else{mt=g.vertexShader,P=g.fragmentShader;let Rt=o.getVertexShaderStage(g),ae=o.getFragmentShaderStage(g);o.update(g,Rt,ae),j=Rt.id,ot=ae.id}let gt=e.getRenderTarget(),lt=e.state.buffers.depth.getReversed(),vt=O.isInstancedMesh===!0,$t=O.isBatchedMesh===!0,Ut=!!g.map,Ht=!!g.matcap,Jt=!!X,tt=Jt&&X.isPMREMTexture===!0,ft=!!g.aoMap,pt=!!g.lightMap,wt=!!g.bumpMap&&g.wireframe===!1,xt=!!g.normalMap,Vt=!!g.displacementMap,Ot=!!g.emissiveMap,ee=!!g.metalnessMap,Yt=!!g.roughnessMap,fe=g.anisotropy>0,N=g.clearcoat>0,Fe=g.diffuseRoughness>0,q=g.dispersion>0,yt=g.retroreflectivity>0,nt=g.iridescence>0,te=g.sheen>0,Lt=g.transmission>0,kt=fe&&!!g.anisotropyMap,w=N&&!!g.clearcoatMap,M=N&&!!g.clearcoatNormalMap,F=N&&!!g.clearcoatRoughnessMap,ct=Fe&&!!g.diffuseRoughnessMap,it=nt&&!!g.iridescenceMap,St=nt&&!!g.iridescenceThicknessMap,bt=te&&!!g.sheenColorMap,Q=te&&!!g.sheenRoughnessMap,$=!!g.specularMap,Mt=!!g.specularColorMap,It=!!g.specularIntensityMap,R=Lt&&!!g.transmissionMap,K=Lt&&!!g.thicknessMap,ut=!!g.gradientMap,_t=!!g.alphaMap,At=g.alphaTest>0,Ct=!!g.alphaHash,qt=!!g.extensions,ht=Es;g.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(ht=e.toneMapping);let ie=tt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ft={shaderID:at,shaderType:g.type,shaderName:g.name,vertexShader:mt,fragmentShader:P,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:ot,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:$t,batchingColor:$t&&O._colorsTexture!==null,instancing:vt,instancingColor:vt&&O.instanceColor!==null,instancingMorph:vt&&O.morphTexture!==null,outputColorSpace:gt===null?e.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ut,matcap:Ht,envMap:Jt,envMapMode:Jt&&X.mapping,envMapPMREM:tt,envMapMaxLod:tt?ie.length-1:null,envMapSize:tt?ie[0].width:null,aoMap:ft,lightMap:pt,bumpMap:wt,normalMap:xt,displacementMap:Vt,emissiveMap:Ot,normalMapObjectSpace:xt&&g.normalMapType===RT,normalMapTangentSpace:xt&&g.normalMapType===Fu,packedNormalMap:xt&&g.normalMapType===Fu&&oU(g.normalMap.format),metalnessMap:ee,roughnessMap:Yt,anisotropy:fe,anisotropyMap:kt,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:Fe,diffuseRoughnessMap:ct,dispersion:q,retroreflection:yt,iridescence:nt,iridescenceMap:it,iridescenceThicknessMap:St,sheen:te,sheenColorMap:bt,sheenRoughnessMap:Q,specularMap:$,specularColorMap:Mt,specularIntensityMap:It,transmission:Lt,transmissionMap:R,thicknessMap:K,gradientMap:ut,opaque:g.transparent===!1&&g.blending===Tl&&g.alphaToCoverage===!1,alphaMap:_t,alphaTest:At,alphaHash:Ct,combine:g.combine,mapUv:Ut&&f(g.map.channel),aoMapUv:ft&&f(g.aoMap.channel),lightMapUv:pt&&f(g.lightMap.channel),bumpMapUv:wt&&f(g.bumpMap.channel),normalMapUv:xt&&f(g.normalMap.channel),displacementMapUv:Vt&&f(g.displacementMap.channel),emissiveMapUv:Ot&&f(g.emissiveMap.channel),metalnessMapUv:ee&&f(g.metalnessMap.channel),roughnessMapUv:Yt&&f(g.roughnessMap.channel),anisotropyMapUv:kt&&f(g.anisotropyMap.channel),clearcoatMapUv:w&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(g.sheenRoughnessMap.channel),specularMapUv:$&&f(g.specularMap.channel),specularColorMapUv:Mt&&f(g.specularColorMap.channel),specularIntensityMapUv:It&&f(g.specularIntensityMap.channel),transmissionMapUv:R&&f(g.transmissionMap.channel),thicknessMapUv:K&&f(g.thicknessMap.channel),alphaMapUv:_t&&f(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xt||fe),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(Ut||_t),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&xt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:lt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:Z,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ut&&g.map.isVideoTexture===!0&&me.getTransfer(g.map.colorSpace)===be,decodeVideoTextureEmissive:Ot&&g.emissiveMap.isVideoTexture===!0&&me.getTransfer(g.emissiveMap.colorSpace)===be,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ts,flipSided:g.side===En,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&g.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function S(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)b.push(D),b.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(v(b,g),d(b,g)),b.push(g.customProgramCacheKey),b.join()}function v(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function d(g,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function m(g){let b=h[g.type],D;if(b){let C=Cs[b];D=ZT.clone(C.uniforms)}else D=g.uniforms;return D}function y(g,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new aU(e,b,g,s),c.push(D),u.set(b,D)),D}function x(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:m,acquireProgram:y,releaseProgram:x,releaseShaderCache:A,programs:c,dispose:E}}function cU(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function uU(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function pE(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function mE(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,_,S,v,d){let m=e[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:_,materialVariant:r(h),groupOrder:S,renderOrder:h.renderOrder,z:v,group:d},e[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=_,m.materialVariant=r(h),m.groupOrder=S,m.renderOrder=h.renderOrder,m.z=v,m.group=d),t++,m}function l(h,f,_,S,v,d,m){m.reversedDepth===!0&&(v=-v);let y=o(h,f,_,S,v,d);_.transmission>0?i.push(y):_.transparent===!0?s.push(y):n.push(y)}function c(h,f,_,S,v,d){let m=o(h,f,_,S,v,d);_.transmission>0?i.unshift(m):_.transparent===!0?s.unshift(m):n.unshift(m)}function u(h,f){n.length>1&&n.sort(h||uU),i.length>1&&i.sort(f||pE),s.length>1&&s.sort(f||pE)}function p(){for(let h=t,f=e.length;h<f;h++){let _=e[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:u}}function hU(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new mE,e.set(i,[r])):s>=a.length?(r=new mE,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function fU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new I,color:new le};break;case"SpotLight":n={position:new I,direction:new I,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new le,groundColor:new le};break;case"RectAreaLight":n={color:new le,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=n,n}}}function dU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var pU=0;function mU(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function gU(e){let t=new fU,n=dU(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,a=new Te,r=new Te;function o(c){let u=0,p=0,h=0,f=0,_=0,S=0,v=0,d=0,m=0,y=0,x=0,A=0,E=0,g=0,b=0,D=0;c.sort(mU);for(let O=0,B=c.length;O<B;O++){let U=c[O],z=U.color,G=U.intensity,J=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ja?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=z.r*G,p+=z.g*G,h+=z.b*G;else if(U.isSunLight){let at=t.get(U);if(at.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,rt=n.get(U);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[_]=rt,i.sunShadowMap[_]=X;let k=Y.getViewportCount();for(let Z=0;Z<k;Z++)i.sunShadowMatrix[S+Z]=Y.getMatrix(Z),i.sunShadowCascade[S+Z]=Y._cascadeData[Z];S+=k,_++}i.sun[f]=at,f++}else if(U.isDirectionalLight){let at=t.get(U);if(at.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,rt=n.get(U);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize=Y.mapSize,i.directionalShadow[v]=rt,i.directionalShadowMap[v]=X,i.directionalShadowMatrix[v]=U.shadow.matrix,A++}i.directional[v]=at,v++}else if(U.isSpotLight){let at=t.get(U);at.position.setFromMatrixPosition(U.matrixWorld),at.color.copy(z).multiplyScalar(G),at.distance=J,at.coneCos=Math.cos(U.angle),at.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),at.decay=U.decay,i.spot[m]=at;let Y=U.shadow;if(U.map&&(i.spotLightMap[b]=U.map,b++,Y.updateMatrices(U),U.castShadow&&D++),i.spotLightMatrix[m]=Y.matrix,U.castShadow){let rt=n.get(U);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize=Y.mapSize,i.spotShadow[m]=rt,i.spotShadowMap[m]=X,g++}m++}else if(U.isRectAreaLight){let at=t.get(U);at.color.copy(z).multiplyScalar(G),at.halfWidth.set(U.width*.5,0,0),at.halfHeight.set(0,U.height*.5,0),i.rectArea[y]=at,y++}else if(U.isPointLight){let at=t.get(U);if(at.color.copy(U.color).multiplyScalar(U.intensity),at.distance=U.distance,at.decay=U.decay,U.castShadow){let Y=U.shadow,rt=n.get(U);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize=Y.mapSize,rt.shadowCameraNear=Y.camera.near,rt.shadowCameraFar=Y.camera.far,i.pointShadow[d]=rt,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=U.shadow.matrix,E++}i.point[d]=at,d++}else if(U.isHemisphereLight){let at=t.get(U);at.skyColor.copy(U.color).multiplyScalar(G),at.groundColor.copy(U.groundColor).multiplyScalar(G),i.hemi[x]=at,x++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let C=i.hash;(C.sunLength!==f||C.directionalLength!==v||C.pointLength!==d||C.spotLength!==m||C.rectAreaLength!==y||C.hemiLength!==x||C.numSunShadows!==_||C.numDirectionalShadows!==A||C.numPointShadows!==E||C.numSpotShadows!==g||C.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=v,i.spot.length=m,i.rectArea.length=y,i.point.length=d,i.hemi.length=x,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,C.sunLength=f,C.directionalLength=v,C.pointLength=d,C.spotLength=m,C.rectAreaLength=y,C.hemiLength=x,C.numSunShadows=_,C.numDirectionalShadows=A,C.numPointShadows=E,C.numSpotShadows=g,C.numSpotMaps=b,i.version=pU++)}function l(c,u){let p=0,h=0,f=0,_=0,S=0,v=0,d=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let x=c[m];if(x.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(d),p++}else if(x.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),h++}else if(x.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),_++}else if(x.isRectAreaLight){let A=i.rectArea[S];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(d),r.identity(),a.copy(x.matrixWorld),a.premultiply(d),r.extractRotation(a),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),S++}else if(x.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(d),f++}else if(x.isHemisphereLight){let A=i.hemi[v];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(d),v++}}}return{setup:o,setupView:l,state:i}}function gE(e){let t=new gU(e),n=[],i=[],s=[];function a(p){u.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(n,p)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function _U(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new gE(e),t.set(s,[o])):a>=r.length?(o=new gE(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var vU=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yU=`uniform sampler2D shadow_pass;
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
}`,xU=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],SU=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],_E=new Te,Vu=new I,Mv=new I;function MU(e,t,n){let i=new Va,s=new dt,a=new dt,r=new ze,o=new Hd,l=new Gd,c={},u=n.maxTextureSize,p={[Ka]:En,[En]:Ka,[Ts]:Ts},h=new bs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:vU,fragmentShader:yU}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let _=new $n;_.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ye(_,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let d=this.type;this.render=function(E,g,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===rT&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ru);let D=e.getRenderTarget(),C=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),B=e.state;B.setBlending(Fr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=d!==this.type;U&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=E.length;z<G;z++){let J=E[z],X=J.shadow;if(X===void 0){Wt("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let at=X.getFrameExtents();s.multiply(at),a.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/at.x),s.x=a.x*at.x,X.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/at.y),s.y=a.y*at.y,X.mapSize.y=a.y));let Y=e.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===bl){if(J.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new vi(s.x,s.y,{format:ja,type:ji,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new $s(s.x,s.y,Si),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=ys,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=qe,X.map.depthTexture.magFilter=qe}else J.isPointLight?(X.map=new Xu(s.x),X.map.depthTexture=new lu(s.x,Ji)):(X.map=new vi(s.x,s.y),X.map.depthTexture=new $s(s.x,s.y,Ji)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=ys,this.type===Ru?(X.map.depthTexture.compareFunction=Y?uv:cv,X.map.depthTexture.minFilter=Vn,X.map.depthTexture.magFilter=Vn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=qe,X.map.depthTexture.magFilter=qe);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let rt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,b);let k=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Z=0;Z<rt;Z++){let mt=X.getCamera(Z);if(J.isPointLight){let P=X.camera,j=X.matrix,ot=J.distance||P.far;ot!==P.far&&(P.far=ot,P.updateProjectionMatrix()),Vu.setFromMatrixPosition(J.matrixWorld),P.position.copy(Vu),Mv.copy(P.position),Mv.add(xU[Z]),P.up.copy(SU[Z]),P.lookAt(Mv),P.updateMatrixWorld(),j.makeTranslation(-Vu.x,-Vu.y,-Vu.z),_E.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),X._frustum.setFromProjectionMatrix(_E,P.coordinateSystem,P.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)e.setRenderTarget(X.map,Z),e.clear();else{Z===0&&(e.setRenderTarget(X.map),e.clear());let P=X.getViewport(Z);r.set(a.x*P.x,a.y*P.y,a.x*P.z,a.y*P.w),B.viewport(r)}i=X.getFrustum(Z),x(g,b,mt,J,k,this.type)}X.isPointLightShadow!==!0&&this.type===bl&&m(X,b),X.needsUpdate=!1}d=this.type,v.needsUpdate=!1,e.setRenderTarget(D,C,O)};function m(E,g){let b=t.update(S);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new vi(s.x,s.y,{format:ja,type:ji}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(g,null,b,h,S,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(g,null,b,f,S,null)}function y(E,g,b,D){let C=null,O=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)C=O;else if(C=b.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=C.uuid,U=g.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let G=z[U];G===void 0&&(G=C.clone(),z[U]=G,g.addEventListener("dispose",A)),C=G}if(C.visible=g.visible,C.wireframe=g.wireframe,D===bl?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:p[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=e.properties.get(C);B.light=b}return C}function x(E,g,b,D,C,O){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===bl)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let z=t.update(E),G=E.material;if(Array.isArray(G)){let J=z.groups;for(let X=0,at=J.length;X<at;X++){let Y=J[X],rt=G[Y.materialIndex];if(rt&&rt.visible){let k=y(E,rt,D,O);E.onBeforeShadow(e,E,g,b,z,k,Y),e.renderBufferDirect(b,null,z,k,E,Y),E.onAfterShadow(e,E,g,b,z,k,Y)}}}else if(G.visible){let J=y(E,G,D,O);E.onBeforeShadow(e,E,g,b,z,J,null),e.renderBufferDirect(b,null,z,J,E,null),E.onAfterShadow(e,E,g,b,z,J,null)}}let U=E.children;for(let z=0,G=U.length;z<G;z++)x(U[z],g,b,D,C,O)}function A(E){E.target.removeEventListener("dispose",A);for(let b in c){let D=c[b],C=E.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function bU(e,t){function n(){let R=!1,K=new ze,ut=null,_t=new ze(0,0,0,0);return{setMask:function(At){ut!==At&&!R&&(e.colorMask(At,At,At,At),ut=At)},setLocked:function(At){R=At},setClear:function(At,Ct,qt,ht,ie){ie===!0&&(At*=ht,Ct*=ht,qt*=ht),K.set(At,Ct,qt,ht),_t.equals(K)===!1&&(e.clearColor(At,Ct,qt,ht),_t.copy(K))},reset:function(){R=!1,ut=null,_t.set(-1,0,0,0)}}}function i(){let R=!1,K=!1,ut=null,_t=null,At=null;return{setReversed:function(Ct){if(K!==Ct){let qt=t.get("EXT_clip_control");Ct?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),K=Ct;let ht=At;At=null,this.setClear(ht)}},getReversed:function(){return K},setTest:function(Ct){Ct?lt(e.DEPTH_TEST):vt(e.DEPTH_TEST)},setMask:function(Ct){ut!==Ct&&!R&&(e.depthMask(Ct),ut=Ct)},setFunc:function(Ct){if(K&&(Ct=HT[Ct]),_t!==Ct){switch(Ct){case _d:e.depthFunc(e.NEVER);break;case vd:e.depthFunc(e.ALWAYS);break;case yd:e.depthFunc(e.LESS);break;case ul:e.depthFunc(e.LEQUAL);break;case xd:e.depthFunc(e.EQUAL);break;case Sd:e.depthFunc(e.GEQUAL);break;case Md:e.depthFunc(e.GREATER);break;case bd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_t=Ct}},setLocked:function(Ct){R=Ct},setClear:function(Ct){At!==Ct&&(At=Ct,K&&(Ct=1-Ct),e.clearDepth(Ct))},reset:function(){R=!1,ut=null,_t=null,At=null,K=!1}}}function s(){let R=!1,K=null,ut=null,_t=null,At=null,Ct=null,qt=null,ht=null,ie=null;return{setTest:function(Ft){R||(Ft?lt(e.STENCIL_TEST):vt(e.STENCIL_TEST))},setMask:function(Ft){K!==Ft&&!R&&(e.stencilMask(Ft),K=Ft)},setFunc:function(Ft,Rt,ae){(ut!==Ft||_t!==Rt||At!==ae)&&(e.stencilFunc(Ft,Rt,ae),ut=Ft,_t=Rt,At=ae)},setOp:function(Ft,Rt,ae){(Ct!==Ft||qt!==Rt||ht!==ae)&&(e.stencilOp(Ft,Rt,ae),Ct=Ft,qt=Rt,ht=ae)},setLocked:function(Ft){R=Ft},setClear:function(Ft){ie!==Ft&&(e.clearStencil(Ft),ie=Ft)},reset:function(){R=!1,K=null,ut=null,_t=null,At=null,Ct=null,qt=null,ht=null,ie=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,u={},p={},h={},f=new WeakMap,_=[],S=null,v=!1,d=null,m=null,y=null,x=null,A=null,E=null,g=null,b=new le(0,0,0),D=0,C=!1,O=null,B=null,U=null,z=null,G=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,at=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=at>=1):Y.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=at>=2);let rt=null,k={},Z=e.getParameter(e.SCISSOR_BOX),mt=e.getParameter(e.VIEWPORT),P=new ze().fromArray(Z),j=new ze().fromArray(mt);function ot(R,K,ut,_t){let At=new Uint8Array(4),Ct=e.createTexture();e.bindTexture(R,Ct),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let qt=0;qt<ut;qt++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(K,0,e.RGBA,1,1,_t,0,e.RGBA,e.UNSIGNED_BYTE,At):e.texImage2D(K+qt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,At);return Ct}let gt={};gt[e.TEXTURE_2D]=ot(e.TEXTURE_2D,e.TEXTURE_2D,1),gt[e.TEXTURE_CUBE_MAP]=ot(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[e.TEXTURE_2D_ARRAY]=ot(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),gt[e.TEXTURE_3D]=ot(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(e.DEPTH_TEST),r.setFunc(ul),xt(!1),Vt(k_),lt(e.CULL_FACE),pt(Fr);function lt(R){u[R]!==!0&&(e.enable(R),u[R]=!0)}function vt(R){u[R]!==!1&&(e.disable(R),u[R]=!1)}function $t(R,K){return R===e.FRAMEBUFFER?h[e.DRAW_FRAMEBUFFER]===K&&h[e.READ_FRAMEBUFFER]===K?!1:(e.bindFramebuffer(e.FRAMEBUFFER,K),h[e.DRAW_FRAMEBUFFER]=K,h[e.READ_FRAMEBUFFER]=K,!0):h[R]===K?!1:(e.bindFramebuffer(R,K),h[R]=K,!0)}function Ut(R){return R===e.FRAMEBUFFER&&(R=e.DRAW_FRAMEBUFFER),h[R]||null}function Ht(R,K){let ut=_,_t=!1;if(R){ut=f.get(K),ut===void 0&&(ut=[],f.set(K,ut));let At=R.textures;if(ut.length!==At.length||ut[0]!==e.COLOR_ATTACHMENT0){for(let Ct=0,qt=At.length;Ct<qt;Ct++)ut[Ct]=e.COLOR_ATTACHMENT0+Ct;ut.length=At.length,_t=!0}}else ut[0]!==e.BACK&&(ut[0]=e.BACK,_t=!0);_t&&e.drawBuffers(ut)}function Jt(R){return S!==R?(e.useProgram(R),S=R,!0):!1}let tt={[Hr]:e.FUNC_ADD,[lT]:e.FUNC_SUBTRACT,[cT]:e.FUNC_REVERSE_SUBTRACT};tt[uT]=e.MIN,tt[hT]=e.MAX;let ft={[fT]:e.ZERO,[dT]:e.ONE,[pT]:e.SRC_COLOR,[Y_]:e.SRC_ALPHA,[xT]:e.SRC_ALPHA_SATURATE,[vT]:e.DST_COLOR,[gT]:e.DST_ALPHA,[mT]:e.ONE_MINUS_SRC_COLOR,[Z_]:e.ONE_MINUS_SRC_ALPHA,[yT]:e.ONE_MINUS_DST_COLOR,[_T]:e.ONE_MINUS_DST_ALPHA,[ST]:e.CONSTANT_COLOR,[MT]:e.ONE_MINUS_CONSTANT_COLOR,[bT]:e.CONSTANT_ALPHA,[TT]:e.ONE_MINUS_CONSTANT_ALPHA};function pt(R,K,ut,_t,At,Ct,qt,ht,ie,Ft){if(R===Fr){v===!0&&(vt(e.BLEND),v=!1);return}if(v===!1&&(lt(e.BLEND),v=!0),R!==oT){if(R!==d||Ft!==C){if((m!==Hr||A!==Hr)&&(e.blendEquation(e.FUNC_ADD),m=Hr,A=Hr),Ft)switch(R){case Tl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case X_:e.blendFunc(e.ONE,e.ONE);break;case W_:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case q_:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Xt("WebGLState: Invalid blending: ",R);break}else switch(R){case Tl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case X_:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case W_:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case q_:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",R);break}y=null,x=null,E=null,g=null,b.set(0,0,0),D=0,d=R,C=Ft}return}At=At||K,Ct=Ct||ut,qt=qt||_t,(K!==m||At!==A)&&(e.blendEquationSeparate(tt[K],tt[At]),m=K,A=At),(ut!==y||_t!==x||Ct!==E||qt!==g)&&(e.blendFuncSeparate(ft[ut],ft[_t],ft[Ct],ft[qt]),y=ut,x=_t,E=Ct,g=qt),(ht.equals(b)===!1||ie!==D)&&(e.blendColor(ht.r,ht.g,ht.b,ie),b.copy(ht),D=ie),d=R,C=!1}function wt(R,K){R.side===Ts?vt(e.CULL_FACE):lt(e.CULL_FACE);let ut=R.side===En;K&&(ut=!ut),xt(ut),R.blending===Tl&&R.transparent===!1?pt(Fr):pt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),a.setMask(R.colorWrite);let _t=R.stencilWrite;o.setTest(_t),_t&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ee(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?lt(e.SAMPLE_ALPHA_TO_COVERAGE):vt(e.SAMPLE_ALPHA_TO_COVERAGE)}function xt(R){O!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),O=R)}function Vt(R){R!==sT?(lt(e.CULL_FACE),R!==B&&(R===k_?e.cullFace(e.BACK):R===aT?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):vt(e.CULL_FACE),B=R}function Ot(R){R!==U&&(X&&e.lineWidth(R),U=R)}function ee(R,K,ut){R?(lt(e.POLYGON_OFFSET_FILL),(z!==K||G!==ut)&&(z=K,G=ut,r.getReversed()&&(K=-K,ut=-ut),e.polygonOffset(K,ut))):vt(e.POLYGON_OFFSET_FILL)}function Yt(R){R?lt(e.SCISSOR_TEST):vt(e.SCISSOR_TEST)}function fe(R){R===void 0&&(R=e.TEXTURE0+J-1),rt!==R&&(e.activeTexture(R),rt=R)}function N(R,K,ut){ut===void 0&&(rt===null?ut=e.TEXTURE0+J-1:ut=rt);let _t=k[ut];_t===void 0&&(_t={type:void 0,texture:void 0},k[ut]=_t),(_t.type!==R||_t.texture!==K)&&(rt!==ut&&(e.activeTexture(ut),rt=ut),e.bindTexture(R,K||gt[R]),_t.type=R,_t.texture=K)}function Fe(){let R=k[rt];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function q(){try{e.compressedTexImage2D(...arguments)}catch(R){Xt("WebGLState:",R)}}function yt(){try{e.compressedTexImage3D(...arguments)}catch(R){Xt("WebGLState:",R)}}function nt(){try{e.texSubImage2D(...arguments)}catch(R){Xt("WebGLState:",R)}}function te(){try{e.texSubImage3D(...arguments)}catch(R){Xt("WebGLState:",R)}}function Lt(){try{e.compressedTexSubImage2D(...arguments)}catch(R){Xt("WebGLState:",R)}}function kt(){try{e.compressedTexSubImage3D(...arguments)}catch(R){Xt("WebGLState:",R)}}function w(){try{e.texStorage2D(...arguments)}catch(R){Xt("WebGLState:",R)}}function M(){try{e.texStorage3D(...arguments)}catch(R){Xt("WebGLState:",R)}}function F(){try{e.texImage2D(...arguments)}catch(R){Xt("WebGLState:",R)}}function ct(){try{e.texImage3D(...arguments)}catch(R){Xt("WebGLState:",R)}}function it(R){return p[R]!==void 0?p[R]:e.getParameter(R)}function St(R,K){p[R]!==K&&(e.pixelStorei(R,K),p[R]=K)}function bt(R){P.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),P.copy(R))}function Q(R){j.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),j.copy(R))}function $(R,K){let ut=c.get(K);ut===void 0&&(ut=new WeakMap,c.set(K,ut));let _t=ut.get(R);_t===void 0&&(_t=e.getUniformBlockIndex(K,R.name),e.uniformBlockBinding(K,_t,_t),ut.set(R,_t))}function Mt(R,K,ut){let At=c.get(K).get(R);l[At]!==ut&&(e.bindBufferBase(e.UNIFORM_BUFFER,At,ut),l[At]=ut)}function It(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},p={},rt=null,k={},h={},l={},f=new WeakMap,_=[],S=null,v=!1,d=null,m=null,y=null,x=null,A=null,E=null,g=null,b=new le(0,0,0),D=0,C=!1,O=null,B=null,U=null,z=null,G=null,P.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:vt,bindFramebuffer:$t,getBoundFramebuffer:Ut,drawBuffers:Ht,useProgram:Jt,setBlending:pt,setMaterial:wt,setFlipSided:xt,setCullFace:Vt,setLineWidth:Ot,setPolygonOffset:ee,setScissorTest:Yt,activeTexture:fe,bindTexture:N,unbindTexture:Fe,compressedTexImage2D:q,compressedTexImage3D:yt,texImage2D:F,texImage3D:ct,pixelStorei:St,getParameter:it,updateUBOMapping:$,uniformBlockBinding:Mt,texStorage2D:w,texStorage3D:M,texSubImage2D:nt,texSubImage3D:te,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:bt,viewport:Q,reset:It}}function TU(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap,p=new Set,h,f=new WeakMap,_=new Set,S=new FinalizationRegistry(w=>_.delete(w)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(w,M){return v?new OffscreenCanvas(w,M):jc("canvas")}function m(w,M,F){let ct=1,it=kt(w);if((it.width>F||it.height>F)&&(ct=F/Math.max(it.width,it.height)),ct<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let St=Math.floor(ct*it.width),bt=Math.floor(ct*it.height);h===void 0&&(h=d(St,bt));let Q=M?d(St,bt):h;return Q.width=St,Q.height=bt,Q.getContext("2d").drawImage(w,0,0,St,bt),Wt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+St+"x"+bt+")."),Q}else return"data"in w&&Wt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),w;return w}function y(w){return w.type===Si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function x(w){e.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(w,M,F,ct,it,St=!1){if(w!==null){if(e[w]!==void 0)return e[w];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let bt;ct&&(bt=t.get("EXT_texture_norm16"),bt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===e.RED&&(F===e.FLOAT&&(Q=e.R32F),F===e.HALF_FLOAT&&(Q=e.R16F),F===e.UNSIGNED_BYTE&&(Q=e.R8),F===e.UNSIGNED_SHORT&&bt&&(Q=bt.R16_EXT),F===e.SHORT&&bt&&(Q=bt.R16_SNORM_EXT)),M===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(Q=e.R8UI),F===e.UNSIGNED_SHORT&&(Q=e.R16UI),F===e.UNSIGNED_INT&&(Q=e.R32UI),F===e.BYTE&&(Q=e.R8I),F===e.SHORT&&(Q=e.R16I),F===e.INT&&(Q=e.R32I)),M===e.RG&&(F===e.FLOAT&&(Q=e.RG32F),F===e.HALF_FLOAT&&(Q=e.RG16F),F===e.UNSIGNED_BYTE&&(Q=e.RG8),F===e.UNSIGNED_SHORT&&bt&&(Q=bt.RG16_EXT),F===e.SHORT&&bt&&(Q=bt.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(Q=e.RG8UI),F===e.UNSIGNED_SHORT&&(Q=e.RG16UI),F===e.UNSIGNED_INT&&(Q=e.RG32UI),F===e.BYTE&&(Q=e.RG8I),F===e.SHORT&&(Q=e.RG16I),F===e.INT&&(Q=e.RG32I)),M===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(Q=e.RGB8UI),F===e.UNSIGNED_SHORT&&(Q=e.RGB16UI),F===e.UNSIGNED_INT&&(Q=e.RGB32UI),F===e.BYTE&&(Q=e.RGB8I),F===e.SHORT&&(Q=e.RGB16I),F===e.INT&&(Q=e.RGB32I)),M===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(Q=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(Q=e.RGBA16UI),F===e.UNSIGNED_INT&&(Q=e.RGBA32UI),F===e.BYTE&&(Q=e.RGBA8I),F===e.SHORT&&(Q=e.RGBA16I),F===e.INT&&(Q=e.RGBA32I)),M===e.RGB&&(F===e.UNSIGNED_SHORT&&bt&&(Q=bt.RGB16_EXT),F===e.SHORT&&bt&&(Q=bt.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&(Q=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(Q=e.R11F_G11F_B10F)),M===e.RGBA){let $=St?Jc:me.getTransfer(it);F===e.FLOAT&&(Q=e.RGBA32F),F===e.HALF_FLOAT&&(Q=e.RGBA16F),F===e.UNSIGNED_BYTE&&(Q=$===be?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&bt&&(Q=bt.RGBA16_EXT),F===e.SHORT&&bt&&(Q=bt.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(w,M){let F;return w?M===null||M===Ji||M===Vr?F=e.DEPTH24_STENCIL8:M===Si?F=e.DEPTH32F_STENCIL8:M===El&&(F=e.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ji||M===Vr?F=e.DEPTH_COMPONENT24:M===Si?F=e.DEPTH_COMPONENT32F:M===El&&(F=e.DEPTH_COMPONENT16),F}function b(w,M){return y(w)===!0||w.isFramebufferTexture&&w.minFilter!==qe&&w.minFilter!==Vn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function D(w){let M=new WeakRef(w);i.get(w).__ref=M,_.add(M),S.register(w,M,M)}function C(w){let M=i.get(w).__ref;M!==void 0&&(_.delete(M),S.unregister(M))}function O(w){U(w.target)}function B(w){z(w.target)}function U(w){w.removeEventListener("dispose",O),C(w),J(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&p.delete(w)}function z(w){w.removeEventListener("dispose",B),C(w),at(w)}function G(){for(let w of _){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):U(M))}_.clear(),p.clear()}function J(w){let M=i.get(w);if(M.__webglInit===void 0)return;let F=w.source,ct=f.get(F);if(ct){let it=ct[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&X(w),Object.keys(ct).length===0&&f.delete(F)}i.remove(w)}function X(w){let M=i.get(w);e.deleteTexture(M.__webglTexture);let F=w.source,ct=f.get(F);delete ct[M.__cacheKey],r.memory.textures--}function at(w){let M=i.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&U(F),w.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let St=0;St<M.__webglFramebuffer[it].length;St++)e.deleteFramebuffer(M.__webglFramebuffer[it][St]);else e.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)e.deleteFramebuffer(M.__webglFramebuffer[it]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ct=w.textures;for(let it=0,St=ct.length;it<St;it++){let bt=i.get(ct[it]);bt.__webglTexture&&(e.deleteTexture(bt.__webglTexture),r.memory.textures--),i.remove(ct[it])}i.remove(w)}let Y=0;function rt(){Y=0}function k(){return Y}function Z(w){Y=w}function mt(){let w=Y;return w>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,w}function P(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function j(w,M){let F=i.get(w);if(w.isVideoTexture&&te(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let ct=w.image;if(ct===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(F,w,M);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+M)}function ot(w,M){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){pt(F,w,M);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+M)}function gt(w,M){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){pt(F,w,M);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+M)}function lt(w,M){let F=i.get(w);if(w.version>0&&F.__version!==w.version){wt(F,w,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+M)}let vt={[Td]:e.REPEAT,[_s]:e.CLAMP_TO_EDGE,[Ed]:e.MIRRORED_REPEAT},$t={[qe]:e.NEAREST,[tp]:e.NEAREST_MIPMAP_NEAREST,[nv]:e.NEAREST_MIPMAP_LINEAR,[Vn]:e.LINEAR,[wT]:e.LINEAR_MIPMAP_NEAREST,[Gr]:e.LINEAR_MIPMAP_LINEAR},Ut={[NT]:e.NEVER,[hv]:e.ALWAYS,[LT]:e.LESS,[cv]:e.LEQUAL,[UT]:e.EQUAL,[uv]:e.GEQUAL,[OT]:e.GREATER,[IT]:e.NOTEQUAL};function Ht(w,M){let F=M.magFilter,ct=M.minFilter;if(M.type===Si&&M.format!==ys&&M.format!==As&&t.has("OES_texture_float_linear")===!1&&((F!==qe||ct!==qe&&ct!==tp)&&vs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=qe,ct=ct!==qe&&ct!==Vn&&M.mipmaps.length>0?tp:qe),e.texParameteri(w,e.TEXTURE_WRAP_S,vt[M.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,vt[M.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,vt[M.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,$t[F]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,$t[ct]),M.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===qe||M.minFilter!==nv&&M.minFilter!==Gr||M.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Jt(w,M){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",O),D(M));let ct=M.source,it=f.get(ct);it===void 0&&(it={},f.set(ct,it));let St=P(M);if(St!==w.__cacheKey){it[St]===void 0&&(it[St]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,F=!0),it[St].usedTimes++;let bt=it[w.__cacheKey];bt!==void 0&&(it[w.__cacheKey].usedTimes--,bt.usedTimes===0&&X(M)),w.__cacheKey=St,w.__webglTexture=it[St].texture}return F}function tt(w,M,F){return Math.floor(Math.floor(w/F)/M)}function ft(w,M,F,ct){let St=w.updateRanges;if(St.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,F,ct,M.data);else{St.sort((It,R)=>It.start-R.start);let bt=0;for(let It=1;It<St.length;It++){let R=St[bt],K=St[It],ut=R.start+R.count,_t=tt(K.start,M.width,4),At=tt(R.start,M.width,4);K.start<=ut+1&&_t===At&&tt(K.start+K.count-1,M.width,4)===_t?R.count=Math.max(R.count,K.start+K.count-R.start):(++bt,St[bt]=K)}St.length=bt+1;let Q=n.getParameter(e.UNPACK_ROW_LENGTH),$=n.getParameter(e.UNPACK_SKIP_PIXELS),Mt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let It=0,R=St.length;It<R;It++){let K=St[It],ut=Math.floor(K.start/4),_t=Math.ceil(K.count/4),At=ut%M.width,Ct=Math.floor(ut/M.width),qt=_t,ht=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,At),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ct),n.texSubImage2D(e.TEXTURE_2D,0,At,Ct,qt,ht,F,ct,M.data)}w.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,$),n.pixelStorei(e.UNPACK_SKIP_ROWS,Mt)}}function pt(w,M,F){let ct=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ct=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ct=e.TEXTURE_3D);let it=Jt(w,M),St=M.source;n.bindTexture(ct,w.__webglTexture,e.TEXTURE0+F);let bt=i.get(St);if(St.version!==bt.__version||it===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ht=me.getPrimaries(me.workingColorSpace),ie=M.colorSpace===ea?null:me.getPrimaries(M.colorSpace),Ft=M.colorSpace===ea||ht===ie?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let $=m(M.image,!1,s.maxTextureSize);$=Lt(M,$);let Mt=a.convert(M.format,M.colorSpace),It=a.convert(M.type),R=E(M.internalFormat,Mt,It,M.normalized,M.colorSpace,M.isVideoTexture);Ht(ct,M);let K,ut=M.mipmaps,_t=M.isVideoTexture!==!0,At=bt.__version===void 0||it===!0,Ct=St.dataReady,qt=b(M,$);if(M.isDepthTexture)R=g(M.format===As,M.type),At&&(_t?n.texStorage2D(e.TEXTURE_2D,1,R,$.width,$.height):n.texImage2D(e.TEXTURE_2D,0,R,$.width,$.height,0,Mt,It,null));else if(M.isDataTexture)if(ut.length>0){_t&&At&&n.texStorage2D(e.TEXTURE_2D,qt,R,ut[0].width,ut[0].height);for(let ht=0,ie=ut.length;ht<ie;ht++)K=ut[ht],_t?Ct&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,K.width,K.height,Mt,It,K.data):n.texImage2D(e.TEXTURE_2D,ht,R,K.width,K.height,0,Mt,It,K.data);M.generateMipmaps=!1}else _t?(At&&n.texStorage2D(e.TEXTURE_2D,qt,R,$.width,$.height),Ct&&ft(M,$,Mt,It)):n.texImage2D(e.TEXTURE_2D,0,R,$.width,$.height,0,Mt,It,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){_t&&At&&n.texStorage3D(e.TEXTURE_2D_ARRAY,qt,R,ut[0].width,ut[0].height,$.depth);for(let ht=0,ie=ut.length;ht<ie;ht++)if(K=ut[ht],M.format!==Qi)if(Mt!==null)if(_t){if(Ct)if(M.layerUpdates.size>0){let Ft=xv(K.width,K.height,M.format,M.type);for(let Rt of M.layerUpdates){let ae=K.data.subarray(Rt*Ft/K.data.BYTES_PER_ELEMENT,(Rt+1)*Ft/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,Rt,K.width,K.height,1,Mt,ae)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,K.width,K.height,$.depth,Mt,K.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ht,R,K.width,K.height,$.depth,0,K.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ct&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,K.width,K.height,$.depth,Mt,It,K.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ht,R,K.width,K.height,$.depth,0,Mt,It,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{_t&&At&&n.texStorage2D(e.TEXTURE_2D,qt,R,ut[0].width,ut[0].height);for(let ht=0,ie=ut.length;ht<ie;ht++)K=ut[ht],M.format!==Qi?Mt!==null?_t?Ct&&n.compressedTexSubImage2D(e.TEXTURE_2D,ht,0,0,K.width,K.height,Mt,K.data):n.compressedTexImage2D(e.TEXTURE_2D,ht,R,K.width,K.height,0,K.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ct&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,K.width,K.height,Mt,It,K.data):n.texImage2D(e.TEXTURE_2D,ht,R,K.width,K.height,0,Mt,It,K.data)}else if(M.isDataArrayTexture)if(_t){if(At&&n.texStorage3D(e.TEXTURE_2D_ARRAY,qt,R,$.width,$.height,$.depth),Ct)if(M.layerUpdates.size>0){let ht=xv($.width,$.height,M.format,M.type);for(let ie of M.layerUpdates){let Ft=$.data.subarray(ie*ht/$.data.BYTES_PER_ELEMENT,(ie+1)*ht/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ie,$.width,$.height,1,Mt,It,Ft)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,Mt,It,$.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,R,$.width,$.height,$.depth,0,Mt,It,$.data);else if(M.isData3DTexture)_t?(At&&n.texStorage3D(e.TEXTURE_3D,qt,R,$.width,$.height,$.depth),Ct&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,Mt,It,$.data)):n.texImage3D(e.TEXTURE_3D,0,R,$.width,$.height,$.depth,0,Mt,It,$.data);else if(M.isFramebufferTexture){if(At)if(_t)n.texStorage2D(e.TEXTURE_2D,qt,R,$.width,$.height);else{let ht=$.width,ie=$.height;for(let Ft=0;Ft<qt;Ft++)n.texImage2D(e.TEXTURE_2D,Ft,R,ht,ie,0,Mt,It,null),ht>>=1,ie>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ht=e.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ht){ht.appendChild($),p.add(M),ht.onpaint=ae=>{let tn=ae.changedElements;for(let Bi of p)tn.includes(Bi.image)&&(Bi.needsUpdate=!0)},ht.requestPaint();return}let ie;try{ie=ht.getElementImageDefaultSize($)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;ht.requestPaint();return}let Ft=Math.ceil(ie.width),Rt=Math.ceil(ie.height);if(Ft===0||Rt===0)return;(At||w.__width!==Ft||w.__height!==Rt)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ft,Rt,0,e.RGBA,e.UNSIGNED_BYTE,null),w.__width=Ft,w.__height=Rt),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,$,{width:Ft,height:Rt}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ut.length>0){if(_t&&At){let ht=kt(ut[0]);n.texStorage2D(e.TEXTURE_2D,qt,R,ht.width,ht.height)}for(let ht=0,ie=ut.length;ht<ie;ht++)K=ut[ht],_t?Ct&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,Mt,It,K):n.texImage2D(e.TEXTURE_2D,ht,R,Mt,It,K);M.generateMipmaps=!1}else if(_t){if(At){let ht=kt($);n.texStorage2D(e.TEXTURE_2D,qt,R,ht.width,ht.height)}Ct&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Mt,It,$)}else n.texImage2D(e.TEXTURE_2D,0,R,Mt,It,$);y(M)&&M.mipmapsAutoUpdate===!0&&x(ct),bt.__version=St.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function wt(w,M,F){if(M.image.length!==6)return;let ct=Jt(w,M),it=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+F);let St=i.get(it);if(it.version!==St.__version||ct===!0){n.activeTexture(e.TEXTURE0+F);let bt=me.getPrimaries(me.workingColorSpace),Q=M.colorSpace===ea?null:me.getPrimaries(M.colorSpace),$=M.colorSpace===ea||bt===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Mt=M.isCompressedTexture||M.image[0].isCompressedTexture,It=M.image[0]&&M.image[0].isDataTexture,R=[];for(let Rt=0;Rt<6;Rt++)!Mt&&!It?R[Rt]=m(M.image[Rt],!0,s.maxCubemapSize):R[Rt]=It?M.image[Rt].image:M.image[Rt],R[Rt]=Lt(M,R[Rt]);let K=R[0],ut=a.convert(M.format,M.colorSpace),_t=a.convert(M.type),At=E(M.internalFormat,ut,_t,M.normalized,M.colorSpace),Ct=M.isVideoTexture!==!0,qt=St.__version===void 0||ct===!0,ht=it.dataReady,ie=b(M,K);Ht(e.TEXTURE_CUBE_MAP,M);let Ft;if(M.isDepthTexture){if(At=g(M.format===As,M.type),qt)if(Ct)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,At,K.width,K.height);else for(let Rt=0;Rt<6;Rt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,K.width,K.height,0,ut,_t,null)}else if(Mt){Ct&&qt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,ie,At,K.width,K.height);for(let Rt=0;Rt<6;Rt++){Ft=R[Rt].mipmaps;for(let ae=0;ae<Ft.length;ae++){let tn=Ft[ae];M.format!==Qi?ut!==null?Ct?ht&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ae,0,0,tn.width,tn.height,ut,tn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ae,At,tn.width,tn.height,0,tn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ae,0,0,tn.width,tn.height,ut,_t,tn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ae,At,tn.width,tn.height,0,ut,_t,tn.data)}}}else{if(Ft=M.mipmaps,Ct&&qt){Ft.length>0&&ie++;let Rt=kt(R[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ie,At,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(It){Ct?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,R[Rt].width,R[Rt].height,ut,_t,R[Rt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,R[Rt].width,R[Rt].height,0,ut,_t,R[Rt].data);for(let ae=0;ae<Ft.length;ae++){let Bi=Ft[ae].image[Rt].image;Ct?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ae+1,0,0,Bi.width,Bi.height,ut,_t,Bi.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ae+1,At,Bi.width,Bi.height,0,ut,_t,Bi.data)}}else{Ct?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ut,_t,R[Rt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,ut,_t,R[Rt]);for(let ae=0;ae<Ft.length;ae++){let tn=Ft[ae];Ct?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ae+1,0,0,ut,_t,tn.image[Rt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ae+1,At,ut,_t,tn.image[Rt])}}}y(M)&&M.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),St.__version=it.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function xt(w,M,F,ct,it,St){let bt=a.convert(F.format,F.colorSpace),Q=a.convert(F.type),$=E(F.internalFormat,bt,Q,F.normalized,F.colorSpace),Mt=i.get(M),It=i.get(F);if(It.__renderTarget=M,!Mt.__hasExternalTextures){let R=Math.max(1,M.width>>St),K=Math.max(1,M.height>>St);it===e.TEXTURE_3D||it===e.TEXTURE_2D_ARRAY?n.texImage3D(it,St,$,R,K,M.depth,0,bt,Q,null):n.texImage2D(it,St,$,R,K,0,bt,Q,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),nt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ct,it,It.__webglTexture,0,yt(M)):(it===e.TEXTURE_2D||it>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ct,it,It.__webglTexture,St),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Vt(w,M,F){if(e.bindRenderbuffer(e.RENDERBUFFER,w),M.depthBuffer){let ct=M.depthTexture,it=ct&&ct.isDepthTexture?ct.type:null,St=g(M.stencilBuffer,it),bt=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,yt(M),St,M.width,M.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,yt(M),St,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,St,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,bt,e.RENDERBUFFER,w)}else{let ct=M.textures;for(let it=0;it<ct.length;it++){let St=ct[it],bt=a.convert(St.format,St.colorSpace),Q=a.convert(St.type),$=E(St.internalFormat,bt,Q,St.normalized,St.colorSpace);nt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,yt(M),$,M.width,M.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,yt(M),$,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,$,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ot(w,M,F){let ct=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(M.depthTexture);it.__renderTarget=M;let St=ct?M.depthTexture.image[0]:M.depthTexture.image;(!it.__webglTexture||St.width!==M.width||St.height!==M.height)&&(St.width=M.width,St.height=M.height,M.depthTexture.needsUpdate=!0),ct?lt(M.depthTexture,0):j(M.depthTexture,0);let bt=it.__webglTexture,Q=yt(M),$=ct?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,Mt=M.depthTexture.format===As?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===ys)nt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Mt,$,bt,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,Mt,$,bt,0);else if(M.depthTexture.format===As)nt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Mt,$,bt,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,Mt,$,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(w){let M=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let ct=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ct){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ct.removeEventListener("dispose",it)};ct.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=ct}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let ct=0;ct<6;ct++)Ot(M.__webglFramebuffer[ct],w,ct);else w.texture.mipmaps.length>0?Ot(M.__webglFramebuffer[0],w,0):Ot(M.__webglFramebuffer,w,0);else if(F){M.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[ct]),M.__webglDepthbuffer[ct]===void 0)M.__webglDepthbuffer[ct]=e.createRenderbuffer(),Vt(M.__webglDepthbuffer[ct],w,!1);else{let it=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,St=M.__webglDepthbuffer[ct];e.bindRenderbuffer(e.RENDERBUFFER,St),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,St)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Vt(M.__webglDepthbuffer,w,!1);else{let it=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,St=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,St),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,St)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Yt(w,M,F){let ct=i.get(w);M!==void 0&&xt(ct.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&ee(w)}function fe(w){let M=w.texture,F=i.get(w),ct=i.get(M);w.addEventListener("dispose",B),D(w);let it=w.textures,St=w.isWebGLCubeRenderTarget===!0,bt=it.length>1;if(bt||(ct.__webglTexture===void 0&&(ct.__webglTexture=e.createTexture()),ct.__version=M.version,r.memory.textures++),St){F.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){F.__webglFramebuffer[Q]=[];for(let $=0;$<M.mipmaps.length;$++)F.__webglFramebuffer[Q][$]=e.createFramebuffer()}else F.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)F.__webglFramebuffer[Q]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(bt)for(let Q=0,$=it.length;Q<$;Q++){let Mt=i.get(it[Q]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=e.createTexture(),r.memory.textures++)}if(w.samples>0&&nt(w)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let $=it[Q];F.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[Q]);let Mt=a.convert($.format,$.colorSpace),It=a.convert($.type),R=E($.internalFormat,Mt,It,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),K=yt(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,R,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,F.__webglColorRenderbuffer[Q])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),Vt(F.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(St){n.bindTexture(e.TEXTURE_CUBE_MAP,ct.__webglTexture),Ht(e.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)xt(F.__webglFramebuffer[Q][$],w,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$);else xt(F.__webglFramebuffer[Q],w,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(M)?x(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(bt){for(let Q=0,$=it.length;Q<$;Q++){let Mt=it[Q],It=i.get(Mt),R=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(R,It.__webglTexture),Ht(R,Mt),xt(F.__webglFramebuffer,w,Mt,e.COLOR_ATTACHMENT0+Q,R,0),y(Mt)&&x(R)}n.unbindTexture()}else{let Q=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Q,ct.__webglTexture),Ht(Q,M),M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)xt(F.__webglFramebuffer[$],w,M,e.COLOR_ATTACHMENT0,Q,$);else xt(F.__webglFramebuffer,w,M,e.COLOR_ATTACHMENT0,Q,0);y(M)?x(Q):M.mipmaps.length>0&&e.texParameteri(Q,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&ee(w)}function N(w){let M=w.textures;for(let F=0,ct=M.length;F<ct;F++){let it=M[F];if(y(it)&&it.mipmapsAutoUpdate===!0){let St=A(w),bt=i.get(it).__webglTexture;n.bindTexture(St,bt),x(St),n.unbindTexture()}}}let Fe=[];function q(w){if(w.samples>0){if(nt(w)===!1){let M=w.textures,F=w.width,ct=w.height,it=e.COLOR_BUFFER_BIT,St=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,bt=i.get(w),Q=M.length>1;if(Q)for(let Mt=0;Mt<M.length;Mt++)n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Mt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Mt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Mt=0;Mt<M.length;Mt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(it|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(it|=e.STENCIL_BUFFER_BIT)),Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let It=i.get(M[Mt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,It,0)}e.blitFramebuffer(0,0,F,ct,0,0,F,ct,it,e.NEAREST),l===!0&&(Fe.length=0,Fe.push(e.COLOR_ATTACHMENT0+Mt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Fe.push(St),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let Mt=0;Mt<M.length;Mt++){n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Mt,e.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let It=i.get(M[Mt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Mt,e.TEXTURE_2D,It,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function yt(w){return Math.min(s.maxSamples,w.samples)}function nt(w){let M=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function te(w){let M=r.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function Lt(w,M){let F=w.colorSpace,ct=w.format,it=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Kc&&F!==ea&&(me.getTransfer(F)===be?(ct!==Qi||it!==ti)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",F)),M}function kt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=mt,this.resetTextureUnits=rt,this.getTextureUnits=k,this.setTextureUnits=Z,this.setTexture2D=j,this.setTexture2DArray=ot,this.setTexture3D=gt,this.setTextureCube=lt,this.rebindTextures=Yt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=nt,this.dispose=G}function EU(e,t){function n(i,s=ea){let a,r=me.getTransfer(s);if(i===ti)return e.UNSIGNED_BYTE;if(i===np)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ip)return e.UNSIGNED_SHORT_5_5_5_1;if(i===av)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===rv)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===iv)return e.BYTE;if(i===sv)return e.SHORT;if(i===El)return e.UNSIGNED_SHORT;if(i===ep)return e.INT;if(i===Ji)return e.UNSIGNED_INT;if(i===Si)return e.FLOAT;if(i===ji)return e.HALF_FLOAT;if(i===ov)return e.ALPHA;if(i===lv)return e.RGB;if(i===Qi)return e.RGBA;if(i===ys)return e.DEPTH_COMPONENT;if(i===As)return e.DEPTH_STENCIL;if(i===sp)return e.RED;if(i===ap)return e.RED_INTEGER;if(i===ja)return e.RG;if(i===rp)return e.RG_INTEGER;if(i===op)return e.RGBA_INTEGER;if(i===Uu||i===Ou||i===Iu||i===Pu)if(r===be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Uu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ou)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Iu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Uu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ou)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Iu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lp||i===cp||i===up||i===hp)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===lp)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cp)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===up)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hp)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fp||i===dp||i===pp||i===mp||i===gp||i===Bu||i===_p)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===fp||i===dp)return r===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===pp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===mp)return a.COMPRESSED_R11_EAC;if(i===gp)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Bu)return a.COMPRESSED_RG11_EAC;if(i===_p)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vp||i===yp||i===xp||i===Sp||i===Mp||i===bp||i===Tp||i===Ep||i===Ap||i===wp||i===Cp||i===Rp||i===Dp||i===Np)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===vp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ep)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ap)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dp)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Np)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lp||i===Up||i===Op)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Lp)return r===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Up)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Op)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ip||i===Pp||i===zu||i===Bp)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ip)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Pp)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bp)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var AU=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wU=`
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

}`,Dv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new cu(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new bs({vertexShader:AU,fragmentShader:wU,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ye(new Br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nv=class extends Ki{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,f=null,_=null,S=typeof XRWebGLBinding<"u",v=new Dv,d={},m=n.getContextAttributes(),y=null,x=null,A=[],E=[],g=new dt,b=null,D=null,C=new Qn;C.viewport=new ze;let O=new Qn;O.viewport=new ze;let B=[C,O],U=new Qd,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let j=A[P];return j===void 0&&(j=new gl,A[P]=j),j.getTargetRaySpace()},this.getControllerGrip=function(P){let j=A[P];return j===void 0&&(j=new gl,A[P]=j),j.getGripSpace()},this.getHand=function(P){let j=A[P];return j===void 0&&(j=new gl,A[P]=j),j.getHandSpace()};function J(P){let j=E.indexOf(P.inputSource);if(j===-1)return;let ot=A[j];ot!==void 0&&(ot.update(P.inputSource,P.frame,c||r),ot.dispatchEvent({type:P.type,data:P.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",at);for(let P=0;P<A.length;P++){let j=E[P];j!==null&&(E[P]=null,A[P].disconnect(j))}z=null,G=null,v.reset();for(let P in d)delete d[P];if(t.setRenderTarget(y),f=null,h=null,p=null,s=null,x=null,mt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),D!==null){let P=D.camera;P.fov=D.fov,P.zoom=D.zoom,P.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){a=P,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",at),m.xrCompatible!==!0&&await n.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,gt=null,lt=null;m.depth&&(lt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ot=m.stencil?As:ys,gt=m.stencil?Vr:Ji);let vt={colorFormat:n.RGBA8,depthFormat:lt,scaleFactor:a};p=this.getBinding(),h=p.createProjectionLayer(vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new vi(h.textureWidth,h.textureHeight,{format:Qi,type:ti,depthTexture:new $s(h.textureWidth,h.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,n,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new vi(f.framebufferWidth,f.framebufferHeight,{format:Qi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function at(P){for(let j=0;j<P.removed.length;j++){let ot=P.removed[j],gt=E.indexOf(ot);gt>=0&&(E[gt]=null,A[gt].disconnect(ot))}for(let j=0;j<P.added.length;j++){let ot=P.added[j],gt=E.indexOf(ot);if(gt===-1){for(let vt=0;vt<A.length;vt++)if(vt>=E.length){E.push(ot),gt=vt;break}else if(E[vt]===null){E[vt]=ot,gt=vt;break}if(gt===-1)break}let lt=A[gt];lt&&lt.connect(ot)}}function Y(P,j){j===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(j.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let j=P.near,ot=P.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(ot=v.depthFar)),U.near=O.near=C.near=j,U.far=O.far=C.far=ot,(z!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,G=U.far),U.layers.mask=P.layers.mask|6,C.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let gt=P.parent,lt=U.cameras;Y(U,gt);for(let vt=0;vt<lt.length;vt++)Y(lt[vt],gt);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&P.isPerspectiveCamera&&(D={camera:P,fov:P.fov,zoom:P.zoom}),rt(P,U,gt)};function rt(P,j,ot){ot===null?P.matrix.copy(j.matrixWorld):(P.matrix.copy(ot.matrixWorld),P.matrix.invert(),P.matrix.multiply(j.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=dl*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(P){l=P,h!==null&&(h.fixedFoveation=P),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=P)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(U)},this.getCameraTexture=function(P){return d[P]};let k=null;function Z(P,j){if(u=j.getViewerPose(c||r),_=j,u!==null){let ot=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let gt=!1;ot.length!==U.cameras.length&&(U.cameras.length=0,gt=!0);for(let Ut=0;Ut<ot.length;Ut++){let Ht=ot[Ut],Jt=null;if(f!==null)Jt=f.getViewport(Ht);else{let ft=p.getViewSubImage(h,Ht);Jt=ft.viewport,Ut===0&&(t.setRenderTargetTextures(x,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(x))}let tt=B[Ut];tt===void 0&&(tt=new Qn,tt.layers.enable(Ut),tt.viewport=new ze,B[Ut]=tt),tt.matrix.fromArray(Ht.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ht.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Ut===0&&(U.matrix.copy(tt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),gt===!0&&U.cameras.push(tt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let Ut=p.getDepthInformation(ot[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(Ut,s.renderState)}if(lt&&lt.includes("camera-access")&&S){t.state.unbindTexture(),p=i.getBinding();for(let Ut=0;Ut<ot.length;Ut++){let Ht=ot[Ut].camera;if(Ht){let Jt=d[Ht];Jt||(Jt=new cu,d[Ht]=Jt);let tt=p.getCameraImage(Ht);Jt.sourceTexture=tt}}}}for(let ot=0;ot<A.length;ot++){let gt=E[ot],lt=A[ot];gt!==null&&lt!==void 0&&lt.update(gt,j,c||r)}k&&k(P,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),_=null}let mt=new vE;mt.setAnimationLoop(Z),this.setAnimationLoop=function(P){k=P},this.dispose=function(){}}},CU=new Te,CE=new jt;CE.set(-1,0,0,0,1,0,0,0,1);function RU(e,t){function n(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,_v(e)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function s(v,d,m,y,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(v,d):d.isMeshLambertMaterial?(a(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(v,d),p(v,d)):d.isMeshPhongMaterial?(a(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(v,d),h(v,d),d.isMeshPhysicalMaterial&&f(v,d,x)):d.isMeshMatcapMaterial?(a(v,d),_(v,d)):d.isMeshDepthMaterial?a(v,d):d.isMeshDistanceMaterial?(a(v,d),S(v,d)):d.isMeshNormalMaterial?a(v,d):d.isLineBasicMaterial?(r(v,d),d.isLineDashedMaterial&&o(v,d)):d.isPointsMaterial?l(v,d,m,y):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,n(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===En&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,n(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===En&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,n(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,n(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);let m=t.get(d),y=m.envMap,x=m.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(CU.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(CE),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,v.aoMapTransform))}function r(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform))}function o(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,m,y){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*m,v.scale.value=y*.5,d.map&&(v.map.value=d.map,n(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function p(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function h(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function f(v,d,m){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===En&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,d){d.matcap&&(v.matcap.value=d.matcap)}function S(v,d){let m=t.get(d).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function DU(e,t,n,i){let s={},a={};function r(m,y){let x=y.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,y){let x=s[m.id];x===void 0&&(_(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",v));let A=y.program;i.updateUBOMapping(m,A);let E=t.render.frame;a[m.id]!==E&&(c(m),a[m.id]=E)}function l(m){let y=e.createBuffer(),x=m.__size,A=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,x,A),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function c(m){let y=s[m.id],x=m.uniforms,A=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let E=0,g=x.length;E<g;E++){let b=x[E];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)u(b[D],E,D,A);else u(b,E,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(m,y,x,A){if(h(m,y,x,A)===!0){let E=m.__offset,g=m.value;if(Array.isArray(g)){let b=0;for(let D=0;D<g.length;D++){let C=g[D],O=S(C,!0);p(C,m.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,m.__data)}}function p(m,y,x){typeof m=="number"||typeof m=="boolean"?y[x]=m:m.isMatrix3?(y[x]=m.elements[0],y[x+1]=m.elements[1],y[x+2]=m.elements[2],y[x+3]=0,y[x+4]=m.elements[3],y[x+5]=m.elements[4],y[x+6]=m.elements[5],y[x+7]=0,y[x+8]=m.elements[6],y[x+9]=m.elements[7],y[x+10]=m.elements[8],y[x+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-x),x):m.toArray(y,x)}function h(m,y,x,A){let E=m.value,g=y+"_"+x;if(Array.isArray(E)){A[g]===void 0&&(A[g]=[]);let b=A[g],D=!1;for(let C=0;C<E.length;C++)f(E[C],b,C)===!0&&(D=!0);return D}return f(E,A,g)}function f(m,y,x){if(y[x]===void 0)return typeof m=="number"||typeof m=="boolean"?y[x]=m:ArrayBuffer.isView(m)?y[x]=m.slice():y[x]=m.clone(),!0;{let A=y[x];if(typeof m=="number"||typeof m=="boolean"){if(A!==m)return y[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(A.equals(m)===!1)return A.copy(m),!0}}return!1}function _(m){let y=m.uniforms,x=0,A=16;for(let g=0,b=y.length;g<b;g++){let D=Array.isArray(y[g])?y[g]:[y[g]];for(let C=0,O=D.length;C<O;C++){let B=D[C],U=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(y[g])||Array.isArray(B.value),G=x;for(let X=0,at=U.length;X<at;X++){let Y=U[X],rt=S(Y,z),k=x%A,Z=k%rt.boundary,mt=k+Z;x+=Z,mt!==0&&A-mt<rt.storage&&(x+=A-mt),X===0&&(G=x),x+=rt.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((x-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let E=x%A;return E>0&&(x+=A-E),m.__size=x,m.__cache={},this}function S(m,y){let x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(m){let y=m.target;y.removeEventListener("dispose",v),e.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function d(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:d}}var NU=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function LU(){return ws===null&&(ws=new nu(NU,16,16,ja,ji),ws.name="DFG_LUT",ws.minFilter=Vn,ws.magFilter=Vn,ws.wrapS=_s,ws.wrapT=_s,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var Vp=class{constructor(t={}){let{canvas:n=BT(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ti}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;let S=f,v=new Set([op,rp,ap]),d=new Set([ti,Ji,El,Vr,np,ip]),m=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,g=[],b=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,B=null,U=null,z=null,G=null;this._outputColorSpace=Gn;let J=0,X=0,at=null,Y=-1,rt=null,k=new ze,Z=new ze,mt=null,P=new le(0),j=0,ot=n.width,gt=n.height,lt=1,vt=null,$t=null,Ut=new ze(0,0,ot,gt),Ht=new ze(0,0,ot,gt),Jt=!1,tt=new Va,ft=new Dd,pt=!1,wt=!1,xt=new Te,Vt=new I,Ot=new ze,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function fe(){return at===null?lt:1}let N=i;function Fe(T,L){return n.getContext(T,L)}let q,yt,nt,te,Lt,kt,w,M,F,ct,it,St,bt,Q,$,Mt,It,R,K,ut,_t,At,Ct;try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",ie,!1),n.addEventListener("webglcontextrestored",Ft,!1),n.addEventListener("webglcontextcreationerror",Rt,!1),N===null){let L="webgl2";if(N=Fe(L,T),N===null)throw Fe(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(T){throw n.removeEventListener("webglcontextlost",ie,!1),n.removeEventListener("webglcontextrestored",Ft,!1),n.removeEventListener("webglcontextcreationerror",Rt,!1),Xt("WebGLRenderer: "+T.message),T}function qt(){q=new kN(N),q.init(),_t=new EU(N,q),yt=new LN(N,q,t,_t),nt=new bU(N,q),yt.reversedDepthBuffer&&h&&nt.buffers.depth.setReversed(!0),U=N.createFramebuffer(),z=N.createFramebuffer(),G=N.createFramebuffer(),te=new qN(N),Lt=new cU,kt=new TU(N,q,nt,Lt,yt,_t,te),w=new VN(C),M=new W3(N),At=new DN(N,M),F=new XN(N,M,te,At),ct=new ZN(N,F,M,At,te),R=new YN(N,yt,kt),$=new UN(Lt),it=new lU(C,w,q,yt,At,$),St=new RU(C,Lt),bt=new hU,Q=new _U(q),It=new RN(C,w,nt,ct,_,l),Mt=new MU(C,ct,yt),Ct=new DU(N,te,yt,nt),K=new NN(N,q,te),ut=new WN(N,q,te),te.programs=it.programs,C.capabilities=yt,C.extensions=q,C.properties=Lt,C.renderLists=bt,C.shadowMap=Mt,C.state=nt,C.info=te}S!==ti&&(D=new JN(S,n.width,n.height,o,s,a));let ht=new Nv(C,N);this.xr=ht,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(T){T===void 0||T===lt||(lt=T,this.setSize(ot,gt,!1))},this.getSize=function(T){return T.set(ot,gt)},this.setSize=function(T,L,W=!0){if(ht.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=T,gt=L,n.width=Math.floor(T*lt),n.height=Math.floor(L*lt),W===!0&&(n.style.width=T+"px",n.style.height=L+"px"),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,T,L)},this.getDrawingBufferSize=function(T){return T.set(ot*lt,gt*lt).floor()},this.setDrawingBufferSize=function(T,L,W){ot=T,gt=L,lt=W,n.width=Math.floor(T*W),n.height=Math.floor(L*W),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,T,L)},this.setEffects=function(T){if(S===ti){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let L=0;L<T.length;L++)if(T[L].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(Ut)},this.setViewport=function(T,L,W,H){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,L,W,H),nt.viewport(k.copy(Ut).multiplyScalar(fe()).round())},this.getScissor=function(T){return T.copy(Ht)},this.setScissor=function(T,L,W,H){T.isVector4?Ht.set(T.x,T.y,T.z,T.w):Ht.set(T,L,W,H),nt.scissor(Z.copy(Ht).multiplyScalar(fe()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(T){nt.setScissorTest(Jt=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){$t=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(T=!0,L=!0,W=!0){let H=0;if(T){let V=!1;if(at!==null){let Tt=at.texture.format;V=v.has(Tt)}if(V){let Tt=at.texture.type,Pt=d.has(Tt),Et=It.getClearColor(),Nt=It.getClearAlpha(),Gt=Et.r,Zt=Et.g,de=Et.b;Pt?(m[0]=Gt,m[1]=Zt,m[2]=de,m[3]=Nt,N.clearBufferuiv(N.COLOR,0,m)):(y[0]=Gt,y[1]=Zt,y[2]=de,y[3]=Nt,N.clearBufferiv(N.COLOR,0,y))}else H|=N.COLOR_BUFFER_BIT}L&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){n.removeEventListener("webglcontextlost",ie,!1),n.removeEventListener("webglcontextrestored",Ft,!1),n.removeEventListener("webglcontextcreationerror",Rt,!1),D!==null&&D.dispose(),It.dispose(),bt.dispose(),Q.dispose(),kt.dispose(),Lt.dispose(),w.dispose(),ct.dispose(),F.dispose(),At.dispose(),Ct.dispose(),it.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Hv),ht.removeEventListener("sessionend",Gv),$a.stop()};function ie(T){T.preventDefault(),dv("WebGLRenderer: Context Lost."),O=!0}function Ft(){dv("WebGLRenderer: Context Restored."),O=!1;let T=te.autoReset,L=Mt.enabled,W=Mt.autoUpdate,H=Mt.needsUpdate,V=Mt.type;qt(),te.autoReset=T,Mt.enabled=L,Mt.autoUpdate=W,Mt.needsUpdate=H,Mt.type=V}function Rt(T){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ae(T){let L=T.target;L.removeEventListener("dispose",ae),tn(L)}function tn(T){Bi(T),Lt.remove(T)}function Bi(T){let L=Lt.get(T).programs;L!==void 0&&(L.forEach(function(W){it.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,L,W,H,V,Tt){L===null&&(L=ee);let Pt=V.isMesh&&V.matrixWorld.determinantAffine()<0,Et=GE(T,L,W,H,V);nt.setMaterial(H,Pt);let Nt=W.index,Gt=1;if(H.wireframe===!0){if(Nt=F.getWireframeAttribute(W),Nt===void 0)return;Gt=2}let Zt=W.drawRange,de=W.attributes.position,zt=Zt.start*Gt,ce=(Zt.start+Zt.count)*Gt;Tt!==null&&(zt=Math.max(zt,Tt.start*Gt),ce=Math.min(ce,(Tt.start+Tt.count)*Gt)),Nt!==null?(zt=Math.max(zt,0),ce=Math.min(ce,Nt.count)):de!=null&&(zt=Math.max(zt,0),ce=Math.min(ce,de.count));let Ke=ce-zt;if(Ke<0||Ke===1/0)return;At.setup(V,H,Et,W,Nt);let Ue,Re=K;if(Nt!==null&&(Ue=M.get(Nt),Re=ut,Re.setIndex(Ue)),V.isMesh)H.wireframe===!0?(nt.setLineWidth(H.wireframeLinewidth*fe()),Re.setMode(N.LINES)):Re.setMode(N.TRIANGLES);else if(V.isLine){let An=H.linewidth;An===void 0&&(An=1),nt.setLineWidth(An*fe()),V.isLineSegments?Re.setMode(N.LINES):V.isLineLoop?Re.setMode(N.LINE_LOOP):Re.setMode(N.LINE_STRIP)}else V.isPoints?Re.setMode(N.POINTS):V.isSprite&&Re.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(q.get("WEBGL_multi_draw"))Re.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let An=V._multiDrawStarts,Bt=V._multiDrawCounts,In=V._multiDrawCount,ve=Nt?M.get(Nt).bytesPerElement:1,tr=Lt.get(H).currentProgram.getUniforms();for(let wn=0;wn<In;wn++)tr.setValue(N,"_gl_DrawID",wn),Re.render(An[wn]/ve,Bt[wn])}else if(V.isInstancedMesh)Re.renderInstances(zt,Ke,V.count);else if(W.isInstancedBufferGeometry){let An=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Bt=Math.min(W.instanceCount,An);Re.renderInstances(zt,Ke,Bt)}else Re.render(zt,Ke)};function Fv(T,L,W,H){B!==null&&T.isNodeMaterial&&B.setObject(H,T),pt===!0&&$.setState(T,W,!1),T.transparent===!0&&T.side===Ts&&T.forceSinglePass===!1?(T.side=En,T.needsUpdate=!0,Ul(T,L,H),T.side=Ka,T.needsUpdate=!0,Ul(T,L,H),T.side=Ts):Ul(T,L,H)}this.compile=function(T,L,W=null){W===null&&(W=T),B!==null&&B.renderStart(T,L,W),E=Q.get(W),E.init(L),b.push(E),W.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),T!==W&&T.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),wt=this.localClippingEnabled,pt=$.init(this.clippingPlanes,wt),pt===!0&&$.setGlobalState(this.clippingPlanes,L),B!==null&&Mt.render(E.state.shadowsArray,W,L);let H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Tt=V.material;if(Tt)if(Array.isArray(Tt))for(let Pt=0;Pt<Tt.length;Pt++){let Et=Tt[Pt];Fv(Et,W,L,V),H.add(Et)}else Fv(Tt,W,L,V),H.add(Tt)}),E=b.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(T,L,W=null){let H=this.compile(T,L,W);return new Promise(V=>{function Tt(){if(H.forEach(function(Pt){let Nt=Lt.get(Pt).currentProgram;(Nt===void 0||Nt.isReady())&&H.delete(Pt)}),H.size===0){V(T);return}setTimeout(Tt,10)}q.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let $p=null;function FE(T){$p&&$p(T)}function Hv(){$a.stop()}function Gv(){$a.start()}let $a=new vE;$a.setAnimationLoop(FE),typeof self<"u"&&$a.setContext(self),this.setAnimationLoop=function(T){$p=T,ht.setAnimationLoop(T),T===null?$a.stop():$a.start()},ht.addEventListener("sessionstart",Hv),ht.addEventListener("sessionend",Gv),this.render=function(T,L){if(L!==void 0&&L.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;B!==null&&B.renderStart(T,L);let W=ht.enabled===!0&&ht.isPresenting===!0,H=D!==null&&(at===null||W)&&D.begin(C,at);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(L),L=ht.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,L,at),E=Q.get(T,b.length),E.init(L),E.state.textureUnits=kt.getTextureUnits(),b.push(E),xt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ft.setFromArrayCamera(L):tt.setFromProjectionMatrix(xt,Oi,L.reversedDepth),wt=this.localClippingEnabled,pt=$.init(this.clippingPlanes,wt),A=bt.get(T,g.length),A.init(),g.push(A),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Pt=C.xr.getDepthSensingMesh();Pt!==null&&tm(Pt,L,-1/0,C.sortObjects)}tm(T,L,0,C.sortObjects),A.finish(),B!==null&&B.updateLights(E.state.lightsArray),C.sortObjects===!0&&A.sort(vt,$t),Yt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Yt&&It.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),pt===!0&&$.beginShadows();let V=E.state.shadowsArray;if(Mt.render(V,T,L),pt===!0&&$.endShadows(),(H&&D.hasRenderPass())===!1){let Pt=A.opaque,Et=A.transmissive;if(E.setupLights(),L.isArrayCamera){let Nt=L.cameras;if(Et.length>0)for(let Gt=0,Zt=Nt.length;Gt<Zt;Gt++){let de=Nt[Gt];kv(Pt,Et,T,de)}Yt&&It.render(T);for(let Gt=0,Zt=Nt.length;Gt<Zt;Gt++){let de=Nt[Gt];Vv(A,T,de,de.viewport)}}else Et.length>0&&kv(Pt,Et,T,L),Yt&&It.render(T),Vv(A,T,L)}at!==null&&X===0&&(kt.updateMultisampleRenderTarget(at),kt.updateRenderTargetMipmap(at)),H&&D.end(C),T.isScene===!0&&T.onAfterRender(C,T,L),At.resetDefaultState(),Y=-1,rt=null,b.pop(),b.length>0?(E=b[b.length-1],kt.setTextureUnits(E.state.textureUnits),pt===!0&&$.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,B!==null&&B.renderEnd()};function tm(T,L,W,H){if(T.visible===!1)return;if(T.layers.test(L.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(L);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Pt=L.isArrayCamera?ft:tt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){H&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);let Et=ct.update(T),Nt=T.material;Nt.visible&&A.push(T,Et,Nt,W,Ot.z,null,L)}}else if(T.isMesh||T.isLine||T.isPoints){let Pt=L.isArrayCamera?ft:tt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){let Et=ct.update(T),Nt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ot.copy(Et.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(Nt)){let Gt=Et.groups;for(let Zt=0,de=Gt.length;Zt<de;Zt++){let zt=Gt[Zt],ce=Nt[zt.materialIndex];ce&&ce.visible&&A.push(T,Et,ce,W,Ot.z,zt,L)}}else Nt.visible&&A.push(T,Et,Nt,W,Ot.z,null,L)}}}let Tt=T.children;for(let Pt=0,Et=Tt.length;Pt<Et;Pt++)tm(Tt[Pt],L,W,H)}function Vv(T,L,W,H){let{opaque:V,transmissive:Tt,transparent:Pt}=T;E.setupLightsView(W),pt===!0&&$.setGlobalState(C.clippingPlanes,W),H&&nt.viewport(k.copy(H)),V.length>0&&Ku(V,L,W),Tt.length>0&&Ku(Tt,L,W),Pt.length>0&&Ku(Pt,L,W),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function kv(T,L,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let zt=q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new vi(1,1,{generateMipmaps:!0,type:zt?ji:ti,minFilter:Gr,samples:Math.max(4,yt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Tt=E.state.transmissionRenderTarget[H.id],Pt=H.viewport||k;Tt.setSize(Pt.z*C.transmissionResolutionScale,Pt.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),Nt=C.getActiveCubeFace(),Gt=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(P),j=C.getClearAlpha(),j<1&&C.setClearColor(16777215,.5),C.clear(),Yt&&It.render(W);let Zt=C.toneMapping;C.toneMapping=Es;let de=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),pt===!0&&$.setGlobalState(C.clippingPlanes,H),Ku(T,W,H),kt.updateMultisampleRenderTarget(Tt),kt.updateRenderTargetMipmap(Tt),q.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ce=0,Ke=L.length;ce<Ke;ce++){let Ue=L[ce],{object:Re,geometry:An,material:Bt,group:In}=Ue;if(Bt.side===Ts&&Re.layers.test(H.layers)){let ve=Bt.side;Bt.side=En,Bt.needsUpdate=!0,Xv(Re,W,H,An,Bt,In),Bt.side=ve,Bt.needsUpdate=!0,zt=!0}}zt===!0&&(kt.updateMultisampleRenderTarget(Tt),kt.updateRenderTargetMipmap(Tt))}C.setRenderTarget(Et,Nt,Gt),C.setClearColor(P,j),de!==void 0&&(H.viewport=de),C.toneMapping=Zt}function Ku(T,L,W){let H=L.isScene===!0?L.overrideMaterial:null;for(let V=0,Tt=T.length;V<Tt;V++){let Pt=T[V],{object:Et,geometry:Nt,group:Gt}=Pt,Zt=Pt.material;Zt.allowOverride===!0&&H!==null&&(Zt=H),Et.layers.test(W.layers)&&Xv(Et,L,W,Nt,Zt,Gt)}}function Xv(T,L,W,H,V,Tt){B!==null&&V.isNodeMaterial&&B.setObject(T,V),T.onBeforeRender(C,L,W,H,V,Tt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(C,L,W,H,T,Tt),V.transparent===!0&&V.side===Ts&&V.forceSinglePass===!1?(V.side=En,V.needsUpdate=!0,C.renderBufferDirect(W,L,H,V,T,Tt),V.side=Ka,V.needsUpdate=!0,C.renderBufferDirect(W,L,H,V,T,Tt),V.side=Ts):C.renderBufferDirect(W,L,H,V,T,Tt),T.onAfterRender(C,L,W,H,V,Tt)}function Wv(T){let L=0;for(let W of T)W.texture!==null&&L++;return L}function Ul(T,L,W){L.isScene!==!0&&(L=ee);let H=Lt.get(T),V=E.state.lights,Tt=E.state.shadowsArray,Pt=V.state.version,Et=it.getParameters(T,V.state,Tt,L,W,E.state.lightProbeGridArray),Nt=it.getProgramCacheKey(Et),Gt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=w.get(T.envMap||H.environment,Zt),H.envMapRotation=H.environment!==null&&T.envMap===null?L.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",ae),Gt=new Map,H.programs=Gt,H.programVariants=new Map);let de=Gt.get(Nt);if(de!==void 0){if(H.currentProgram===de&&H.lightsStateVersion===Pt)return Yv(T,Et),de}else Et.uniforms=it.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,W,Et),T.onBeforeCompile(Et,C),de=it.acquireProgram(Et,Nt),Gt.set(Nt,de),H.uniforms=Et.uniforms;let zt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=$.uniform),Yv(T,Et),H.needsLights=kE(T),H.lightsStateVersion=Pt,H.needsLights&&(zt.ambientLightColor.value=V.state.ambient,zt.sunLights.value=V.state.sun,zt.sunLightShadows.value=V.state.sunShadow,zt.directionalLights.value=V.state.directional,zt.directionalLightShadows.value=V.state.directionalShadow,zt.spotLights.value=V.state.spot,zt.spotLightShadows.value=V.state.spotShadow,zt.rectAreaLights.value=V.state.rectArea,zt.ltc_1.value=V.state.rectAreaLTC1,zt.ltc_2.value=V.state.rectAreaLTC2,zt.pointLights.value=V.state.point,zt.pointLightShadows.value=V.state.pointShadow,zt.hemisphereLights.value=V.state.hemi,zt.sunShadowMatrix.value=V.state.sunShadowMatrix,zt.sunShadowCascade.value=V.state.sunShadowCascade,zt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,zt.spotLightMatrix.value=V.state.spotLightMatrix,zt.spotLightMap.value=V.state.spotLightMap,zt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Wv(E.state.lightProbeGridArray),H.currentProgram=de,H.uniformsList=null,de}function HE(T,L,W,H,V){let Tt=Lt.get(T),Pt=Tt.currentProgram.id+","+H+","+V,Et=Tt.programVariants.get(Pt);return Et===void 0?(Et=Ul(T,L,W),Tt.programVariants.set(Pt,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=H,Tt.toneMapping=V),Et}function qv(T){if(T.uniformsList===null){let L=T.currentProgram.getUniforms();T.uniformsList=Al.seqWithValue(L.seq,T.uniforms)}return T.uniformsList}function Yv(T,L){let W=Lt.get(T);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function GE(T,L,W,H,V){L.isScene!==!0&&(L=ee),kt.resetTextureUnits();let Tt=L.fog,Pt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,Et=at===null?C.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:me.workingColorSpace,Nt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Gt=w.get(H.envMap||Pt,Nt),Zt=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,de=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),zt=!!W.morphAttributes.position,ce=!!W.morphAttributes.normal,Ke=!!W.morphAttributes.color,Ue=Es;H.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Ue=C.toneMapping);let Re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,An=Re!==void 0?Re.length:0,Bt=Lt.get(H),In=E.state.lights;if(pt===!0&&(wt===!0||T!==rt)){let He=T===rt&&H.id===Y;$.setState(H,T,He)}let ve=!1,tr=!1;H.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==In.state.version||V.isBatchedMesh&&Bt.batching===!1||!V.isBatchedMesh&&Bt.batching===!0||V.isBatchedMesh&&Bt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Bt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Bt.instancing===!1||!V.isInstancedMesh&&Bt.instancing===!0||V.isSkinnedMesh&&Bt.skinning===!1||!V.isSkinnedMesh&&Bt.skinning===!0||V.isInstancedMesh&&Bt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Bt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Bt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Bt.instancingMorph===!1&&V.morphTexture!==null||Bt.envMap!==Gt||H.fog===!0&&Bt.fog!==Tt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==$.numPlanes||Bt.numIntersection!==$.numIntersection)||Bt.vertexAlphas!==Zt||Bt.vertexTangents!==de||Bt.morphTargets!==zt||Bt.morphNormals!==ce||Bt.morphColors!==Ke||Bt.morphTargetsCount!==An||Bt.numLightProbeGrids!==Wv(E.state.lightProbeGridArray)?ve=!0:(Bt.outputColorSpace!==Et||Bt.toneMapping!==Ue)&&(tr=!0):(ve=!0,Bt.__version=H.version);let wn=Bt.currentProgram;(ve===!0||tr===!0)&&(wn=tr===!0?HE(H,L,V,Et,Ue):Ul(H,L,V),B&&H.isNodeMaterial&&B.onUpdateProgram(H,wn,Bt));let Ju=!1,sa=!1,er=!1,ge=wn.getUniforms(),dn=Bt.uniforms;if(nt.useProgram(wn.program)&&(Ju=!0,sa=!0,er=!0),H.id!==Y&&(Y=H.id,sa=!0),Ju||rt!==T){nt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(N,"projectionMatrix",T.projectionMatrix),ge.setValue(N,"viewMatrix",T.matrixWorldInverse);let rn=ge.map.cameraPosition;rn!==void 0&&rn.setValue(N,Vt.setFromMatrixPosition(T.matrixWorld)),yt.logarithmicDepthBuffer&&ge.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ge.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),rt!==T&&(rt=T,sa=!0,er=!0)}if(Bt.needsLights&&(In.state.sunShadowMap.length>0&&ge.setValue(N,"sunShadowMap",In.state.sunShadowMap,kt),In.state.directionalShadowMap.length>0&&ge.setValue(N,"directionalShadowMap",In.state.directionalShadowMap,kt),In.state.spotShadowMap.length>0&&ge.setValue(N,"spotShadowMap",In.state.spotShadowMap,kt),In.state.pointShadowMap.length>0&&ge.setValue(N,"pointShadowMap",In.state.pointShadowMap,kt)),V.isSkinnedMesh){ge.setOptional(N,V,"bindMatrix"),ge.setOptional(N,V,"bindMatrixInverse");let He=V.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ge.setValue(N,"boneTexture",He.boneTexture,kt))}V.isBatchedMesh&&(ge.setOptional(N,V,"batchingTexture"),ge.setValue(N,"batchingTexture",V._matricesTexture,kt),ge.setOptional(N,V,"batchingIdTexture"),ge.setValue(N,"batchingIdTexture",V._indirectTexture,kt),ge.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&ge.setValue(N,"batchingColorTexture",V._colorsTexture,kt));let zi=W.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&R.update(V,W,wn),(sa||Bt.receiveShadow!==V.receiveShadow)&&(Bt.receiveShadow=V.receiveShadow,ge.setValue(N,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(dn.envMapIntensity.value=L.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=LU()),sa){if(ge.setValue(N,"toneMappingExposure",C.toneMappingExposure),Bt.needsLights&&VE(dn,er),Tt&&H.fog===!0&&St.refreshFogUniforms(dn,Tt),St.refreshMaterialUniforms(dn,H,lt,gt,E.state.transmissionRenderTarget[T.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let He=x,rn=0;for(let $i of E.state.lightProbeGridArray)$i.texture!==null&&(He.textures[rn]=$i.texture,He.min[rn]=$i.boundingBox.min,He.max[rn]=$i.boundingBox.max,He.resolution[rn]=$i.resolution,He.intensity[rn]=$i.intensity,rn++);for(let $i in He)He[$i].length=rn;dn.probesSH.value=He.textures,dn.probesMin.value=He.min,dn.probesMax.value=He.max,dn.probesResolution.value=He.resolution,dn.probesIntensity.value=He.intensity}Al.upload(N,qv(Bt),dn,kt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Al.upload(N,qv(Bt),dn,kt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ge.setValue(N,"center",V.center),ge.setValue(N,"modelViewMatrix",V.modelViewMatrix),ge.setValue(N,"normalMatrix",V.normalMatrix),ge.setValue(N,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let He=H.uniformsGroups;for(let rn=0,$i=He.length;rn<$i;rn++){let Kv=He[rn];Ct.update(Kv,wn),Ct.bind(Kv,wn)}}return wn}function VE(T,L){T.ambientLightColor.needsUpdate=L,T.sunLights.needsUpdate=L,T.sunLightShadows.needsUpdate=L,T.directionalLights.needsUpdate=L,T.directionalLightShadows.needsUpdate=L,T.pointLights.needsUpdate=L,T.pointLightShadows.needsUpdate=L,T.spotLights.needsUpdate=L,T.spotLightShadows.needsUpdate=L,T.rectAreaLights.needsUpdate=L,T.hemisphereLights.needsUpdate=L}function kE(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(T,L,W){let H=Lt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Lt.get(T.texture).__webglTexture=L,Lt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,L){let W=Lt.get(T);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(T,L=0,W=0){at=T,J=L,X=W;let H=null,V=!1,Tt=!1;if(T){let Et=Lt.get(T);if(Et.__useDefaultFramebuffer!==void 0){nt.bindFramebuffer(N.FRAMEBUFFER,Et.__webglFramebuffer),k.copy(T.viewport),Z.copy(T.scissor),mt=T.scissorTest,nt.viewport(k),nt.scissor(Z),nt.setScissorTest(mt),Y=-1;return}else if(Et.__webglFramebuffer===void 0)kt.setupRenderTarget(T);else if(Et.__hasExternalTextures)kt.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Zt=T.depthTexture;if(Et.__boundDepthTexture!==Zt){if(Zt!==null&&Lt.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(T)}}let Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);let Gt=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[L])?H=Gt[L][W]:H=Gt[L],V=!0):T.samples>0&&kt.useMultisampledRTT(T)===!1?H=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?H=Gt[W]:H=Gt,k.copy(T.viewport),Z.copy(T.scissor),mt=T.scissorTest}else k.copy(Ut).multiplyScalar(lt).round(),Z.copy(Ht).multiplyScalar(lt).round(),mt=Jt;if(W!==0&&(H=U),nt.bindFramebuffer(N.FRAMEBUFFER,H)&&nt.drawBuffers(T,H),nt.viewport(k),nt.scissor(Z),nt.setScissorTest(mt),V){let Et=Lt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,Et.__webglTexture,W)}else if(Tt){let Et=L;for(let Nt=0;Nt<T.textures.length;Nt++){let Gt=Lt.get(T.textures[Nt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Nt,Gt.__webglTexture,W,Et)}}else if(T!==null&&W!==0){let Et=Lt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Et.__webglTexture,W)}Y=-1};function Zv(T){let L=Lt.get(T);return(L.__readFormat!==T.format||L.__readType!==T.type)&&(L.__readFormat=T.format,L.__readType=T.type,L.__formatReadable=yt.textureFormatReadable(T.format),L.__typeReadable=yt.textureTypeReadable(T.type)),L}this.readRenderTargetPixels=function(T,L,W,H,V,Tt,Pt,Et=0){if(!(T&&T.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Gt=nt.getBoundFramebuffer(N.READ_FRAMEBUFFER);nt.bindFramebuffer(N.READ_FRAMEBUFFER,Nt);try{let Zt=T.textures[Et],de=Zt.format,zt=Zt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Et);let ce=Zv(Zt);if(ce.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=T.width-H&&W>=0&&W<=T.height-V&&N.readPixels(L,W,H,V,_t.convert(de),_t.convert(zt),Tt)}finally{nt.bindFramebuffer(N.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,L,W,H,V,Tt,Pt,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(L>=0&&L<=T.width-H&&W>=0&&W<=T.height-V){let Gt=nt.getBoundFramebuffer(N.READ_FRAMEBUFFER);nt.bindFramebuffer(N.READ_FRAMEBUFFER,Nt);let Zt=T.textures[Et],de=Zt.format,zt=Zt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Et);let ce=Zv(Zt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ke),N.bufferData(N.PIXEL_PACK_BUFFER,Tt.byteLength,N.STREAM_READ),N.readPixels(L,W,H,V,_t.convert(de),_t.convert(zt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),nt.bindFramebuffer(N.READ_FRAMEBUFFER,Gt);let Ue=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await FT(N,Ue,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ke),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Tt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ke),N.deleteSync(Ue),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,L=null,W=0){let H=Math.pow(2,-W),V=Math.floor(T.image.width*H),Tt=Math.floor(T.image.height*H),Pt=L!==null?L.x:0,Et=L!==null?L.y:0;kt.setTexture2D(T,0),nt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Pt,Et,V,Tt),nt.unbindTexture()},this.copyTextureToTexture=function(T,L,W=null,H=null,V=0,Tt=0){let Pt,Et,Nt,Gt,Zt,de,zt,ce,Ke,Ue=T.isCompressedTexture?T.mipmaps[Tt]:T.image;if(W!==null)Pt=W.max.x-W.min.x,Et=W.max.y-W.min.y,Nt=W.isBox3?W.max.z-W.min.z:1,Gt=W.min.x,Zt=W.min.y,de=W.isBox3?W.min.z:0;else{let ge=Math.pow(2,-V);Pt=Math.floor(T.width*ge),Et=Math.floor(T.height*ge),T.isDataArrayTexture?Nt=Ue.depth:T.isData3DTexture?Nt=Math.floor(Ue.depth*ge):Nt=1,Gt=0,Zt=0,de=0}H!==null?(zt=H.x,ce=H.y,Ke=H.z):(zt=0,ce=0,Ke=0);let Re=_t.convert(L.format),An=_t.convert(L.type),Bt;L.isData3DTexture?(kt.setTexture3D(L,0),Bt=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(kt.setTexture2DArray(L,0),Bt=N.TEXTURE_2D_ARRAY):(kt.setTexture2D(L,0),Bt=N.TEXTURE_2D),nt.activeTexture(N.TEXTURE0),nt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),nt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),nt.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let In=nt.getParameter(N.UNPACK_ROW_LENGTH),ve=nt.getParameter(N.UNPACK_IMAGE_HEIGHT),tr=nt.getParameter(N.UNPACK_SKIP_PIXELS),wn=nt.getParameter(N.UNPACK_SKIP_ROWS),Ju=nt.getParameter(N.UNPACK_SKIP_IMAGES);nt.pixelStorei(N.UNPACK_ROW_LENGTH,Ue.width),nt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ue.height),nt.pixelStorei(N.UNPACK_SKIP_PIXELS,Gt),nt.pixelStorei(N.UNPACK_SKIP_ROWS,Zt),nt.pixelStorei(N.UNPACK_SKIP_IMAGES,de);let sa=T.isDataArrayTexture||T.isData3DTexture,er=L.isDataArrayTexture||L.isData3DTexture;if(T.isDepthTexture){let ge=Lt.get(T),dn=Lt.get(L),zi=Lt.get(ge.__renderTarget),He=Lt.get(dn.__renderTarget);nt.bindFramebuffer(N.READ_FRAMEBUFFER,zi.__webglFramebuffer),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let rn=0;rn<Nt;rn++)sa&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,V,de+rn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,Tt,Ke+rn)),N.blitFramebuffer(Gt,Zt,Gt+Pt,Zt+Et,zt,ce,zt+Pt,ce+Et,N.DEPTH_BUFFER_BIT,N.NEAREST);nt.bindFramebuffer(N.READ_FRAMEBUFFER,null),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Lt.has(T)){let ge=Lt.get(T),dn=Lt.get(L);nt.bindFramebuffer(N.READ_FRAMEBUFFER,z),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let zi=0;zi<Nt;zi++)sa?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.__webglTexture,V,de+zi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ge.__webglTexture,V),er?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,dn.__webglTexture,Tt,Ke+zi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dn.__webglTexture,Tt),V!==0?N.blitFramebuffer(Gt,Zt,Gt+Pt,Zt+Et,zt,ce,zt+Pt,ce+Et,N.COLOR_BUFFER_BIT,N.NEAREST):er?N.copyTexSubImage3D(Bt,Tt,zt,ce,Ke+zi,Gt,Zt,Pt,Et):N.copyTexSubImage2D(Bt,Tt,zt,ce,Gt,Zt,Pt,Et);nt.bindFramebuffer(N.READ_FRAMEBUFFER,null),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else er?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Bt,Tt,zt,ce,Ke,Pt,Et,Nt,Re,An,Ue.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Bt,Tt,zt,ce,Ke,Ue.width,Ue.height,Nt,Re,Ue.data):N.texSubImage3D(Bt,Tt,zt,ce,Ke,Pt,Et,Nt,Re,An,Ue):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Tt,zt,ce,Pt,Et,Re,An,Ue.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Tt,zt,ce,Ue.width,Ue.height,Re,Ue.data):N.texSubImage2D(N.TEXTURE_2D,Tt,zt,ce,Pt,Et,Re,An,Ue);nt.pixelStorei(N.UNPACK_ROW_LENGTH,In),nt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve),nt.pixelStorei(N.UNPACK_SKIP_PIXELS,tr),nt.pixelStorei(N.UNPACK_SKIP_ROWS,wn),nt.pixelStorei(N.UNPACK_SKIP_IMAGES,Ju),Tt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Bt),nt.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?kt.setTextureCube(T,0):T.isData3DTexture?kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?kt.setTexture2DArray(T,0):kt.setTexture2D(T,0),nt.unbindTexture()},this.resetState=function(){J=0,X=0,at=null,nt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),n.unpackColorSpace=me._getUnpackColorSpace()}};var RE={type:"change"},Uv={type:"start"},NE={type:"end"},Wp=new Ga,DE=new mi,OU=Math.cos(70*Gu.DEG2RAD),fn=new I,ei=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lv=1e-6,qp=class extends Cu{constructor(t,n=null){super(t,n),this.state=Se.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ya.ROTATE,MIDDLE:Ya.DOLLY,RIGHT:Ya.PAN},this.touches={ONE:Za.ROTATE,TWO:Za.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new _i,this._lastTargetPosition=new I,this._quat=new _i().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ml,this._sphericalDelta=new Ml,this._scale=1,this._panOffset=new I,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new I,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=PU.bind(this),this._onPointerDown=IU.bind(this),this._onPointerUp=BU.bind(this),this._onContextMenu=XU.bind(this),this._onMouseWheel=HU.bind(this),this._onKeyDown=GU.bind(this),this._onTouchStart=VU.bind(this),this._onTouchMove=kU.bind(this),this._onMouseDown=zU.bind(this),this._onMouseMove=FU.bind(this),this._interceptControlDown=WU.bind(this),this._interceptControlUp=qU.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Se.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(RE),this.update(),this.state=Se.NONE}pan(t,n){this._pan(t,n),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let n=this.object.position;fn.copy(n).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===Se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ei:i>Math.PI&&(i-=ei),s<-Math.PI?s+=ei:s>Math.PI&&(s-=ei),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),n.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=fn.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Wp.origin.copy(this.object.position),Wp.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wp.direction))<OU?this.object.lookAt(this.target):(DE.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wp.intersectPlane(DE,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Lv||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lv||this._lastTargetPosition.distanceToSquared(this.target)>Lv?(this.dispatchEvent(RE),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ei/60*this.autoRotateSpeed*t:ei/60/60*this.autoRotateSpeed}_getZoomScale(t){let n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){fn.setFromMatrixColumn(n,0),fn.multiplyScalar(-t),this._panOffset.add(fn)}_panUp(t,n){this.screenSpacePanning===!0?fn.setFromMatrixColumn(n,1):(fn.setFromMatrixColumn(n,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(t),this._panOffset.add(fn)}_pan(t,n){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;fn.copy(s).sub(this.target);let a=fn.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*n*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,a=n-i.top,r=i.width,o=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/n.clientHeight),this._rotateUp(ei*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/n.clientHeight),this._rotateUp(ei*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+n.x)*.5,o=(t.pageY+n.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new dt,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){let n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function IU(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function PU(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function BU(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(NE),this.state=Se.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function zU(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ya.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Se.DOLLY;break;case Ya.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Se.ROTATE}break;case Ya.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Se.PAN}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Uv)}function FU(e){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function HU(e){this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE||(e.preventDefault(),this.dispatchEvent(Uv),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(NE))}function GU(e){this.enabled!==!1&&this._handleKeyDown(e)}function VU(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Za.ROTATE:if(this.enableRotate===!1){this.state=Se.NONE;break}this._handleTouchStartRotate(e),this.state=Se.TOUCH_ROTATE;break;case Za.PAN:if(this.enablePan===!1){this.state=Se.NONE;break}this._handleTouchStartPan(e),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case Za.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Se.TOUCH_DOLLY_PAN;break;case Za.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Uv)}function kU(e){switch(this._trackPointer(e),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Se.NONE}}function XU(e){this.enabled!==!1&&e.preventDefault()}function WU(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qU(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yp=class extends Ur{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ms;t.deleteAttribute("uv");let n=new ka({side:En}),i=new ka,s=new Eu(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new Ye(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new su(t,i,6),o=new Un;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let l=new Ye(t,Dl(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ye(t,Dl(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ye(t,Dl(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let p=new Ye(t,Dl(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let h=new Ye(t,Dl(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new Ye(t,Dl(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(n=>{n.isMesh&&(t.add(n.geometry),t.add(n.material))});for(let n of t)n.dispose()}};function Dl(e){return new xu({color:0,emissive:16777215,emissiveIntensity:e})}var Ov=[["NH35","TMI","\uC790\uB3D9 \uAE30\uACC4\uC2DD",3,41,!0,!0],["6497-1","ETA","\uC218\uB3D9 \uAE30\uACC4\uC2DD",2.5,52,!1,!1],["2824-2","ETA","\uC790\uB3D9 \uAE30\uACC4\uC2DD",4,42,!0,!0],["2035","MIYOTA","\uCFFC\uCE20",0,26280,!1,!1],["9R65","GRAND SEIKO","\uC2A4\uD504\uB9C1 \uB4DC\uB77C\uC774\uBE0C",0,72,!0,!0]].map(([e,t,n,i,s,a,r])=>({id:e,maker:t,name:n,hz:i,hours:s,auto:a,date:r,quartz:e==="2035",glide:e==="9R65"})),Le=Math.PI*2;function Iv(e){return{p:e,t:0,display:0,offset:36630,day:14,reserve:e.hours*3600*.72,phase:0,amp:4.65,ticks:0,rotor:0,v:0,wind:0,friction:1,ppm:0,speed:8,brake:.8,integral:0,crystal:0,crown:0,removed:[],signals:[],sample:0}}function Nl(e,t){let n=e.reserve;e.reserve=Math.max(0,Math.min(e.p.hours*3600,e.reserve+3600*t)),e.wind+=(e.reserve-n)/3600}function Pv(e,t){e.crown===2?e.offset+=t*300:e.crown===1?e.day+=t:!e.p.quartz&&t>0&&Nl(e,t*1.15)}function LE(e,t=19){e.p.auto&&!e.removed.includes("rotor")&&(e.rotor+=Math.sign(t)*.25,Nl(e,.25/Le*.04),e.v+=t)}var Zp=e=>e.removed.some(t=>t!=="rotor")?"\uBD80\uD488 \uBD84\uB9AC":e.crown===2&&e.p.id!=="6497-1"?"\uC2DC\uAC04 \uC124\uC815":e.reserve<=0?"\uB3D9\uB825 \uC18C\uC9C4":"",Wr=e=>e.offset+e.display,Wu=e=>1+((e.day-1+Math.floor(Wr(e)/86400))%31+31)%31,Kp=e=>e.amp*Math.sin(Le*e.phase);function Jp(e,t){let{p:n}=e;if(Zp(e))return;let i=1+e.ppm/1e6,s=n.quartz?1:e.friction,a=i*(1-(s-1)*8e-5),r=1/240;for(;t>1e-10&&e.reserve>0;){let o=Math.min(t,r,e.reserve/s);t-=o,e.t+=o,e.reserve=Math.max(0,e.reserve-o*s),n.auto&&Math.abs(e.v)>1e-5&&(e.v*=Math.exp(-1.55*o),e.rotor+=o*e.v,Nl(e,Math.abs(e.v*o)/Le*.04));let l;if(n.hz){e.phase+=o*n.hz*a,e.amp*=Math.exp(-Math.PI*n.hz*s*o/230);let c=Math.floor(e.phase*2+1e-9);if(c>e.ticks){let u=.72+.38*e.reserve/(3600*n.hours);e.amp=Math.sqrt(e.amp*e.amp+4.65**2*(1-Math.exp(-Math.PI/230))*u),e.ticks=c,e.display=c/(2*n.hz)}l=Kp(e)/6}else{e.crystal+=o*32768*i;let c=Math.floor(e.crystal+1e-6);if(n.quartz)e.ticks=Math.floor(c/32768),e.display=e.ticks,l=c%32768<2048?e.ticks%2?1:-1:0;else{let u=e.speed-8*i;e.integral=Math.min(.8,Math.max(-.8,e.integral+u*o)),e.brake=Math.min(1.6,Math.max(0,.8+.48*u+1.8*e.integral));let p=.9+.25*e.reserve/(3600*n.hours);e.speed=Math.max(0,e.speed+o*(p-.025*s*e.speed-e.brake)/.09),e.phase+=o*e.speed,e.display=e.phase/8,e.ticks=Math.floor(e.phase),l=(e.speed-8)*10}}e.sample+=o,e.sample>=1/80-1e-10&&(e.sample-=1/80,e.signals.push(l),e.signals.length>240&&e.signals.shift())}e.reserve<1e-7&&(e.reserve=0)}var Ze=11780297,Xn=14919246,qr=16768146,Yr=1581869,qu=3952731,jp=12327244,YU=13199928,Mi=(e,t)=>[e*Math.cos(t),e*Math.sin(t)];function UE(e,t){let n=new Ur,i=new zr(-60,60,60,-60,.1,900),s=new Vp({alpha:!0,antialias:!0,preserveDrawingBuffer:!0});s.setPixelRatio(Math.min(devicePixelRatio,2)),s.toneMapping=Du,s.toneMappingExposure=.76,n.environmentIntensity=.47;let a=s.domElement;e.append(a);let r=new Yp,o=new wl(s);n.environment=o.fromScene(r,.03).texture,r.dispose(),o.dispose();for(let[k,Z,mt,P,j]of[[-3,5,2,16773594,1.5],[3,-1,2,13098751,.85]]){let ot=new Au(P,j);ot.position.set(k,Z,mt),n.add(ot)}let l=new qp(i,a);l.minZoom=.5,l.maxZoom=15,l.zoomToCursor=!0;let c,u={},p={},h,f,_,S,v,d="",m=!0;l.addEventListener("change",()=>m=!0);function y(){let k=e.clientWidth,Z=e.clientHeight;!k||!Z||(i.top=Math.max(61,68*Z/k),i.bottom=-i.top,i.right=i.top*k/Z,i.left=-i.right,i.updateProjectionMatrix(),s.setSize(k,Z),m=!0)}new ResizeObserver(y).observe(e);function x(k=!1,Z=!1){i.position.set(Z?190:k?0:25,Z?-130:k?0:-48,Z?160:260),i.zoom=Z?.84:1,l.target.set(0,0,Z?15:2),l.update(),y()}let A=(k,Z=0,mt=0,P=0)=>{let j=new Js;return k.add(j),j.position.set(Z,mt,P),j};function E(k,Z,mt,P=0,j=0,ot=0){let gt=p[mt];gt||(gt=p[mt]=new ka({color:mt,metalness:mt===jp?.35:.83,roughness:mt===Yr?.49:.29}),gt.onBeforeCompile=vt=>{vt.vertexShader=`varying vec3 pt;
`+vt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pt=position;`),vt.fragmentShader=`varying vec3 pt;
`+vt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     float a=atan(pt.y,pt.x+.0001);
     diffuseColor.rgb*=.69+.25*cos(2.*a+.7)+.11*sin(4.*a)+.04*cos(length(pt.xy)*22.);
    `)});let lt=new Ye(Z,gt);return lt.position.set(P,j,ot),k.add(lt),lt}function g(k,Z,mt,P,j,ot,gt){return E(k,new uu(j,j,ot,j>5?96:28).rotateX(Math.PI/2),gt,Z,mt,P)}function b(k,Z,mt,P,j,ot,gt,lt,vt=0){let $t=E(k,new Ms(j,ot,gt),lt,Z,mt,P);return $t.rotation.z=vt,$t}function D(k,Z,mt,P,j=.15){return E(k,new yu(Z,j,8,112),P,0,0,mt)}function C(k,Z,mt,P,j,ot=.09){return E(k,new vu(Z,{depth:P,bevelEnabled:ot>0,bevelThickness:ot,bevelSize:ot,bevelSegments:2,curveSegments:48}),j,0,0,mt)}function O(k,Z,mt,P,j,ot,gt,lt){let vt=new Ir;return vt.absarc(0,0,mt,P,j,!1),vt.absarc(0,0,Z,j,P,!0),vt.closePath(),C(k,vt,ot,gt,lt)}function B(k,Z,mt,P,j,ot,gt="#eed5a1"){let lt=document.createElement("canvas");lt.width=512,lt.height=80;let vt=lt.getContext("2d");vt.textAlign="center",vt.textBaseline="middle",vt.fillStyle=gt,vt.font="bold 48px serif",vt.fillText(Z,256,40,500);let $t=new ou(lt);$t.colorSpace=Gn;let Ut=new Ye(new Br(ot,ot/6.4),new _l({map:$t,transparent:!0,depthWrite:!1}));return Ut.position.set(mt,P,j),k.add(Ut),{m:Ut,ctx:vt,map:$t}}function U(k,Z,mt,P,j=1.45){g(k,Z,mt,P,j+.22,.21,Yr),g(k,Z,mt,P+.22,j,.28,Ze),b(k,Z,mt,P+.38,j*1.86,j*.23,.06,Yr,(Z+mt)*.37)}function z(k,Z,mt,P){g(k,Z,mt,P,1.85,.4,Xn),g(k,Z,mt,P+.3,1.36,.35,jp),g(k,Z,mt,P+.55,.45,.3,Ze)}function G(k,Z,mt,P,j,ot,gt=Xn,lt=5){let vt=A(k,Z,mt,P),$t=new Ir,Ut=j/ot*2;for(let Ht=0;Ht<ot;Ht++)for(let[Jt,tt]of[[0,0],[.18,0],[.29,1],[.66,1],[.79,0]]){let ft=Mi(j-Ut*(1-tt),Le*(Ht+Jt)/ot);Ht+Jt?$t.lineTo(...ft):$t.moveTo(...ft)}if($t.closePath(),lt){let Ht=new Or;Ht.absarc(0,0,j*.74,0,Le,!0),$t.holes.push(Ht);for(let Jt=0;Jt<lt;Jt++){let tt=Jt*Le/lt;b(vt,...Mi(.38*j,tt),.29,j*.8,j*.095,.56,gt,tt)}D(vt,j*.765,.58,qr,.075)}return C(vt,$t,0,.55,gt,.035),g(vt,0,0,.35,j*.21,.9,gt),g(vt,0,0,.85,j*.13,.36,Ze),vt}function J(k,Z,mt,P,j,ot,gt){let lt=new au(new $n,new vl({color:gt})),vt=new gi(new Float32Array(3*401),3);return lt.geometry.setAttribute("position",vt),lt.frustumCulled=!1,k.add(lt),$t=>{for(let Ut=0;Ut<=400;Ut++){let Ht=Ut/400,Jt=Ht*ot*Le+$t*(1-Ht);vt.setXYZ(Ut,Z+Math.cos(Jt)*j*(.12+.88*Ht),mt+Math.sin(Jt)*j*(.12+.88*Ht),P)}vt.needsUpdate=!0}}function X(k){if(c){let q=new Set(Object.values(p));c.traverse(yt=>{yt.geometry?.dispose(),yt.material&&q.add(yt.material)}),q.forEach(yt=>{yt.map?.dispose(),yt.dispose()}),n.remove(c)}u={},p={},c=A(n),_=A(c),f=A(c),S=A(c);function Z(q,yt=0,nt=0,te=0){let Lt=u[q]=A(_,yt,nt,te);return Lt.userData.id=q,Lt}g(S,0,0,-3,51,5,Ze);for(let[q,yt,nt]of[[51,.42,Ze],[49,1.4,qu],[47.8,.42,Ze],[46.7,.3,Xn]])D(S,q,.12,nt,yt);g(S,0,0,-.5,47,.8,Yr);for(let q=0;q<120;q++){let yt=Le*q/120;b(S,...Mi(49,yt),1.49,q%5?.42:1,.15,.08,q%5?Ze:Xn,yt)}v=A(c,51,0,-2),b(v,1,0,0,6,1.8,1.8,Ze);let mt=g(v,4.8,0,0,3.85,5,Ze);mt.rotation.y=Math.PI/2;for(let q=0;q<32;q++){let[yt,nt]=Mi(3.84,q*Le/32);b(v,4.8,yt,nt,4.4,.32,.32,qu)}let P=Z("plate");for(let q=0;q<7;q++)D(P,44-q*.35,.03,qu,.065);for(let q=0;q<8;q++)U(P,...Mi(44,Le*(q+.25)/8),.2);let j=Z("train"),ot=k.layout,gt=ot?.xy??[[-16,17],[0,0],[16,13],[26,0],[17,-13]],lt=(q,yt)=>ot?ot.r[q]+(q===4?.36:.16):yt,vt=G(j,...gt[1],2.35,lt(1,18.7),80),$t=G(j,...gt[2],3.7,lt(2,13.85),k.kit?.third??75),Ut=G(j,...gt[3],5.05,lt(3,12.65),k.kit?.fourth??60),Ht=(q,yt,nt,te)=>{let Lt=ot?.pin[yt]??te,kt=G(q,0,0,-1.35,ot?(Lt+1)*.16:nt,Lt,Ze,0);if(ot){let[w,M]=gt[yt],F=Math.atan2(M-gt[yt-1][1],w-gt[yt-1][0]);kt.rotation.z=F+Math.PI+(F*ot.teeth[yt-1]-Le*.45)/Lt}};Ht($t,2,2.65,10),Ht(Ut,3,3.25,10),k.quartz||Ht(vt,1,8.1,40);for(let[q,yt]of[[-34,7],[-32,-8],[3,31],[10,-32]])U(P,q,yt,1,1.8);let Jt=Z("escape",...gt[4],5.75),tt=G(Jt,0,0,.65,lt(4,7.45),ot?.teeth[4]??(k.hz?15:24),k.hz?Xn:Ze,4);Ht(tt,4,3.8,18),g(tt,ot?ot.r[4]*.63:4.9,0,.95,1.15,.45,jp);let ft=Z("bridge"),pt=k.id==="2824-2"?8741689:k.id==="6497-1"?Ze:qu;O(ft,36,41,.18,2.68,6,1.1,pt),O(ft,37,41,3.13,5.89,6,1,pt);for(let[q,yt]of gt.slice(2)){let nt=Math.atan2(yt,q),te=Math.hypot(q,yt);b(ft,...Mi((te+39)/2,nt),7.1,Math.max(.1,39-te),4.8,1,pt,nt),g(ft,q,yt,7.1,2.7,1,qu),z(ft,q,yt,7.7),U(ft,...Mi(39,nt),7.7,1.15)}let wt,xt,Vt,Ot,ee,Yt;if(k.quartz){let q=Z("battery",-16,17,2);g(q,0,0,0,16,3,Ze),D(q,14.7,1.6,qr,.25),B(q,"+ ",0,3,1.7,32,"#172331"),B(q,"1.55 V",0,-4,1.7,22,"#172331")}else{let q=Z("barrel",...gt[0],1);Ot=G(q,0,0,0,lt(0,16),k.kit?.barrel??78,Ze,0);let yt=ot?ot.r[0]*.84:13.5;g(q,0,0,1,yt,.6,Yr),D(q,yt,1.55,Xn,.36),ee=J(q,0,0,1.55,yt-.7,12,16763510);let nt=G(Ot,0,0,2,6,28,Ze,0);U(nt,0,0,1)}if(k.hz){let q=Z("balance",-14,-17,6);wt=A(q),D(wt,15.2,.4,Xn,.88),D(wt,14.3,.4,qr,.16);for(let yt=0;yt<4;yt++){let nt=yt*Le/4+.22;b(wt,...Mi(7.5,nt),0,15,1.1,.8,Xn,nt),U(wt,...Mi(15,nt),1,.77)}xt=J(q,0,0,1.2,11,10,9684210),z(q,0,0,1.55),Vt=Z("fork",5,-15,7),b(Vt,0,0,0,12,1.25,.65,Ze);for(let yt of[-1,1])b(Vt,4,yt*2,0,4,1,.6,Ze,yt*.85),b(Vt,5.6,yt*3.3,0,1.5,1,.8,jp);z(Vt,0,0,.4)}else{let q=Z("circuit",-15,-17,4);b(q,0,0,0,32,20,1,1461319);for(let nt=0;nt<8;nt++)b(q,-10+nt*2,0,.7,.8,11,.35,Xn);b(q,-3,0,1,14,8,1,Yr),B(q,"32 768 Hz",-3,0,1.6,14),g(q,10,0,3,2.4,16,Ze).rotation.x=Math.PI/2;let yt=ot?Z("actuator",-15,-17,4):q;for(let nt=0;nt<28;nt++)b(yt,22,-7+nt*.52,1,8,.42,4,nt%3?YU:Xn)}if(k.auto){Yt=Z("rotor",0,0,10),O(Yt,34,45,.12,Math.PI-.12,0,1.6,k.id==="2824-2"?Xn:Ze),O(Yt,42.6,44,.15,Math.PI-.15,1.7,.18,Xn);for(let q of[.22,Math.PI-.22])b(Yt,...Mi(18,q),.8,37,4.7,1.45,Ze,q),U(Yt,...Mi(38,q),1.7);g(Yt,0,0,1,6,2,Ze),D(Yt,4.2,2,Yr,.7),U(Yt,0,0,2,2.6),B(Yt,"HOROLOGY   /   "+k.id,0,38.1,1.73,27,"#1c2833")}g(f,0,0,1,46.5,2,{"2824-2":2114620,"6497-1":3351846,"9R65":2175580,2035:2633011}[k.id]??1389889),D(f,43,2.2,Xn,.18),D(f,35,2.2,Ze,.07);for(let q=0;q<60;q++){let yt=Le*q/60;b(f,...Mi(q%5?41:39,yt),2.5,q%5?2:6,q%5?.33:1.45,.4,q%5?Ze:qr,yt)}B(f,"HOROLOGY",0,20,2.6,30),B(f,k.id,0,-22,2.6,20);let fe,N;k.date&&(b(f,29,0,2.6,10,7,.3,qr),fe=B(f,"",29,0,2.85,35));let Fe=[23,33,38].map((q,yt)=>{let nt=A(f,0,0,3+yt*.75);if(yt===2&&k.id==="6497-1"){nt.position.x=-25,q=9;let te=A(f,-25,0,2.4);D(te,10,0,Xn);for(let Lt=0;Lt<12;Lt++)b(te,...Mi(8.8,Lt*Le/12),.2,1,.28,.2,qr,Lt*Le/12)}return b(nt,0,(q-4)/2,0,[2.7,1.9,.48][yt],q+4,.42,yt===2?15430991:qr),yt<2&&b(nt,0,q*.6,.25,1,q*.6,.1,14809068),g(nt,0,0,.2,1.5,.4,Xn),nt});h=q=>{if(k.kit){let{center:te,third:Lt,fourth:kt}=q.axes;vt.rotation.z=-te,$t.rotation.z=Lt,Ut.rotation.z=-kt,tt.rotation.z=q.x,wt&&(wt.rotation.z=q.a,xt(q.a),Vt.rotation.z=(q.last||-1)*.13),Ot&&(Ot.rotation.z=q.b,ee(16*q.wind/(6*Le))),Fe[0].rotation.z=-te/12,Fe[1].rotation.z=-te,Fe[2].rotation.z=-kt;return}let yt=q.display,nt=Wr(q);if(vt.rotation.z=-Le*yt/3600,$t.rotation.z=Le*yt/450,Ut.rotation.z=-Le*yt/60,tt.rotation.z=k.hz?Le*q.ticks/30:k.glide?Le*q.phase:Math.PI*q.ticks,wt&&(wt.rotation.z=Kp(q),xt(Kp(q)),Vt.rotation.z=(q.ticks%2?1:-1)*.13),Yt&&(Yt.rotation.z=q.rotor),Ot&&(Ot.rotation.z=Le*(q.wind-yt/3600)/7,ee(16*q.reserve/(k.hours*3600))),v.position.x=51+2*q.crown,v.rotation.x=q.wind*Le+q.offset/300,Fe.forEach((te,Lt)=>te.rotation.z=-Le*(Lt===2?q.display+30:nt)/[43200,3600,60][Lt]),fe&&Wu(q)!==N){let{ctx:te,map:Lt}=fe;N=Wu(q),te.clearRect(0,0,512,80),te.fillStyle="#12202b",te.font="bold 64px sans-serif",te.fillText(N,256,40),Lt.needsUpdate=!0}},d="",x()}let at;a.onpointerdown=k=>{at=[k.clientX,k.clientY]},a.onclick=k=>{if(!at||Math.hypot(k.clientX-at[0],k.clientY-at[1])>5||f.visible)return;let Z=a.getBoundingClientRect(),mt=new wu;mt.setFromCamera({x:(k.clientX-Z.left)*2/Z.width-1,y:1-(k.clientY-Z.top)*2/Z.height},i);let P=mt.intersectObjects(Object.values(u).filter(j=>j.visible),!0)[0]?.object;for(;P&&!P.userData.id;)P=P.parent;P&&t(P.userData.id)};function Y(k){let Z=u[k];if(!Z)return;let mt=new Ii().setFromObject(Z);i.position.sub(l.target),mt.getCenter(l.target),i.position.add(l.target),i.zoom=Math.min(5,94/Math.max(...mt.getSize(new I).toArray())),l.update(),y()}function rt(k,Z,mt,P){f.visible=Z==="dial",_.visible=!f.visible;for(let[j,ot]of Object.entries(u))ot.visible=!k.removed.includes(j)&&(Z!=="open"||j!=="rotor"),ot.userData.z??=ot.position.z,ot.position.z=ot.userData.z+mt*(["plate","train","barrel","battery","escape","fork","circuit","actuator","balance","bridge","rotor"].indexOf(j)*3);if(d!==P){d=P;for(let[j,ot]of Object.entries(u))ot.traverse(gt=>{if(gt.material?.emissive){if(!gt.userData.own){let lt=gt.material;gt.material=lt.clone(),gt.material.onBeforeCompile=lt.onBeforeCompile,gt.userData.own=!0}gt.material.emissive.setHex(P===j?4203527:0)}})}h(k),l.update(),s.render(n,i),m=!1}return{build:X,draw:rt,home:x,focus:Y,zoom(k){i.zoom=Gu.clamp(i.zoom*k,.5,15),y()},get dirty(){return m}}}var ZU={rotor:"\uC790\uB3D9\uAC10\uAE30 \uB85C\uD130",bridge:"\uBE0C\uB9AC\uC9C0",balance:"\uBC38\uB7F0\uC2A4 \xB7 \uD5E4\uC5B4\uC2A4\uD504\uB9C1",fork:"\uD330\uB9BF \uD3EC\uD06C",escape:"\uD0C8\uC9C4\uCC28",train:"\uC724\uC5F4",barrel:"\uD0DC\uC5FD\uD1B5",battery:"\uC804\uC9C0",circuit:"\uC218\uC815 \uBC1C\uC9C4 \xB7 \uCF54\uC77C",plate:"\uD50C\uB808\uC774\uD2B8"},BE=e=>String(e).padStart(2,"0");function OE(e){let t=(Math.floor(e)%86400+86400)%86400;return[t/3600,t%3600/60,t%60].map(n=>BE(Math.floor(n))).join(":")}var zE="horology.watches.1";function KU(){let e=Ov.map(Iv);try{let t=JSON.parse(localStorage.getItem(zE));return e.map((n,i)=>t?.[i]?.p?.id===n.p.id?{...t[i],p:n.p}:n)}catch{return e}}var Kr=KU(),Ll=0,na=!0,Bv=1,ia="back",Zr=0,Qp="",Pi,Qa=!1,zv=!0,Yu=()=>Kr[Ll];function Zu(){try{return localStorage.setItem(zE,JSON.stringify(Kr)),!0}catch{return!1}}function JU(e){return[e.auto&&"rotor","bridge",...e.hz?["balance","fork"]:["circuit"],"escape","train",e.quartz?"battery":"barrel","plate"].filter(Boolean)}var jU=e=>e.hz?e.hz*7200+" VPH":e.glide?"8 r/s":"32,768 Hz",IE=e=>e.p.quartz?(e.reserve/86400).toFixed(0)+" \uC77C":(e.reserve/3600).toFixed(2)+" h";function QU({watch:e}){let t=Wr(e);return et.default.createElement("svg",{viewBox:"-21 -21 42 42",className:"mini"},et.default.createElement("circle",{r:"19",fill:"#0c161b",stroke:"#657d85"}),[43200,3600,60].map((n,i)=>et.default.createElement("line",{key:n,x1:"0",y1:"2",x2:"0",y2:-9-i*4,stroke:i===2?"#f18a65":"#efd29e",strokeWidth:i===2?1:2,transform:"rotate("+360*(t%n)/n+")"})))}function $U(){let e=(0,et.useRef)(),[,t]=(0,et.useState)(0),[n,i]=(0,et.useState)("control"),[s,a]=(0,et.useState)(""),r=()=>{zv=!0,t(m=>m+1)},o=Yu(),l=o.p,c=JU(l),u={...ZU,escape:l.hz?"\uD0C8\uC9C4\uCC28":l.glide?"\uAE00\uB77C\uC774\uB4DC \uD720":"\uC2A4\uD14C\uD551 \uBAA8\uD130"};function p(m){Ll=m,Qp="",Zr=0,ia="back",Pi.build(Yu().p),a(""),r()}function h(m){Qp=m,i("parts"),a(""),r()}function f(m){ia=m,Zr=0,Pi.home(m==="dial"),r()}function _(m,y=""){m(),a(y),Zu(),r()}function S(){na=!na,r()}(0,et.useEffect)(()=>{Pi=UE(e.current,h),Pi.build(Yu().p);let m=performance.now(),y=0;function x(A){let E=Math.min(1,(A-m)/1e3);if(m=A,na&&!document.hidden){for(let g of Qa?Kr:[Yu()])Jp(g,E*Bv);A-y>55&&(t(g=>g+1),y=A)}(na||zv||Pi.dirty)&&(Pi.draw(Yu(),ia,Zr,Qp),zv=!1),requestAnimationFrame(x)}document.addEventListener("keydown",A=>{A.target.closest("input,select,button")||A.metaKey||A.ctrlKey||(A.code==="Space"&&(A.preventDefault(),S()),A.code==="KeyR"&&(Pi.home(ia==="dial"),r()))}),document.addEventListener("visibilitychange",()=>{m=performance.now(),Zu()}),addEventListener("pagehide",Zu),setInterval(Zu,5e3),requestAnimationFrame(x)},[]);let v=Zp(o),d=o.reserve/(l.hours*3600);return et.default.createElement(et.default.Fragment,null,et.default.createElement("header",null,et.default.createElement("h1",null,et.default.createElement("span",null,"\u25C9")," Horology Lab"),et.default.createElement("div",{className:"divider"})," ",et.default.createElement("small",null,"MOVEMENT STUDIO"),et.default.createElement("button",{className:Qa?"on":"",onClick:()=>{Qa=!Qa,r()}},Qa?"\uBE44\uAD50 \uC885\uB8CC":"\uBB34\uBE0C\uBA3C\uD2B8 \uBE44\uAD50"),et.default.createElement("a",{href:"./"},"\uAE30\uACC4\uC2DD \uD14C\uC2A4\uD130"),et.default.createElement("a",{href:"pendulum.html"},"\uC9C4\uC790 \uC2E4\uD5D8\uC2E4 \u2197")),et.default.createElement("main",null,et.default.createElement("nav",null,et.default.createElement("h3",null,"\uBB34\uBE0C\uBA3C\uD2B8 ",et.default.createElement("small",null,"05")),Ov.map((m,y)=>et.default.createElement("button",{className:"model "+(y===Ll?"selected":""),key:m.id,onClick:()=>p(y)},et.default.createElement("small",null,m.maker),et.default.createElement("strong",null,m.id),et.default.createElement("span",null,m.name),et.default.createElement("i",null,y===Ll?"\u25CF":"\u203A"))),et.default.createElement("p",null,"\uACF5\uAC1C \uC0AC\uC591\uC744 \uCC38\uACE0\uD55C \uAD50\uC721\uC6A9 \uBAA8\uB378\uC785\uB2C8\uB2E4. \uB0B4\uBD80 \uBC30\uCE58\uC640 \uC791\uB3D9 \uACC4\uC218\uB294 \uCD94\uC815\uAC12\uC785\uB2C8\uB2E4."),et.default.createElement("a",{href:"https://github.com/p-eclipse/p-eclipse.github.io/blob/main/mechanics/horology-lab/WATCHES.md"},"\uBAA8\uB378 \uAE30\uC900 \uBC0F \uCD9C\uCC98 \u2197")),et.default.createElement("section",null,et.default.createElement("div",{className:"tools"},[["back","\uBB34\uBE0C\uBA3C\uD2B8"],...l.auto?[["open","\uB85C\uD130 \uC228\uAE40"]]:[],["dial","\uB2E4\uC774\uC5BC"]].map(([m,y])=>et.default.createElement("button",{key:m,className:ia===m?"on":"",onClick:()=>f(m)},y)),et.default.createElement("button",{disabled:ia==="dial",className:Zr?"on":"",onClick:()=>{Zr=Zr?0:1,Pi.home(!1,Zr),r()}},"\uBD84\uD574\uB3C4"),et.default.createElement("button",{title:"\uC2DC\uC810 \uCD08\uAE30\uD654",onClick:()=>f(ia)},"\u21BA")),et.default.createElement("div",{className:"space"},et.default.createElement("div",{className:"host",ref:e}),et.default.createElement("div",{className:"legend"},et.default.createElement("b",null,l.maker,"\u3000",l.id),et.default.createElement("br",null),jU(l)," \xB7 ",v||(na?"\uC791\uB3D9 \uC911":"\uC77C\uC2DC\uC815\uC9C0")),et.default.createElement("div",{className:"stamp"},l.date&&et.default.createElement("small",null,"DATE\u3000",BE(Wu(o)),"\u3000"),OE(Wr(o))),et.default.createElement("div",{className:"zoom"},et.default.createElement("button",{onClick:()=>Pi.zoom(1.28)},"\uFF0B"),et.default.createElement("button",{onClick:()=>Pi.zoom(1/1.28)},"\u2212"))),et.default.createElement("div",{className:"transport"},et.default.createElement("button",{className:"primary",onClick:S},na?"\u2161\u3000\uC815\uC9C0":"\u25B6\u3000\uC7AC\uC0DD"),et.default.createElement("button",{onClick:()=>_(()=>{na=!1;for(let m of Qa?Kr:[o])Jp(m,.01)})},"+10 ms"),et.default.createElement("select",{"aria-label":"\uBC30\uC18D",value:Bv,onChange:m=>{Bv=+m.target.value,r()}},[.05,.1,.25,1,5,60,600].map(m=>et.default.createElement("option",{key:m,value:m},"\xD7 ",m))),et.default.createElement("button",{onClick:()=>_(()=>{for(let m of Qa?Kr:[o])Jp(m,3600)})},"+1\uC2DC\uAC04"),et.default.createElement("small",null,o.t.toFixed(2)," s")),Qa?et.default.createElement("div",{className:"compare"},et.default.createElement("small",null,"\uAC19\uC740 \uC2DC\uAC04 \uC9C4\uD589 \xB7 \uAC01 \uBAA8\uB378\uC758 \uAE30\uC874 \uC0C1\uD0DC \uC720\uC9C0"),Kr.map((m,y)=>et.default.createElement("button",{key:y,onClick:()=>p(y)},et.default.createElement(QU,{watch:m}),et.default.createElement("b",null,m.p.id),et.default.createElement("span",null,OE(Wr(m))),et.default.createElement("span",null,IE(m)),et.default.createElement("span",null,Zp(m)||(m.display-m.t).toFixed(3)+" s")))):et.default.createElement("div",{className:"chart"},et.default.createElement("div",{className:"row"},et.default.createElement("b",null,l.hz?"\uBC38\uB7F0\uC2A4 \uAC01\uB3C4":l.quartz?"\uBAA8\uD130 \uAD6C\uB3D9 \uD384\uC2A4":"\uAE00\uB77C\uC774\uB4DC \uD720 \uC18D\uB3C4 \uD3B8\uCC28"),et.default.createElement("small",null,l.hz?(o.amp*360/Le).toFixed(1)+"\xB0 \uC9C4\uD3ED":l.quartz?o.ticks+" \uD384\uC2A4":o.speed.toFixed(5)+" r/s","\u3000\xB7\u3000\uCD5C\uADFC 3\uCD08")),et.default.createElement("svg",{viewBox:"0 0 600 72",preserveAspectRatio:"none"},et.default.createElement("path",{d:"M0 36H600",stroke:"#384852"}),et.default.createElement("polyline",{points:o.signals.map((m,y)=>[(240-o.signals.length+y)*2.5,36-32*Math.min(1,Math.max(-1,m))].join(",")).join(" "),stroke:"#67dcc5",strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",fill:"none"})))),et.default.createElement("aside",null,et.default.createElement("div",{className:"row tabs"},[["control","\uC870\uC791"],["parts","\uBD80\uD488"],["test","\uACC4\uCE21"]].map(([m,y])=>et.default.createElement("button",{className:n===m?"on":"",key:m,onClick:()=>{i(m),a("")}},y))),et.default.createElement("h2",null,l.id," ",et.default.createElement("small",null,l.name)),et.default.createElement("div",{className:"row"},et.default.createElement("span",null,l.quartz?"\uC804\uC9C0 \uC794\uB7C9":"\uD30C\uC6CC \uB9AC\uC800\uBE0C"),et.default.createElement("b",null,IE(o))),et.default.createElement("progress",{value:d,max:"1"}),n==="control"&&et.default.createElement(et.default.Fragment,null,et.default.createElement("h3",null,"\uC6A9\uB450 \uC704\uCE58"),et.default.createElement("div",{className:"row"},[[0,l.quartz?"\uAE30\uBCF8":"\uAC10\uAE30"],...l.date?[[1,"\uB0A0\uC9DC"]]:[],[2,"\uC2DC\uAC04"]].map(([m,y])=>et.default.createElement("button",{className:o.crown===m?"on":"",key:m,onClick:()=>_(()=>{o.crown=m,m&&f("dial")})},y))),et.default.createElement("div",{className:"row"},o.crown?et.default.createElement(et.default.Fragment,null,[-1,1].map(m=>et.default.createElement("button",{key:m,onClick:()=>_(()=>Pv(o,m))},m<0?"\u2212":"+",o.crown===1?" 1\uC77C":" 5\uBD84"))):l.quartz?et.default.createElement("button",{onClick:()=>_(()=>Nl(o,l.hours))},"\uC804\uC9C0 \uAD50\uCCB4"):et.default.createElement(et.default.Fragment,null,et.default.createElement("button",{onClick:()=>_(()=>Pv(o,1))},"\u21BB \uC6A9\uB450 \uAC10\uAE30"),l.auto&&et.default.createElement("button",{disabled:o.removed.includes("rotor"),onClick:()=>_(()=>{LE(o),na=!0,f("back")})},"\uD754\uB4E4\uAE30"))),et.default.createElement("p",null,o.crown?o.crown===1?"\uB0A0\uC9DC \uCC3D\uC744 \uD655\uC778\uD558\uC138\uC694.":"\uC124\uC815 \uD6C4 \uC6A9\uB450\uB97C \uCCAB \uC704\uCE58\uB85C \uB418\uB3CC\uB9AC\uC138\uC694.":l.auto?"\uD754\uB4E4\uBA74 \uB85C\uD130\uC758 \uD68C\uC804\uB7C9\uC5D0 \uB530\uB77C \uD0DC\uC5FD\uC774 \uAC10\uAE41\uB2C8\uB2E4.":l.quartz?"\uC218\uC815 \uAE30\uC900\uC744 \uBD84\uC8FC\uD574 1\uCD08\uB9C8\uB2E4 \uBAA8\uD130\uB97C \uAD6C\uB3D9\uD569\uB2C8\uB2E4.":"\uC6A9\uB450\uB97C \uAC10\uC73C\uBA74 \uD0DC\uC5FD\uC758 \uC800\uC7A5 \uC5D0\uB108\uC9C0\uAC00 \uB298\uC5B4\uB0A9\uB2C8\uB2E4."),et.default.createElement("h3",null,"\uB3D9\uB825 \uC2E4\uD5D8"),et.default.createElement("div",{className:"row"},et.default.createElement("button",{onClick:()=>_(()=>{o.reserve=0,o.v=0})},"\uC18C\uC9C4"),et.default.createElement("button",{onClick:()=>_(()=>Nl(o,l.hours))},l.quartz?"\uC0C8 \uC804\uC9C0":"\uC644\uC804 \uAC10\uAE30"))),n==="parts"&&et.default.createElement(et.default.Fragment,null,et.default.createElement("h3",null,"\uC815\uBE44 \uC21C\uC11C"),c.map((m,y)=>et.default.createElement("div",{className:"row line",key:m},et.default.createElement("button",{className:Qp===m?"on":"",onClick:()=>{h(m),ia="back",o.removed.includes(m)||Pi.focus(m)}},u[m]),et.default.createElement("button",{disabled:y!==o.removed.length&&y!==o.removed.length-1,onClick:()=>_(()=>{na=!1,ia="back",y===o.removed.length?(o.removed.push(m),m==="rotor"&&(o.v=0)):o.removed.pop(),Pi.home()})},o.removed.includes(m)?"\uC870\uB9BD":"\uBD84\uB9AC"))),et.default.createElement("p",null,"\uC704\uC5D0\uC11C\uBD80\uD130 \uBD84\uB9AC\uD558\uACE0 \uC5ED\uC21C\uC73C\uB85C \uC870\uB9BD\uD569\uB2C8\uB2E4. \uBD84\uD574\uB3C4\uC640 \uB85C\uD130 \uC228\uAE40\uC740 \uAD00\uCC30\uC5D0\uB9CC \uC801\uC6A9\uB429\uB2C8\uB2E4.")),n==="test"&&et.default.createElement(et.default.Fragment,null,et.default.createElement("h3",null,"\uC2E4\uD5D8 \uC870\uAC74"),et.default.createElement("label",null,"\uAE30\uC900 \uC8FC\uD30C\uC218 \uD3B8\uCC28\u3000",o.ppm," ppm",et.default.createElement("input",{type:"range",min:"-100",max:"100",value:o.ppm,onChange:m=>_(()=>o.ppm=+m.target.value)})),!l.quartz&&et.default.createElement("label",null,"\uC800\uD56D \uBC30\uC728\u3000\xD7 ",o.friction,et.default.createElement("input",{type:"range",min:".6",max:"1.6",step:".05",value:o.friction,onChange:m=>_(()=>o.friction=+m.target.value)})),et.default.createElement("p",null,"\uC2DC\uBBAC\uB808\uC774\uC158 \uB204\uC801 \uD45C\uC2DC\uCC28\u3000",(o.display-o.t).toFixed(5)," s",et.default.createElement("br",null),"\uC9C4\uD589 \uC2DC\uAC04\u3000",o.t.toFixed(3)," s",et.default.createElement("br",null),l.hz?"\uBC18\uC9C4\uB3D9":l.glide?"\uD720 \uD68C\uC804":"\uD384\uC2A4","\u3000",o.ticks,"\uD68C"),et.default.createElement("p",null,"\uD45C\uC2DC\uCC28\uC5D0\uB294 \uCD08\uCE68\uC774 \uB2E4\uC74C \uC2A4\uD15D\uAE4C\uC9C0 \uB300\uAE30\uD558\uB294 \uC2DC\uAC04\uC774 \uD3EC\uD568\uB429\uB2C8\uB2E4.")),et.default.createElement("output",null,v||s),et.default.createElement("div",{className:"row footer"},et.default.createElement("button",{onClick:()=>{a(Zu()?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uC800\uC7A5\uB428":"\uC800\uC7A5 \uBD88\uAC00")}},"\uC0C1\uD0DC \uC800\uC7A5"),et.default.createElement("button",{onClick:()=>_(()=>{Kr[Ll]=Iv(l),p(Ll)})},"\uBAA8\uB378 \uCD08\uAE30\uD654")),et.default.createElement("p",null,"\uB4DC\uB798\uADF8 \uD68C\uC804 \xB7 \uD720 \uD655\uB300 \xB7 \uBD80\uD488 \uD074\uB9AD",et.default.createElement("br",null),"Space \uC7AC\uC0DD / \uC815\uC9C0 \xB7 R \uC2DC\uC810 \uBCF5\uADC0"))))}(0,PE.createRoot)(document.getElementById("app")).render(et.default.createElement($U,null));})();

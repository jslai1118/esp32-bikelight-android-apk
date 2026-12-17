var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ne());else{var t=n(l);t!==null&&ae(x,t.startTime-e)}}}var S=!1,ee=-1,te=5,C=-1;function w(){return g?!0:!(e.unstable_now()-C<te)}function T(){if(g=!1,S){var t=e.unstable_now();C=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ee),ee=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&w());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():S=!1}}}var ne;if(typeof y==`function`)ne=function(){y(T)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=T,ne=function(){ie.postMessage(null)}}else ne=function(){_(T,0)};function ae(t,n){ee=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):te=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ee),ee=-1):h=!0,ae(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ne()))),r},e.unstable_shouldYield=w,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var ee=Array.isArray;function te(){}var C={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return T(e.type,t,e.props)}function re(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ie(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?ie(``+e.key):t.toString(36)}function se(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ce(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ce(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),ce(o,r,i,``,function(e){return e})):o!=null&&(re(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=ce(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=ce(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ce(se(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function le(e,t,n){if(e==null)return e;var r=[],i=0;return ce(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ue(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var de=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function fe(e){var t=C.T,n={};n.types=t===null?null:t.types,C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,de)}catch(e){de(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}}function pe(e){var t=C.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else fe(pe.bind(null,e))}var me={map:le,forEach:function(e,t,n){le(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return le(e,function(){t++}),t},toArray:function(e){return le(e,function(e){return e})||[]},only:function(e){if(!re(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=me,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.addTransitionType=pe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!w.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)w.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=re,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ue}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=fe,e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.3.1`})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=i();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var a={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=n(),r=i(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,S=null;function ee(e,t,n){return e===n||e===t&&(x=e,!0)}function te(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function w(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,ne=Symbol.for(`react.element`),re=Symbol.for(`react.transitional.element`),ie=Symbol.for(`react.portal`),ae=Symbol.for(`react.fragment`),oe=Symbol.for(`react.strict_mode`),se=Symbol.for(`react.profiler`),ce=Symbol.for(`react.consumer`),le=Symbol.for(`react.context`),ue=Symbol.for(`react.forward_ref`),de=Symbol.for(`react.suspense`),fe=Symbol.for(`react.suspense_list`),pe=Symbol.for(`react.memo`),me=Symbol.for(`react.lazy`),he=Symbol.for(`react.activity`),ge=Symbol.for(`react.legacy_hidden`),_e=Symbol.for(`react.memo_cache_sentinel`),ve=Symbol.for(`react.view_transition`),ye=Symbol.for(`react.recoverable`),be=Symbol.iterator;function xe(e){return typeof e!=`object`||!e?null:(e=be&&e[be]||e[`@@iterator`],typeof e==`function`?e:null)}var Se=Symbol.for(`react.client.reference`);function Ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ae:return`Fragment`;case se:return`Profiler`;case oe:return`StrictMode`;case de:return`Suspense`;case fe:return`SuspenseList`;case he:return`Activity`;case ve:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ie:return`Portal`;case le:return e.displayName||`Context`;case ce:return(e._context.displayName||`Context`)+`.Consumer`;case ue:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case pe:return t=e.displayName||null,t===null?Ce(e.type)||`Memo`:t;case me:t=e._payload,e=e._init;try{return Ce(e(t))}catch{}}return null}var E=Array.isArray,D=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we={pending:!1,data:null,method:null,action:null},Te=[],Ee=-1;function De(e){return{current:e}}function Oe(e){0>Ee||(e.current=Te[Ee],Te[Ee]=null,Ee--)}function k(e,t){Ee++,Te[Ee]=e.current,e.current=t}var ke=De(null),Ae=De(null),je=De(null),Me=De(null);function A(e,t){switch(k(je,t),k(Ae,e),k(ke,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Oe(ke),k(ke,e)}function Ne(){Oe(ke),Oe(Ae),Oe(je)}function Pe(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,k(Me,e)),t=ke.current;var n=dp(t,e.type);t!==n&&(k(Ae,e),k(ke,n))}function Fe(e){Ae.current===e&&(Oe(ke),Oe(Ae)),Me.current===e&&(Oe(Me),sh._currentValue=we)}var Ie,Le;function Re(e){if(Ie===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ie=t&&t[1]||``,Le=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ie+e+Le}var ze=!1;function Be(e,t){if(!e||ze)return``;ze=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{ze=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Re(n):``}function Ve(e,t){switch(e.tag){case 26:case 27:case 5:return Re(e.type);case 16:return Re(`Lazy`);case 13:return e.child!==t&&t!==null?Re(`Suspense Fallback`):Re(`Suspense`);case 19:return Re(`SuspenseList`);case 0:case 15:return Be(e.type,!1);case 11:return Be(e.type.render,!1);case 1:return Be(e.type,!0);case 31:return Re(`Activity`);case 30:return Re(`ViewTransition`);default:return``}}function He(e){try{var t=``,n=null;do t+=Ve(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ue=Object.prototype.hasOwnProperty,We=t.unstable_scheduleCallback,Ge=t.unstable_cancelCallback,Ke=t.unstable_shouldYield,qe=t.unstable_requestPaint,Je=t.unstable_now,Ye=t.unstable_getCurrentPriorityLevel,Xe=t.unstable_ImmediatePriority,Ze=t.unstable_UserBlockingPriority,Qe=t.unstable_NormalPriority,$e=t.unstable_LowPriority,et=t.unstable_IdlePriority,j=t.log,tt=t.unstable_setDisableYieldValue,nt=null,rt=null;function it(e){if(typeof j==`function`&&tt(e),rt&&typeof rt.setStrictMode==`function`)try{rt.setStrictMode(nt,e)}catch{}}var M=Math.clz32?Math.clz32:st,at=Math.log,ot=Math.LN2;function st(e){return e>>>=0,e===0?32:31-(at(e)/ot|0)|0}var ct=256,lt=262144,ut=4194304;function dt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ft(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=dt(n))):i=dt(o):i=dt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=dt(n))):i=dt(o)):i=dt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function N(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function P(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-M(n),i=1<<r;t|=e[r],n&=~i}return t}function pt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function mt(){var e=ut;return ut<<=1,!(ut&62914560)&&(ut=4194304),e}function ht(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function gt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function _t(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-M(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&vt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function vt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-M(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function yt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-M(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function bt(e,t){var n=t&-t;return n=n&42?1:xt(n),(n&(e.suspendedLanes|t))===0?n:0}function xt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function St(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ct(){var e=O.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function F(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var wt=Math.random().toString(36).slice(2),Tt=`__reactFiber$`+wt,Et=`__reactProps$`+wt,Dt=`__reactContainer$`+wt,Ot=`__reactEvents$`+wt,kt=`__reactListeners$`+wt,At=`__reactHandles$`+wt,jt=`__reactResources$`+wt,Mt=`__reactMarker$`+wt,Nt=`__reactLoad$`+wt;function Pt(e){delete e[Tt],delete e[Et],delete e[kt],delete e[At]}function Ft(e){var t;if(t=e[Tt])return t;for(var n=e.parentNode;n;){if(t=n[Dt]||n[Tt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Tt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function It(e){if(e=e[Tt]||e[Dt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Lt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Rt(e){var t=e[jt];return t||=e[jt]={hoistableStyles:new Map,hoistableScripts:new Map}}function I(e){e[Mt]=!0}function zt(e){e[Nt]=void 0}var Bt=new Set,Vt={};function Ht(e,t){Ut(e,t),Ut(e+`Capture`,t)}function Ut(e,t){for(Vt[e]=t,e=0;e<t.length;e++)Bt.add(t[e])}var Wt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Gt={},Kt={};function qt(e){return Ue.call(Kt,e)?!0:Ue.call(Gt,e)?!1:Wt.test(e)?Kt[e]=!0:(Gt[e]=!0,!1)}var L=!1;function Jt(){var e=L;return L=!1,e}function Yt(e,t,n){if(qt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Xt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Zt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Qt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function $t(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function en(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function tn(e){if(!e._valueTracker){var t=$t(e)?`checked`:`value`;e._valueTracker=en(e,t,``+e[t])}}function nn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=$t(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var rn=/[\n"\\]/g;function an(e){return e.replace(rn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function on(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Qt(t)):e.value!==``+Qt(t)&&(e.value=``+Qt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):cn(e,Qt(n)):o===`number`&&e.value==t?cn(e,Qt(e.value)):cn(e,Qt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Qt(s):e.removeAttribute(`name`)}function sn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){tn(e);return}n=n==null?``:``+Qt(n),t=t==null?n:``+Qt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),tn(e)}function cn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function ln(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Qt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function un(e,t,n){t!=null&&(t=``+Qt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Qt(n)}function dn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(E(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=Qt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),tn(e)}function fn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var pn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function mn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||pn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function hn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,L=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(mn(e,i,r),L=!0)}else for(var a in t)t.hasOwnProperty(a)&&mn(e,a,t[a])}function gn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var _n=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),vn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yn(e){return vn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function bn(){}var xn=null;function Sn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Cn=null,wn=null;function Tn(e){var t=It(e);if(t&&(e=t.stateNode)){var n=e[Et]||null;switch(e=t.stateNode,t.type){case`input`:if(on(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+an(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Et]||null;if(!i)throw Error(s(90));on(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&nn(r)}break;case`textarea`:un(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&ln(e,!!n.multiple,t,!1)}}}var En=!1;function Dn(e,t,n){if(En)return e(t,n);En=!0;try{return e(t)}finally{if(En=!1,(Cn!==null||wn!==null)&&(zd(),Cn&&(t=Cn,e=wn,wn=Cn=null,Tn(t),e)))for(t=0;t<e.length;t++)Tn(e[t])}}function On(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Et]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var kn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,An=!1;if(kn)try{var jn={};Object.defineProperty(jn,"passive",{get:function(){An=!0}}),window.addEventListener(`test`,jn,jn),window.removeEventListener(`test`,jn,jn)}catch{An=!1}var Mn=null,Nn=null,Pn=null;function Fn(){if(Pn)return Pn;var e,t=Nn,n=t.length,r,i=`value`in Mn?Mn.value:Mn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Pn=i.slice(e,1<r?1-r:void 0)}function In(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ln(){return!0}function Rn(){return!1}function zn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Ln:Rn,this.isPropagationStopped=Rn,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Ln)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Ln)},persist:function(){},isPersistent:Ln}),t}var Bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vn=zn(Bn),Hn=T({},Bn,{view:0,detail:0}),Un=zn(Hn),Wn,Gn,Kn,qn=T({},Hn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ir,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Kn&&(Kn&&e.type===`mousemove`?(Wn=e.screenX-Kn.screenX,Gn=e.screenY-Kn.screenY):Gn=Wn=0,Kn=e),Wn)},movementY:function(e){return`movementY`in e?e.movementY:Gn}}),Jn=zn(qn),Yn=zn(T({},qn,{dataTransfer:0})),Xn=zn(T({},Hn,{relatedTarget:0})),Zn=zn(T({},Bn,{animationName:0,elapsedTime:0,pseudoElement:0})),Qn=zn(T({},Bn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),$n=zn(T({},Bn,{data:0})),er={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},tr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},nr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function rr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=nr[e])?!!t[e]:!1}function ir(){return rr}var ar=zn(T({},Hn,{key:function(e){if(e.key){var t=er[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=In(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?tr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ir,charCode:function(e){return e.type===`keypress`?In(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?In(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),or=zn(T({},qn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),sr=zn(T({},Bn,{submitter:0})),cr=zn(T({},Hn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ir})),lr=zn(T({},Bn,{propertyName:0,elapsedTime:0,pseudoElement:0})),ur=zn(T({},qn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),dr=zn(T({},Bn,{newState:0,oldState:0,source:0})),fr=[9,13,27,32],pr=kn&&`CompositionEvent`in window,mr=null;kn&&`documentMode`in document&&(mr=document.documentMode);var hr=kn&&`TextEvent`in window&&!mr,gr=kn&&(!pr||mr&&8<mr&&11>=mr),_r=` `,vr=!1;function yr(e,t){switch(e){case`keyup`:return fr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function br(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var xr=!1;function Sr(e,t){switch(e){case`compositionend`:return br(t);case`keypress`:return t.which===32?(vr=!0,_r):null;case`textInput`:return e=t.data,e===_r&&vr?null:e;default:return null}}function Cr(e,t){if(xr)return e===`compositionend`||!pr&&yr(e,t)?(e=Fn(),Pn=Nn=Mn=null,xr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return gr&&t.locale!==`ko`?null:t.data;default:return null}}var wr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!wr[e.type]:t===`textarea`}function Er(e,t,n,r){Cn?wn?wn.push(r):wn=[r]:Cn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Vn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Dr=null,Or=null;function kr(e){Vf(e,0)}function Ar(e){if(nn(Lt(e)))return e}function jr(e,t){if(e===`change`)return t}var Mr=!1;if(kn){var Nr;if(kn){var Pr=`oninput`in document;if(!Pr){var Fr=document.createElement(`div`);Fr.setAttribute(`oninput`,`return;`),Pr=typeof Fr.oninput==`function`}Nr=Pr}else Nr=!1;Mr=Nr&&(!document.documentMode||9<document.documentMode)}function Ir(){Dr&&(Dr.detachEvent(`onpropertychange`,Lr),Or=Dr=null)}function Lr(e){if(e.propertyName===`value`&&Ar(Or)){var t=[];Er(t,Or,e,Sn(e)),Dn(kr,t)}}function Rr(e,t,n){e===`focusin`?(Ir(),Dr=t,Or=n,Dr.attachEvent(`onpropertychange`,Lr)):e===`focusout`&&Ir()}function zr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Ar(Or)}function Br(e,t){if(e===`click`)return Ar(t)}function Vr(e,t){if(e===`input`||e===`change`)return Ar(t)}function Hr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Ur=typeof Object.is==`function`?Object.is:Hr;function Wr(e,t){if(Ur(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ue.call(t,i)||!Ur(e[i],t[i]))return!1}return!0}function Gr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Kr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qr(e,t){var n=Kr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Kr(n)}}function Jr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Jr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Gr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gr(e.document)}return t}function Xr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Zr=kn&&`documentMode`in document&&11>=document.documentMode,Qr=null,$r=null,ei=null,ti=!1;function ni(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ti||Qr==null||Qr!==Gr(r)||(r=Qr,`selectionStart`in r&&Xr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ei&&Wr(ei,r)||(ei=r,r=Jf($r,`onSelect`),0<r.length&&(t=new Vn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Qr)))}function ri(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ii={animationend:ri(`Animation`,`AnimationEnd`),animationiteration:ri(`Animation`,`AnimationIteration`),animationstart:ri(`Animation`,`AnimationStart`),transitionrun:ri(`Transition`,`TransitionRun`),transitionstart:ri(`Transition`,`TransitionStart`),transitioncancel:ri(`Transition`,`TransitionCancel`),transitionend:ri(`Transition`,`TransitionEnd`)},ai={},oi={};kn&&(oi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ii.animationend.animation,delete ii.animationiteration.animation,delete ii.animationstart.animation),`TransitionEvent`in window||delete ii.transitionend.transition);function si(e){if(ai[e])return ai[e];if(!ii[e])return e;var t=ii[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in oi)return ai[e]=t[n];return e}var ci=si(`animationend`),li=si(`animationiteration`),ui=si(`animationstart`),di=si(`transitionrun`),fi=si(`transitionstart`),pi=si(`transitioncancel`),mi=si(`transitionend`),hi=new Map,gi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);gi.push(`scrollEnd`);function _i(e,t){hi.set(e,t),Ht(t,[e])}var vi=0;function yi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=vi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function bi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function xi(e,t){return e=bi(e),t=bi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Si=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ci=[],wi=0,Ti=0;function Ei(){for(var e=wi,t=Ti=wi=0;t<e;){var n=Ci[t];Ci[t++]=null;var r=Ci[t];Ci[t++]=null;var i=Ci[t];Ci[t++]=null;var a=Ci[t];if(Ci[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ai(n,i,a)}}function Di(e,t,n,r){Ci[wi++]=e,Ci[wi++]=t,Ci[wi++]=n,Ci[wi++]=r,Ti|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Oi(e,t,n,r){return Di(e,t,n,r),ji(e)}function ki(e,t){return Di(e,null,null,t),ji(e)}function Ai(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-M(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ji(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Mi={};function Ni(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pi(e,t,n,r){return new Ni(e,t,n,r)}function Fi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ii(e,t){var n=e.alternate;return n===null?(n=Pi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Li(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ri(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Fi(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,ke.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case he:return e=Pi(31,n,t,i),e.elementType=he,e.lanes=a,e;case ae:return zi(n.children,i,a,t);case oe:o=8,i|=24;break;case se:return e=Pi(12,n,t,i|2),e.elementType=se,e.lanes=a,e;case de:return e=Pi(13,n,t,i),e.elementType=de,e.lanes=a,e;case fe:return e=Pi(19,n,t,i),e.elementType=fe,e.lanes=a,e;case ge:case ve:return e=i|32,e=Pi(30,n,t,e),e.elementType=ve,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case le:o=10;break e;case ce:o=9;break e;case ue:o=11;break e;case pe:o=14;break e;case me:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Pi(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function zi(e,t,n,r){return e=Pi(7,e,r,t),e.lanes=n,e}function Bi(e,t,n){return e=Pi(6,e,null,t),e.lanes=n,e}function Vi(e){var t=Pi(18,null,null,0);return t.stateNode=e,t}function Hi(e,t,n){return t=Pi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ui=new WeakMap;function Wi(e,t){if(typeof e==`object`&&e){var n=Ui.get(e);return n===void 0?(t={value:e,source:t,stack:He(t)},Ui.set(e,t),t):n}return{value:e,source:t,stack:He(t)}}var Gi=[],Ki=0,qi=null,Ji=0,Yi=[],Xi=0,Zi=null,Qi=1,$i=``;function ea(e,t){Gi[Ki++]=Ji,Gi[Ki++]=qi,qi=e,Ji=t}function ta(e,t,n){Yi[Xi++]=Qi,Yi[Xi++]=$i,Yi[Xi++]=Zi,Zi=e;var r=Qi;e=$i;var i=32-M(r)-1;r&=~(1<<i),n+=1;var a=32-M(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Qi=1<<32-M(t)+i|n<<i|r,$i=a+e}else Qi=1<<a|n<<i|r,$i=e}function na(e){e.return!==null&&(ea(e,1),ta(e,1,0))}function ra(e){for(;e===qi;)qi=Gi[--Ki],Gi[Ki]=null,Ji=Gi[--Ki],Gi[Ki]=null;for(;e===Zi;)Zi=Yi[--Xi],Yi[Xi]=null,$i=Yi[--Xi],Yi[Xi]=null,Qi=Yi[--Xi],Yi[Xi]=null}function ia(e,t){Yi[Xi++]=Qi,Yi[Xi++]=$i,Yi[Xi++]=Zi,Qi=t.id,$i=t.overflow,Zi=e}var aa=null,R=null,z=!1,oa=null,sa=!1,ca=Error(s(519));function la(e){throw ha(Wi(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ca}function ua(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Tt]=e,t[Et]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),sn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),dn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=bn),t=!0):t=!1,t||la(e,!0)}function da(e){for(aa=e.return;aa;)switch(aa.tag){case 5:case 31:case 13:sa=!1;return;case 27:case 3:sa=!0;return;default:aa=aa.return}}function fa(e){if(e!==aa)return!1;if(!z)return da(e),z=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&R&&la(e),da(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));R=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));R=dm(e)}else t===27?(t=R,Sp(e.type)?(e=um,um=null,R=e):R=t):R=aa?lm(e.stateNode.nextSibling):null;return!0}function pa(){R=aa=null,z=!1}function ma(){var e=oa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),oa=null),e}function ha(e){oa===null?oa=[e]:oa.push(e)}var ga=De(null),_a=null,va=null;function ya(e,t,n){k(ga,t._currentValue),t._currentValue=n}function ba(e){e._currentValue=ga.current,Oe(ga)}function xa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Sa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),xa(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),xa(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),xa(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function Ca(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Ur(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===Me.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&Sa(t,e,n,r),t.flags|=262144,e!==null}function wa(e){for(e=e.firstContext;e!==null;){if(!Ur(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ta(e){_a=e,va=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ea(e){return Oa(_a,e)}function Da(e,t){return _a===null&&Ta(e),Oa(e,t)}function Oa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},va===null){if(e===null)throw Error(s(308));va=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else va=va.next=t;return n}var ka=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Aa=t.unstable_scheduleCallback,ja=t.unstable_NormalPriority,Ma={$$typeof:le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Na(){return{controller:new ka,data:new Map,refCount:0}}function Pa(e){e.refCount--,e.refCount===0&&Aa(ja,function(){e.controller.abort()})}function Fa(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ia=null;function La(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ra=null,za=0,Ba=0,Va=null;function Ha(e,t){if(Ra===null){var n=Ra=[];za=0,Ba=Pf(),Va={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return za++,t.then(Ua,Ua),t}function Ua(){if(--za===0&&(Ia=null,Ra!==null)){Va!==null&&(Va.status=`fulfilled`);var e=Ra;Ra=null,Ba=0,Va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Wa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ga=D.S;D.S=function(e,t){if(gd=Je(),typeof t==`object`&&t&&typeof t.then==`function`&&Ha(e,t),Ia!==null)for(var n=bf;n!==null;)Fa(n,Ia),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Fa(r,n),r=r.next;if(Ba!==0){r=Ia,r===null&&(r=Ia=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ga!==null&&Ga(e,t)};var Ka=De(null);function qa(){var e=Ka.current;return e===null?K.pooledCache:e}function Ja(e,t){t===null?k(Ka,Ka.current):k(Ka,t.pool)}function Ya(){var e=qa();return e===null?null:{parent:Ma._currentValue,pool:e}}var Xa=Error(s(460)),Za=Error(s(474)),Qa=Error(s(542)),$a={then:function(){}};function eo(e){return e=e.status,e===`fulfilled`||e===`rejected`}function to(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(bn,bn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(bn,bn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e}throw ro=t,Xa}}function no(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ro=e,Xa):e}}var ro=null;function io(){if(ro===null)throw Error(s(459));var e=ro;return ro=null,e}function ao(e){if(e===Xa||e===Qa)throw Error(s(483))}var oo=null,so=0;function co(e){var t=so;return so+=1,oo===null&&(oo=[]),to(oo,e,t)}function lo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function uo(e,t){throw t.$$typeof===ne?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function fo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Ii(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Bi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===ae?(e=d(e,t,n.props.children,r,n.key),lo(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===me&&no(a)===t.type)?(t=i(t,n.props),lo(t,n),t.return=e,t):(t=Ri(n.type,n.key,n.props,null,e.mode,r),lo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Hi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=zi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Bi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case re:return n=Ri(t.type,t.key,t.props,null,e.mode,n),lo(n,t),n.return=e,n;case ie:return t=Hi(t,e.mode,n),t.return=e,t;case me:return t=no(t),f(e,t,n)}if(E(t)||xe(t))return t=zi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,co(t),n);if(t.$$typeof===le)return f(e,Da(e,t),n);uo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case re:return n.key===i?l(e,t,n,r):null;case ie:return n.key===i?u(e,t,n,r):null;case me:return n=no(n),p(e,t,n,r)}if(E(n)||xe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,co(n),r);if(n.$$typeof===le)return p(e,t,Da(e,n),r);uo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case re:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ie:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case me:return r=no(r),m(e,t,n,r,i)}if(E(r)||xe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,co(r),i);if(r.$$typeof===le)return m(e,t,n,Da(t,r),i);uo(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),z&&ea(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return z&&ea(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),z&&ea(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),z&&ea(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return z&&ea(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),z&&ea(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===ae&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case re:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===ae){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),lo(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===me&&no(l)===r.type){n(e,r.sibling),c=i(r,a.props),lo(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===ae?(c=zi(a.props.children,e.mode,c,a.key),lo(c,a),c.return=e,e=c):(c=Ri(a.type,a.key,a.props,null,e.mode,c),lo(c,a),c.return=e,e=c)}return o(e);case ie:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Hi(a,e.mode,c),c.return=e,e=c}return o(e);case me:return a=no(a),_(e,r,a,c)}if(E(a))return h(e,r,a,c);if(xe(a)){if(l=xe(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,co(a),c);if(a.$$typeof===le)return _(e,r,Da(e,a),c);uo(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Bi(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{so=0;var i=_(e,t,n,r);return oo=null,i}catch(t){if(t===Xa||t===Qa)throw t;var a=Pi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var po=fo(!0),mo=fo(!1),ho=!1;function go(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _o(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function vo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function yo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ji(e),Ai(e,null,n),t}return Di(e,r,t,n),ji(e)}function bo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yt(e,n)}}function xo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var So=!1;function Co(){if(So){var e=Va;if(e!==null)throw e}}function wo(e,t,n,r){So=!1;var i=e.updateQueue;ho=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===Ba&&(So=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=T({},d,f);break e;case 2:ho=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function To(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function Eo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)To(n[e],t)}var Do=De(null),Oo=De(0);function ko(e,t){e=ad,k(Oo,e),k(Do,t),ad=e|t.baseLanes}function Ao(){k(Oo,ad),k(Do,Do.current)}function jo(){ad=Oo.current,Oe(Do),Oe(Oo)}var Mo=De(null),No=null;function Po(e){var t=e.alternate;k(zo,zo.current&1),k(Mo,e),No===null&&(t===null||Do.current!==null||t.memoizedState!==null)&&(No=e)}function Fo(e){k(zo,zo.current),k(Mo,e),No===null&&(No=e)}function Io(e){e.tag===22?(k(zo,zo.current),k(Mo,e),No===null&&(No=e)):Lo()}function Lo(){k(zo,zo.current),k(Mo,Mo.current)}function Ro(e){Oe(Mo),No===e&&(No=null),Oe(zo)}var zo=De(0);function Bo(e,t){k(Mo,Mo.current),k(zo,t)}function Vo(e){Oe(zo),Oe(Mo),No===e&&(No=null)}function Ho(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Uo=0,B=null,V=null,Wo=null,Go=!1,Ko=!1,qo=!1,Jo=0,Yo=0,Xo=null,Zo=0;function Qo(){throw Error(s(321))}function $o(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ur(e[n],t[n]))return!1;return!0}function es(e,t,n,r,i,a){return Uo=a,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?_c:vc,qo=!1,a=n(r,i),qo=!1,Ko&&(a=ns(t,n,r,i)),ts(e),a}function ts(e){D.H=gc;var t=V!==null&&V.next!==null;if(Uo=0,Wo=V=B=null,Go=!1,Yo=0,Xo=null,t)throw Error(s(300));e===null||Fc||(e=e.dependencies,e!==null&&wa(e)&&(Fc=!0))}function ns(e,t,n,r){B=e;var i=0;do{if(Ko&&(Xo=null),Yo=0,Ko=!1,25<=i)throw Error(s(301));if(i+=1,Wo=V=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}D.H=yc,a=t(n,r)}while(Ko);return a}function rs(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?us(t):t,e=e.useState()[0],(V===null?null:V.memoizedState)!==e&&(B.flags|=1024),t}function is(){var e=Jo!==0;return Jo=0,e}function as(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function os(e){if(Go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Go=!1}Uo=0,Wo=V=B=null,Ko=!1,Yo=Jo=0,Xo=null}function ss(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e,Wo}function cs(){if(V===null){var e=B.alternate;e=e===null?null:e.memoizedState}else e=V.next;var t=Wo===null?B.memoizedState:Wo.next;if(t!==null)Wo=t,V=e;else{if(e===null)throw B.alternate===null?Error(s(467)):Error(s(310));V=e,e={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e}return Wo}function ls(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function us(e){var t=Yo;return Yo+=1,Xo===null&&(Xo=[]),e=to(Xo,e,t),t=B,(Wo===null?t.memoizedState:Wo.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?_c:vc),e}function ds(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return us(e);if(e.$$typeof===ye)return;if(e.$$typeof===le)return Ea(e)}throw Error(s(438,String(e)))}function fs(e){var t=null,n=B.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=B.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ls(),B.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=_e;return t.index++,n}function ps(e,t){return typeof t==`function`?t(e):t}function ms(e){return hs(cs(),V,e)}function hs(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Uo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ba&&(d=!0);else if((Uo&p)===p){u=u.next,p===Ba&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,B.lanes|=p,sd|=p;f=u.action,qo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,B.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Ur(a,e.memoizedState)&&(Fc=!0,d&&(n=Va,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function gs(e){var t=cs(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Ur(a,t.memoizedState)||(Fc=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function _s(e,t,n){var r=B,i=cs(),a=z;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Ur((V||i).memoizedState,n);if(o&&(i.memoizedState=n,Fc=!0),i=i.queue,Hs(bs.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||Wo!==null&&!!(Wo.memoizedState.tag&1),Ls(e?9:8,{destroy:void 0},ys.bind(null,r,i,n,t),null),e){if(r.flags|=2048,K===null)throw Error(s(349));a||Uo&127||vs(r,t,n)}return n}function vs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=B.updateQueue,t===null?(t=ls(),B.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ys(e,t,n,r){t.value=n,t.getSnapshot=r,xs(t)&&Ss(e)}function bs(e,t,n){return n(function(){xs(t)&&Ss(e)})}function xs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ur(e,n)}catch{return!0}}function Ss(e){var t=ki(e,2);t!==null&&Pd(t,e,2)}function Cs(e){var t=ss();if(typeof e==`function`){var n=e;if(e=n(),qo){it(!0);try{n()}finally{it(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:e},t}function ws(e,t,n,r){return e.baseState=n,hs(e,V,typeof r==`function`?r:ps)}function Ts(e,t,n,r,i){if(pc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};D.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,Es(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Es(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};o.types=a===null?null:a.types,D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),Ds(e,t,s)}catch(n){ks(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),Ds(e,t,a)}catch(n){ks(e,t,n)}}function Ds(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Os(e,t,n)},function(n){return ks(e,t,n)}):Os(e,t,n)}function Os(e,t,n){t.status=`fulfilled`,t.value=n,As(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Es(e,n)))}function ks(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,As(t),t=t.next;while(t!==r)}e.action=null}function As(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function js(e,t){return t}function Ms(e,t){if(z){var n=K.formState;if(n!==null){e:{var r=B;if(z){if(R){t:{for(var i=R,a=sa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){R=lm(i.nextSibling),r=i.data===`F!`;break e}}la(r)}r=!1}r&&(t=n[0])}}return n=ss(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:js,lastRenderedState:t},n.queue=r,n=uc.bind(null,B,r),r.dispatch=n,r=Cs(!1),a=fc.bind(null,B,!1,r.queue),r=ss(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ts.bind(null,B,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ns(e){return Ps(cs(),V,e)}function Ps(e,t,n){if(t=hs(e,t,js)[0],e=ms(ps)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=us(t)}catch(e){throw e===Xa?Qa:e}else r=t;t=cs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(B.flags|=2048,Ls(9,{destroy:void 0},Fs.bind(null,i,n),null)),[r,a,e]}function Fs(e,t){e.action=t}function Is(e){var t=cs(),n=V;if(n!==null)return Ps(t,n,e);cs(),t=t.memoizedState,n=cs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ls(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=B.updateQueue,t===null&&(t=ls(),B.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Rs(){return cs().memoizedState}function zs(e,t,n,r){var i=ss();B.flags|=e,i.memoizedState=Ls(1|t,{destroy:void 0},n,r===void 0?null:r)}function Bs(e,t,n,r){var i=cs();r=r===void 0?null:r;var a=i.memoizedState.inst;V!==null&&r!==null&&$o(r,V.memoizedState.deps)?i.memoizedState=Ls(t,a,n,r):(B.flags|=e,i.memoizedState=Ls(1|t,a,n,r))}function Vs(e,t){zs(8390656,8,e,t)}function Hs(e,t){Bs(2048,8,e,t)}function Us(e){B.flags|=4;var t=B.updateQueue;if(t===null)t=ls(),B.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ws(e){var t=cs().memoizedState;return Us({ref:t,nextImpl:e}),function(){if(G&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Gs(e,t){return Bs(4,2,e,t)}function Ks(e,t){return Bs(4,4,e,t)}function qs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Js(e,t,n){n=n==null?null:n.concat([e]),Bs(4,4,qs.bind(null,t,e),n)}function Ys(){}function Xs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&$o(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Zs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&$o(t,r[1]))return r[0];if(r=e(),qo){it(!0);try{e()}finally{it(!1)}}return n.memoizedState=[r,t],r}function Qs(e,t,n){return n===void 0||Uo&0x40000000&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),B.lanes|=e,sd|=e,n)}function $s(e,t,n,r){return Ur(n,t)?n:Do.current===null?!(Uo&106)||Uo&0x40000000&&!(J&261930)?(Fc=!0,e.memoizedState=n):(e=Md(),B.lanes|=e,sd|=e,t):(e=Qs(e,n,r),Ur(e,t)||(Fc=!0),e)}function ec(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};s.types=o===null?null:o.types,D.T=s,fc(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?dc(e,t,Wa(c,r),jd(e)):dc(e,t,r,jd(e))}catch(n){dc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function tc(){}function nc(e,t,n,r){if(e.tag!==5)throw Error(s(476));ec(e,rc(e).queue,t,we,n===null?tc:function(){return ic(e),n(r)})}function rc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:we,baseState:we,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:we},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ic(e){var t=rc(e);t.next===null&&(t=e.alternate.memoizedState),dc(e,t.next.queue,{},jd())}function ac(){return Ea(sh)}function oc(){return cs().memoizedState}function sc(){return cs().memoizedState}function cc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=vo(n);var r=yo(t,e,n);r!==null&&(Pd(r,t,n),bo(r,t,n)),t={cache:Na()},e.payload=t;return}t=t.return}}function lc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pc(e)?mc(t,n):(n=Oi(e,t,n,r),n!==null&&(Pd(n,e,r),hc(n,t,r)))}function uc(e,t,n){dc(e,t,n,jd())}function dc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pc(e))mc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Ur(s,o))return Di(e,t,i,0),K===null&&Ei(),!1}catch{}if(n=Oi(e,t,i,r),n!==null)return Pd(n,e,r),hc(n,t,r),!0}return!1}function fc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pc(e)){if(t)throw Error(s(479))}else t=Oi(e,n,r,2),t!==null&&Pd(t,e,2)}function pc(e){var t=e.alternate;return e===B||t!==null&&t===B}function mc(e,t){Ko=Go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yt(e,n)}}var gc={readContext:Ea,use:ds,useCallback:Qo,useContext:Qo,useEffect:Qo,useImperativeHandle:Qo,useLayoutEffect:Qo,useInsertionEffect:Qo,useMemo:Qo,useReducer:Qo,useRef:Qo,useState:Qo,useDebugValue:Qo,useDeferredValue:Qo,useTransition:Qo,useSyncExternalStore:Qo,useId:Qo,useHostTransitionStatus:Qo,useFormState:Qo,useActionState:Qo,useOptimistic:Qo,useMemoCache:Qo,useCacheRefresh:Qo,useEffectEvent:Qo},_c={readContext:Ea,use:ds,useCallback:function(e,t){return ss().memoizedState=[e,t===void 0?null:t],e},useContext:Ea,useEffect:Vs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),zs(4194308,4,qs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zs(4194308,4,e,t)},useInsertionEffect:function(e,t){zs(4,2,e,t)},useMemo:function(e,t){var n=ss();t=t===void 0?null:t;var r=e();if(qo){it(!0);try{e()}finally{it(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ss();if(n!==void 0){var i=n(t);if(qo){it(!0);try{n(t)}finally{it(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=lc.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=ss();return e={current:e},t.memoizedState=e},useState:function(e){e=Cs(e);var t=e.queue,n=uc.bind(null,B,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ys,useDeferredValue:function(e,t){return Qs(ss(),e,t)},useTransition:function(){var e=Cs(!1);return e=ec.bind(null,B,e.queue,!0,!1),ss().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=B,i=ss();if(z){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),K===null)throw Error(s(349));J&127||vs(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Vs(bs.bind(null,r,a,e),[e]),r.flags|=2048,Ls(9,{destroy:void 0},ys.bind(null,r,a,n,t),null),n},useId:function(){var e=ss(),t=K.identifierPrefix;if(z){var n=$i,r=Qi;n=(r&~(1<<32-M(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Jo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Zo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ac,useFormState:Ms,useActionState:Ms,useOptimistic:function(e){var t=ss();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=fc.bind(null,B,!0,n),n.dispatch=t,[e,t]},useMemoCache:fs,useCacheRefresh:function(){return ss().memoizedState=cc.bind(null,B)},useEffectEvent:function(e){var t=ss(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},vc={readContext:Ea,use:ds,useCallback:Xs,useContext:Ea,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:ms,useRef:Rs,useState:function(){return ms(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){return $s(cs(),V.memoizedState,e,t)},useTransition:function(){var e=ms(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){return ws(cs(),V,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws},yc={readContext:Ea,use:ds,useCallback:Xs,useContext:Ea,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:gs,useRef:Rs,useState:function(){return gs(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){var n=cs();return V===null?Qs(n,e,t):$s(n,V.memoizedState,e,t)},useTransition:function(){var e=gs(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Is,useActionState:Is,useOptimistic:function(e,t){var n=cs();return V===null?(n.baseState=e,[e,n.queue.dispatch]):ws(n,V,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws};function bc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=vo(r);i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Pd(t,e,r),bo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=vo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Pd(t,e,r),bo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=vo(n);r.tag=2,t!=null&&(r.callback=t),t=yo(e,r,n),t!==null&&(Pd(t,e,n),bo(t,e,n))}};function Sc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Wr(n,r)||!Wr(i,a):!0}function Cc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function wc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Tc(e){Si(e)}function Ec(e){console.error(e)}function Dc(e){Si(e)}function Oc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){return n=vo(n),n.tag=3,n.payload={element:null},n.callback=function(){Oc(e,t)},n}function jc(e){return e=vo(e),e.tag=3,e}function Mc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){kc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){kc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Nc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ca(t,n,i,!0),n=Mo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return No===null?Kd():n.alternate===null&&od===0&&(od=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(z)return t=Mo.current,t===null?(r!==ca&&(t=Error(s(423),{cause:r}),ha(Wi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Wi(r,n),i=Ac(e.stateNode,r,i),xo(e,i),od!==4&&(od=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==ca&&(e=Error(s(422),{cause:r}),ha(Wi(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Wi(a,n),fd===null?fd=[a]:fd.push(a),od!==4&&(od=2),t===null)return!0;r=Wi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Ac(n.stateNode,r,e),xo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(yd===null||!yd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=jc(i),Mc(i,e,n,r),xo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Pc=Error(s(461)),Fc=!1;function Ic(e,t,n,r){t.child=e===null?mo(t,null,n,r):po(t,e.child,n,r)}function Lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ta(t),r=es(e,t,n,o,a,i),s=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(z&&s&&na(t),t.flags|=1,Ic(e,t,r,i),t.child)}function Rc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Fi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,zc(e,t,a,r,i)):(e=Ri(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!fl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Wr:n,n(o,r)&&e.ref===t.ref)return dl(e,t,i)}return t.flags|=1,e=Ii(a,r),e.ref=t.ref,e.return=t,t.child=e}function zc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Wr(a,r)&&e.ref===t.ref){if(Fc=!1,t.pendingProps=r=a,fl(e,i))e.flags&131072&&(Fc=!0);else return t.lanes=e.lanes,dl(e,t,i)}}return qc(e,t,n,r,i)}function Bc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Hc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ja(t,a===null?null:a.cachePool),a===null?Ao():ko(t,a),Io(t);else return r=t.lanes=536870912,Hc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ja(t,null),Ao(),Lo()):(Ja(t,a.cachePool),ko(t,a),Lo(),t.memoizedState=null);return Ic(e,t,i,n),t.child}function Vc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hc(e,t,n,r,i){var a=qa();return a=a===null?null:{parent:Ma._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ja(t,null),Ao(),Io(t),e!==null&&Ca(e,t,r,!0),t.childLanes=i,null}function Uc(e,t){return t=nl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wc(e,t,n){return po(t,e.child,null,n),e=Uc(t,t.pendingProps),e.flags|=2,Ro(t),t.memoizedState=null,e}function Gc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(z){if(r.mode===`hidden`)return e=Uc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vc(null,e);if(Fo(t),(e=R)?(e=am(e,sa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Zi===null?null:{id:Qi,overflow:$i},retryLane:536870912,hydrationErrors:null},n=Vi(e),n.return=t,t.child=n,aa=t,R=null)):e=null,e===null)throw la(t);return t.lanes=536870912,null}return Uc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Fo(t),i){if(t.flags&256)t.flags&=-257,t=Wc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(Fc||Ca(e,t,n,!1),i=(n&e.childLanes)!==0,Fc||i){if(Do.current===null){if(r=K,r!==null&&(o=bt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,ki(e,o),Pd(r,e,o),Pc;Kd()}t=Wc(e,t,n)}else e=a.treeContext,R=lm(o.nextSibling),aa=t,z=!0,oa=null,sa=!1,e!==null&&ia(t,e),t=Uc(t,r),t.flags|=0x8001000;return t}return e=Ii(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qc(e,t,n,r,i){return Ta(t),n=es(e,t,n,r,void 0,i),r=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(z&&r&&na(t),t.flags|=1,Ic(e,t,n,i),t.child)}function Jc(e,t,n,r,i,a){return Ta(t),t.updateQueue=null,n=ns(t,r,n,i),ts(e),r=is(),e!==null&&!Fc?(as(e,t,a),dl(e,t,a)):(z&&r&&na(t),t.flags|=1,Ic(e,t,n,a),t.child)}function Yc(e,t,n,r,i){if(Ta(t),t.stateNode===null){var a=Mi,o=n.contextType;typeof o==`object`&&o&&(a=Ea(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=xc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},go(t),o=n.contextType,a.context=typeof o==`object`&&o?Ea(o):Mi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(bc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&xc.enqueueReplaceState(a,a.state,null),wo(t,r,a,i),Co(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=wc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Mi,typeof u==`object`&&u&&(o=Ea(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Cc(t,a,r,o),ho=!1;var f=t.memoizedState;a.state=f,wo(t,r,a,i),Co(),l=t.memoizedState,s||f!==l||ho?(typeof d==`function`&&(bc(t,n,d,r),l=t.memoizedState),(c=ho||Sc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,_o(e,t),o=t.memoizedProps,u=wc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Mi,typeof l==`object`&&l&&(c=Ea(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Cc(t,a,r,c),ho=!1,f=t.memoizedState,a.state=f,wo(t,r,a,i),Co();var p=t.memoizedState;o!==d||f!==p||ho||e!==null&&e.dependencies!==null&&wa(e.dependencies)?(typeof s==`function`&&(bc(t,n,s,r),p=t.memoizedState),(u=ho||Sc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&wa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Kc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=po(t,e.child,null,i),t.child=po(t,null,n,i)):Ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=dl(e,t,i),e}function Xc(e,t,n,r){return pa(),t.flags|=256,Ic(e,t,n,r),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:Ya()}}function $c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function el(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(zo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(z){if(i?Po(t):Lo(),(e=R)?(e=am(e,sa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Zi===null?null:{id:Qi,overflow:$i},retryLane:536870912,hydrationErrors:null},n=Vi(e),n.return=t,t.child=n,aa=t,R=null)):e=null,e===null)throw la(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Lo(),i=t.mode,a=nl({mode:`hidden`,children:a},i),r=zi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Qc(n),r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(null,r)):(Po(t),tl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return il(e,t,a,o,r,c,s,n)}return i?(Lo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ii(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=zi(i,a,n,null),i.flags|=2):i=Ii(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Vc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Qc(n):(a=i.cachePool,a===null?a=Ya():(s=Ma._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(e.child,r)):(Po(t),n=e.child,e=n.sibling,n=Ii(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function tl(e,t){return t=nl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function nl(e,t){return e=Pi(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return po(t,e.child,null,n),e=tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function il(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(Po(t),t.flags&=-257,rl(e,t,c)):t.memoizedState===null?(Lo(),a=i.fallback,o=t.mode,i=nl({mode:`visible`,children:i.children},o),a=zi(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,po(t,e.child,null,c),i=t.child,i.memoizedState=Qc(c),i.childLanes=$c(e,r,c),t.memoizedState=Zc,Vc(null,i)):(Lo(),t.child=e.child,t.flags|=128,null);if(Po(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,ha({value:i,source:null,stack:null})),rl(e,t,c)}if(Fc||Ca(e,t,c,!1),r=(c&e.childLanes)!==0,Fc||r){if(Do.current!==null)return rl(e,t,c);if(r=K,r!==null&&(i=bt(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,ki(e,i),Pd(r,e,i),Pc;return om(a)||Kd(),rl(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,R=lm(a.nextSibling),aa=t,z=!0,oa=null,sa=!1,e!==null&&ia(t,e),t=tl(t,i.children),t.flags|=0x8001000,t)}function al(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),xa(e.return,t,n)}function ol(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ho(n)===null&&(t=e),e=e.sibling}return t}function sl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function cl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ll(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=zo.current;if(t.flags&128)return Bo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Bo(t,o),i===`backwards`&&e!==null?(cl(e),Ic(e,t,r,n),cl(e)):Ic(e,t,r,n),r=z?Ji:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&al(e,n,t);else if(e.tag===19)al(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,cl(t)),sl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ho(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}sl(t,!0,n,null,a,r);break;case`together`:sl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),sl(t,!1,i,n,a,r)}return t.child}function ul(e,t,n){var r=t.pendingProps;return ya(t,t.type,r.value),Ic(e,t,r.children,n),t.child}function dl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ca(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Ii(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ii(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function fl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&wa(e)))}function pl(e,t,n){switch(t.tag){case 3:A(t,t.stateNode.containerInfo),ya(t,Ma,e.memoizedState.cache),pa();break;case 27:case 5:Pe(t);break;case 4:A(t,t.stateNode.containerInfo);break;case 10:ya(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Fo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Po(t),t.flags|=128,null;r=Ca(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?el(e,t,n):(Po(t),e=dl(e,t,n),e===null?null:e.sibling)}Po(t);break;case 19:if(t.flags&128)return ll(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ca(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ll(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Bo(t,zo.current),r)break;return null;case 22:return t.lanes=0,Bc(e,t,n,t.pendingProps);case 24:ya(t,Ma,e.memoizedState.cache)}return dl(e,t,n)}function ml(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Fc=!0;else{if(!fl(e,n)&&!(t.flags&128))return Fc=!1,pl(e,t,n);Fc=!!(e.flags&131072)}}else Fc=!1,z&&t.flags&1048576&&ta(t,Ji,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=no(t.elementType),t.type=e,typeof e==`function`)Fi(e)?(r=wc(e,r),t.tag=1,t=Yc(null,t,e,r,n)):(t.tag=0,t=qc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===ue){t.tag=11,t=Lc(null,t,e,r,n);break e}if(i===pe){t.tag=14,t=Rc(null,t,e,r,n);break e}if(i===le){t.tag=10,t.type=e,t=ul(null,t,n);break e}}throw t=Ce(e)||e,Error(s(306,t,``))}}return t;case 0:return qc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=wc(r,t.pendingProps),Yc(e,t,r,i,n);case 3:e:{if(A(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,_o(e,t),wo(t,r,null,n);var o=t.memoizedState;if(r=o.cache,ya(t,Ma,r),r!==a.cache&&Sa(t,[Ma],n,!0),Co(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Xc(e,t,r,n);break e}if(r!==i){i=Wi(Error(s(424)),t),ha(i),t=Xc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,R=lm(e.firstChild),aa=t,z=!0,oa=null,sa=!0,n=mo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(pa(),r===i){t=dl(e,t,n);break e}Ic(e,t,r,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:z||(t.stateNode=fp(t.type,t.pendingProps,je.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Pe(t),e===null&&z&&(r=t.stateNode=hm(t.type,t.pendingProps,je.current),aa=t,sa=!0,i=R,Sp(t.type)?(um=i,R=lm(r.firstChild)):R=i),Ic(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&z&&((i=r=R)&&(r=rm(r,t.type,t.pendingProps,sa),r===null?i=!1:(t.stateNode=r,aa=t,R=lm(r.firstChild),sa=!1,i=!0)),i||la(t)),Pe(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=es(e,t,rs,null,null,n),sh._currentValue=i),Kc(e,t),Ic(e,t,r,n),t.child;case 6:return e===null&&z&&((e=n=R)&&(n=im(n,t.pendingProps,sa),n===null?e=!1:(t.stateNode=n,aa=t,R=null,e=!0)),e||la(t)),null;case 13:return el(e,t,n);case 4:return A(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=po(t,null,r,n):Ic(e,t,r,n),t.child;case 11:return Lc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Kc(e,t),Ic(e,t,r,n),t.child;case 8:case 12:return Ic(e,t,t.pendingProps.children,n),t.child;case 10:return ul(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Ta(t),i=Ea(i),r=r(i),t.flags|=1,Ic(e,t,r,n),t.child;case 14:return Rc(e,t,t.type,t.pendingProps,n);case 15:return zc(e,t,t.type,t.pendingProps,n);case 19:return ll(e,t,n);case 31:return Gc(e,t,n);case 22:return Bc(e,t,n,t.pendingProps);case 24:return Ta(t),r=Ea(Ma),e===null?(i=qa(),i===null&&(i=K,a=Na(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},go(t),ya(t,Ma,i)):((e.lanes&n)!==0&&(_o(e,t),wo(t,null,null,n),Co()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,ya(t,Ma,r),r!==i.cache&&Sa(t,[Ma],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ya(t,Ma,r))),Ic(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:z&&na(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Kc(e,t),Ic(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function hl(e){e.flags|=4}function gl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw ro=$a,Za}}else e.flags&=-16777217}function _l(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw ro=$a,Za}}function vl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:mt(),e.lanes|=t,dd|=t)}function yl(e,t){if(!z)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bl(e,t,n){var r=t.pendingProps;switch(ra(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ba(Ma),Ne(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fa(t)?hl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ma())),H(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(hl(t),a===null?(H(t),gl(t,i,null,r,n)):(H(t),_l(t,a))):a?a===e.memoizedState?(H(t),t.flags&=-16777217):(hl(t),H(t),_l(t,a)):(e=e.memoizedProps,e!==r&&hl(t),H(t),gl(t,i,e,r,n)),null;case 27:if(Fe(t),n=je.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return H(t),t.subtreeFlags&=-33554433,null}e=ke.current,fa(t)?ua(t,e):(e=hm(i,r,n),t.stateNode=e,hl(t))}return H(t),t.subtreeFlags&=-33554433,null;case 5:if(Fe(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return H(t),t.subtreeFlags&=-33554433,null}if(a=ke.current,fa(t))ua(t,a);else{var o=lp(je.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[Tt]=t,a[Et]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&hl(t)}}return H(t),t.subtreeFlags&=-33554433,gl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=je.current,fa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=aa,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[Tt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||la(t,!0)}else e=lp(e).createTextNode(r),e[Tt]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=fa(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[Tt]=t}else pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=ma(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ro(t),t):(Ro(t),null);if(t.flags&128)throw Error(s(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=fa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[Tt]=t}else pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),i=!1}else i=ma(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Ro(t),t):(Ro(t),null)}return Ro(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),vl(t,t.updateQueue),H(t),null);case 4:return Ne(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,H(t),null;case 10:return ba(t.type),H(t),null;case 19:if(Vo(t),r=t.memoizedState,r===null)return H(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)yl(r,!1);else{if(od!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Ho(e),a!==null){for(t.flags|=128,yl(r,!1),e=a.updateQueue,t.updateQueue=e,vl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Li(n,e),n=n.sibling;return Bo(t,zo.current&1|2),z&&ea(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Je()>_d&&(t.flags|=128,i=!0,yl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Ho(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,vl(t,e),yl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!z)return H(t),null}else 2*Je()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,yl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Je(),e.sibling=null,a=zo.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||z?Bo(t,a):(n=a,k(Mo,t),k(zo,n),No===null&&(No=t)),z&&ea(t,r.treeForkCount),e}return H(t),null;case 22:case 23:return Ro(t),jo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&vl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Oe(Ka),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ba(Ma),H(t),null;case 25:return null;case 30:return t.flags|=33554432,H(t),null}throw Error(s(156,t.tag))}function xl(e,t){switch(ra(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ba(Ma),Ne(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Fe(t),null;case 31:if(t.memoizedState!==null){if(Ro(t),t.alternate===null)throw Error(s(340));pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ro(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Vo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ne(),null;case 10:return ba(t.type),null;case 22:case 23:return Ro(t),jo(),e!==null&&Oe(Ka),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ba(Ma),null;default:return null}}function Sl(e,t){switch(ra(t),t.tag){case 3:ba(Ma),Ne();break;case 26:case 27:case 5:Fe(t);break;case 4:Ne();break;case 31:t.memoizedState!==null&&Ro(t);break;case 13:Ro(t);break;case 19:Vo(t);break;case 10:ba(t.type);break;case 22:case 23:Ro(t),jo(),e!==null&&Oe(Ka);break;case 24:ba(Ma)}}function Cl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function wl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Tl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Eo(t,n)}catch(t){Z(e,e.return,t)}}}function El(e,t,n){n.props=wc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=yi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Ol(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Al(e){for(var t=e.return;t!==null&&(Nl(t)&&em(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function jl(e){for(var t=e.return;t!==null&&(Nl(t)&&tm(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function Ml(e){return e.tag===5||e.tag===3||e.tag===27}function Nl(e){return e&&e.tag===7&&e.stateNode!==null}function Pl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Fl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Et]=t}catch(t){Z(e,e.return,t)}}function Il(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Ll(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Il(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=bn)),kl(e,r),L=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),kl(e,r),L=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Tt]=e,t[Et]=n}catch(t){Z(e,e.return,t)}}var Vl=!1,Hl=null;function Ul(e){(e.tag===30||e.subtreeFlags&33554432)&&(Vl=!0)}var Wl=null;function Gl(){var e=Wl;return Wl=null,e}var Kl=0;function ql(e,t,n,r,i){return Kl=0,Jl(e.child,t,n,r,i)}function Jl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Vl=!0,Tp(o,Kl===0?t:t+`_`+Kl,n),Kl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Jl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Yl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Yl(e.child,t),e=e.sibling}function Xl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=xi(t.default,t.share),t!==`none`&&(ql(e,n,t,null,!1)||Yl(e.child,!1))}e=e.sibling}}function Zl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=yi(r,n),a=xi(r.default,n.paired?r.share:r.enter);a===`none`?Xl(e):ql(e,i,a,null,!1)?(Xl(e),n.paired||t||Nd(e,r.onEnter)):Yl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e,t),e=e.sibling;else Xl(e)}function Ql(e){if(Hl!==null&&Hl.size!==0){var t=Hl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=xi(n.default,n.share);if(a!==`none`&&(ql(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Yl(e.child,!1)),t.delete(r),t.size===0)break}}}Ql(e)}e=e.sibling}}}function $l(e){if(e.tag===30){var t=e.memoizedProps,n=yi(t,e.stateNode),r=Hl===null?void 0:Hl.get(n),i=xi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(ql(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Hl.delete(n),Nd(e,t.onShare)):Yl(e.child,!1)),Hl!==null&&Ql(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Hl!==null&&Ql(e)}function eu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=yi(t,e.stateNode);t=xi(t.default,t.update),e.flags&=-5,t!==`none`&&ql(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&eu(e);e=e.sibling}}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Yl(e.child,!1))}tu(e)}e=e.sibling}}function nu(e){if(e.tag===30)e.stateNode.paired=null,Yl(e.child,!1),tu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e),e=e.sibling;else tu(e)}function ru(e){for(e=e.child;e!==null;)e.tag===30?Yl(e.child,!1):e.subtreeFlags&33554432&&ru(e),e=e.sibling}function iu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Kl<a.length){var l=a[Kl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Kl===0?n:n+`_`+Kl,i),s&&e.flags&4||(Wl===null&&(Wl=[]),Wl.push(c,Kl===0?r:r+`_`+Kl,t.memoizedProps)),Kl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:iu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function au(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=yi(n,r),a=xi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Kl=0,i=iu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&au(e,t);e=e.sibling}}var ou=!1,U=!1,su=!1,cu=!1,lu=typeof WeakSet==`function`?WeakSet:Set,uu=null,du=!1,fu=!1,pu=!1,mu=!1;function hu(e,t,n){if(e=e.containerInfo,sp=gh,e=Yr(e),Xr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,uu=t,t=n?9270:1024;uu!==null;){if(e=uu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&$l(r[a]);if(e.alternate===null&&e.flags&2)n&&Ul(e),gu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&$l(r),gu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Ul(e),gu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,uu=r):(n&&eu(e),gu(n))}}Hl=null}function gu(e){for(;uu!==null;){var t=uu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=wc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=yi(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=xi(i.default,i.update),i!==`none`&&ql(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,uu=r;break}uu=t.return}}function _u(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Iu(e,n),r&4&&Cl(5,n);break;case 1:if(Iu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=wc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Tl(n),r&512&&Dl(n,n.return);break;case 3:if(Iu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Eo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Bl(n);case 26:case 5:Iu(e,n),t===null&&r&4&&Pl(n),r&512&&Dl(n,n.return);break;case 12:Iu(e,n);break;case 31:Iu(e,n),r&4&&Tu(e,n);break;case 13:Iu(e,n),r&4&&Eu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ou,!r){var a=t!==null&&t.memoizedState!==null||U;t=ou,i=U,ou=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Ru(e,n,r)):Iu(e,n),ou=t,U=i}break;case 30:Iu(e,n),r&512&&Dl(n,n.return);break;case 7:r&512&&Dl(n,n.return);default:Iu(e,n)}}function vu(e,t){for(e=e.child;e!==null;)yu(e,t),e=e.sibling}function yu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}bu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,L=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&vu(e,t);break;default:vu(e,t)}}function bu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:yu(n,r);break e;case 22:n.memoizedState===null&&bu(n,r);break e;default:bu(n,r)}}e=e.sibling}}function xu(e){var t=e.alternate;t!==null&&(e.alternate=null,xu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Pt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,Su=!1;function Cu(e,t,n){for(n=n.child;n!==null;)wu(e,t,n),n=n.sibling}function wu(e,t,n){if(rt&&typeof rt.onCommitFiberUnmount==`function`)try{rt.onCommitFiberUnmount(nt,n)}catch{}switch(n.tag){case 26:U||Ol(n,t),Cu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Ol(n,t),jl(n);var r=W,i=Su;Sp(n.type)&&(W=n.stateNode,Su=!1),Cu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),W=r,Su=i;break;case 5:U||Ol(n,t),jl(n);case 6:if(n.tag===6&&jl(n),r=W,i=Su,W=null,Cu(e,t,n),W=r,Su=i,W!==null){if(Su)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode),L=!0}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode),L=!0}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(Su?(e=W,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(W,n.stateNode));break;case 4:r=W,i=Su,W=n.stateNode.containerInfo,Su=!0,Cu(e,t,n),W=r,Su=i;break;case 0:case 11:case 14:case 15:wl(2,n,t),U||wl(4,n,t),Cu(e,t,n);break;case 1:U||(Ol(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&El(n,t,r)),Cu(e,t,n);break;case 21:Cu(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,Cu(e,t,n),U=r;break;case 30:Ol(n,t),Cu(e,t,n);break;case 7:U||Ol(n,t),Cu(e,t,n);break;default:Cu(e,t,n)}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Du(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new lu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new lu),t;default:throw Error(s(435,e.tag))}}function Ou(e,t){var n=Du(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function ku(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){W=l.stateNode,Su=!1;break e}break;case 5:W=l.stateNode,Su=!1;break e;case 3:case 4:W=l.stateNode.containerInfo,Su=!0;break e}l=l.return}if(W===null)throw Error(s(160));wu(o,c,a),W=null,Su=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ju(t,e,n),t=t.sibling}var Au=null;function ju(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}ku(t,e,n),Mu(e),i&4&&(wl(3,e,e.return),Cl(3,e),wl(5,e,e.return));break;case 1:ku(t,e,n),Mu(e),i&512&&(U||r===null||Ol(r,r.return)),i&64&&ou&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Au,ku(t,e,n),Mu(e),i&512&&(U||r===null||Ol(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ou)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Mt]||r[Tt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[Tt]=e,I(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[Tt]=e,I(r),t=r}e.stateNode=t}}else ou||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Fl(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||U||t.parentNode.removeChild(t)):i.count--,n===null?ou||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:ku(t,e,n),Mu(e),i&512&&(U||r===null||Ol(r,r.return)),r!==null&&i&4&&Fl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=su,su=!1,ku(t,e,n),su=a,Mu(e),i&512&&(U||r===null||Ol(r,r.return)),e.flags&32){t=e.stateNode;try{fn(t,``),L=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Fl(e,t,r===null?t:r.memoizedProps)),i&1024&&(cu=!0);break;case 6:if(ku(t,e,n),Mu(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,L=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(L=!1,Wm=null,a=Au,Au=bm(t.containerInfo),ku(t,e,n),Au=a,Mu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}cu&&(cu=!1,Nu(e)),L=!1;break;case 4:i=su,su=ou,r=Jt(),a=Au,Au=bm(e.stateNode.containerInfo),ku(t,e,n),Mu(e),Au=a,L&&fu&&(pu=!0),L=r,su=i;break;case 12:ku(t,e,n),Mu(e);break;case 31:ku(t,e,n),Mu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 13:ku(t,e,n),Mu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Je()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=ou,l=U,u=su;ou=c||a,su=u||a,U=l||o,ku(t,e,n),U=l,su=u,ou=c,Mu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||ou||U||(t=o||U,n=ou,r=U,ou=a||ou,U=t,Lu(e,2),ou=n,U=r),!a&&su||vu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ou(e,n))));break;case 19:ku(t,e,n),Mu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 30:i&512&&(U||r===null||Ol(r,r.return)),i=Jt(),a=fu,o=(n&335544064)===n,c=e.memoizedProps,fu=o&&xi(c.default,c.update)!==`none`,ku(t,e,n),Mu(e),o&&r!==null&&L&&(e.flags|=4),fu=a,L=i;break;case 21:break;case 7:i&512&&(U||r===null||Ol(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ku(t,e,n),Mu(e)}}function Mu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Il(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Nl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Ml(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;zl(e,Ll(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(fn(l,``),n.flags&=-33),zl(e,Ll(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;Rl(e,Ll(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Nu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Nu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Pu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Fu(t,e),t=t.sibling;else au(t,!1)}function Fu(e,t){var n=e.alternate;if(n===null)Zl(e,!1);else switch(e.tag){case 3:if(mu=du=!1,Gl(),Pu(t,e),!du&&!pu){if(e=Wl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),mu=!0}Wl=null;break;case 5:Pu(t,e);break;case 4:r=du,du=!1,Pu(t,e),du&&(pu=!0),du=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Pu(t,e):Zl(e,!1));break;case 30:r=du,i=Gl(),du=!1,Pu(t,e),du&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=yi(a,o),o=yi(n.memoizedProps,o);var s=xi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kl=0,t=iu(e,n,t,o,s,a,!0),Kl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Wl=i):i!==null&&(i.push.apply(i,Wl),Wl=i),du=e.flags&32?!0:r;break;default:Pu(t,e)}}function Iu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_u(e,t.alternate,t),t=t.sibling}function Lu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:wl(4,n,n.return),Lu(n,r);break;case 1:Ol(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&El(n,n.return,i),Lu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ol(n,n.return),n.tag!==5&&n.tag!==27||jl(n),Lu(n,r);break;case 6:jl(n);break;case 26:Ol(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Lu(n,r);break;case 22:n.memoizedState===null&&Lu(n,r);break;case 30:Ol(n,n.return),Lu(n,r);break;case 7:Ol(n,n.return);default:Lu(n,r)}e=e.sibling}}function Ru(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Ru(i,a,n),Cl(4,a);break;case 1:if(Ru(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)To(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Tl(a),Dl(a,a.return);break;case 27:n&2&&Bl(a);case 5:a.tag!==5&&a.tag!==27||Al(a),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 6:Al(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ou||Km(bm(c.ownerDocument),a.type,c),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 12:Ru(i,a,n);break;case 31:Ru(i,a,n),s&&o&4&&Tu(i,a);break;case 13:Ru(i,a,n),s&&o&4&&Eu(i,a);break;case 22:a.memoizedState===null&&Ru(i,a,n),Dl(a,a.return);break;case 30:Ru(i,a,n),Dl(a,a.return);break;case 7:Dl(a,a.return);default:Ru(i,a,n)}t=t.sibling}}function zu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Pa(n))}function Bu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Pa(e))}function Vu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Hu(e,t,n,r),t=t.sibling;else i&&ru(t)}function Hu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Vu(e,t,n,r),a&2048&&Cl(9,t);break;case 1:Vu(e,t,n,r);break;case 3:Vu(e,t,n,r),i&&mu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Pa(a)));break;case 12:if(a&2048){Vu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Vu(e,t,n,r);break;case 31:case 13:Vu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&nu(t),o._visibility&2?Vu(e,t,n,r):(o._visibility|=2,Uu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&nu(s),o._visibility&2?Vu(e,t,n,r):Wu(e,t)),a&2048&&zu(s,t);break;case 24:Vu(e,t,n,r),a&2048&&Bu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Yl(a.child,!0),Yl(t.child,!0))),Vu(e,t,n,r);break;default:Vu(e,t,n,r)}}function Uu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Uu(a,o,s,c,i),Cl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Uu(a,o,s,c,i)):u._visibility&2?Uu(a,o,s,c,i):Wu(a,o),i&&l&2048&&zu(o.alternate,o);break;case 24:Uu(a,o,s,c,i),i&&l&2048&&Bu(o.alternate,o);break;default:Uu(a,o,s,c,i)}t=t.sibling}}function Wu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Wu(n,r),i&2048&&zu(r.alternate,r);break;case 24:Wu(n,r),i&2048&&Bu(r.alternate,r);break;default:Wu(n,r)}t=t.sibling}}var Gu=8192;function Ku(e,t,n){if(e.subtreeFlags&Gu)for(e=e.child;e!==null;)qu(e,t,n),e=e.sibling}function qu(e,t,n){switch(e.tag){case 26:Ku(e,t,n),e.flags&Gu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Au,e.memoizedState,e.memoizedProps));break;case 5:Ku(e,t,n),e.flags&Gu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Au;Au=bm(e.stateNode.containerInfo),Ku(e,t,n),Au=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Gu,Gu=16777216,Ku(e,t,n),Gu=r):Ku(e,t,n));break;case 30:if((e.flags&Gu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Hl===null&&(Hl=new Map),Hl.set(r,i)}Ku(e,t,n);break;default:Ku(e,t,n)}}function Ju(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xu(e),e=e.sibling}function Xu(e){switch(e.tag){case 0:case 11:case 15:Yu(e),e.flags&2048&&wl(9,e,e.return);break;case 3:case 12:Yu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Zu(e)):Yu(e);break;default:Yu(e)}}function Zu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),Zu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Zu(t));break;default:Zu(t)}e=e.sibling}}function Qu(e,t){for(;uu!==null;){var n=uu;switch(n.tag){case 0:case 11:case 15:wl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Pa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,uu=r;else for(n=e;uu!==null;){r=uu;var i=r.sibling,a=r.return;if(xu(r),r===n){uu=null;break}if(i!==null){i.return=a,uu=i;break}uu=a}}}var $u={getCacheForType:function(e){var t=Ea(Ma),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ea(Ma).controller.signal}},ed=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,td=null,nd=!1,rd=!1,id=!1,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return G&2&&J!==0?J&-J:D.T===null?Ct():Pf()}function Md(){if(ud===0){if(!(J&536870912)||z){var e=lt;lt<<=1,!(lt&3932160)&&(lt=262144),ud=e}else ud=536870912}return e=Mo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(yi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,J,ud,!1)),gt(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(cd|=n),od===4&&Rd(e,J,ud,!1)),Ef(e))}function Fd(e,t,n){if(G&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||N(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){rd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(id&&!l){c.errorRecoveryDisabledLanes|=a,cd|=a,i=4;break e}a=pd,pd=i,a!==null&&(pd===null?pd=a:pd.push.apply(pd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!nd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=hd+300-Je(),10<i)){if(Rd(r,t,ud,!nd),ft(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,nd,a,`Throttled`,-0,0),i);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,nd,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:bn},Hl=null,qu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Je():(a&4194048)===a?gd-Je():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Ur(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=P(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-M(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&vt(e,n,t)}function zd(){return G&6?!0:(Df(0,!1),!1)}function Bd(){if(q!==null){if(Y===0)var e=q.return;else e=q,va=_a=null,os(e),oo=null,so=0,e=q;for(;e!==null;)Sl(e.alternate,e),e=e.return;q=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),K=e,q=n=Ii(e.current,null),J=t,Y=0,td=null,nd=!1,rd=N(e,t),id=!1,dd=ud=ld=cd=sd=od=0,pd=fd=null,md=!1,ad=P(e,t),Ei(),n}function Hd(e,t){B=null,D.H=gc,t===Xa||t===Qa?(t=io(),Y=3):t===Za?(t=io(),Y=4):Y=t===Pc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,td=t,q===null&&(od=1,Oc(e,Wi(t,e.current)))}function Ud(){var e=Mo.current;return e===null?!0:(J&4194048)===J?No===null:(J&62914560)===J||J&536870912?e===No:!1}function Wd(){var e=D.H;return D.H=gc,e===null?gc:e}function Gd(){var e=D.A;return D.A=$u,e}function Kd(){od=4,nd||(J&4194048)!==J&&Mo.current!==null||(rd=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||K===null||Rd(K,J,ud,!1)}function qd(e,t,n){var r=G;G|=2;var i=Wd(),a=Gd();(K!==e||J!==t)&&(vd=null,Vd(e,t)),t=!1;var o=od;e:do try{if(Y!==0&&q!==null){var s=q,c=td;switch(Y){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Mo.current===null&&(t=!0);var l=Y;if(Y=0,td=null,$d(e,s,c,l),n&&rd){o=0;break e}break;default:l=Y,Y=0,td=null,$d(e,s,c,l)}}Jd(),o=od;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,va=_a=null,G=r,D.H=i,D.A=a,q===null&&(K=null,J=0,Ei()),o}function Jd(){for(;q!==null;)Zd(q)}function Yd(e,t){var n=G;G|=2;var r=Wd(),i=Gd();K!==e||J!==t?(vd=null,_d=Je()+500,Vd(e,t)):rd=N(e,t);e:do try{if(Y!==0&&q!==null){t=q;var a=td;t:switch(Y){case 1:Y=0,td=null,$d(e,t,a,1);break;case 2:case 9:if(eo(a)){Y=0,td=null,Qd(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),Ef(e)},a.then(t,t);break e;case 3:Y=7;break e;case 4:Y=5;break e;case 7:eo(a)?(Y=0,td=null,Qd(t)):(Y=0,td=null,$d(e,t,a,7));break;case 5:var o=null;switch(q.tag){case 26:o=q.memoizedState;case 5:case 27:var c=q;if(o?Ym(o):c.stateNode.complete){Y=0,td=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,ef(u))}break t}}Y=0,td=null,$d(e,t,a,5);break;case 6:Y=0,td=null,$d(e,t,a,6);break;case 8:Bd(),od=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return va=_a=null,D.H=r,D.A=i,G=n,q===null?(K=null,J=0,Ei(),od):0}function Xd(){for(;q!==null&&!Ke();)Zd(q)}function Zd(e){var t=ml(e.alternate,e,ad);e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=Jc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:os(t);var r=t;r===aa&&(z?(da(r),r.tag===5&&r.stateNode!=null&&(R=r.stateNode)):(da(r),z=!0));default:Sl(n,t),t=q=Li(t,ad),t=ml(n,t,ad)}e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function $d(e,t,n,r){va=_a=null,os(t),oo=null,so=0;var i=t.return;try{if(Nc(e,i,t,n,J)){od=1,Oc(e,Wi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;od=1,Oc(e,Wi(n,e.current)),q=null;return}t.flags&32768?(z||r===1?e=!0:rd||J&536870912?e=!1:(nd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Mo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,nd);return}e=t.return;var n=bl(t.alternate,t,ad);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);od===0&&(od=5)}function tf(e,t){do{var n=xl(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);od=6,q=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(G&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===K&&(q=K=null,J=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ti,_t(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=La(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Qe,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Vl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=D.T,D.T=null,i=O.p,O.p=2,a=G,G|=4;try{hu(e,t,n)}finally{G=a,O.p=i,D.T=r}}X=1,Vl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Fu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=D.T,D.T=null;var i=O.p;O.p=2;var a=G;G|=4;try{fu=pu=!1,ju(t,e,n),n=cp;var o=Yr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Jr(s.ownerDocument.documentElement,s)){if(c!==null&&Xr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=qr(s,h),v=qr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{G=a,O.p=i,D.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=G;G|=4;try{_u(e,t.alternate,t)}finally{G=i,O.p=r,D.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,qe();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),St(r),n=n.stateNode,rt&&typeof rt.onCommitFiberRoot==`function`)try{rt.onCommitFiberRoot(nt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=D.T,a=O.p,O.p=2,D.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{D.T=n,O.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Pa(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=St(Sd),r=D.T,i=O.p;try{O.p=32>n?32:n,D.T=null,n=wd,wd=null;var a=bd,o=Sd;if(X=0,xd=bd=null,Sd=0,G&6)throw Error(s(331));var c=G;if(G|=4,Xu(a.current),Hu(a,a.current,o,n),G=c,Df(0,!1),rt&&typeof rt.onPostCommitFiberRoot==`function`)try{rt.onPostCommitFiberRoot(nt,a)}catch{}return!0}finally{O.p=i,D.T=r,uf(e,t)}}function pf(e,t,n){t=Wi(n,t),t=Ac(e.stateNode,t,2),e=yo(e,t,2),e!==null&&(gt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Wi(n,e),n=jc(2),r=yo(t,n,2),r!==null&&(Mc(n,r,t,e),gt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ed;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(id=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(od===4||od===3&&(J&62914560)===J&&300>Je()-hd?G&2?ld|=n:Vd(e,0):ld|=n,dd===J&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=mt()),e=ki(e,t),e!==null&&(gt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return We(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-M(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=J,a=ft(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||N(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Je(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-M(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=pt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=ft(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ge(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||N(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ge(r),St(n)){case 2:case 8:n=Ze;break;case 32:n=Qe;break;case 268435456:n=et;break;default:n=Qe}return r=jf.bind(null,e),n=We(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ge(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=J;return r=ft(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Je()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){G&6?We(Xe,Of):kf()})}function Pf(){if(Tf===0){var e=Ba;e===0&&(e=ct,ct<<=1,!(ct&261888)&&(ct=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:yn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Et]||null).action),o=r.submitter;o&&(t=(t=o[Et]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Vn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);nc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),nc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<gi.length;Lf++){var Rf=gi[Lf];_i(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}_i(ci,`onAnimationEnd`),_i(li,`onAnimationIteration`),_i(ui,`onAnimationStart`),_i(`dblclick`,`onDoubleClick`),_i(`focusin`,`onFocus`),_i(`focusout`,`onBlur`),_i(di,`onTransitionRun`),_i(fi,`onTransitionStart`),_i(pi,`onTransitionCancel`),_i(mi,`onTransitionEnd`),Ut(`onMouseEnter`,[`mouseout`,`mouseover`]),Ut(`onMouseLeave`,[`mouseout`,`mouseover`]),Ut(`onPointerEnter`,[`pointerout`,`pointerover`]),Ut(`onPointerLeave`,[`pointerout`,`pointerover`]),Ht(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ht(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ht(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ht(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ht(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ht(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Si(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Si(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Ot];n===void 0&&(n=t[Ot]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Bt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!An||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Ft(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}Dn(function(){var r=a,i=Sn(n),o=[];e:{var s=hi.get(e);if(s!==void 0){var c=Vn,u=e;switch(e){case`keypress`:if(In(n)===0)break e;case`keydown`:case`keyup`:c=ar;break;case`focusin`:u=`focus`,c=Xn;break;case`focusout`:u=`blur`,c=Xn;break;case`beforeblur`:case`afterblur`:c=Xn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Jn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Yn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=cr;break;case ci:case li:case ui:c=Zn;break;case mi:c=lr;break;case`scroll`:case`scrollend`:c=Un;break;case`wheel`:c=ur;break;case`copy`:case`cut`:case`paste`:c=Qn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=or;break;case`submit`:c=sr;break;case`toggle`:case`beforetoggle`:c=dr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=On(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==xn&&(u=n.relatedTarget||n.fromElement)&&(Ft(u)||u[Dt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Ft(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Jn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=or,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Lt(s),h=c==null?u:Lt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Ft(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?w(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Lt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=jr;else if(Tr(s)){if(Mr)_=Vr;else{_=zr;var v=Rr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&gn(r.elementType)&&(_=jr):_=Br;if(_&&=_(e,r)){Er(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Lt(r):window,e){case`focusin`:(Tr(v)||v.contentEditable===`true`)&&(Qr=v,$r=r,ei=null);break;case`focusout`:ei=$r=Qr=null;break;case`mousedown`:ti=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ti=!1,ni(o,n,i);break;case`selectionchange`:if(Zr)break;case`keydown`:case`keyup`:ni(o,n,i)}var y;if(pr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else xr?yr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(gr&&n.locale!==`ko`&&(xr||b!==`onCompositionStart`?b===`onCompositionEnd`&&xr&&(y=Fn()):(Mn=i,Nn=`value`in Mn?Mn.value:Mn.textContent,xr=!0)),v=Jf(r,b),0<v.length&&(b=new $n(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=br(n),y!==null&&(b.data=y)))),(y=hr?Sr(e,n):Cr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new $n(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=On(e,n),i!=null&&r.unshift(qf(e,i,a)),i=On(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=On(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=On(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||fn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&fn(e,``+r);else return;break;case`className`:Xt(e,`class`,r);break;case`tabIndex`:Xt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Xt(e,n,r);break;case`style`:hn(e,r,a);return;case`data`:if(t!==`object`){Xt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=yn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=yn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=bn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=yn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Yt(e,`popover`,r);break;case`xlinkActuate`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Yt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=_n.get(n)||n,Yt(e,n,r);else return}L=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:hn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)fn(e,r);else if(typeof r==`number`||typeof r==`bigint`)fn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=bn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Vt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Et]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}L=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Yt(e,n,r)}return}L=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}sn(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&ln(e,!!r,n,!0):ln(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}dn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(gn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(L=!0),a=m;break;case`name`:m!==f&&(L=!0),i=m;break;case`checked`:m!==f&&(L=!0),u=m;break;case`defaultChecked`:m!==f&&(L=!0),d=m;break;case`value`:m!==f&&(L=!0),o=m;break;case`defaultValue`:m!==f&&(L=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}on(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(L=!0),p=a;break;case`defaultValue`:a!==l&&(L=!0),c=a;break;case`multiple`:a!==l&&(L=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?ln(e,!!n,n?[]:``,!1):ln(e,!!n,t,!0)):ln(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(L=!0),p=i;break;case`defaultValue`:i!==a&&(L=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}un(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(L=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(gn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Tt]=r,n[Et]=t,np(n,e,t),I(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Mt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ft(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=w(n,a,C),t===null?t=!1:(h(t,!0,ee,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=w(r,a,C),t===null?t=!1:(h(t,!0,te,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Pt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Mt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===bn&&(e.onclick=null),Pt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Pt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=O.d;O.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=It(e);t!==null&&t.tag===5&&t.type===`form`?ic(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=an(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),I(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+an(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+an(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+an(n.imageSizes)+`"]`)):i+=`[href="`+an(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Nt]=!0,o.onload=o.onerror=function(){zt(o)}),I(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+an(r)+`"][href="`+an(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=T({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),I(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Rt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);I(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Rt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),I(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Rt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),I(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=je.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Rt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Rt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Rt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+an(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Nt]){r.loading=1;return}}else t=e.createElement(`link`),t[Nt]=!0,t.onload=t.onerror=zt.bind(null,t),np(t,`link`,n),I(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+an(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+an(n.href)+`"]`);if(r)return t.instance=r,I(r),r;var i=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),I(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,I(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),I(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,I(i),i):(r=n,(i=vm.get(a))&&(r=T({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),I(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Mt]||a[Tt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,I(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),I(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:le,Provider:null,Consumer:null,_currentValue:we,_currentValue2:we,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ht(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ht(0),this.hiddenUpdates=ht(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Pi(3,null,null,t),e.current=a,a.stateNode=e,t=Na(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},go(a),e}function uh(e){return e?e=Mi:Mi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=vo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=yo(e,r,t),n!==null&&(Pd(n,e,t),bo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=ki(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=xt(t);var n=ki(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,yh(e,t,n,r)}finally{O.p=a,D.T=i}}function vh(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,yh(e,t,n,r)}finally{O.p=a,D.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=It(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=dt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-M(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(G&6)&&(_d=Je()+500,Df(0,!1))}}break;case 31:case 13:s=ki(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=Sn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ft(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ye()){case Xe:return 2;case Ze:return 8;case Qe:case $e:return 32;case et:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=It(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ft(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,F(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,F(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);xn=r,n.target.dispatchEvent(r),xn=null}else return t=It(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=It(n);a!==null&&(e.splice(t,3),t-=3,nc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Et]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Et]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Dt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ct();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{nt=Jh.inject(qh),rt=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Tc,a=Ec,o=Dc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[Dt]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),u=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),d=e=>{let t=u(e);return t.charAt(0).toUpperCase()+t.slice(1)},f=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),p=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0},m={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},h=i(),g=(0,h.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>(0,h.createElement)(`svg`,{ref:c,...m,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:f(`lucide`,i),...!a&&!p(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,h.createElement)(e,t)),...Array.isArray(a)?a:[a]])),_=(e,t)=>{let n=(0,h.forwardRef)(({className:n,...r},i)=>(0,h.createElement)(g,{ref:i,iconNode:t,className:f(`lucide-${l(d(e))}`,`lucide-${e}`,n),...r}));return n.displayName=d(e),n},v=_(`battery-charging`,[[`path`,{d:`m11 7-3 5h4l-3 5`,key:`b4a64w`}],[`path`,{d:`M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935`,key:`lre1cr`}],[`path`,{d:`M22 14v-4`,key:`14q9d5`}],[`path`,{d:`M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936`,key:`13q5k0`}]]),y=_(`bell-ring`,[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M22 8c0-2.3-.8-4.3-2-6`,key:`5bb3ad`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}],[`path`,{d:`M4 2C2.8 3.7 2 5.7 2 8`,key:`tap9e0`}]]),b=_(`bluetooth-off`,[[`path`,{d:`m17 17-5 5V12l-5 5`,key:`v5aci6`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`M14.5 9.5 17 7l-5-5v4.5`,key:`1kddfz`}]]),x=_(`bluetooth`,[[`path`,{d:`m7 7 10 10-5 5V2l5 5L7 17`,key:`1q5490`}]]),S=_(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),ee=_(`circle-alert`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]]),te=_(`circle-check`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),C=_(`circle-x`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]]),w=_(`compass`,[[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`,key:`9ktpf1`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]),T=_(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),ne=_(`corner-up-left`,[[`path`,{d:`M20 20v-7a4 4 0 0 0-4-4H4`,key:`1nkjon`}],[`path`,{d:`M9 14 4 9l5-5`,key:`102s5s`}]]),re=_(`corner-up-right`,[[`path`,{d:`m15 14 5-5-5-5`,key:`12vg1m`}],[`path`,{d:`M4 20v-7a4 4 0 0 1 4-4h12`,key:`1lu4f8`}]]),ie=_(`cpu`,[[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M17 20v2`,key:`1rnc9c`}],[`path`,{d:`M17 2v2`,key:`11trls`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M2 17h2`,key:`7oei6x`}],[`path`,{d:`M2 7h2`,key:`asdhe0`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`M20 17h2`,key:`1fpfkl`}],[`path`,{d:`M20 7h2`,key:`1o8tra`}],[`path`,{d:`M7 20v2`,key:`4gnj0m`}],[`path`,{d:`M7 2v2`,key:`1i4yhu`}],[`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`,key:`1vbyd7`}],[`rect`,{x:`8`,y:`8`,width:`8`,height:`8`,rx:`1`,key:`z9xiuo`}]]),ae=_(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]),oe=_(`external-link`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]),se=_(`fast-forward`,[[`path`,{d:`M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z`,key:`b19h5q`}],[`path`,{d:`M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z`,key:`h7h5ge`}]]),ce=_(`git-branch`,[[`line`,{x1:`6`,x2:`6`,y1:`3`,y2:`15`,key:`17qcm7`}],[`circle`,{cx:`18`,cy:`6`,r:`3`,key:`1h7g24`}],[`circle`,{cx:`6`,cy:`18`,r:`3`,key:`fqmcym`}],[`path`,{d:`M18 9a9 9 0 0 1-9 9`,key:`n2h4wq`}]]),le=_(`globe`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]),ue=_(`key-round`,[[`path`,{d:`M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z`,key:`1s6t7t`}],[`circle`,{cx:`16.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`w0ekpg`}]]),de=_(`layers`,[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]]),fe=_(`loader-circle`,[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]]),pe=_(`lock-open`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 9.9-1`,key:`1mm8w8`}]]),me=_(`lock`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]),he=_(`log-out`,[[`path`,{d:`m16 17 5-5-5-5`,key:`1bji2h`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,key:`1uf3rs`}]]),ge=_(`map`,[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`,key:`169xi5`}],[`path`,{d:`M15 5.764v15`,key:`1pn4in`}],[`path`,{d:`M9 3.236v15`,key:`1uimfh`}]]),_e=_(`message-square`,[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}]]),ve=_(`moon`,[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]),ye=_(`navigation`,[[`polygon`,{points:`3 11 22 2 13 21 11 13 3 11`,key:`1ltx0t`}]]),be=_(`package`,[[`path`,{d:`M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z`,key:`1a0edw`}],[`path`,{d:`M12 22V12`,key:`d0xqtd`}],[`polyline`,{points:`3.29 7 12 12 20.71 7`,key:`ousv84`}],[`path`,{d:`m7.5 4.27 9 5.15`,key:`1c824w`}]]),xe=_(`phone-call`,[[`path`,{d:`M13 2a9 9 0 0 1 9 9`,key:`1itnx2`}],[`path`,{d:`M13 6a5 5 0 0 1 5 5`,key:`11nki7`}],[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,key:`9njp5v`}]]),Se=_(`phone-off`,[[`path`,{d:`M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272`,key:`1wngk7`}],[`path`,{d:`M22 2 2 22`,key:`y4kqgn`}],[`path`,{d:`M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473`,key:`10hv5p`}]]),Ce=_(`power`,[[`path`,{d:`M12 2v10`,key:`mnfbl`}],[`path`,{d:`M18.4 6.6a9 9 0 1 1-12.77.04`,key:`obofu9`}]]),E=_(`refresh-cw`,[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]),D=_(`rocket`,[[`path`,{d:`M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z`,key:`m3kijz`}],[`path`,{d:`m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z`,key:`1fmvmk`}],[`path`,{d:`M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0`,key:`1f8sc4`}],[`path`,{d:`M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5`,key:`qeys4`}]]),O=_(`rotate-ccw`,[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]),we=_(`satellite`,[[`path`,{d:`m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5`,key:`dzhfyz`}],[`path`,{d:`M16.5 7.5 19 5`,key:`1ltcjm`}],[`path`,{d:`m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5`,key:`nfoymv`}],[`path`,{d:`M9 21a6 6 0 0 0-6-6`,key:`1iajcf`}],[`path`,{d:`M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z`,key:`nv9zqy`}]]),Te=_(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),Ee=_(`settings`,[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]),De=_(`shield-alert`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]]),Oe=_(`smartphone`,[[`rect`,{width:`14`,height:`20`,x:`5`,y:`2`,rx:`2`,ry:`2`,key:`1yt0o3`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}]]),k=_(`sun`,[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]),ke=_(`triangle-alert`,[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]]),Ae=_(`volume-2`,[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`,key:`1q6k2b`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`,key:`ijwkga`}]]),je=_(`volume-x`,[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`line`,{x1:`22`,x2:`16`,y1:`9`,y2:`15`,key:`1ewh16`}],[`line`,{x1:`16`,x2:`22`,y1:`9`,y2:`15`,key:`5ykzw1`}]]),Me=_(`zap`,[[`path`,{d:`M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z`,key:`1xq2db`}]]),A=c(),Ne={SERVICE:`4fafc201-1fb5-459e-8fcc-c5c9c331914b`,CHAR_TELEMETRY_NOTIFY:`beb5483e-36e1-4688-b7f5-ea07361b26a8`,CHAR_PHONE_SYNC_WRITE:`cba1d466-344c-4be3-ab3f-189f80dd7518`,CHAR_COMMAND_WRITE:`d3e60001-36e1-4688-b7f5-ea07361b26a8`},Pe=`123456`;function Fe(e){let t=(e??``).replace(/[^0-9A-Za-z]/g,``).slice(0,8);return t.length>=4?t:Pe}function Ie(e,t){let n=Fe(e),r=(t??``).trim();return r.length>0&&r===n}function Le(e){return(e.navMapApp??e.preferredMapApp)===`amap`?`amap`:`google`}function Re(e){return(e.smsMapApp??e.preferredMapApp)===`amap`?`amap`:`google`}function ze(e){return e.sosDisplayMode===`popup`?`popup`:`fullscreen`}function Be(e){return e.theftPhoneAlarm!==!1}function Ve(e){return e.turnSignalSound!==!1}var He={name:`緊急聯絡人（家人）`,phone:`0912-345-678`,countdownSec:10,autoSendSms:!0,preferredMapApp:`google`,navMapApp:`google`,smsMapApp:`google`,sosDisplayMode:`fullscreen`,theftPhoneAlarm:!0,turnSignalSound:!0,pairingPin:Pe},Ue=[`GPS`,`GLONASS`,`GALILEO`,`BEIDOU`,`QZSS`],We={GPS:`GPS`,GLONASS:`GLO`,GALILEO:`GAL`,BEIDOU:`BDS`,QZSS:`QZSS`};function Ge(e){let t=0,n=[];for(let r of Ue){let i=Math.max(0,Math.round(e[r]??0));t+=i,i>0&&n.push(We[r])}return{satsUsed:t,activeLabel:n.length>0?n.join(`+`):`SEARCHING`}}function Ke(e){if(e===`urban-canyon`){let t={GPS:4,GLONASS:3,GALILEO:3,BEIDOU:4,QZSS:1},{satsUsed:n,activeLabel:r}=Ge(t);return{presetId:e,label:`高樓峽谷`,constellations:t,satsUsed:n,accuracyM:4.2,source:`FUSED_MULTI_GNSS`,activeLabel:r}}if(e===`tunnel`){let t={GPS:2,GLONASS:0,GALILEO:1,BEIDOU:1,QZSS:0},{satsUsed:n,activeLabel:r}=Ge(t);return{presetId:e,label:`隧道遮蔽`,constellations:t,satsUsed:n,accuracyM:18.5,source:`NATIVE_GNSS`,activeLabel:r}}let t={GPS:8,GLONASS:5,GALILEO:5,BEIDOU:6,QZSS:2},{satsUsed:n,activeLabel:r}=Ge(t);return{presetId:`open-sky`,label:`開闊道路`,constellations:t,satsUsed:n,accuracyM:1.8,source:`FUSED_MULTI_GNSS`,activeLabel:r}}function qe(e,t,n=86){let r=e.turnSignal===`LEFT`?`L`:e.turnSignal===`RIGHT`?`R`:e.turnSignal===`HAZARD`?`HAZ`:`OFF`,i=e.outputs.essActive?2:t.leftBrake||t.rightBrake?1:0,a=e.tailMode===`MANUAL_ON`?`ON`:e.tailMode===`MANUAL_OFF`?`OFF`:`AUTO`,o=+(e.systemState===`CRASH_SOS`);return`T=${r};ALM=${e.systemState===`THEFT_ALARM`?`ALARM`:e.systemState===`THEFT_GRACE`?`GRACE`:e.systemState===`THEFT_SLEEP`||e.systemState===`THEFT_ARMING`?`ARMED`:`OFF`};B=${i};S=${o};M=${a};A=${Math.round(t.tiltDeg)};L=${t.ldrAdc};P=${n};AUTH=1`}function Je(e){let t=[`EPOCH=${Math.floor(e.epochSec)}`,`SPD=${e.speedKmh.toFixed(1)}`];return typeof e.satCount==`number`&&Number.isFinite(e.satCount)&&t.push(`SAT=${Math.max(0,Math.round(e.satCount))}`),typeof e.accuracyM==`number`&&Number.isFinite(e.accuracyM)&&t.push(`ACC=${Math.max(0,e.accuracyM).toFixed(1)}`),t.push(`ACK=${e.sosAck}`),t.join(`;`)}function Ye(e,t,n,r,i,a){let o=Re(e)===`amap`?`https://uri.amap.com/marker?position=${n.toFixed(5)},${t.toFixed(5)}&name=ESP32_SOS&coordinate=wgs84&callnative=1`:`https://maps.google.com/?q=${t.toFixed(5)},${n.toFixed(5)}`,s=a?`多星系 GNSS 融合定位（${a.satsUsed} 顆衛星 ${a.activeLabel} ±${a.accuracyM.toFixed(1)}m）：`:`多星系 GNSS 定位：`;return`【ESP32 智慧車燈 SOS 緊急通報】${e.name} 您好，系統偵測到單車摔車倒地（傾角 ${Math.round(i)}°、事發時速 ${r.toFixed(1)} km/h）且騎士未取消警報，請立即聯繫確認安全。${s}${o}`}function Xe(e=25.03396,t=121.56447){return{phase:`IDLE`,remainingSec:0,lat:e,lng:t,dialedAtIso:null,smsPreview:``}}function Ze(e,t,n,r,i){return e.phase===`COUNTDOWN`||e.phase===`DISPATCHED`?e:{...e,phase:`COUNTDOWN`,remainingSec:Math.max(3,Math.round(t.countdownSec)),dialedAtIso:null,smsPreview:Ye(t,e.lat,e.lng,n,r,i)}}function Qe(e,t,n){if(e.phase!==`COUNTDOWN`)return e;let r=Math.max(0,e.remainingSec-t);return r<=0?{...e,phase:`DISPATCHED`,remainingSec:0,dialedAtIso:n}:{...e,remainingSec:r}}function $e(e){return{...e,phase:`CANCELLED`,remainingSec:0}}function et(e){let t=new Date(e);return`${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}:${String(t.getSeconds()).padStart(2,`0`)}`}var j={BOOT_CAL_MS:1e3,BOOT_WELCOME_MS:1600,LDR_ON_THRESHOLD:2400,LDR_OFF_THRESHOLD:1800,TURN_AUTO_CANCEL_DEG:55,TURN_STRAIGHT_HOLD_MS:800,TURN_STRAIGHT_RATE_DEG_S:8,TURN_FAILSAFE_MS:12e4,THEFT_ARMING_MS:3e3,THEFT_GRACE_MS:3e3,THEFT_ALARM_MS:15e3,THEFT_BEACON_PERIOD_MS:5e3,THEFT_BEACON_ON_MS:200,THEFT_BEACON_PERCENT:10,IDLE_SLEEP_MS:3e5,ESS_DECEL_THRESHOLD:3.5,CRASH_TILT_THRESHOLD:65,CRASH_HOLD_MS:5e3,CRASH_UPRIGHT_THRESHOLD:35,BLINK_PERIOD_MS:800,TURN_BEEP_MS:80,ESS_PERIOD_MS:160},tt=[{on:!0,ms:120,sym:`.`},{on:!1,ms:120,sym:``},{on:!0,ms:120,sym:`.`},{on:!1,ms:120,sym:``},{on:!0,ms:120,sym:`.`},{on:!1,ms:280,sym:``},{on:!0,ms:360,sym:`-`},{on:!1,ms:120,sym:``},{on:!0,ms:360,sym:`-`},{on:!1,ms:120,sym:``},{on:!0,ms:360,sym:`-`},{on:!1,ms:280,sym:``},{on:!0,ms:120,sym:`.`},{on:!1,ms:120,sym:``},{on:!0,ms:120,sym:`.`},{on:!1,ms:120,sym:``},{on:!0,ms:120,sym:`.`},{on:!1,ms:700,sym:``}],nt=tt.reduce((e,t)=>e+t.ms,0);function rt(e){let t=(e%nt+nt)%nt;for(let e of tt){if(t<e.ms)return{on:e.on,sym:e.sym};t-=e.ms}return{on:!1,sym:``}}function it(){return{ldrAdc:2650,leftBrake:!1,rightBrake:!1,decelMps2:0,tiltDeg:0,yawRateDegPerSec:0,isMoving:!0,gyroZSign:1}}function M(e,t,n=`info`){return{events:[{id:e.nextEventId,timeSec:Math.round(e.simTimeMs/1e3*10)/10,message:t,tone:n},...e.events].slice(0,12),nextEventId:e.nextEventId+1}}function at(e=!1){return{systemState:e?`RIDING`:`BOOT_CALIBRATING`,stateElapsedMs:0,simTimeMs:0,tailMode:`AUTO`,autoTailOn:!0,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,idleElapsedMs:0,crashTiltHoldMs:0,beepPatternMs:0,beepCountRemaining:0,rtcZeroSaved:!0,rtcZeroOffsetDeg:.12,outputs:{leftYellow:!1,rightYellow:!1,tailRedPercent:e?30:0,whitePuddlePercent:e?30:0,buzzerOn:!1,essActive:!1,sosSymbol:``},lastActionLabel:e?`正常騎乘待命（AUTO 光敏）`:`立車靜止 1 秒自動校準中`,events:[{id:1,timeSec:0,message:e?`v2.5.1 已完成迎賓自檢，進入騎乘模式（AUTO 光敏）`:`通電開機：立車靜止 1 秒執行 MPU6050 零點校準`,tone:`info`}],nextEventId:2}}function ot(e,t){Math.floor(e.simTimeMs/(j.BLINK_PERIOD_MS/2))%2;let n=Math.floor(e.simTimeMs/(j.ESS_PERIOD_MS/2))%2==0,r=e.beepCountRemaining>0&&Math.floor(e.beepPatternMs/120)%2==0;if(e.systemState===`BOOT_CALIBRATING`)return{leftYellow:!1,rightYellow:!1,tailRedPercent:0,whitePuddlePercent:0,buzzerOn:!1,essActive:!1,sosSymbol:``};if(e.systemState===`BOOT_WELCOME`){let t=Math.min(3,Math.floor(e.stateElapsedMs/400)),n=e.stateElapsedMs%400<140;return t===0?{leftYellow:!0,rightYellow:!1,tailRedPercent:0,whitePuddlePercent:0,buzzerOn:n,essActive:!1,sosSymbol:``}:t===1?{leftYellow:!1,rightYellow:!1,tailRedPercent:100,whitePuddlePercent:100,buzzerOn:!1,essActive:!1,sosSymbol:``}:t===2?{leftYellow:!1,rightYellow:!0,tailRedPercent:0,whitePuddlePercent:0,buzzerOn:n,essActive:!1,sosSymbol:``}:{leftYellow:!0,rightYellow:!0,tailRedPercent:100,whitePuddlePercent:100,buzzerOn:n,essActive:!1,sosSymbol:``}}if(e.systemState===`THEFT_ARMING`){let t=e.stateElapsedMs%1e3,n=t<280;return{leftYellow:n,rightYellow:n,tailRedPercent:n?100:0,whitePuddlePercent:n?100:0,buzzerOn:t<140,essActive:!1,sosSymbol:``}}if(e.systemState===`THEFT_SLEEP`){let t=e.stateElapsedMs%j.THEFT_BEACON_PERIOD_MS<j.THEFT_BEACON_ON_MS;return{leftYellow:!1,rightYellow:!1,tailRedPercent:t?j.THEFT_BEACON_PERCENT:0,whitePuddlePercent:t?j.THEFT_BEACON_PERCENT:0,buzzerOn:!1,essActive:!1,sosSymbol:``}}if(e.systemState===`IDLE_SLEEP`)return{leftYellow:!1,rightYellow:!1,tailRedPercent:0,whitePuddlePercent:0,buzzerOn:!1,essActive:!1,sosSymbol:``};if(e.systemState===`THEFT_GRACE`){let t=e.stateElapsedMs%500<150;return{leftYellow:t,rightYellow:t,tailRedPercent:30,whitePuddlePercent:0,buzzerOn:t,essActive:!1,sosSymbol:``}}if(e.systemState===`THEFT_ALARM`){let t=Math.floor(e.stateElapsedMs/120)%2==0;return{leftYellow:t,rightYellow:t,tailRedPercent:t?100:0,whitePuddlePercent:t?100:0,buzzerOn:t,essActive:!0,sosSymbol:``}}if(e.systemState===`CRASH_SOS`){let t=rt(e.stateElapsedMs);return{leftYellow:t.on,rightYellow:t.on,tailRedPercent:t.on?100:0,whitePuddlePercent:t.on?100:0,buzzerOn:t.on,essActive:!1,sosSymbol:t.sym}}let i=e.turnElapsedMs%j.BLINK_PERIOD_MS,a=i<j.BLINK_PERIOD_MS/2,o=(e.turnSignal===`LEFT`||e.turnSignal===`HAZARD`)&&a,s=(e.turnSignal===`RIGHT`||e.turnSignal===`HAZARD`)&&a,c=(e.turnSignal===`LEFT`||e.turnSignal===`RIGHT`)&&i<j.TURN_BEEP_MS,l=t.leftBrake||t.rightBrake,u=t.decelMps2>j.ESS_DECEL_THRESHOLD,d=0;return d=u?n?100:0:l?100:e.tailMode===`MANUAL_ON`?30:e.tailMode===`MANUAL_OFF`?0:e.autoTailOn?30:0,{leftYellow:o,rightYellow:s,tailRedPercent:d,whitePuddlePercent:d,buzzerOn:r||c,essActive:u,sosSymbol:``}}function st(e,t,n){if(t.type===`REBOOT`)return{...at(!1),simTimeMs:e.simTimeMs,events:[{id:e.nextEventId,timeSec:Math.round(e.simTimeMs/1e3*10)/10,message:`重新通電開機：立車靜止 1 秒自動校準`,tone:`info`},...e.events].slice(0,12),nextEventId:e.nextEventId+1};if(t.type===`FAST_FORWARD_MS`){let r=e,i=t.ms;for(;i>0;){let e=Math.min(100,i);r=ct(r,n,e),i-=e}return r}if(e.systemState===`CRASH_SOS`&&(t.type===`LEFT_SHORT`||t.type===`RIGHT_SHORT`||t.type===`DUAL_PRESS_0_4S`||t.type===`LEFT_LONG_2_0S`||t.type===`RIGHT_LONG_1_2S`)){let t={...e,systemState:`RIDING`,stateElapsedMs:0,crashTiltHoldMs:0,idleElapsedMs:0,lastActionLabel:`已按鍵解除 SOS 求救`,...M(e,`按鍵確認安全：立即解除摩斯密碼 SOS 求救`,`success`)};return{...t,outputs:ot(t,n)}}if(t.type===`BLE_DISARM_THEFT`&&(e.systemState===`THEFT_ARMING`||e.systemState===`THEFT_SLEEP`||e.systemState===`THEFT_GRACE`||e.systemState===`THEFT_ALARM`)){let t={...e,systemState:`RIDING`,stateElapsedMs:0,idleElapsedMs:0,turnSignal:`OFF`,beepCountRemaining:2,beepPatternMs:0,lastActionLabel:`已由手機 BLE 遠端解除防盜，恢復騎乘待命`,...M(e,`手機 BLE 遠端解除防盜（DISARM_THEFT）：立即退出防盜警戒`,`success`)};return{...t,outputs:ot(t,n)}}if(t.type===`DUAL_PRESS_0_4S`&&(e.systemState===`THEFT_SLEEP`||e.systemState===`THEFT_GRACE`||e.systemState===`THEFT_ALARM`)){let t={...e,systemState:`BOOT_WELCOME`,stateElapsedMs:0,idleElapsedMs:0,turnSignal:`OFF`,lastActionLabel:`車主雙鍵解鎖防盜，執行迎賓掃描`,...M(e,`車主雙鍵解鎖成功：退出防盜模式並喚醒系統`,`success`)};return{...t,outputs:ot(t,n)}}if(t.type===`MOTION_INTERRUPT`){if(e.systemState===`THEFT_SLEEP`){let t={...e,systemState:`THEFT_GRACE`,stateElapsedMs:0,lastActionLabel:`偵測動車！3 秒緩衝等待雙鍵解鎖`,...M(e,`GPIO 34 觸發防盜動車喚醒：3 秒內未按雙鍵將全車爆閃狂叫 15 秒`,`warn`)};return{...t,outputs:ot(t,n)}}if(e.systemState===`IDLE_SLEEP`){let t={...e,systemState:`BOOT_WELCOME`,stateElapsedMs:0,idleElapsedMs:0,lastActionLabel:`牽車秒醒（沿用 RTC 靜止零點，不誤叫警報）`,...M(e,`省電深睡喚醒：偵測牽車立即秒醒，自動沿用 RTC 靜止零點防跑偏`,`success`)};return{...t,outputs:ot(t,n)}}return e}if(e.systemState!==`RIDING`)return e;let r={...e,idleElapsedMs:0};if(t.type===`LEFT_SHORT`)r=e.turnSignal===`HAZARD`?{...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`已關閉雙黃警示燈`,...M(e,`短按左鍵：立即關閉雙黃警示燈`,`info`)}:e.turnSignal===`LEFT`?{...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`手動關閉左方向燈`,...M(e,`短按左鍵：關閉左方向燈`,`info`)}:{...r,turnSignal:`LEFT`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`左方向燈閃爍中（>55° 回正自動關 / 120s 保底）`,...M(e,`短按左鍵：開啟左方向燈（後 6 ＋ 前 1 黃光）`,`info`)};else if(t.type===`RIGHT_SHORT`)r=e.turnSignal===`HAZARD`?{...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`已關閉雙黃警示燈`,...M(e,`短按右鍵：立即關閉雙黃警示燈`,`info`)}:e.turnSignal===`RIGHT`?{...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`手動關閉右方向燈`,...M(e,`短按右鍵：關閉右方向燈`,`info`)}:{...r,turnSignal:`RIGHT`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`右方向燈閃爍中（>55° 回正自動關 / 120s 保底）`,...M(e,`短按右鍵：開啟右方向燈（後 6 ＋ 前 1 黃光）`,`info`)};else if(t.type===`DUAL_PRESS_0_4S`){let t=e.turnSignal!==`HAZARD`;r={...r,turnSignal:t?`HAZARD`:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:t?`雙黃警示燈已開啟`:`已關閉雙黃警示燈`,...M(e,t?`雙鍵同按 0.4s：開啟雙黃警示燈`:`雙鍵同按：關閉雙黃警示燈`,t?`warn`:`info`)}}else if(t.type===`RIGHT_LONG_1_2S`){let t=e.tailMode===`AUTO`?`MANUAL_ON`:e.tailMode===`MANUAL_ON`?`MANUAL_OFF`:`AUTO`,n=t===`AUTO`?1:t===`MANUAL_ON`?2:3,i=t===`AUTO`?`AUTO 光敏自動（嗶 1 聲）`:t===`MANUAL_ON`?`手動強制開 30%（嗶 2 聲）`:`手動強制關（嗶 3 聲）`;r={...r,tailMode:t,beepCountRemaining:n,beepPatternMs:0,lastActionLabel:`尾燈模式：${i}`,...M(e,`長按右鍵 1.2s：切換尾燈＋照地燈為 ${i}`,`info`)}}else t.type===`LEFT_LONG_2_0S`&&(r={...r,systemState:`THEFT_ARMING`,stateElapsedMs:0,turnSignal:`OFF`,lastActionLabel:`防盜倒數 3 秒（閃 3 下）後進入防盜警戒（BLE 保持連線）`,...M(e,`長按左鍵 2.0s：閃 3 下倒數 3 秒後進入防盜警戒（v2.6.3 保持 BLE 不斷線）`,`warn`)});return{...r,outputs:ot(r,n)}}function ct(e,t,n){if(n<=0)return e;let r={...e,simTimeMs:e.simTimeMs+n,stateElapsedMs:e.stateElapsedMs+n};if(r.beepCountRemaining>0){r.beepPatternMs+=n;let e=r.beepCountRemaining*240;r.beepPatternMs>=e&&(r.beepCountRemaining=0,r.beepPatternMs=0)}if(t.ldrAdc>j.LDR_ON_THRESHOLD?r.autoTailOn=!0:t.ldrAdc<j.LDR_OFF_THRESHOLD&&(r.autoTailOn=!1),r.systemState===`BOOT_CALIBRATING`)return r.stateElapsedMs>=j.BOOT_CAL_MS&&(r={...r,systemState:`BOOT_WELCOME`,stateElapsedMs:0,rtcZeroSaved:!0,lastActionLabel:`執行迎賓自檢：左(嗶) ➔ 中紅白 ➔ 右(嗶) ➔ 全閃(嗶)`,...M(r,`1 秒靜止校準完成：執行迎賓自檢掃描`,`success`)}),{...r,outputs:ot(r,t)};if(r.systemState===`BOOT_WELCOME`)return r.stateElapsedMs>=j.BOOT_WELCOME_MS&&(r={...r,systemState:`RIDING`,stateElapsedMs:0,idleElapsedMs:0,lastActionLabel:`正常騎乘待命`,...M(r,`迎賓自檢完成，進入正常騎乘模式`,`success`)}),{...r,outputs:ot(r,t)};if(r.systemState===`THEFT_ARMING`)return r.stateElapsedMs>=j.THEFT_ARMING_MS&&(r={...r,systemState:`THEFT_SLEEP`,stateElapsedMs:0,lastActionLabel:`防盜警戒中（BLE 不斷線 · 尾燈每 5 秒閃 10%）`,...M(r,`倒數結束：進入防盜警戒（BLE 保持連線，尾燈每 5 秒以 10% 亮度閃一下；動車觸發 3 秒緩衝）`,`warn`)}),{...r,outputs:ot(r,t)};if(r.systemState===`THEFT_GRACE`)return r.stateElapsedMs>=j.THEFT_GRACE_MS&&(r={...r,systemState:`THEFT_ALARM`,stateElapsedMs:0,lastActionLabel:`防盜警報觸發！全車爆閃狂叫 15 秒`,...M(r,`3 秒緩衝逾時未解鎖：全車爆閃＋蜂鳴器狂叫 15 秒！`,`alert`)}),{...r,outputs:ot(r,t)};if(r.systemState===`THEFT_ALARM`)return r.stateElapsedMs>=j.THEFT_ALARM_MS&&(r={...r,systemState:`THEFT_SLEEP`,stateElapsedMs:0,lastActionLabel:`警報 15 秒結束，返回防盜警戒（BLE 連線 · 尾燈 5 秒閃一下）`,...M(r,`防盜警報 15 秒結束：返回防盜警戒待命（尾燈每 5 秒閃一下）`,`warn`)}),{...r,outputs:ot(r,t)};if(r.systemState===`THEFT_SLEEP`||r.systemState===`IDLE_SLEEP`)return{...r,outputs:ot(r,t)};if(r.systemState===`CRASH_SOS`)return t.tiltDeg<j.CRASH_UPRIGHT_THRESHOLD&&(r={...r,systemState:`RIDING`,stateElapsedMs:0,crashTiltHoldMs:0,idleElapsedMs:0,lastActionLabel:`車身已扶正（<35°），自動停止 SOS`,...M(r,`偵測車身扶正（<35°）：自動解除摩斯 SOS 求救`,`success`)}),{...r,outputs:ot(r,t)};if(t.tiltDeg>j.CRASH_TILT_THRESHOLD){if(r.crashTiltHoldMs+=n,r.crashTiltHoldMs>=j.CRASH_HOLD_MS)return r={...r,systemState:`CRASH_SOS`,stateElapsedMs:0,turnSignal:`OFF`,lastActionLabel:`摔車求救！發送摩斯密碼 SOS (... --- ...)`,...M(r,`偵測傾角 >65° 滿 5 秒：啟動全車燈＋蜂鳴器 SOS 求救！`,`alert`)},{...r,outputs:ot(r,t)}}else r.crashTiltHoldMs=0;if(r.turnSignal===`HAZARD`)r.turnElapsedMs+=n;else if(r.turnSignal===`LEFT`||r.turnSignal===`RIGHT`){r.turnElapsedMs+=n;let e=t.yawRateDegPerSec*t.gyroZSign,i=r.turnSignal===`LEFT`?1:-1,a=e*n/1e3;if(a*i>0&&(r.turnAccumulatedYawDeg+=Math.abs(a)),r.turnAccumulatedYawDeg>=j.TURN_AUTO_CANCEL_DEG&&(r.turnPeakReached=!0),r.turnPeakReached){if(Math.abs(e)<=j.TURN_STRAIGHT_RATE_DEG_S){if(r.turnStraightHoldMs+=n,r.turnStraightHoldMs>=j.TURN_STRAIGHT_HOLD_MS){let e=r.turnSignal===`LEFT`?`左`:`右`;r={...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`${e}轉彎 >55° 回正滿 0.8s，自動關燈`,...M(r,`陀螺儀偵測${e}轉 >55° 並回正滿 0.8 秒：自動關閉方向燈`,`success`)}}}else r.turnStraightHoldMs=0}r.turnSignal!==`OFF`&&r.turnElapsedMs>=j.TURN_FAILSAFE_MS&&(r={...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`方向燈逾 120 秒保底自動關閉`,...M(r,`停等紅燈逾 120 秒保底計時到達：自動關閉方向燈`,`info`)})}return t.isMoving||t.leftBrake||t.rightBrake||Math.abs(t.yawRateDegPerSec)>3||t.decelMps2>.3?r.idleElapsedMs=0:(r.idleElapsedMs+=n,r.idleElapsedMs>=j.IDLE_SLEEP_MS&&(r={...r,systemState:`IDLE_SLEEP`,stateElapsedMs:0,turnSignal:`OFF`,rtcZeroSaved:!0,lastActionLabel:`靜止滿 5 分鐘：已自動關閉 BLE 與尾燈，進入省電深睡`,...M(r,`靜止滿 5 分鐘：已關閉 BLE 射頻與尾燈並寫入 RTC 零點，進入省電深睡（牽車即秒醒重連）`,`info`)})),{...r,outputs:ot(r,t)}}var lt={edition:`v2.6.0-ble`,gyroZSign:1,ldrOnThreshold:2400,ldrOffThreshold:1800,turnCancelDeg:55,essDecelMps2:3.5,crashTiltDeg:65,idleSleepMin:5,alarmMotionThr:2,pairingPin:Pe};function ut(e){let t=e.gyroZSign===1?`1.0`:`-1.0`,n=e.idleSleepMin*6e4,r=e.alarmMotionThr??2,i=Fe(e.pairingPin),a=`// ============================================================================
// 腳踏車智慧車燈系統 ${e.edition===`v2.6.0-ble`?`v2.6.5-BLE (BLE MTU 128 / 配對碼驗證 / 防盜不斷開 BLE 與手機即時警報 / 多星系 GNSS)`:`v2.5.1`}
// 功能：方向燈回正自動關 / 雙黃燈 / 光敏+手動尾燈&照地燈 / 雙霍爾煞車+ESS急煞爆閃
//       MPU6050熱插拔重連 / 深度休眠防盜 / 5分鐘忘關機深睡秒醒 / 開機自檢 / 摔車摩斯SOS
// ============================================================================
#include <Wire.h>
#include <Adafruit_MPU6050.h>
#include <Adafruit_Sensor.h>
#include <math.h>
#include "esp_sleep.h"
#include "driver/rtc_io.h"${e.edition===`v2.6.0-ble`?`
#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>
#include <BLE2902.h>
#include <sys/time.h>`:``}`,o=`

// ================= 1. 腳位定義 =================
const int PIN_SDA         = 21; // MPU6050 SDA
const int PIN_SCL         = 22; // MPU6050 SCL
const int PIN_MPU_INT     = 34; // MPU6050 INT 喚醒腳 (防盜 ＋ 牽車秒醒共用)
const int PIN_LIGHT_AO    = 35; // 4 針光敏模組 AO (DO 空接)
const int PIN_BTN_LEFT    = 32; // 左按鈕 (單獨長按 2 秒：啟動防盜深度休眠)
const int PIN_BTN_RIGHT   = 33; // 右按鈕 (單獨長按 1.2 秒：切換尾燈 自動/開/關)
const int PIN_BUZZER_MOS  = 25; // MOS #4：5V 蜂鳴器（DC+ 共用 +5V 匯流排）
const int PIN_LED_LEFT    = 26; // MOS #1：左方向燈
const int PIN_LED_RIGHT   = 27; // MOS #2：右方向燈
const int PIN_BTN_BRAKE_L = 14; // 左煞車 3144 霍爾 DO
const int PIN_BTN_BRAKE_R = 19; // 右煞車 3144 霍爾 DO
const int PIN_LED_BRAKE   = 18; // MOS #3：車尾紅燈＋白光照地燈 (尾燈30% / 煞車100% / 急煞爆閃)

// ================= 2. 參數微調區 =================
const bool  BUZZER_ACTIVE_LOW        = false;
const float GYRO_Z_SIGN              = ${t};`,s=e.edition===`v2.6.0-ble`?`

// ================= 2B. BLE Android 伴侶、配對碼驗證與防盜不斷線設定 =================
#define BLE_DEVICE_NAME       "ESP32_BikeLight_v26"
#define BLE_SERVICE_UUID      "${Ne.SERVICE}"
#define BLE_CHAR_TELEMETRY    "${Ne.CHAR_TELEMETRY_NOTIFY}"
#define BLE_CHAR_PHONE_SYNC   "${Ne.CHAR_PHONE_SYNC_WRITE}"
#define BLE_CHAR_COMMAND      "${Ne.CHAR_COMMAND_WRITE}"

const char* BLE_PAIRING_PIN = "${i}"; // 4~8 碼配對碼：對不上僅維持連線、不傳輸任何資料

BLEServer*         pBleServer    = nullptr;
BLECharacteristic* pTelemetryChr = nullptr;
volatile bool bleConnected         = false;
volatile bool blePinVerified       = false; // 配對碼通過才傳送遙測與接受指令
volatile bool pendingCancelSos     = false;
volatile bool pendingRemoteArm     = false;
volatile bool pendingRemoteDisarm  = false;
float  phoneGpsSpeedKmh  = 0.0f;   // 來自 Android 多星系 GNSS 融合的即時時速 (km/h)
int    phoneGnssSats     = 0;      // 多星系 GNSS 參與定位之衛星顆數 (GPS/GLO/GAL/BDS/QZSS)
float  phoneGnssAccM     = 99.0f;  // 多星系 GNSS 水平定位精度 (±m)
bool   phoneTimeSynced   = false;  // 是否已同步手機 Unix 時間到 ESP32 RTC
unsigned long lastBleNotifyMs = 0;`:``,c=e.edition===`v2.6.0-ble`?`

// ================= v2.6.5 BLE 防盜不斷線 (可從手機遠端開啟/關閉與推播警報) ＆ 配對碼驗證閘門 =================
float getTiltAngleDeg();

void pushBleTelemetryNow() {
  if (!bleConnected || !blePinVerified || pTelemetryChr == nullptr) return;
  char pkt[96];
  if (theftBleState != THEFT_OFF) {
    const char* almStr = (theftBleState == THEFT_ALARM) ? "ALARM"
      : (theftBleState == THEFT_GRACE) ? "GRACE" : "ARMED";
    snprintf(pkt, sizeof(pkt), "T=OFF;ALM=%s;B=0;S=0;M=OFF;A=%.0f;L=%d;P=86;AUTH=1",
      almStr, getTiltAngleDeg(), currentDarkness);
  } else {
    const char* tStr = (currentState == HAZARD) ? "HAZ"
      : (currentState == LEFT_WAIT || currentState == LEFT_TURNING) ? "L"
      : (currentState == RIGHT_WAIT || currentState == RIGHT_TURNING) ? "R" : "OFF";
    int bLvl = (isBraking && essActive) ? 2 : (isBraking ? 1 : 0);
    const char* mStr = (tailMode == TAIL_FORCE_ON) ? "ON" : (tailMode == TAIL_FORCE_OFF ? "OFF" : "AUTO");
    snprintf(pkt, sizeof(pkt), "T=%s;ALM=OFF;B=%d;S=%d;M=%s;A=%.0f;L=%d;P=86;AUTH=1",
      tStr, bLvl, crashSosActive ? 1 : 0, mStr, getTiltAngleDeg(), currentDarkness);
  }
  pTelemetryChr->setValue((uint8_t*)pkt, strlen(pkt));
  pTelemetryChr->notify();
  lastBleNotifyMs = millis();
}

void armBleTheftMode(bool withExitDelay) {
  stopCrashSos();
  turnOffSignal();
  analogWrite(PIN_LED_BRAKE, 0);
  setBuzzer(false);

  if (withExitDelay) {
    Serial.println("🔒 3 秒後進入【BLE 防盜警戒】（不斷開藍牙，可隨時由手機關閉或雙鍵解除）...");
    for (int i = 0; i < 3; i++) {
      if (pendingRemoteDisarm) {
        pendingRemoteDisarm = false;
        digitalWrite(PIN_LED_LEFT, LOW); digitalWrite(PIN_LED_RIGHT, LOW);
        setBuzzer(false);
        updateBrakeTailLed();
        Serial.println("🔓 倒數期間收到手機關閉防盜指令，已取消上鎖");
        pushBleTelemetryNow();
        return;
      }
      digitalWrite(PIN_LED_LEFT, HIGH); digitalWrite(PIN_LED_RIGHT, HIGH);
      setBuzzer(true); delay(60); setBuzzer(false); delay(190);
      digitalWrite(PIN_LED_LEFT, LOW);  digitalWrite(PIN_LED_RIGHT, LOW);
      for (int s = 0; s < 15; s++) {
        if (pendingRemoteDisarm) break;
        delay(50);
      }
    }
    if (pendingRemoteDisarm) {
      pendingRemoteDisarm = false;
      updateBrakeTailLed();
      Serial.println("🔓 倒數結束前收到手機關閉防盜指令，已取消上鎖");
      pushBleTelemetryNow();
      return;
    }
    while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
    delay(150);
  }

  theftBleState   = THEFT_ARMED;
  theftStateTimer = millis();
  theftFlashOn    = false;
  theftBeaconOn   = false;
  lastTheftFlash  = millis();
  Serial.println("🛡️ 已進入【BLE 防盜警戒】！BLE 保持連線，尾燈每 5 秒以 10% 亮度閃一下，可由手機關閉防盜");
  pushBleTelemetryNow();
}

void disarmBleTheftMode(const char* source) {
  bool wasArmed = (theftBleState != THEFT_OFF);
  theftBleState = THEFT_OFF;
  theftFlashOn  = false;
  theftBeaconOn = false;
  digitalWrite(PIN_LED_LEFT,  LOW);
  digitalWrite(PIN_LED_RIGHT, LOW);
  setBuzzer(false);
  updateBrakeTailLed();
  lastActivityTime = millis();
  if (wasArmed) {
    Serial.print("🔓 防盜已解除（來源：");
    Serial.print(source);
    Serial.println("）");
    beepCount(2, 60, 60);
  }
  pushBleTelemetryNow();
}

bool verifyBlePin(const String& candidate) {
  size_t expectedLen = strlen(BLE_PAIRING_PIN);
  if (candidate.length() != expectedLen) return false;
  uint8_t diff = 0;
  for (size_t i = 0; i < expectedLen; i++) {
    diff |= (uint8_t)(candidate[i] ^ BLE_PAIRING_PIN[i]);
  }
  return diff == 0;
}

// ================= BLE GATT 回呼與初始化 (放在 enum/struct 與輔助函式之後以相容 Arduino 前處理器) =================
class BikeBleServerCb : public BLEServerCallbacks {
  void onConnect(BLEServer* s) override {
    bleConnected   = true;
    blePinVerified = false; // 剛連線先鎖定資料傳輸，等待手機送出 PIN=<配對碼>
    Serial.println("📱 BLE 裝置已連線（等待配對碼驗證，未驗證前不傳資料）");
  }
  void onDisconnect(BLEServer* s) override {
    bleConnected   = false;
    blePinVerified = false;
    Serial.println("📱 BLE 已斷線，重新開啟廣播等待重連");
    BLEDevice::startAdvertising();
  }
};

class PhoneSyncCb : public BLECharacteristicCallbacks {
  void onWrite(BLECharacteristic* ch) override {
    if (!blePinVerified) return; // 配對碼不符：僅連線不接收/不傳送任何資料
    // 接收格式：EPOCH=1765712800;SPD=24.6;SAT=26;ACC=1.8;ACK=0 (向下相容舊格式)
    String val = ch->getValue().c_str();
    int epIdx  = val.indexOf("EPOCH=");
    int spIdx  = val.indexOf("SPD=");
    int satIdx = val.indexOf("SAT=");
    int accIdx = val.indexOf("ACC=");
    int akIdx  = val.indexOf("ACK=");
    if (epIdx >= 0) {
      long epoch = val.substring(epIdx + 6).toInt();
      if (epoch > 1700000000L) {
        struct timeval tv;
        tv.tv_sec = epoch;
        tv.tv_usec = 0;
        settimeofday(&tv, nullptr);
        phoneTimeSynced = true;
      }
    }
    if (spIdx >= 0)  phoneGpsSpeedKmh = val.substring(spIdx + 4).toFloat();
    if (satIdx >= 0) phoneGnssSats    = val.substring(satIdx + 4).toInt();
    if (accIdx >= 0) phoneGnssAccM    = val.substring(accIdx + 4).toFloat();
    if (akIdx >= 0 && val.substring(akIdx + 4).toInt() == 1) pendingCancelSos = true;
  }
};

class BikeCmdCb : public BLECharacteristicCallbacks {
  void onWrite(BLECharacteristic* ch) override {
    String cmd = ch->getValue().c_str();
    cmd.trim();
    if (cmd.startsWith("PIN=")) {
      if (verifyBlePin(cmd.substring(4))) {
        blePinVerified = true;
        Serial.println("🔐 BLE 配對碼驗證通過，開始雙向傳輸車燈與 GNSS 資料");
      } else {
        blePinVerified = false;
        Serial.println("⛔ BLE 配對碼錯誤：維持連線但拒絕傳輸任何資料");
      }
      return;
    }
    if (!blePinVerified) {
      Serial.println("⛔ 未通過配對碼驗證，已忽略控制指令");
      return;
    }
    if (cmd == "CANCEL_SOS") {
      pendingCancelSos = true;
    } else if (cmd == "DISARM_THEFT" || cmd == "UNLOCK_ALARM") {
      pendingRemoteDisarm = true;
    } else if (cmd == "ARM_THEFT") {
      pendingRemoteArm = true;
    }
  }
};

void initBikeBle() {
  BLEDevice::init(BLE_DEVICE_NAME);
  BLEDevice::setMTU(128); // v2.6.5: 擴大 ATT MTU 至 128 bytes，避免防盜狀態 ALM= 被預設 20 bytes 截斷
  pBleServer = BLEDevice::createServer();
  pBleServer->setCallbacks(new BikeBleServerCb());
  BLEService* svc = pBleServer->createService(BLE_SERVICE_UUID);
  pTelemetryChr = svc->createCharacteristic(
    BLE_CHAR_TELEMETRY, BLECharacteristic::PROPERTY_READ | BLECharacteristic::PROPERTY_NOTIFY
  );
  pTelemetryChr->addDescriptor(new BLE2902());

  BLECharacteristic* syncChr = svc->createCharacteristic(
    BLE_CHAR_PHONE_SYNC, BLECharacteristic::PROPERTY_WRITE | BLECharacteristic::PROPERTY_WRITE_NR
  );
  syncChr->setCallbacks(new PhoneSyncCb());

  BLECharacteristic* cmdChr = svc->createCharacteristic(
    BLE_CHAR_COMMAND, BLECharacteristic::PROPERTY_WRITE | BLECharacteristic::PROPERTY_WRITE_NR
  );
  cmdChr->setCallbacks(new BikeCmdCb());

  svc->start();
  BLEAdvertising* adv = BLEDevice::getAdvertising();
  adv->addServiceUUID(BLE_SERVICE_UUID);
  adv->setScanResponse(true);
  BLEDevice::startAdvertising();
  Serial.println("📡 BLE GATT 廣播啟動完成（ESP32_BikeLight_v26 · MTU 128 · 需配對碼驗證）");
}`:``;return a+o+s+`

// --- 【v2.5.1 更新】摔車倒地摩斯密碼 SOS (... --- ...) 設定 ---
const float         CRASH_TILT_DEG   = ${e.crashTiltDeg.toFixed(1)};   // 車身傾倒超過 ${e.crashTiltDeg.toFixed(0)} 度視為倒地
const float         UPRIGHT_TILT_DEG = 35.0;   // 車身扶正小於 35 度自動解除 SOS
const unsigned long CRASH_HOLD_MS    = 5000;   // 倒地持續 5 秒觸發 SOS 求救
// 摩斯密碼 SOS (... --- ...) 18 步時間表 (偶數步=亮燈+響，奇數步=滅燈+靜音)
const uint16_t SOS_PATTERN_MS[18] = {
  120, 120, 120, 120, 120, 280, // S (...) 三短音
  360, 120, 360, 120, 360, 280, // O (---) 三長音
  120, 120, 120, 120, 120, 700  // S (...) 三短音 ＋ 循環停頓
};

// --- 忘關機自動深睡 ＋ 牽車秒醒設定 ---
const unsigned long IDLE_SLEEP_MS    = ${n}; // 靜止 ${e.idleSleepMin} 分鐘自動進省電深睡
const float IDLE_MOTION_GYRO_TH      = 4.0;

// --- 深度休眠防盜設定 (MPU6050 INT -> GPIO 34) ---
const unsigned long ARM_HOLD_MS            = 2000;   // 長按左鍵 2 秒進入防盜警戒
const uint8_t       ALARM_MOTION_THR       = ${r};      // 喚醒晃動靈敏度 (1最敏，建議 2~4)
const uint8_t       ALARM_MOTION_DUR       = 2;
const unsigned long ALARM_GRACE_MS         = 3000;   // 動車喚醒後 3 秒緩衝 (雙鍵或手機解除)
const unsigned long ALARM_SIREN_MS         = 15000;  // 未解除則狂叫爆閃 15 秒後再回警戒
const unsigned long THEFT_BEACON_PERIOD_MS = 5000;   // 防盜警戒時每 5 秒閃一下尾燈
const unsigned long THEFT_BEACON_ON_MS     = 200;    // 防盜尾燈提示單次亮燈 200ms
const uint8_t       PWM_THEFT_BEACON       = 26;     // 防盜 5 秒尾燈提示亮度 10% (255 × 10%)

// --- 尾燈與照地燈設定 (手動長按右鍵 ＋ 光敏 AO 數值雙門檻) ---
const bool          LIGHT_DARK_IS_HIGH = true;
const int           DARK_ENTER_TH      = ${e.ldrOnThreshold};
const int           DARK_EXIT_TH       = ${e.ldrOffThreshold};
const unsigned long LIGHT_HOLD_MS      = 5000;
const uint8_t       PWM_TAIL           = 75;   // 尾燈與照地燈約 30% 亮度
const unsigned long TAIL_HOLD_MS       = 1200; // 長按右鍵 1.2 秒切換尾燈模式

// --- 雙邊 3144 霍爾煞車 ＋ ESS 急煞爆閃設定 ---
const bool  BRAKE_SWITCH_ACTIVE_LOW    = true; // 平常離開、捏靠近亮燈 = true
const bool  BRAKE_USE_X_AXIS           = true;
const float BRAKE_AXIS_SIGN            = 1.0;
const float HARD_BRAKE_THRESHOLD       = ${e.essDecelMps2.toFixed(1)};  // 急煞門檻 (m/s²)
const unsigned long HARD_BRAKE_HOLD_MS = 100;
const unsigned long ESS_MIN_FLASH_MS   = 1500;
const unsigned long ESS_BLINK_MS       = 80;

// --- 方向燈與雙黃燈設定 ---
const unsigned long HAZARD_HOLD_MS     = 400;
const bool          HAZARD_BUZZER      = false;
const float GYRO_DEADZONE              = 2.0;
const float START_TURN_ANGLE           = 40.0;
const float FINISH_TURN_ANGLE          = ${e.turnCancelDeg.toFixed(1)};
const float STRAIGHT_RATE              = 10.0;
const unsigned long STRAIGHT_HOLD_MS   = 800;
const unsigned long MAX_SIGNAL_MS      = 120000; // 120 秒保底關閉
const unsigned long BLINK_INTERVAL_MS  = 400;
const unsigned long BUZZER_BEEP_MS     = 45; // 方向燈同步短音提示 (5V 有源蜂鳴器清脆「滴」聲)

// ================= 3. 系統變數 (RTC 記憶區深度休眠不遺失) =================
enum SleepType { SLEEP_NONE, SLEEP_THEFT, SLEEP_IDLE };
RTC_DATA_ATTR SleepType lastSleepType = SLEEP_NONE;
RTC_DATA_ATTR bool  hasSavedOffset    = false;
RTC_DATA_ATTR float savedGxOffset     = 0.0;
RTC_DATA_ATTR float savedGzOffset     = 0.0;
RTC_DATA_ATTR float savedUpAx         = 0.0;
RTC_DATA_ATTR float savedUpAy         = 0.0;
RTC_DATA_ATTR float savedUpAz         = 9.8;

Adafruit_MPU6050 mpu;
bool mpuOnline = false;

enum TurnState { OFF, LEFT_WAIT, LEFT_TURNING, RIGHT_WAIT, RIGHT_TURNING, HAZARD };
TurnState currentState = OFF;

enum TailMode { TAIL_AUTO, TAIL_FORCE_ON, TAIL_FORCE_OFF };
TailMode tailMode = TAIL_AUTO;${e.edition===`v2.6.0-ble`?`

enum TheftBleState { THEFT_OFF, THEFT_ARMED, THEFT_GRACE, THEFT_ALARM };
TheftBleState theftBleState = THEFT_OFF;
bool          theftFlashOn  = false;
bool          theftBeaconOn = false;
unsigned long theftStateTimer = 0;
unsigned long lastTheftFlash  = 0;`:``}

float gx_offset = 0, gz_offset = 0, turnAngle = 0;
float upAx = 0, upAy = 0, upAz = 9.8; // 立車時的 3D 重力基準向量
float fAx = 0, fAy = 0, fAz = 9.8;    // 低通濾波後的三軸加速度

// 摔車倒地摩斯密碼 SOS 狀態
bool    crashSosActive = false;
bool    crashFlashOn   = false;
uint8_t sosStep        = 0;
unsigned long crashTiltTimer = 0;
unsigned long lastCrashBlink = 0;

bool isDark = false;
int currentDarkness = 0;
unsigned long lastLightRead = 0, lightChangeTimer = 0;

float accelBaseline = 0, filteredAccel = 0;
bool isBraking = false, essActive = false, essLedOn = false;
unsigned long hardBrakeTimer = 0, essEndTime = 0, lastEssBlink = 0;

unsigned long lastActivityTime = 0;
unsigned long lastSensorTime = 0, lastHealthCheck = 0, straightTimer = 0;
unsigned long signalStartTime = 0, lastBlinkTime = 0, buzzerStartTime = 0;
unsigned long lastPrintTime = 0, bothHoldTimer = 0, leftHoldTimer = 0, rightHoldTimer = 0;
unsigned long ignorePressUntil = 0;

bool ledOn = false, buzzerActive = false;
bool bothTriggered = false, leftLongTriggered = false, rightLongTriggered = false;

struct Button {
  int pin;
  bool lastReading;
  bool stableState;
  unsigned long lastDebounceTime;
};
Button btnLeft   = {PIN_BTN_LEFT,    HIGH, HIGH, 0};
Button btnRight  = {PIN_BTN_RIGHT,   HIGH, HIGH, 0};
Button btnBrakeL = {PIN_BTN_BRAKE_L, HIGH, HIGH, 0};
Button btnBrakeR = {PIN_BTN_BRAKE_R, HIGH, HIGH, 0};

// ================= 輔助函式 =================
void setBuzzer(bool on) { digitalWrite(PIN_BUZZER_MOS, BUZZER_ACTIVE_LOW ? !on : on); }

void triggerShortBeep() {
  setBuzzer(true); buzzerActive = true; buzzerStartTime = millis();
}

void beepCount(int n, int onMs = 35, int offMs = 70) {
  buzzerActive = false;
  for (int i = 0; i < n; i++) {
    setBuzzer(true); delay(onMs); setBuzzer(false);
    if (i < n - 1) delay(offMs);
  }
}

int readDarkness() {
  int raw = analogRead(PIN_LIGHT_AO);
  return LIGHT_DARK_IS_HIGH ? raw : (4095 - raw);
}

bool isTailLightOn() {
  if (tailMode == TAIL_FORCE_ON)  return true;
  if (tailMode == TAIL_FORCE_OFF) return false;
  return isDark;
}

void updateBrakeTailLed() {
  if (crashSosActive) {
    analogWrite(PIN_LED_BRAKE, crashFlashOn ? 255 : 0);
  } else if (isBraking) {
    analogWrite(PIN_LED_BRAKE, (essActive && mpuOnline) ? (essLedOn ? 255 : 0) : 255);
  } else {
    analogWrite(PIN_LED_BRAKE, isTailLightOn() ? PWM_TAIL : 0);
  }
}

// 開機三燈迎賓掃描自檢 (左 ➔ 中紅白 ➔ 右 ➔ 全閃)
void welcomeSweep() {
  Serial.println("✨ 執行開機三燈迎賓自檢掃描...");
  digitalWrite(PIN_LED_LEFT,  LOW);
  digitalWrite(PIN_LED_RIGHT, LOW);
  analogWrite(PIN_LED_BRAKE,  0);
  delay(80);

  digitalWrite(PIN_LED_LEFT, HIGH);
  setBuzzer(true); delay(25); setBuzzer(false);
  delay(100);
  digitalWrite(PIN_LED_LEFT, LOW);

  analogWrite(PIN_LED_BRAKE, 255);
  delay(125);
  analogWrite(PIN_LED_BRAKE, 0);

  digitalWrite(PIN_LED_RIGHT, HIGH);
  setBuzzer(true); delay(25); setBuzzer(false);
  delay(100);
  digitalWrite(PIN_LED_RIGHT, LOW);
  delay(70);

  digitalWrite(PIN_LED_LEFT,  HIGH);
  digitalWrite(PIN_LED_RIGHT, HIGH);
  analogWrite(PIN_LED_BRAKE,  255);
  setBuzzer(true); delay(40); setBuzzer(false);
  delay(80);

  digitalWrite(PIN_LED_LEFT,  LOW);
  digitalWrite(PIN_LED_RIGHT, LOW);
  updateBrakeTailLed();
}

void startCrashSos() {
  crashSosActive = true;
  sosStep        = 0;
  crashFlashOn   = true; // 第 0 步為亮燈＋響蜂鳴器
  lastCrashBlink = millis();
  digitalWrite(PIN_LED_LEFT,  HIGH);
  digitalWrite(PIN_LED_RIGHT, HIGH);
  updateBrakeTailLed();
  setBuzzer(true);
  Serial.println("🆘 偵測到車輛倒地超過 5 秒！啟動摩斯密碼 SOS (... --- ...) 求救！");
}

void stopCrashSos() {
  if (!crashSosActive) return;
  crashSosActive = false;
  crashTiltTimer = 0;
  sosStep        = 0;
  setBuzzer(false);
  digitalWrite(PIN_LED_LEFT,  LOW);
  digitalWrite(PIN_LED_RIGHT, LOW);
  updateBrakeTailLed();
  Serial.println("✅ 車身已扶正或手動取消，解除 SOS 求救！");
}

void cycleTailMode() {
  if (tailMode == TAIL_AUTO) {
    tailMode = TAIL_FORCE_ON; Serial.println("🔴 尾燈 -> 【手動開】");
    updateBrakeTailLed(); beepCount(2);
  } else if (tailMode == TAIL_FORCE_ON) {
    tailMode = TAIL_FORCE_OFF; Serial.println("⚫ 尾燈 -> 【手動關】");
    updateBrakeTailLed(); beepCount(3);
  } else {
    tailMode = TAIL_AUTO; Serial.println("🌙 尾燈 -> 【光敏自動】");
    updateBrakeTailLed(); beepCount(1);
  }
}

float getForwardAccel(sensors_event_t &a) {
  return BRAKE_USE_X_AXIS ? a.acceleration.x : a.acceleration.y;
}

void turnOffSignal() {
  currentState = OFF; turnAngle = 0; straightTimer = 0;
  ledOn = false; buzzerActive = false;
  digitalWrite(PIN_LED_LEFT, LOW); digitalWrite(PIN_LED_RIGHT, LOW);
  setBuzzer(false);
  Serial.println(">>> 方向燈關閉");
}${c}

void startSignal(bool isLeft) {
  currentState = isLeft ? LEFT_WAIT : RIGHT_WAIT;
  turnAngle = 0; straightTimer = 0;
  signalStartTime = millis(); lastBlinkTime = millis(); ledOn = true;
  digitalWrite(PIN_LED_LEFT,  isLeft ? HIGH : LOW);
  digitalWrite(PIN_LED_RIGHT, isLeft ? LOW  : HIGH);
  triggerShortBeep();
  Serial.println(isLeft ? ">>> 開啟【左】方向燈" : ">>> 開啟【右】方向燈");
}

void startHazard() {
  currentState = HAZARD; turnAngle = 0; straightTimer = 0;
  buzzerActive = false; leftLongTriggered = true; rightLongTriggered = true; ledOn = true;
  digitalWrite(PIN_LED_LEFT, HIGH); digitalWrite(PIN_LED_RIGHT, HIGH);
  beepCount(2); lastBlinkTime = millis();
  Serial.println(">>> ⚠️ 開啟【雙黃警示燈】");
}

bool updateButton(Button &btn, unsigned long debounceMs = 40) {
  bool reading = digitalRead(btn.pin);
  if (reading != btn.lastReading) btn.lastDebounceTime = millis();
  btn.lastReading = reading;
  if ((millis() - btn.lastDebounceTime) > debounceMs) {
    if (reading != btn.stableState) {
      btn.stableState = reading;
      if (btn.stableState == LOW) return true;
    }
  }
  return false;
}

bool isMpuHealthy() {
  Wire.beginTransmission(0x68); Wire.write(0x6B);
  if (Wire.endTransmission(false) != 0) return false;
  if (Wire.requestFrom((uint8_t)0x68, (uint8_t)1) != 1) return false;
  return !(Wire.read() & 0x40);
}

// 計算車身相對於立車基準的 3D 傾角 (0~180度，不受安裝角度影響)
float getTiltAngleDeg() {
  float magNow = sqrt(fAx * fAx + fAy * fAy + fAz * fAz);
  float magUp  = sqrt(upAx * upAx + upAy * upAy + upAz * upAz);
  if (magNow < 2.0 || magUp < 2.0) return 0.0;
  float cosVal = (fAx * upAx + fAy * upAy + fAz * upAz) / (magNow * magUp);
  if (cosVal > 1.0)  cosVal = 1.0;
  if (cosVal < -1.0) cosVal = -1.0;
  return acos(cosVal) * 57.29578;
}

void calibrateMPU() {
  Serial.println("正在校正 MPU6050...");
  digitalWrite(PIN_LED_LEFT, HIGH); digitalWrite(PIN_LED_RIGHT, HIGH);
  float sumGx = 0, sumGz = 0, sumAcc = 0, maxAbsGz = 0;
  float sumAx = 0, sumAy = 0, sumAz = 0;
  sensors_event_t a, g, temp;
  for (int i = 0; i < 200; i++) {
    mpu.getEvent(&a, &g, &temp);
    float gx = g.gyro.x * 57.29578;
    float gz = g.gyro.z * 57.29578;
    if (abs(gz) > maxAbsGz) maxAbsGz = abs(gz);
    sumGx += gx; sumGz += gz; sumAcc += getForwardAccel(a);
    sumAx += a.acceleration.x; sumAy += a.acceleration.y; sumAz += a.acceleration.z;
    delay(5);
  }
  if (maxAbsGz < 15.0 || !hasSavedOffset) {
    gx_offset = sumGx / 200.0; gz_offset = sumGz / 200.0;
    upAx = sumAx / 200.0; upAy = sumAy / 200.0; upAz = sumAz / 200.0;
    savedGxOffset = gx_offset; savedGzOffset = gz_offset;
    savedUpAx = upAx; savedUpAy = upAy; savedUpAz = upAz;
    hasSavedOffset = true;
    Serial.println("MPU6050 靜止校正完成！");
  } else {
    gx_offset = savedGxOffset; gz_offset = savedGzOffset;
    upAx = savedUpAx; upAy = savedUpAy; upAz = savedUpAz;
    Serial.println("⚡ 偵測牽車移動中，自動沿用上次靜止基準！");
  }
  fAx = upAx; fAy = upAy; fAz = upAz;
  accelBaseline = sumAcc / 200.0; filteredAccel = accelBaseline;
  digitalWrite(PIN_LED_LEFT, LOW); digitalWrite(PIN_LED_RIGHT, LOW);

  welcomeSweep(); // 校正完成執行迎賓掃描自檢
}

bool initAndCalibrateMPU() {
  Wire.end(); delay(30); Wire.begin(PIN_SDA, PIN_SCL);
  if (!mpu.begin()) return false;
  mpu.enableCycle(false);
  mpu.setGyroStandby(false, false, false);
  mpu.setTemperatureStandby(false);
  mpu.setMotionInterrupt(false);
  mpu.setHighPassFilter(MPU6050_HIGHPASS_DISABLE);
  mpu.setAccelerometerRange(MPU6050_RANGE_4_G);
  mpu.setGyroRange(MPU6050_RANGE_500_DEG);
  mpu.setFilterBandwidth(MPU6050_BAND_21_HZ);
  delay(200);
  calibrateMPU();
  turnAngle = 0; straightTimer = 0; essActive = false; hardBrakeTimer = 0;
  crashSosActive = false; crashTiltTimer = 0;
  lastSensorTime = millis();
  return true;
}

// ================= 深度休眠核心 (防盜休眠 ＆ 靜止自動深睡) =================
void enterDeepSleepMode(SleepType mode, bool withExitDelay) {
  stopCrashSos();
  turnOffSignal();
  analogWrite(PIN_LED_BRAKE, 0);

  Wire.begin(PIN_SDA, PIN_SCL);
  if (!mpu.begin()) {
    Serial.println("❌ 找不到 MPU6050，取消進入深睡！");
    beepCount(4, 50, 50);
    return;
  }

  if (mode == SLEEP_THEFT && withExitDelay) {
    Serial.println("🔒 3 秒後進入【深度休眠防盜】，請放開車子...");
    for (int i = 0; i < 3; i++) {
      digitalWrite(PIN_LED_LEFT, HIGH); digitalWrite(PIN_LED_RIGHT, HIGH);
      setBuzzer(true); delay(60); setBuzzer(false); delay(190);
      digitalWrite(PIN_LED_LEFT, LOW);  digitalWrite(PIN_LED_RIGHT, LOW);
      delay(750);
    }
    while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
    delay(200);
  } else if (mode == SLEEP_IDLE) {
    Serial.println("😴 靜止滿 5 分鐘！自動關閉 BLE 與尾燈，進入【省電深睡】(下次牽車秒醒)");
    analogWrite(PIN_LED_BRAKE, 0);
    beepCount(1, 25, 0);
    delay(150);
  }

  mpu.setAccelerometerRange(MPU6050_RANGE_2_G);
  mpu.setHighPassFilter(MPU6050_HIGHPASS_0_63_HZ);
  mpu.setInterruptPinPolarity(false);
  mpu.setInterruptPinLatch(true);
  mpu.setMotionDetectionThreshold(ALARM_MOTION_THR);
  mpu.setMotionDetectionDuration(ALARM_MOTION_DUR);
  mpu.setMotionInterrupt(true);
  mpu.setGyroStandby(true, true, true);
  mpu.setTemperatureStandby(true);
  mpu.setCycleRate(MPU6050_CYCLE_20_HZ);
  mpu.enableCycle(true);
  delay(50);
  mpu.getMotionInterruptStatus();

  lastSleepType = mode;
  esp_sleep_enable_ext0_wakeup((gpio_num_t)PIN_MPU_INT, 1);

  esp_sleep_pd_config(ESP_PD_DOMAIN_RTC_PERIPH, ESP_PD_OPTION_ON);
  rtc_gpio_pullup_en((gpio_num_t)PIN_BTN_LEFT);  rtc_gpio_pulldown_dis((gpio_num_t)PIN_BTN_LEFT);
  rtc_gpio_pullup_en((gpio_num_t)PIN_BTN_RIGHT); rtc_gpio_pulldown_dis((gpio_num_t)PIN_BTN_RIGHT);
  uint64_t btnMask = (1ULL << PIN_BTN_LEFT) | (1ULL << PIN_BTN_RIGHT);
  esp_sleep_enable_ext1_wakeup(btnMask, ESP_EXT1_WAKEUP_ALL_LOW);

  ${e.edition===`v2.6.0-ble`?`bleConnected = false; blePinVerified = false;
  BLEDevice::getAdvertising()->stop();
  BLEDevice::deinit(false); // 5 分鐘深睡徹底關閉 BLE 射頻與尾燈確保極致省電
  `:``}Serial.flush();
  esp_deep_sleep_start();
}

void handleTheftWakeup() {
  Serial.println("🚨 偵測到動車！3 秒內雙鍵同按可解除防盜...");
  beepCount(2, 40, 60);

  unsigned long start = millis();
  while (millis() - start < ALARM_GRACE_MS) {
    if (digitalRead(PIN_BTN_LEFT) == LOW && digitalRead(PIN_BTN_RIGHT) == LOW) {
      lastSleepType = SLEEP_NONE;
      Serial.println("🔓 車主解鎖成功！");
      beepCount(2, 60, 60);
      while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
      return;
    }
    delay(20);
  }

  Serial.println("🚨🚨 防盜警報啟動！！");
  unsigned long alarmStart = millis();
  bool flashState = false;
  while (millis() - alarmStart < ALARM_SIREN_MS) {
    if (digitalRead(PIN_BTN_LEFT) == LOW && digitalRead(PIN_BTN_RIGHT) == LOW) {
      lastSleepType = SLEEP_NONE;
      digitalWrite(PIN_LED_LEFT, LOW); digitalWrite(PIN_LED_RIGHT, LOW);
      analogWrite(PIN_LED_BRAKE, 0); setBuzzer(false);
      Serial.println("🔓 車主解除警報！");
      beepCount(2, 60, 60);
      while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
      return;
    }
    flashState = !flashState;
    digitalWrite(PIN_LED_LEFT,  flashState ? HIGH : LOW);
    digitalWrite(PIN_LED_RIGHT, flashState ? HIGH : LOW);
    analogWrite(PIN_LED_BRAKE,  flashState ? 255  : 0);
    setBuzzer(flashState);
    delay(120);
  }

  enterDeepSleepMode(SLEEP_THEFT, false);
}

// ================= Setup =================
void setup() {
  Serial.begin(115200);
  Serial.println("=== 腳踏車智慧車燈系統 ${e.edition===`v2.6.0-ble`?`v2.6.5-BLE`:`v2.5.1`} ===");
  analogReadResolution(12);

  rtc_gpio_deinit((gpio_num_t)PIN_BTN_LEFT);
  rtc_gpio_deinit((gpio_num_t)PIN_BTN_RIGHT);
  rtc_gpio_deinit((gpio_num_t)PIN_MPU_INT);

  pinMode(PIN_MPU_INT,     INPUT);
  pinMode(PIN_LIGHT_AO,    INPUT);
  pinMode(PIN_BTN_LEFT,    INPUT_PULLUP);
  pinMode(PIN_BTN_RIGHT,   INPUT_PULLUP);
  pinMode(PIN_BTN_BRAKE_L, INPUT_PULLUP);
  pinMode(PIN_BTN_BRAKE_R, INPUT_PULLUP);
  pinMode(PIN_LED_LEFT,    OUTPUT);
  pinMode(PIN_LED_RIGHT,   OUTPUT);
  pinMode(PIN_LED_BRAKE,   OUTPUT);
  pinMode(PIN_BUZZER_MOS,  OUTPUT);

  digitalWrite(PIN_LED_LEFT, LOW); digitalWrite(PIN_LED_RIGHT, LOW);
  analogWrite(PIN_LED_BRAKE, 0); setBuzzer(false);

  esp_sleep_wakeup_cause_t reason = esp_sleep_get_wakeup_cause();
  if (lastSleepType == SLEEP_THEFT && reason == ESP_SLEEP_WAKEUP_EXT0) {
    handleTheftWakeup();
  } else if (lastSleepType == SLEEP_THEFT && reason == ESP_SLEEP_WAKEUP_EXT1) {
    lastSleepType = SLEEP_NONE;
    Serial.println("🔓 雙鍵喚醒解除防盜！");
    beepCount(2, 60, 60);
    while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
  } else if (lastSleepType == SLEEP_IDLE && (reason == ESP_SLEEP_WAKEUP_EXT0 || reason == ESP_SLEEP_WAKEUP_EXT1)) {
    lastSleepType = SLEEP_NONE;
    Serial.println("👋 牽車自動喚醒！歡迎回來騎車");
    while (digitalRead(PIN_BTN_LEFT) == LOW || digitalRead(PIN_BTN_RIGHT) == LOW) delay(20);
  } else {
    lastSleepType = SLEEP_NONE;
  }

  long lightSum = 0;
  for (int i = 0; i < 10; i++) { lightSum += readDarkness(); delay(5); }
  currentDarkness = lightSum / 10;
  isDark = (currentDarkness > DARK_ENTER_TH);
  updateBrakeTailLed();

  Wire.begin(PIN_SDA, PIN_SCL); delay(300);
  mpuOnline = initAndCalibrateMPU();
  if (!mpuOnline) {
    Serial.println("⚠️ 未偵測到 MPU6050！暫以純手動模式啟動");
    welcomeSweep();
  }
  ${e.edition===`v2.6.0-ble`?`initBikeBle(); // 啟動 BLE GATT 服務供 Android 懸浮儀表與摔車通報連線
  `:``}lastSensorTime = lastHealthCheck = lastLightRead = lastActivityTime = millis();
}

// ================= Loop =================
void loop() {
  unsigned long now = millis();${e.edition===`v2.6.0-ble`?`

  // 0. 處理來自手機 BLE 的遠端非阻塞指令 (已在 GATT 回呼完成配對碼驗證)
  if (pendingCancelSos) {
    pendingCancelSos = false;
    stopCrashSos();
  }
  if (pendingRemoteDisarm) {
    pendingRemoteDisarm = false;
    disarmBleTheftMode("手機 BLE 遠端");
  }
  if (pendingRemoteArm) {
    pendingRemoteArm = false;
    if (theftBleState == THEFT_OFF) armBleTheftMode(true);
  }`:``}

  // 0A. 每 200ms 讀光敏 (5 秒防路燈干擾)
  if (now - lastLightRead >= 200) {
    lastLightRead = now;
    currentDarkness = (currentDarkness * 3 + readDarkness()) / 4;
    if (!isDark) {
      if (currentDarkness > DARK_ENTER_TH) {
        if (lightChangeTimer == 0) lightChangeTimer = now;
        if (now - lightChangeTimer >= LIGHT_HOLD_MS) {
          isDark = true; lightChangeTimer = 0;
          if (tailMode == TAIL_AUTO) { Serial.println("🌙 天黑開尾燈＋照地燈"); updateBrakeTailLed(); }
        }
      } else lightChangeTimer = 0;
    } else {
      if (currentDarkness < DARK_EXIT_TH) {
        if (lightChangeTimer == 0) lightChangeTimer = now;
        if (now - lightChangeTimer >= LIGHT_HOLD_MS) {
          isDark = false; lightChangeTimer = 0;
          if (tailMode == TAIL_AUTO) { Serial.println("☀️ 天亮關尾燈＋照地燈"); updateBrakeTailLed(); }
        }
      } else lightChangeTimer = 0;
    }
  }

  // 0B. 每 500ms 檢查 MPU6050 熱插拔自動重連 ＋ 5分鐘忘關機自動深睡
  if (now - lastHealthCheck >= 500) {
    lastHealthCheck = now;
    if (mpuOnline) {
      if (!isMpuHealthy()) {
        mpuOnline = false; essActive = false; turnAngle = 0; straightTimer = 0; hardBrakeTimer = 0;
        stopCrashSos();
        updateBrakeTailLed();
        Serial.println("⚠️ MPU6050 斷線，暫轉手動模式...");
      } else if (currentState == OFF && !isBraking && !crashSosActive${e.edition===`v2.6.0-ble`?` && theftBleState == THEFT_OFF`:``} && (now - lastActivityTime >= IDLE_SLEEP_MS)) {
        enterDeepSleepMode(SLEEP_IDLE, false);
      }
    } else {
      Wire.end(); Wire.begin(PIN_SDA, PIN_SCL);
      Wire.beginTransmission(0x68);
      if (Wire.endTransmission() == 0) {
        delay(250);
        if (initAndCalibrateMPU()) {
          mpuOnline = true;
          lastActivityTime = millis();
          Serial.println("✅ MPU6050 自動重連完成！");
        }
      }
    }
  }

  // 1. 按鈕與雙霍爾煞車更新
  bool leftPressed  = updateButton(btnLeft,  40);
  bool rightPressed = updateButton(btnRight, 40);
  updateButton(btnBrakeL, 20);
  updateButton(btnBrakeR, 20);${e.edition===`v2.6.0-ble`?`

  // 1A. 若處於【BLE 防盜警戒 / 緩衝 / 警報】模式：保持 BLE 連線，不執行一般燈號操作
  if (theftBleState != THEFT_OFF) {
    // 實體雙鍵同按立即解除防盜（與手機遠端 DISARM_THEFT 並行）
    if (btnLeft.stableState == LOW && btnRight.stableState == LOW) {
      disarmBleTheftMode("實體雙鍵");
      bothTriggered = true;
      ignorePressUntil = now + 500;
      return;
    }

    // 警戒待命期：尾燈每 5 秒以 10% 亮度閃一下警示 (200ms)，同時監測 MPU6050 晃動觸發 3 秒緩衝
    if (theftBleState == THEFT_ARMED) {
      bool beaconOn = ((now - theftStateTimer) % THEFT_BEACON_PERIOD_MS) < THEFT_BEACON_ON_MS;
      if (beaconOn != theftBeaconOn) {
        theftBeaconOn = beaconOn;
        analogWrite(PIN_LED_BRAKE, beaconOn ? PWM_THEFT_BEACON : 0);
      }
      if (mpuOnline && (now - lastSensorTime >= 50)) {
        lastSensorTime = now;
        sensors_event_t a, g, temp;
        mpu.getEvent(&a, &g, &temp);
        float gx = (g.gyro.x * 57.29578) - gx_offset;
        float gz = ((g.gyro.z * 57.29578) - gz_offset) * GYRO_Z_SIGN;
        float rawAccel = getForwardAccel(a);
        if (abs(gx) > 12.0 || abs(gz) > 12.0 || abs(rawAccel - accelBaseline) > 1.8) {
          theftBleState   = THEFT_GRACE;
          theftStateTimer = now;
          theftBeaconOn   = false;
          analogWrite(PIN_LED_BRAKE, PWM_TAIL);
          beepCount(2, 40, 60);
          Serial.println("🚨 防盜偵測到動車！3 秒內雙鍵同按或從手機解除...");
        }
      }
    } else if (theftBleState == THEFT_GRACE && (now - theftStateTimer >= ALARM_GRACE_MS)) {
      theftBleState   = THEFT_ALARM;
      theftStateTimer = now;
      lastTheftFlash  = now;
      theftFlashOn    = true;
      digitalWrite(PIN_LED_LEFT,  HIGH);
      digitalWrite(PIN_LED_RIGHT, HIGH);
      analogWrite(PIN_LED_BRAKE,  255);
      setBuzzer(true);
      Serial.println("🚨🚨 防盜警報啟動！（全車燈＋蜂鳴器 120ms 同步爆閃，BLE 保持連線可由手機解除）");
    } else if (theftBleState == THEFT_ALARM) {
      if (now - theftStateTimer >= ALARM_SIREN_MS) {
        digitalWrite(PIN_LED_LEFT,  LOW);
        digitalWrite(PIN_LED_RIGHT, LOW);
        analogWrite(PIN_LED_BRAKE,  0);
        setBuzzer(false);
        theftFlashOn    = false;
        theftBeaconOn   = false;
        theftBleState   = THEFT_ARMED;
        theftStateTimer = now;
        Serial.println("🛡️ 15 秒警報結束，返回 BLE 防盜警戒待命（尾燈每 5 秒閃一下）");
      } else if (now - lastTheftFlash >= 120) {
        lastTheftFlash = now;
        theftFlashOn   = !theftFlashOn;
        digitalWrite(PIN_LED_LEFT,  theftFlashOn ? HIGH : LOW);
        digitalWrite(PIN_LED_RIGHT, theftFlashOn ? HIGH : LOW);
        analogWrite(PIN_LED_BRAKE,  theftFlashOn ? 255  : 0);
        setBuzzer(theftFlashOn);
      }
    }

    // 防盜期間持續透過 BLE 10Hz 推播狀態（需已通過配對碼驗證，ALM 置前避免截斷）
    if (bleConnected && blePinVerified && pTelemetryChr != nullptr && (now - lastBleNotifyMs >= 100)) {
      pushBleTelemetryNow();
    }
    return;
  }`:``}

  if (btnLeft.stableState == LOW || btnRight.stableState == LOW) {
    lastActivityTime = now;
  }

  // 若正在摔車 SOS 求救中，按任一鍵可立即手動解除
  if (crashSosActive && (leftPressed || rightPressed)) {
    stopCrashSos();
    ignorePressUntil = now + 400;
    leftPressed = false; rightPressed = false;
  }

  bool brakeL = BRAKE_SWITCH_ACTIVE_LOW ? (btnBrakeL.stableState == LOW) : (btnBrakeL.stableState == HIGH);
  bool brakeR = BRAKE_SWITCH_ACTIVE_LOW ? (btnBrakeR.stableState == LOW) : (btnBrakeR.stableState == HIGH);
  bool brakeNow = brakeL || brakeR;
  if (brakeNow) lastActivityTime = now;

  if (brakeNow && !isBraking) {
    isBraking = true; essActive = false; hardBrakeTimer = 0;
    updateBrakeTailLed();
    Serial.println(brakeL && brakeR ? "🛑 [雙煞]" : (brakeL ? "🛑 [左煞]" : "🛑 [右煞]"));
  } else if (!brakeNow && isBraking) {
    isBraking = false; essActive = false; hardBrakeTimer = 0;
    updateBrakeTailLed();
  }

  // 1B. 雙鍵長按 0.4 秒：雙黃燈
  if (btnLeft.stableState == LOW && btnRight.stableState == LOW) {
    if (!bothTriggered) {
      if (bothHoldTimer == 0) bothHoldTimer = now;
      if (now - bothHoldTimer >= HAZARD_HOLD_MS) { startHazard(); bothTriggered = true; }
    }
  } else {
    bothHoldTimer = 0;
    if (btnLeft.stableState == HIGH && btnRight.stableState == HIGH) bothTriggered = false;
  }

  // 1C. 單獨長按【左鍵】2 秒：進入防盜模式${e.edition===`v2.6.0-ble`?`（v2.6.5 保持 BLE 連線，可由手機開關並觸發手機警報聲）`:`（深度休眠防盜）`}
  if (btnLeft.stableState == LOW && btnRight.stableState == HIGH) {
    if (!leftLongTriggered) {
      if (leftHoldTimer == 0) leftHoldTimer = now;
      if (now - leftHoldTimer >= ARM_HOLD_MS) {
        leftLongTriggered = true;
        ${e.edition===`v2.6.0-ble`?`armBleTheftMode(true);`:`enterDeepSleepMode(SLEEP_THEFT, true);`}
      }
    }
  } else {
    leftHoldTimer = 0;
    if (btnLeft.stableState == HIGH) leftLongTriggered = false;
  }

  // 1D. 單獨長按【右鍵】1.2 秒：切換尾燈模式 (自動/開/關)
  if (btnRight.stableState == LOW && btnLeft.stableState == HIGH) {
    if (!rightLongTriggered) {
      if (rightHoldTimer == 0) rightHoldTimer = now;
      if (now - rightHoldTimer >= TAIL_HOLD_MS) {
        rightLongTriggered = true;
        if (currentState == RIGHT_WAIT || currentState == RIGHT_TURNING) turnOffSignal();
        cycleTailMode();
      }
    }
  } else {
    rightHoldTimer = 0;
    if (btnRight.stableState == HIGH) rightLongTriggered = false;
  }

  // 1E. 左右單鍵短按
  if (now >= ignorePressUntil) {
    if (leftPressed) {
      if (currentState == HAZARD) { turnOffSignal(); ignorePressUntil = now + 300; bothTriggered = true; }
      else if (currentState == LEFT_WAIT || currentState == LEFT_TURNING) turnOffSignal();
      else startSignal(true);
    } else if (rightPressed) {
      if (currentState == HAZARD) { turnOffSignal(); ignorePressUntil = now + 300; bothTriggered = true; }
      else if (currentState == RIGHT_WAIT || currentState == RIGHT_TURNING) turnOffSignal();
      else startSignal(false);
    }
  }

  // 2. 蜂鳴器短音結束 (非 SOS 時)
  if (!crashSosActive && buzzerActive && (now - buzzerStartTime >= BUZZER_BEEP_MS)) {
    setBuzzer(false); buzzerActive = false;
  }

  // 3. 燈號閃爍控制 (若觸發摔車 SOS 則執行非阻塞摩斯密碼 ... --- ... 全車求救！)
  if (crashSosActive) {
    if (now - lastCrashBlink >= SOS_PATTERN_MS[sosStep]) {
      lastCrashBlink = now;
      sosStep = (sosStep + 1) % 18;
      crashFlashOn = (sosStep % 2 == 0); // 偶數步 ON (亮燈+響)，奇數步 OFF (滅燈+靜音)
      digitalWrite(PIN_LED_LEFT,  crashFlashOn ? HIGH : LOW);
      digitalWrite(PIN_LED_RIGHT, crashFlashOn ? HIGH : LOW);
      updateBrakeTailLed();
      setBuzzer(crashFlashOn);
    }
  } else {
    // 3A. ESS 急煞爆閃
    if (isBraking && essActive && mpuOnline) {
      if (now >= essEndTime) { essActive = false; updateBrakeTailLed(); }
      else if (now - lastEssBlink >= ESS_BLINK_MS) {
        lastEssBlink = now; essLedOn = !essLedOn; updateBrakeTailLed();
      }
    }

    // 3B. 方向燈 / 雙黃燈閃爍
    if (currentState != OFF) {
      if (currentState != HAZARD && (now - signalStartTime >= MAX_SIGNAL_MS)) {
        Serial.println("⏰ 超過 120 秒自動關閉"); turnOffSignal();
      } else if (now - lastBlinkTime >= BLINK_INTERVAL_MS) {
        lastBlinkTime = now; ledOn = !ledOn;
        if (currentState == HAZARD) {
          digitalWrite(PIN_LED_LEFT,  ledOn ? HIGH : LOW);
          digitalWrite(PIN_LED_RIGHT, ledOn ? HIGH : LOW);
          if (ledOn && HAZARD_BUZZER) triggerShortBeep();
        } else {
          bool isLeft = (currentState == LEFT_WAIT || currentState == LEFT_TURNING);
          digitalWrite(PIN_LED_LEFT,  (ledOn && isLeft)  ? HIGH : LOW);
          digitalWrite(PIN_LED_RIGHT, (ledOn && !isLeft) ? HIGH : LOW);
          if (ledOn) triggerShortBeep();
        }
      }
    }
  }

  // 4. 每 10ms (100Hz) 讀取 MPU6050
  if (now - lastSensorTime >= 10) {
    float dt = (now - lastSensorTime) / 1000.0;
    lastSensorTime = now;
    if (mpuOnline) {
      sensors_event_t a, g, temp;
      mpu.getEvent(&a, &g, &temp);

      float gx = (g.gyro.x * 57.29578) - gx_offset;
      float gz = ((g.gyro.z * 57.29578) - gz_offset) * GYRO_Z_SIGN;
      float rawAccel = getForwardAccel(a);

      // 三軸加速度低通濾波 (計算 3D 傾角)
      fAx = fAx * 0.80 + a.acceleration.x * 0.20;
      fAy = fAy * 0.80 + a.acceleration.y * 0.20;
      fAz = fAz * 0.80 + a.acceleration.z * 0.20;

      if (abs(gx) > IDLE_MOTION_GYRO_TH || abs(gz) > IDLE_MOTION_GYRO_TH || abs(rawAccel - accelBaseline) > 0.6) {
        lastActivityTime = now;
      }

      // 4A. 摔車倒地自動求救判定 (傾角 > ${e.crashTiltDeg.toFixed(0)}度持續 5 秒觸發摩斯 SOS，扶正 < 35度自動解除)
      float tiltDeg = getTiltAngleDeg();
      if (!crashSosActive) {
        if (tiltDeg > CRASH_TILT_DEG && abs(gx) < 25.0 && abs(gz) < 25.0) {
          if (crashTiltTimer == 0) crashTiltTimer = now;
          if (now - crashTiltTimer >= CRASH_HOLD_MS) {
            startCrashSos();
          }
        } else {
          crashTiltTimer = 0;
        }
      } else {
        if (tiltDeg < UPRIGHT_TILT_DEG) {
          stopCrashSos(); // 車子扶正立即自動解除 SOS！
        }
      }

      // 4B. ESS 急煞偵測
      filteredAccel = filteredAccel * 0.70 + rawAccel * 0.30;
      if (!isBraking) {
        accelBaseline = accelBaseline * 0.99 + filteredAccel * 0.01;
      } else {
        float decel = (accelBaseline - filteredAccel) * BRAKE_AXIS_SIGN;
        if (decel > HARD_BRAKE_THRESHOLD) {
          if (hardBrakeTimer == 0) hardBrakeTimer = now;
          if (now - hardBrakeTimer >= HARD_BRAKE_HOLD_MS) {
            if (!essActive) {
              essActive = true; essLedOn = false; lastEssBlink = now;
              updateBrakeTailLed();
              Serial.println("🚨 急煞爆閃觸發！");
            }
            essEndTime = now + ESS_MIN_FLASH_MS;
          }
        } else hardBrakeTimer = 0;
      }

      // 4C. 轉彎回正自動關燈
      if (currentState != OFF && currentState != HAZARD && !crashSosActive) {
        if (abs(gz) < GYRO_DEADZONE) gz = 0.0;
        turnAngle += gz * dt;
        bool isStraight = (abs(gz) < STRAIGHT_RATE) && (abs(gx) < STRAIGHT_RATE);

        if (currentState == LEFT_WAIT && turnAngle > START_TURN_ANGLE) currentState = LEFT_TURNING;
        else if (currentState == LEFT_TURNING) {
          if (turnAngle > FINISH_TURN_ANGLE && isStraight) {
            if (straightTimer == 0) straightTimer = now;
            if (now - straightTimer >= STRAIGHT_HOLD_MS) { Serial.println("✅ 左轉回正關燈"); turnOffSignal(); }
          } else straightTimer = 0;
        } else if (currentState == RIGHT_WAIT && turnAngle < -START_TURN_ANGLE) currentState = RIGHT_TURNING;
        else if (currentState == RIGHT_TURNING) {
          if (turnAngle < -FINISH_TURN_ANGLE && isStraight) {
            if (straightTimer == 0) straightTimer = now;
            if (now - straightTimer >= STRAIGHT_HOLD_MS) { Serial.println("✅ 右轉回正關燈"); turnOffSignal(); }
          } else straightTimer = 0;
        }

        if (now - lastPrintTime >= 250) {
          lastPrintTime = now;
          Serial.print("轉角:"); Serial.print(turnAngle, 1);
          Serial.print("° | 傾角:"); Serial.print(tiltDeg, 0);
          Serial.print("° | 暗度:"); Serial.println(currentDarkness);
        }
      }
    }
  }${e.edition===`v2.6.0-ble`?`

  // 5. BLE 10Hz 即時遙測推送（僅在配對碼驗證通過後傳送；未通過時保持連線但不傳資料）
  if (bleConnected && blePinVerified && pTelemetryChr != nullptr && (now - lastBleNotifyMs >= 100)) {
    pushBleTelemetryNow();
    if (phoneGpsSpeedKmh > 2.0f) lastActivityTime = now; // GNSS 移動中也重置 5 分鐘靜止深睡計時
  }`:``}
}`}var dt=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?0xedb88320^n>>>1:n>>>1;e[t]=n>>>0}return e})();function ft(e){let t=0xffffffff;for(let n=0;n<e.length;n++)t=dt[(t^e[n])&255]^t>>>8;return(t^0xffffffff)>>>0}function N(e,t,n){e.setUint16(t,n&65535,!0)}function P(e,t,n){e.setUint32(t,n>>>0,!0)}function pt(e){let t=new TextEncoder,n=24576,r=23950,i=2048,a=e.map(e=>{let n=e.path.replace(/^\/+/,``),r=t.encode(n),i=typeof e.content==`string`?t.encode(e.content):e.content;return{nameBytes:r,dataBytes:i,checksum:ft(i)}}),o=0,s=0;for(let e of a)o+=30+e.nameBytes.length+e.dataBytes.length,s+=46+e.nameBytes.length;let c=o+s+22,l=new Uint8Array(c),u=new DataView(l.buffer),d=[],f=0;for(let e of a)d.push(f),P(u,f,67324752),N(u,f+4,20),N(u,f+6,i),N(u,f+8,0),N(u,f+10,n),N(u,f+12,r),P(u,f+14,e.checksum),P(u,f+18,e.dataBytes.length),P(u,f+22,e.dataBytes.length),N(u,f+26,e.nameBytes.length),N(u,f+28,0),f+=30,l.set(e.nameBytes,f),f+=e.nameBytes.length,l.set(e.dataBytes,f),f+=e.dataBytes.length;let p=f;for(let e=0;e<a.length;e++){let t=a[e];P(u,f,33639248),N(u,f+4,20),N(u,f+6,20),N(u,f+8,i),N(u,f+10,0),N(u,f+12,n),N(u,f+14,r),P(u,f+16,t.checksum),P(u,f+20,t.dataBytes.length),P(u,f+24,t.dataBytes.length),N(u,f+28,t.nameBytes.length),N(u,f+30,0),N(u,f+32,0),N(u,f+34,0),N(u,f+36,0),P(u,f+38,0),P(u,f+42,d[e]),f+=46,l.set(t.nameBytes,f),f+=t.nameBytes.length}return P(u,f,0x6054b50),N(u,f+4,0),N(u,f+6,0),N(u,f+8,a.length),N(u,f+10,a.length),P(u,f+12,s),P(u,f+16,p),N(u,f+20,0),l}var mt=`MIIK0gIBAzCCCogGCSqGSIb3DQEHAaCCCnkEggp1MIIKcTCCBMIGCSqGSIb3DQEHBqCCBLMwggSv.AgEAMIIEqAYJKoZIhvcNAQcBMFcGCSqGSIb3DQEFDTBKMCkGCSqGSIb3DQEFDDAcBAjfGlOZfuKd.zwICCAAwDAYIKoZIhvcNAgkFADAdBglghkgBZQMEASoEEOW7vlOp38z0d6T86N26CeuAggRApUFl.x22xgw+AAMOjSHvzJ1cmTL3xL+qAto6jyS/p4UtEUbWIygs+y59epj8AwiIRqBdIa6xTWEAwbjTt.PXWGbkqMTRhjY/PxvOrHl4Nf5eCocnC6hNQuIkMpXVcE96d5LM/Lkunj777GfUUmypbxkyuu2ucM./3b3bvps5IidTqazaBcbbeCrsrv4u3kfHTxkAC5jjj8SYNlcZvER8u5xAKY+RLHVzYsUiFegko72.7XtMK5B4ij4vo3SkTfvSQzwUJWNGMQDqqUuBe2kQTf59f76Jcr6DTKCm/zAfskAg9L73NrC695LI.+O48ChPcFHyrgYyMyd7or1ccOaGDeEVyNyhkFtykO0mQxijxm8p+ZdV2RitcGz4T/Ncooxs3hW73.p3u1IQUa1BA3/F70dIA1bR+GsroXJzf/XB3r7p7zdjO1ePa2Haiwo4YMbIwvcKHRib5/VttDanRj.3qw4Bye1xCBoE3LiJK5Aay7uZaXet/FcKwWGmtATfldWxrZXuBwnWIKITsOssTfxLWpw7NYABA3t.HZgsq9bOurUmBoZOHCbioeAnRevYz+oA6SYd5cSM2OivzSFPknsotghGoXBm5ltTQeyLd3hS4dMS.rG+Xiy9Kh/ZIjDCBv1wFPPz1JsiX5c1dEVPU680iADWiqfYp7JBR0gOMs9/dDhejSb20sjzwyPS1.QVuCedI982cWmfiLolhejGWAss5M9B+EpSIkAV4ddJ8lvUTRcWwUxSflVqDbjN0pXskewBdOKOzT.m7UMgrYicNDwYIXBkxAni+0tfnoDTnvefVKMpY6r+2XdzOS4MfqnmcnAw0grVotSkAyg6raxNTe/.I+4GXet5pMXatvmAW6z70hgD9j1uXN0j8Vt+8qLl9uclPs9Gbin/JskOUYLjPRdsg+7r6/N2XRls.Sp3QjElpul1DUnm8mCs/PD+Wrv5tMJ15JtOF0dvDijpva3avH8B8lZd3LifiAAIpRhhOvDaxI0sK.pAfVDPHvw1ZRrZH+A0PTm4YFbxI2+lWlDMYRmMK+thG/fQS7s3RiwsRO2oX/So5Z9yI6scKVxGEY.VeMTOWhGPTi3zh1p0D2gSNaLkLhKbZNcl1BEFtoy5elTayBVu4pj7+Z7FeVW8dPYTp3ldnvFry0w.QeQypYUmjQ2fG0OUuMTp9mymnoYBTtlEW76oYEiqora0omDJ9UZNPFmGfhDkB1TmNhsGJzoumhZN.sKG9B11V00O54FtRzn1ZvQb7xux+t3+u9TNmaObdUv3GmeQy/IOXYq+bj/Z02gMuL1KOoIeZ8f+d.VExI8NZGsh7HYnaQahXGjJevwyOG1iooW6HV9pCDVZZrtfXVR1ESRVTGyJmn/Xrio5RNjtSWGAF0.TadF5uAsBEZyRiVpMRpdKfpLRANT+hrbZO9rma7gbg3r7LjOLBIGoBo99LcoDdGS/Pmw3NUm9r8X.ZYwwggWnBgkqhkiG9w0BBwGgggWYBIIFlDCCBZAwggWMBgsqhkiG9w0BDAoBAqCCBTEwggUtMFcG.CSqGSIb3DQEFDTBKMCkGCSqGSIb3DQEFDDAcBAh2eqaGZZqJ0QICCAAwDAYIKoZIhvcNAgkFADAd.BglghkgBZQMEASoEEGUYau39MIaLoXZ1MQCYIDMEggTQtj+Nad5aOsx3S+JhY2TiwnK3dN+OPsLN.RqPahE4CGFpBjqNcLwqt64whVyCBv9eCSdWUjQoKJXNUz4MEzVXIELdNDS4hLo30bP2DmWUk0p6B.4gVyigSPQzYqWQGm0Vmb8qsNf1wUiIQmx62j1uFCMfu2xqk60H4cf7sc9Pr+RPNO9+B+u/ORuA3y.1j88KGqRcrmZ9Mq+ROuSxn6Hb4JmfEgpYGWg5C0s+/PNw+GcJ4eMxsKXLkRwFqVEgz7YgWIYGnLn.y4hAralI/2Oq3KBk51R0CmJ1vpGpSqBOtDjF6vPMB72XfAbNCIC+6Sts+qLcq6JkVy9al+6t9P+F.Sc4qvidqxqPD2ciSt7ZRYmvXb8yuLsLCEp8pP4B89bulsNfjp2ayGPS8o4iF1u8rfEiBoS8Gf1ca.RrlRrjKw1fRJReU9PJBFqwT/1V8c0jWOlSpmn5bkWY+agxkJl16kdD3bbj3EiK3mNpvuAPcD82jL.A6okAq/xOubxA9jnHkCZgM3Y2peHln12Phh8qbGeEQbzLP67NaD1L2fJIvqcEyJUXd0MSfIqTQd7.6rhr7HOelCwr0YreCBNxhou+x4KyP11EvyCvqTz6SVI4y+oWI+aG4vAvq79G2bFjhVFW3W0DwItO.wOl3YsuoWP76I5VDJIVdU/XCE8or+ZH4lh7U4ewlHvKXki/tOjbBvikMzTxphwUOYQPQ25pMmraG.5KtioeAH1l3RC6BKrKGHNUVNKwxvksHHfPHOYX0xKykgg5Ne/c/0rrtR41cVmT6z9gTUOwaeszkv.0sY99M7C029NwLjIdKXuzmBMX6oBBmkhwbTKg2i4BM+eLn0xHshCE1eslQeRioZXAz7mND7x5OCb.i6w6e+24xZKdhU9kI7+gSBkCX+cc6g9mwjYlq2nwy29cRbYoUu56j+TpQutYtm7wOe60HpadzEJA.xEewD7FulL9GTlbK30g1I6AXkzATKs4iV3AsD9xs6FXZm/ZJE5AfhedGNh5HFS0T1+9jSjP/9HVR.byl7+MDH0h6URLl2/Rxbqfcd8hhsLyrUspuF6FL/Md8AtL+EP95buPtHVd/KCAC1cHR6D8jzYTGP.3D3qkfxwTsPfcXzMifqlUBVIqxx2MC22mV4JVTKMerqMUV1fgKTDleYSpU8Sq4fRi67DEzUjbSyA.QeIqWeRkhhwQBU8Xpb6InSxPvK4fGZ/9MBVDc6Bha3VCXrIOta3Uv02nzUOyLL4zyLN394F9e3eK.ynPHBfxqxzJTrO7Sqp/7VyTNzOJJKPcRNqBg/Cd7bmXZEF+8XRx1bTwLmJPfEfydhuvTqoilQvj2.iuRmNhvn8UDoS+5N2pq3W9sc8lV/bQlHfLQFfwcd0O/iliZ6O3b6NZ1ngMqZ1zfArZbgXMmVuVci.qxo/yr8Q9koX5IU3WPLKZmO/U36UbDSnDRABxynk3sFXrTB1PqRDidxQCOn4WrurkCGqVFz/gpCa.2U9F8DDNzy3ko4YzP1ESwR+vhvUyHDC6Js5chav9FnYeKYEZIdLUK0+s1cQ+TpZ8MbsEaWB6CgvS.g7YI3Ej8wwC9wh63lP6mODPgK2Mb8jygzOl6n6rzJ/dKk8Kq5W2LQAx8kY2hkfShEPgxaAZrHPUa.LzN9RkAmiT/3Xf4xSDAhBgkqhkiG9w0BCRQxFB4SAHMAbQBhAHIAdABiAGkAawBlMCMGCSqGSIb3.DQEJFTEWBBRVOSdABs1DiHPUGIGXJ1mGNDl22zBBMDEwDQYJYIZIAWUDBAIBBQAEIEarO6wCGMdV.AJntsoFr4zj37CPwnkzv9o8qbmRzAKZOBAjHpN1th4rj2QICCAA=`.split(`.`).join(`
`)+`
`;function ht(e){return e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`).replace(/\$/g,`\\$`)}function gt(e,t){let n=ht(e.name.trim()||`緊急聯絡人`),r=ht(e.phone.replace(/[^\d+]/g,``)||`0912345678`),i=Math.max(5,Math.min(30,Math.round(e.countdownSec||15))),a=e.autoSendSms?`true`:`false`,o=Le(e),s=Re(e),c=ze(e),l=Be(e)?`true`:`false`,u=Ve(e)?`true`:`false`,d=ht(Fe(e.pairingPin)),f=t?.liveWebUrl?.trim();return[{path:`.github/workflows/build-apk.yml`,category:`ci`,description:`GitHub Actions 雲端自動編譯 APK 工作流（內建固定 PKCS#12 簽章憑證，直接覆蓋更新免卸載）`,content:`name: Build ESP32 BikeLight Android APK

on:
  push:
    branches: [ main, master ]
  workflow_dispatch:

jobs:
  build-apk:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up JDK 17
        uses: actions/setup-java@v4
        with:
          java-version: '17'
          distribution: 'temurin'

      - name: Verify Embedded Persistent Signing Keystore
        run: |
          test -f app/smartbike-debug.p12.b64
          base64 -d app/smartbike-debug.p12.b64 > /tmp/smartbike-verify.p12
          keytool -list -keystore /tmp/smartbike-verify.p12 -storetype PKCS12 -storepass smartbike264
          rm -f /tmp/smartbike-verify.p12

      - name: Set up Gradle 8.7
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: 8.7

      - name: Assemble Debug APK (Fixed Signature)
        run: gradle assembleDebug --no-daemon

      - name: Upload Installable APK Artifact
        uses: actions/upload-artifact@v4
        with:
          name: ESP32-BikeLight-v2.6.5-APK
          path: app/build/outputs/apk/debug/app-debug.apk
          if-no-files-found: error
`},{path:`README.md`,category:`docs`,description:`公開倉庫首頁說明文件（含線上網頁工作台連結、親切功能介紹與安裝 APK 教學）`,content:`# 🚲 ESP32 智慧腳踏車燈組 — 線上網頁工作台 & Android 伴侶 App

> 騎車開導航也能隨時看方向燈、聽方向燈提示音與車速，停車還能用手機一鍵開關防盜 ✨

${f?`[![線上網頁模擬器](https://img.shields.io/badge/🌐_線上體驗-互動網頁工作台-0ea5e9?style=for-the-badge)](${f})\n`:``}[![Build Android APK](https://img.shields.io/badge/Android-v2.6.5-2563EB?style=flat-square&logo=android)](.github/workflows/build-apk.yml)
[![Bluetooth](https://img.shields.io/badge/ESP32-Bluetooth_Companion-059669?style=flat-square)](#主要功能)

歡迎來到 **ESP32 智慧腳踏車燈組** 的公開專案倉庫！  
這裡同時包含可直接線上體驗的**互動網頁工作台**，以及可透過藍牙連線實車的 **Android 伴侶 App**。

---

${f?`## 🌐 線上互動網頁工作台（免安裝，打開即玩！）

👉 **[點此直接開啟 ESP32 智慧車燈線上網頁模擬器](${f})**

本倉庫已同步透過 **GitHub Pages**（\`/docs\`）部屬完整網頁工作台，打開瀏覽器就能：
- 🚲 即時操作**車燈模擬測試台**（方向燈與提示音、煞車爆閃、防盜警報、摔車 SOS）
- 📱 預覽 **Android 懸浮導航儀表**與設定頁
- 🔌 查看**互動接線圖、零件清單與施工指南**
- 💾 客製參數並一鍵匯出 **ESP32 \`.ino\` 韌體**

> 若剛推送完還顯示 404，請稍候約 1 分鐘讓 GitHub Pages 自動完成發布（並確認倉庫為 **Public** 且 **Settings → Pages** 已指向 \`/docs\`）。`:`## 🌐 線上網頁工作台（支援 GitHub Pages 一鍵部屬）

透過網頁工作台的「**一鍵推送並雲端編譯 APK**」推送到 GitHub 公開倉庫時，會同步把完整網頁模擬器打包部屬到本倉庫的 \`docs/\` 目錄並自動啟用 **GitHub Pages**，也會將專屬線上網址直接更新到此處！`}

---

## ✨ 主要功能

- **🗺️ 地圖導航懸浮儀表（導航跳轉與簡訊地圖獨立設定）**  
  開啟 Google Maps 或高德地圖導航時，小巧的懸浮儀表會浮在畫面上方，左轉、右轉與雙黃警示燈會和實車同步閃爍，還能即時顯示目前時速。更棒的是，「**導航跳轉用哪個地圖**」與「**求救簡訊要送哪個地圖連結**」可以分開設定！
- **🔔 方向燈同步提示音（車燈 ＋ 手機）**  
  開啟左／右方向燈時，車燈蜂鳴器與手機都會跟著閃爍節奏發出清脆提示音，提醒自己方向燈正開啟中，也可在 App 設定內自由開關。
- **🚨 防盜手機推播通知 ＋ 直接響起警報聲**  
  停車後可直接從手機開啟或關閉防盜。萬一有人亂動車子觸發防盜警報，除了車燈與蜂鳴器鳴叫外，**手機也會跳出高優先通知並直接響起警報聲**，你可以直接在通知欄或 App 裡一鍵靜音或解除防盜。
- **🆘 摔車倒地求救（支援全螢幕／彈窗切換）**  
  偵測到單車傾倒未扶起時，若你正在 App 裡會預設以**醒目全螢幕**顯示倒數提醒，也可以在「應用設定」裡自由切換成**彈窗提示**；未取消時自動聯繫緊急聯絡人並附上定位。
- **⚙️ 完整應用內設定頁**  
  配對碼、緊急聯絡人、防盜手機警報聲、方向燈提示音、SOS 顯示方式、導航跳轉 App 與定位簡訊地圖，全部都整齊收納在 App 內的「設定」分頁，隨時都能修改。
- **🔑 專屬配對碼保護與免卸載覆蓋更新**  
  支援 4～8 碼配對碼防止路人誤連，畫面也會直接顯示版本號（\`v2.6.5\`）；之後升級新版本直接覆蓋安裝就行，設定通通保留。

---

## 📦 怎麼取得與安裝 APK？

### 方法一：直接用 GitHub 雲端編譯（免裝任何軟體，最簡單！）

1. 點選本倉庫上方的 **Actions** 分頁。
2. 點進最新一次 **Build ESP32 BikeLight Android APK** 建置紀錄（大約等 2 分鐘）。
3. 看到綠色勾勾後，往下捲到 **Artifacts** 區塊，下載 **\`ESP32-BikeLight-v2.6.5-APK\`**。
4. 解壓縮取得 \`app-debug.apk\`，傳到 Android 手機點擊安裝即可！

> 💡 **更新小提醒**：如果你之前裝的是 v2.6.4，直接點選 v2.6.5 就能覆蓋升級、免卸載！若是從 v2.6.3（含）以前的舊版本升級，只需先卸載舊版一次即可。

### 方法二：自己用 Android Studio 編譯

1. 下載或 \`git clone\` 本倉庫。
2. 用 **Android Studio** 開啟專案資料夾，等待專案同步完成。
3. 點選上方選單 **Build → Build Bundle(s) / APK(s) → Build APK(s)**，就能在輸出資料夾拿到安裝檔。

---

## 🚀 首次打開 App 的小設定

安裝好第一次打開時，只要照著畫面提示做完幾個小步驟就能上路：

1. **允許必要權限**：依序開啟「附近裝置（藍牙）」、「定位」、「通知」與「顯示在其他應用程式上層（懸浮窗）」，若要使用摔車求救再一併允許電話與簡訊權限。
2. **進入「⚙️ 應用設定」填寫偏好**：設定你的藍牙配對碼、緊急聯絡人、防盜手機警報聲、SOS 全螢幕／彈窗模式，以及「導航跳轉」與「簡訊發送」各自偏好的地圖 App。
3. **關閉省電限制（建議）**：把本 App 的電池用量設為「不受限制」，背景防盜通知與騎乘記錄會更穩定。

---

## ❓ 常見問題

- **Q：藍牙顯示已連線，但畫面沒有顯示方向燈或時速？**  
  A：請到 App 的「應用設定」檢查配對碼是否和車燈端設定的一樣。為了安全，配對碼不同時只會維持連線、不會傳送資料。
- **Q：停好車過了 5 分鐘藍牙斷開了，是當機嗎？**  
  A：不是喔！這是正常的省電休眠設計，只要輕晃或牽動車子，車燈就會立刻醒來並自動連回手機。
- **Q：安裝新版時手機跳出「與現有套件衝突」怎麼辦？**  
  A：若是從 v2.6.3 或更舊版本升級，只要先移除舊版再安裝一次即可；從 v2.6.4 起往後升級都能直接覆蓋安裝。

---

## 🤝 歡迎交流

喜歡這個小專案的話歡迎點個 **Star ⭐**！有任何使用心得、點子或遇到問題，都很歡迎開 **Issue** 一起討論。
`},{path:`README_APK_BUILD.md`,category:`docs`,description:`簡明 APK 取得與安裝快速指南`,content:`# 📦 APK 取得與安裝快速指南（v2.6.5）

完整功能介紹與使用方式請參考同目錄的 [\`README.md\`](./README.md) 👋

## 方法一：透過 GitHub Actions 雲端自動打包（推薦，免裝開發工具）

1. 將本專案檔案上傳或推送到你的 GitHub 倉庫。
2. 切換到倉庫上方的 **Actions** 分頁，點選 **Build ESP32 BikeLight Android APK**，等待約 2 分鐘出現綠色勾勾。
3. 捲動到頁面下方的 **Artifacts**，下載 **\`ESP32-BikeLight-v2.6.5-APK\`** 解壓縮，就能取得 \`app-debug.apk\`。
4. 傳送到 Android 手機點擊安裝即可（首次安裝請允許安裝未知來源應用程式）。

## 方法二：使用本機 Android Studio 編譯

1. 使用 **Android Studio**（建議 JDK 17 以上）開啟本專案資料夾。
2. 等待專案同步完成後，點選 **Build → Build Bundle(s) / APK(s) → Build APK(s)**。
3. 完成後即可在 \`app/build/outputs/apk/debug/app-debug.apk\` 找到安裝檔。

## 小提醒

- **初次開啟設定**：安裝後請到 App 內的「⚙️ 應用設定」分頁設定你的藍牙配對碼、緊急聯絡人、SOS 顯示方式與導航／簡訊地圖。
- **覆蓋更新免卸載**：從 v2.6.4 起已支援直接覆蓋更新（若手機原本是 v2.6.3 或更舊版本，僅需這一次先手動卸載再安裝）。
`},{path:`settings.gradle.kts`,category:`gradle`,description:`Gradle 專案根設定與套件庫來源`,content:`pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "ESP32BikeLight"
include(":app")
`},{path:`build.gradle.kts`,category:`gradle`,description:`Root Gradle 建置腳本（AGP 8.5.2 + Kotlin 1.9.24）`,content:`plugins {
    id("com.android.application") version "8.5.2" apply false
    id("org.jetbrains.kotlin.android") version "1.9.24" apply false
}
`},{path:`gradle.properties`,category:`gradle`,description:`Gradle JVM 與 AndroidX 設定`,content:`org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
kotlin.code.style=official
android.nonTransitiveRClass=true
`},{path:`gradle/wrapper/gradle-wrapper.properties`,category:`gradle`,description:`Gradle 8.7 Wrapper 版本設定`,content:`distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.7-bin.zip
networkTimeout=10000
validateDistributionUrl=true
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
`},{path:`app/smartbike-debug.p12.b64`,category:`gradle`,description:`內建固定 PKCS#12 簽章憑證（Base64），保證 v2.6.4 起所有編譯 APK 皆使用同一憑證可直接覆蓋更新`,content:mt},{path:`app/build.gradle.kts`,category:`gradle`,description:`App 模組組態（SDK 26–34、v2.6.5、自動解碼固定 PKCS#12 簽章、Material3、Play Services GPS）`,content:`import java.util.Base64

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val embeddedKeystoreB64 = file("smartbike-debug.p12.b64")
val fixedKeystoreFile = layout.buildDirectory.file("signing/smartbike-debug.p12").get().asFile
if (embeddedKeystoreB64.exists()) {
    fixedKeystoreFile.parentFile.mkdirs()
    val cleanBase64 = embeddedKeystoreB64.readText().replace(Regex("\\\\s+"), "")
    fixedKeystoreFile.writeBytes(Base64.getDecoder().decode(cleanBase64))
}

android {
    namespace = "com.smartbike.v26"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.smartbike.v26"
        minSdk = 26
        targetSdk = 34
        versionCode = 265
        versionName = "2.6.5"
    }

    signingConfigs {
        getByName("debug") {
            if (fixedKeystoreFile.exists()) {
                storeFile = fixedKeystoreFile
                storeType = "PKCS12"
                storePassword = "smartbike264"
                keyAlias = "smartbike"
                keyPassword = "smartbike264"
            }
        }
    }

    buildTypes {
        debug {
            signingConfig = signingConfigs.getByName("debug")
        }
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("debug")
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("com.google.android.material:material:1.12.0")
    implementation("com.google.android.gms:play-services-location:21.3.0")
}
`},{path:`app/proguard-rules.pro`,category:`gradle`,description:`ProGuard 混淆規則檔`,content:`# Keep ESP32 BikeLight BLE telemetry models
-keep class com.smartbike.v26.** { *; }
`},{path:`app/src/main/AndroidManifest.xml`,category:`res`,description:`Android 權限、主畫面與背景 BLE / 懸浮窗服務宣告`,content:`<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <uses-feature android:name="android.hardware.bluetooth_le" android:required="true" />
    <uses-feature android:name="android.hardware.telephony" android:required="false" />

    <!-- Android 12+ BLE Permissions -->
    <uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
    <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
    <!-- Legacy Android 8-11 BLE -->
    <uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />
    <uses-permission android:name="android.permission.BLUETOOTH_ADMIN" android:maxSdkVersion="30" />

    <!-- GPS Speed + Emergency Crash Coordinates -->
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />

    <!-- Floating Turn Signal & Speed HUD Over Google Maps -->
    <uses-permission android:name="android.permission.SYSTEM_ALERT_WINDOW" />

    <!-- Crash SOS Auto Call & GPS SMS -->
    <uses-permission android:name="android.permission.CALL_PHONE" />
    <uses-permission android:name="android.permission.SEND_SMS" />

    <!-- Background Persistent Telemetry & Notifications -->
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_CONNECTED_DEVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_LOCATION" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.VIBRATE" />

    <!-- Allow Android 11+ one-tap launching of Google Maps & Amap (高德地圖) -->
    <queries>
        <package android:name="com.google.android.apps.maps" />
        <package android:name="com.autonavi.minimap" />
    </queries>

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:supportsRtl="true"
        android:theme="@style/Theme.SmartBikeV26">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTop">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <service
            android:name=".BleBikeService"
            android:exported="false"
            android:foregroundServiceType="connectedDevice|location" />

        <service
            android:name=".FloatingHudService"
            android:exported="false" />
    </application>
</manifest>
`},{path:`app/src/main/java/com/smartbike/v26/BleProtocol.kt`,category:`kotlin`,description:`BLE GATT UUID 定義與封包解析／組裝工具`,content:`package com.smartbike.v26

import java.util.Locale
import java.util.UUID

object BikeBleUuids {
    const val DEVICE_NAME = "ESP32_BikeLight_v26"
    val SERVICE_UUID: UUID = UUID.fromString("${Ne.SERVICE}")
    val CHAR_TELEMETRY: UUID = UUID.fromString("${Ne.CHAR_TELEMETRY_NOTIFY}")
    val CHAR_PHONE_SYNC: UUID = UUID.fromString("${Ne.CHAR_PHONE_SYNC_WRITE}")
    val CHAR_COMMAND: UUID = UUID.fromString("${Ne.CHAR_COMMAND_WRITE}")
    val CCCD_UUID: UUID = UUID.fromString("00002902-0000-1000-8000-00805f9b34fb")
}

object BikeBroadcast {
    const val ACTION_TELEMETRY = "com.smartbike.v26.ACTION_TELEMETRY"
    const val ACTION_CANCEL_SOS = "com.smartbike.v26.ACTION_CANCEL_SOS"
    const val ACTION_DISARM_THEFT = "com.smartbike.v26.ACTION_DISARM_THEFT"
    const val ACTION_ARM_THEFT = "com.smartbike.v26.ACTION_ARM_THEFT"
    const val ACTION_SILENCE_THEFT_ALARM = "com.smartbike.v26.ACTION_SILENCE_THEFT_ALARM"
    const val ACTION_RETRY_PIN = "com.smartbike.v26.ACTION_RETRY_PIN"
    const val EXTRA_CONNECTED = "connected"
    const val EXTRA_PIN_VERIFIED = "pinVerified"
    const val EXTRA_TURN = "turn"
    const val EXTRA_BRAKE = "brake"
    const val EXTRA_TAIL_MODE = "tailMode"
    const val EXTRA_CRASH_SOS = "crashSos"
    const val EXTRA_TILT_DEG = "tiltDeg"
    const val EXTRA_ALARM_STATE = "alarmState"
    const val EXTRA_THEFT_SIREN_ACTIVE = "theftSirenActive"
    const val EXTRA_GPS_SPEED = "gpsSpeed"
    const val EXTRA_GNSS_SATS = "gnssSats"
    const val EXTRA_GNSS_ACC = "gnssAcc"
    const val EXTRA_GNSS_CONSTELLATIONS = "gnssConstellations"
    const val EXTRA_SOS_REMAINING = "sosRemaining"
    const val EXTRA_SOS_DISPATCHED = "sosDispatched"
    const val EXTRA_LAT = "lat"
    const val EXTRA_LNG = "lng"
}

data class BikeTelemetry(
    val connected: Boolean = false,
    val pinVerified: Boolean = false,
    val turn: String = "OFF",       // OFF | L | R | HAZ
    val brakeLevel: Int = 0,        // 0=OFF, 1=BRAKE_100, 2=ESS_STROBE
    val tailMode: String = "AUTO",  // AUTO | ON | OFF
    val crashSos: Boolean = false,
    val tiltDeg: Int = 0,
    val ldrValue: Int = 0,
    val batteryPct: Int = 100,
    val alarmState: String = "OFF"  // OFF | ARMED | GRACE | ALARM
)

object BlePacketCodec {
    fun parseTelemetry(raw: String): BikeTelemetry {
        val map = mutableMapOf<String, String>()
        raw.trim().split(";").forEach { part ->
            val idx = part.indexOf('=')
            if (idx > 0) {
                map[part.substring(0, idx)] = part.substring(idx + 1)
            }
        }
        return BikeTelemetry(
            connected = true,
            pinVerified = map["AUTH"] != "0",
            turn = map["T"] ?: "OFF",
            brakeLevel = map["B"]?.toIntOrNull() ?: 0,
            tailMode = map["M"] ?: "AUTO",
            crashSos = map["S"] == "1",
            tiltDeg = map["A"]?.toIntOrNull() ?: 0,
            ldrValue = map["L"]?.toIntOrNull() ?: 0,
            batteryPct = map["P"]?.toIntOrNull() ?: 100,
            alarmState = map["ALM"] ?: "OFF"
        )
    }

    fun encodePhoneSync(
        epochSec: Long,
        speedKmh: Float,
        satCount: Int,
        accuracyM: Float,
        sosAck: Int
    ): String {
        val clampedSpd = if (speedKmh.isFinite() && speedKmh > 0f) speedKmh else 0f
        val clampedSats = satCount.coerceAtLeast(0)
        val clampedAcc = if (accuracyM.isFinite() && accuracyM >= 0f) accuracyM else 99f
        return String.format(
            Locale.US,
            "EPOCH=%d;SPD=%.1f;SAT=%d;ACC=%.1f;ACK=%d",
            epochSec,
            clampedSpd,
            clampedSats,
            clampedAcc,
            sosAck
        )
    }
}
`},{path:`app/src/main/java/com/smartbike/v26/GnssFusionTracker.kt`,category:`kotlin`,description:`多星系 GNSS 融合定位引擎（GPS / GLONASS / Galileo / BeiDou / QZSS + FusedLocation 加權速度濾波）`,content:`package com.smartbike.v26

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.pm.PackageManager
import android.location.GnssStatus
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import androidx.core.content.ContextCompat
import com.google.android.gms.location.FusedLocationProviderClient
import com.google.android.gms.location.LocationCallback
import com.google.android.gms.location.LocationRequest
import com.google.android.gms.location.LocationResult
import com.google.android.gms.location.LocationServices
import com.google.android.gms.location.Priority

data class GnssFusionSnapshot(
    val lat: Double = 25.03396,
    val lng: Double = 121.56447,
    val speedKmh: Float = 0f,
    val accuracyM: Float = 99f,
    val satsUsed: Int = 0,
    val activeConstellations: String = "SEARCHING"
)

/**
 * Multi-Constellation GNSS Fusion Tracker:
 * 1. Subscribes to Android native GnssStatus.Callback to track live satellites used in fix
 *    across GPS, GLONASS, Galileo, BeiDou, and QZSS.
 * 2. Fuses native LocationManager.GPS_PROVIDER with Google FusedLocationProviderClient using
 *    inverse-variance (1 / accuracy^2) weighting + EMA velocity filter + <1.2 km/h drift clamp.
 * 3. Automatically degrades to pure native multi-constellation GNSS on devices without GMS.
 */
class GnssFusionTracker(
    private val context: Context,
    private val onSnapshot: (GnssFusionSnapshot) -> Unit
) {
    private val handler = Handler(Looper.getMainLooper())
    private val locationManager = context.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    private val fusedClient: FusedLocationProviderClient =
        LocationServices.getFusedLocationProviderClient(context)

    private var started = false
    private var lastFusedLoc: Location? = null
    private var lastFusedAtMs: Long = 0L
    private var lastNativeLoc: Location? = null
    private var lastNativeAtMs: Long = 0L

    private var filteredSpeedKmh: Float = 0f
    private var satsUsed: Int = 0
    private var activeConstellations: String = "SEARCHING"
    private var snapshot = GnssFusionSnapshot()

    private val gnssStatusCallback = object : GnssStatus.Callback() {
        override fun onSatelliteStatusChanged(status: GnssStatus) {
            var gps = 0
            var glo = 0
            var gal = 0
            var bds = 0
            var qzss = 0
            var totalUsed = 0

            for (i in 0 until status.satelliteCount) {
                if (!status.usedInFix(i)) continue
                totalUsed++
                when (status.getConstellationType(i)) {
                    GnssStatus.CONSTELLATION_GPS -> gps++
                    GnssStatus.CONSTELLATION_GLONASS -> glo++
                    GnssStatus.CONSTELLATION_GALILEO -> gal++
                    GnssStatus.CONSTELLATION_BEIDOU -> bds++
                    GnssStatus.CONSTELLATION_QZSS -> qzss++
                }
            }

            val parts = mutableListOf<String>()
            if (gps > 0) parts.add("GPS")
            if (glo > 0) parts.add("GLO")
            if (gal > 0) parts.add("GAL")
            if (bds > 0) parts.add("BDS")
            if (qzss > 0) parts.add("QZSS")

            satsUsed = totalUsed
            activeConstellations = if (parts.isNotEmpty()) parts.joinToString("+") else "SEARCHING"
            recomputeAndEmit()
        }
    }

    private val fusedCallback = object : LocationCallback() {
        override fun onLocationResult(result: LocationResult) {
            val loc = result.lastLocation ?: return
            lastFusedLoc = loc
            lastFusedAtMs = System.currentTimeMillis()
            recomputeAndEmit()
        }
    }

    private val nativeListener = object : LocationListener {
        override fun onLocationChanged(location: Location) {
            lastNativeLoc = location
            lastNativeAtMs = System.currentTimeMillis()
            recomputeAndEmit()
        }

        @Deprecated("Deprecated in API 29")
        override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) {}
        override fun onProviderEnabled(provider: String) {}
        override fun onProviderDisabled(provider: String) {}
    }

    @SuppressLint("MissingPermission")
    fun start() {
        if (started) return
        val fine = ContextCompat.checkSelfPermission(context, Manifest.permission.ACCESS_FINE_LOCATION)
        if (fine != PackageManager.PERMISSION_GRANTED) return
        started = true

        // 1. Register multi-constellation GNSS satellite status listener
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                locationManager.registerGnssStatusCallback(
                    ContextCompat.getMainExecutor(context),
                    gnssStatusCallback
                )
            } else {
                @Suppress("DEPRECATION")
                locationManager.registerGnssStatusCallback(gnssStatusCallback, handler)
            }
        } catch (_: SecurityException) {
        }

        // 2. Native multi-constellation hardware GNSS receiver (GPS/GLONASS/Galileo/BeiDou/QZSS)
        try {
            if (locationManager.isProviderEnabled(LocationManager.GPS_PROVIDER)) {
                locationManager.requestLocationUpdates(
                    LocationManager.GPS_PROVIDER,
                    1000L,
                    0f,
                    nativeListener,
                    Looper.getMainLooper()
                )
            }
        } catch (_: Exception) {
        }

        // 3. Google FusedLocationProviderClient (IMU + Wi-Fi + Cell + GNSS fusion; optional fallback)
        try {
            val req = LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 1000L)
                .setMinUpdateIntervalMillis(500L)
                .build()
            fusedClient.requestLocationUpdates(req, fusedCallback, Looper.getMainLooper())
        } catch (_: Exception) {
        }
    }

    @SuppressLint("MissingPermission")
    fun stop() {
        if (!started) return
        started = false
        try {
            locationManager.unregisterGnssStatusCallback(gnssStatusCallback)
        } catch (_: Exception) {
        }
        try {
            locationManager.removeUpdates(nativeListener)
        } catch (_: Exception) {
        }
        try {
            fusedClient.removeLocationUpdates(fusedCallback)
        } catch (_: Exception) {
        }
    }

    private fun recomputeAndEmit() {
        val now = System.currentTimeMillis()
        val fLoc = lastFusedLoc?.takeIf { now - lastFusedAtMs <= 5000L }
        val nLoc = lastNativeLoc?.takeIf { now - lastNativeAtMs <= 5000L }

        if (fLoc == null && nLoc == null) {
            snapshot = snapshot.copy(
                satsUsed = satsUsed,
                activeConstellations = activeConstellations
            )
            onSnapshot(snapshot)
            return
        }

        val fusedLat: Double
        val fusedLng: Double
        val fusedAcc: Float
        val rawSpeedKmh: Float

        if (fLoc != null && nLoc != null) {
            val fAcc = fLoc.accuracy.coerceAtLeast(1f)
            val nAcc = nLoc.accuracy.coerceAtLeast(1f)
            val wF = 1f / (fAcc * fAcc)
            val wN = 1f / (nAcc * nAcc)
            val wSum = wF + wN

            fusedLat = (fLoc.latitude * wF + nLoc.latitude * wN) / wSum
            fusedLng = (fLoc.longitude * wF + nLoc.longitude * wN) / wSum
            fusedAcc = kotlin.math.min(fAcc, nAcc)

            val fSpd = if (fLoc.hasSpeed()) (fLoc.speed * 3.6f).coerceAtLeast(0f) else null
            val nSpd = if (nLoc.hasSpeed()) (nLoc.speed * 3.6f).coerceAtLeast(0f) else null
            rawSpeedKmh = when {
                fSpd != null && nSpd != null -> (fSpd * wF + nSpd * wN) / wSum
                fSpd != null -> fSpd
                nSpd != null -> nSpd
                else -> 0f
            }
        } else {
            val single = fLoc ?: nLoc!!
            fusedLat = single.latitude
            fusedLng = single.longitude
            fusedAcc = single.accuracy.coerceAtLeast(1f)
            rawSpeedKmh = if (single.hasSpeed()) (single.speed * 3.6f).coerceAtLeast(0f) else 0f
        }

        // EMA velocity smoothing + stationary GNSS drift clamp (< 1.2 km/h -> 0.0 km/h)
        val alpha = 0.65f
        val smoothed = if (filteredSpeedKmh > 0f) {
            filteredSpeedKmh * (1f - alpha) + rawSpeedKmh * alpha
        } else {
            rawSpeedKmh
        }
        filteredSpeedKmh = if (smoothed < 1.2f) 0f else smoothed

        snapshot = GnssFusionSnapshot(
            lat = fusedLat,
            lng = fusedLng,
            speedKmh = filteredSpeedKmh,
            accuracyM = fusedAcc,
            satsUsed = satsUsed,
            activeConstellations = activeConstellations
        )
        onSnapshot(snapshot)
    }
}
`},{path:`app/src/main/java/com/smartbike/v26/ContactPrefs.kt`,category:`kotlin`,description:`應用內設定本機儲存（緊急聯絡人、BLE 配對碼、防盜手機警報、SOS 顯示模式與獨立導航／簡訊地圖）`,content:`package com.smartbike.v26

import android.content.Context

data class EmergencyContactConfig(
    val name: String,
    val phone: String,
    val countdownSec: Int,
    val autoSendSms: Boolean,
    val navMapApp: String,        // "google" or "amap" (Navigation jump app)
    val smsMapApp: String,        // "google" or "amap" (SOS SMS map link)
    val sosDisplayMode: String,   // "fullscreen" or "popup"
    val theftPhoneAlarm: Boolean, // Phone notification + loud alarm siren on theft ALARM
    val turnSignalSound: Boolean, // Rhythmic crisp tick sound on left/right turn signal
    val pairingPin: String        // 4-8 alphanumeric BLE pairing PIN
)

object ContactPrefs {
    private const val PREFS_NAME = "smart_bike_sos_prefs"
    private const val KEY_NAME = "name"
    private const val KEY_PHONE = "phone"
    private const val KEY_COUNTDOWN = "countdown"
    private const val KEY_SMS = "auto_sms"
    private const val KEY_LEGACY_MAP_APP = "map_app"
    private const val KEY_NAV_MAP_APP = "nav_map_app"
    private const val KEY_SMS_MAP_APP = "sms_map_app"
    private const val KEY_SOS_DISPLAY_MODE = "sos_display_mode"
    private const val KEY_THEFT_PHONE_ALARM = "theft_phone_alarm"
    private const val KEY_TURN_SIGNAL_SOUND = "turn_signal_sound"
    private const val KEY_PAIRING_PIN = "pairing_pin"

    fun sanitizePin(raw: String?): String {
        val cleaned = (raw ?: "").uppercase().replace(Regex("[^A-Z0-9]"), "").take(8)
        return if (cleaned.length >= 4) cleaned else "${d}"
    }

    fun load(context: Context): EmergencyContactConfig {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val legacyMap = prefs.getString(KEY_LEGACY_MAP_APP, null)
        val navMap = prefs.getString(KEY_NAV_MAP_APP, legacyMap ?: "${o}") ?: "${o}"
        val smsMap = prefs.getString(KEY_SMS_MAP_APP, legacyMap ?: "${s}") ?: "${s}"
        val sosMode = prefs.getString(KEY_SOS_DISPLAY_MODE, "${c}") ?: "${c}"
        return EmergencyContactConfig(
            name = prefs.getString(KEY_NAME, "${n}") ?: "${n}",
            phone = prefs.getString(KEY_PHONE, "${r}") ?: "${r}",
            countdownSec = prefs.getInt(KEY_COUNTDOWN, ${i}),
            autoSendSms = prefs.getBoolean(KEY_SMS, ${a}),
            navMapApp = if (navMap == "amap") "amap" else "google",
            smsMapApp = if (smsMap == "amap") "amap" else "google",
            sosDisplayMode = if (sosMode == "popup") "popup" else "fullscreen",
            theftPhoneAlarm = prefs.getBoolean(KEY_THEFT_PHONE_ALARM, ${l}),
            turnSignalSound = prefs.getBoolean(KEY_TURN_SIGNAL_SOUND, ${u}),
            pairingPin = sanitizePin(prefs.getString(KEY_PAIRING_PIN, "${d}"))
        )
    }

    fun save(context: Context, config: EmergencyContactConfig) {
        val cleanNav = if (config.navMapApp == "amap") "amap" else "google"
        val cleanSms = if (config.smsMapApp == "amap") "amap" else "google"
        val cleanSosMode = if (config.sosDisplayMode == "popup") "popup" else "fullscreen"
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_NAME, config.name.ifBlank { "${n}" })
            .putString(KEY_PHONE, config.phone.replace(Regex("[^\\\\d+]"), "").ifBlank { "${r}" })
            .putInt(KEY_COUNTDOWN, config.countdownSec.coerceIn(5, 30))
            .putBoolean(KEY_SMS, config.autoSendSms)
            .putString(KEY_LEGACY_MAP_APP, cleanNav)
            .putString(KEY_NAV_MAP_APP, cleanNav)
            .putString(KEY_SMS_MAP_APP, cleanSms)
            .putString(KEY_SOS_DISPLAY_MODE, cleanSosMode)
            .putBoolean(KEY_THEFT_PHONE_ALARM, config.theftPhoneAlarm)
            .putBoolean(KEY_TURN_SIGNAL_SOUND, config.turnSignalSound)
            .putString(KEY_PAIRING_PIN, sanitizePin(config.pairingPin))
            .apply()
    }
}
`},{path:`app/src/main/java/com/smartbike/v26/SosCallManager.kt`,category:`kotlin`,description:`摔車倒數計時器、自動直撥電話 (ACTION_CALL) 與 Google Maps 定位簡訊`,content:`package com.smartbike.v26

import android.Manifest
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.CountDownTimer
import android.telephony.SmsManager
import androidx.core.content.ContextCompat
import java.util.Locale

class SosCallManager(private val context: Context) {
    private var timer: CountDownTimer? = null
    var isCountingDown: Boolean = false
        private set
    var remainingSec: Int = 0
        private set
    var isDispatched: Boolean = false
        private set

    fun startIfIdle(
        lat: Double,
        lng: Double,
        speedKmh: Float,
        tiltDeg: Int,
        satsUsed: Int = 0,
        accuracyM: Float = 99f,
        constellations: String = "",
        onTickUpdate: (remaining: Int, dispatched: Boolean) -> Unit
    ) {
        if (isCountingDown || isDispatched) return
        val cfg = ContactPrefs.load(context)
        isCountingDown = true
        remainingSec = cfg.countdownSec
        onTickUpdate(remainingSec, false)

        timer = object : CountDownTimer(cfg.countdownSec * 1000L, 1000L) {
            override fun onTick(millisUntilFinished: Long) {
                remainingSec = ((millisUntilFinished + 999L) / 1000L).toInt().coerceAtLeast(1)
                onTickUpdate(remainingSec, false)
            }

            override fun onFinish() {
                isCountingDown = false
                remainingSec = 0
                isDispatched = true
                dispatchCallAndSms(cfg, lat, lng, speedKmh, tiltDeg, satsUsed, accuracyM, constellations)
                onTickUpdate(0, true)
            }
        }.start()
    }

    fun cancel(onCanceled: () -> Unit) {
        timer?.cancel()
        timer = null
        isCountingDown = false
        remainingSec = 0
        isDispatched = false
        onCanceled()
    }

    private fun dispatchCallAndSms(
        cfg: EmergencyContactConfig,
        lat: Double,
        lng: Double,
        speedKmh: Float,
        tiltDeg: Int,
        satsUsed: Int,
        accuracyM: Float,
        constellations: String
    ) {
        val phone = cfg.phone.replace(Regex("[^\\\\d+]"), "")
        if (phone.isBlank()) return

        // 1. Send Map Multi-Constellation GNSS SMS using independent smsMapApp option
        if (cfg.autoSendSms && hasPermission(Manifest.permission.SEND_SMS)) {
            val mapUrl = if (cfg.smsMapApp == "amap") {
                String.format(
                    Locale.US,
                    "https://uri.amap.com/marker?position=%.5f,%.5f&name=ESP32_SOS&coordinate=wgs84&callnative=1",
                    lng,
                    lat
                )
            } else {
                String.format(Locale.US, "https://maps.google.com/?q=%.5f,%.5f", lat, lng)
            }
            val gnssInfo = if (satsUsed > 0) {
                String.format(
                    Locale.US,
                    "多星系 GNSS(%d顆 %s ±%.1fm)",
                    satsUsed,
                    constellations.ifBlank { "MULTI" },
                    accuracyM
                )
            } else {
                "多星系 GNSS"
            }
            val msg = String.format(
                Locale.US,
                "【ESP32 智慧車燈 SOS】%s 您好，偵測單車摔車(傾角 %d°、時速 %.1f km/h)且騎士未取消警報，請立即確認安全！%s 定位：%s",
                cfg.name,
                tiltDeg,
                speedKmh,
                gnssInfo,
                mapUrl
            )
            try {
                val smsManager = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    context.getSystemService(SmsManager::class.java)
                } else {
                    @Suppress("DEPRECATION")
                    SmsManager.getDefault()
                }
                val parts = smsManager.divideMessage(msg)
                smsManager.sendMultipartTextMessage(phone, null, parts, null, null)
            } catch (_: SecurityException) {
            }
        }

        // 2. Direct Emergency Phone Call (ACTION_CALL)
        if (hasPermission(Manifest.permission.CALL_PHONE)) {
            try {
                val intent = Intent(Intent.ACTION_CALL).apply {
                    data = Uri.parse("tel:$phone")
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                }
                context.startActivity(intent)
            } catch (_: SecurityException) {
            }
        }
    }

    private fun hasPermission(permission: String): Boolean {
        return ContextCompat.checkSelfPermission(context, permission) == PackageManager.PERMISSION_GRANTED
    }
}
`},{path:`app/src/main/java/com/smartbike/v26/BleBikeService.kt`,category:`kotlin`,description:`背景 BLE GATT 連線、多星系 GNSS 融合時速／時間同步、自動重連與 SOS 監控服務`,content:`package com.smartbike.v26

import android.Manifest
import android.annotation.SuppressLint
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothGatt
import android.bluetooth.BluetoothGattCallback
import android.bluetooth.BluetoothGattCharacteristic
import android.bluetooth.BluetoothGattDescriptor
import android.bluetooth.BluetoothManager
import android.bluetooth.BluetoothProfile
import android.bluetooth.le.ScanCallback
import android.bluetooth.le.ScanFilter
import android.bluetooth.le.ScanResult
import android.bluetooth.le.ScanSettings
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.media.AudioAttributes
import android.media.AudioManager
import android.media.MediaPlayer
import android.media.RingtoneManager
import android.media.ToneGenerator
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.ParcelUuid
import android.os.SystemClock
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat

class BleBikeService : Service() {
    companion object {
        private const val CHANNEL_ID = "esp32_bike_ble_channel"
        private const val CHANNEL_THEFT_ALARM_ID = "esp32_bike_theft_alarm_v265"
        private const val NOTIF_ID = 2601
        private const val NOTIF_THEFT_ALARM_ID = 2605
    }

    private val handler = Handler(Looper.getMainLooper())
    private var bluetoothAdapter: BluetoothAdapter? = null
    private var gatt: BluetoothGatt? = null
    private var syncChar: BluetoothGattCharacteristic? = null
    private var cmdChar: BluetoothGattCharacteristic? = null

    private lateinit var gnssTracker: GnssFusionTracker
    private lateinit var sosCallManager: SosCallManager

    private var telemetry = BikeTelemetry()
    private var gnssSnapshot = GnssFusionSnapshot()
    private var isScanning = false
    private var pinVerified = false
    private var servicesDiscovered = false
    private var lastCmdWriteMs = 0L
    private var pendingSosAck = 0
    private var theftSirenActive = false
    private var theftAlarmTriggeredInEpisode = false
    private var alarmPlayer: MediaPlayer? = null
    private var fallbackToneGen: ToneGenerator? = null
    private var turnToneGen: ToneGenerator? = null
    private var turnBeepActive = false

    private val fallbackAlarmToneRunnable = object : Runnable {
        override fun run() {
            if (!theftSirenActive) return
            try {
                fallbackToneGen?.startTone(ToneGenerator.TONE_CDMA_EMERGENCY_RINGBACK, 450)
            } catch (_: RuntimeException) {
            }
            handler.postDelayed(this, 680L)
        }
    }

    private val turnBeepTicker = object : Runnable {
        override fun run() {
            val shouldBeep = telemetry.connected &&
                pinVerified &&
                (telemetry.turn == "L" || telemetry.turn == "R") &&
                ContactPrefs.load(this@BleBikeService).turnSignalSound &&
                !theftSirenActive &&
                !telemetry.crashSos
            if (!shouldBeep) {
                turnBeepActive = false
                return
            }
            try {
                if (turnToneGen == null) {
                    turnToneGen = ToneGenerator(AudioManager.STREAM_NOTIFICATION, 85)
                }
                turnToneGen?.startTone(ToneGenerator.TONE_PROP_BEEP, 55)
            } catch (_: RuntimeException) {
            }
            handler.postDelayed(this, 800L)
        }
    }

    private fun startTurnSignalBeepIfNeeded() {
        if (turnBeepActive) return
        if (!ContactPrefs.load(this).turnSignalSound || theftSirenActive || telemetry.crashSos) return
        turnBeepActive = true
        handler.removeCallbacks(turnBeepTicker)
        handler.post(turnBeepTicker)
    }

    private fun stopTurnSignalBeep() {
        turnBeepActive = false
        handler.removeCallbacks(turnBeepTicker)
        try {
            turnToneGen?.stopTone()
        } catch (_: RuntimeException) {
        }
    }

    private val commandReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            handleControlAction(intent?.action)
        }
    }

    private fun handleControlAction(action: String?) {
        when (action) {
            BikeBroadcast.ACTION_CANCEL_SOS -> {
                sosCallManager.cancel {
                    pendingSosAck = 1
                    if (pinVerified) writeCommand("CANCEL_SOS")
                    broadcastState()
                }
            }
            BikeBroadcast.ACTION_DISARM_THEFT -> {
                stopTheftPhoneAlarm(cancelNotification = true)
                theftAlarmTriggeredInEpisode = false
                if (pinVerified) {
                    writeCommand("DISARM_THEFT")
                    telemetry = telemetry.copy(alarmState = "OFF")
                    broadcastState()
                    // Safety retry in case a previous GATT write was still in flight
                    handler.postDelayed({
                        if (telemetry.connected && pinVerified) {
                            writeCommand("DISARM_THEFT")
                        }
                    }, 320L)
                }
            }
            BikeBroadcast.ACTION_ARM_THEFT -> {
                if (pinVerified) {
                    writeCommand("ARM_THEFT")
                    telemetry = telemetry.copy(alarmState = "ARMED")
                    broadcastState()
                }
            }
            BikeBroadcast.ACTION_SILENCE_THEFT_ALARM -> {
                stopTheftPhoneAlarm(cancelNotification = false)
                broadcastState()
            }
            BikeBroadcast.ACTION_RETRY_PIN -> {
                if (telemetry.connected) {
                    pinVerified = false
                    telemetry = telemetry.copy(pinVerified = false, turn = "OFF", brakeLevel = 0, alarmState = "OFF")
                    updateNotification("BLE 已連線 · 重新驗證配對碼中...")
                    sendPairingPin()
                    broadcastState()
                }
            }
        }
    }

    private val syncTicker = object : Runnable {
        override fun run() {
            pushPhoneSync()
            broadcastState()
            handler.postDelayed(this, 1000L)
        }
    }

    override fun onCreate() {
        super.onCreate()
        sosCallManager = SosCallManager(this)
        gnssTracker = GnssFusionTracker(this) { snap ->
            gnssSnapshot = snap
        }
        val btMgr = getSystemService(Context.BLUETOOTH_SERVICE) as BluetoothManager
        bluetoothAdapter = btMgr.adapter

        val filter = IntentFilter().apply {
            addAction(BikeBroadcast.ACTION_CANCEL_SOS)
            addAction(BikeBroadcast.ACTION_DISARM_THEFT)
            addAction(BikeBroadcast.ACTION_ARM_THEFT)
            addAction(BikeBroadcast.ACTION_SILENCE_THEFT_ALARM)
            addAction(BikeBroadcast.ACTION_RETRY_PIN)
        }
        ContextCompat.registerReceiver(
            this,
            commandReceiver,
            filter,
            ContextCompat.RECEIVER_NOT_EXPORTED
        )

        startForeground(NOTIF_ID, buildNotification("正在搜尋 ESP32_BikeLight_v26..."))
        gnssTracker.start()
        startBleScan()
        handler.post(syncTicker)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val action = intent?.action
        if (action == BikeBroadcast.ACTION_DISARM_THEFT || action == BikeBroadcast.ACTION_SILENCE_THEFT_ALARM) {
            handleControlAction(action)
            return START_STICKY
        }
        gnssTracker.start()
        if (!telemetry.connected && !isScanning) {
            startBleScan()
        }
        return START_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? = null

    @SuppressLint("MissingPermission")
    override fun onDestroy() {
        stopTurnSignalBeep()
        try {
            turnToneGen?.release()
        } catch (_: RuntimeException) {
        }
        turnToneGen = null
        stopTheftPhoneAlarm(cancelNotification = true)
        handler.removeCallbacksAndMessages(null)
        unregisterReceiver(commandReceiver)
        gnssTracker.stop()
        stopBleScan()
        gatt?.close()
        gatt = null
        super.onDestroy()
    }

    private fun buildNotification(statusText: String): Notification {
        val manager = getSystemService(NotificationManager::class.java)
        val channel = NotificationChannel(
            CHANNEL_ID,
            "ESP32 智慧車燈 BLE 服務",
            NotificationManager.IMPORTANCE_LOW
        )
        manager.createNotificationChannel(channel)

        val openIntent = PendingIntent.getActivity(
            this,
            0,
            Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        return NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle("ESP32 智慧車燈 v2.6.5")
            .setContentText(statusText)
            .setSmallIcon(android.R.drawable.stat_sys_data_bluetooth)
            .setContentIntent(openIntent)
            .setOngoing(true)
            .build()
    }

    private fun updateNotification(text: String) {
        val manager = getSystemService(NotificationManager::class.java)
        manager.notify(NOTIF_ID, buildNotification(text))
    }

    private fun startTheftPhoneAlarm() {
        if (theftSirenActive) return
        val cfg = ContactPrefs.load(this)
        if (!cfg.theftPhoneAlarm) return

        theftSirenActive = true
        postTheftAlarmNotification()

        // 1. Play custom bundled MP3 alarm (res/raw/theft_alarm_custom.mp3) on STREAM_ALARM, falling back to system alarm
        try {
            alarmPlayer?.release()
            val customResId = resources.getIdentifier("theft_alarm_custom", "raw", packageName)
            if (customResId != 0) {
                alarmPlayer = MediaPlayer().apply {
                    setAudioAttributes(
                        AudioAttributes.Builder()
                            .setUsage(AudioAttributes.USAGE_ALARM)
                            .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                            .build()
                    )
                    resources.openRawResourceFd(customResId).use { afd ->
                        setDataSource(afd.fileDescriptor, afd.startOffset, afd.length)
                    }
                    isLooping = true
                    prepare()
                    start()
                }
            } else {
                val alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM)
                    ?: RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE)
                if (alarmUri != null) {
                    alarmPlayer = MediaPlayer().apply {
                        setAudioAttributes(
                            AudioAttributes.Builder()
                                .setUsage(AudioAttributes.USAGE_ALARM)
                                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                                .build()
                        )
                        setDataSource(this@BleBikeService, alarmUri)
                        isLooping = true
                        prepare()
                        start()
                    }
                } else {
                    startFallbackAlarmTone()
                }
            }
        } catch (_: Exception) {
            startFallbackAlarmTone()
        }

        // 2. Strong repeating vibration alert
        try {
            val pattern = longArrayOf(0, 450, 220, 450, 220, 650)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                val vm = getSystemService(VibratorManager::class.java)
                vm?.defaultVibrator?.vibrate(VibrationEffect.createWaveform(pattern, 0))
            } else {
                @Suppress("DEPRECATION")
                val vib = getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
                vib?.vibrate(VibrationEffect.createWaveform(pattern, 0))
            }
        } catch (_: Exception) {
        }
    }

    private fun startFallbackAlarmTone() {
        try {
            fallbackToneGen?.release()
            fallbackToneGen = ToneGenerator(AudioManager.STREAM_ALARM, 100)
            handler.removeCallbacks(fallbackAlarmToneRunnable)
            handler.post(fallbackAlarmToneRunnable)
        } catch (_: Exception) {
        }
    }

    private fun stopTheftPhoneAlarm(cancelNotification: Boolean) {
        theftSirenActive = false
        handler.removeCallbacks(fallbackAlarmToneRunnable)
        try {
            alarmPlayer?.stop()
            alarmPlayer?.release()
        } catch (_: Exception) {
        }
        alarmPlayer = null
        try {
            fallbackToneGen?.stopTone()
            fallbackToneGen?.release()
        } catch (_: Exception) {
        }
        fallbackToneGen = null
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                getSystemService(VibratorManager::class.java)?.defaultVibrator?.cancel()
            } else {
                @Suppress("DEPRECATION")
                (getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator)?.cancel()
            }
        } catch (_: Exception) {
        }
        if (cancelNotification) {
            getSystemService(NotificationManager::class.java).cancel(NOTIF_THEFT_ALARM_ID)
        }
    }

    private fun postTheftAlarmNotification() {
        val manager = getSystemService(NotificationManager::class.java)
        val alarmChannel = NotificationChannel(
            CHANNEL_THEFT_ALARM_ID,
            "單車防盜緊急警報",
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "偵測到單車被移動觸發防盜警報時立即推播通知並響起警報聲"
            enableVibration(true)
            vibrationPattern = longArrayOf(0, 400, 200, 400)
            setSound(null, null) // Siren sound is managed continuously by MediaPlayer on USAGE_ALARM
        }
        manager.createNotificationChannel(alarmChannel)

        val openIntent = PendingIntent.getActivity(
            this,
            2605,
            Intent(this, MainActivity::class.java).apply {
                addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP)
            },
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val disarmPending = PendingIntent.getService(
            this,
            2606,
            Intent(this, BleBikeService::class.java).setAction(BikeBroadcast.ACTION_DISARM_THEFT),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val silencePending = PendingIntent.getService(
            this,
            2607,
            Intent(this, BleBikeService::class.java).setAction(BikeBroadcast.ACTION_SILENCE_THEFT_ALARM),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )

        val notif = NotificationCompat.Builder(this, CHANNEL_THEFT_ALARM_ID)
            .setContentTitle("🚨 單車防盜警報觸發！")
            .setContentText("偵測到車身被移動！車燈與手機警報聲響起中，點此開啟或直接解除防盜。")
            .setSmallIcon(android.R.drawable.ic_dialog_alert)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setContentIntent(openIntent)
            .setOngoing(true)
            .addAction(android.R.drawable.ic_lock_idle_lock, "🔓 關閉防盜", disarmPending)
            .addAction(android.R.drawable.ic_lock_silent_mode, "🔇 靜音警報", silencePending)
            .build()
        manager.notify(NOTIF_THEFT_ALARM_ID, notif)
    }

    @SuppressLint("MissingPermission")
    private fun startBleScan() {
        val scanner = bluetoothAdapter?.bluetoothLeScanner ?: return
        if (!hasBleScanPermission()) return
        if (isScanning) return
        isScanning = true
        val filter = ScanFilter.Builder()
            .setServiceUuid(ParcelUuid(BikeBleUuids.SERVICE_UUID))
            .build()
        val settings = ScanSettings.Builder()
            .setScanMode(ScanSettings.SCAN_MODE_LOW_LATENCY)
            .build()
        scanner.startScan(listOf(filter), settings, scanCallback)
    }

    @SuppressLint("MissingPermission")
    private fun stopBleScan() {
        if (!isScanning) return
        isScanning = false
        if (hasBleScanPermission()) {
            bluetoothAdapter?.bluetoothLeScanner?.stopScan(scanCallback)
        }
    }

    private val scanCallback = object : ScanCallback() {
        @SuppressLint("MissingPermission")
        override fun onScanResult(callbackType: Int, result: ScanResult) {
            stopBleScan()
            if (!hasBleConnectPermission()) return
            updateNotification("已找到車燈，連線中...")
            gatt = result.device.connectGatt(this@BleBikeService, true, gattCallback)
        }
    }

    private val gattCallback = object : BluetoothGattCallback() {
        @SuppressLint("MissingPermission")
        override fun onConnectionStateChange(g: BluetoothGatt, status: Int, newState: Int) {
            if (newState == BluetoothProfile.STATE_CONNECTED) {
                pinVerified = false
                servicesDiscovered = false
                telemetry = BikeTelemetry(connected = true, pinVerified = false)
                updateNotification("BLE 已連線 · 協商 MTU 並驗證配對碼...")
                // v2.6.4: Request 128-byte ATT MTU so full telemetry (including ALM=ARMED) is never truncated at 20 bytes
                val requested = g.requestMtu(128)
                if (!requested) {
                    servicesDiscovered = true
                    g.discoverServices()
                } else {
                    handler.postDelayed({
                        if (!servicesDiscovered && telemetry.connected) {
                            servicesDiscovered = true
                            g.discoverServices()
                        }
                    }, 700L)
                }
                broadcastState()
            } else if (newState == BluetoothProfile.STATE_DISCONNECTED) {
                pinVerified = false
                servicesDiscovered = false
                telemetry = BikeTelemetry(connected = false, pinVerified = false)
                syncChar = null
                cmdChar = null
                handler.post { stopTurnSignalBeep() }
                updateNotification("BLE 已斷線，等待車燈重連...")
                broadcastState()
                handler.postDelayed({ startBleScan() }, 2500L)
            }
        }

        @SuppressLint("MissingPermission")
        override fun onMtuChanged(g: BluetoothGatt, mtu: Int, status: Int) {
            if (!servicesDiscovered) {
                servicesDiscovered = true
                g.discoverServices()
            }
        }

        @SuppressLint("MissingPermission")
        override fun onServicesDiscovered(g: BluetoothGatt, status: Int) {
            val service = g.getService(BikeBleUuids.SERVICE_UUID) ?: return
            val notifyChar = service.getCharacteristic(BikeBleUuids.CHAR_TELEMETRY)
            syncChar = service.getCharacteristic(BikeBleUuids.CHAR_PHONE_SYNC)
            cmdChar = service.getCharacteristic(BikeBleUuids.CHAR_COMMAND)

            var wroteDescriptor = false
            if (notifyChar != null) {
                g.setCharacteristicNotification(notifyChar, true)
                val desc = notifyChar.getDescriptor(BikeBleUuids.CCCD_UUID)
                if (desc != null) {
                    wroteDescriptor = true
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                        g.writeDescriptor(desc, BluetoothGattDescriptor.ENABLE_NOTIFICATION_VALUE)
                    } else {
                        @Suppress("DEPRECATION")
                        desc.value = BluetoothGattDescriptor.ENABLE_NOTIFICATION_VALUE
                        @Suppress("DEPRECATION")
                        g.writeDescriptor(desc)
                    }
                }
            }
            if (!wroteDescriptor) {
                handler.postDelayed({ sendPairingPin() }, 300L)
            }
        }

        override fun onDescriptorWrite(
            g: BluetoothGatt,
            descriptor: BluetoothGattDescriptor,
            status: Int
        ) {
            if (descriptor.uuid == BikeBleUuids.CCCD_UUID) {
                handler.postDelayed({ sendPairingPin() }, 120L)
            }
        }

        override fun onCharacteristicChanged(
            g: BluetoothGatt,
            characteristic: BluetoothGattCharacteristic,
            value: ByteArray
        ) {
            handleTelemetryBytes(value)
        }

        @Deprecated("Deprecated in API 33")
        override fun onCharacteristicChanged(
            g: BluetoothGatt,
            characteristic: BluetoothGattCharacteristic
        ) {
            @Suppress("DEPRECATION")
            val bytes = characteristic.value ?: return
            handleTelemetryBytes(bytes)
        }
    }

    private fun sendPairingPin() {
        val pin = ContactPrefs.load(this).pairingPin
        writeCommand("PIN=$pin")
    }

    private fun handleTelemetryBytes(bytes: ByteArray) {
        val parsed = BlePacketCodec.parseTelemetry(bytes.decodeToString())
        val wasVerified = pinVerified
        pinVerified = true
        telemetry = parsed.copy(connected = true, pinVerified = true)
        if (!wasVerified) {
            updateNotification("BLE 已連線 · 配對碼已驗證 · 多星系 GNSS 同步中")
        }

        if (parsed.alarmState == "ALARM") {
            if (!theftAlarmTriggeredInEpisode) {
                theftAlarmTriggeredInEpisode = true
                handler.post { startTheftPhoneAlarm() }
            }
        } else {
            theftAlarmTriggeredInEpisode = false
            if (parsed.alarmState == "OFF" && theftSirenActive) {
                handler.post { stopTheftPhoneAlarm(cancelNotification = true) }
            }
        }

        if ((parsed.turn == "L" || parsed.turn == "R") && parsed.alarmState == "OFF" && !parsed.crashSos) {
            handler.post { startTurnSignalBeepIfNeeded() }
        } else if (turnBeepActive) {
            handler.post { stopTurnSignalBeep() }
        }

        if (parsed.crashSos) {
            handler.post {
                sosCallManager.startIfIdle(
                    lat = gnssSnapshot.lat,
                    lng = gnssSnapshot.lng,
                    speedKmh = gnssSnapshot.speedKmh,
                    tiltDeg = parsed.tiltDeg,
                    satsUsed = gnssSnapshot.satsUsed,
                    accuracyM = gnssSnapshot.accuracyM,
                    constellations = gnssSnapshot.activeConstellations
                ) { _, _ ->
                    broadcastState()
                }
            }
        }
        broadcastState()
    }

    @SuppressLint("MissingPermission")
    private fun pushPhoneSync() {
        val g = gatt ?: return
        val ch = syncChar ?: return
        // Security gate: if BLE pairing PIN is not verified, stay connected only and send zero data
        if (!telemetry.connected || !pinVerified || !hasBleConnectPermission()) return
        // Avoid GATT write collision right after ARM_THEFT / DISARM_THEFT / PIN commands
        if (SystemClock.elapsedRealtime() - lastCmdWriteMs < 800L) return

        val epochSec = System.currentTimeMillis() / 1000L
        val payload = BlePacketCodec.encodePhoneSync(
            epochSec = epochSec,
            speedKmh = gnssSnapshot.speedKmh,
            satCount = gnssSnapshot.satsUsed,
            accuracyM = gnssSnapshot.accuracyM,
            sosAck = pendingSosAck
        )
        pendingSosAck = 0
        val data = payload.toByteArray(Charsets.UTF_8)

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            g.writeCharacteristic(ch, data, BluetoothGattCharacteristic.WRITE_TYPE_NO_RESPONSE)
        } else {
            @Suppress("DEPRECATION")
            ch.value = data
            @Suppress("DEPRECATION")
            g.writeCharacteristic(ch)
        }
    }

    @SuppressLint("MissingPermission")
    private fun writeCommand(cmd: String) {
        val g = gatt ?: return
        val ch = cmdChar ?: return
        if (!hasBleConnectPermission()) return
        lastCmdWriteMs = SystemClock.elapsedRealtime()
        val data = cmd.toByteArray(Charsets.UTF_8)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            g.writeCharacteristic(ch, data, BluetoothGattCharacteristic.WRITE_TYPE_DEFAULT)
        } else {
            @Suppress("DEPRECATION")
            ch.writeType = BluetoothGattCharacteristic.WRITE_TYPE_DEFAULT
            @Suppress("DEPRECATION")
            ch.value = data
            @Suppress("DEPRECATION")
            g.writeCharacteristic(ch)
        }
    }

    private fun broadcastState() {
        val intent = Intent(BikeBroadcast.ACTION_TELEMETRY).apply {
            setPackage(packageName)
            putExtra(BikeBroadcast.EXTRA_CONNECTED, telemetry.connected)
            putExtra(BikeBroadcast.EXTRA_PIN_VERIFIED, pinVerified)
            putExtra(BikeBroadcast.EXTRA_TURN, if (pinVerified) telemetry.turn else "OFF")
            putExtra(BikeBroadcast.EXTRA_BRAKE, if (pinVerified) telemetry.brakeLevel else 0)
            putExtra(BikeBroadcast.EXTRA_TAIL_MODE, telemetry.tailMode)
            putExtra(BikeBroadcast.EXTRA_CRASH_SOS, pinVerified && telemetry.crashSos)
            putExtra(BikeBroadcast.EXTRA_TILT_DEG, telemetry.tiltDeg)
            putExtra(BikeBroadcast.EXTRA_ALARM_STATE, if (pinVerified) telemetry.alarmState else "OFF")
            putExtra(BikeBroadcast.EXTRA_THEFT_SIREN_ACTIVE, theftSirenActive)
            putExtra(BikeBroadcast.EXTRA_GPS_SPEED, gnssSnapshot.speedKmh)
            putExtra(BikeBroadcast.EXTRA_GNSS_SATS, gnssSnapshot.satsUsed)
            putExtra(BikeBroadcast.EXTRA_GNSS_ACC, gnssSnapshot.accuracyM)
            putExtra(BikeBroadcast.EXTRA_GNSS_CONSTELLATIONS, gnssSnapshot.activeConstellations)
            putExtra(BikeBroadcast.EXTRA_SOS_REMAINING, sosCallManager.remainingSec)
            putExtra(BikeBroadcast.EXTRA_SOS_DISPATCHED, sosCallManager.isDispatched)
            putExtra(BikeBroadcast.EXTRA_LAT, gnssSnapshot.lat)
            putExtra(BikeBroadcast.EXTRA_LNG, gnssSnapshot.lng)
        }
        sendBroadcast(intent)
    }

    private fun hasBleScanPermission(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            ContextCompat.checkSelfPermission(this, Manifest.permission.BLUETOOTH_SCAN) ==
                PackageManager.PERMISSION_GRANTED
        } else {
            true
        }
    }

    private fun hasBleConnectPermission(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            ContextCompat.checkSelfPermission(this, Manifest.permission.BLUETOOTH_CONNECT) ==
                PackageManager.PERMISSION_GRANTED
        } else {
            true
        }
    }
}
`},{path:`app/src/main/java/com/smartbike/v26/FloatingHudService.kt`,category:`kotlin`,description:`地圖導航上層懸浮方向燈與時速儀表（TYPE_APPLICATION_OVERLAY + 拖曳 + SOS 取消按鈕）`,content:`package com.smartbike.v26

import android.annotation.SuppressLint
import android.app.Service
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.graphics.Color
import android.graphics.PixelFormat
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.provider.Settings
import android.view.Gravity
import android.view.LayoutInflater
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.Button
import android.widget.TextView
import androidx.core.content.ContextCompat
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class FloatingHudService : Service() {
    private lateinit var windowManager: WindowManager
    private var hudView: View? = null
    private lateinit var params: WindowManager.LayoutParams

    private val handler = Handler(Looper.getMainLooper())
    private val clockFmt = SimpleDateFormat("HH:mm:ss", Locale.getDefault())

    private var blinkPhase = true
    private var lastTurn = "OFF"
    private var lastBrake = 0
    private var lastSpeed = 0f
    private var lastGnssSats = 0
    private var lastGnssAcc = 99f
    private var lastConnected = false
    private var lastPinVerified = false
    private var lastAlarmState = "OFF"
    private var sosRemaining = 0
    private var sosDispatched = false
    private var isTranslucent = false

    private val blinkRunnable = object : Runnable {
        override fun run() {
            blinkPhase = !blinkPhase
            renderHud()
            handler.postDelayed(this, 400L)
        }
    }

    private val telemetryReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            if (intent?.action != BikeBroadcast.ACTION_TELEMETRY) return
            val nextTurn = intent.getStringExtra(BikeBroadcast.EXTRA_TURN) ?: "OFF"
            if (nextTurn != "OFF" && lastTurn == "OFF") {
                blinkPhase = true
            }
            lastConnected = intent.getBooleanExtra(BikeBroadcast.EXTRA_CONNECTED, false)
            lastPinVerified = intent.getBooleanExtra(BikeBroadcast.EXTRA_PIN_VERIFIED, false)
            lastTurn = nextTurn
            lastBrake = intent.getIntExtra(BikeBroadcast.EXTRA_BRAKE, 0)
            lastAlarmState = intent.getStringExtra(BikeBroadcast.EXTRA_ALARM_STATE) ?: "OFF"
            lastSpeed = intent.getFloatExtra(BikeBroadcast.EXTRA_GPS_SPEED, 0f)
            lastGnssSats = intent.getIntExtra(BikeBroadcast.EXTRA_GNSS_SATS, 0)
            lastGnssAcc = intent.getFloatExtra(BikeBroadcast.EXTRA_GNSS_ACC, 99f)
            sosRemaining = intent.getIntExtra(BikeBroadcast.EXTRA_SOS_REMAINING, 0)
            sosDispatched = intent.getBooleanExtra(BikeBroadcast.EXTRA_SOS_DISPATCHED, false)
            renderHud()
        }
    }

    @SuppressLint("ClickableViewAccessibility")
    override fun onCreate() {
        super.onCreate()
        if (!Settings.canDrawOverlays(this)) {
            stopSelf()
            return
        }

        windowManager = getSystemService(Context.WINDOW_SERVICE) as WindowManager
        hudView = LayoutInflater.from(this).inflate(R.layout.overlay_hud, null)

        params = WindowManager.LayoutParams(
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or
                WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or
                WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON,
            PixelFormat.TRANSLUCENT
        ).apply {
            gravity = Gravity.TOP or Gravity.CENTER_HORIZONTAL
            x = 0
            y = 180
        }

        val root = hudView!!
        var startX = 0
        var startY = 0
        var downX = 0f
        var downY = 0f
        var dragged = false

        root.setOnTouchListener { _, event ->
            when (event.action) {
                MotionEvent.ACTION_DOWN -> {
                    startX = params.x
                    startY = params.y
                    downX = event.rawX
                    downY = event.rawY
                    dragged = false
                    true
                }
                MotionEvent.ACTION_MOVE -> {
                    val dx = (event.rawX - downX).toInt()
                    val dy = (event.rawY - downY).toInt()
                    if (kotlin.math.abs(dx) > 10 || kotlin.math.abs(dy) > 10) dragged = true
                    params.x = startX + dx
                    params.y = startY + dy
                    windowManager.updateViewLayout(root, params)
                    true
                }
                MotionEvent.ACTION_UP -> {
                    if (!dragged) {
                        isTranslucent = !isTranslucent
                        root.alpha = if (isTranslucent) 0.78f else 0.96f
                    }
                    true
                }
                else -> false
            }
        }

        root.findViewById<Button>(R.id.btnOverlayCancelSos).setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_CANCEL_SOS).setPackage(packageName))
        }

        root.findViewById<Button>(R.id.btnOverlayDisarmTheft).setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_DISARM_THEFT).setPackage(packageName))
        }

        windowManager.addView(root, params)

        ContextCompat.registerReceiver(
            this,
            telemetryReceiver,
            IntentFilter(BikeBroadcast.ACTION_TELEMETRY),
            ContextCompat.RECEIVER_NOT_EXPORTED
        )
        handler.post(blinkRunnable)
    }

    private fun renderHud() {
        val root = hudView ?: return
        val tvLeft = root.findViewById<TextView>(R.id.tvHudLeft)
        val tvRight = root.findViewById<TextView>(R.id.tvHudRight)
        val tvSpeed = root.findViewById<TextView>(R.id.tvHudSpeed)
        val tvMeta = root.findViewById<TextView>(R.id.tvHudMeta)
        val btnSosCancel = root.findViewById<Button>(R.id.btnOverlayCancelSos)
        val btnDisarmTheft = root.findViewById<Button>(R.id.btnOverlayDisarmTheft)

        val verified = lastConnected && lastPinVerified
        val leftOn = verified && (lastTurn == "L" || lastTurn == "HAZ") && blinkPhase
        val rightOn = verified && (lastTurn == "R" || lastTurn == "HAZ") && blinkPhase

        tvLeft.setBackgroundColor(if (leftOn) Color.parseColor("#F59E0B") else Color.parseColor("#1E293B"))
        tvLeft.setTextColor(if (leftOn) Color.parseColor("#0F172A") else Color.parseColor("#64748B"))

        tvRight.setBackgroundColor(if (rightOn) Color.parseColor("#F59E0B") else Color.parseColor("#1E293B"))
        tvRight.setTextColor(if (rightOn) Color.parseColor("#0F172A") else Color.parseColor("#64748B"))

        tvSpeed.text = String.format(Locale.US, "%.1f km/h", lastSpeed)

        val statusSuffix = when {
            !lastConnected -> "等待 BLE"
            !lastPinVerified -> "配對碼未通過"
            lastAlarmState == "ALARM" -> "防盜警報!"
            lastAlarmState == "GRACE" -> "防盜移動!"
            lastAlarmState == "ARMED" -> "防盜警戒中"
            lastTurn == "HAZ" -> "雙黃燈閃爍"
            lastBrake == 2 -> "ESS 急煞!"
            lastBrake == 1 -> "煞車 100%"
            lastGnssSats > 0 -> String.format(Locale.US, "%d★ ±%.1fm", lastGnssSats, lastGnssAcc)
            else -> "GNSS 搜尋中"
        }
        tvMeta.text = "\${clockFmt.format(Date())} · $statusSuffix"
        tvMeta.setTextColor(
            when {
                lastConnected && !lastPinVerified -> Color.parseColor("#FBBF24")
                lastAlarmState == "ALARM" || lastAlarmState == "GRACE" -> Color.parseColor("#FB7185")
                lastAlarmState == "ARMED" || lastTurn == "HAZ" -> Color.parseColor("#FBBF24")
                lastBrake > 0 -> Color.parseColor("#FB7185")
                else -> Color.parseColor("#94A3B8")
            }
        )

        if (verified && lastAlarmState != "OFF") {
            btnDisarmTheft.visibility = View.VISIBLE
            btnDisarmTheft.text = when (lastAlarmState) {
                "ALARM" -> "🚨 防盜警報鳴叫中 — 點此遠端解除"
                "GRACE" -> "⚠ 偵測動車！點此立即解除防盜"
                else -> "🔒 防盜警戒中（BLE 不斷線）— 點此解除"
            }
        } else {
            btnDisarmTheft.visibility = View.GONE
        }

        if (sosRemaining > 0 || sosDispatched) {
            btnSosCancel.visibility = View.VISIBLE
            btnSosCancel.text = if (sosDispatched) {
                "SOS 已自動撥號（點此解除車燈）"
            } else {
                "摔車警報！\${sosRemaining} 秒後撥號（點此取消）"
            }
        } else {
            btnSosCancel.visibility = View.GONE
        }
    }

    override fun onDestroy() {
        handler.removeCallbacksAndMessages(null)
        try {
            unregisterReceiver(telemetryReceiver)
        } catch (_: IllegalArgumentException) {
        }
        hudView?.let { windowManager.removeView(it) }
        hudView = null
        super.onDestroy()
    }

    override fun onBind(intent: Intent?): IBinder? = null
}
`},{path:`app/src/main/java/com/smartbike/v26/MainActivity.kt`,category:`kotlin`,description:`主畫面單車儀表、獨立「⚙️ 應用設定」分頁、防盜手機警報靜音、全螢幕／彈窗 SOS 切換與獨立導航／簡訊地圖設定`,content:`package com.smartbike.v26

import android.Manifest
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import android.view.View
import android.widget.Button
import android.widget.CheckBox
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.RadioButton
import android.widget.TextView
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import java.util.Locale

class MainActivity : AppCompatActivity() {

    private lateinit var tvAppVersion: TextView
    private lateinit var tvFooterVersion: TextView
    private lateinit var btnTabDashboard: Button
    private lateinit var btnTabSettings: Button
    private lateinit var panelDashboard: LinearLayout
    private lateinit var panelSettings: LinearLayout

    // Dashboard Views
    private lateinit var tvBleStatus: TextView
    private lateinit var layoutTheftAlertBanner: LinearLayout
    private lateinit var tvTheftAlertMsg: TextView
    private lateinit var btnSilenceTheftAlarm: Button
    private lateinit var tvDashLeft: TextView
    private lateinit var tvDashRight: TextView
    private lateinit var tvDashSpeed: TextView
    private lateinit var tvDashGnss: TextView
    private lateinit var tvDashBrake: TextView
    private lateinit var btnCancelSos: Button
    private lateinit var btnDisarmTheft: Button
    private lateinit var btnArmTheft: Button
    private lateinit var btnStartOverlayMaps: Button
    private lateinit var tvSettingsSummary: TextView
    private lateinit var btnQuickOpenSettings: Button

    // In-App Full-Screen SOS Overlay Views
    private lateinit var sosFullscreenOverlay: FrameLayout
    private lateinit var tvSosFullTitle: TextView
    private lateinit var tvSosFullCountdown: TextView
    private lateinit var tvSosFullDetail: TextView
    private lateinit var btnSosFullCancel: Button
    private var sosPopupDialog: AlertDialog? = null

    // Dedicated In-App Settings Views
    private lateinit var etPairingPin: EditText
    private lateinit var etName: EditText
    private lateinit var etPhone: EditText
    private lateinit var etCountdown: EditText
    private lateinit var cbSms: CheckBox
    private lateinit var cbTheftPhoneAlarm: CheckBox
    private lateinit var cbTurnSignalSound: CheckBox
    private lateinit var rbNavGoogle: RadioButton
    private lateinit var rbNavAmap: RadioButton
    private lateinit var rbSmsGoogle: RadioButton
    private lateinit var rbSmsAmap: RadioButton
    private lateinit var rbSosFullscreen: RadioButton
    private lateinit var rbSosPopup: RadioButton

    private val handler = Handler(Looper.getMainLooper())
    private var activeTab = "dashboard"
    private var blinkPhase = true
    private var lastConnected = false
    private var lastPinVerified = false
    private var lastTurn = "OFF"
    private var lastBrake = 0
    private var lastAlarmState = "OFF"
    private var lastTheftSirenActive = false
    private var lastSpeed = 0f
    private var lastGnssSats = 0
    private var lastGnssAcc = 99f
    private var lastConstellations = "SEARCHING"
    private var lastSosRemain = 0
    private var lastSosDispatched = false
    private var lastTiltDeg = 0

    private val blinkRunnable = object : Runnable {
        override fun run() {
            blinkPhase = !blinkPhase
            renderDashboard()
            handler.postDelayed(this, 400L)
        }
    }

    private val permissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) {
        startBleService()
    }

    private val telemetryReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            if (intent?.action != BikeBroadcast.ACTION_TELEMETRY) return
            val nextTurn = intent.getStringExtra(BikeBroadcast.EXTRA_TURN) ?: "OFF"
            if (nextTurn != "OFF" && lastTurn == "OFF") {
                blinkPhase = true
            }
            lastConnected = intent.getBooleanExtra(BikeBroadcast.EXTRA_CONNECTED, false)
            lastPinVerified = intent.getBooleanExtra(BikeBroadcast.EXTRA_PIN_VERIFIED, false)
            lastTurn = nextTurn
            lastBrake = intent.getIntExtra(BikeBroadcast.EXTRA_BRAKE, 0)
            lastAlarmState = intent.getStringExtra(BikeBroadcast.EXTRA_ALARM_STATE) ?: "OFF"
            lastTheftSirenActive = intent.getBooleanExtra(BikeBroadcast.EXTRA_THEFT_SIREN_ACTIVE, false)
            lastSpeed = intent.getFloatExtra(BikeBroadcast.EXTRA_GPS_SPEED, 0f)
            lastGnssSats = intent.getIntExtra(BikeBroadcast.EXTRA_GNSS_SATS, 0)
            lastGnssAcc = intent.getFloatExtra(BikeBroadcast.EXTRA_GNSS_ACC, 99f)
            lastConstellations = intent.getStringExtra(BikeBroadcast.EXTRA_GNSS_CONSTELLATIONS) ?: "SEARCHING"
            lastSosRemain = intent.getIntExtra(BikeBroadcast.EXTRA_SOS_REMAINING, 0)
            lastSosDispatched = intent.getBooleanExtra(BikeBroadcast.EXTRA_SOS_DISPATCHED, false)
            lastTiltDeg = intent.getIntExtra(BikeBroadcast.EXTRA_TILT_DEG, 0)
            renderDashboard()
        }
    }

    private fun switchTab(tab: String) {
        activeTab = tab
        val isSettings = tab == "settings"
        panelDashboard.visibility = if (isSettings) View.GONE else View.VISIBLE
        panelSettings.visibility = if (isSettings) View.VISIBLE else View.GONE
        btnTabDashboard.backgroundTintList = android.content.res.ColorStateList.valueOf(
            Color.parseColor(if (!isSettings) "#2563EB" else "#1E293B")
        )
        btnTabSettings.backgroundTintList = android.content.res.ColorStateList.valueOf(
            Color.parseColor(if (isSettings) "#2563EB" else "#1E293B")
        )
    }

    private fun renderDashboard() {
        val verified = lastConnected && lastPinVerified

        tvBleStatus.text = when {
            !lastConnected -> "○ 等待 ESP32_BikeLight_v26 連線"
            !lastPinVerified -> "◐ BLE 已連線（配對碼不符，不傳資料）"
            lastAlarmState != "OFF" -> "● BLE 已連線 · 防盜警戒模式（不斷線）"
            else -> "● BLE 已連線 · 配對碼已驗證"
        }
        tvBleStatus.setTextColor(
            when {
                !lastConnected -> Color.parseColor("#94A3B8")
                !lastPinVerified -> Color.parseColor("#FBBF24")
                lastAlarmState == "ALARM" || lastAlarmState == "GRACE" -> Color.parseColor("#FB7185")
                else -> Color.parseColor("#34D399")
            }
        )

        if (verified && (lastAlarmState == "ALARM" || lastTheftSirenActive)) {
            layoutTheftAlertBanner.visibility = View.VISIBLE
            tvTheftAlertMsg.text = if (lastTheftSirenActive) {
                "🚨 防盜警報觸發！手機通知與警報聲響起中"
            } else {
                "🚨 車身防盜警報鳴叫中（手機警報已靜音）"
            }
            btnSilenceTheftAlarm.visibility = if (lastTheftSirenActive) View.VISIBLE else View.GONE
        } else {
            layoutTheftAlertBanner.visibility = View.GONE
        }

        val leftOn = verified && (lastTurn == "L" || lastTurn == "HAZ") && blinkPhase
        val rightOn = verified && (lastTurn == "R" || lastTurn == "HAZ") && blinkPhase
        tvDashLeft.setBackgroundColor(if (leftOn) Color.parseColor("#F59E0B") else Color.parseColor("#1E293B"))
        tvDashLeft.setTextColor(if (leftOn) Color.parseColor("#0F172A") else Color.parseColor("#64748B"))
        tvDashRight.setBackgroundColor(if (rightOn) Color.parseColor("#F59E0B") else Color.parseColor("#1E293B"))
        tvDashRight.setTextColor(if (rightOn) Color.parseColor("#0F172A") else Color.parseColor("#64748B"))

        tvDashSpeed.text = String.format(Locale.US, "%.1f", lastSpeed)
        tvDashGnss.text = if (lastGnssSats > 0) {
            String.format(
                Locale.US,
                "GNSS 融合 · %d 顆衛星 (±%.1fm) · %s",
                lastGnssSats,
                lastGnssAcc,
                lastConstellations
            )
        } else {
            "多星系 GNSS 搜尋中（GPS/GLO/GAL/BDS/QZSS）"
        }

        tvDashBrake.text = when {
            lastConnected && !lastPinVerified -> "配對碼未通過：僅保持連線，未接收／傳送任何資料"
            lastAlarmState == "ALARM" -> "🚨 防盜警報鳴叫中（手機通知＋警報聲已啟動）"
            lastAlarmState == "GRACE" -> "⚠ 偵測車身移動！3 秒緩衝中（可從手機解除）"
            lastAlarmState == "ARMED" -> "🔒 防盜警戒中（BLE 不中斷，隨時可手機解除）"
            lastBrake == 2 -> "ESS 急減速爆閃中！"
            lastBrake == 1 -> "煞車 100% 爆亮中"
            lastTurn == "HAZ" -> "⚠ 雙黃警示燈閃爍中"
            else -> "正常騎乘 · 多星系 GNSS 與時間同步中"
        }
        tvDashBrake.setTextColor(
            when {
                lastConnected && !lastPinVerified -> Color.parseColor("#FBBF24")
                lastAlarmState == "ALARM" || lastAlarmState == "GRACE" || lastBrake > 0 -> Color.parseColor("#FB7185")
                lastAlarmState == "ARMED" || lastTurn == "HAZ" -> Color.parseColor("#FBBF24")
                else -> Color.parseColor("#94A3B8")
            }
        )

        btnArmTheft.isEnabled = verified
        btnDisarmTheft.isEnabled = verified
        if (verified && lastAlarmState != "OFF") {
            btnDisarmTheft.backgroundTintList = android.content.res.ColorStateList.valueOf(
                if (lastAlarmState == "ALARM" || lastAlarmState == "GRACE") {
                    Color.parseColor("#E11D48")
                } else {
                    Color.parseColor("#D97706")
                }
            )
            btnDisarmTheft.text = when (lastAlarmState) {
                "ALARM" -> "🚨 關閉防盜警報"
                "GRACE" -> "⚠ 關閉防盜（動車）"
                else -> "🔓 關閉防盜（警戒中）"
            }
            btnArmTheft.text = "🔒 防盜警戒中"
            btnArmTheft.alpha = 0.65f
            btnDisarmTheft.alpha = 1.0f
        } else {
            btnDisarmTheft.backgroundTintList = android.content.res.ColorStateList.valueOf(
                Color.parseColor("#0F766E")
            )
            btnDisarmTheft.text = "🔓 關閉防盜"
            btnArmTheft.text = "🔒 開啟防盜"
            btnArmTheft.alpha = if (verified) 1.0f else 0.45f
            btnDisarmTheft.alpha = if (verified) 1.0f else 0.45f
        }

        renderSosPresentation()
    }

    private fun renderSosPresentation() {
        val sosActive = lastSosRemain > 0 || lastSosDispatched
        if (!sosActive) {
            btnCancelSos.visibility = View.GONE
            sosFullscreenOverlay.visibility = View.GONE
            sosPopupDialog?.dismiss()
            sosPopupDialog = null
            return
        }

        val cfg = ContactPrefs.load(this)
        btnCancelSos.visibility = View.VISIBLE
        btnCancelSos.text = if (lastSosDispatched) {
            "已撥號緊急聯絡人（點此遠端解除車燈 SOS）"
        } else {
            "偵測摔車！\${lastSosRemain} 秒後自動撥號 — 點此取消"
        }

        val smsMapLabel = if (cfg.smsMapApp == "amap") "高德地圖" else "Google Maps"
        val detailMsg = String.format(
            Locale.US,
            "聯絡人：%s (%s)\\n傾角 %d° · 時速 %.1f km/h · 定位簡訊：%s",
            cfg.name,
            cfg.phone,
            lastTiltDeg,
            lastSpeed,
            smsMapLabel
        )

        if (cfg.sosDisplayMode == "popup") {
            sosFullscreenOverlay.visibility = View.GONE
            val popupBody = if (lastSosDispatched) {
                "已自動撥號並發送定位簡訊！\\n\\n$detailMsg"
            } else {
                "偵測到單車摔車倒地，將於 \${lastSosRemain} 秒後自動求救！\\n\\n$detailMsg"
            }
            val dlg = sosPopupDialog
            if (dlg == null || !dlg.isShowing) {
                sosPopupDialog = AlertDialog.Builder(this)
                    .setTitle("🆘 摔車 SOS 緊急求救")
                    .setMessage(popupBody)
                    .setCancelable(false)
                    .setPositiveButton("我沒事，取消 SOS") { _, _ ->
                        sendBroadcast(Intent(BikeBroadcast.ACTION_CANCEL_SOS).setPackage(packageName))
                    }
                    .show()
            } else {
                dlg.setMessage(popupBody)
            }
        } else {
            // Default v2.6.5 in-app mode: Full-Screen SOS Takeover
            sosPopupDialog?.dismiss()
            sosPopupDialog = null
            sosFullscreenOverlay.visibility = View.VISIBLE
            tvSosFullTitle.text = if (lastSosDispatched) {
                "已自動撥打緊急聯絡人並送出定位簡訊"
            } else {
                "偵測到摔車倒地！即將自動求救"
            }
            tvSosFullCountdown.text = if (lastSosDispatched) "已通報" else "\${lastSosRemain}s"
            tvSosFullDetail.text = detailMsg
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        tvAppVersion = findViewById(R.id.tvAppVersion)
        tvFooterVersion = findViewById(R.id.tvFooterVersion)
        btnTabDashboard = findViewById(R.id.btnTabDashboard)
        btnTabSettings = findViewById(R.id.btnTabSettings)
        panelDashboard = findViewById(R.id.panelDashboard)
        panelSettings = findViewById(R.id.panelSettings)

        tvBleStatus = findViewById(R.id.tvBleStatus)
        layoutTheftAlertBanner = findViewById(R.id.layoutTheftAlertBanner)
        tvTheftAlertMsg = findViewById(R.id.tvTheftAlertMsg)
        btnSilenceTheftAlarm = findViewById(R.id.btnSilenceTheftAlarm)
        tvDashLeft = findViewById(R.id.tvDashLeft)
        tvDashRight = findViewById(R.id.tvDashRight)
        tvDashSpeed = findViewById(R.id.tvDashSpeed)
        tvDashGnss = findViewById(R.id.tvDashGnss)
        tvDashBrake = findViewById(R.id.tvDashBrake)
        btnCancelSos = findViewById(R.id.btnCancelSos)
        btnDisarmTheft = findViewById(R.id.btnDisarmTheft)
        btnArmTheft = findViewById(R.id.btnArmTheft)
        btnStartOverlayMaps = findViewById(R.id.btnStartOverlayMaps)
        tvSettingsSummary = findViewById(R.id.tvSettingsSummary)
        btnQuickOpenSettings = findViewById(R.id.btnQuickOpenSettings)

        sosFullscreenOverlay = findViewById(R.id.sosFullscreenOverlay)
        tvSosFullTitle = findViewById(R.id.tvSosFullTitle)
        tvSosFullCountdown = findViewById(R.id.tvSosFullCountdown)
        tvSosFullDetail = findViewById(R.id.tvSosFullDetail)
        btnSosFullCancel = findViewById(R.id.btnSosFullCancel)

        val pkgInfo = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            packageManager.getPackageInfo(packageName, android.content.pm.PackageManager.PackageInfoFlags.of(0))
        } else {
            @Suppress("DEPRECATION")
            packageManager.getPackageInfo(packageName, 0)
        }
        val vName = pkgInfo.versionName ?: "2.6.5"
        val vCode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            pkgInfo.longVersionCode
        } else {
            @Suppress("DEPRECATION")
            pkgInfo.versionCode.toLong()
        }
        tvAppVersion.text = "v$vName"
        tvFooterVersion.text = "ESP32 智慧車燈 App v$vName (Build $vCode) · 固定簽章直接覆蓋更新"

        etPairingPin = findViewById(R.id.etPairingPin)
        etName = findViewById(R.id.etContactName)
        etPhone = findViewById(R.id.etContactPhone)
        etCountdown = findViewById(R.id.etCountdownSec)
        cbSms = findViewById(R.id.cbAutoSms)
        cbTheftPhoneAlarm = findViewById(R.id.cbTheftPhoneAlarm)
        cbTurnSignalSound = findViewById(R.id.cbTurnSignalSound)
        rbNavGoogle = findViewById(R.id.rbNavGoogle)
        rbNavAmap = findViewById(R.id.rbNavAmap)
        rbSmsGoogle = findViewById(R.id.rbSmsGoogle)
        rbSmsAmap = findViewById(R.id.rbSmsAmap)
        rbSosFullscreen = findViewById(R.id.rbSosFullscreen)
        rbSosPopup = findViewById(R.id.rbSosPopup)

        loadSettingsIntoForm()
        switchTab("dashboard")

        btnTabDashboard.setOnClickListener { switchTab("dashboard") }
        btnTabSettings.setOnClickListener { switchTab("settings") }
        btnQuickOpenSettings.setOnClickListener { switchTab("settings") }

        rbNavGoogle.setOnClickListener { updateLaunchButtonLabel() }
        rbNavAmap.setOnClickListener { updateLaunchButtonLabel() }

        findViewById<Button>(R.id.btnSaveContact).setOnClickListener {
            val sec = etCountdown.text.toString().toIntOrNull() ?: 15
            val cleanPin = ContactPrefs.sanitizePin(etPairingPin.text.toString())
            etPairingPin.setText(cleanPin)
            ContactPrefs.save(
                this,
                EmergencyContactConfig(
                    name = etName.text.toString().trim(),
                    phone = etPhone.text.toString().trim(),
                    countdownSec = sec,
                    autoSendSms = cbSms.isChecked,
                    navMapApp = if (rbNavAmap.isChecked) "amap" else "google",
                    smsMapApp = if (rbSmsAmap.isChecked) "amap" else "google",
                    sosDisplayMode = if (rbSosPopup.isChecked) "popup" else "fullscreen",
                    theftPhoneAlarm = cbTheftPhoneAlarm.isChecked,
                    turnSignalSound = cbTurnSignalSound.isChecked,
                    pairingPin = cleanPin
                )
            )
            updateLaunchButtonLabel()
            updateSettingsSummary()
            sendBroadcast(Intent(BikeBroadcast.ACTION_RETRY_PIN).setPackage(packageName))
            Toast.makeText(this, "已儲存應用設定（配對碼 $cleanPin）", Toast.LENGTH_SHORT).show()
            switchTab("dashboard")
        }

        btnSilenceTheftAlarm.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_SILENCE_THEFT_ALARM).setPackage(packageName))
            Toast.makeText(this, "已靜音手機警報聲", Toast.LENGTH_SHORT).show()
        }

        btnDisarmTheft.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_DISARM_THEFT).setPackage(packageName))
            Toast.makeText(this, "已傳送 BLE 關閉防盜指令", Toast.LENGTH_SHORT).show()
        }

        btnArmTheft.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_ARM_THEFT).setPackage(packageName))
            Toast.makeText(this, "已傳送 BLE 開啟防盜指令（BLE 保持連線）", Toast.LENGTH_SHORT).show()
        }

        btnStartOverlayMaps.setOnClickListener {
            if (!Settings.canDrawOverlays(this)) {
                Toast.makeText(this, "請先允許「顯示在其他應用程式上層」權限", Toast.LENGTH_LONG).show()
                startActivity(
                    Intent(
                        Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                        Uri.parse("package:$packageName")
                    )
                )
                return@setOnClickListener
            }
            startBleService()
            startService(Intent(this, FloatingHudService::class.java))
            val savedCfg = ContactPrefs.load(this)
            val useAmap = savedCfg.navMapApp == "amap"
            val targetPkg = if (useAmap) "com.autonavi.minimap" else "com.google.android.apps.maps"
            val mapsIntent = packageManager.getLaunchIntentForPackage(targetPkg)
            if (mapsIntent != null) {
                startActivity(mapsIntent)
            } else {
                val appLabel = if (useAmap) "高德地圖" else "Google Maps"
                Toast.makeText(this, "懸浮儀表已啟動（未偵測到 $appLabel，可手動切換地圖 App）", Toast.LENGTH_LONG).show()
            }
        }

        findViewById<Button>(R.id.btnStopOverlay).setOnClickListener {
            stopService(Intent(this, FloatingHudService::class.java))
            Toast.makeText(this, "已關閉懸浮儀表", Toast.LENGTH_SHORT).show()
        }

        btnCancelSos.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_CANCEL_SOS).setPackage(packageName))
        }
        btnSosFullCancel.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_CANCEL_SOS).setPackage(packageName))
        }

        requestRuntimePermissions()
    }

    private fun loadSettingsIntoForm() {
        val saved = ContactPrefs.load(this)
        etPairingPin.setText(saved.pairingPin)
        etName.setText(saved.name)
        etPhone.setText(saved.phone)
        etCountdown.setText(saved.countdownSec.toString())
        cbSms.isChecked = saved.autoSendSms
        cbTheftPhoneAlarm.isChecked = saved.theftPhoneAlarm
        cbTurnSignalSound.isChecked = saved.turnSignalSound
        if (saved.navMapApp == "amap") rbNavAmap.isChecked = true else rbNavGoogle.isChecked = true
        if (saved.smsMapApp == "amap") rbSmsAmap.isChecked = true else rbSmsGoogle.isChecked = true
        if (saved.sosDisplayMode == "popup") rbSosPopup.isChecked = true else rbSosFullscreen.isChecked = true
        updateLaunchButtonLabel()
        updateSettingsSummary()
    }

    override fun onStart() {
        super.onStart()
        ContextCompat.registerReceiver(
            this,
            telemetryReceiver,
            IntentFilter(BikeBroadcast.ACTION_TELEMETRY),
            ContextCompat.RECEIVER_NOT_EXPORTED
        )
        handler.post(blinkRunnable)
    }

    override fun onStop() {
        super.onStop()
        handler.removeCallbacks(blinkRunnable)
        sosPopupDialog?.dismiss()
        sosPopupDialog = null
        unregisterReceiver(telemetryReceiver)
    }

    private fun requestRuntimePermissions() {
        val perms = mutableListOf(
            Manifest.permission.ACCESS_FINE_LOCATION,
            Manifest.permission.CALL_PHONE,
            Manifest.permission.SEND_SMS
        )
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            perms.add(Manifest.permission.BLUETOOTH_SCAN)
            perms.add(Manifest.permission.BLUETOOTH_CONNECT)
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            perms.add(Manifest.permission.POST_NOTIFICATIONS)
        }
        permissionLauncher.launch(perms.toTypedArray())
    }

    private fun updateLaunchButtonLabel() {
        btnStartOverlayMaps.text = if (rbNavAmap.isChecked) {
            "啟動懸浮方向燈並跳轉高德地圖"
        } else {
            "啟動懸浮方向燈並跳轉 Google Maps"
        }
    }

    private fun updateSettingsSummary() {
        val cfg = ContactPrefs.load(this)
        val navLabel = if (cfg.navMapApp == "amap") "高德地圖" else "Google Maps"
        val smsLabel = if (cfg.smsMapApp == "amap") "高德連結" else "Google 連結"
        val sosLabel = if (cfg.sosDisplayMode == "popup") "彈窗" else "全螢幕"
        val alarmLabel = if (cfg.theftPhoneAlarm) "開" else "關"
        val turnSoundLabel = if (cfg.turnSignalSound) "開" else "關"
        tvSettingsSummary.text = "導航：$navLabel · 簡訊：$smsLabel · SOS：$sosLabel · 警報：$alarmLabel · 轉向音：$turnSoundLabel"
    }

    private fun startBleService() {
        ContextCompat.startForegroundService(this, Intent(this, BleBikeService::class.java))
    }
}
`},{path:`app/src/main/res/layout/activity_main.xml`,category:`res`,description:`主畫面單車儀表、獨立應用內設定頁與全螢幕 SOS 覆蓋層 XML`,content:`<?xml version="1.0" encoding="utf-8"?>
<FrameLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="#0B1120">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:orientation="vertical">

        <!-- Top App Header + In-App Navigation Tabs -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:background="#0F172A"
            android:orientation="vertical"
            android:paddingHorizontal="18dp"
            android:paddingTop="14dp"
            android:paddingBottom="10dp">

            <LinearLayout
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:gravity="center_vertical"
                android:orientation="horizontal">

                <TextView
                    android:layout_width="0dp"
                    android:layout_height="wrap_content"
                    android:layout_weight="1"
                    android:text="@string/app_name"
                    android:textColor="#F8FAFC"
                    android:textSize="20sp"
                    android:textStyle="bold" />

                <TextView
                    android:id="@+id/tvAppVersion"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:background="#1E293B"
                    android:fontFamily="monospace"
                    android:paddingHorizontal="10dp"
                    android:paddingVertical="4dp"
                    android:text="v2.6.5"
                    android:textColor="#38BDF8"
                    android:textSize="12sp"
                    android:textStyle="bold" />
            </LinearLayout>

            <LinearLayout
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="10dp"
                android:orientation="horizontal">

                <Button
                    android:id="@+id/btnTabDashboard"
                    android:layout_width="0dp"
                    android:layout_height="38dp"
                    android:layout_marginEnd="6dp"
                    android:layout_weight="1"
                    android:backgroundTint="#2563EB"
                    android:padding="0dp"
                    android:text="🚲 儀表主頁"
                    android:textColor="#FFFFFF"
                    android:textSize="12sp"
                    android:textStyle="bold" />

                <Button
                    android:id="@+id/btnTabSettings"
                    android:layout_width="0dp"
                    android:layout_height="38dp"
                    android:layout_marginStart="6dp"
                    android:layout_weight="1"
                    android:backgroundTint="#1E293B"
                    android:padding="0dp"
                    android:text="⚙️ 應用設定"
                    android:textColor="#FFFFFF"
                    android:textSize="12sp"
                    android:textStyle="bold" />
            </LinearLayout>
        </LinearLayout>

        <ScrollView
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_weight="1"
            android:fillViewport="true">

            <LinearLayout
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:orientation="vertical"
                android:padding="18dp">

                <!-- ==================== TAB 1: DASHBOARD ==================== -->
                <LinearLayout
                    android:id="@+id/panelDashboard"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:orientation="vertical">

                    <TextView
                        android:id="@+id/tvBleStatus"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:text="○ 等待 ESP32_BikeLight_v26 連線"
                        android:textColor="#94A3B8"
                        android:textSize="13sp" />

                    <!-- Active Theft Phone Alarm Banner -->
                    <LinearLayout
                        android:id="@+id/layoutTheftAlertBanner"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="10dp"
                        android:background="#881337"
                        android:orientation="vertical"
                        android:padding="12dp"
                        android:visibility="gone">

                        <TextView
                            android:id="@+id/tvTheftAlertMsg"
                            android:layout_width="match_parent"
                            android:layout_height="wrap_content"
                            android:text="🚨 防盜警報觸發！手機通知與警報聲響起中"
                            android:textColor="#FFF1F2"
                            android:textSize="13sp"
                            android:textStyle="bold" />

                        <Button
                            android:id="@+id/btnSilenceTheftAlarm"
                            android:layout_width="match_parent"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="8dp"
                            android:backgroundTint="#FFFFFF"
                            android:text="🔇 先靜音手機警報聲"
                            android:textColor="#9F1239"
                            android:textStyle="bold" />
                    </LinearLayout>

                    <Button
                        android:id="@+id/btnCancelSos"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="12dp"
                        android:backgroundTint="#E11D48"
                        android:text="取消摔車 SOS"
                        android:textColor="#FFFFFF"
                        android:textStyle="bold"
                        android:visibility="gone" />

                    <!-- Always-visible Anti-Theft Dual Controls -->
                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="12dp"
                        android:orientation="horizontal">

                        <Button
                            android:id="@+id/btnArmTheft"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginEnd="6dp"
                            android:layout_weight="1"
                            android:backgroundTint="#334155"
                            android:text="🔒 開啟防盜"
                            android:textColor="#FDE68A"
                            android:textStyle="bold" />

                        <Button
                            android:id="@+id/btnDisarmTheft"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="6dp"
                            android:layout_weight="1"
                            android:backgroundTint="#0F766E"
                            android:text="🔓 關閉防盜"
                            android:textColor="#FFFFFF"
                            android:textStyle="bold" />
                    </LinearLayout>

                    <!-- Turn Signals Row -->
                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="16dp"
                        android:orientation="horizontal">

                        <TextView
                            android:id="@+id/tvDashLeft"
                            android:layout_width="0dp"
                            android:layout_height="96dp"
                            android:layout_marginEnd="6dp"
                            android:layout_weight="1"
                            android:background="#1E293B"
                            android:gravity="center"
                            android:text="◀ 左方向燈"
                            android:textColor="#64748B"
                            android:textSize="20sp"
                            android:textStyle="bold" />

                        <TextView
                            android:id="@+id/tvDashRight"
                            android:layout_width="0dp"
                            android:layout_height="96dp"
                            android:layout_marginStart="6dp"
                            android:layout_weight="1"
                            android:background="#1E293B"
                            android:gravity="center"
                            android:text="右方向燈 ▶"
                            android:textColor="#64748B"
                            android:textSize="20sp"
                            android:textStyle="bold" />
                    </LinearLayout>

                    <!-- Speedometer Card -->
                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="14dp"
                        android:background="#111827"
                        android:gravity="center_horizontal"
                        android:orientation="vertical"
                        android:padding="20dp">

                        <TextView
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="多星系 GNSS 融合時速 (km/h)"
                            android:textColor="#94A3B8"
                            android:textSize="12sp" />

                        <TextView
                            android:id="@+id/tvDashSpeed"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:fontFamily="monospace"
                            android:text="0.0"
                            android:textColor="#FFFFFF"
                            android:textSize="54sp"
                            android:textStyle="bold" />

                        <TextView
                            android:id="@+id/tvDashGnss"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="4dp"
                            android:fontFamily="monospace"
                            android:text="多星系 GNSS 搜尋中（GPS/GLO/GAL/BDS/QZSS）"
                            android:textColor="#38BDF8"
                            android:textSize="11sp" />

                        <TextView
                            android:id="@+id/tvDashBrake"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="4dp"
                            android:text="正常騎乘 · 多星系 GNSS 與時間同步中"
                            android:textColor="#94A3B8"
                            android:textSize="13sp" />
                    </LinearLayout>

                    <!-- Launch Floating HUD Over Configured Navigation App -->
                    <Button
                        android:id="@+id/btnStartOverlayMaps"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="16dp"
                        android:backgroundTint="#2563EB"
                        android:paddingVertical="14dp"
                        android:text="啟動懸浮方向燈並跳轉 Google Maps"
                        android:textColor="#FFFFFF"
                        android:textStyle="bold" />

                    <Button
                        android:id="@+id/btnStopOverlay"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="8dp"
                        android:backgroundTint="#1E293B"
                        android:text="關閉懸浮儀表"
                        android:textColor="#CBD5E1" />

                    <!-- Compact Settings Summary Strip -->
                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="14dp"
                        android:background="#111827"
                        android:orientation="vertical"
                        android:padding="12dp">

                        <TextView
                            android:id="@+id/tvSettingsSummary"
                            android:layout_width="match_parent"
                            android:layout_height="wrap_content"
                            android:text="導航跳轉：Google Maps · 簡訊地圖：Google 連結 · SOS：全螢幕"
                            android:textColor="#CBD5E1"
                            android:textSize="12sp" />

                        <Button
                            android:id="@+id/btnQuickOpenSettings"
                            android:layout_width="match_parent"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="8dp"
                            android:backgroundTint="#1E293B"
                            android:text="⚙️ 修改聯絡人、SOS 模式與導航／簡訊設定"
                            android:textColor="#93C5FD"
                            android:textSize="12sp" />
                    </LinearLayout>
                </LinearLayout>

                <!-- ==================== TAB 2: IN-APP SETTINGS ==================== -->
                <LinearLayout
                    android:id="@+id/panelSettings"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:orientation="vertical"
                    android:visibility="gone">

                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:text="⚙️ 應用內設定（聯絡人 · 防盜警報 · SOS · 獨立導航）"
                        android:textColor="#F8FAFC"
                        android:textSize="15sp"
                        android:textStyle="bold" />

                    <!-- Theft Phone Alarm Setting -->
                    <CheckBox
                        android:id="@+id/cbTheftPhoneAlarm"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="12dp"
                        android:checked="true"
                        android:text="防盜警報觸發時，手機推播通知並直接響起警報聲"
                        android:textColor="#FDE68A" />

                    <!-- Turn Signal Prompt Sound Setting -->
                    <CheckBox
                        android:id="@+id/cbTurnSignalSound"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="6dp"
                        android:checked="true"
                        android:text="方向燈閃爍時，手機同步播放清脆提示音（滴答聲）"
                        android:textColor="#FDE68A" />

                    <!-- SOS Display Mode (Fullscreen vs Popup) -->
                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="14dp"
                        android:text="摔車 SOS 畫面顯示方式（應用內）"
                        android:textColor="#94A3B8"
                        android:textSize="12sp" />

                    <RadioGroup
                        android:id="@+id/rgSosDisplayMode"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="4dp"
                        android:orientation="horizontal">

                        <RadioButton
                            android:id="@+id/rbSosFullscreen"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginEnd="16dp"
                            android:text="全螢幕警示（推薦）"
                            android:textColor="#E2E8F0" />

                        <RadioButton
                            android:id="@+id/rbSosPopup"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="彈窗提示"
                            android:textColor="#E2E8F0" />
                    </RadioGroup>

                    <!-- Independent Option 1: Navigation Jump Map App -->
                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="14dp"
                        android:text="導航跳轉方式（按下啟動導航時開啟哪個地圖）"
                        android:textColor="#94A3B8"
                        android:textSize="12sp" />

                    <RadioGroup
                        android:id="@+id/rgNavMapApp"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="4dp"
                        android:orientation="horizontal">

                        <RadioButton
                            android:id="@+id/rbNavGoogle"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginEnd="18dp"
                            android:text="Google Maps"
                            android:textColor="#E2E8F0" />

                        <RadioButton
                            android:id="@+id/rbNavAmap"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="高德地圖 (Amap)"
                            android:textColor="#E2E8F0" />
                    </RadioGroup>

                    <!-- Independent Option 2: SOS SMS Map Link Format -->
                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="14dp"
                        android:text="導航發送方式（SOS 求救簡訊附帶哪個地圖連結）"
                        android:textColor="#94A3B8"
                        android:textSize="12sp" />

                    <RadioGroup
                        android:id="@+id/rgSmsMapApp"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="4dp"
                        android:orientation="horizontal">

                        <RadioButton
                            android:id="@+id/rbSmsGoogle"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginEnd="18dp"
                            android:text="Google Maps 連結"
                            android:textColor="#E2E8F0" />

                        <RadioButton
                            android:id="@+id/rbSmsAmap"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="高德地圖連結"
                            android:textColor="#E2E8F0" />
                    </RadioGroup>

                    <CheckBox
                        android:id="@+id/cbAutoSms"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="8dp"
                        android:text="SOS 倒數結束時同時發送地圖定位簡訊"
                        android:textColor="#E2E8F0" />

                    <!-- Pairing PIN & Emergency Contact -->
                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="16dp"
                        android:text="BLE 配對碼與緊急聯絡人"
                        android:textColor="#94A3B8"
                        android:textSize="12sp" />

                    <EditText
                        android:id="@+id/etPairingPin"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="6dp"
                        android:hint="BLE 配對碼 (4-8位英數，不符僅連線不傳資料)"
                        android:inputType="textVisiblePassword"
                        android:maxLength="8"
                        android:textColor="#FDE68A"
                        android:textColorHint="#64748B" />

                    <EditText
                        android:id="@+id/etContactName"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="8dp"
                        android:hint="緊急聯絡人姓名"
                        android:inputType="textPersonName"
                        android:textColor="#FFFFFF"
                        android:textColorHint="#64748B" />

                    <EditText
                        android:id="@+id/etContactPhone"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="8dp"
                        android:hint="自動撥打電話號碼"
                        android:inputType="phone"
                        android:textColor="#FFFFFF"
                        android:textColorHint="#64748B" />

                    <EditText
                        android:id="@+id/etCountdownSec"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="8dp"
                        android:hint="誤觸緩衝倒數秒數 (5-30)"
                        android:inputType="number"
                        android:textColor="#FFFFFF"
                        android:textColorHint="#64748B" />

                    <Button
                        android:id="@+id/btnSaveContact"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="14dp"
                        android:backgroundTint="#0F766E"
                        android:paddingVertical="12dp"
                        android:text="儲存全部應用設定"
                        android:textColor="#FFFFFF"
                        android:textStyle="bold" />
                </LinearLayout>

                <TextView
                    android:id="@+id/tvFooterVersion"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="18dp"
                    android:fontFamily="monospace"
                    android:gravity="center"
                    android:text="ESP32 智慧車燈 App v2.6.5 (Build 265) · 固定簽章直接覆蓋更新"
                    android:textColor="#64748B"
                    android:textSize="11sp" />
            </LinearLayout>
        </ScrollView>
    </LinearLayout>

    <!-- ==================== IN-APP FULL-SCREEN SOS TAKEOVER ==================== -->
    <FrameLayout
        android:id="@+id/sosFullscreenOverlay"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:background="#881337"
        android:clickable="true"
        android:focusable="true"
        android:visibility="gone">

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="match_parent"
            android:gravity="center"
            android:orientation="vertical"
            android:padding="28dp">

            <TextView
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="🆘 摔車 SOS 緊急求救"
                android:textColor="#FDA4AF"
                android:textSize="16sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/tvSosFullTitle"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="12dp"
                android:gravity="center"
                android:text="偵測到摔車倒地！即將自動求救"
                android:textColor="#FFFFFF"
                android:textSize="24sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/tvSosFullCountdown"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginTop="24dp"
                android:fontFamily="monospace"
                android:text="10s"
                android:textColor="#FFFFFF"
                android:textSize="72sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/tvSosFullDetail"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="20dp"
                android:gravity="center"
                android:textColor="#FFE4E6"
                android:textSize="14sp" />

            <Button
                android:id="@+id/btnSosFullCancel"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="36dp"
                android:backgroundTint="#FFFFFF"
                android:paddingVertical="16dp"
                android:text="我沒事，立即取消 SOS（同步關燈）"
                android:textColor="#9F1239"
                android:textSize="16sp"
                android:textStyle="bold" />
        </LinearLayout>
    </FrameLayout>
</FrameLayout>
`},{path:`app/src/main/res/layout/overlay_hud.xml`,category:`res`,description:`Google Maps 上層常駐懸浮方向燈與時速條版面 XML`,content:`<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:background="@drawable/bg_hud_pill"
    android:orientation="vertical"
    android:padding="8dp">

    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:gravity="center_vertical"
        android:orientation="horizontal">

        <TextView
            android:id="@+id/tvHudLeft"
            android:layout_width="56dp"
            android:layout_height="36dp"
            android:background="#1E293B"
            android:gravity="center"
            android:text="◀ 左"
            android:textColor="#64748B"
            android:textSize="13sp"
            android:textStyle="bold" />

        <LinearLayout
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:gravity="center_horizontal"
            android:orientation="vertical"
            android:paddingHorizontal="12dp">

            <TextView
                android:id="@+id/tvHudSpeed"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:fontFamily="monospace"
                android:text="0.0 km/h"
                android:textColor="#FFFFFF"
                android:textSize="17sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/tvHudMeta"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:fontFamily="monospace"
                android:text="00:00:00 · 等待 BLE"
                android:textColor="#94A3B8"
                android:textSize="10sp" />
        </LinearLayout>

        <TextView
            android:id="@+id/tvHudRight"
            android:layout_width="56dp"
            android:layout_height="36dp"
            android:background="#1E293B"
            android:gravity="center"
            android:text="右 ▶"
            android:textColor="#64748B"
            android:textSize="13sp"
            android:textStyle="bold" />
    </LinearLayout>

    <Button
        android:id="@+id/btnOverlayDisarmTheft"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="6dp"
        android:backgroundTint="#D97706"
        android:text="🔒 防盜警戒中 — 點此解除"
        android:textColor="#FFFFFF"
        android:textSize="12sp"
        android:visibility="gone" />

    <Button
        android:id="@+id/btnOverlayCancelSos"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:layout_marginTop="6dp"
        android:backgroundTint="#E11D48"
        android:text="摔車警報！點此取消"
        android:textColor="#FFFFFF"
        android:textSize="12sp"
        android:visibility="gone" />
</LinearLayout>
`},{path:`app/src/main/res/drawable/bg_hud_pill.xml`,category:`res`,description:`懸浮儀表深色高對比圓角外框`,content:`<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="#EE0B1120" />
    <corners android:radius="14dp" />
    <stroke
        android:width="1dp"
        android:color="#334155" />
</shape>
`},{path:`app/src/main/res/drawable/ic_launcher_foreground.xml`,category:`res`,description:`App 向量圖示前景（單車方向燈標誌）`,content:`<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path
        android:fillColor="#0F172A"
        android:pathData="M0,0h108v108h-108z" />
    <path
        android:fillColor="#F59E0B"
        android:pathData="M24,54L42,38V48H66V38L84,54L66,70V60H42V70Z" />
</vector>
`},{path:`app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml`,category:`res`,description:`Android Adaptive Icon 定義`,content:`<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@android:color/black" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
`},{path:`app/src/main/res/values/strings.xml`,category:`res`,description:`App 名稱字串資源`,content:`<resources>
    <string name="app_name">ESP32 智慧車燈</string>
</resources>
`},{path:`app/src/main/res/values/themes.xml`,category:`res`,description:`Material 3 深色主題定義`,content:`<resources>
    <style name="Theme.SmartBikeV26" parent="Theme.Material3.Dark.NoActionBar">
        <item name="android:statusBarColor">#0B1120</item>
        <item name="android:navigationBarColor">#0B1120</item>
    </style>
</resources>
`}]}function _t(e,t){let n=gt(e,t).map(e=>({path:`ESP32-BikeLight-Android/${e.path}`,content:e.content}));if(t?.extraBinaryFiles)for(let e of t.extraBinaryFiles){let t=e.path.replace(/^\/+/,``);n.push({path:`ESP32-BikeLight-Android/${t}`,content:e.bytes})}return pt(n)}var vt=new class{constructor(){this.ctx=null,this.osc=null,this.gain=null,this.muted=!0,this.currentlyOn=!1}setMuted(e){this.muted=e,e?this.stopTone():this.currentlyOn&&this.startTone()}isMuted(){return this.muted}setBuzzerState(e){e!==this.currentlyOn&&(this.currentlyOn=e,this.muted||(e?this.startTone():this.stopTone()))}ensureContext(){if(typeof window>`u`)return null;let e=window.AudioContext||window.webkitAudioContext;return e?(this.ctx||=new e,this.ctx.state===`suspended`&&this.ctx.resume(),this.ctx):null}startTone(){try{let e=this.ensureContext();if(!e)return;this.stopTone();let t=e.createOscillator(),n=e.createGain();t.type=`square`,t.frequency.setValueAtTime(2700,e.currentTime),n.gain.setValueAtTime(.035,e.currentTime),t.connect(n),n.connect(e.destination),t.start(),this.osc=t,this.gain=n}catch{}}stopTone(){try{this.osc&&=(this.osc.stop(),this.osc.disconnect(),null),this.gain&&=(this.gain.disconnect(),null)}catch{this.osc=null,this.gain=null}}},yt=`./assets/aistudio/07_Mitsukiyo_05_Unwelcome_School_a540a4d1.mp3`,bt=`Unwelcome School (Mitsukiyo)`,xt=new class{constructor(){this.audioEl=null,this.ctx=null,this.osc=null,this.gain=null,this.intervalId=null,this.highTone=!0,this.muted=!1,this.active=!1,this.previewing=!1,this.playing=!1}setMuted(e){this.muted=e,this.syncPlayback()}setActive(e){e!==this.active&&(this.active=e,this.syncPlayback())}setPreviewing(e){e!==this.previewing&&(this.previewing=e,this.syncPlayback())}syncPlayback(){let e=!this.muted&&(this.active||this.previewing);e&&!this.playing?this.startAlarmAudio():!e&&this.playing&&this.stopAll()}ensureAudioElement(){if(typeof window>`u`||typeof Audio>`u`)return null;if(!this.audioEl){let e=new Audio(yt);e.loop=!0,e.preload=`auto`,e.volume=1,this.audioEl=e}return this.audioEl}ensureContext(){if(typeof window>`u`)return null;let e=window.AudioContext||window.webkitAudioContext;return e?(this.ctx||=new e,this.ctx.state===`suspended`&&this.ctx.resume(),this.ctx):null}startAlarmAudio(){this.playing=!0;let e=this.ensureAudioElement();if(e)try{e.currentTime=0;let t=e.play();t&&typeof t.catch==`function`&&t.catch(()=>{this.playing&&this.startFallbackSiren()});return}catch{}this.startFallbackSiren()}startFallbackSiren(){try{let e=this.ensureContext();if(!e)return;this.stopFallbackSiren();let t=e.createOscillator(),n=e.createGain();t.type=`sawtooth`,t.frequency.setValueAtTime(1320,e.currentTime),n.gain.setValueAtTime(.05,e.currentTime),t.connect(n),n.connect(e.destination),t.start(),this.osc=t,this.gain=n,this.highTone=!0,this.intervalId=window.setInterval(()=>{this.osc&&this.ctx&&(this.highTone=!this.highTone,this.osc.frequency.setValueAtTime(this.highTone?1320:880,this.ctx.currentTime))},220)}catch{}}stopFallbackSiren(){this.intervalId!==null&&(window.clearInterval(this.intervalId),this.intervalId=null);try{this.osc&&=(this.osc.stop(),this.osc.disconnect(),null),this.gain&&=(this.gain.disconnect(),null)}catch{this.osc=null,this.gain=null}}stopAll(){this.playing=!1;try{this.audioEl&&(this.audioEl.pause(),this.audioEl.currentTime=0)}catch{}this.stopFallbackSiren()}},St=new class{constructor(){this.ctx=null}play(){try{if(typeof window>`u`)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx||=new e,this.ctx.state===`suspended`&&this.ctx.resume();let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`triangle`,n.frequency.setValueAtTime(1150,t),n.frequency.exponentialRampToValueAtTime(860,t+.045),r.gain.setValueAtTime(.06,t),r.gain.exponentialRampToValueAtTime(.001,t+.055),n.connect(r),r.connect(this.ctx.destination),n.start(t),n.stop(t+.06)}catch{}}},Ct=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),F=e(((e,t)=>{t.exports=Ct()}))();function wt(e){return e===window.location.origin}function Tt({contact:e,projectFileCount:t,apkDownloaded:n,onDownloadLocalZip:r}){let[i,a]=(0,h.useState)(null),[o,s]=(0,h.useState)(!1),[c,l]=(0,h.useState)(!1),[u,d]=(0,h.useState)(null),[f,p]=(0,h.useState)(!1),[m,g]=(0,h.useState)(`esp32-bikelight-android-apk`),[_,v]=(0,h.useState)(!1),[y,b]=(0,h.useState)(!1),[x,ee]=(0,h.useState)(null),[w,ne]=(0,h.useState)(null),[re,ie]=(0,h.useState)(!1),se=(0,h.useRef)(null),ue=(0,h.useRef)(null),de=()=>{ue.current!==null&&(window.clearInterval(ue.current),ue.current=null)},pe=(0,h.useCallback)(async()=>{try{let e=await fetch(`/api/auth/status`,{credentials:`include`}),t=e.headers.get(`content-type`)||``;if(e.ok&&t.includes(`application/json`)){let t=await e.json();a(t),s(!1)}else s(!0)}catch{s(!0)}},[]);(0,h.useEffect)(()=>{pe()},[pe]),(0,h.useEffect)(()=>{let e=e=>{wt(e.origin)&&se.current&&e.source===se.current&&(e.data?.type===`OAUTH_AUTH_SUCCESS`?(de(),se.current=null,l(!1),d(null),pe()):e.data?.type===`OAUTH_AUTH_ERROR`&&(de(),se.current=null,l(!1),d(typeof e.data.error==`string`?e.data.error:`GitHub 授權失敗，請重試`)))};return window.addEventListener(`message`,e),()=>{window.removeEventListener(`message`,e),de()}},[pe]);let me=(0,h.useCallback)(async(e,t)=>{ie(!0);try{let n=await fetch(`/api/github/build-status?owner=${encodeURIComponent(e)}&repo=${encodeURIComponent(t)}`,{credentials:`include`});if(n.ok){let e=await n.json();ne(e)}}catch{}finally{ie(!1)}},[]);(0,h.useEffect)(()=>{if(!x||w?.status===`completed`)return;let e=window.setInterval(()=>{me(x.owner,x.repo)},5e3);return()=>window.clearInterval(e)},[x,w?.status,me]);let ge=async()=>{d(null),l(!0);try{let e=await fetch(`/api/auth/url`,{credentials:`include`}),t=await e.json();if(!e.ok||!t.url)throw Error(t.error||`無法取得 GitHub 授權網址`);let n=window.open(t.url,`github_oauth_popup`,`width=600,height=720`);if(!n){l(!1),d(`瀏覽器封鎖了彈出視窗，請允許彈出視窗後再點一次連線。`);return}se.current=n,de(),ue.current=window.setInterval(async()=>{n.closed&&(de(),se.current=null,l(!1),await pe())},500)}catch(e){l(!1),d(e instanceof Error?e.message:`GitHub 連線發生錯誤`)}},_e=async()=>{d(null);try{await fetch(`/api/auth/logout`,{method:`POST`,credentials:`include`}),ee(null),ne(null),await pe()}catch{d(`登出失敗，請重試`)}},ve=async()=>{d(null),b(!0),ne(null);try{let t=await fetch(`/api/github/create-and-build`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`},body:JSON.stringify({repoName:m.trim(),isPrivate:_,contact:e})}),n=await t.json();if(!t.ok)throw Error(n.error||`推送專案到 GitHub 失敗`);ee(n),window.setTimeout(()=>{me(n.owner,n.repo)},3e3)}catch(e){d(e instanceof Error?e.message:`推送失敗`)}finally{b(!1)}},ye=`${window.location.origin}/auth/callback`,xe=async()=>{try{await navigator.clipboard.writeText(ye),p(!0),window.setTimeout(()=>p(!1),1800)}catch{}},Se=x&&w?.artifactId?`/api/github/download-artifact?owner=${encodeURIComponent(x.owner)}&repo=${encodeURIComponent(x.repo)}&artifactId=${encodeURIComponent(String(w.artifactId))}`:null;return(0,F.jsxs)(`section`,{"data-testid":`apk-builder-section`,className:`rounded-xl border border-slate-200 bg-white overflow-hidden`,children:[(0,F.jsxs)(`div`,{className:`px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4`,children:[(0,F.jsxs)(`div`,{className:`space-y-1`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,F.jsx)(D,{className:`w-4 h-4 text-blue-600`,"aria-hidden":`true`}),(0,F.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`一鍵推送 GitHub：雲端編譯 APK ＋ 部屬網頁模擬器到 README`})]}),(0,F.jsxs)(`p`,{className:`text-xs text-slate-600`,children:[`連線 GitHub 帳號後，一次推送全部 `,t,` 個 Android 檔與靜態網頁到`,` `,(0,F.jsx)(`code`,{className:`font-mono text-slate-800`,children:`docs/`}),`（已預載配對碼`,` `,(0,F.jsx)(`code`,{className:`font-mono font-semibold text-slate-900`,children:e.pairingPin||`123456`}),` `,`與聯絡人`,` `,(0,F.jsxs)(`span`,{className:`font-semibold text-slate-900`,children:[e.name,` / `,e.phone]}),`），自動啟用 `,(0,F.jsx)(`strong`,{className:`text-slate-900`,children:`GitHub Pages`}),` 並把線上網頁連結寫進倉庫`,` `,(0,F.jsx)(`code`,{className:`font-mono text-slate-800`,children:`README.md`}),`，同時保留固定簽章讓 APK 直接覆蓋更新免卸載。`]})]}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`download-apk-zip-card`,onClick:r,className:`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer`,children:[n?(0,F.jsx)(S,{className:`w-3.5 h-3.5 text-emerald-600`,"aria-hidden":`true`}):(0,F.jsx)(ae,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),n?`已下載本機備份 ZIP`:`備用：下載本機專案 (.zip)`]})]}),(0,F.jsxs)(`div`,{className:`p-6 space-y-5`,children:[u&&(0,F.jsxs)(`div`,{role:`alert`,className:`rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800 flex items-start gap-2`,children:[(0,F.jsx)(C,{className:`w-4 h-4 text-rose-600 shrink-0 mt-0.5`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{children:u})]}),o?(0,F.jsxs)(`div`,{"data-testid":`github-static-mode-banner`,className:`rounded-xl border border-sky-200 bg-sky-50/70 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-sky-950`,children:[(0,F.jsxs)(`div`,{className:`space-y-1 max-w-2xl`,children:[(0,F.jsxs)(`div`,{className:`font-semibold flex items-center gap-1.5`,children:[(0,F.jsx)(le,{className:`w-4 h-4 text-sky-600`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{children:`目前正在瀏覽 GitHub Pages 線上靜態版工作台`})]}),(0,F.jsxs)(`p`,{className:`text-sky-900/80 leading-relaxed`,children:[`所有的車燈模擬、手機懸浮預覽、腳位接線圖、ESP32 韌體匯出與本機 APK 專案 ZIP 下載都能直接使用！若要直接取得最新編譯好的 Android APK，可前往倉庫的 `,(0,F.jsx)(`strong`,{children:`Actions → Build ESP32 BikeLight Android APK → Artifacts`}),` 下載。`]})]}),(0,F.jsxs)(`button`,{type:`button`,onClick:r,className:`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors cursor-pointer shrink-0`,children:[(0,F.jsx)(ae,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`下載完整 Android 專案 (.zip)`]})]}):i?.connected?(0,F.jsxs)(`div`,{className:`space-y-4`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-2.5 text-xs`,children:[(0,F.jsx)(te,{className:`w-4 h-4 text-emerald-600 shrink-0`,"aria-hidden":`true`}),(0,F.jsxs)(`span`,{className:`text-slate-700`,children:[`已連線 GitHub 帳號：`,(0,F.jsxs)(`strong`,{className:`font-mono text-slate-950 ml-1`,children:[`@`,i.user?.login]})]})]}),(0,F.jsxs)(`button`,{type:`button`,onClick:_e,className:`inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer`,children:[(0,F.jsx)(he,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`中斷連線`]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end`,children:[(0,F.jsxs)(`div`,{className:`md:col-span-5`,children:[(0,F.jsx)(`label`,{htmlFor:`gh-repo-name`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`GitHub 倉庫名稱（若已存在會直接推送更新）`}),(0,F.jsx)(`input`,{id:`gh-repo-name`,type:`text`,value:m,onChange:e=>g(e.target.value),className:`w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]}),(0,F.jsxs)(`div`,{className:`md:col-span-3 pb-1.5`,children:[(0,F.jsxs)(`label`,{className:`inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer`,children:[(0,F.jsx)(`input`,{type:`checkbox`,checked:_,onChange:e=>v(e.target.checked),className:`w-4 h-4 accent-blue-600 rounded`}),(0,F.jsx)(`span`,{children:`設為私人倉庫`})]}),(0,F.jsx)(`div`,{className:`text-[10px] text-slate-500 mt-0.5`,children:_?`免費帳號私人倉庫需公開才能用 Pages`:`公開倉庫可自動啟用 GitHub Pages 網頁`})]}),(0,F.jsx)(`div`,{className:`md:col-span-4`,children:(0,F.jsxs)(`button`,{type:`button`,"data-testid":`github-publish-apk-btn`,onClick:ve,disabled:y,className:`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors cursor-pointer`,children:[y?(0,F.jsx)(fe,{className:`w-4 h-4 animate-spin`,"aria-hidden":`true`}):(0,F.jsx)(D,{className:`w-4 h-4`,"aria-hidden":`true`}),y?`正在推送專案與網頁檔...`:`一鍵推送（編譯 APK ＋ 部屬網頁）`]})})]}),x&&(0,F.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,F.jsxs)(`div`,{className:`text-xs text-slate-700 flex flex-wrap items-center gap-2`,children:[(0,F.jsxs)(`span`,{className:`font-semibold text-slate-900`,children:[`已推送 `,x.fileCount,` 個檔案至`,` `,(0,F.jsxs)(`a`,{href:x.htmlUrl,target:`_blank`,rel:`noreferrer`,className:`font-mono text-blue-700 hover:underline`,children:[x.owner,`/`,x.repo]})]}),(0,F.jsx)(`span`,{className:`text-slate-300`,children:`|`}),(0,F.jsxs)(`a`,{href:x.actionsUrl,target:`_blank`,rel:`noreferrer`,className:`text-blue-600 font-semibold hover:underline inline-flex items-center gap-1`,children:[`開啟 GitHub Actions 進度`,(0,F.jsx)(oe,{className:`w-3 h-3`,"aria-hidden":`true`})]})]}),(0,F.jsxs)(`button`,{type:`button`,onClick:()=>me(x.owner,x.repo),disabled:re,className:`inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer`,children:[(0,F.jsx)(E,{className:`w-3.5 h-3.5 ${re?`animate-spin`:``}`,"aria-hidden":`true`}),`重新整理狀態`]})]}),(0,F.jsxs)(`div`,{className:`rounded-lg border border-sky-200 bg-sky-50/80 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs`,children:[(0,F.jsxs)(`div`,{className:`space-y-0.5 min-w-0`,children:[(0,F.jsxs)(`div`,{className:`font-semibold text-sky-950 flex items-center gap-1.5`,children:[(0,F.jsx)(le,{className:`w-3.5 h-3.5 text-sky-600 shrink-0`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{children:x.pagesEnabled?`GitHub Pages 網頁已自動啟用，並已將線上連結寫入 README.md（含 ${x.webFilesCount} 個靜態檔）`:`網頁檔與線上連結已寫入 docs/ 與 README.md`})]}),x.pagesNote?(0,F.jsx)(`div`,{className:`text-[11px] text-amber-800`,children:x.pagesNote}):(0,F.jsxs)(`div`,{className:`text-[11px] text-sky-800 font-mono truncate`,children:[x.pagesUrl,`（約 1 分鐘內生效）`]})]}),(0,F.jsxs)(`a`,{href:x.pagesUrl,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0`,children:[(0,F.jsx)(oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`開啟線上網頁版`]})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3 pt-1`,children:[(0,F.jsx)(`div`,{className:`flex items-center gap-2 text-xs`,children:w?.status===`completed`&&w.conclusion===`success`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(te,{className:`w-4 h-4 text-emerald-600`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{className:`font-semibold text-emerald-800`,children:`雲端 APK 編譯完成！點擊右側按鈕直接下載安裝檔（內含 app-debug.apk）`})]}):w?.status===`completed`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(C,{className:`w-4 h-4 text-rose-600`,"aria-hidden":`true`}),(0,F.jsxs)(`span`,{className:`font-semibold text-rose-700`,children:[`編譯結束（狀態：`,w.conclusion||`failed`,`），請點上方連結查看 Actions 日誌。`]})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(fe,{className:`w-4 h-4 text-blue-600 animate-spin`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{className:`text-slate-700`,children:`GitHub Actions 雲端編譯 APK 中（約需 1.5 ~ 2.5 分鐘，每 5 秒自動更新）...`})]})}),Se&&(0,F.jsxs)(`a`,{href:Se,className:`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors whitespace-nowrap`,children:[(0,F.jsx)(be,{className:`w-4 h-4`,"aria-hidden":`true`}),`下載編譯完成的 APK（`,w?.artifactSizeBytes?`${(w.artifactSizeBytes/1048576).toFixed(1)} MB`:`ZIP`,`）`]})]})]})]}):(0,F.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-5 items-start`,children:[(0,F.jsxs)(`div`,{className:`lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-4`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,F.jsx)(`span`,{className:`text-sm font-semibold text-slate-900`,children:`Step 1 · 授權連線 GitHub`}),(0,F.jsx)(`span`,{className:`text-[11px] font-mono text-slate-500`,children:`OAuth 2.0 · repo + workflow`})]}),(0,F.jsxs)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:[`授權完成後，本工具會一次提交 Android APK 專案、部屬互動網頁版到 `,(0,F.jsx)(`code`,{className:`font-mono text-slate-800`,children:`docs/`}),`（自動啟用 GitHub Pages 並將線上網頁連結寫入 `,(0,F.jsx)(`code`,{className:`font-mono text-slate-800`,children:`README.md`}),`），同時自動觸發雲端 APK 編譯。`]}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`github-oauth-connect-btn`,onClick:ge,disabled:c,className:`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer`,children:[c?(0,F.jsx)(fe,{className:`w-4 h-4 animate-spin`,"aria-hidden":`true`}):(0,F.jsx)(ce,{className:`w-4 h-4`,"aria-hidden":`true`}),c?`等待 GitHub 視窗授權中...`:`連線 GitHub（編譯 APK ＋ 部屬網頁）`]})]}),(0,F.jsxs)(`div`,{className:`lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-3`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,F.jsx)(`h3`,{className:`text-xs font-semibold text-slate-900`,children:`首次啟用 GitHub 一鍵建置設定（只需設一次）`}),(0,F.jsx)(`span`,{className:`text-[11px] font-mono font-semibold px-2 py-0.5 rounded ${i?.configured?`bg-emerald-50 text-emerald-700`:`bg-amber-50 text-amber-800`}`,children:i?.configured?`Secrets 已就緒`:`需於 Secrets 填入 OAuth 金鑰`})]}),(0,F.jsx)(`ol`,{className:`text-xs text-slate-600 space-y-2 list-decimal list-inside leading-relaxed`,children:(0,F.jsxs)(`li`,{children:[`前往`,` `,(0,F.jsxs)(`a`,{href:`https://github.com/settings/developers`,target:`_blank`,rel:`noreferrer`,className:`font-semibold text-blue-600 hover:underline inline-flex items-center gap-0.5`,children:[`GitHub Developer Settings`,(0,F.jsx)(oe,{className:`w-3 h-3`,"aria-hidden":`true`})]}),` `,`點 `,(0,F.jsx)(`strong`,{className:`text-slate-900`,children:`OAuth Apps → New OAuth App`}),`，將下方網址貼入`,` `,(0,F.jsx)(`strong`,{className:`text-slate-900`,children:`Authorization callback URL`}),`：`]})}),(0,F.jsxs)(`div`,{className:`flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2`,children:[(0,F.jsx)(`code`,{className:`text-[11px] font-mono text-slate-800 truncate flex-1`,children:ye}),(0,F.jsxs)(`button`,{type:`button`,onClick:xe,className:`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-100 cursor-pointer shrink-0`,children:[f?(0,F.jsx)(S,{className:`w-3 h-3 text-emerald-600`,"aria-hidden":`true`}):(0,F.jsx)(T,{className:`w-3 h-3`,"aria-hidden":`true`}),f?`已複製`:`複製`]})]}),(0,F.jsxs)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:[`2. 接著在 AI Studio 右上角 `,(0,F.jsx)(`strong`,{className:`text-slate-900`,children:`Settings → Secrets`}),` 新增`,` `,(0,F.jsx)(`code`,{className:`font-mono text-slate-800`,children:`GITHUB_CLIENT_ID`}),` 與`,` `,(0,F.jsx)(`code`,{className:`font-mono text-slate-800`,children:`GITHUB_CLIENT_SECRET`}),`，即可點左側按鈕直接推送編譯 APK。`]})]})]})]})]})}function Et({contact:e,onContactChange:t,sensors:n,setSensors:r,bikeState:i,setBikeState:a,bleConnected:o,onToggleBleConnected:s,esp32Pin:c,onOpenSimulator:l}){let[u,d]=(0,h.useState)(`maps-overlay`),[f,p]=(0,h.useState)(`top-bar`),[m,g]=(0,h.useState)(!1),[_,v]=(0,h.useState)(22.8),[ee,te]=(0,h.useState)(`open-sky`),[C,w]=(0,h.useState)(()=>Date.now()),[ie,oe]=(0,h.useState)(!1),[se,ce]=(0,h.useState)(!0),[le,fe]=(0,h.useState)(!1),he=Fe(c),ve=e.pairingPin??`123456`,be=Ie(he,ve),Ce=i.systemState===`IDLE_SLEEP`,E=o&&be,D=Le(e),O=Re(e),Te=ze(e),k=Be(e),Me=Ve(e),A=(0,h.useMemo)(()=>Ke(ee),[ee]),Pe=(0,h.useMemo)(()=>({satsUsed:A.satsUsed,accuracyM:A.accuracyM,activeLabel:A.activeLabel}),[A]),[He,We]=(0,h.useState)(()=>Xe()),Ge=(0,h.useMemo)(()=>gt(e),[e]),[Ye,j]=(0,h.useState)(`app/src/main/java/com/smartbike/v26/MainActivity.kt`),[tt,nt]=(0,h.useState)(!1),[rt,it]=(0,h.useState)(!1),M=[`README.md`,`app/build.gradle.kts`,`app/src/main/java/com/smartbike/v26/MainActivity.kt`,`app/src/main/java/com/smartbike/v26/BleBikeService.kt`,`app/src/main/java/com/smartbike/v26/ContactPrefs.kt`,`app/src/main/java/com/smartbike/v26/FloatingHudService.kt`,`app/src/main/java/com/smartbike/v26/SosCallManager.kt`,`app/src/main/java/com/smartbike/v26/BleProtocol.kt`,`app/src/main/res/layout/activity_main.xml`,`.github/workflows/build-apk.yml`].map(e=>Ge.find(t=>t.path===e)).filter(e=>!!e),ot=Ge.find(e=>e.path===Ye)??M[0]??Ge[0],ct=async()=>{let t;try{let e=await fetch(yt);if(e.ok){let n=await e.arrayBuffer();n.byteLength>0&&(t=[{path:`app/src/main/res/raw/theft_alarm_custom.mp3`,bytes:new Uint8Array(n)}])}}catch{}let n=_t(e,{extraBinaryFiles:t}),r=new Blob([n.buffer],{type:`application/zip`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=`ESP32-BikeLight-v2.6.5-Android-APK-Project.zip`,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(i),it(!0),window.setTimeout(()=>it(!1),3e3)},lt=n=>{t({...e,navMapApp:n,preferredMapApp:n})},ut=n=>{t({...e,smsMapApp:n})},dt=n=>{t({...e,sosDisplayMode:n})},ft=n=>{t({...e,theftPhoneAlarm:n})},N=n=>{t({...e,turnSignalSound:n})};(0,h.useEffect)(()=>{let e=window.setInterval(()=>{let e=Date.now();w(e),We(t=>Qe(t,1,new Date(e).toISOString()))},1e3);return()=>window.clearInterval(e)},[]),(0,h.useEffect)(()=>{E&&i.systemState===`CRASH_SOS`&&We(t=>t.phase===`IDLE`||t.phase===`CANCELLED`?Ze(t,e,_,n.tiltDeg||72,Pe):t)},[E,i.systemState,e,_,n.tiltDeg,Pe]);let P=i.systemState===`THEFT_ALARM`?`ALARM`:i.systemState===`THEFT_GRACE`?`GRACE`:i.systemState===`THEFT_SLEEP`||i.systemState===`THEFT_ARMING`?`ARMED`:`OFF`;(0,h.useEffect)(()=>{P!==`ALARM`&&oe(!1)},[P]);let pt=E&&P===`ALARM`&&k,mt=pt&&!ie;(0,h.useEffect)(()=>(xt.setMuted(!se),xt.setActive(mt&&se),xt.setPreviewing(le&&se),()=>{xt.setActive(!1),xt.setPreviewing(!1)}),[mt,se,le]);let ht=e=>{E&&a(t=>st(t.systemState===`BOOT_CALIBRATING`||t.systemState===`BOOT_WELCOME`?at(!0):t,e,n))},vt=()=>{E&&a(e=>st(st(e.systemState===`RIDING`?e:at(!0),{type:`LEFT_LONG_2_0S`},n),{type:`FAST_FORWARD_MS`,ms:3e3},n))},Ct=()=>{E&&(oe(!1),a(e=>st(st(e,{type:`MOTION_INTERRUPT`},n),{type:`FAST_FORWARD_MS`,ms:3e3},n)))},wt=()=>{E&&(oe(!1),xt.setActive(!1),a(e=>st(e,{type:`BLE_DISARM_THEFT`},n)))},Et=()=>{oe(!0),fe(!1),xt.setActive(!1),xt.setPreviewing(!1)},Dt=()=>{se?fe(e=>!e):(ce(!0),fe(!0))},Ot=()=>{if(!E)return;let t={...n,tiltDeg:72,isMoving:!1};r(t),a(e=>st(e.systemState===`RIDING`?e:at(!0),{type:`FAST_FORWARD_MS`,ms:5100},t)),We(t=>Ze(Xe(t.lat,t.lng),e,_,72,Pe))},kt=()=>{We(e=>$e(e));let e={...n,tiltDeg:0,isMoving:!0};r(e),a(t=>t.systemState===`CRASH_SOS`?st(t,{type:`LEFT_SHORT`},e):t)},At=()=>{We(e=>Qe(e,Math.max(1,e.remainingSec),new Date().toISOString()))},jt=()=>{We(Xe()),r(e=>({...e,tiltDeg:0,isMoving:!0})),a(e=>e.systemState===`CRASH_SOS`?st(e,{type:`LEFT_SHORT`},{...n,tiltDeg:0}):e)},Mt=qe(i,n,86),Nt=Je({epochSec:C/1e3,speedKmh:_,satCount:A.satsUsed,accuracyM:A.accuracyM,sosAck:+(He.phase===`CANCELLED`)}),Pt=et(C),Ft=E&&i.outputs.leftYellow,It=E&&i.outputs.rightYellow,Lt=E&&(i.turnSignal===`LEFT`||i.turnSignal===`RIGHT`)&&(Ft||It),Rt=(0,h.useRef)(!1);(0,h.useEffect)(()=>{let e=Rt.current;Rt.current=Lt,!e&&Lt&&Me&&se&&!mt&&St.play()},[Lt,Me,se,mt]);let I=E&&(n.leftBrake||n.rightBrake||i.outputs.essActive),zt=E&&i.outputs.essActive,Bt=E&&P!==`OFF`,Vt=m?`bg-slate-950/78 backdrop-blur-md border-slate-500/60`:`bg-slate-950/95 border-slate-700`,Ht=async()=>{try{await navigator.clipboard.writeText(ot.content),nt(!0),window.setTimeout(()=>nt(!1),1800)}catch{let e=document.createElement(`textarea`);e.value=ot.content,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e),nt(!0),window.setTimeout(()=>nt(!1),1800)}},Ut=He.phase===`COUNTDOWN`||He.phase===`DISPATCHED`;return(0,F.jsxs)(`div`,{className:`space-y-8`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200`,children:[(0,F.jsxs)(`div`,{className:`space-y-1 max-w-3xl`,children:[(0,F.jsx)(`p`,{className:`text-xs font-mono text-slate-500`,children:`v2.6.5-BLE · 防盜手機通知＋警報聲 · 應用內整合設定 · SOS 全螢幕／彈窗切換 · 導航跳轉與發送獨立設定`}),(0,F.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:`Android BLE 伴侶與地圖懸浮儀表`}),(0,F.jsx)(`p`,{className:`text-sm text-slate-600`,children:`v2.6.5 新增防盜觸發時手機跳出高優先通知並直響警報聲、應用內專屬「⚙️ 應用設定」分頁、SOS 全螢幕／彈窗模式自由切換，並將「導航跳轉地圖」與「SOS 定位發送地圖」拆分為兩個獨立選項。`})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5 shrink-0`,children:[(0,F.jsxs)(`div`,{className:`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg`,children:[(0,F.jsxs)(`button`,{type:`button`,"data-testid":`phone-mode-maps-btn`,onClick:()=>d(`maps-overlay`),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${u===`maps-overlay`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[(0,F.jsx)(de,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`地圖導航＋懸浮窗`]}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`phone-mode-dashboard-btn`,onClick:()=>d(`dashboard`),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${u===`dashboard`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[(0,F.jsx)(Oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`單車儀表`]}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`phone-mode-settings-btn`,onClick:()=>d(`settings`),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${u===`settings`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[(0,F.jsx)(Ee,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`應用內設定`]})]}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`download-apk-zip-top`,onClick:ct,className:`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer`,children:[rt?(0,F.jsx)(S,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,F.jsx)(ae,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),rt?`已下載 APK 專案 (.zip)`:`下載 APK 專案 (.zip)`]})]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start`,children:[(0,F.jsx)(`div`,{className:`lg:col-span-5 flex flex-col items-center`,children:(0,F.jsxs)(`div`,{"data-testid":`android-phone-preview`,"data-phone-mode":u,"data-overlay-dock":f,"data-sos-phase":He.phase,"data-sos-mode":Te,"data-nav-map":D,"data-sms-map":O,"data-pin-matched":be?`1`:`0`,"data-alarm-state":P,"data-phone-siren":mt?`1`:`0`,"data-turn-sound":Me?`1`:`0`,"data-left-lit":Ft?`1`:`0`,"data-right-lit":It?`1`:`0`,className:`w-full max-w-[368px] rounded-[28px] border-[6px] border-slate-900 bg-slate-950 shadow-sm overflow-hidden`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between px-5 py-2 bg-slate-950 text-[11px] font-mono tabular-nums text-slate-200`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,F.jsx)(`span`,{children:Pt.slice(0,5)}),(0,F.jsx)(`span`,{"data-testid":`phone-app-version-badge`,className:`text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-sky-300 font-semibold`,children:`v2.6.5`})]}),(0,F.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,F.jsx)(`span`,{"data-testid":`phone-status-ble`,className:o?be?`text-sky-400`:`text-amber-400`:`text-slate-500`,children:o?be?`BLE 已驗證`:`BLE 未驗證`:`BLE 離線`}),(0,F.jsxs)(`span`,{className:`text-cyan-300`,"data-testid":`phone-status-gnss`,children:[`GNSS `,A.satsUsed,`★`]}),(0,F.jsx)(`span`,{className:`text-emerald-400`,children:`86%`})]})]}),(0,F.jsxs)(`div`,{className:`relative h-[610px] bg-slate-900 overflow-hidden select-none`,children:[pt&&(0,F.jsxs)(`div`,{"data-testid":`phone-theft-notification`,className:`absolute top-2 inset-x-2.5 z-40 rounded-2xl border border-rose-400/90 bg-rose-950/95 backdrop-blur-md p-3 text-white shadow-xl`,children:[(0,F.jsxs)(`div`,{className:`flex items-start justify-between gap-2`,children:[(0,F.jsxs)(`div`,{className:`flex items-start gap-2 min-w-0`,children:[(0,F.jsx)(`div`,{className:`w-7 h-7 rounded-lg bg-rose-600 flex items-center justify-center shrink-0 mt-0.5`,children:(0,F.jsx)(y,{className:`w-4 h-4 text-white animate-pulse`,"aria-hidden":`true`})}),(0,F.jsxs)(`div`,{className:`min-w-0`,children:[(0,F.jsx)(`div`,{className:`text-xs font-bold leading-tight text-white`,children:`🚨 愛車防盜警報觸發！`}),(0,F.jsx)(`div`,{className:`text-[11px] text-rose-100 mt-0.5 leading-snug`,children:mt?`ESP32 偵測異常移動，正循環播放警報聲（Unwelcome School (Mitsukiyo)）！`:`ESP32 防盜鳴叫中（手機警報聲已暫時靜音）`})]})]}),(0,F.jsx)(`span`,{className:`text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-800 text-rose-100 shrink-0`,children:`ALARM`})]}),(0,F.jsxs)(`div`,{className:`mt-2.5 grid grid-cols-2 gap-1.5`,children:[(0,F.jsxs)(`button`,{type:`button`,"data-testid":`phone-silence-theft-notif`,onClick:Et,disabled:!mt,className:`py-1.5 px-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 disabled:opacity-50 text-rose-100 text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer`,children:[(0,F.jsx)(je,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),mt?`靜音手機警報`:`已靜音`]}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`phone-disarm-theft-notif`,onClick:wt,className:`py-1.5 px-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer`,children:[(0,F.jsx)(pe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`關閉防盜`]})]})]}),u===`maps-overlay`?(0,F.jsxs)(`div`,{className:`relative w-full h-full bg-[#E8EEF2]`,children:[(0,F.jsxs)(`svg`,{viewBox:`0 0 360 610`,className:`w-full h-full block`,role:`img`,"aria-label":`模擬 Android 地圖導航底層畫面`,children:[(0,F.jsx)(`rect`,{width:`360`,height:`610`,fill:`#EAEFF3`}),(0,F.jsx)(`rect`,{x:`20`,y:`96`,width:`110`,height:`100`,rx:`6`,fill:`#DCE5EC`}),(0,F.jsx)(`rect`,{x:`195`,y:`96`,width:`145`,height:`100`,rx:`6`,fill:`#D4E8D9`}),(0,F.jsx)(`rect`,{x:`20`,y:`254`,width:`110`,height:`142`,rx:`6`,fill:`#DCE5EC`}),(0,F.jsx)(`rect`,{x:`195`,y:`254`,width:`145`,height:`142`,rx:`6`,fill:`#DCE5EC`}),(0,F.jsx)(`rect`,{x:`20`,y:`445`,width:`110`,height:`130`,rx:`6`,fill:`#D4E8D9`}),(0,F.jsx)(`rect`,{x:`195`,y:`445`,width:`145`,height:`130`,rx:`6`,fill:`#DCE5EC`}),(0,F.jsx)(`rect`,{x:`142`,y:`0`,width:`40`,height:`610`,fill:`#FFFFFF`}),(0,F.jsx)(`rect`,{x:`0`,y:`208`,width:`360`,height:`36`,fill:`#FFFFFF`}),(0,F.jsx)(`rect`,{x:`0`,y:`406`,width:`360`,height:`28`,fill:`#FFFFFF`}),(0,F.jsx)(`path`,{d:`M162 580 L162 226 L16 226`,fill:`none`,stroke:`#2563EB`,strokeWidth:`12`,strokeLinecap:`round`,strokeLinejoin:`round`}),(0,F.jsx)(`path`,{d:`M162 580 L162 226 L16 226`,fill:`none`,stroke:`#60A5FA`,strokeWidth:`5`,strokeDasharray:`10 8`,className:`animate-dash-flow`}),(0,F.jsx)(`text`,{x:`208`,y:`230`,fill:`#475569`,fontSize:`11`,fontWeight:`600`,children:`忠孝東路四段`}),(0,F.jsx)(`text`,{x:`166`,y:`336`,fill:`#475569`,fontSize:`11`,fontWeight:`600`,transform:`rotate(-90 166 336)`,children:`敦化南路一段`}),(0,F.jsxs)(`g`,{transform:`translate(162, 396)`,children:[(0,F.jsx)(`circle`,{r:`19`,fill:`#2563EB`,fillOpacity:`0.18`}),(0,F.jsx)(`polygon`,{points:`0,-13 11,10 0,5 -11,10`,fill:`#2563EB`,stroke:`#FFFFFF`,strokeWidth:`2`})]})]}),(0,F.jsxs)(`div`,{"data-testid":`phone-map-banner`,className:`absolute top-2.5 inset-x-3 rounded-xl text-white px-3.5 py-2.5 shadow-sm flex items-center gap-3 ${D===`amap`?`bg-blue-600`:`bg-emerald-700`}`,children:[(0,F.jsx)(ne,{className:`w-6 h-6 shrink-0`,"aria-hidden":`true`}),(0,F.jsxs)(`div`,{className:`min-w-0`,children:[(0,F.jsx)(`div`,{className:`text-sm font-bold leading-tight`,children:D===`amap`?`高德騎行 · 200 公尺後左轉`:`Google Maps · 200 公尺後左轉`}),(0,F.jsx)(`div`,{className:`text-[11px] truncate ${D===`amap`?`text-blue-100`:`text-emerald-100`}`,children:`忠孝東路四段（自行車道）`})]})]}),(0,F.jsxs)(`div`,{className:`absolute bottom-3 inset-x-3 rounded-xl bg-white border border-slate-200 px-4 py-3 shadow-sm flex items-center justify-between`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`div`,{className:`text-sm font-bold font-mono tabular-nums ${D===`amap`?`text-blue-600`:`text-emerald-700`}`,children:`12 分鐘`}),(0,F.jsx)(`div`,{className:`text-[11px] text-slate-500`,children:D===`amap`?`高德地圖 · 剩餘 3.4 公里`:`Google Maps · 3.4 公里 · 預計 19:58`})]}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>d(`dashboard`),className:`text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg cursor-pointer`,children:`返回 App`})]}),f===`top-bar`&&(0,F.jsxs)(`div`,{"data-testid":`floating-overlay-hud`,className:`absolute top-[78px] inset-x-3 rounded-xl border px-3 py-2 text-white shadow-md transition-all ${Vt}`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold transition-colors ${Ft?`bg-amber-400 text-slate-950`:`bg-slate-800/80 text-slate-500`}`,children:[(0,F.jsx)(ne,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{children:`左`})]}),(0,F.jsxs)(`div`,{className:`text-center flex-1 min-w-0`,children:[(0,F.jsxs)(`div`,{className:`flex items-baseline justify-center gap-1 font-mono tabular-nums`,children:[(0,F.jsx)(`span`,{className:`text-lg font-bold leading-none text-white`,children:_.toFixed(1)}),(0,F.jsx)(`span`,{className:`text-[10px] text-slate-400`,children:`km/h`})]}),(0,F.jsxs)(`div`,{className:`mt-0.5 text-[10px] font-mono tabular-nums text-slate-300 flex items-center justify-center gap-1.5`,children:[(0,F.jsx)(`span`,{children:Pt}),o&&!be?(0,F.jsx)(`span`,{className:`text-amber-400 font-semibold`,children:`配對碼未通過`}):Bt?(0,F.jsx)(`span`,{className:`text-rose-400 font-semibold`,children:P===`ALARM`?`防盜警報!`:`防盜警戒中`}):I?(0,F.jsx)(`span`,{className:`text-rose-400 font-semibold`,children:zt?`ESS爆閃`:`煞車100%`}):E&&i.turnSignal===`HAZARD`?(0,F.jsx)(`span`,{className:`text-amber-300 font-semibold`,children:`雙黃燈閃爍`}):(0,F.jsxs)(`span`,{className:`text-cyan-300`,children:[A.satsUsed,`★ ±`,A.accuracyM.toFixed(1),`m`]})]})]}),(0,F.jsxs)(`div`,{className:`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold transition-colors ${It?`bg-amber-400 text-slate-950`:`bg-slate-800/80 text-slate-500`}`,children:[(0,F.jsx)(`span`,{children:`右`}),(0,F.jsx)(re,{className:`w-4 h-4`,"aria-hidden":`true`})]})]}),Bt&&(0,F.jsxs)(`button`,{type:`button`,"data-testid":`phone-disarm-theft-hud`,onClick:wt,className:`mt-2 w-full py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer`,children:[(0,F.jsx)(pe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),P===`ALARM`?`防盜警報鳴叫中 — 點此從手機解除`:`防盜警戒（BLE 不斷線 · 尾燈 5s 閃）— 點此解除`]})]}),f===`right-pill`&&(0,F.jsxs)(`div`,{"data-testid":`floating-overlay-hud`,className:`absolute top-[118px] right-3 w-[112px] rounded-xl border p-2.5 text-white shadow-md space-y-2 transition-all ${Vt}`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-1`,children:[(0,F.jsx)(`span`,{className:`flex-1 py-1 rounded text-center text-xs font-bold ${Ft?`bg-amber-400 text-slate-950`:`bg-slate-800 text-slate-500`}`,children:`◀`}),(0,F.jsx)(`span`,{className:`flex-1 py-1 rounded text-center text-xs font-bold ${It?`bg-amber-400 text-slate-950`:`bg-slate-800 text-slate-500`}`,children:`▶`})]}),(0,F.jsxs)(`div`,{className:`text-center font-mono tabular-nums`,children:[(0,F.jsx)(`div`,{className:`text-xl font-bold leading-none`,children:_.toFixed(0)}),(0,F.jsx)(`div`,{className:`text-[10px] text-slate-400 mt-0.5`,children:`km/h`})]}),(0,F.jsx)(`div`,{className:`text-center text-[10px] font-mono rounded py-0.5 ${I?`bg-rose-600 text-white font-semibold`:`bg-slate-800/80 text-cyan-300`}`,children:zt?`ESS 急煞`:I?`煞車亮燈`:`${A.satsUsed}★ ±${A.accuracyM.toFixed(0)}m`})]}),f===`bottom-strip`&&(0,F.jsx)(`div`,{"data-testid":`floating-overlay-hud`,className:`absolute bottom-[78px] inset-x-3 rounded-xl border px-3 py-2 text-white shadow-md transition-all ${Vt}`,children:(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,F.jsx)(`span`,{className:`px-2 py-1 rounded text-xs font-bold ${Ft?`bg-amber-400 text-slate-950`:`bg-slate-800 text-slate-500`}`,children:`◀ 左轉`}),(0,F.jsxs)(`div`,{className:`font-mono tabular-nums text-xs text-center`,children:[(0,F.jsx)(`span`,{className:`text-base font-bold text-white`,children:_.toFixed(1)}),` `,(0,F.jsx)(`span`,{className:`text-slate-400`,children:`km/h`}),(0,F.jsx)(`span`,{className:`mx-1.5 text-slate-600`,children:`·`}),(0,F.jsx)(`span`,{className:I?`text-rose-400 font-semibold`:`text-cyan-300`,children:zt?`ESS`:I?`BRAKE`:`${A.satsUsed}★ ±${A.accuracyM.toFixed(1)}m`})]}),(0,F.jsx)(`span`,{className:`px-2 py-1 rounded text-xs font-bold ${It?`bg-amber-400 text-slate-950`:`bg-slate-800 text-slate-500`}`,children:`右轉 ▶`})]})})]}):(0,F.jsxs)(`div`,{className:`w-full h-full bg-[#090F1D] text-white flex flex-col`,children:[(0,F.jsxs)(`div`,{className:`px-4 pt-3 pb-2.5 border-b border-slate-800 space-y-2.5 shrink-0`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-1.5 text-[11px] text-slate-400`,children:[(0,F.jsx)(`span`,{children:`ESP32 智慧車燈`}),(0,F.jsx)(`span`,{"data-testid":`phone-dash-version`,className:`font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-sky-300 font-semibold`,children:`v2.6.5`})]}),(0,F.jsx)(`div`,{className:`text-lg font-bold font-mono tabular-nums text-white leading-tight`,children:Pt})]}),(0,F.jsxs)(`div`,{className:`text-right text-[10px] font-mono`,children:[(0,F.jsx)(`div`,{className:o?be?`text-emerald-400`:`text-amber-400`:`text-rose-400`,children:o?be?`● BLE 已連線 · MTU 128`:`◐ 配對碼不符`:`✖ BLE 已斷線`}),(0,F.jsx)(`div`,{className:`text-slate-400`,children:`Build 265`})]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-900 border border-slate-800`,children:[(0,F.jsx)(`button`,{type:`button`,"data-testid":`phone-tab-dashboard`,onClick:()=>d(`dashboard`),className:`py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${u===`dashboard`?`bg-sky-500 text-slate-950`:`text-slate-400 hover:text-white`}`,children:`🚲 儀表主頁`}),(0,F.jsx)(`button`,{type:`button`,"data-testid":`phone-tab-settings`,onClick:()=>d(`settings`),className:`py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${u===`settings`?`bg-sky-500 text-slate-950`:`text-slate-400 hover:text-white`}`,children:`⚙️ 應用設定`})]})]}),u===`dashboard`?(0,F.jsxs)(`div`,{className:`flex-1 p-4 flex flex-col justify-between overflow-y-auto`,children:[(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-2.5`,children:[(0,F.jsxs)(`div`,{className:`rounded-xl border py-4 flex flex-col items-center justify-center gap-1 transition-colors ${Ft?`bg-amber-400 border-amber-300 text-slate-950`:`bg-slate-900 border-slate-800 text-slate-600`}`,children:[(0,F.jsx)(ne,{className:`w-8 h-8`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{className:`text-xs font-bold`,children:`左方向燈`})]}),(0,F.jsxs)(`div`,{className:`rounded-xl border py-4 flex flex-col items-center justify-center gap-1 transition-colors ${It?`bg-amber-400 border-amber-300 text-slate-950`:`bg-slate-900 border-slate-800 text-slate-600`}`,children:[(0,F.jsx)(re,{className:`w-8 h-8`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{className:`text-xs font-bold`,children:`右方向燈`})]})]}),(0,F.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-slate-900/90 py-4 px-3.5 text-center`,children:[(0,F.jsx)(`div`,{className:`text-[11px] text-slate-400`,children:`多星系 GNSS 融合時速`}),(0,F.jsxs)(`div`,{className:`mt-1 flex items-baseline justify-center gap-1.5 font-mono tabular-nums`,children:[(0,F.jsx)(`span`,{className:`text-4xl font-bold tracking-tight text-white`,children:_.toFixed(1)}),(0,F.jsx)(`span`,{className:`text-xs text-slate-400`,children:`km/h`})]}),(0,F.jsxs)(`div`,{className:`mt-1 text-[10px] font-mono tabular-nums text-cyan-300`,children:[`GNSS · `,A.satsUsed,` 顆衛星 (±`,A.accuracyM.toFixed(1),`m)`]}),(0,F.jsx)(`div`,{className:`mt-2.5 py-1.5 px-2 rounded-lg text-[11px] font-semibold ${o&&!be?`bg-amber-900/70 text-amber-200 border border-amber-500/60`:Bt?`bg-rose-900/80 text-rose-100 border border-rose-500/60`:zt?`bg-rose-600 text-white`:I?`bg-rose-900/80 text-rose-200 border border-rose-500/60`:E&&i.turnSignal===`HAZARD`?`bg-amber-500/20 text-amber-300 border border-amber-400/50`:`bg-slate-800 text-slate-300`}`,children:o&&!be?`配對碼不符：不傳送任何資料`:Bt?P===`ALARM`?`防盜警報鳴叫中（手機已推播響鈴）`:`防盜警戒中（尾燈每 5 秒閃一下）`:zt?`ESS 急煞高頻爆閃中`:I?`煞車 100% 爆亮中`:E&&i.turnSignal===`HAZARD`?`雙黃警示燈閃爍中`:`尾燈：${i.tailMode} · SOS：${Te===`fullscreen`?`全螢幕`:`彈窗`}`})]}),(0,F.jsxs)(`div`,{className:`space-y-2`,children:[(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-2`,children:[(0,F.jsxs)(`button`,{type:`button`,"data-testid":`phone-arm-theft-dash`,disabled:!E,onClick:vt,className:`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${Bt?`bg-slate-800 text-amber-300 border border-amber-500/40`:`bg-slate-700 hover:bg-slate-600 text-amber-200`}`,children:[(0,F.jsx)(me,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),Bt?`防盜警戒中`:`開啟防盜`]}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`phone-disarm-theft-dash`,disabled:!E,onClick:wt,className:`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${Bt?P===`ALARM`||P===`GRACE`?`bg-rose-600 hover:bg-rose-500 text-white`:`bg-amber-500 hover:bg-amber-400 text-slate-950`:`bg-teal-700 hover:bg-teal-600 text-white`}`,children:[(0,F.jsx)(pe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),Bt?`關閉防盜（解除）`:`關閉防盜`]})]}),(0,F.jsxs)(`div`,{className:`rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-[11px] flex items-center justify-between gap-2`,children:[(0,F.jsxs)(`span`,{className:`text-slate-400 truncate`,children:[`導航：`,D===`amap`?`高德`:`Google`,` · 簡訊：`,O===`amap`?`高德`:`Google`]}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>d(`settings`),className:`text-sky-400 hover:text-sky-300 font-semibold shrink-0 cursor-pointer`,children:`前往設定 ›`})]}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`phone-launch-nav-btn`,onClick:()=>d(`maps-overlay`),className:`w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer`,children:[(0,F.jsx)(ge,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),D===`amap`?`縮小懸浮窗並開啟高德地圖`:`縮小懸浮窗並開啟 Google Maps`]})]})]}):(0,F.jsxs)(`div`,{"data-testid":`phone-inapp-settings`,className:`flex-1 p-3.5 overflow-y-auto space-y-3 text-xs`,children:[(0,F.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-slate-900/90 p-3 space-y-2`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,F.jsx)(`span`,{className:`font-bold text-amber-300`,children:`🚨 防盜手機提醒`}),(0,F.jsxs)(`label`,{className:`inline-flex items-center gap-1.5 cursor-pointer`,children:[(0,F.jsx)(`input`,{type:`checkbox`,"data-testid":`phone-setting-theft-alarm`,checked:k,onChange:e=>ft(e.target.checked),className:`w-3.5 h-3.5 accent-amber-400`}),(0,F.jsx)(`span`,{className:`text-[11px] text-slate-200`,children:k?`通知＋響鈴`:`已關閉`})]})]}),(0,F.jsxs)(`p`,{className:`text-[11px] text-slate-400 leading-relaxed`,children:[`車燈觸發防盜警報時，手機自動彈出通知並循環播放自訂警報音（`,bt,`）。`]})]}),(0,F.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-slate-900/90 p-3 space-y-2`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,F.jsx)(`span`,{className:`font-bold text-amber-300`,children:`🔔 方向燈提示音`}),(0,F.jsxs)(`label`,{className:`inline-flex items-center gap-1.5 cursor-pointer`,children:[(0,F.jsx)(`input`,{type:`checkbox`,"data-testid":`phone-setting-turn-sound`,checked:Me,onChange:e=>N(e.target.checked),className:`w-3.5 h-3.5 accent-amber-400`}),(0,F.jsx)(`span`,{className:`text-[11px] text-slate-200`,children:Me?`同步滴答聲`:`靜音`})]})]}),(0,F.jsx)(`p`,{className:`text-[11px] text-slate-400 leading-relaxed`,children:`打左／右方向燈時，車燈 5V 蜂鳴器與手機皆同步發出清脆提示音。`})]}),(0,F.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-slate-900/90 p-3 space-y-2`,children:[(0,F.jsx)(`div`,{className:`font-bold text-rose-300`,children:`🆘 應用內 SOS 顯示方式`}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5`,children:[(0,F.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-sos-fullscreen`,onClick:()=>dt(`fullscreen`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${Te===`fullscreen`?`bg-rose-600 border-rose-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`全螢幕警示（預設）`}),(0,F.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-sos-popup`,onClick:()=>dt(`popup`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${Te===`popup`?`bg-rose-600 border-rose-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`彈窗對話框`})]})]}),(0,F.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-slate-900/90 p-3 space-y-2`,children:[(0,F.jsx)(`div`,{className:`font-bold text-sky-300`,children:`🧭 導航跳轉 App（開啟地圖）`}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5`,children:[(0,F.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-nav-google`,onClick:()=>lt(`google`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${D===`google`?`bg-emerald-600 border-emerald-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`Google Maps`}),(0,F.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-nav-amap`,onClick:()=>lt(`amap`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${D===`amap`?`bg-blue-600 border-blue-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`高德地圖`})]})]}),(0,F.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-slate-900/90 p-3 space-y-2`,children:[(0,F.jsx)(`div`,{className:`font-bold text-emerald-300`,children:`📍 SOS 導航發送地圖（簡訊連結）`}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5`,children:[(0,F.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-sms-google`,onClick:()=>ut(`google`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${O===`google`?`bg-emerald-600 border-emerald-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`Google 連結`}),(0,F.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-sms-amap`,onClick:()=>ut(`amap`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${O===`amap`?`bg-blue-600 border-blue-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`高德連結`})]})]}),(0,F.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-slate-900/90 p-3 space-y-2`,children:[(0,F.jsx)(`div`,{className:`font-bold text-slate-200`,children:`📞 緊急聯絡人與 BLE 配對碼`}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-2`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`div`,{className:`text-[10px] text-slate-400 mb-0.5`,children:`聯絡人姓名`}),(0,F.jsx)(`input`,{type:`text`,value:e.name,onChange:n=>t({...e,name:n.target.value}),className:`w-full px-2 py-1 rounded bg-slate-950 border border-slate-700 text-white text-[11px]`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`div`,{className:`text-[10px] text-slate-400 mb-0.5`,children:`BLE 配對碼`}),(0,F.jsx)(`input`,{type:`text`,maxLength:8,value:ve,onChange:n=>t({...e,pairingPin:n.target.value.toUpperCase().replace(/[^A-Z0-9]/g,``)}),className:`w-full px-2 py-1 rounded bg-slate-950 border border-amber-500/60 text-amber-200 font-mono text-[11px]`})]})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`div`,{className:`text-[10px] text-slate-400 mb-0.5`,children:`緊急聯絡電話`}),(0,F.jsx)(`input`,{type:`tel`,value:e.phone,onChange:n=>t({...e,phone:n.target.value}),className:`w-full px-2 py-1 rounded bg-slate-950 border border-slate-700 text-white font-mono text-[11px]`})]})]})]})]}),Ut&&(Te===`fullscreen`?(0,F.jsxs)(`div`,{"data-testid":`android-sos-overlay`,"data-sos-style":`fullscreen`,className:`absolute inset-0 z-30 bg-rose-950/95 text-white p-5 flex flex-col justify-between`,children:[(0,F.jsxs)(`div`,{className:`space-y-3`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-rose-300 text-xs font-mono font-semibold`,children:[(0,F.jsxs)(`span`,{className:`inline-flex items-center gap-1.5`,children:[(0,F.jsx)(De,{className:`w-4 h-4`,"aria-hidden":`true`}),`BLE 摔車求救（全螢幕模式）`]}),(0,F.jsx)(`span`,{className:`text-[10px] px-1.5 py-0.5 rounded bg-rose-900 text-rose-100`,children:`FULLSCREEN`})]}),He.phase===`COUNTDOWN`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`h3`,{className:`text-xl font-bold leading-snug`,children:`偵測到摔車倒地！即將自動撥打緊急電話`}),(0,F.jsxs)(`div`,{className:`rounded-xl bg-rose-900/80 border border-rose-500/60 py-5 text-center`,children:[(0,F.jsx)(`div`,{className:`text-xs text-rose-200`,children:`自動撥號與傳送定位倒數`}),(0,F.jsxs)(`div`,{className:`text-5xl font-bold font-mono tabular-nums text-white mt-1`,children:[He.remainingSec,`s`]}),(0,F.jsxs)(`div`,{className:`text-xs text-rose-100 mt-2 font-mono`,children:[e.name,` · `,e.phone]})]})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`h3`,{className:`text-xl font-bold leading-snug`,children:`已撥打緊急聯絡人並送出定位簡訊`}),(0,F.jsxs)(`div`,{className:`rounded-xl bg-emerald-950/80 border border-emerald-500/60 p-4 space-y-2 text-xs`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-2 text-emerald-300 font-semibold`,children:[(0,F.jsx)(xe,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,F.jsxs)(`span`,{children:[`ACTION_CALL 撥號中：`,e.phone]})]}),e.autoSendSms&&(0,F.jsxs)(`div`,{className:`flex items-start gap-2 text-slate-200 pt-1 border-t border-emerald-800/70`,children:[(0,F.jsx)(_e,{className:`w-4 h-4 shrink-0 mt-0.5 text-emerald-300`,"aria-hidden":`true`}),(0,F.jsx)(`p`,{"data-testid":`sos-sms-preview`,className:`leading-relaxed break-all`,children:He.smsPreview})]})]})]}),(0,F.jsxs)(`div`,{className:`rounded-lg bg-black/30 border border-white/10 p-3 text-[11px] font-mono text-rose-100 space-y-1`,children:[(0,F.jsxs)(`div`,{children:[`發送地圖格式：`,O===`amap`?`高德地圖連結`:`Google Maps 連結`]}),(0,F.jsxs)(`div`,{children:[`WGS-84 座標：`,He.lat.toFixed(5),`° N, `,He.lng.toFixed(5),`° E`]}),(0,F.jsxs)(`div`,{children:[`事發時速：`,_.toFixed(1),` km/h`]})]})]}),(0,F.jsx)(`div`,{className:`space-y-2.5`,children:He.phase===`COUNTDOWN`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`button`,{type:`button`,"data-testid":`sos-cancel-btn`,onClick:kt,className:`w-full py-3.5 rounded-xl bg-white text-rose-900 font-bold text-sm hover:bg-rose-50 transition-colors cursor-pointer`,children:`我沒事，取消通報（同步關燈）`}),(0,F.jsx)(`button`,{type:`button`,"data-testid":`sos-fast-forward-btn`,onClick:At,className:`w-full py-2 rounded-lg bg-rose-900/80 border border-rose-500/60 text-xs font-medium text-rose-100 hover:bg-rose-800 transition-colors cursor-pointer`,children:`快轉倒數完成（預覽定位簡訊）`})]}):(0,F.jsxs)(`button`,{type:`button`,"data-testid":`sos-reset-btn`,onClick:jt,className:`w-full py-3 rounded-xl bg-white text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-slate-100 transition-colors cursor-pointer`,children:[(0,F.jsx)(Se,{className:`w-4 h-4`,"aria-hidden":`true`}),`結束模擬通話並恢復騎乘畫面`]})})]}):(0,F.jsx)(`div`,{"data-testid":`android-sos-overlay`,"data-sos-style":`popup`,className:`absolute inset-0 z-30 bg-slate-950/70 backdrop-blur-[2px] flex items-center justify-center p-4`,children:(0,F.jsxs)(`div`,{className:`w-full rounded-2xl border-2 border-rose-500/80 bg-slate-900 text-white p-4 shadow-2xl space-y-3`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-1.5 text-rose-400 text-xs font-bold`,children:[(0,F.jsx)(De,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{children:`SOS 摔車求救（彈窗模式）`})]}),(0,F.jsx)(`span`,{className:`text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-950 text-rose-200`,children:`POPUP`})]}),He.phase===`COUNTDOWN`?(0,F.jsxs)(`div`,{className:`rounded-xl bg-rose-950/70 border border-rose-500/50 py-3.5 px-3 text-center space-y-1`,children:[(0,F.jsxs)(`div`,{className:`text-[11px] text-rose-200`,children:[`即將自動撥打 `,e.name]}),(0,F.jsxs)(`div`,{className:`text-4xl font-bold font-mono tabular-nums text-white`,children:[He.remainingSec,`s`]}),(0,F.jsx)(`div`,{className:`text-[11px] text-rose-100 font-mono`,children:e.phone})]}):(0,F.jsxs)(`div`,{className:`rounded-xl bg-emerald-950/70 border border-emerald-500/50 p-3 space-y-1.5 text-[11px]`,children:[(0,F.jsxs)(`div`,{className:`font-semibold text-emerald-300`,children:[`已撥號 `,e.phone,` 並發送定位簡訊`]}),e.autoSendSms&&(0,F.jsx)(`p`,{"data-testid":`sos-sms-preview`,className:`text-slate-200 leading-relaxed break-all`,children:He.smsPreview})]}),(0,F.jsxs)(`div`,{className:`text-[10px] font-mono text-slate-400`,children:[`簡訊地圖：`,O===`amap`?`高德地圖`:`Google Maps`,` · `,He.lat.toFixed(4),`°N, `,He.lng.toFixed(4),`°E`]}),(0,F.jsx)(`div`,{className:`space-y-2 pt-1`,children:He.phase===`COUNTDOWN`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`button`,{type:`button`,"data-testid":`sos-cancel-btn`,onClick:kt,className:`w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs cursor-pointer`,children:`我沒事，取消通報`}),(0,F.jsx)(`button`,{type:`button`,"data-testid":`sos-fast-forward-btn`,onClick:At,className:`w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium cursor-pointer`,children:`快轉倒數完成（預覽簡訊）`})]}):(0,F.jsx)(`button`,{type:`button`,"data-testid":`sos-reset-btn`,onClick:jt,className:`w-full py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs cursor-pointer`,children:`結束模擬並關閉彈窗`})})]})}))]})]})}),(0,F.jsxs)(`div`,{className:`lg:col-span-7 space-y-5`,children:[(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`ESP32 模擬測試台 ↔ Android App 即時聯動`}),(0,F.jsx)(`p`,{className:`text-xs text-slate-500`,children:`App 配對碼須與「模擬測試台」的車燈配對碼完全一致，才開放傳輸資料與雙向模擬。`})]}),(0,F.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,F.jsxs)(`button`,{type:`button`,"aria-pressed":se,onClick:()=>ce(e=>!e),className:`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${se?`bg-rose-50 text-rose-700 border-rose-200`:`bg-slate-100 text-slate-500 border-slate-200`}`,children:[se?(0,F.jsx)(Ae,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,F.jsx)(je,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`手機音效：`,se?`開`:`靜音`]}),(0,F.jsxs)(`button`,{type:`button`,"aria-pressed":o,disabled:Ce,onClick:s,className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer ${o?`bg-blue-600 text-white border-blue-600`:`bg-slate-100 text-slate-600 border-slate-300`}`,children:[o?(0,F.jsx)(x,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,F.jsx)(b,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),Ce?`休眠已關 BLE`:o?`BLE 已連線`:`BLE 已斷線`]})]})]}),(0,F.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 space-y-3`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 text-xs`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-1.5 font-semibold text-slate-900`,children:[(0,F.jsx)(ue,{className:`w-3.5 h-3.5 text-amber-600`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{children:`BLE 配對碼雙端驗證（需與模擬測試台對上才能聯動模擬）`})]}),(0,F.jsx)(`span`,{"data-testid":`ble-pin-status-badge`,className:`font-mono text-[11px] font-semibold px-2 py-0.5 rounded ${o?be?`bg-emerald-100 text-emerald-800`:`bg-amber-100 text-amber-900`:`bg-slate-200 text-slate-600`}`,children:Ce?`5 分鐘休眠（BLE 與尾燈已關）`:o?be?`PIN ${he} 已驗證`:`App ${ve||`空`} ≠ 車燈 ${he}（僅連線不傳資料）`:`BLE 離線`})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end`,children:[(0,F.jsxs)(`div`,{className:`sm:col-span-5`,children:[(0,F.jsx)(`label`,{htmlFor:`app-ble-pin-top`,className:`block text-[11px] font-medium text-slate-600 mb-1`,children:`Android App 端配對碼（輸入對齊車燈）`}),(0,F.jsx)(`input`,{id:`app-ble-pin-top`,"data-testid":`app-ble-pin-input`,type:`text`,maxLength:8,value:ve,onChange:n=>t({...e,pairingPin:n.target.value.toUpperCase().replace(/[^A-Z0-9]/g,``)}),placeholder:`123456`,className:`w-full px-3 py-1.5 text-xs font-mono tracking-widest bg-white border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]}),(0,F.jsxs)(`div`,{className:`sm:col-span-4`,children:[(0,F.jsx)(`div`,{className:`block text-[11px] font-medium text-slate-600 mb-1`,children:`模擬測試台（ESP32）配對碼`}),(0,F.jsx)(`div`,{"data-testid":`app-esp32-pin-display`,className:`px-3 py-1.5 text-xs font-mono tracking-widest rounded-lg border border-slate-200 bg-slate-100 text-slate-800 font-semibold`,children:he})]}),(0,F.jsx)(`div`,{className:`sm:col-span-3`,children:(0,F.jsx)(`button`,{type:`button`,"data-testid":`app-open-simulator-btn`,onClick:l,className:`w-full px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap`,children:`回模擬測試台`})})]}),!E&&(0,F.jsx)(`div`,{"data-testid":`app-pin-locked-banner`,className:`rounded-md bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900`,children:Ce?`車燈靜止滿 5 分鐘已進入省電深睡（自動關閉 BLE 與尾燈）：請回模擬測試台觸發「動車中斷 (GPIO 34)」即可秒醒重連。`:o?`配對碼尚未對上（App「${ve||`空白`}」≠ 模擬測試台「${he}」）：目前僅維持 BLE 連線、不傳任何資料，下方聯動模擬已鎖定。`:`BLE 目前已斷線，請先連線 BLE 後再進行聯動模擬。`}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-2`,children:[(0,F.jsxs)(`button`,{type:`button`,"data-testid":`arm-ble-theft-btn`,disabled:!E,onClick:P===`OFF`?vt:Ct,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${P!==`OFF`&&E?`bg-rose-600 text-white border-rose-600`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-100`}`,children:[(0,F.jsx)(me,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),P===`OFF`?`啟動 BLE 防盜警戒`:`模擬動車觸發警報（手機響鈴）`]}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`disarm-ble-theft-panel-btn`,disabled:!Bt,onClick:wt,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer`,children:[(0,F.jsx)(pe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`從手機解除防盜`]})]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 sm:grid-cols-4 gap-2`,children:[(0,F.jsx)(`button`,{type:`button`,disabled:!E,onClick:()=>ht({type:`LEFT_SHORT`}),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${E&&i.turnSignal===`LEFT`?`bg-amber-500 text-slate-950 border-amber-500`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:`左方向燈`}),(0,F.jsx)(`button`,{type:`button`,disabled:!E,onClick:()=>ht({type:`RIGHT_SHORT`}),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${E&&i.turnSignal===`RIGHT`?`bg-amber-500 text-slate-950 border-amber-500`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:`右方向燈`}),(0,F.jsx)(`button`,{type:`button`,disabled:!E,onClick:()=>ht({type:`DUAL_PRESS_0_4S`}),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${E&&i.turnSignal===`HAZARD`?`bg-amber-600 text-white border-amber-600`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:`雙黃燈`}),(0,F.jsx)(`button`,{type:`button`,disabled:!E,"aria-pressed":E&&n.leftBrake,onClick:()=>r(e=>({...e,leftBrake:!e.leftBrake,decelMps2:0})),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${E&&n.leftBrake?`bg-rose-600 text-white border-rose-600`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:E&&n.leftBrake?`煞車中 (100%)`:`捏煞車`})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-2.5`,children:[(0,F.jsxs)(`button`,{type:`button`,disabled:!E,onClick:()=>r(e=>({...e,leftBrake:e.decelMps2<=3.5,decelMps2:e.decelMps2>3.5?0:4.6})),className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${E&&n.decelMps2>3.5?`bg-rose-600 text-white border-rose-600`:`bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100`}`,children:[(0,F.jsx)(ke,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),E&&n.decelMps2>3.5?`關閉 ESS 急煞爆閃`:`測試 ESS 急煞爆閃`]}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`trigger-ble-sos-btn`,disabled:!E,onClick:Ot,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer`,children:[(0,F.jsx)(De,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`模擬摔車觸發 BLE SOS 通報`]})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between text-xs mb-1`,children:[(0,F.jsx)(`label`,{htmlFor:`gps-speed-slider`,className:`font-medium text-slate-700`,children:`多星系 GNSS 融合時速（每秒透過 BLE 寫入 ESP32）`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[_.toFixed(1),` km/h`]})]}),(0,F.jsx)(`input`,{id:`gps-speed-slider`,type:`range`,min:0,max:45,step:.2,value:_,onChange:e=>v(Number(e.target.value)),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,F.jsxs)(`div`,{"data-testid":`gnss-fusion-panel`,className:`rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 space-y-3`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-1.5 text-xs font-semibold text-slate-900`,children:[(0,F.jsx)(we,{className:`w-3.5 h-3.5 text-blue-600`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{children:`多星系 GNSS 融合狀態（Fused + 原生衛星加權）`})]}),(0,F.jsx)(`div`,{className:`inline-flex items-center gap-1 p-0.5 bg-slate-200/80 rounded-md`,children:[{id:`open-sky`,label:`開闊道路 26★`},{id:`urban-canyon`,label:`高樓峽谷 15★`},{id:`tunnel`,label:`隧道遮蔽 4★`}].map(e=>(0,F.jsx)(`button`,{type:`button`,"data-testid":`gnss-preset-${e.id}`,onClick:()=>te(e.id),className:`px-2 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${ee===e.id?`bg-white text-slate-900 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:e.label},e.id))})]}),(0,F.jsx)(`div`,{className:`grid grid-cols-5 gap-1.5`,children:Ue.map(e=>{let t=A.constellations[e],n=t>0;return(0,F.jsxs)(`div`,{className:`rounded-md border px-2 py-1.5 text-center font-mono tabular-nums ${n?`bg-white border-slate-200 text-slate-900`:`bg-slate-100 border-slate-200/70 text-slate-400`}`,children:[(0,F.jsx)(`div`,{className:`text-[10px] font-semibold tracking-tight`,children:e}),(0,F.jsxs)(`div`,{className:`text-xs font-bold ${n?`text-blue-700`:`text-slate-400`}`,children:[t,` 顆`]})]},e)})}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 font-mono`,children:[(0,F.jsxs)(`span`,{children:[`參與解算：`,(0,F.jsxs)(`strong`,{className:`text-slate-900`,children:[A.satsUsed,` 顆`]}),` · 精度`,` `,(0,F.jsxs)(`strong`,{className:`text-slate-900`,children:[`±`,A.accuracyM.toFixed(1),`m`]})]}),(0,F.jsx)(`span`,{className:`text-slate-500`,children:A.source===`FUSED_MULTI_GNSS`?`Fused + 原生多星系加權融合`:`原生多星系 GNSS 離線備援`})]})]}),(0,F.jsxs)(`div`,{className:`rounded-lg bg-slate-900 text-slate-200 p-3 font-mono text-[11px] space-y-1.5`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-slate-400`,children:[(0,F.jsx)(`span`,{children:`BLE GATT 即時封包（Service: ...c331914b）`}),(0,F.jsx)(`span`,{className:o?be?`text-emerald-400`:`text-amber-400`:`text-rose-400`,children:Ce?`Deep Sleep · BLE Off`:o?be?`10Hz Notify / 1Hz Sync`:`Connected · PIN Mismatch (0 B/s)`:`Disconnected`})]}),(0,F.jsxs)(`div`,{className:`truncate text-sky-300`,"data-testid":`ble-telemetry-packet`,children:[`ESP32 → 手機：`,Ce?`(車燈 5 分鐘省電深睡：BLE 與尾燈已關閉)`:o?be?Mt:`(配對碼不符：僅維持連線，不傳任何資料)`:`(斷線待機)`]}),(0,F.jsxs)(`div`,{className:`truncate text-emerald-300`,"data-testid":`ble-phone-sync-packet`,children:[`手機 → ESP32：`,Ce?`(等待牽車喚醒後自動重連)`:o?be?Nt:`(App PIN=${ve||`空`} ≠ 車燈 PIN=${he}，不傳送 GNSS／控制資料)`:`(等待重連)`]})]})]}),(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-3.5`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,F.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`懸浮儀表停靠位置與透明度（不遮擋地圖導航）`}),(0,F.jsx)(ye,{className:`w-4 h-4 text-slate-400`,"aria-hidden":`true`})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[(0,F.jsxs)(`div`,{className:`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg`,children:[(0,F.jsx)(`button`,{type:`button`,onClick:()=>{d(`maps-overlay`),p(`top-bar`)},className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${f===`top-bar`?`bg-white text-slate-900 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`上方精簡條`}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>{d(`maps-overlay`),p(`right-pill`)},className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${f===`right-pill`?`bg-white text-slate-900 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`右上懸浮塊`}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>{d(`maps-overlay`),p(`bottom-strip`)},className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${f===`bottom-strip`?`bg-white text-slate-900 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`底部列上緣`})]}),(0,F.jsx)(`button`,{type:`button`,"aria-pressed":m,onClick:()=>g(e=>!e),className:`px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer`,children:m?`外觀：半透明透視 (78%)`:`外觀：高對比實心 (95%)`})]})]}),(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`v2.6.5 應用內預設設定（與手機「⚙️ 應用設定」即時同步並寫入 APK）`}),(0,F.jsx)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:`打包安裝後仍可隨時直接在 Android App 的「⚙️ 應用設定」分頁內修改所有項目。`})]}),(0,F.jsxs)(`button`,{type:`button`,onClick:()=>d(`settings`),className:`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer`,children:[(0,F.jsx)(Ee,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`在手機預覽設定頁`]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-3`,children:[(0,F.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2`,children:[(0,F.jsx)(`div`,{className:`text-xs font-semibold text-slate-800`,children:`1. 導航跳轉地圖 App（點擊開啟導航）`}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-1 p-0.5 bg-slate-200/70 rounded-lg`,children:[(0,F.jsx)(`button`,{type:`button`,"data-testid":`panel-nav-map-google`,onClick:()=>lt(`google`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${D===`google`?`bg-white text-emerald-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`Google Maps`}),(0,F.jsx)(`button`,{type:`button`,"data-testid":`panel-nav-map-amap`,onClick:()=>lt(`amap`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${D===`amap`?`bg-white text-blue-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`高德地圖`})]})]}),(0,F.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2`,children:[(0,F.jsx)(`div`,{className:`text-xs font-semibold text-slate-800`,children:`2. SOS 導航發送方式（簡訊定位連結）`}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-1 p-0.5 bg-slate-200/70 rounded-lg`,children:[(0,F.jsx)(`button`,{type:`button`,"data-testid":`panel-sms-map-google`,onClick:()=>ut(`google`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${O===`google`?`bg-white text-emerald-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`Google 連結`}),(0,F.jsx)(`button`,{type:`button`,"data-testid":`panel-sms-map-amap`,onClick:()=>ut(`amap`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${O===`amap`?`bg-white text-blue-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`高德連結`})]})]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-3`,children:[(0,F.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2`,children:[(0,F.jsx)(`div`,{className:`text-xs font-semibold text-slate-800`,children:`應用內 SOS 顯示模式`}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-1 p-0.5 bg-slate-200/70 rounded-lg`,children:[(0,F.jsx)(`button`,{type:`button`,"data-testid":`panel-sos-mode-fullscreen`,onClick:()=>dt(`fullscreen`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${Te===`fullscreen`?`bg-white text-rose-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`全螢幕（預設）`}),(0,F.jsx)(`button`,{type:`button`,"data-testid":`panel-sos-mode-popup`,onClick:()=>dt(`popup`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${Te===`popup`?`bg-white text-rose-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`彈窗提示`})]})]}),(0,F.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-3 flex flex-col justify-between gap-2`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,F.jsx)(`div`,{className:`text-xs font-semibold text-slate-800`,children:`手機警示音連動（防盜警報 ＋ 方向燈提示音）`}),(0,F.jsxs)(`button`,{type:`button`,"data-testid":`preview-alarm-sound-btn`,"aria-pressed":le,onClick:Dt,className:`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${le?`bg-rose-600 text-white border-rose-600`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-100`}`,children:[(0,F.jsx)(Ae,{className:`w-3 h-3`,"aria-hidden":`true`}),le?`停止試聽`:`試聽警報聲`]})]}),(0,F.jsxs)(`label`,{className:`inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer`,children:[(0,F.jsx)(`input`,{type:`checkbox`,"data-testid":`panel-theft-phone-alarm-toggle`,checked:k,onChange:e=>ft(e.target.checked),className:`w-4 h-4 accent-rose-600 rounded`}),(0,F.jsxs)(`span`,{children:[`防盜警報鈴聲：`,bt]})]}),(0,F.jsxs)(`label`,{className:`inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer`,children:[(0,F.jsx)(`input`,{type:`checkbox`,"data-testid":`panel-turn-sound-toggle`,checked:Me,onChange:e=>N(e.target.checked),className:`w-4 h-4 accent-amber-500 rounded`}),(0,F.jsx)(`span`,{children:`方向燈閃爍時手機同步播放清脆提示音`})]})]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-3 gap-3.5`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`label`,{htmlFor:`ble-pairing-pin`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`BLE 配對碼（4–8 位英數）`}),(0,F.jsx)(`input`,{id:`ble-pairing-pin`,type:`text`,maxLength:8,value:e.pairingPin??`123456`,onChange:n=>t({...e,pairingPin:n.target.value.toUpperCase().replace(/[^A-Z0-9]/g,``)}),className:`w-full px-3 py-2 text-xs font-mono tracking-widest bg-amber-50/60 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`label`,{htmlFor:`sos-contact-name`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`緊急聯絡人姓名`}),(0,F.jsx)(`input`,{id:`sos-contact-name`,type:`text`,value:e.name,onChange:n=>t({...e,name:n.target.value}),className:`w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`label`,{htmlFor:`sos-contact-phone`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`自動撥打電話號碼`}),(0,F.jsx)(`input`,{id:`sos-contact-phone`,type:`tel`,value:e.phone,onChange:n=>t({...e,phone:n.target.value}),className:`w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4 pt-1`,children:[(0,F.jsxs)(`div`,{className:`flex-1 min-w-[200px]`,children:[(0,F.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,F.jsx)(`label`,{htmlFor:`sos-countdown-slider`,className:`font-medium text-slate-700`,children:`誤觸取消緩衝倒數`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[e.countdownSec,` 秒`]})]}),(0,F.jsx)(`input`,{id:`sos-countdown-slider`,type:`range`,min:5,max:30,step:1,value:e.countdownSec,onChange:n=>t({...e,countdownSec:Number(n.target.value)}),className:`w-full accent-rose-600 cursor-pointer`})]}),(0,F.jsxs)(`label`,{className:`inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer`,children:[(0,F.jsx)(`input`,{type:`checkbox`,checked:e.autoSendSms,onChange:n=>t({...e,autoSendSms:n.target.checked}),className:`w-4 h-4 accent-blue-600 rounded`}),(0,F.jsx)(`span`,{children:O===`amap`?`同時發送高德地圖定位簡訊（WGS84 自動校正）`:`同時發送 Google Maps 定位簡訊`})]})]})]})]})]}),(0,F.jsx)(Tt,{contact:e,projectFileCount:Ge.length,apkDownloaded:rt,onDownloadLocalZip:ct}),(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white overflow-hidden`,children:[(0,F.jsxs)(`div`,{className:`px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`APK 專案核心原始碼檢視（v2.6.5 · 與下載 ZIP 內容 100% 同步）`}),(0,F.jsxs)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:[`Package: `,(0,F.jsx)(`code`,{className:`font-mono text-slate-700`,children:`com.smartbike.v26`}),` · Service UUID:`,` `,(0,F.jsx)(`code`,{className:`font-mono text-slate-700`,children:Ne.SERVICE}),` · 共打包 `,Ge.length,` 個專案檔`]})]}),(0,F.jsxs)(`button`,{type:`button`,onClick:Ht,className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer`,children:[tt?(0,F.jsx)(S,{className:`w-3.5 h-3.5 text-emerald-600`,"aria-hidden":`true`}):(0,F.jsx)(T,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),tt?`已複製此檔案`:`複製 ${ot.path.split(`/`).pop()}`]})]}),(0,F.jsx)(`div`,{className:`px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-1.5`,children:M.map(e=>{let t=e.path===ot.path,n=e.path.split(`/`).pop()??e.path;return(0,F.jsx)(`button`,{type:`button`,onClick:()=>j(e.path),className:`px-3 py-1.5 text-xs font-mono rounded-md transition-colors cursor-pointer ${t?`bg-slate-900 text-white font-semibold`:`text-slate-600 hover:bg-slate-200/70 hover:text-slate-900`}`,children:n},e.path)})}),(0,F.jsx)(`div`,{className:`px-6 py-3 bg-white border-b border-slate-100 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2`,children:(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`span`,{className:`font-mono font-semibold text-slate-900`,children:ot.path}),(0,F.jsx)(`span`,{className:`mx-2 text-slate-300`,children:`|`}),(0,F.jsx)(`span`,{children:ot.description})]})}),(0,F.jsx)(`pre`,{className:`p-5 bg-[#0B1120] text-slate-200 font-mono text-xs leading-relaxed overflow-x-auto max-h-[440px]`,children:(0,F.jsx)(`code`,{children:ot.content})})]})]})}var Dt=[{id:`gpio-34`,order:1,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 34`,target:`MPU6050 INT`,shortLabel:`MPU INT`,direction:`INPUT`,voltageRail:`3.3V`,functionNote:`防盜動車喚醒 ＋ 5 分鐘靜止牽車秒醒（ESP32 EXT0 / 外部中斷喚醒腳）。`},{id:`gpio-35`,order:2,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 35`,target:`4 針光敏模組 AO`,shortLabel:`光敏 AO`,direction:`INPUT`,voltageRail:`3.3V`,functionNote:`12-bit ADC 數值雙門檻遲滯控制：>2400 開尾燈與照地燈、<1800 關閉，DO 腳位空接。`},{id:`gpio-32`,order:3,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 32`,target:`左方向燈按鈕`,shortLabel:`左鍵 BTN`,direction:`INPUT`,voltageRail:`GND`,functionNote:`內部上拉（INPUT_PULLUP），另一腳接 GND。短按切換左轉燈、雙鍵 0.4s 雙黃燈、單獨長按 2.0s 進防盜深睡。`},{id:`gpio-33`,order:4,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 33`,target:`右方向燈按鈕`,shortLabel:`右鍵 BTN`,direction:`INPUT`,voltageRail:`GND`,functionNote:`內部上拉（INPUT_PULLUP），另一腳接 GND。短按切換右轉燈、單獨長按 1.2s 循環切換尾燈與照地燈模式。`},{id:`gpio-25`,order:5,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 25`,target:`MOS #4 TRIG（5V 蜂鳴器）`,shortLabel:`MOS #4 蜂鳴`,direction:`OUTPUT`,voltageRail:`5V`,functionNote:`驅動 5V 兩腳有源蜂鳴器（方向燈同步滴答提示音、迎賓自檢、模式切換提示音、防盜狂叫與 SOS 摩斯密碼），DC+ 接全車 +5V 共正匯流排。`},{id:`gpio-26`,order:6,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 26`,target:`MOS #1 TRIG（左方向燈）`,shortLabel:`MOS #1 左燈`,direction:`OUTPUT`,voltageRail:`5V`,functionNote:`控制左側 5V 黃光燈條（車尾 6 顆 ＋ 車頭 1 顆並聯）之負極通斷，DC+ 接 5V 共正匯流排。`},{id:`gpio-27`,order:7,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 27`,target:`MOS #2 TRIG（右方向燈）`,shortLabel:`MOS #2 右燈`,direction:`OUTPUT`,voltageRail:`5V`,functionNote:`控制右側 5V 黃光燈條（車尾 6 顆 ＋ 車頭 1 顆並聯）之負極通斷，DC+ 接 5V 共正匯流排。`},{id:`gpio-14`,order:8,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 14`,target:`左煞車 3144 霍爾 DO`,shortLabel:`左煞車 3144`,direction:`INPUT`,voltageRail:`3.3V`,functionNote:`平常磁鐵離開（HIGH），手指輕扣煞車拉桿使釹磁鐵靠近 3144 印字面 S 極即觸發 LOW，AO 空接。`},{id:`gpio-22`,order:1,side:`right`,connector:`4P 膠殼（中空2格）`,gpio:`GPIO 22`,target:`MPU6050 SCL`,shortLabel:`I2C SCL`,direction:`I2C`,voltageRail:`3.3V`,functionNote:`I2C 時脈線，讀取 MPU6050 六軸陀螺儀（轉彎回正偵測）與加速度計（ESS 急煞與 65° 摔車偵測）。`},{id:`tx0-empty`,order:2,side:`right`,connector:`4P 膠殼（中空2格）`,gpio:`TX0（留空）`,isEmpty:!0,target:`4P 膠殼防呆空孔`,shortLabel:`空孔（TX0）`,direction:`EMPTY`,voltageRail:`N/A`,functionNote:`刻意不插線，保留 USB 燒錄與序列埠除錯通道暢通，同時讓 4P 膠殼穩固卡住 GPIO 22 與 GPIO 21。`},{id:`rx0-empty`,order:3,side:`right`,connector:`4P 膠殼（中空2格）`,gpio:`RX0（留空）`,isEmpty:!0,target:`4P 膠殼防呆空孔`,shortLabel:`空孔（RX0）`,direction:`EMPTY`,voltageRail:`N/A`,functionNote:`刻意不插線，避免干擾韌體上傳。`},{id:`gpio-21`,order:4,side:`right`,connector:`4P 膠殼（中空2格）`,gpio:`GPIO 21`,target:`MPU6050 SDA`,shortLabel:`I2C SDA`,direction:`I2C`,voltageRail:`3.3V`,functionNote:`I2C 資料線，搭配 GPIO 22 與 MPU6050 通訊並於開機靜止 1 秒完成零點校準。`},{id:`gpio-19`,order:5,side:`right`,connector:`2P 連排膠殼`,gpio:`GPIO 19`,target:`右煞車 3144 霍爾 DO`,shortLabel:`右煞車 3144`,direction:`INPUT`,voltageRail:`3.3V`,functionNote:`右煞車拉桿 3144 霍爾數位輸出（AO 空接），任一煞車觸發即讓尾燈與屋頂照地燈瞬間 100% 爆亮。`},{id:`gpio-18`,order:6,side:`right`,connector:`2P 連排膠殼`,gpio:`GPIO 18`,target:`MOS #3 TRIG（尾紅燈＋白光照地燈）`,shortLabel:`MOS #3 尾燈`,direction:`OUTPUT`,voltageRail:`5V`,functionNote:`PWM 調光控制：常亮 30%（光敏自動／手動開）、煞車 100% 爆亮、急減速 >3.5 m/s² 觸發 ESS 高頻爆閃。車尾紅燈與屋頂 6 顆 5050 白光並聯。`}],Ot=[{id:`owned-esp32`,status:`owned`,category:`核心與感測`,name:`ESP32-WROOM-32 開發板`,spec:`38P / 30P 標準板，支援 Deep Sleep 與 LEDC PWM`,quantity:`× 1`,note:`系統核心，由 5V 升壓板供電至 VIN，3V3 腳供應各 3.3V 感測器。`},{id:`owned-mpu6050`,status:`owned`,category:`核心與感測`,name:`MPU6050 六軸姿態模組`,spec:`I2C（SCL/SDA）＋ INT 中斷腳`,quantity:`× 1`,note:`負責轉彎 >55° 自動回正、急減速 >3.5 m/s² ESS、傾角 >65° SOS 與防盜動車喚醒。`},{id:`owned-ldr`,status:`owned`,category:`核心與感測`,name:`4 針光敏電阻感測模組`,spec:`使用 AO 類比腳接 GPIO 35（DO 空接）`,quantity:`× 1`,note:`探頭朝上避開尾燈光線，軟體以 >2400 開 / <1800 關遲滯判斷防閃爍。`},{id:`owned-hall`,status:`owned`,category:`核心與感測`,name:`4 針 3144 霍爾磁力模組`,spec:`使用 DO 數位輸出接 GPIO 14 / 19（AO 空接）`,quantity:`× 2`,note:`左右煞車拉桿各 1 顆，需對準印字面 S 極調整靈敏度至輕扣即亮板載燈。`},{id:`owned-buzzer`,status:`owned`,category:`核心與感測`,name:`5V 兩腳有源蜂鳴器`,spec:`DC 5V 驅動`,quantity:`× 1`,note:`經由 MOS #4（DC+ 接全車 +5V 共正匯流排）控制負極，免佔用 ESP32 GPIO 大電流。`},{id:`owned-buttons`,status:`owned`,category:`核心與感測`,name:`龍頭實體按鈕開關`,spec:`常開點動按鈕，一腳接 GPIO 32/33、一腳接 GND`,quantity:`× 2`,note:`支援短按、雙鍵 0.4s、右鍵長按 1.2s、左鍵長按 2.0s 等全套手勢。`},{id:`owned-yellow-led`,status:`owned`,category:`核心與感測`,name:`5V 黃光 LED 方向燈條`,spec:`左/右各「車尾 6 顆 ＋ 車頭 1 顆」`,quantity:`1 組（左右）`,note:`正極並聯接 +5V 共正，負極分別接入 MOS #1 / MOS #2 的 OUT-。`},{id:`owned-18650`,status:`owned`,category:`綠能小木屋移植包`,name:`松下 NCR18650B (3400mAh) ＋ 彈簧電池座`,spec:`3.7V 鋰離子電芯，電池座需綁魔鬼氈防震`,quantity:`× 1 組`,note:`接至 Solar Charger v1.0 的 BATT IN 插座。`},{id:`owned-solar-charger`,status:`owned`,category:`綠能小木屋移植包`,name:`Solar Charger v1.0 (4.4-6.0V) 充電管理板`,spec:`含 SOLAR、BATT IN、SYS OUT 插座與空焊孔`,quantity:`× 1`,note:`屋頂太陽能接 SOLAR 插座，後輪 RF-300 經保護二極體並入 SOLAR 旁 +/- 空孔。`},{id:`owned-solar-panel`,status:`owned`,category:`綠能小木屋移植包`,name:`屋頂太陽能板 ＋ 4 格鋰電電量表`,spec:`綠能小木屋移植件`,quantity:`× 1 套`,note:`電量表接在實體總開關後端，關機時不偷吃電池待電。`},{id:`owned-puddle-led`,status:`owned`,category:`綠能小木屋移植包`,name:`屋頂內建 6 顆 5050 白光照地燈`,spec:`5V 白光模組`,quantity:`× 1 組`,note:`與車尾紅燈並聯至 MOS #3，透過木屋底部透明硬塑膠窗照亮地面並防泥水。`},{id:`owned-rf300`,status:`owned`,category:`綠能小木屋移植包`,name:`RF-300 圓餅輪發小電機 ＋ 白色按壓快接端子 × 2`,spec:`後輪瓶蓋磨電發電`,quantity:`× 1 組`,note:`必須串聯 1N5819 防倒灌並並聯 5.6V 1W 稽納二極體防下坡超壓。`},{id:`buy-mosfet`,status:`to-buy`,category:`功率驅動與升壓`,name:`D4184 或 LR7843 MOS 開關模組`,spec:`支援 3.3V 邏輯電平完全導通（低 Rds(on)）`,quantity:`× 4 個`,note:`分別負責 #1 左方向燈、#2 右方向燈、#3 尾紅燈＋白光照地燈、#4 5V 蜂鳴器（皆共用 +5V 匯流排）。`,criticalWarning:`務必避開紅色 IRF520 模組（3.3V 無法完全導通，會嚴重發熱與燈條偏暗）！`},{id:`buy-boost`,status:`to-buy`,category:`功率驅動與升壓`,name:`3.7V 轉 5.0V 定壓升壓板 (1.5A~2A)`,spec:`輸出穩定 5.0V / 1.5A~2A`,quantity:`× 1 個`,note:`將 SYS OUT 3.7V 升壓為全車 5V 共正匯流排並供給 ESP32 VIN。`,criticalWarning:`若購買可調式 MT3608，接上 ESP32 前必先空載通電並用三用電錶調準至 5.0V！`},{id:`buy-red-led`,status:`to-buy`,category:`燈條與開關磁鐵`,name:`車尾 5V 紅光 LED 燈條`,spec:`5V 規格一小段`,quantity:`× 1 段`,note:`與屋頂 6 顆 5050 白光照地燈並聯至 MOS #3，兼顧常亮 30% 與煞車 100% 爆亮。`},{id:`buy-main-switch`,status:`to-buy`,category:`燈條與開關磁鐵`,name:`小型實體撥動總開關`,spec:`串接於 SYS OUT (3.7V) 與升壓板/電量表之間`,quantity:`× 1 個`,note:`長途停放或檢修時可徹底切斷電池輸出（包含電量表與升壓板靜態電流）。`},{id:`buy-magnets`,status:`to-buy`,category:`燈條與開關磁鐵`,name:`釹鐵硼小強磁`,spec:`貼附左右煞車拉桿，對應 3144 霍爾 S 極`,quantity:`× 2 顆`,note:`調校位置讓手指剛輕扣拉桿就點亮 3144 板載指示燈。`},{id:`buy-diodes`,status:`to-buy`,category:`保護元件`,name:`1N5819 蕭特基二極體 ＋ 5.6V (1W) 稽納二極體`,spec:`1N5819 × 1（低壓降防倒灌）＋ 5.6V 1W Zener × 1（鉗位防超壓）`,quantity:`各 × 1 顆`,note:`專為 RF-300 輪發設計：防太陽能倒灌讓電機空轉，並防大下坡發電超壓擊穿充電板。`},{id:`buy-dupont`,status:`to-buy`,category:`線材與防水機構`,name:`連排杜邦膠殼（8P × 1、4P × 1、2P × 1）＋ 熱縮套管`,spec:`左側 8P、右側 4P（中空2孔）＋ 2P`,quantity:`1 套`,note:`整合為 3 顆防呆大插頭，大幅降低騎乘震動鬆脫與插錯腳位風險。`},{id:`buy-waterproof`,status:`to-buy`,category:`線材與防水機構`,name:`上管窄長防水盒 ＋ 全透明硬塑膠片`,spec:`防水盒裝核心板與升壓/MOS；透明片封車尾木屋底部`,quantity:`各 × 1`,note:`透明硬塑膠片同時阻擋後輪泥水噴濺並讓屋頂 6 顆 5050 白光照地燈完全透光。`}],kt=[{stepNumber:1,id:`step-1`,title:`Step 1：桌上驗收 v2.5.1`,summary:`先不接大電流燈條與升壓板，直接用 USB 供電搭配測試小 LED，驗證韌體與感測邏輯 100% 正常。`,verificationTarget:`確認迎賓掃描、傾斜 65° 摩斯 SOS、長按左鍵防盜休眠皆如預期觸發。`,subtasks:[{id:`s1-1`,label:`燒錄 v2.5.1 韌體並檢查序列埠輸出`,detail:`確認 MPU6050 I2C（GPIO 22/21）正常連線，開機立車靜止 1 秒完成零點校準。`},{id:`s1-2`,label:`驗收開機迎賓掃描節奏`,detail:`確認依序亮起「左(嗶) ➔ 中紅白 ➔ 右(嗶) ➔ 全閃(嗶)」。`},{id:`s1-3`,label:`驗證 65° 摔車倒地摩斯 SOS 與扶正解除`,detail:`將 MPU6050 傾斜 >65° 維持 5 秒，確認全車燈與蜂鳴器送出 ... --- ...；扶正 <35° 或按任一鍵秒停。`},{id:`s1-4`,label:`驗證長按左鍵 2 秒防盜深睡與動車喚醒`,detail:`長按左鍵 2 秒後閃 3 下倒數 3 秒深睡；輕晃 MPU6050 觸發 3 秒緩衝，未按雙鍵即狂叫 15 秒再睡回。`}]},{stepNumber:2,id:`step-2`,title:`Step 2：組裝綠能供電與共正匯流排`,summary:`待升壓板、MOS 與保護二極體到貨後，先獨立建立乾淨穩定的 5.0V 與 3.3V 雙電源軌。`,verificationTarget:`電錶量測升壓板空載與帶載輸出皆穩定在 5.00V ±0.05V，且 MOS #1~#4 的 DC+ 皆接入 +5V 共正匯流排。`,subtasks:[{id:`s2-1`,label:`整合 Solar Charger v1.0 ＋ NCR18650B 電池座`,detail:`彈簧電池座綁上魔鬼氈防震脫落；屋頂太陽能接入 SOLAR 插座。`},{id:`s2-2`,label:`焊接 RF-300 保護電路（1N5819 ＋ 5.6V 1W 稽納）`,detail:`串聯 1N5819 防太陽能倒灌，並聯 5.6V 稽納二極體鉗位大下坡超壓，併接至 SOLAR 旁 +/- 空孔。`},{id:`s2-3`,label:`安裝實體撥動總開關與 5.0V 升壓板定壓測試`,detail:`SYS OUT (3.7V) 經總開關分接 4 格電量表與升壓板；若用 MT3608 必先調準 5.0V 再接 ESP32 VIN。`},{id:`s2-4`,label:`建立全車「共正極 +5V」與 N-MOS 控負極配線`,detail:`所有 5V 燈條與 5V 蜂鳴器正極並聯至 +5V，負極分別接進 MOS #1/#2/#3/#4 的 OUT-；ESP32 3V3 專供各感測模組。`}]},{stepNumber:3,id:`step-3`,title:`Step 3：固定上車與全天候防水封裝`,summary:`完成坐墊車尾木屋、上管窄長防水盒與龍頭煞車霍爾磁鐵的機構固定與防水處理。`,verificationTarget:`線組拉扯不鬆脫、底部透明窗透光防泥水、輕扣煞車拉桿即觸發 3144 板載指示燈。`,subtasks:[{id:`s3-1`,label:`車尾木屋綁固坐墊鐵弓 ＋ 封裝底部透明擋泥窗`,detail:`用粗束帶穿過骨架綁死在坐墊下方鐵弓；底部黏封全透明硬塑膠片，擋後輪泥水兼讓照地燈透光。`},{id:`s3-2`,label:`安裝光敏探頭朝上避開尾燈光線`,detail:`確保尾燈紅光或白光照地燈不會回照光敏電阻，避免夜間進入開關震盪。`},{id:`s3-3`,label:`上管防水盒朝後/朝下出線 ＋ 應力消除封膠`,detail:`出線孔朝後或朝下避免雨水倒流，盒內先用束帶固定線束防拉扯，孔洞內外打滿熱熔膠密封。`},{id:`s3-4`,label:`校正龍頭左右煞車拉桿釹磁鐵與 3144 霍爾`,detail:`強磁對準 3144 印字面 S 極，微調距離直到手指剛輕扣煞車就亮起板載 LED 指示燈。`}]},{stepNumber:4,id:`step-4`,title:`Step 4：首航路測與 GYRO_Z_SIGN 微調`,summary:`實車騎去巷口執行左轉與煞車測試，確認陀螺儀 Z 軸方向符號與實車安裝朝向完全一致。`,verificationTarget:`左轉超過 55° 回正 0.8 秒後左轉燈自動熄滅，煞車與急減速 ESS 反應即時無誤判。`,subtasks:[{id:`s4-1`,label:`執行巷口左轉實測（驗證 GYRO_Z_SIGN）`,detail:`打左方向燈並實際左轉 >55° 後回正；若左轉沒關、反而是右轉才關，將韌體第 27 行 GYRO_Z_SIGN 改為 -1.0。`},{id:`s4-2`,label:`實測急煞 ESS 爆閃與常亮光敏門檻`,detail:`於安全空地測試急煞（>3.5 m/s²）爆閃，並於黃昏／路燈下確認 2400 / 1800 雙門檻切換平順不閃爍。`}]}],At=[{id:`op-boot`,trigger:`開機 / 喚醒`,action:`1 秒自動校準 ＋ 迎賓掃描`,detail:`立車靜止 1 秒完成陀螺儀校準，執行「左(嗶) ➔ 中紅白 ➔ 右(嗶) ➔ 全閃(嗶)」。`},{id:`op-turn`,trigger:`左 / 右鍵短按`,action:`開啟左 / 右方向燈`,detail:`閃爍時附 5V 蜂鳴器同步滴答提示音（手機 App 亦可選擇同步播放）；轉彎 >55° 回正滿 0.8 秒自動關燈；停等紅燈滿 120 秒保底自動熄滅。`},{id:`op-hazard`,trigger:`雙鍵同按 0.4 秒`,action:`雙黃警示燈`,detail:`左右方向燈同步閃爍，短按任一鍵立即關閉。`},{id:`op-tail`,trigger:`單獨長按【右鍵】1.2 秒`,action:`切換尾燈＋白光照地燈模式`,detail:`嗶 1 聲＝AUTO 光敏自動、嗶 2 聲＝手動強制開 30%、嗶 3 聲＝手動強制關。`},{id:`op-theft`,trigger:`單獨長按【左鍵】2.0 秒`,action:`防盜警戒（BLE 不斷線 · 尾燈 5s 閃 10%）`,detail:`v2.6.5 防盜保持 BLE 連線不中斷，且尾燈每 5 秒以 10% 亮度閃一下警示；動車給 3 秒緩衝，未解除則全車爆閃＋5V 蜂鳴器鳴叫，同時手機跳出通知並直接響警報聲，隨時可從手機「關閉防盜」或實體雙鍵解除。`},{id:`op-idle`,trigger:`靜止滿 5 分鐘`,action:`省電深睡（關 BLE · 關尾燈）`,detail:`靜止超過 5 分鐘自動關閉 BLE 射頻與尾燈進深睡；牽車一晃即秒醒重連 BLE，並沿用 RTC 靜止零點防跑偏。`},{id:`op-brake`,trigger:`捏左 / 右煞車`,action:`100% 爆亮 / ESS 爆閃`,detail:`尾紅燈＋6 顆白光照地燈跳 100% 爆亮；急減速 >3.5 m/s² 觸發 ESS 高頻爆閃。`},{id:`op-sos`,trigger:`摔車傾角 >65° 滿 5 秒`,action:`摩斯密碼 SOS 求救`,detail:`全車燈號＋蜂鳴器發送 ... --- ...；扶正 (<35°) 或按任一鍵立即解除。`}];function jt({checkedIds:e,onToggleItem:t,onResetChecklist:n}){let[r,i]=(0,h.useState)(`all`),[a,o]=(0,h.useState)(``),s=(0,h.useMemo)(()=>Ot.filter(e=>e.status===`owned`),[]),c=(0,h.useMemo)(()=>Ot.filter(e=>e.status===`to-buy`),[]),l=c.filter(t=>e[t.id]).length,u=s.filter(t=>e[t.id]!==!1).length+l,d=(0,h.useMemo)(()=>{let e=a.trim().toLowerCase();return Ot.filter(t=>r!==`all`&&t.status!==r?!1:!e||t.name.toLowerCase().includes(e)||t.spec.toLowerCase().includes(e)||t.note.toLowerCase().includes(e)||t.category.toLowerCase().includes(e))},[r,a]);return(0,F.jsxs)(`div`,{className:`space-y-8`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200`,children:[(0,F.jsxs)(`div`,{className:`space-y-1`,children:[(0,F.jsxs)(`p`,{className:`text-xs font-mono text-slate-500`,children:[`手邊已就位 `,s.length,` 項 · 待補齊小零件 `,c.length,` 項`]}),(0,F.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:`硬體物料盤點清單（BOM）`}),(0,F.jsx)(`p`,{className:`text-sm text-slate-600`,children:`勾選採購或點交進度會自動保存在本機瀏覽器，並標註關鍵防雷選型規則（如避開紅色 IRF520、MT3608 預調 5.0V）。`})]}),(0,F.jsxs)(`button`,{type:`button`,onClick:n,className:`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer`,children:[(0,F.jsx)(O,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`重設勾選狀態`]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-3 gap-4`,children:[(0,F.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-5`,children:[(0,F.jsx)(`div`,{className:`text-xs text-slate-500`,children:`待補齊採購完成度`}),(0,F.jsxs)(`div`,{className:`mt-1 flex items-baseline gap-2`,children:[(0,F.jsxs)(`span`,{"data-testid":`bom-tobuy-count`,className:`text-2xl font-bold font-mono tabular-nums text-slate-900`,children:[l,` / `,c.length]}),(0,F.jsx)(`span`,{className:`text-xs text-slate-500`,children:`項待補零件已備齊`})]})]}),(0,F.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-5`,children:[(0,F.jsx)(`div`,{className:`text-xs text-slate-500`,children:`全專案物料總進度`}),(0,F.jsxs)(`div`,{className:`mt-1 flex items-baseline gap-2`,children:[(0,F.jsxs)(`span`,{className:`text-2xl font-bold font-mono tabular-nums text-emerald-700`,children:[Math.round(u/Ot.length*100),`%`]}),(0,F.jsxs)(`span`,{className:`text-xs text-slate-500 font-mono tabular-nums`,children:[`(`,u,` / `,Ot.length,`)`]})]})]}),(0,F.jsxs)(`div`,{className:`rounded-xl border border-amber-200 bg-amber-50/70 p-5`,children:[(0,F.jsx)(`div`,{className:`text-xs font-semibold text-amber-900`,children:`關鍵採購防雷提醒`}),(0,F.jsxs)(`p`,{className:`mt-1 text-xs text-amber-900/90 leading-relaxed`,children:[`MOS 必買支援 3.3V 觸發之 `,(0,F.jsx)(`strong`,{className:`font-mono`,children:`D4184 / LR7843`}),`，避開紅色 IRF520；升壓板通電接 ESP32 前必先確認輸出 `,(0,F.jsx)(`strong`,{className:`font-mono`,children:`5.0V`}),`。`]})]})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4`,children:[(0,F.jsxs)(`div`,{className:`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg`,children:[(0,F.jsxs)(`button`,{type:`button`,onClick:()=>i(`all`),className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${r===`all`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[`全部物料 (`,Ot.length,`)`]}),(0,F.jsxs)(`button`,{type:`button`,onClick:()=>i(`to-buy`),className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${r===`to-buy`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[`待補齊清單 (`,c.length,`)`]}),(0,F.jsxs)(`button`,{type:`button`,onClick:()=>i(`owned`),className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${r===`owned`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[`手邊已就位 (`,s.length,`)`]})]}),(0,F.jsxs)(`div`,{className:`relative w-full sm:w-72`,children:[(0,F.jsx)(Te,{className:`w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none`,"aria-hidden":`true`}),(0,F.jsx)(`input`,{type:`search`,value:a,onChange:e=>o(e.target.value),placeholder:`搜尋零件型號（例如 D4184、1N5819）`,"aria-label":`搜尋硬體物料`,className:`w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]})]}),(0,F.jsx)(`div`,{className:`rounded-xl border border-slate-200 bg-white divide-y divide-slate-100`,children:d.length===0?(0,F.jsxs)(`div`,{className:`p-8 text-center text-sm text-slate-500`,children:[`找不到符合「`,a,`」的硬體零件。`]}):d.map(n=>{let r=n.status===`owned`?e[n.id]!==!1:!!e[n.id];return(0,F.jsxs)(`label`,{className:`flex items-start gap-4 p-4 sm:p-5 hover:bg-slate-50/80 transition-colors cursor-pointer`,children:[(0,F.jsx)(`input`,{type:`checkbox`,checked:r,onChange:()=>t(n.id),className:`sr-only`}),(0,F.jsx)(`span`,{"aria-hidden":`true`,className:`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${r?`bg-emerald-600 border-emerald-600 text-white`:`bg-white border-slate-300 text-transparent`}`,children:(0,F.jsx)(S,{className:`w-3.5 h-3.5`})}),(0,F.jsxs)(`div`,{className:`flex-1 min-w-0 space-y-1`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-baseline gap-2`,children:[(0,F.jsx)(`span`,{className:`text-sm font-semibold ${r&&n.status===`to-buy`?`line-through text-slate-400`:`text-slate-900`}`,children:n.name}),(0,F.jsx)(`span`,{className:`text-xs font-mono font-semibold text-slate-600`,children:n.quantity})]}),(0,F.jsxs)(`div`,{className:`text-xs text-slate-500`,children:[(0,F.jsx)(`span`,{children:n.category}),(0,F.jsx)(`span`,{className:`mx-1.5 text-slate-300`,"aria-hidden":`true`,children:`·`}),(0,F.jsx)(`span`,{className:n.status===`to-buy`?r?`text-emerald-700 font-medium`:`text-amber-700 font-medium`:`text-emerald-700 font-medium`,children:n.status===`to-buy`?r?`已補齊`:`待補齊`:`手邊已就位`})]})]}),(0,F.jsx)(`p`,{className:`text-xs font-mono text-slate-600`,children:n.spec}),(0,F.jsx)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:n.note}),n.criticalWarning&&(0,F.jsxs)(`div`,{className:`mt-1.5 inline-flex items-start gap-1.5 text-xs text-rose-700 font-medium`,children:[(0,F.jsx)(ke,{className:`w-3.5 h-3.5 shrink-0 mt-0.5`,"aria-hidden":`true`}),(0,F.jsx)(`span`,{children:n.criticalWarning})]})]})]},n.id)})})]})}function Mt({completedSubtasks:e,onToggleSubtask:t,gyroZSign:n,onGyroZSignChange:r,onOpenFirmware:i}){let a=kt.reduce((e,t)=>e+t.subtasks.length,0),o=kt.reduce((t,n)=>t+n.subtasks.filter(t=>e[t.id]).length,0);return(0,F.jsxs)(`div`,{className:`space-y-8`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200`,children:[(0,F.jsxs)(`div`,{className:`space-y-1`,children:[(0,F.jsx)(`p`,{className:`text-xs font-mono text-slate-500`,children:`實裝通關路線 · 桌上驗收 ➔ 綠能供電 ➔ 固定防水 ➔ 首航微調`}),(0,F.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:`實裝 4 步通關施工指引`}),(0,F.jsx)(`p`,{className:`text-sm text-slate-600`,children:`依序完成桌上邏輯驗收與供電測試，再進行車身防水封裝與巷口首航調校，避免一次全接除錯困難。`})]}),(0,F.jsxs)(`div`,{className:`text-right`,children:[(0,F.jsx)(`div`,{className:`text-xs text-slate-500`,children:`施工進度`}),(0,F.jsxs)(`div`,{className:`text-2xl font-bold font-mono tabular-nums text-slate-900`,children:[o,` / `,a]})]})]}),(0,F.jsx)(`div`,{className:`grid grid-cols-1 lg:grid-cols-2 gap-6`,children:kt.map(n=>{let r=n.subtasks.filter(t=>e[t.id]).length,i=r===n.subtasks.length;return(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-5`,children:[(0,F.jsxs)(`div`,{className:`space-y-4`,children:[(0,F.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`p`,{className:`text-xs font-mono text-blue-700 font-semibold`,children:[`階段 0`,n.stepNumber]}),(0,F.jsx)(`h2`,{className:`text-lg font-bold text-slate-900 mt-0.5`,children:n.title})]}),(0,F.jsx)(`span`,{className:`text-xs font-mono tabular-nums font-semibold ${i?`text-emerald-700`:`text-slate-500`}`,children:i?`● 已通關`:`${r}/${n.subtasks.length}`})]}),(0,F.jsx)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:n.summary}),(0,F.jsx)(`div`,{className:`space-y-2.5`,children:n.subtasks.map(n=>{let r=!!e[n.id];return(0,F.jsxs)(`label`,{className:`flex items-start gap-3 p-3 rounded-lg border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer`,children:[(0,F.jsx)(`input`,{type:`checkbox`,checked:r,onChange:()=>t(n.id),className:`sr-only`}),(0,F.jsx)(`span`,{"aria-hidden":`true`,className:`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${r?`bg-emerald-600 border-emerald-600 text-white`:`bg-white border-slate-300 text-transparent`}`,children:(0,F.jsx)(S,{className:`w-3 h-3`})}),(0,F.jsxs)(`div`,{className:`space-y-0.5`,children:[(0,F.jsx)(`div`,{className:`text-xs font-semibold ${r?`line-through text-slate-400`:`text-slate-900`}`,children:n.label}),(0,F.jsx)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:n.detail})]})]},n.id)})})]}),(0,F.jsxs)(`div`,{className:`pt-3 border-t border-slate-100 text-xs text-slate-600`,children:[(0,F.jsx)(`span`,{className:`font-semibold text-slate-800`,children:`驗收標準：`}),n.verificationTarget]})]},n.id)})}),(0,F.jsx)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-6`,children:(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4`,children:[(0,F.jsxs)(`div`,{className:`flex items-start gap-3 max-w-2xl`,children:[(0,F.jsx)(w,{className:`w-5 h-5 text-blue-600 shrink-0 mt-0.5`,"aria-hidden":`true`}),(0,F.jsxs)(`div`,{className:`space-y-1`,children:[(0,F.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`Step 4 首航快速診斷：第 27 行 GYRO_Z_SIGN 方向符號校正`}),(0,F.jsxs)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:[`實車騎去巷口打左方向燈並左轉超過 55° 回正：若左轉自動關燈代表目前設定正確；若「左轉沒關、右轉才關」，代表 MPU6050 模組倒置安裝，直接切換為`,` `,(0,F.jsx)(`strong`,{className:`font-mono`,children:`-1.0f`}),` 並重新下載韌體即可同步更新第 27 行程式碼。`]})]})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,F.jsxs)(`div`,{className:`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg`,children:[(0,F.jsx)(`button`,{type:`button`,onClick:()=>r(1),className:`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${n===1?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`+1.0f（預設正向）`}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>r(-1),className:`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${n===-1?`bg-white text-blue-700 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`-1.0f（反相修正）`})]}),(0,F.jsx)(`button`,{type:`button`,onClick:i,className:`px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer`,children:`檢視第 27 行韌體碼`})]})]})})]})}function Nt({config:e,onConfigChange:t,onDownloadIno:n}){let[r,i]=(0,h.useState)(!1),a=(0,h.useMemo)(()=>ut(e),[e]),o=(0,h.useMemo)(()=>a.split(`
`),[a]);return(0,F.jsxs)(`div`,{className:`space-y-8`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200`,children:[(0,F.jsxs)(`div`,{className:`space-y-1`,children:[(0,F.jsxs)(`p`,{className:`text-xs font-mono text-slate-500`,children:[`Arduino / ESP32 Core 3.x ·`,` `,e.edition===`v2.6.0-ble`?`esp32_smart_bike_v2_6_5_ble.ino`:`esp32_smart_bike_v2_5_1.ino`]}),(0,F.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:e.edition===`v2.6.0-ble`?`v2.6.5-BLE 連手機版韌體工作台`:`v2.5.1 原版離線韌體工作台`}),(0,F.jsx)(`p`,{className:`text-sm text-slate-600`,children:`可自由切換 v2.5.1 純離線版或 v2.6.5-BLE 連手機版（BLE MTU 128、ALM 置前不截斷、配對碼安全驗證、防盜不斷線且手機即時推播響鈴、靜止 5 分鐘自動關 BLE 與尾燈深睡、多星系 GNSS 同步）。`})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5`,children:[(0,F.jsxs)(`button`,{type:`button`,onClick:async()=>{try{await navigator.clipboard.writeText(a),i(!0),window.setTimeout(()=>i(!1),2e3)}catch{let e=document.createElement(`textarea`);e.value=a,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e),i(!0),window.setTimeout(()=>i(!1),2e3)}},className:`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap`,children:[r?(0,F.jsx)(S,{className:`w-3.5 h-3.5 text-emerald-600`,"aria-hidden":`true`}):(0,F.jsx)(T,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),r?`已複製完整程式碼`:`複製程式碼`]}),(0,F.jsxs)(`button`,{type:`button`,onClick:n,className:`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap`,children:[(0,F.jsx)(ae,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`下載 .ino 檔案`]})]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start`,children:[(0,F.jsxs)(`aside`,{className:`lg:col-span-4 rounded-xl border border-slate-200 bg-white p-5 space-y-5`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,F.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`韌體版本與實車微調`}),(0,F.jsxs)(`button`,{type:`button`,onClick:()=>t(lt),className:`inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 cursor-pointer`,children:[(0,F.jsx)(O,{className:`w-3 h-3`,"aria-hidden":`true`}),`恢復預設`]})]}),(0,F.jsxs)(`div`,{className:`space-y-2 pb-4 border-b border-slate-100`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between text-xs`,children:[(0,F.jsx)(`span`,{className:`font-semibold text-slate-900`,children:`韌體版本選擇`}),(0,F.jsx)(`span`,{className:`font-mono text-blue-700 font-semibold`,children:e.edition===`v2.6.0-ble`?`v2.6.5-BLE`:`v2.5.1 原版`})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg`,children:[(0,F.jsx)(`button`,{type:`button`,onClick:()=>t({...e,edition:`v2.6.0-ble`}),className:`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${e.edition===`v2.6.0-ble`?`bg-white text-blue-700 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`v2.6.5 BLE 連手機`}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>t({...e,edition:`v2.5.1`}),className:`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${e.edition===`v2.5.1`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`v2.5.1 純離線原版`})]})]}),e.edition===`v2.6.0-ble`&&(0,F.jsxs)(`div`,{className:`space-y-2 pb-4 border-b border-slate-100`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between text-xs`,children:[(0,F.jsx)(`label`,{htmlFor:`cfg-ble-pin`,className:`font-semibold text-slate-900`,children:`BLE_PAIRING_PIN 配對碼`}),(0,F.jsx)(`span`,{className:`font-mono text-amber-700 font-semibold`,children:`4–8 位英數`})]}),(0,F.jsx)(`input`,{id:`cfg-ble-pin`,type:`text`,maxLength:8,value:e.pairingPin??`123456`,onChange:n=>t({...e,pairingPin:n.target.value.toUpperCase().replace(/[^A-Z0-9]/g,``)}),placeholder:`123456`,className:`w-full px-3 py-1.5 text-xs font-mono tracking-widest bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`}),(0,F.jsxs)(`p`,{className:`text-[11px] text-slate-500`,children:[`手機連線後須送出相符 `,(0,F.jsx)(`code`,{className:`font-mono`,children:`PIN=`}),` 才傳輸資料；會與 Android App 設定同步。`]})]}),(0,F.jsxs)(`div`,{className:`space-y-2 pb-4 border-b border-slate-100`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between text-xs`,children:[(0,F.jsx)(`span`,{className:`font-semibold text-slate-900`,children:`GYRO_Z_SIGN 方向符號`}),(0,F.jsx)(`span`,{className:`font-mono text-blue-700 font-semibold`,children:e.gyroZSign===1?`1.0`:`-1.0`})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg`,children:[(0,F.jsx)(`button`,{type:`button`,onClick:()=>t({...e,gyroZSign:1}),className:`py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${e.gyroZSign===1?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`1.0`}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>t({...e,gyroZSign:-1}),className:`py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${e.gyroZSign===-1?`bg-white text-blue-700 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`-1.0`})]})]}),(0,F.jsxs)(`div`,{className:`space-y-3`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,F.jsx)(`label`,{htmlFor:`cfg-ldr-on`,className:`text-slate-700 font-medium`,children:`光敏開燈門檻（LDR_ON）`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[`> `,e.ldrOnThreshold]})]}),(0,F.jsx)(`input`,{id:`cfg-ldr-on`,type:`range`,min:2e3,max:3200,step:50,value:e.ldrOnThreshold,onChange:n=>t({...e,ldrOnThreshold:Math.max(e.ldrOffThreshold+200,Number(n.target.value))}),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,F.jsx)(`label`,{htmlFor:`cfg-ldr-off`,className:`text-slate-700 font-medium`,children:`光敏關燈門檻（LDR_OFF）`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[`< `,e.ldrOffThreshold]})]}),(0,F.jsx)(`input`,{id:`cfg-ldr-off`,type:`range`,min:1e3,max:2200,step:50,value:e.ldrOffThreshold,onChange:n=>t({...e,ldrOffThreshold:Math.min(e.ldrOnThreshold-200,Number(n.target.value))}),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,F.jsx)(`label`,{htmlFor:`cfg-turn-deg`,className:`text-slate-700 font-medium`,children:`轉彎回正自動關燈角度`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[e.turnCancelDeg.toFixed(0),`°`]})]}),(0,F.jsx)(`input`,{id:`cfg-turn-deg`,type:`range`,min:35,max:80,step:5,value:e.turnCancelDeg,onChange:n=>t({...e,turnCancelDeg:Number(n.target.value)}),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,F.jsx)(`label`,{htmlFor:`cfg-ess`,className:`text-slate-700 font-medium`,children:`ESS 急減速爆閃門檻`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[e.essDecelMps2.toFixed(1),` m/s²`]})]}),(0,F.jsx)(`input`,{id:`cfg-ess`,type:`range`,min:2,max:5.5,step:.1,value:e.essDecelMps2,onChange:n=>t({...e,essDecelMps2:Number(n.target.value)}),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,F.jsx)(`label`,{htmlFor:`cfg-crash`,className:`text-slate-700 font-medium`,children:`摔車 SOS 偵測傾角`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[e.crashTiltDeg.toFixed(0),`°`]})]}),(0,F.jsx)(`input`,{id:`cfg-crash`,type:`range`,min:50,max:80,step:1,value:e.crashTiltDeg,onChange:n=>t({...e,crashTiltDeg:Number(n.target.value)}),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,F.jsx)(`label`,{htmlFor:`cfg-idle`,className:`text-slate-700 font-medium`,children:`靜止自動省電深睡時間`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[e.idleSleepMin,` 分鐘`]})]}),(0,F.jsx)(`input`,{id:`cfg-idle`,type:`range`,min:2,max:15,step:1,value:e.idleSleepMin,onChange:n=>t({...e,idleSleepMin:Number(n.target.value)}),className:`w-full accent-blue-600 cursor-pointer`})]})]})]}),(0,F.jsxs)(`div`,{className:`lg:col-span-8 rounded-xl border border-slate-200 bg-[#0B1120] overflow-hidden`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-mono text-slate-400`,children:[(0,F.jsx)(`span`,{children:e.edition===`v2.6.0-ble`?`esp32_smart_bike_v2_6_4_ble.ino（BLE MTU 128＋防盜不斷線手機開關＋配對碼）`:`esp32_smart_bike_v2_5_1.ino（完整實車原版）`}),(0,F.jsxs)(`span`,{className:`tabular-nums`,children:[o.length,` 行 · GYRO_Z_SIGN / PIN 已標註`]})]}),(0,F.jsx)(`div`,{"data-testid":`firmware-code-viewer`,className:`overflow-x-auto max-h-[680px] overflow-y-auto py-2.5 font-mono text-[11.5px] leading-[1.48]`,children:o.map((e,t)=>{let n=t+1,r=e.includes(`const float GYRO_Z_SIGN`)||e.includes(`const char* BLE_PAIRING_PIN`);return(0,F.jsxs)(`div`,{"data-line-number":n,className:`flex px-4 ${r?`bg-blue-500/25 text-sky-200 font-semibold`:`text-slate-200 hover:bg-slate-800/40`}`,children:[(0,F.jsx)(`span`,{className:`w-10 shrink-0 select-none text-right pr-4 tabular-nums ${r?`text-sky-300`:`text-slate-500`}`,children:n}),(0,F.jsx)(`span`,{className:`whitespace-pre`,children:e||` `})]},n)})})]})]})]})}function Pt(){let[e,t]=(0,h.useState)(`gpio-25`),[n,r]=(0,h.useState)(!0),[i,a]=(0,h.useState)(!0),[o,s]=(0,h.useState)(!0),c=Dt.filter(e=>e.side===`left`),l=Dt.filter(e=>e.side===`right`),u=Dt.find(t=>t.id===e)??Dt[0],d=e=>e===`5V`?`text-amber-700`:e===`3.3V`?`text-blue-700`:e===`GND`?`text-slate-700`:`text-slate-400`;return(0,F.jsxs)(`div`,{className:`space-y-8`,children:[(0,F.jsxs)(`div`,{className:`pb-5 border-b border-slate-200 space-y-1`,children:[(0,F.jsx)(`p`,{className:`text-xs font-mono text-slate-500`,children:`左側 8P 連排 ＋ 右側 4P（TX0/RX0 留空）＋ 右側 2P · 共正極 +5V / 3.3V 雙電源軌`}),(0,F.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:`v2.5.1 接腳交接圖與共正極供電拓樸`}),(0,F.jsx)(`p`,{className:`text-sm text-slate-600 max-w-3xl`,children:`點擊 ESP32 任一接腳檢視目標模組、杜邦膠殼歸屬與供電電壓提醒；下方互動電源圖可切換太陽能、後輪 RF-300 輪發與總開關流向。`})]}),(0,F.jsxs)(`section`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start`,children:[(0,F.jsxs)(`div`,{className:`lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 mb-5`,children:[(0,F.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`ESP32-WROOM-32 杜邦防呆插頭配置`}),(0,F.jsx)(`span`,{className:`text-xs font-mono text-slate-500`,children:`點選任意腳位檢視詳情`})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-12 gap-4 items-center`,children:[(0,F.jsxs)(`div`,{className:`sm:col-span-5 space-y-1.5`,children:[(0,F.jsx)(`p`,{className:`text-xs font-semibold text-slate-700 mb-2`,children:`左側 8P 連排膠殼（由上往下緊鄰相連）`}),(0,F.jsx)(`div`,{className:`rounded-lg border border-blue-200 bg-blue-50/40 p-2 space-y-1`,children:c.map(e=>{let n=e.id===u.id;return(0,F.jsxs)(`button`,{type:`button`,onClick:()=>t(e.id),className:`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-left text-xs transition-colors cursor-pointer ${n?`bg-blue-600 text-white font-semibold`:`bg-white text-slate-800 hover:bg-slate-100 border border-slate-200/80`}`,children:[(0,F.jsx)(`span`,{className:`truncate`,children:e.shortLabel}),(0,F.jsx)(`span`,{className:`font-mono tabular-nums shrink-0 ${n?`text-blue-100`:`text-slate-500`}`,children:e.gpio})]},e.id)})})]}),(0,F.jsx)(`div`,{className:`sm:col-span-2 flex flex-col items-center justify-center py-3`,children:(0,F.jsxs)(`div`,{className:`w-full max-w-[112px] rounded-xl bg-slate-900 border-2 border-slate-700 p-3 text-center text-slate-200 flex flex-col items-center justify-between min-h-[260px]`,children:[(0,F.jsx)(`div`,{className:`w-full rounded bg-slate-800 border border-slate-600 py-2 px-1`,children:(0,F.jsx)(`div`,{className:`text-[10px] font-mono text-slate-400`,children:`PCB 天線`})}),(0,F.jsxs)(`div`,{className:`my-3 w-full rounded bg-slate-800/90 border border-slate-600 py-4 px-1.5 space-y-1`,children:[(0,F.jsx)(ie,{className:`w-5 h-5 mx-auto text-slate-300`,"aria-hidden":`true`}),(0,F.jsx)(`div`,{className:`text-[10px] font-mono font-semibold text-white`,children:`ESP32`}),(0,F.jsx)(`div`,{className:`text-[9px] font-mono text-slate-400`,children:`WROOM-32`})]}),(0,F.jsxs)(`div`,{className:`space-y-1 text-[9px] font-mono text-slate-400`,children:[(0,F.jsx)(`div`,{children:`VIN ← 5.0V`}),(0,F.jsx)(`div`,{children:`3V3 → 各 3.3V 感測`})]}),(0,F.jsx)(`div`,{className:`mt-2 w-12 h-4 rounded-sm bg-slate-700 border border-slate-500 text-[8px] font-mono leading-4 text-slate-200`,children:`USB`})]})}),(0,F.jsxs)(`div`,{className:`sm:col-span-5 space-y-4`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`p`,{className:`text-xs font-semibold text-slate-700 mb-2`,children:`右側 4P 膠殼（中間 TX0 / RX0 留空）`}),(0,F.jsx)(`div`,{className:`rounded-lg border border-emerald-200 bg-emerald-50/40 p-2 space-y-1`,children:l.slice(0,4).map(e=>{let n=e.id===u.id;return(0,F.jsxs)(`button`,{type:`button`,onClick:()=>t(e.id),className:`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-left text-xs transition-colors cursor-pointer ${n?`bg-blue-600 text-white font-semibold`:e.isEmpty?`bg-slate-100/80 text-slate-400 border border-dashed border-slate-300 hover:bg-slate-100`:`bg-white text-slate-800 hover:bg-slate-100 border border-slate-200/80`}`,children:[(0,F.jsx)(`span`,{className:`font-mono tabular-nums shrink-0 ${n?`text-blue-100`:`text-slate-500`}`,children:e.gpio}),(0,F.jsx)(`span`,{className:`truncate`,children:e.shortLabel})]},e.id)})})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`p`,{className:`text-xs font-semibold text-slate-700 mb-2`,children:`右側 2P 膠殼（緊鄰相連）`}),(0,F.jsx)(`div`,{className:`rounded-lg border border-amber-200 bg-amber-50/40 p-2 space-y-1`,children:l.slice(4).map(e=>{let n=e.id===u.id;return(0,F.jsxs)(`button`,{type:`button`,onClick:()=>t(e.id),className:`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-left text-xs transition-colors cursor-pointer ${n?`bg-blue-600 text-white font-semibold`:`bg-white text-slate-800 hover:bg-slate-100 border border-slate-200/80`}`,children:[(0,F.jsx)(`span`,{className:`font-mono tabular-nums shrink-0 ${n?`text-blue-100`:`text-slate-500`}`,children:e.gpio}),(0,F.jsx)(`span`,{className:`truncate`,children:e.shortLabel})]},e.id)})})]})]})]})]}),(0,F.jsxs)(`div`,{className:`lg:col-span-5 space-y-5`,children:[(0,F.jsxs)(`div`,{"data-testid":`pin-inspector`,className:`rounded-xl border border-slate-200 bg-white p-6 space-y-4`,children:[(0,F.jsxs)(`div`,{className:`flex items-baseline justify-between gap-2 pb-3 border-b border-slate-100`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`p`,{className:`text-xs font-mono text-slate-500`,children:u.connector}),(0,F.jsx)(`h3`,{className:`text-xl font-bold font-mono text-slate-900 mt-0.5`,children:u.gpio})]}),(0,F.jsxs)(`div`,{className:`text-right text-xs font-mono`,children:[(0,F.jsx)(`div`,{className:`text-slate-500`,children:u.direction}),(0,F.jsxs)(`div`,{className:`font-semibold ${d(u.voltageRail)}`,children:[`參考電源軌：`,u.voltageRail]})]})]}),(0,F.jsxs)(`div`,{className:`space-y-3 text-sm`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`div`,{className:`text-xs text-slate-500`,children:`連接目標`}),(0,F.jsx)(`div`,{className:`font-semibold text-slate-900 mt-0.5`,children:u.target})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`div`,{className:`text-xs text-slate-500`,children:`功能與接線備註`}),(0,F.jsx)(`p`,{className:`text-slate-700 leading-relaxed mt-0.5`,children:u.functionNote})]})]}),u.criticalWarning&&(0,F.jsxs)(`div`,{className:`rounded-lg border border-rose-200 bg-rose-50 p-3.5 flex items-start gap-2.5 text-xs text-rose-800`,children:[(0,F.jsx)(ee,{className:`w-4 h-4 shrink-0 mt-0.5 text-rose-600`,"aria-hidden":`true`}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`div`,{className:`font-semibold`,children:`重要防燒毀警告`}),(0,F.jsx)(`p`,{className:`mt-0.5 leading-relaxed`,children:u.criticalWarning})]})]})]}),(0,F.jsxs)(`div`,{className:`rounded-xl border border-amber-200 bg-amber-50/70 p-5 space-y-2`,children:[(0,F.jsx)(`h3`,{className:`text-sm font-semibold text-amber-950`,children:`燈條接線鐵則：全車「共正極 +5V」，N-MOS 控負極（OUT-）`}),(0,F.jsxs)(`p`,{className:`text-xs text-amber-900/90 leading-relaxed`,children:[`D4184 / LR7843 N-MOS 模組是切斷負極迴路（OUT-）。所有前後方向燈條、尾紅燈、屋頂 6 顆白光照地燈與 5V 蜂鳴器的`,(0,F.jsx)(`strong`,{className:`font-mono`,children:` (+) `}),`正極全部並聯接至升壓板 `,(0,F.jsx)(`strong`,{className:`font-mono`,children:`+5V`}),`；各自負極`,(0,F.jsx)(`strong`,{className:`font-mono`,children:` (-) `}),`再分開接入對應 MOS #1、#2、#3、#4 的 `,(0,F.jsx)(`strong`,{className:`font-mono`,children:`OUT-`}),`。`]})]})]})]}),(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-6 space-y-5`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`全車綠能供電與保護拓樸圖（互動式電流模擬）`}),(0,F.jsx)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:`可切換太陽能、後輪 RF-300 輪發與實體總開關，觀察保護二極體防倒灌與 3.7V → 5.0V / 3.3V 配電路徑。`})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,F.jsxs)(`button`,{type:`button`,"aria-pressed":n,onClick:()=>r(e=>!e),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${n?`bg-emerald-600 text-white border-emerald-600`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-50`}`,children:[(0,F.jsx)(k,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`太陽能充電：`,n?`供電中`:`遮蔽`]}),(0,F.jsxs)(`button`,{type:`button`,"aria-pressed":i,onClick:()=>a(e=>!e),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${i?`bg-blue-600 text-white border-blue-600`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-50`}`,children:[(0,F.jsx)(Me,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`RF-300 輪發：`,i?`騎乘發電`:`靜止`]}),(0,F.jsxs)(`button`,{type:`button`,"aria-pressed":o,onClick:()=>s(e=>!e),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${o?`bg-slate-900 text-white border-slate-900`:`bg-rose-50 text-rose-700 border-rose-300`}`,children:[(0,F.jsx)(v,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`實體總開關：`,o?`ON 開啟`:`OFF 斷電`]})]})]}),(0,F.jsx)(`div`,{className:`overflow-x-auto rounded-lg border border-slate-200 bg-slate-50/70 p-4`,children:(0,F.jsxs)(`svg`,{viewBox:`0 0 960 350`,className:`w-full min-w-[760px] h-auto select-none`,role:`img`,"aria-label":`ESP32 智慧車燈全車供電與共正極拓樸圖`,children:[(0,F.jsx)(`path`,{d:`M210 62 L335 62 L335 98`,fill:`none`,stroke:n?`#059669`:`#CBD5E1`,strokeWidth:`3`,strokeDasharray:n?`8 4`:void 0,className:n?`animate-dash-flow`:void 0}),(0,F.jsx)(`path`,{d:`M210 148 L242 148`,fill:`none`,stroke:i?`#2563EB`:`#CBD5E1`,strokeWidth:`3`,strokeDasharray:i?`8 4`:void 0,className:i?`animate-dash-flow`:void 0}),(0,F.jsx)(`path`,{d:`M326 148 L355 148`,fill:`none`,stroke:i?`#2563EB`:`#CBD5E1`,strokeWidth:`3`,strokeDasharray:i?`8 4`:void 0,className:i?`animate-dash-flow`:void 0}),(0,F.jsx)(`path`,{d:`M210 242 L335 242 L335 196`,fill:`none`,stroke:`#0F766E`,strokeWidth:`3`}),(0,F.jsx)(`path`,{d:`M525 148 L572 148`,fill:`none`,stroke:`#0F766E`,strokeWidth:`3`}),(0,F.jsx)(`path`,{d:`M652 126 L652 62 L712 62`,fill:`none`,stroke:o?`#10B981`:`#CBD5E1`,strokeWidth:`2.5`,strokeDasharray:o?`6 4`:void 0,className:o?`animate-dash-flow`:void 0}),(0,F.jsx)(`path`,{d:`M686 148 L712 148`,fill:`none`,stroke:o?`#D97706`:`#CBD5E1`,strokeWidth:`3`,strokeDasharray:o?`8 4`:void 0,className:o?`animate-dash-flow`:void 0}),(0,F.jsx)(`path`,{d:`M826 186 L826 220`,fill:`none`,stroke:o?`#D97706`:`#CBD5E1`,strokeWidth:`3`,strokeDasharray:o?`8 4`:void 0,className:o?`animate-dash-flow`:void 0}),(0,F.jsx)(`path`,{d:`M712 278 L545 278`,fill:`none`,stroke:o?`#2563EB`:`#CBD5E1`,strokeWidth:`2.5`,strokeDasharray:o?`6 4`:void 0,className:o?`animate-dash-flow`:void 0}),(0,F.jsxs)(`g`,{transform:`translate(20, 32)`,children:[(0,F.jsx)(`rect`,{width:`190`,height:`60`,rx:`8`,fill:`#FFFFFF`,stroke:n?`#059669`:`#CBD5E1`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`14`,y:`26`,fill:`#0F172A`,fontSize:`12.5`,fontWeight:`600`,children:`屋頂太陽能板`}),(0,F.jsx)(`text`,{x:`14`,y:`45`,fill:`#64748B`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:`接 SOLAR 插座 (4.4–6V)`})]}),(0,F.jsxs)(`g`,{transform:`translate(20, 118)`,children:[(0,F.jsx)(`rect`,{width:`190`,height:`60`,rx:`8`,fill:`#FFFFFF`,stroke:i?`#2563EB`:`#CBD5E1`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`14`,y:`26`,fill:`#0F172A`,fontSize:`12.5`,fontWeight:`600`,children:`後輪 RF-300 瓶蓋輪發`}),(0,F.jsx)(`text`,{x:`14`,y:`45`,fill:`#64748B`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:`白色快接端子 → 保護段`})]}),(0,F.jsxs)(`g`,{transform:`translate(242, 114)`,children:[(0,F.jsx)(`rect`,{width:`84`,height:`68`,rx:`6`,fill:`#EFF6FF`,stroke:`#3B82F6`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`42`,y:`24`,textAnchor:`middle`,fill:`#1E40AF`,fontSize:`10.5`,fontWeight:`600`,fontFamily:`IBM Plex Mono, monospace`,children:`1N5819`}),(0,F.jsx)(`text`,{x:`42`,y:`39`,textAnchor:`middle`,fill:`#1E3A8A`,fontSize:`9.5`,children:`防太陽能倒灌`}),(0,F.jsx)(`text`,{x:`42`,y:`57`,textAnchor:`middle`,fill:`#1D4ED8`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:`並 5.6V 稽納`})]}),(0,F.jsxs)(`g`,{transform:`translate(20, 212)`,children:[(0,F.jsx)(`rect`,{width:`190`,height:`60`,rx:`8`,fill:`#FFFFFF`,stroke:`#0F766E`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`14`,y:`26`,fill:`#0F172A`,fontSize:`12.5`,fontWeight:`600`,children:`NCR18650B (3400mAh)`}),(0,F.jsx)(`text`,{x:`14`,y:`45`,fill:`#64748B`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:`BATT IN · 魔鬼氈防震`})]}),(0,F.jsxs)(`g`,{transform:`translate(355, 98)`,children:[(0,F.jsx)(`rect`,{width:`170`,height:`98`,rx:`8`,fill:`#0F172A`,stroke:`#334155`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`85`,y:`30`,textAnchor:`middle`,fill:`#F8FAFC`,fontSize:`13`,fontWeight:`600`,children:`Solar Charger v1.0`}),(0,F.jsx)(`text`,{x:`85`,y:`50`,textAnchor:`middle`,fill:`#94A3B8`,fontSize:`10`,fontFamily:`IBM Plex Mono, monospace`,children:`SOLAR 旁 +/- 並接輪發`}),(0,F.jsx)(`text`,{x:`85`,y:`74`,textAnchor:`middle`,fill:`#34D399`,fontSize:`11`,fontFamily:`IBM Plex Mono, monospace`,children:`SYS OUT: 3.7V`})]}),(0,F.jsxs)(`g`,{transform:`translate(572, 122)`,children:[(0,F.jsx)(`rect`,{width:`114`,height:`52`,rx:`8`,fill:o?`#FFFFFF`:`#FFF1F2`,stroke:o?`#0F172A`:`#E11D48`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`57`,y:`24`,textAnchor:`middle`,fill:`#0F172A`,fontSize:`11.5`,fontWeight:`600`,children:`實體撥動總開關`}),(0,F.jsx)(`text`,{x:`57`,y:`41`,textAnchor:`middle`,fill:o?`#059669`:`#BE123C`,fontSize:`10`,fontFamily:`IBM Plex Mono, monospace`,children:o?`CLOSED (ON)`:`OPEN (OFF)`})]}),(0,F.jsxs)(`g`,{transform:`translate(712, 32)`,children:[(0,F.jsx)(`rect`,{width:`228`,height:`60`,rx:`8`,fill:`#FFFFFF`,stroke:o?`#10B981`:`#CBD5E1`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`14`,y:`26`,fill:`#0F172A`,fontSize:`12.5`,fontWeight:`600`,children:`屋頂 4 格鋰電電量顯示表`}),(0,F.jsx)(`text`,{x:`14`,y:`45`,fill:`#64748B`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:`接總開關後端 (3.7V 直讀)`})]}),(0,F.jsxs)(`g`,{transform:`translate(712, 114)`,children:[(0,F.jsx)(`rect`,{width:`228`,height:`72`,rx:`8`,fill:`#FFFBEB`,stroke:o?`#D97706`:`#CBD5E1`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`14`,y:`26`,fill:`#78350F`,fontSize:`12.5`,fontWeight:`600`,children:`3.7V → 5.0V 定壓升壓板`}),(0,F.jsx)(`text`,{x:`14`,y:`45`,fill:`#92400E`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:`1.5A–2A · MT3608 必先調 5.0V`}),(0,F.jsx)(`text`,{x:`14`,y:`61`,fill:`#B45309`,fontSize:`10`,fontFamily:`IBM Plex Mono, monospace`,children:`全車共用 GND 參考地`})]}),(0,F.jsxs)(`g`,{transform:`translate(712, 220)`,children:[(0,F.jsx)(`rect`,{width:`228`,height:`106`,rx:`8`,fill:`#FFFFFF`,stroke:o?`#D97706`:`#CBD5E1`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`14`,y:`24`,fill:`#0F172A`,fontSize:`12.5`,fontWeight:`600`,children:`+5V 共正極匯流排`}),(0,F.jsx)(`text`,{x:`14`,y:`44`,fill:`#334155`,fontSize:`10.5`,children:`• ESP32 [VIN] 主板供電`}),(0,F.jsx)(`text`,{x:`14`,y:`62`,fill:`#334155`,fontSize:`10.5`,children:`• MOS #1~#4 [DC+]（燈條與 5V 蜂鳴器）`}),(0,F.jsx)(`text`,{x:`14`,y:`80`,fill:`#334155`,fontSize:`10.5`,children:`• 前後方向燈 / 尾紅 / 白光 / 蜂鳴 (+)`}),(0,F.jsx)(`text`,{x:`14`,y:`96`,fill:`#B45309`,fontSize:`10`,fontFamily:`IBM Plex Mono, monospace`,children:`各負載 (-) 分別進 MOS #1~#4 OUT-`})]}),(0,F.jsxs)(`g`,{transform:`translate(242, 236)`,children:[(0,F.jsx)(`rect`,{width:`303`,height:`90`,rx:`8`,fill:`#EFF6FF`,stroke:o?`#2563EB`:`#CBD5E1`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`14`,y:`24`,fill:`#1E3A8A`,fontSize:`12.5`,fontWeight:`600`,children:`ESP32 [3V3] 專用低壓電源軌`}),(0,F.jsx)(`text`,{x:`14`,y:`44`,fill:`#1E40AF`,fontSize:`10.5`,children:`• MPU6050 [VCC] ＋ 4 針光敏 [VCC]`}),(0,F.jsx)(`text`,{x:`14`,y:`62`,fill:`#1E40AF`,fontSize:`10.5`,children:`• 左右 3144 霍爾模組 [VCC]`}),(0,F.jsx)(`text`,{x:`14`,y:`80`,fill:`#0F766E`,fontSize:`10.5`,fontWeight:`600`,children:`• 專供低壓感測器，大電流負載全由 +5V 獨立供應`})]})]})})]}),(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white overflow-hidden`,children:[(0,F.jsx)(`div`,{className:`px-6 py-4 border-b border-slate-200`,children:(0,F.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`v2.5.1 完整接腳交接總表`})}),(0,F.jsx)(`div`,{className:`overflow-x-auto`,children:(0,F.jsxs)(`table`,{className:`w-full text-left border-collapse text-xs sm:text-sm`,children:[(0,F.jsx)(`thead`,{children:(0,F.jsxs)(`tr`,{className:`bg-slate-50 border-b border-slate-200 text-slate-500 font-medium`,children:[(0,F.jsx)(`th`,{className:`py-3 px-4 whitespace-nowrap`,children:`杜邦膠殼`}),(0,F.jsx)(`th`,{className:`py-3 px-4 whitespace-nowrap`,children:`ESP32 腳位`}),(0,F.jsx)(`th`,{className:`py-3 px-4 whitespace-nowrap`,children:`連接目標`}),(0,F.jsx)(`th`,{className:`py-3 px-4 whitespace-nowrap`,children:`電源軌`}),(0,F.jsx)(`th`,{className:`py-3 px-4`,children:`功能備註`})]})}),(0,F.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:Dt.map(e=>{let n=e.id===u.id;return(0,F.jsxs)(`tr`,{onClick:()=>t(e.id),className:`transition-colors cursor-pointer ${n?`bg-blue-50/70`:`hover:bg-slate-50`}`,children:[(0,F.jsx)(`td`,{className:`py-3 px-4 text-slate-600 whitespace-nowrap font-mono text-xs`,children:e.connector}),(0,F.jsx)(`td`,{className:`py-3 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap tabular-nums`,children:e.gpio}),(0,F.jsx)(`td`,{className:`py-3 px-4 font-medium text-slate-800 whitespace-nowrap`,children:e.target}),(0,F.jsx)(`td`,{className:`py-3 px-4 font-mono font-semibold whitespace-nowrap ${d(e.voltageRail)}`,children:e.voltageRail}),(0,F.jsxs)(`td`,{className:`py-3 px-4 text-slate-600 leading-relaxed`,children:[e.functionNote,e.criticalWarning&&(0,F.jsxs)(`span`,{className:`block text-rose-700 font-medium mt-0.5`,children:[`提醒：`,e.criticalWarning]})]})]},e.id)})})]})})]})]})}var Ft={BOOT_CALIBRATING:{label:`開機靜止校準 (1s)`,glyph:`◐`,colorClass:`text-sky-300`},BOOT_WELCOME:{label:`迎賓自檢掃描中`,glyph:`◈`,colorClass:`text-sky-300`},RIDING:{label:`正常騎乘待命`,glyph:`●`,colorClass:`text-emerald-400`},THEFT_ARMING:{label:`防盜倒數 3 秒`,glyph:`▲`,colorClass:`text-amber-300`},THEFT_SLEEP:{label:`防盜警戒中（BLE 不斷線 · 尾燈 5s 閃）`,glyph:`■`,colorClass:`text-amber-400`},THEFT_GRACE:{label:`動車警示！3 秒解鎖緩衝`,glyph:`▲`,colorClass:`text-rose-300`},THEFT_ALARM:{label:`防盜全車爆閃狂叫 (15s)`,glyph:`✖`,colorClass:`text-rose-400`},IDLE_SLEEP:{label:`靜止 5 分鐘省電深睡（關 BLE · 關尾燈）`,glyph:`■`,colorClass:`text-slate-300`},CRASH_SOS:{label:`摔車摩斯 SOS 求救`,glyph:`✖`,colorClass:`text-rose-400`}},It={AUTO:`AUTO 光敏自動`,MANUAL_ON:`手動強制開 30%`,MANUAL_OFF:`手動強制關`};function Lt({state:e,sensors:t}){let{outputs:n}=e,r=Ft[e.systemState],i=e.systemState===`IDLE_SLEEP`,a=e.systemState===`THEFT_SLEEP`,o=n.tailRedPercent/100,s=n.whitePuddlePercent/100,c=Math.min(1,Math.max(0,(t.ldrAdc-800)/2800)),l=c>.55?`#090F1D`:c>.25?`#121C30`:`#1E293B`,u=Math.min(78,Math.max(0,t.tiltDeg));return(0,F.jsxs)(`div`,{"data-testid":`bike-optical-stage`,"data-system-state":e.systemState,"data-tail-percent":n.tailRedPercent,className:`rounded-xl border border-slate-200 bg-white overflow-hidden`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 bg-[#0F172A] border-b border-slate-800 text-xs`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,F.jsxs)(`span`,{className:`font-semibold ${r.colorClass}`,children:[r.glyph,` `,r.label]}),(0,F.jsx)(`span`,{className:`text-slate-600`,"aria-hidden":`true`,children:`·`}),(0,F.jsx)(`span`,{className:`text-slate-300`,children:It[e.tailMode]}),e.outputs.essActive&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`span`,{className:`text-slate-600`,"aria-hidden":`true`,children:`·`}),(0,F.jsx)(`span`,{className:`font-semibold text-rose-400`,children:`ESS 急煞高頻爆閃`})]}),e.systemState===`CRASH_SOS`&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`span`,{className:`text-slate-600`,"aria-hidden":`true`,children:`·`}),(0,F.jsxs)(`span`,{className:`font-mono font-semibold text-rose-300`,children:[`SOS ··· --- ··· `,n.sosSymbol?`[${n.sosSymbol}]`:``]})]})]}),(0,F.jsxs)(`div`,{className:`flex items-center gap-4 font-mono tabular-nums text-slate-400`,children:[(0,F.jsxs)(`span`,{children:[`LDR `,t.ldrAdc]}),(0,F.jsxs)(`span`,{children:[`傾角 `,t.tiltDeg.toFixed(0),`°`]}),(0,F.jsxs)(`span`,{children:[`GYRO_Z `,t.gyroZSign===1?`+1.0`:`-1.0`]})]})]}),(0,F.jsxs)(`div`,{className:`relative px-4 py-4 transition-colors duration-300 space-y-3.5`,style:{backgroundColor:l},children:[(0,F.jsxs)(`div`,{className:`rounded-lg border border-slate-700/70 bg-slate-950/55 p-4`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mb-2`,children:[(0,F.jsx)(`span`,{className:`font-medium text-slate-200`,children:`車尾綠能小木屋燈組（座墊鐵弓後視圖）`}),(0,F.jsx)(`span`,{className:`font-mono tabular-nums whitespace-nowrap`,children:i?`Deep Sleep · BLE 關 / 尾燈關 (<15 μA)`:a?n.tailRedPercent>0?`防盜警示閃燈 · MOS #3 ${n.tailRedPercent}%`:`防盜警戒 · BLE 連線中 (每 5s 閃 10%)`:`MOS #3 PWM ${n.tailRedPercent}%`})]}),(0,F.jsxs)(`svg`,{viewBox:`0 0 560 280`,className:`w-full h-auto max-h-[260px] mx-auto select-none`,role:`img`,"aria-label":`車尾綠能小木屋燈組即時模擬視圖`,children:[(0,F.jsxs)(`defs`,{children:[(0,F.jsxs)(`radialGradient`,{id:`puddleBeam`,cx:`50%`,cy:`0%`,r:`90%`,children:[(0,F.jsx)(`stop`,{offset:`0%`,stopColor:`#F8FAFC`,stopOpacity:.62*s}),(0,F.jsx)(`stop`,{offset:`55%`,stopColor:`#E2E8F0`,stopOpacity:.22*s}),(0,F.jsx)(`stop`,{offset:`100%`,stopColor:`#94A3B8`,stopOpacity:`0`})]}),(0,F.jsxs)(`radialGradient`,{id:`redTailGlow`,cx:`50%`,cy:`50%`,r:`55%`,children:[(0,F.jsx)(`stop`,{offset:`0%`,stopColor:`#EF4444`,stopOpacity:.8*o}),(0,F.jsx)(`stop`,{offset:`100%`,stopColor:`#EF4444`,stopOpacity:`0`})]}),(0,F.jsxs)(`radialGradient`,{id:`amberGlow`,cx:`50%`,cy:`50%`,r:`55%`,children:[(0,F.jsx)(`stop`,{offset:`0%`,stopColor:`#F59E0B`,stopOpacity:`0.85`}),(0,F.jsx)(`stop`,{offset:`100%`,stopColor:`#F59E0B`,stopOpacity:`0`})]})]}),(0,F.jsx)(`line`,{x1:`20`,y1:`212`,x2:`540`,y2:`212`,stroke:`#334155`,strokeWidth:`1`,strokeDasharray:`4 4`}),(0,F.jsx)(`rect`,{x:`20`,y:`212`,width:`520`,height:`60`,rx:`4`,fill:`#0F172A`,opacity:`0.85`}),(0,F.jsxs)(`g`,{transform:`rotate(${u}, 280, 212)`,style:{transition:`transform 180ms cubic-bezier(0.16, 1, 0.3, 1)`},children:[s>0&&(0,F.jsx)(`polygon`,{points:`220,145 340,145 430,264 130,264`,fill:`url(#puddleBeam)`}),(0,F.jsx)(`rect`,{x:`270`,y:`145`,width:`20`,height:`104`,rx:`10`,fill:`#1E293B`,stroke:`#475569`,strokeWidth:`1.5`}),(0,F.jsx)(`line`,{x1:`252`,y1:`51`,x2:`252`,y2:`83`,stroke:`#64748B`,strokeWidth:`4`,strokeLinecap:`round`}),(0,F.jsx)(`line`,{x1:`308`,y1:`51`,x2:`308`,y2:`83`,stroke:`#64748B`,strokeWidth:`4`,strokeLinecap:`round`}),(0,F.jsx)(`path`,{d:`M210 43 Q280 25 350 43 L340 57 Q280 47 220 57 Z`,fill:`#1E293B`,stroke:`#475569`,strokeWidth:`1.5`}),(0,F.jsx)(`rect`,{x:`172`,y:`65`,width:`216`,height:`82`,rx:`8`,fill:`#1E293B`,stroke:`#475569`,strokeWidth:`1.5`}),(0,F.jsx)(`rect`,{x:`184`,y:`71`,width:`140`,height:`16`,rx:`3`,fill:`#0F172A`,stroke:`#38BDF8`,strokeOpacity:`0.45`,strokeWidth:`1`}),[0,1,2,3,4,5].map(e=>(0,F.jsx)(`line`,{x1:206+e*20,y1:`71`,x2:206+e*20,y2:`87`,stroke:`#38BDF8`,strokeOpacity:`0.28`,strokeWidth:`1`},e)),(0,F.jsx)(`text`,{x:`190`,y:`82`,fill:`#94A3B8`,fontSize:`8.5`,fontFamily:`IBM Plex Mono, monospace`,children:`SOLAR 5V · NCR18650B`}),(0,F.jsxs)(`g`,{transform:`translate(332, 72)`,children:[(0,F.jsx)(`rect`,{x:`0`,y:`0`,width:`44`,height:`14`,rx:`2`,fill:`#0F172A`,stroke:`#475569`,strokeWidth:`1`}),[0,1,2,3].map(e=>(0,F.jsx)(`rect`,{x:4+e*9.5,y:`3`,width:`7`,height:`8`,rx:`1`,fill:e<3?`#10B981`:`#34D399`,opacity:i?.25:.9},e))]}),n.leftYellow&&(0,F.jsx)(`ellipse`,{cx:`145`,cy:`109`,rx:`68`,ry:`30`,fill:`url(#amberGlow)`}),(0,F.jsx)(`rect`,{x:`78`,y:`96`,width:`108`,height:`26`,rx:`5`,fill:`#0F172A`,stroke:`#475569`,strokeWidth:`1`}),[0,1,2,3,4,5].map(e=>(0,F.jsx)(`circle`,{cx:91+e*16.4,cy:`109`,r:`5.2`,fill:n.leftYellow?`#FBBF24`:`#334155`,stroke:n.leftYellow?`#FEF3C7`:`#475569`,strokeWidth:`1`},e)),(0,F.jsx)(`text`,{x:`78`,y:`135`,fill:`#94A3B8`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:`左後 6 顆 (MOS #1)`}),o>0&&(0,F.jsx)(`ellipse`,{cx:`280`,cy:`109`,rx:`74`,ry:`32`,fill:`url(#redTailGlow)`}),(0,F.jsx)(`rect`,{x:`200`,y:`95`,width:`160`,height:`28`,rx:`5`,fill:`#0F172A`,stroke:`#475569`,strokeWidth:`1`}),[0,1,2,3,4,5,6,7].map(e=>(0,F.jsx)(`rect`,{x:210+e*18,y:`102`,width:`12`,height:`14`,rx:`2.5`,fill:o>0?`#EF4444`:`#334155`,fillOpacity:o>0?.35+o*.65:1,stroke:o>=.9?`#FCA5A5`:`#475569`,strokeWidth:`0.9`},e)),n.rightYellow&&(0,F.jsx)(`ellipse`,{cx:`415`,cy:`109`,rx:`68`,ry:`30`,fill:`url(#amberGlow)`}),(0,F.jsx)(`rect`,{x:`374`,y:`96`,width:`108`,height:`26`,rx:`5`,fill:`#0F172A`,stroke:`#475569`,strokeWidth:`1`}),[0,1,2,3,4,5].map(e=>(0,F.jsx)(`circle`,{cx:387+e*16.4,cy:`109`,r:`5.2`,fill:n.rightYellow?`#FBBF24`:`#334155`,stroke:n.rightYellow?`#FEF3C7`:`#475569`,strokeWidth:`1`},e)),(0,F.jsx)(`text`,{x:`380`,y:`135`,fill:`#94A3B8`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:`右後 6 顆 (MOS #2)`}),(0,F.jsx)(`rect`,{x:`212`,y:`133`,width:`136`,height:`13`,rx:`3`,fill:`#0F172A`,stroke:`#94A3B8`,strokeOpacity:`0.6`,strokeWidth:`1`}),[0,1,2,3,4,5].map(e=>(0,F.jsx)(`rect`,{x:224+e*20,y:`136`,width:`12`,height:`7`,rx:`1.5`,fill:s>0?`#FFFFFF`:`#475569`,fillOpacity:s>0?.35+s*.65:1},e))]}),(0,F.jsx)(`text`,{x:`280`,y:`262`,textAnchor:`middle`,fill:s>0?`#E2E8F0`:`#64748B`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:s>0?`底部透明擋泥窗 · 6 顆 5050 白光照地燈 ${n.whitePuddlePercent}% 照明中`:`底部透明擋泥窗 · 6 顆 5050 白光照地燈（與尾燈並聯 MOS #3）`})]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch`,children:[(0,F.jsxs)(`div`,{className:`rounded-lg border border-slate-700/70 bg-slate-950/55 p-3.5 flex flex-col justify-between`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-xs text-slate-400 mb-2`,children:[(0,F.jsx)(`span`,{className:`font-medium text-slate-200 whitespace-nowrap`,children:`龍頭前燈與霍爾煞車`}),(0,F.jsx)(`span`,{className:`font-mono text-[11px] whitespace-nowrap`,children:`左/右前各 1 顆`})]}),(0,F.jsxs)(`svg`,{viewBox:`0 0 260 92`,className:`w-full h-auto select-none`,role:`img`,"aria-label":`龍頭前方向燈與煞車霍爾狀態`,children:[(0,F.jsx)(`path`,{d:`M28 46 Q130 34 232 46`,fill:`none`,stroke:`#64748B`,strokeWidth:`8`,strokeLinecap:`round`}),(0,F.jsx)(`rect`,{x:`122`,y:`34`,width:`16`,height:`26`,rx:`4`,fill:`#334155`,stroke:`#64748B`,strokeWidth:`1`}),(0,F.jsx)(`circle`,{cx:`52`,cy:`36`,r:`10`,fill:n.leftYellow?`#FBBF24`:`#1E293B`,stroke:n.leftYellow?`#FEF3C7`:`#475569`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`52`,y:`18`,textAnchor:`middle`,fill:`#CBD5E1`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:`左前 1 顆`}),(0,F.jsx)(`circle`,{cx:`208`,cy:`36`,r:`10`,fill:n.rightYellow?`#FBBF24`:`#1E293B`,stroke:n.rightYellow?`#FEF3C7`:`#475569`,strokeWidth:`1.5`}),(0,F.jsx)(`text`,{x:`208`,y:`18`,textAnchor:`middle`,fill:`#CBD5E1`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:`右前 1 顆`}),(0,F.jsx)(`rect`,{x:`22`,y:`62`,width:`96`,height:`22`,rx:`4`,fill:t.leftBrake?`#7F1D1D`:`#0F172A`,stroke:t.leftBrake?`#EF4444`:`#334155`,strokeWidth:`1`}),(0,F.jsxs)(`text`,{x:`70`,y:`76`,textAnchor:`middle`,fill:t.leftBrake?`#FECACA`:`#94A3B8`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:[`左煞 3144: `,t.leftBrake?`LOW 亮`:`HIGH`]}),(0,F.jsx)(`rect`,{x:`142`,y:`62`,width:`96`,height:`22`,rx:`4`,fill:t.rightBrake?`#7F1D1D`:`#0F172A`,stroke:t.rightBrake?`#EF4444`:`#334155`,strokeWidth:`1`}),(0,F.jsxs)(`text`,{x:`190`,y:`76`,textAnchor:`middle`,fill:t.rightBrake?`#FECACA`:`#94A3B8`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:[`右煞 3144: `,t.rightBrake?`LOW 亮`:`HIGH`]})]})]}),(0,F.jsxs)(`div`,{className:`rounded-lg border border-slate-700/70 bg-slate-950/55 p-3.5 flex flex-col justify-between`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-xs text-slate-400 mb-2`,children:[(0,F.jsx)(`span`,{className:`font-medium text-slate-200 whitespace-nowrap`,children:`4 通道 MOS 控負極即時狀態`}),(0,F.jsx)(`span`,{className:`font-mono text-[11px] whitespace-nowrap`,children:`+5V 共正`})]}),(0,F.jsxs)(`div`,{className:`space-y-2 font-mono text-xs tabular-nums`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2 py-1 border-b border-slate-800/80`,children:[(0,F.jsx)(`span`,{className:`text-slate-300 whitespace-nowrap`,children:`MOS #1 · GPIO 26 (5V)`}),(0,F.jsx)(`span`,{className:`whitespace-nowrap ${n.leftYellow?`text-amber-300 font-semibold`:`text-slate-500`}`,children:n.leftYellow?`ON 導通`:`OFF`})]}),(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2 py-1 border-b border-slate-800/80`,children:[(0,F.jsx)(`span`,{className:`text-slate-300 whitespace-nowrap`,children:`MOS #2 · GPIO 27 (5V)`}),(0,F.jsx)(`span`,{className:`whitespace-nowrap ${n.rightYellow?`text-amber-300 font-semibold`:`text-slate-500`}`,children:n.rightYellow?`ON 導通`:`OFF`})]}),(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2 py-1 border-b border-slate-800/80`,children:[(0,F.jsx)(`span`,{className:`text-slate-300 whitespace-nowrap`,children:`MOS #3 · GPIO 18 (5V)`}),(0,F.jsx)(`span`,{className:`whitespace-nowrap ${n.tailRedPercent>0?`text-rose-300 font-semibold`:`text-slate-500`}`,children:n.tailRedPercent>0?`PWM ${n.tailRedPercent}%`:`OFF 0%`})]}),(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2 py-1`,children:[(0,F.jsx)(`span`,{className:`text-slate-300 whitespace-nowrap`,children:`MOS #4 · GPIO 25 (5V)`}),(0,F.jsx)(`span`,{className:`whitespace-nowrap ${n.buzzerOn?`text-sky-300 font-semibold`:`text-slate-500`}`,children:n.buzzerOn?`BEEP 發聲`:`靜音`})]})]})]})]})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-slate-50 border-t border-slate-200 text-xs`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-2 text-slate-700 font-medium`,children:[(0,F.jsx)(`span`,{className:`text-slate-400`,children:`目前動作：`}),(0,F.jsx)(`span`,{"data-testid":`last-action-label`,children:e.lastActionLabel})]}),(0,F.jsx)(`div`,{className:`flex items-center gap-4 font-mono tabular-nums text-slate-500`,children:e.turnSignal===`LEFT`||e.turnSignal===`RIGHT`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`累積轉向 `,e.turnAccumulatedYawDeg.toFixed(0),`° / 55°`]}),(0,F.jsxs)(`span`,{children:[`保底倒數 `,Math.max(0,Math.ceil((12e4-e.turnElapsedMs)/1e3)),`s`]})]}):(0,F.jsxs)(`span`,{children:[`靜止計時 `,Math.floor(e.idleElapsedMs/1e3),`s / 300s`]})})]})]})}function Rt({gyroZSign:e,onGyroZSignChange:t,sensors:n,setSensors:r,bikeState:i,setBikeState:a,bleConnected:o,onToggleBleConnected:s,esp32Pin:c,appPin:l,onEsp32PinChange:u,onSyncPinsToApp:d,onOpenAndroidApp:f}){let[p,m]=(0,h.useState)(!1),[g,_]=(0,h.useState)(`NONE`),v=(0,h.useRef)(n);v.current=n;let y=Fe(c),S=Ie(y,l),ee=i.systemState===`IDLE_SLEEP`,te=o&&S,C=i.systemState===`THEFT_ARMING`||i.systemState===`THEFT_SLEEP`||i.systemState===`THEFT_GRACE`||i.systemState===`THEFT_ALARM`,w=i.systemState===`THEFT_ALARM`;(0,h.useEffect)(()=>{vt.setBuzzerState(!w&&i.outputs.buzzerOn)},[i.outputs.buzzerOn,w]),(0,h.useEffect)(()=>{xt.setMuted(!p),xt.setActive(p&&w)},[p,w]),(0,h.useEffect)(()=>()=>{vt.setBuzzerState(!1),xt.setActive(!1)},[]);let T=()=>{let e=!p;m(e),vt.setMuted(!e),xt.setMuted(!e)},ie=e=>{a(t=>st(t,e,v.current))},ae=e=>{_(e),a(t=>t.systemState===`RIDING`&&t.turnSignal!==e?st(t,{type:e===`LEFT`?`LEFT_SHORT`:`RIGHT_SHORT`},v.current):t);let t=e===`LEFT`?45:-45;r(e=>({...e,isMoving:!0,yawRateDegPerSec:t})),window.setTimeout(()=>{r(e=>({...e,yawRateDegPerSec:0})),_(`NONE`)},1450)},oe=()=>{let e={...v.current,tiltDeg:72,isMoving:!1};r(e),a(t=>st(t.systemState===`RIDING`?t:at(!0),{type:`FAST_FORWARD_MS`,ms:5100},e))},ce=()=>{let e={...v.current,tiltDeg:0,isMoving:!0};r(e),a(t=>ct(t,e,100))},le=n.ldrAdc>j.LDR_ON_THRESHOLD?`天黑 (>2400 開啟)`:n.ldrAdc<j.LDR_OFF_THRESHOLD?`白天 (<1800 關閉)`:`遲滯緩衝區 (1800~2400 維持原狀)`;return(0,F.jsxs)(`div`,{className:`space-y-8`,children:[(0,F.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200`,children:[(0,F.jsxs)(`div`,{className:`space-y-1 max-w-2xl`,children:[(0,F.jsx)(`p`,{className:`text-xs font-mono text-slate-500`,children:`ESP32-WROOM-32 · v2.6.5-BLE · MTU 128 · 配對碼驗證 · 防盜不斷線 · MPU6050 · 4 通道 5V N-MOS`}),(0,F.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:`v2.6.5 智慧車燈實機模擬台`}),(0,F.jsx)(`p`,{className:`text-sm text-slate-600`,children:`與「安卓懸浮 App」即時連動模擬：需與 App 輸入相同 BLE 配對碼才會傳輸資料；防盜警戒保持 BLE 連線且尾燈每 5 秒閃一下，超過 5 分鐘靜止休眠則自動關閉 BLE 與尾燈。`})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5`,children:[(0,F.jsxs)(`button`,{type:`button`,onClick:()=>ie({type:`REBOOT`}),className:`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer`,children:[(0,F.jsx)(O,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`重新開機／迎賓自檢`]}),(0,F.jsxs)(`button`,{type:`button`,onClick:T,"aria-pressed":p,className:`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${p?`bg-blue-600 text-white border-blue-600 hover:bg-blue-700`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-50`}`,children:[p?(0,F.jsx)(Ae,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,F.jsx)(je,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),p?`蜂鳴器音效：開`:`開啟 5V 蜂鳴器音效`]})]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start`,children:[(0,F.jsxs)(`div`,{className:`lg:col-span-7 space-y-6`,children:[(0,F.jsx)(Lt,{state:i,sensors:n}),(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between mb-3`,children:[(0,F.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`即時狀態機事件紀錄`}),(0,F.jsxs)(`span`,{className:`text-xs font-mono tabular-nums text-slate-500`,children:[`運行時間 `,(i.simTimeMs/1e3).toFixed(1),`s`]})]}),(0,F.jsx)(`ul`,{className:`divide-y divide-slate-100 max-h-52 overflow-y-auto text-xs`,children:i.events.map(e=>(0,F.jsxs)(`li`,{className:`py-2 flex items-baseline gap-3`,children:[(0,F.jsxs)(`span`,{className:`font-mono tabular-nums text-slate-400 shrink-0 w-12`,children:[e.timeSec.toFixed(1),`s`]}),(0,F.jsx)(`span`,{className:e.tone===`alert`?`text-rose-700 font-medium`:e.tone===`warn`?`text-amber-700 font-medium`:e.tone===`success`?`text-emerald-700 font-medium`:`text-slate-700`,children:e.message})]},e.id))})]})]}),(0,F.jsxs)(`div`,{className:`lg:col-span-5 space-y-5`,children:[(0,F.jsxs)(`section`,{"data-testid":`sim-ble-pairing-card`,"data-ble-paired":te?`1`:`0`,className:`rounded-xl border border-slate-200 bg-white p-5 space-y-3.5`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,F.jsx)(ue,{className:`w-4 h-4 text-amber-600`,"aria-hidden":`true`}),(0,F.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`BLE 配對碼與安卓 App 聯動`})]}),(0,F.jsxs)(`button`,{type:`button`,"aria-pressed":o,disabled:ee,onClick:s,className:`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer ${o?`bg-blue-600 text-white border-blue-600`:`bg-slate-100 text-slate-600 border-slate-300`}`,children:[o?(0,F.jsx)(x,{className:`w-3 h-3`,"aria-hidden":`true`}):(0,F.jsx)(b,{className:`w-3 h-3`,"aria-hidden":`true`}),ee?`休眠已關 BLE`:o?`BLE 已連線`:`BLE 已斷線`]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-2.5`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`label`,{htmlFor:`sim-esp32-pin`,className:`block text-[11px] font-medium text-slate-600 mb-1`,children:`ESP32 車燈端配對碼`}),(0,F.jsx)(`input`,{id:`sim-esp32-pin`,"data-testid":`sim-esp32-pin-input`,type:`text`,maxLength:8,value:c,onChange:e=>u(e.target.value),placeholder:`123456`,className:`w-full px-2.5 py-1.5 text-xs font-mono tracking-widest bg-amber-50/70 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`div`,{className:`block text-[11px] font-medium text-slate-600 mb-1`,children:`安卓 App 端配對碼`}),(0,F.jsxs)(`div`,{"data-testid":`sim-app-pin-display`,className:`px-2.5 py-1.5 text-xs font-mono tracking-widest rounded-lg border flex items-center justify-between ${S?`bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold`:`bg-rose-50 border-rose-200 text-rose-800 font-semibold`}`,children:[(0,F.jsx)(`span`,{children:l||`(空白)`}),(0,F.jsx)(`span`,{className:`text-[10px] font-sans`,children:S?`吻合`:`不符`})]})]})]}),(0,F.jsx)(`div`,{"data-testid":`sim-ble-pairing-status`,className:`rounded-lg px-3 py-2 text-xs font-medium border ${o?S?`bg-emerald-50 border-emerald-200 text-emerald-900`:`bg-amber-50 border-amber-300 text-amber-950`:`bg-slate-50 border-slate-200 text-slate-600`}`,children:ee?`○ 靜止滿 5 分鐘省電深睡：已自動關閉 BLE 射頻與尾燈（牽車觸發 GPIO 34 中斷即秒醒重連）。`:o?S?`● 配對碼驗證通過（${y}）：車燈與安卓 App 即時雙向聯動模擬中。`:`◐ 僅維持 BLE 連線，配對碼不符（車燈 ${c||`空`} ≠ App ${l||`空`}）：不傳資料、無法與 App 聯動模擬。`:`○ BLE 已斷線：目前僅本機燈組運作，未連線至手機 App。`}),(0,F.jsxs)(`div`,{"data-testid":`sim-ble-packet-preview`,className:`rounded-lg bg-slate-900 text-slate-200 px-3 py-2 font-mono text-[10.5px] break-all`,children:[(0,F.jsx)(`span`,{className:`text-slate-400`,children:`ESP32 → App：`}),(0,F.jsx)(`span`,{className:te?`text-sky-300`:`text-amber-300`,children:ee?`(5 分鐘省電深睡：BLE 與尾燈已關閉)`:o?S?qe(i,n,86):`(配對碼不符：0 B/s 不傳任何資料)`:`(BLE 斷線待機)`})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,F.jsxs)(`button`,{type:`button`,"data-testid":`sim-open-android-btn`,onClick:f,className:`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer`,children:[(0,F.jsx)(Oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`切換安卓 App 檢視聯動`]}),!S&&(0,F.jsx)(`button`,{type:`button`,"data-testid":`sim-sync-pin-btn`,onClick:d,className:`px-3 py-1.5 text-xs font-semibold text-amber-900 bg-amber-100 border border-amber-300 rounded-lg hover:bg-amber-200 transition-colors cursor-pointer`,children:`同步給 App`})]}),C&&(0,F.jsxs)(`button`,{type:`button`,"data-testid":`sim-ble-disarm-btn`,disabled:!te,onClick:()=>ie({type:`BLE_DISARM_THEFT`}),className:`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors cursor-pointer`,children:[(0,F.jsx)(pe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),te?`BLE 保持連線 · 從手機遠端解除防盜`:`配對碼未通過或未連線（無法由手機遠端解除防盜）`]})]}),(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,F.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`龍頭實體按鈕（GPIO 32 / 33）`}),(0,F.jsx)(`span`,{className:`text-xs font-mono text-slate-500`,children:`INPUT_PULLUP`})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-2.5`,children:[(0,F.jsxs)(`button`,{type:`button`,onClick:()=>ie({type:`LEFT_SHORT`}),className:`flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${i.turnSignal===`LEFT`?`bg-amber-500 text-slate-950 border-amber-500`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:[(0,F.jsx)(ne,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),`左方向燈（短按）`]}),(0,F.jsxs)(`button`,{type:`button`,onClick:()=>ie({type:`RIGHT_SHORT`}),className:`flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${i.turnSignal===`RIGHT`?`bg-amber-500 text-slate-950 border-amber-500`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:[`右方向燈（短按）`,(0,F.jsx)(re,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`})]})]}),(0,F.jsxs)(`button`,{type:`button`,onClick:()=>ie({type:`DUAL_PRESS_0_4S`}),className:`w-full flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${i.turnSignal===`HAZARD`?`bg-amber-600 text-white border-amber-600`:`bg-slate-900 text-white border-slate-900 hover:bg-slate-800`}`,children:[(0,F.jsx)(ke,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),i.systemState===`THEFT_SLEEP`||i.systemState===`THEFT_GRACE`||i.systemState===`THEFT_ALARM`?`雙鍵同按：實體解鎖防盜`:`雙鍵同按 0.4s：雙黃警示燈`]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-2.5`,children:[(0,F.jsx)(`button`,{type:`button`,onClick:()=>ie({type:`RIGHT_LONG_1_2S`}),className:`px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer`,children:`長按右鍵 1.2s：切尾燈模式`}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>ie({type:`LEFT_LONG_2_0S`}),className:`px-3 py-2 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors cursor-pointer`,children:`長按左鍵 2.0s：防盜警戒（不斷 BLE）`})]})]}),(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,F.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`煞車霍爾與急減速 ESS`}),(0,F.jsx)(`span`,{className:`text-xs font-mono text-slate-500`,children:`GPIO 14 / 19`})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-2.5`,children:[(0,F.jsx)(`button`,{type:`button`,"aria-pressed":n.leftBrake,onClick:()=>r(e=>({...e,leftBrake:!e.leftBrake})),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${n.leftBrake?`bg-rose-600 text-white border-rose-600`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-50`}`,children:n.leftBrake?`左煞車：已捏下 (100%)`:`捏左煞車 (GPIO 14)`}),(0,F.jsx)(`button`,{type:`button`,"aria-pressed":n.rightBrake,onClick:()=>r(e=>({...e,rightBrake:!e.rightBrake})),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${n.rightBrake?`bg-rose-600 text-white border-rose-600`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-50`}`,children:n.rightBrake?`右煞車：已捏下 (100%)`:`捏右煞車 (GPIO 19)`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between text-xs mb-1.5`,children:[(0,F.jsx)(`label`,{htmlFor:`decel-slider`,className:`font-medium text-slate-700`,children:`MPU6050 減速度（> 3.5 m/s² 觸發 ESS 爆閃）`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[n.decelMps2.toFixed(1),` m/s²`]})]}),(0,F.jsx)(`input`,{id:`decel-slider`,type:`range`,min:0,max:6,step:.1,value:n.decelMps2,onChange:e=>r(t=>({...t,decelMps2:Number(e.target.value)})),className:`w-full accent-rose-600 cursor-pointer`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between text-xs mb-1.5`,children:[(0,F.jsx)(`label`,{htmlFor:`ldr-slider`,className:`font-medium text-slate-700`,children:`光敏電阻 ADC（GPIO 35）`}),(0,F.jsx)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:n.ldrAdc})]}),(0,F.jsx)(`input`,{id:`ldr-slider`,type:`range`,min:400,max:3800,step:50,value:n.ldrAdc,onChange:e=>r(t=>({...t,ldrAdc:Number(e.target.value)})),className:`w-full accent-blue-600 cursor-pointer`}),(0,F.jsxs)(`div`,{className:`flex items-center justify-between text-[11px] font-mono text-slate-500 mt-1`,children:[(0,F.jsx)(`span`,{children:`白天 400`}),(0,F.jsx)(`span`,{className:`text-slate-700 font-sans`,children:le}),(0,F.jsx)(`span`,{children:`深夜 3800`})]})]})]}),(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,F.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`姿態感測、防盜喚醒與快轉測試`}),(0,F.jsxs)(`div`,{className:`flex items-center gap-1 p-0.5 bg-slate-100 rounded-md`,children:[(0,F.jsx)(`button`,{type:`button`,onClick:()=>t(1),className:`px-2 py-0.5 text-[11px] font-mono rounded transition-colors cursor-pointer ${e===1?`bg-white text-slate-900 font-semibold shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`+1.0`}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>t(-1),className:`px-2 py-0.5 text-[11px] font-mono rounded transition-colors cursor-pointer ${e===-1?`bg-white text-slate-900 font-semibold shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`-1.0`})]})]}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-2`,children:[(0,F.jsx)(`button`,{type:`button`,disabled:g!==`NONE`,onClick:()=>ae(`LEFT`),className:`px-3 py-2 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-60 transition-colors cursor-pointer`,children:g===`LEFT`?`左轉 >55° 中...`:`模擬左轉 >55° 回正`}),(0,F.jsx)(`button`,{type:`button`,disabled:g!==`NONE`,onClick:()=>ae(`RIGHT`),className:`px-3 py-2 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-60 transition-colors cursor-pointer`,children:g===`RIGHT`?`右轉 >55° 中...`:`模擬右轉 >55° 回正`})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`div`,{className:`flex items-center justify-between text-xs mb-1.5`,children:[(0,F.jsx)(`label`,{htmlFor:`tilt-slider`,className:`font-medium text-slate-700`,children:`車身傾角（>65° 滿 5s 觸發 SOS，<35° 扶正）`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[n.tiltDeg.toFixed(0),`°`]})]}),(0,F.jsx)(`input`,{id:`tilt-slider`,type:`range`,min:0,max:85,step:1,value:n.tiltDeg,onChange:e=>r(t=>({...t,tiltDeg:Number(e.target.value)})),className:`w-full accent-rose-600 cursor-pointer`}),(0,F.jsxs)(`div`,{className:`grid grid-cols-2 gap-2 mt-2`,children:[(0,F.jsxs)(`button`,{type:`button`,onClick:oe,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 transition-colors cursor-pointer`,children:[(0,F.jsx)(De,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`模擬摔車 SOS`]}),(0,F.jsxs)(`button`,{type:`button`,onClick:ce,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer`,children:[(0,F.jsx)(Ce,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`扶正車身 (<35°)`]})]})]}),(0,F.jsxs)(`div`,{className:`pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2`,children:[(0,F.jsxs)(`button`,{type:`button`,onClick:()=>ie({type:`MOTION_INTERRUPT`}),className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer`,children:[(0,F.jsx)(Me,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`觸發動車中斷 (GPIO 34)`]}),(0,F.jsxs)(`button`,{type:`button`,onClick:()=>{let e={...v.current,isMoving:!1,leftBrake:!1,rightBrake:!1,decelMps2:0};r(e),a(t=>st(t,{type:`FAST_FORWARD_MS`,ms:3e5},e))},className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer`,children:[(0,F.jsx)(ve,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`快轉 5 分鐘（關 BLE 關尾燈）`]}),(0,F.jsxs)(`button`,{type:`button`,onClick:()=>ie({type:`FAST_FORWARD_MS`,ms:12e4}),className:`sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer`,children:[(0,F.jsx)(se,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`快轉 120 秒（驗證紅燈保底自動關燈 / 防盜倒數）`]})]})]})]})]}),(0,F.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-6`,children:[(0,F.jsxs)(`div`,{className:`mb-4`,children:[(0,F.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`v2.6.5-BLE 全功能操作小抄`}),(0,F.jsx)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:`所有按鍵手勢、BLE 配對碼驗證、防盜不斷線手機解鎖與省電休眠邏輯完整對應實車韌體行為。`})]}),(0,F.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4`,children:At.map(e=>(0,F.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-1.5`,children:[(0,F.jsx)(`p`,{className:`text-xs font-mono font-semibold text-blue-700`,children:e.trigger}),(0,F.jsx)(`h3`,{className:`text-sm font-semibold text-slate-900`,children:e.action}),(0,F.jsx)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:e.detail})]},e.id))})]})]})}var I={bom:`esp32_bike_v251_bom_v1`,steps:`esp32_bike_v251_steps_v1`,firmware:`esp32_bike_v251_fw_v2`,contact:`esp32_bike_v26_sos_contact_v1`};function zt(e,t){try{let n=window.localStorage.getItem(e);return n?{...t,...JSON.parse(n)}:t}catch{return t}}function Bt(e){try{let t=window.localStorage.getItem(e);return t?JSON.parse(t):{}}catch{return{}}}var Vt=[{id:`simulator`,label:`模擬測試台`},{id:`android`,label:`安卓懸浮 App`},{id:`pinout`,label:`腳位與接線`},{id:`build`,label:`物料與施工`},{id:`firmware`,label:`韌體原始碼`}];function Ht(){let[e,t]=(0,h.useState)(`simulator`),[n,r]=(0,h.useState)(`bom`),[i,a]=(0,h.useState)(()=>Bt(I.bom)),[o,s]=(0,h.useState)(()=>Bt(I.steps)),[c,l]=(0,h.useState)(()=>zt(I.firmware,lt)),[u,d]=(0,h.useState)(()=>zt(I.contact,He)),[f,p]=(0,h.useState)(()=>({...it(),gyroZSign:zt(I.firmware,lt).gyroZSign})),[m,g]=(0,h.useState)(()=>at(!1)),[_,v]=(0,h.useState)(!0),y=(0,h.useRef)(f);y.current=f,(0,h.useEffect)(()=>{p(e=>e.gyroZSign===c.gyroZSign?e:{...e,gyroZSign:c.gyroZSign})},[c.gyroZSign]),(0,h.useEffect)(()=>{let e=window.setInterval(()=>{g(e=>ct(e,y.current,50))},50);return()=>window.clearInterval(e)},[]),(0,h.useEffect)(()=>{try{window.localStorage.setItem(I.bom,JSON.stringify(i))}catch{}},[i]),(0,h.useEffect)(()=>{try{window.localStorage.setItem(I.steps,JSON.stringify(o))}catch{}},[o]),(0,h.useEffect)(()=>{try{window.localStorage.setItem(I.firmware,JSON.stringify(c))}catch{}},[c]),(0,h.useEffect)(()=>{try{window.localStorage.setItem(I.contact,JSON.stringify(u))}catch{}},[u]);let b=e=>{a(t=>{let n=t[e],r=e.startsWith(`owned-`)?n===!1:!n;return{...t,[e]:r}})},x=e=>{s(t=>({...t,[e]:!t[e]}))},S=e=>{l(t=>({...t,gyroZSign:e}))},ee=c.pairingPin??`123456`,te=u.pairingPin??`123456`,C=m.systemState===`IDLE_SLEEP`,w=!C&&_,T=e=>{let t=e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,8);l(e=>({...e,pairingPin:t}))},ne=()=>{let e=Fe(ee);l(t=>({...t,pairingPin:e})),d(t=>({...t,pairingPin:e}))},re=()=>{let e=ut(c),t=new Blob([e],{type:`text/plain;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=c.edition===`v2.6.0-ble`?`esp32_smart_bike_v2_6_5_ble.ino`:`esp32_smart_bike_v2_5_1.ino`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(n)};return(0,F.jsxs)(`div`,{className:`min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900`,children:[(0,F.jsxs)(`header`,{className:`sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200`,children:[(0,F.jsxs)(`div`,{className:`max-w-7xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-8`,children:[(0,F.jsx)(`button`,{type:`button`,onClick:()=>t(`simulator`),className:`text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer`,children:`ESP32 智慧車燈 v2.6.5`}),(0,F.jsx)(`nav`,{"aria-label":`主要功能導覽`,className:`hidden md:flex items-center gap-7 text-sm font-medium`,children:Vt.map(n=>{let r=e===n.id;return(0,F.jsx)(`button`,{type:`button`,"aria-current":r?`page`:void 0,onClick:()=>t(n.id),className:`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${r?`border-blue-600 text-slate-900 font-semibold`:`border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300`}`,children:n.label},n.id)})}),(0,F.jsx)(`div`,{className:`shrink-0`,children:(0,F.jsxs)(`button`,{type:`button`,onClick:re,className:`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer`,children:[(0,F.jsx)(ae,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`下載 .ino 韌體`]})})]}),(0,F.jsx)(`nav`,{"aria-label":`行動版功能導覽`,className:`md:hidden border-t border-slate-100 px-3 py-1.5 flex items-center gap-1 overflow-x-auto bg-white`,children:Vt.map(n=>{let r=e===n.id;return(0,F.jsx)(`button`,{type:`button`,"aria-current":r?`page`:void 0,onClick:()=>t(n.id),className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${r?`bg-blue-600 text-white`:`text-slate-600 hover:bg-slate-100 hover:text-slate-900`}`,children:n.label},n.id)})})]}),(0,F.jsxs)(`main`,{className:`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-9`,children:[e===`simulator`&&(0,F.jsx)(Rt,{gyroZSign:c.gyroZSign,onGyroZSignChange:S,sensors:f,setSensors:p,bikeState:m,setBikeState:g,bleConnected:w,onToggleBleConnected:()=>{C||v(e=>!e)},esp32Pin:ee,appPin:te,onEsp32PinChange:T,onSyncPinsToApp:ne,onOpenAndroidApp:()=>t(`android`)}),e===`android`&&(0,F.jsx)(Et,{contact:u,onContactChange:d,sensors:f,setSensors:p,bikeState:m,setBikeState:g,bleConnected:w,onToggleBleConnected:()=>{C||v(e=>!e)},esp32Pin:ee,onOpenSimulator:()=>t(`simulator`)}),e===`pinout`&&(0,F.jsx)(Pt,{}),e===`build`&&(0,F.jsxs)(`div`,{className:`space-y-6`,children:[(0,F.jsxs)(`div`,{className:`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg`,children:[(0,F.jsx)(`button`,{type:`button`,onClick:()=>r(`bom`),className:`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${n===`bom`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`硬體物料盤點（BOM）`}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>r(`steps`),className:`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${n===`steps`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`實裝 4 步通關指引`})]}),n===`bom`?(0,F.jsx)(jt,{checkedIds:i,onToggleItem:b,onResetChecklist:()=>a({})}):(0,F.jsx)(Mt,{completedSubtasks:o,onToggleSubtask:x,gyroZSign:c.gyroZSign,onGyroZSignChange:S,onOpenFirmware:()=>t(`firmware`)})]}),e===`firmware`&&(0,F.jsx)(Nt,{config:c,onConfigChange:l,onDownloadIno:re})]}),(0,F.jsx)(`footer`,{className:`border-t border-slate-200 bg-white`,children:(0,F.jsxs)(`div`,{className:`max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500`,children:[(0,F.jsx)(`span`,{children:`ESP32 智慧腳踏車燈組 v2.5.1 / v2.6.5-BLE · 專案交接與 Android 懸浮伴侶藍圖`}),(0,F.jsx)(`span`,{className:`font-mono`,children:`8P + 4P + 2P · BLE GATT · PIN AUTH · REMOTE UNLOCK`})]})})]})}(0,A.createRoot)(document.getElementById(`root`)).render((0,F.jsx)(Ht,{}));
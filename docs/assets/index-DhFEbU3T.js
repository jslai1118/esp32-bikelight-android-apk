var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,D());else{var t=n(l);t!==null&&re(x,t.startTime-e)}}}var S=!1,ee=-1,C=5,w=-1;function T(){return g?!0:!(e.unstable_now()-w<C)}function E(){if(g=!1,S){var t=e.unstable_now();w=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ee),ee=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&T());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&re(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?D():S=!1}}}var D;if(typeof y==`function`)D=function(){y(E)};else if(typeof MessageChannel<`u`){var te=new MessageChannel,ne=te.port2;te.port1.onmessage=E,D=function(){ne.postMessage(null)}}else D=function(){_(E,0)};function re(t,n){ee=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):C=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ee),ee=-1):h=!0,re(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,D()))),r},e.unstable_shouldYield=T,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var ee=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e,t){return E(e.type,t,e.props)}function te(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ne(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var re=/\/+/g;function ie(e,t){return typeof e==`object`&&e&&e.key!=null?ne(``+e.key):t.toString(36)}function ae(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function oe(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,oe(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ie(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(re,`$&/`)+`/`),oe(o,r,i,``,function(e){return e})):o!=null&&(te(o)&&(o=D(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(re,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ie(a,u),c+=oe(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ie(a,u++),c+=oe(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return oe(ae(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function se(e,t,n){if(e==null)return e;var r=[],i=0;return oe(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ce(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var le=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ue(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,le)}catch(e){le(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function de(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ue(de.bind(null,e))}var fe={map:se,forEach:function(e,t,n){se(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return se(e,function(){t++}),t},toArray:function(e){return se(e,function(e){return e})||[]},only:function(e){if(!te(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=fe,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=de,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=te,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ce}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ue,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=i();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var a={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=n(),r=i(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,S=null;function ee(e,t,n){return e===n||e===t&&(x=e,!0)}function C(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function w(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function T(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var E=Object.assign,D=Symbol.for(`react.element`),te=Symbol.for(`react.transitional.element`),ne=Symbol.for(`react.portal`),re=Symbol.for(`react.fragment`),ie=Symbol.for(`react.strict_mode`),ae=Symbol.for(`react.profiler`),oe=Symbol.for(`react.consumer`),se=Symbol.for(`react.context`),ce=Symbol.for(`react.forward_ref`),le=Symbol.for(`react.suspense`),ue=Symbol.for(`react.suspense_list`),de=Symbol.for(`react.memo`),fe=Symbol.for(`react.lazy`),pe=Symbol.for(`react.activity`),me=Symbol.for(`react.legacy_hidden`),he=Symbol.for(`react.memo_cache_sentinel`),ge=Symbol.for(`react.view_transition`),_e=Symbol.for(`react.recoverable`),ve=Symbol.iterator;function ye(e){return typeof e!=`object`||!e?null:(e=ve&&e[ve]||e[`@@iterator`],typeof e==`function`?e:null)}var be=Symbol.for(`react.client.reference`);function xe(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case re:return`Fragment`;case ae:return`Profiler`;case ie:return`StrictMode`;case le:return`Suspense`;case ue:return`SuspenseList`;case pe:return`Activity`;case ge:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ne:return`Portal`;case se:return e.displayName||`Context`;case oe:return(e._context.displayName||`Context`)+`.Consumer`;case ce:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case de:return t=e.displayName||null,t===null?xe(e.type)||`Memo`:t;case fe:t=e._payload,e=e._init;try{return xe(e(t))}catch{}}return null}var Se=Array.isArray,O=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ce={pending:!1,data:null,method:null,action:null},we=[],Te=-1;function Ee(e){return{current:e}}function De(e){0>Te||(e.current=we[Te],we[Te]=null,Te--)}function A(e,t){Te++,we[Te]=e.current,e.current=t}var Oe=Ee(null),ke=Ee(null),Ae=Ee(null),je=Ee(null);function Me(e,t){switch(A(Ae,t),A(ke,e),A(Oe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}De(Oe),A(Oe,e)}function Ne(){De(Oe),De(ke),De(Ae)}function Pe(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,A(je,e)),t=Oe.current;var n=dp(t,e.type);t!==n&&(A(ke,e),A(Oe,n))}function Fe(e){ke.current===e&&(De(Oe),De(ke)),je.current===e&&(De(je),sh._currentValue=Ce)}var Ie,Le;function Re(e){if(Ie===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ie=t&&t[1]||``,Le=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ie+e+Le}var ze=!1;function Be(e,t){if(!e||ze)return``;ze=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{ze=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Re(n):``}function Ve(e,t){switch(e.tag){case 26:case 27:case 5:return Re(e.type);case 16:return Re(`Lazy`);case 13:return e.child!==t&&t!==null?Re(`Suspense Fallback`):Re(`Suspense`);case 19:return Re(`SuspenseList`);case 0:case 15:return Be(e.type,!1);case 11:return Be(e.type.render,!1);case 1:return Be(e.type,!0);case 31:return Re(`Activity`);case 30:return Re(`ViewTransition`);default:return``}}function He(e){try{var t=``,n=null;do t+=Ve(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ue=Object.prototype.hasOwnProperty,We=t.unstable_scheduleCallback,Ge=t.unstable_cancelCallback,Ke=t.unstable_shouldYield,qe=t.unstable_requestPaint,Je=t.unstable_now,Ye=t.unstable_getCurrentPriorityLevel,Xe=t.unstable_ImmediatePriority,Ze=t.unstable_UserBlockingPriority,Qe=t.unstable_NormalPriority,$e=t.unstable_LowPriority,et=t.unstable_IdlePriority,tt=t.log,nt=t.unstable_setDisableYieldValue,rt=null,j=null;function it(e){if(typeof tt==`function`&&nt(e),j&&typeof j.setStrictMode==`function`)try{j.setStrictMode(rt,e)}catch{}}var at=Math.clz32?Math.clz32:ct,ot=Math.log,st=Math.LN2;function ct(e){return e>>>=0,e===0?32:31-(ot(e)/st|0)|0}var lt=256,ut=262144,M=4194304;function dt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ft(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=dt(n))):i=dt(o):i=dt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=dt(n))):i=dt(o)):i=dt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function pt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function mt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-at(n),i=1<<r;t|=e[r],n&=~i}return t}function N(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function ht(){var e=M;return M<<=1,!(M&62914560)&&(M=4194304),e}function gt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _t(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function vt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-at(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&yt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function yt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-at(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function bt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-at(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function xt(e,t){var n=t&-t;return n=n&42?1:St(n),(n&(e.suspendedLanes|t))===0?n:0}function St(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function P(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ct(){var e=k.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function wt(e,t){var n=k.p;try{return k.p=e,t()}finally{k.p=n}}var F=Math.random().toString(36).slice(2),Tt=`__reactFiber$`+F,Et=`__reactProps$`+F,Dt=`__reactContainer$`+F,I=`__reactEvents$`+F,Ot=`__reactListeners$`+F,kt=`__reactHandles$`+F,At=`__reactResources$`+F,jt=`__reactMarker$`+F,Mt=`__reactLoad$`+F;function Nt(e){delete e[Tt],delete e[Et],delete e[Ot],delete e[kt]}function Pt(e){var t;if(t=e[Tt])return t;for(var n=e.parentNode;n;){if(t=n[Dt]||n[Tt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Tt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ft(e){if(e=e[Tt]||e[Dt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function It(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Lt(e){var t=e[At];return t||=e[At]={hoistableStyles:new Map,hoistableScripts:new Map}}function Rt(e){e[jt]=!0}function zt(e){e[Mt]=void 0}var Bt=new Set,Vt={};function Ht(e,t){Ut(e,t),Ut(e+`Capture`,t)}function Ut(e,t){for(Vt[e]=t,e=0;e<t.length;e++)Bt.add(t[e])}var Wt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Gt={},Kt={};function qt(e){return Ue.call(Kt,e)?!0:Ue.call(Gt,e)?!1:Wt.test(e)?Kt[e]=!0:(Gt[e]=!0,!1)}var L=!1;function Jt(){var e=L;return L=!1,e}function R(e,t,n){if(qt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Yt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Xt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Zt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Qt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function $t(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function en(e){if(!e._valueTracker){var t=Qt(e)?`checked`:`value`;e._valueTracker=$t(e,t,``+e[t])}}function tn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Qt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var nn=/[\n"\\]/g;function rn(e){return e.replace(nn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function an(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Zt(t)):e.value!==``+Zt(t)&&(e.value=``+Zt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):sn(e,Zt(n)):o===`number`&&e.value==t?sn(e,Zt(e.value)):sn(e,Zt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Zt(s):e.removeAttribute(`name`)}function on(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){en(e);return}n=n==null?``:``+Zt(n),t=t==null?n:``+Zt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),en(e)}function sn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function cn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Zt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ln(e,t,n){t!=null&&(t=``+Zt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Zt(n)}function un(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(Se(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=Zt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),en(e)}function dn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var fn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function pn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||fn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function z(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,L=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(pn(e,i,r),L=!0)}else for(var a in t)t.hasOwnProperty(a)&&pn(e,a,t[a])}function mn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var hn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),gn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function _n(e){return gn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function vn(){}var yn=null;function bn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var xn=null,Sn=null;function Cn(e){var t=Ft(e);if(t&&(e=t.stateNode)){var n=e[Et]||null;switch(e=t.stateNode,t.type){case`input`:if(an(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+rn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Et]||null;if(!i)throw Error(s(90));an(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&tn(r)}break;case`textarea`:ln(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&cn(e,!!n.multiple,t,!1)}}}var wn=!1;function Tn(e,t,n){if(wn)return e(t,n);wn=!0;try{return e(t)}finally{if(wn=!1,(xn!==null||Sn!==null)&&(zd(),xn&&(t=xn,e=Sn,Sn=xn=null,Cn(t),e)))for(t=0;t<e.length;t++)Cn(e[t])}}function En(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Et]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var Dn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,On=!1;if(Dn)try{var kn={};Object.defineProperty(kn,"passive",{get:function(){On=!0}}),window.addEventListener(`test`,kn,kn),window.removeEventListener(`test`,kn,kn)}catch{On=!1}var An=null,jn=null,Mn=null;function Nn(){if(Mn)return Mn;var e,t=jn,n=t.length,r,i=`value`in An?An.value:An.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Mn=i.slice(e,1<r?1-r:void 0)}function Pn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Fn(){return!0}function In(){return!1}function Ln(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Fn:In,this.isPropagationStopped=In,this}return E(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Fn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Fn)},persist:function(){},isPersistent:Fn}),t}var Rn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zn=Ln(Rn),Bn=E({},Rn,{view:0,detail:0}),Vn=Ln(Bn),Hn,Un,Wn,Gn=E({},Bn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Wn&&(Wn&&e.type===`mousemove`?(Hn=e.screenX-Wn.screenX,Un=e.screenY-Wn.screenY):Un=Hn=0,Wn=e),Hn)},movementY:function(e){return`movementY`in e?e.movementY:Un}}),Kn=Ln(Gn),qn=Ln(E({},Gn,{dataTransfer:0})),Jn=Ln(E({},Bn,{relatedTarget:0})),Yn=Ln(E({},Rn,{animationName:0,elapsedTime:0,pseudoElement:0})),Xn=Ln(E({},Rn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Zn=Ln(E({},Rn,{data:0})),Qn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},$n={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},er={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function tr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=er[e])?!!t[e]:!1}function nr(){return tr}var rr=Ln(E({},Bn,{key:function(e){if(e.key){var t=Qn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Pn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?$n[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nr,charCode:function(e){return e.type===`keypress`?Pn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Pn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ir=Ln(E({},Gn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),ar=Ln(E({},Rn,{submitter:0})),or=Ln(E({},Bn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nr})),sr=Ln(E({},Rn,{propertyName:0,elapsedTime:0,pseudoElement:0})),cr=Ln(E({},Gn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),lr=Ln(E({},Rn,{newState:0,oldState:0,source:0})),ur=[9,13,27,32],dr=Dn&&`CompositionEvent`in window,fr=null;Dn&&`documentMode`in document&&(fr=document.documentMode);var pr=Dn&&`TextEvent`in window&&!fr,mr=Dn&&(!dr||fr&&8<fr&&11>=fr),hr=` `,gr=!1;function _r(e,t){switch(e){case`keyup`:return ur.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function vr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var yr=!1;function br(e,t){switch(e){case`compositionend`:return vr(t);case`keypress`:return t.which===32?(gr=!0,hr):null;case`textInput`:return e=t.data,e===hr&&gr?null:e;default:return null}}function xr(e,t){if(yr)return e===`compositionend`||!dr&&_r(e,t)?(e=Nn(),Mn=jn=An=null,yr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return mr&&t.locale!==`ko`?null:t.data;default:return null}}var Sr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Sr[e.type]:t===`textarea`}function wr(e,t,n,r){xn?Sn?Sn.push(r):Sn=[r]:xn=r,t=Jf(t,`onChange`),0<t.length&&(n=new zn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Tr=null,Er=null;function Dr(e){Vf(e,0)}function Or(e){if(tn(It(e)))return e}function kr(e,t){if(e===`change`)return t}var Ar=!1;if(Dn){var jr;if(Dn){var Mr=`oninput`in document;if(!Mr){var Nr=document.createElement(`div`);Nr.setAttribute(`oninput`,`return;`),Mr=typeof Nr.oninput==`function`}jr=Mr}else jr=!1;Ar=jr&&(!document.documentMode||9<document.documentMode)}function Pr(){Tr&&(Tr.detachEvent(`onpropertychange`,Fr),Er=Tr=null)}function Fr(e){if(e.propertyName===`value`&&Or(Er)){var t=[];wr(t,Er,e,bn(e)),Tn(Dr,t)}}function Ir(e,t,n){e===`focusin`?(Pr(),Tr=t,Er=n,Tr.attachEvent(`onpropertychange`,Fr)):e===`focusout`&&Pr()}function Lr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Or(Er)}function Rr(e,t){if(e===`click`)return Or(t)}function zr(e,t){if(e===`input`||e===`change`)return Or(t)}function Br(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Vr=typeof Object.is==`function`?Object.is:Br;function Hr(e,t){if(Vr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ue.call(t,i)||!Vr(e[i],t[i]))return!1}return!0}function Ur(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Wr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Gr(e,t){var n=Wr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Wr(n)}}function Kr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Kr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function qr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ur(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ur(e.document)}return t}function Jr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Yr=Dn&&`documentMode`in document&&11>=document.documentMode,Xr=null,Zr=null,Qr=null,$r=!1;function ei(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;$r||Xr==null||Xr!==Ur(r)||(r=Xr,`selectionStart`in r&&Jr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Qr&&Hr(Qr,r)||(Qr=r,r=Jf(Zr,`onSelect`),0<r.length&&(t=new zn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Xr)))}function ti(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ni={animationend:ti(`Animation`,`AnimationEnd`),animationiteration:ti(`Animation`,`AnimationIteration`),animationstart:ti(`Animation`,`AnimationStart`),transitionrun:ti(`Transition`,`TransitionRun`),transitionstart:ti(`Transition`,`TransitionStart`),transitioncancel:ti(`Transition`,`TransitionCancel`),transitionend:ti(`Transition`,`TransitionEnd`)},ri={},ii={};Dn&&(ii=document.createElement(`div`).style,`AnimationEvent`in window||(delete ni.animationend.animation,delete ni.animationiteration.animation,delete ni.animationstart.animation),`TransitionEvent`in window||delete ni.transitionend.transition);function ai(e){if(ri[e])return ri[e];if(!ni[e])return e;var t=ni[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ii)return ri[e]=t[n];return e}var oi=ai(`animationend`),si=ai(`animationiteration`),ci=ai(`animationstart`),li=ai(`transitionrun`),ui=ai(`transitionstart`),di=ai(`transitioncancel`),fi=ai(`transitionend`),pi=new Map,mi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);mi.push(`scrollEnd`);function hi(e,t){pi.set(e,t),Ht(t,[e])}var gi=0;function _i(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=gi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function vi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function yi(e,t){return e=vi(e),t=vi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var bi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},xi=[],Si=0,Ci=0;function wi(){for(var e=Si,t=Ci=Si=0;t<e;){var n=xi[t];xi[t++]=null;var r=xi[t];xi[t++]=null;var i=xi[t];xi[t++]=null;var a=xi[t];if(xi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Oi(n,i,a)}}function Ti(e,t,n,r){xi[Si++]=e,xi[Si++]=t,xi[Si++]=n,xi[Si++]=r,Ci|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ei(e,t,n,r){return Ti(e,t,n,r),ki(e)}function Di(e,t){return Ti(e,null,null,t),ki(e)}function Oi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-at(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ki(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ai={};function ji(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(e,t,n,r){return new ji(e,t,n,r)}function Ni(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pi(e,t){var n=e.alternate;return n===null?(n=Mi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Fi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ii(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Ni(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,Oe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case pe:return e=Mi(31,n,t,i),e.elementType=pe,e.lanes=a,e;case re:return Li(n.children,i,a,t);case ie:o=8,i|=24;break;case ae:return e=Mi(12,n,t,i|2),e.elementType=ae,e.lanes=a,e;case le:return e=Mi(13,n,t,i),e.elementType=le,e.lanes=a,e;case ue:return e=Mi(19,n,t,i),e.elementType=ue,e.lanes=a,e;case me:case ge:return e=i|32,e=Mi(30,n,t,e),e.elementType=ge,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case se:o=10;break e;case oe:o=9;break e;case ce:o=11;break e;case de:o=14;break e;case fe:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Mi(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Li(e,t,n,r){return e=Mi(7,e,r,t),e.lanes=n,e}function Ri(e,t,n){return e=Mi(6,e,null,t),e.lanes=n,e}function zi(e){var t=Mi(18,null,null,0);return t.stateNode=e,t}function Bi(e,t,n){return t=Mi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Vi=new WeakMap;function Hi(e,t){if(typeof e==`object`&&e){var n=Vi.get(e);return n===void 0?(t={value:e,source:t,stack:He(t)},Vi.set(e,t),t):n}return{value:e,source:t,stack:He(t)}}var Ui=[],Wi=0,Gi=null,Ki=0,qi=[],Ji=0,Yi=null,Xi=1,Zi=``;function Qi(e,t){Ui[Wi++]=Ki,Ui[Wi++]=Gi,Gi=e,Ki=t}function $i(e,t,n){qi[Ji++]=Xi,qi[Ji++]=Zi,qi[Ji++]=Yi,Yi=e;var r=Xi;e=Zi;var i=32-at(r)-1;r&=~(1<<i),n+=1;var a=32-at(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Xi=1<<32-at(t)+i|n<<i|r,Zi=a+e}else Xi=1<<a|n<<i|r,Zi=e}function ea(e){e.return!==null&&(Qi(e,1),$i(e,1,0))}function ta(e){for(;e===Gi;)Gi=Ui[--Wi],Ui[Wi]=null,Ki=Ui[--Wi],Ui[Wi]=null;for(;e===Yi;)Yi=qi[--Ji],qi[Ji]=null,Zi=qi[--Ji],qi[Ji]=null,Xi=qi[--Ji],qi[Ji]=null}function na(e,t){qi[Ji++]=Xi,qi[Ji++]=Zi,qi[Ji++]=Yi,Xi=t.id,Zi=t.overflow,Yi=e}var ra=null,B=null,V=!1,ia=null,aa=!1,oa=Error(s(519));function sa(e){throw pa(Hi(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),oa}function ca(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Tt]=e,t[Et]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),on(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),un(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=vn),t=!0):t=!1,t||sa(e,!0)}function la(e){for(ra=e.return;ra;)switch(ra.tag){case 5:case 31:case 13:aa=!1;return;case 27:case 3:aa=!0;return;default:ra=ra.return}}function ua(e){if(e!==ra)return!1;if(!V)return la(e),V=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&B&&sa(e),la(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));B=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));B=dm(e)}else t===27?(t=B,Sp(e.type)?(e=um,um=null,B=e):B=t):B=ra?lm(e.stateNode.nextSibling):null;return!0}function da(){B=ra=null,V=!1}function fa(){var e=ia;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),ia=null),e}function pa(e){ia===null?ia=[e]:ia.push(e)}var ma=Ee(null),ha=null,ga=null;function _a(e,t,n){A(ma,t._currentValue),t._currentValue=n}function va(e){e._currentValue=ma.current,De(ma)}function ya(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ba(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),ya(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),ya(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),ya(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function xa(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Vr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===je.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&ba(t,e,n,r),t.flags|=262144,e!==null}function Sa(e){for(e=e.firstContext;e!==null;){if(!Vr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ca(e){ha=e,ga=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function wa(e){return Ea(ha,e)}function Ta(e,t){return ha===null&&Ca(e),Ea(e,t)}function Ea(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ga===null){if(e===null)throw Error(s(308));ga=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ga=ga.next=t;return n}var Da=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Oa=t.unstable_scheduleCallback,ka=t.unstable_NormalPriority,Aa={$$typeof:se,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ja(){return{controller:new Da,data:new Map,refCount:0}}function Ma(e){e.refCount--,e.refCount===0&&Oa(ka,function(){e.controller.abort()})}function Na(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Pa=null;function Fa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ia=null,La=0,Ra=0,za=null;function Ba(e,t){if(Ia===null){var n=Ia=[];La=0,Ra=Pf(),za={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return La++,t.then(Va,Va),t}function Va(){if(--La===0&&(Pa=null,Ia!==null)){za!==null&&(za.status=`fulfilled`);var e=Ia;Ia=null,Ra=0,za=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ha(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ua=O.S;O.S=function(e,t){if(hd=Je(),typeof t==`object`&&t&&typeof t.then==`function`&&Ba(e,t),Pa!==null)for(var n=bf;n!==null;)Na(n,Pa),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Na(r,n),r=r.next;if(Ra!==0){r=Pa,r===null&&(r=Pa=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ua!==null&&Ua(e,t)};var Wa=Ee(null);function Ga(){var e=Wa.current;return e===null?q.pooledCache:e}function Ka(e,t){t===null?A(Wa,Wa.current):A(Wa,t.pool)}function qa(){var e=Ga();return e===null?null:{parent:Aa._currentValue,pool:e}}var Ja=Error(s(460)),Ya=Error(s(474)),Xa=Error(s(542)),Za={then:function(){}};function Qa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function $a(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(vn,vn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ro(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(vn,vn);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ro(e),e}throw to=t,Ja}}function eo(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(to=e,Ja):e}}var to=null;function no(){if(to===null)throw Error(s(459));var e=to;return to=null,e}function ro(e){if(e===Ja||e===Xa)throw Error(s(483))}var io=null,ao=0;function oo(e){var t=ao;return ao+=1,io===null&&(io=[]),$a(io,e,t)}function so(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function co(e,t){throw t.$$typeof===D?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function lo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Pi(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ri(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===re?(e=d(e,t,n.props.children,r,n.key),so(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===fe&&eo(a)===t.type)?(t=i(t,n.props),so(t,n),t.return=e,t):(t=Ii(n.type,n.key,n.props,null,e.mode,r),so(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Bi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Li(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ri(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case te:return n=Ii(t.type,t.key,t.props,null,e.mode,n),so(n,t),n.return=e,n;case ne:return t=Bi(t,e.mode,n),t.return=e,t;case fe:return t=eo(t),f(e,t,n)}if(Se(t)||ye(t))return t=Li(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,oo(t),n);if(t.$$typeof===se)return f(e,Ta(e,t),n);co(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case te:return n.key===i?l(e,t,n,r):null;case ne:return n.key===i?u(e,t,n,r):null;case fe:return n=eo(n),p(e,t,n,r)}if(Se(n)||ye(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,oo(n),r);if(n.$$typeof===se)return p(e,t,Ta(e,n),r);co(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case te:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ne:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case fe:return r=eo(r),m(e,t,n,r,i)}if(Se(r)||ye(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,oo(r),i);if(r.$$typeof===se)return m(e,t,n,Ta(t,r),i);co(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),V&&Qi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return V&&Qi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),V&&Qi(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),V&&Qi(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return V&&Qi(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),V&&Qi(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===re&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case te:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===re){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),so(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===fe&&eo(l)===r.type){n(e,r.sibling),c=i(r,a.props),so(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===re?(c=Li(a.props.children,e.mode,c,a.key),so(c,a),c.return=e,e=c):(c=Ii(a.type,a.key,a.props,null,e.mode,c),so(c,a),c.return=e,e=c)}return o(e);case ne:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Bi(a,e.mode,c),c.return=e,e=c}return o(e);case fe:return a=eo(a),_(e,r,a,c)}if(Se(a))return h(e,r,a,c);if(ye(a)){if(l=ye(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,oo(a),c);if(a.$$typeof===se)return _(e,r,Ta(e,a),c);co(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Ri(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{ao=0;var i=_(e,t,n,r);return io=null,i}catch(t){if(t===Ja||t===Xa)throw t;var a=Mi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var uo=lo(!0),fo=lo(!1),po=!1;function mo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ho(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function go(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _o(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ki(e),Oi(e,null,n),t}return Ti(e,r,t,n),ki(e)}function vo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,bt(e,n)}}function yo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var bo=!1;function xo(){if(bo){var e=za;if(e!==null)throw e}}function So(e,t,n,r){bo=!1;var i=e.updateQueue;po=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===Ra&&(bo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=E({},d,f);break e;case 2:po=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function Co(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function wo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Co(n[e],t)}var To=Ee(null),Eo=Ee(0);function Do(e,t){e=id,A(Eo,e),A(To,t),id=e|t.baseLanes}function Oo(){A(Eo,id),A(To,To.current)}function ko(){id=Eo.current,De(To),De(Eo)}var Ao=Ee(null),jo=null;function Mo(e){var t=e.alternate;A(Lo,Lo.current&1),A(Ao,e),jo===null&&(t===null||To.current!==null||t.memoizedState!==null)&&(jo=e)}function No(e){A(Lo,Lo.current),A(Ao,e),jo===null&&(jo=e)}function Po(e){e.tag===22?(A(Lo,Lo.current),A(Ao,e),jo===null&&(jo=e)):Fo()}function Fo(){A(Lo,Lo.current),A(Ao,Ao.current)}function Io(e){De(Ao),jo===e&&(jo=null),De(Lo)}var Lo=Ee(0);function Ro(e,t){A(Ao,Ao.current),A(Lo,t)}function zo(e){De(Lo),De(Ao),jo===e&&(jo=null)}function Bo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Vo=0,H=null,U=null,Ho=null,Uo=!1,Wo=!1,Go=!1,Ko=0,qo=0,Jo=null,Yo=0;function Xo(){throw Error(s(321))}function Zo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Vr(e[n],t[n]))return!1;return!0}function Qo(e,t,n,r,i,a){return Vo=a,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?hc:gc,Go=!1,a=n(r,i),Go=!1,Wo&&(a=es(t,n,r,i)),$o(e),a}function $o(e){O.H=mc;var t=U!==null&&U.next!==null;if(Vo=0,Ho=U=H=null,Uo=!1,qo=0,Jo=null,t)throw Error(s(300));e===null||Nc||(e=e.dependencies,e!==null&&Sa(e)&&(Nc=!0))}function es(e,t,n,r){H=e;var i=0;do{if(Wo&&(Jo=null),qo=0,Wo=!1,25<=i)throw Error(s(301));if(i+=1,Ho=U=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}O.H=_c,a=t(n,r)}while(Wo);return a}function ts(){var e=O.H,t=e.useState()[0];return t=typeof t.then==`function`?cs(t):t,e=e.useState()[0],(U===null?null:U.memoizedState)!==e&&(H.flags|=1024),t}function ns(){var e=Ko!==0;return Ko=0,e}function rs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function is(e){if(Uo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Uo=!1}Vo=0,Ho=U=H=null,Wo=!1,qo=Ko=0,Jo=null}function as(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ho===null?H.memoizedState=Ho=e:Ho=Ho.next=e,Ho}function os(){if(U===null){var e=H.alternate;e=e===null?null:e.memoizedState}else e=U.next;var t=Ho===null?H.memoizedState:Ho.next;if(t!==null)Ho=t,U=e;else{if(e===null)throw H.alternate===null?Error(s(467)):Error(s(310));U=e,e={memoizedState:U.memoizedState,baseState:U.baseState,baseQueue:U.baseQueue,queue:U.queue,next:null},Ho===null?H.memoizedState=Ho=e:Ho=Ho.next=e}return Ho}function ss(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function cs(e){var t=qo;return qo+=1,Jo===null&&(Jo=[]),e=$a(Jo,e,t),t=H,(Ho===null?t.memoizedState:Ho.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?hc:gc),e}function ls(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return cs(e);if(e.$$typeof===_e)return;if(e.$$typeof===se)return wa(e)}throw Error(s(438,String(e)))}function us(e){var t=null,n=H.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=H.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ss(),H.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=he;return t.index++,n}function ds(e,t){return typeof t==`function`?t(e):t}function fs(e){return ps(os(),U,e)}function ps(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Vo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ra&&(d=!0);else if((Vo&p)===p){u=u.next,p===Ra&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,H.lanes|=p,od|=p;f=u.action,Go&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,H.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Vr(a,e.memoizedState)&&(Nc=!0,d&&(n=za,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function ms(e){var t=os(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Vr(a,t.memoizedState)||(Nc=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function hs(e,t,n){var r=H,i=os(),a=V;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Vr((U||i).memoizedState,n);if(o&&(i.memoizedState=n,Nc=!0),i=i.queue,Bs(vs.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||Ho!==null&&!!(Ho.memoizedState.tag&1),Fs(e?9:8,{destroy:void 0},_s.bind(null,r,i,n,t),null),e){if(r.flags|=2048,q===null)throw Error(s(349));a||Vo&127||gs(r,t,n)}return n}function gs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=H.updateQueue,t===null?(t=ss(),H.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function _s(e,t,n,r){t.value=n,t.getSnapshot=r,ys(t)&&bs(e)}function vs(e,t,n){return n(function(){ys(t)&&bs(e)})}function ys(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Vr(e,n)}catch{return!0}}function bs(e){var t=Di(e,2);t!==null&&Pd(t,e,2)}function xs(e){var t=as();if(typeof e==`function`){var n=e;if(e=n(),Go){it(!0);try{n()}finally{it(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ds,lastRenderedState:e},t}function Ss(e,t,n,r){return e.baseState=n,ps(e,U,typeof r==`function`?r:ds)}function Cs(e,t,n,r,i){if(dc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};O.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,ws(t,a)):(a.next=n.next,t.pending=n.next=a)}}function ws(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=O.T,o={};o.types=a===null?null:a.types,O.T=o;try{var s=n(i,r),c=O.S;c!==null&&c(o,s),Ts(e,t,s)}catch(n){Ds(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),O.T=a}}else try{a=n(i,r),Ts(e,t,a)}catch(n){Ds(e,t,n)}}function Ts(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Es(e,t,n)},function(n){return Ds(e,t,n)}):Es(e,t,n)}function Es(e,t,n){t.status=`fulfilled`,t.value=n,Os(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,ws(e,n)))}function Ds(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Os(t),t=t.next;while(t!==r)}e.action=null}function Os(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ks(e,t){return t}function As(e,t){if(V){var n=q.formState;if(n!==null){e:{var r=H;if(V){if(B){t:{for(var i=B,a=aa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){B=lm(i.nextSibling),r=i.data===`F!`;break e}}sa(r)}r=!1}r&&(t=n[0])}}return n=as(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ks,lastRenderedState:t},n.queue=r,n=cc.bind(null,H,r),r.dispatch=n,r=xs(!1),a=uc.bind(null,H,!1,r.queue),r=as(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Cs.bind(null,H,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function js(e){return Ms(os(),U,e)}function Ms(e,t,n){if(t=ps(e,t,ks)[0],e=fs(ds)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=cs(t)}catch(e){throw e===Ja?Xa:e}else r=t;t=os();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(H.flags|=2048,Fs(9,{destroy:void 0},Ns.bind(null,i,n),null)),[r,a,e]}function Ns(e,t){e.action=t}function Ps(e){var t=os(),n=U;if(n!==null)return Ms(t,n,e);os(),t=t.memoizedState,n=os();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Fs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=H.updateQueue,t===null&&(t=ss(),H.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Is(){return os().memoizedState}function Ls(e,t,n,r){var i=as();H.flags|=e,i.memoizedState=Fs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Rs(e,t,n,r){var i=os();r=r===void 0?null:r;var a=i.memoizedState.inst;U!==null&&r!==null&&Zo(r,U.memoizedState.deps)?i.memoizedState=Fs(t,a,n,r):(H.flags|=e,i.memoizedState=Fs(1|t,a,n,r))}function zs(e,t){Ls(8390656,8,e,t)}function Bs(e,t){Rs(2048,8,e,t)}function Vs(e){H.flags|=4;var t=H.updateQueue;if(t===null)t=ss(),H.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Hs(e){var t=os().memoizedState;return Vs({ref:t,nextImpl:e}),function(){if(K&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Us(e,t){return Rs(4,2,e,t)}function Ws(e,t){return Rs(4,4,e,t)}function Gs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ks(e,t,n){n=n==null?null:n.concat([e]),Rs(4,4,Gs.bind(null,t,e),n)}function qs(){}function Js(e,t){var n=os();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Zo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ys(e,t){var n=os();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Zo(t,r[1]))return r[0];if(r=e(),Go){it(!0);try{e()}finally{it(!1)}}return n.memoizedState=[r,t],r}function Xs(e,t,n){return n===void 0||Vo&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),H.lanes|=e,od|=e,n)}function Zs(e,t,n,r){return Vr(n,t)?n:To.current===null?!(Vo&106)||Vo&0x40000000&&!(Y&261930)?(Nc=!0,e.memoizedState=n):(e=Md(),H.lanes|=e,od|=e,t):(e=Xs(e,n,r),Vr(e,t)||(Nc=!0),e)}function Qs(e,t,n,r,i){var a=k.p;k.p=a!==0&&8>a?a:8;var o=O.T,s={};s.types=o===null?null:o.types,O.T=s,uc(e,!1,t,n);try{var c=i(),l=O.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?lc(e,t,Ha(c,r),jd(e)):lc(e,t,r,jd(e))}catch(n){lc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{k.p=a,o!==null&&s.types!==null&&(o.types=s.types),O.T=o}}function $s(){}function ec(e,t,n,r){if(e.tag!==5)throw Error(s(476));Qs(e,tc(e).queue,t,Ce,n===null?$s:function(){return nc(e),n(r)})}function tc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ce,baseState:Ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ds,lastRenderedState:Ce},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ds,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function nc(e){var t=tc(e);t.next===null&&(t=e.alternate.memoizedState),lc(e,t.next.queue,{},jd())}function rc(){return wa(sh)}function ic(){return os().memoizedState}function ac(){return os().memoizedState}function oc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=go(n);var r=_o(t,e,n);r!==null&&(Pd(r,t,n),vo(r,t,n)),t={cache:ja()},e.payload=t;return}t=t.return}}function sc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},dc(e)?fc(t,n):(n=Ei(e,t,n,r),n!==null&&(Pd(n,e,r),pc(n,t,r)))}function cc(e,t,n){lc(e,t,n,jd())}function lc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(dc(e))fc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Vr(s,o))return Ti(e,t,i,0),q===null&&wi(),!1}catch{}if(n=Ei(e,t,i,r),n!==null)return Pd(n,e,r),pc(n,t,r),!0}return!1}function uc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},dc(e)){if(t)throw Error(s(479))}else t=Ei(e,n,r,2),t!==null&&Pd(t,e,2)}function dc(e){var t=e.alternate;return e===H||t!==null&&t===H}function fc(e,t){Wo=Uo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function pc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,bt(e,n)}}var mc={readContext:wa,use:ls,useCallback:Xo,useContext:Xo,useEffect:Xo,useImperativeHandle:Xo,useLayoutEffect:Xo,useInsertionEffect:Xo,useMemo:Xo,useReducer:Xo,useRef:Xo,useState:Xo,useDebugValue:Xo,useDeferredValue:Xo,useTransition:Xo,useSyncExternalStore:Xo,useId:Xo,useHostTransitionStatus:Xo,useFormState:Xo,useActionState:Xo,useOptimistic:Xo,useMemoCache:Xo,useCacheRefresh:Xo,useEffectEvent:Xo},hc={readContext:wa,use:ls,useCallback:function(e,t){return as().memoizedState=[e,t===void 0?null:t],e},useContext:wa,useEffect:zs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Ls(4194308,4,Gs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ls(4194308,4,e,t)},useInsertionEffect:function(e,t){Ls(4,2,e,t)},useMemo:function(e,t){var n=as();t=t===void 0?null:t;var r=e();if(Go){it(!0);try{e()}finally{it(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=as();if(n!==void 0){var i=n(t);if(Go){it(!0);try{n(t)}finally{it(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=sc.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=as();return e={current:e},t.memoizedState=e},useState:function(e){e=xs(e);var t=e.queue,n=cc.bind(null,H,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:qs,useDeferredValue:function(e,t){return Xs(as(),e,t)},useTransition:function(){var e=xs(!1);return e=Qs.bind(null,H,e.queue,!0,!1),as().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=H,i=as();if(V){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),q===null)throw Error(s(349));Y&127||gs(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,zs(vs.bind(null,r,a,e),[e]),r.flags|=2048,Fs(9,{destroy:void 0},_s.bind(null,r,a,n,t),null),n},useId:function(){var e=as(),t=q.identifierPrefix;if(V){var n=Zi,r=Xi;n=(r&~(1<<32-at(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Ko++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Yo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:rc,useFormState:As,useActionState:As,useOptimistic:function(e){var t=as();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=uc.bind(null,H,!0,n),n.dispatch=t,[e,t]},useMemoCache:us,useCacheRefresh:function(){return as().memoizedState=oc.bind(null,H)},useEffectEvent:function(e){var t=as(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},gc={readContext:wa,use:ls,useCallback:Js,useContext:wa,useEffect:Bs,useImperativeHandle:Ks,useInsertionEffect:Us,useLayoutEffect:Ws,useMemo:Ys,useReducer:fs,useRef:Is,useState:function(){return fs(ds)},useDebugValue:qs,useDeferredValue:function(e,t){return Zs(os(),U.memoizedState,e,t)},useTransition:function(){var e=fs(ds)[0],t=os().memoizedState;return[typeof e==`boolean`?e:cs(e),t]},useSyncExternalStore:hs,useId:ic,useHostTransitionStatus:rc,useFormState:js,useActionState:js,useOptimistic:function(e,t){return Ss(os(),U,e,t)},useMemoCache:us,useCacheRefresh:ac,useEffectEvent:Hs},_c={readContext:wa,use:ls,useCallback:Js,useContext:wa,useEffect:Bs,useImperativeHandle:Ks,useInsertionEffect:Us,useLayoutEffect:Ws,useMemo:Ys,useReducer:ms,useRef:Is,useState:function(){return ms(ds)},useDebugValue:qs,useDeferredValue:function(e,t){var n=os();return U===null?Xs(n,e,t):Zs(n,U.memoizedState,e,t)},useTransition:function(){var e=ms(ds)[0],t=os().memoizedState;return[typeof e==`boolean`?e:cs(e),t]},useSyncExternalStore:hs,useId:ic,useHostTransitionStatus:rc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){var n=os();return U===null?(n.baseState=e,[e,n.queue.dispatch]):Ss(n,U,e,t)},useMemoCache:us,useCacheRefresh:ac,useEffectEvent:Hs};function vc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:E({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var yc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=go(r);i.payload=t,n!=null&&(i.callback=n),t=_o(e,i,r),t!==null&&(Pd(t,e,r),vo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=go(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=_o(e,i,r),t!==null&&(Pd(t,e,r),vo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=go(n);r.tag=2,t!=null&&(r.callback=t),t=_o(e,r,n),t!==null&&(Pd(t,e,n),vo(t,e,n))}};function bc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Hr(n,r)||!Hr(i,a):!0}function xc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&yc.enqueueReplaceState(t,t.state,null)}function Sc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=E({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Cc(e){bi(e)}function wc(e){console.error(e)}function Tc(e){bi(e)}function Ec(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Dc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Oc(e,t,n){return n=go(n),n.tag=3,n.payload={element:null},n.callback=function(){Ec(e,t)},n}function kc(e){return e=go(e),e.tag=3,e}function Ac(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Dc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Dc(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function jc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&xa(t,n,i,!0),n=Ao.current,n!==null){switch(n.tag){case 31:case 13:case 19:return jo===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Za?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===Za?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(V)return t=Ao.current,t===null?(r!==oa&&(t=Error(s(423),{cause:r}),pa(Hi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Hi(r,n),i=Oc(e.stateNode,r,i),yo(e,i),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==oa&&(e=Error(s(422),{cause:r}),pa(Hi(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Hi(a,n),dd===null?dd=[a]:dd.push(a),ad!==4&&(ad=2),t===null)return!0;r=Hi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Oc(n.stateNode,r,e),yo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(vd===null||!vd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=kc(i),Ac(i,e,n,r),yo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Mc=Error(s(461)),Nc=!1;function Pc(e,t,n,r){t.child=e===null?fo(t,null,n,r):uo(t,e.child,n,r)}function Fc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ca(t),r=Qo(e,t,n,o,a,i),s=ns(),e!==null&&!Nc?(rs(e,t,i),ll(e,t,i)):(V&&s&&ea(t),t.flags|=1,Pc(e,t,r,i),t.child)}function Ic(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ni(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Lc(e,t,a,r,i)):(e=Ii(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ul(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Hr:n,n(o,r)&&e.ref===t.ref)return ll(e,t,i)}return t.flags|=1,e=Pi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Lc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Hr(a,r)&&e.ref===t.ref){if(Nc=!1,t.pendingProps=r=a,ul(e,i))e.flags&131072&&(Nc=!0);else return t.lanes=e.lanes,ll(e,t,i)}}return Gc(e,t,n,r,i)}function Rc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Bc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ka(t,a===null?null:a.cachePool),a===null?Oo():Do(t,a),Po(t);else return r=t.lanes=536870912,Bc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ka(t,null),Oo(),Fo()):(Ka(t,a.cachePool),Do(t,a),Fo(),t.memoizedState=null);return Pc(e,t,i,n),t.child}function zc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Bc(e,t,n,r,i){var a=Ga();return a=a===null?null:{parent:Aa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ka(t,null),Oo(),Po(t),e!==null&&xa(e,t,r,!0),t.childLanes=i,null}function Vc(e,t){return t=el({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Hc(e,t,n){return uo(t,e.child,null,n),e=Vc(t,t.pendingProps),e.flags|=2,Io(t),t.memoizedState=null,e}function Uc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(V){if(r.mode===`hidden`)return e=Vc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},zc(null,e);if(No(t),(e=B)?(e=am(e,aa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Yi===null?null:{id:Xi,overflow:Zi},retryLane:536870912,hydrationErrors:null},n=zi(e),n.return=t,t.child=n,ra=t,B=null)):e=null,e===null)throw sa(t);return t.lanes=536870912,null}return Vc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(No(t),i){if(t.flags&256)t.flags&=-257,t=Hc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(Nc||xa(e,t,n,!1),i=(n&e.childLanes)!==0,Nc||i){if(To.current===null){if(r=q,r!==null&&(o=xt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,Di(e,o),Pd(r,e,o),Mc;Kd()}t=Hc(e,t,n)}else e=a.treeContext,B=lm(o.nextSibling),ra=t,V=!0,ia=null,aa=!1,e!==null&&na(t,e),t=Vc(t,r),t.flags|=0x8001000;return t}return e=Pi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Wc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Gc(e,t,n,r,i){return Ca(t),n=Qo(e,t,n,r,void 0,i),r=ns(),e!==null&&!Nc?(rs(e,t,i),ll(e,t,i)):(V&&r&&ea(t),t.flags|=1,Pc(e,t,n,i),t.child)}function Kc(e,t,n,r,i,a){return Ca(t),t.updateQueue=null,n=es(t,r,n,i),$o(e),r=ns(),e!==null&&!Nc?(rs(e,t,a),ll(e,t,a)):(V&&r&&ea(t),t.flags|=1,Pc(e,t,n,a),t.child)}function qc(e,t,n,r,i){if(Ca(t),t.stateNode===null){var a=Ai,o=n.contextType;typeof o==`object`&&o&&(a=wa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=yc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},mo(t),o=n.contextType,a.context=typeof o==`object`&&o?wa(o):Ai,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(vc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&yc.enqueueReplaceState(a,a.state,null),So(t,r,a,i),xo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Sc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ai,typeof u==`object`&&u&&(o=wa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&xc(t,a,r,o),po=!1;var f=t.memoizedState;a.state=f,So(t,r,a,i),xo(),l=t.memoizedState,s||f!==l||po?(typeof d==`function`&&(vc(t,n,d,r),l=t.memoizedState),(c=po||bc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,ho(e,t),o=t.memoizedProps,u=Sc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ai,typeof l==`object`&&l&&(c=wa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&xc(t,a,r,c),po=!1,f=t.memoizedState,a.state=f,So(t,r,a,i),xo();var p=t.memoizedState;o!==d||f!==p||po||e!==null&&e.dependencies!==null&&Sa(e.dependencies)?(typeof s==`function`&&(vc(t,n,s,r),p=t.memoizedState),(u=po||bc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Sa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Wc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=uo(t,e.child,null,i),t.child=uo(t,null,n,i)):Pc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=ll(e,t,i),e}function Jc(e,t,n,r){return da(),t.flags|=256,Pc(e,t,n,r),t.child}var Yc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xc(e){return{baseLanes:e,cachePool:qa()}}function Zc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function Qc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Lo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(V){if(i?Mo(t):Fo(),(e=B)?(e=am(e,aa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Yi===null?null:{id:Xi,overflow:Zi},retryLane:536870912,hydrationErrors:null},n=zi(e),n.return=t,t.child=n,ra=t,B=null)):e=null,e===null)throw sa(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Fo(),i=t.mode,a=el({mode:`hidden`,children:a},i),r=Li(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Xc(n),r.childLanes=Zc(e,o,n),t.memoizedState=Yc,zc(null,r)):(Mo(t),$c(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return nl(e,t,a,o,r,c,s,n)}return i?(Fo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Pi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Li(i,a,n,null),i.flags|=2):i=Pi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,zc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Xc(n):(a=i.cachePool,a===null?a=qa():(s=Aa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Zc(e,o,n),t.memoizedState=Yc,zc(e.child,r)):(Mo(t),n=e.child,e=n.sibling,n=Pi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function $c(e,t){return t=el({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function el(e,t){return e=Mi(22,e,null,t),e.lanes=0,e}function tl(e,t,n){return uo(t,e.child,null,n),e=$c(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function nl(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(Mo(t),t.flags&=-257,tl(e,t,c)):t.memoizedState===null?(Fo(),a=i.fallback,o=t.mode,i=el({mode:`visible`,children:i.children},o),a=Li(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,uo(t,e.child,null,c),i=t.child,i.memoizedState=Xc(c),i.childLanes=Zc(e,r,c),t.memoizedState=Yc,zc(null,i)):(Fo(),t.child=e.child,t.flags|=128,null);if(Mo(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,pa({value:i,source:null,stack:null})),tl(e,t,c)}if(Nc||xa(e,t,c,!1),r=(c&e.childLanes)!==0,Nc||r){if(To.current!==null)return tl(e,t,c);if(r=q,r!==null&&(i=xt(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,Di(e,i),Pd(r,e,i),Mc;return om(a)||Kd(),tl(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,B=lm(a.nextSibling),ra=t,V=!0,ia=null,aa=!1,e!==null&&na(t,e),t=$c(t,i.children),t.flags|=0x8001000,t)}function rl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ya(e.return,t,n)}function il(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Bo(n)===null&&(t=e),e=e.sibling}return t}function al(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ol(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function sl(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Lo.current;if(t.flags&128)return Ro(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Ro(t,o),i===`backwards`&&e!==null?(ol(e),Pc(e,t,r,n),ol(e)):Pc(e,t,r,n),r=V?Ki:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&rl(e,n,t);else if(e.tag===19)rl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=il(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ol(t)),al(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Bo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}al(t,!0,n,null,a,r);break;case`together`:al(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=il(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),al(t,!1,i,n,a,r)}return t.child}function cl(e,t,n){var r=t.pendingProps;return _a(t,t.type,r.value),Pc(e,t,r.children,n),t.child}function ll(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(xa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Pi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Pi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ul(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Sa(e)))}function dl(e,t,n){switch(t.tag){case 3:Me(t,t.stateNode.containerInfo),_a(t,Aa,e.memoizedState.cache),da();break;case 27:case 5:Pe(t);break;case 4:Me(t,t.stateNode.containerInfo);break;case 10:_a(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,No(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Mo(t),t.flags|=128,null;r=xa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Qc(e,t,n):(Mo(t),e=ll(e,t,n),e===null?null:e.sibling)}Mo(t);break;case 19:if(t.flags&128)return sl(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(xa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return sl(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ro(t,Lo.current),r)break;return null;case 22:return t.lanes=0,Rc(e,t,n,t.pendingProps);case 24:_a(t,Aa,e.memoizedState.cache)}return ll(e,t,n)}function fl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Nc=!0;else{if(!ul(e,n)&&!(t.flags&128))return Nc=!1,dl(e,t,n);Nc=!!(e.flags&131072)}}else Nc=!1,V&&t.flags&1048576&&$i(t,Ki,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=eo(t.elementType),t.type=e,typeof e==`function`)Ni(e)?(r=Sc(e,r),t.tag=1,t=qc(null,t,e,r,n)):(t.tag=0,t=Gc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===ce){t.tag=11,t=Fc(null,t,e,r,n);break e}if(i===de){t.tag=14,t=Ic(null,t,e,r,n);break e}if(i===se){t.tag=10,t.type=e,t=cl(null,t,n);break e}}throw t=xe(e)||e,Error(s(306,t,``))}}return t;case 0:return Gc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Sc(r,t.pendingProps),qc(e,t,r,i,n);case 3:e:{if(Me(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,ho(e,t),So(t,r,null,n);var o=t.memoizedState;if(r=o.cache,_a(t,Aa,r),r!==a.cache&&ba(t,[Aa],n,!0),xo(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Jc(e,t,r,n);break e}if(r!==i){i=Hi(Error(s(424)),t),pa(i),t=Jc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,B=lm(e.firstChild),ra=t,V=!0,ia=null,aa=!0,n=fo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(da(),r===i){t=ll(e,t,n);break e}Pc(e,t,r,n)}t=t.child}return t;case 26:return Wc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:V||(t.stateNode=fp(t.type,t.pendingProps,Ae.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Pe(t),e===null&&V&&(r=t.stateNode=hm(t.type,t.pendingProps,Ae.current),ra=t,aa=!0,i=B,Sp(t.type)?(um=i,B=lm(r.firstChild)):B=i),Pc(e,t,t.pendingProps.children,n),Wc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&V&&((i=r=B)&&(r=rm(r,t.type,t.pendingProps,aa),r===null?i=!1:(t.stateNode=r,ra=t,B=lm(r.firstChild),aa=!1,i=!0)),i||sa(t)),Pe(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=Qo(e,t,ts,null,null,n),sh._currentValue=i),Wc(e,t),Pc(e,t,r,n),t.child;case 6:return e===null&&V&&((e=n=B)&&(n=im(n,t.pendingProps,aa),n===null?e=!1:(t.stateNode=n,ra=t,B=null,e=!0)),e||sa(t)),null;case 13:return Qc(e,t,n);case 4:return Me(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=uo(t,null,r,n):Pc(e,t,r,n),t.child;case 11:return Fc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Wc(e,t),Pc(e,t,r,n),t.child;case 8:case 12:return Pc(e,t,t.pendingProps.children,n),t.child;case 10:return cl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Ca(t),i=wa(i),r=r(i),t.flags|=1,Pc(e,t,r,n),t.child;case 14:return Ic(e,t,t.type,t.pendingProps,n);case 15:return Lc(e,t,t.type,t.pendingProps,n);case 19:return sl(e,t,n);case 31:return Uc(e,t,n);case 22:return Rc(e,t,n,t.pendingProps);case 24:return Ca(t),r=wa(Aa),e===null?(i=Ga(),i===null&&(i=q,a=ja(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},mo(t),_a(t,Aa,i)):((e.lanes&n)!==0&&(ho(e,t),So(t,null,null,n),xo()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,_a(t,Aa,r),r!==i.cache&&ba(t,[Aa],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),_a(t,Aa,r))),Pc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:V&&ea(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Wc(e,t),Pc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function pl(e){e.flags|=4}function ml(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw to=Za,Ya}}else e.flags&=-16777217}function hl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw to=Za,Ya}}function gl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:ht(),e.lanes|=t,ud|=t)}function _l(e,t){if(!V)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function W(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function vl(e,t,n){var r=t.pendingProps;switch(ta(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return W(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),va(Aa),Ne(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ua(t)?pl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,fa())),W(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(pl(t),a===null?(W(t),ml(t,i,null,r,n)):(W(t),hl(t,a))):a?a===e.memoizedState?(W(t),t.flags&=-16777217):(pl(t),W(t),hl(t,a)):(e=e.memoizedProps,e!==r&&pl(t),W(t),ml(t,i,e,r,n)),null;case 27:if(Fe(t),n=Ae.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&pl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return W(t),t.subtreeFlags&=-33554433,null}e=Oe.current,ua(t)?ca(t,e):(e=hm(i,r,n),t.stateNode=e,pl(t))}return W(t),t.subtreeFlags&=-33554433,null;case 5:if(Fe(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&pl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return W(t),t.subtreeFlags&=-33554433,null}if(a=Oe.current,ua(t))ca(t,a);else{var o=lp(Ae.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[Tt]=t,a[Et]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&pl(t)}}return W(t),t.subtreeFlags&=-33554433,ml(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&pl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=Ae.current,ua(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=ra,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[Tt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||sa(t,!0)}else e=lp(e).createTextNode(r),e[Tt]=t,t.stateNode=e}return W(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ua(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[Tt]=t}else da(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),e=!1}else n=fa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Io(t),t):(Io(t),null);if(t.flags&128)throw Error(s(558))}return W(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ua(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[Tt]=t}else da(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),i=!1}else i=fa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Io(t),t):(Io(t),null)}return Io(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),gl(t,t.updateQueue),W(t),null);case 4:return Ne(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,W(t),null;case 10:return va(t.type),W(t),null;case 19:if(zo(t),r=t.memoizedState,r===null)return W(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)_l(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Bo(e),a!==null){for(t.flags|=128,_l(r,!1),e=a.updateQueue,t.updateQueue=e,gl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Fi(n,e),n=n.sibling;return Ro(t,Lo.current&1|2),V&&Qi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Je()>gd&&(t.flags|=128,i=!0,_l(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Bo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,gl(t,e),_l(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!V)return W(t),null}else 2*Je()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,i=!0,_l(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Je(),e.sibling=null,a=Lo.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||V?Ro(t,a):(n=a,A(Ao,t),A(Lo,n),jo===null&&(jo=t)),V&&Qi(t,r.treeForkCount),e}return W(t),null;case 22:case 23:return Io(t),ko(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(W(t),t.subtreeFlags&6&&(t.flags|=8192)):W(t),n=t.updateQueue,n!==null&&gl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&De(Wa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),va(Aa),W(t),null;case 25:return null;case 30:return t.flags|=33554432,W(t),null}throw Error(s(156,t.tag))}function yl(e,t){switch(ta(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return va(Aa),Ne(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Fe(t),null;case 31:if(t.memoizedState!==null){if(Io(t),t.alternate===null)throw Error(s(340));da()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Io(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));da()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return zo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ne(),null;case 10:return va(t.type),null;case 22:case 23:return Io(t),ko(),e!==null&&De(Wa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return va(Aa),null;default:return null}}function bl(e,t){switch(ta(t),t.tag){case 3:va(Aa),Ne();break;case 26:case 27:case 5:Fe(t);break;case 4:Ne();break;case 31:t.memoizedState!==null&&Io(t);break;case 13:Io(t);break;case 19:zo(t);break;case 10:va(t.type);break;case 22:case 23:Io(t),ko(),e!==null&&De(Wa);break;case 24:va(Aa)}}function xl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Sl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Cl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{wo(t,n)}catch(t){Z(e,e.return,t)}}}function wl(e,t,n){n.props=Sc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Tl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=_i(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function El(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Dl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Ol(e){for(var t=e.return;t!==null&&(jl(t)&&em(e.stateNode,t.stateNode),!Al(t));)t=t.return}function kl(e){for(var t=e.return;t!==null&&(jl(t)&&tm(e.stateNode,t.stateNode),!Al(t));)t=t.return}function Al(e){return e.tag===5||e.tag===3||e.tag===27}function jl(e){return e&&e.tag===7&&e.stateNode!==null}function Ml(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Nl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Et]=t}catch(t){Z(e,e.return,t)}}function Pl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Fl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Pl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Il(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=vn)),Dl(e,r),L=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Il(e,t,n,r),e=e.sibling;e!==null;)Il(e,t,n,r),e=e.sibling}function Ll(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Dl(e,r),L=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ll(e,t,n,r),e=e.sibling;e!==null;)Ll(e,t,n,r),e=e.sibling}function Rl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Tt]=e,t[Et]=n}catch(t){Z(e,e.return,t)}}var zl=!1,Bl=null;function Vl(e){(e.tag===30||e.subtreeFlags&33554432)&&(zl=!0)}var Hl=null;function Ul(){var e=Hl;return Hl=null,e}var Wl=0;function Gl(e,t,n,r,i){return Wl=0,Kl(e.child,t,n,r,i)}function Kl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);zl=!0,Tp(o,Wl===0?t:t+`_`+Wl,n),Wl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Kl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function ql(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||ql(e.child,t),e=e.sibling}function Jl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Jl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=yi(t.default,t.share),t!==`none`&&(Gl(e,n,t,null,!1)||ql(e.child,!1))}e=e.sibling}}function Yl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=_i(r,n),a=yi(r.default,n.paired?r.share:r.enter);a===`none`?Jl(e):Gl(e,i,a,null,!1)?(Jl(e),n.paired||t||Nd(e,r.onEnter)):ql(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Yl(e,t),e=e.sibling;else Jl(e)}function Xl(e){if(Bl!==null&&Bl.size!==0){var t=Bl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=yi(n.default,n.share);if(a!==`none`&&(Gl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):ql(e.child,!1)),t.delete(r),t.size===0)break}}}Xl(e)}e=e.sibling}}}function Zl(e){if(e.tag===30){var t=e.memoizedProps,n=_i(t,e.stateNode),r=Bl===null?void 0:Bl.get(n),i=yi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Gl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Bl.delete(n),Nd(e,t.onShare)):ql(e.child,!1)),Bl!==null&&Xl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e),e=e.sibling;else Bl!==null&&Xl(e)}function Ql(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=_i(t,e.stateNode);t=yi(t.default,t.update),e.flags&=-5,t!==`none`&&Gl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Ql(e);e=e.sibling}}function $l(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,ql(e.child,!1))}$l(e)}e=e.sibling}}function eu(e){if(e.tag===30)e.stateNode.paired=null,ql(e.child,!1),$l(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else $l(e)}function tu(e){for(e=e.child;e!==null;)e.tag===30?ql(e.child,!1):e.subtreeFlags&33554432&&tu(e),e=e.sibling}function nu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Wl<a.length){var l=a[Wl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Wl===0?n:n+`_`+Wl,i),s&&e.flags&4||(Hl===null&&(Hl=[]),Hl.push(c,Wl===0?r:r+`_`+Wl,t.memoizedProps)),Wl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:nu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ru(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=_i(n,r),a=yi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Wl=0,i=nu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ru(e,t);e=e.sibling}}var iu=!1,G=!1,au=!1,ou=!1,su=typeof WeakSet==`function`?WeakSet:Set,cu=null,lu=!1,uu=!1,du=!1,fu=!1;function pu(e,t,n){if(e=e.containerInfo,sp=gh,e=qr(e),Jr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,cu=t,t=n?9270:1024;cu!==null;){if(e=cu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Zl(r[a]);if(e.alternate===null&&e.flags&2)n&&Vl(e),mu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Zl(r),mu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Vl(e),mu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,cu=r):(n&&Ql(e),mu(n))}}Bl=null}function mu(e){for(;cu!==null;){var t=cu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Sc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=_i(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=yi(i.default,i.update),i!==`none`&&Gl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,cu=r;break}cu=t.return}}function hu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Fu(e,n),r&4&&xl(5,n);break;case 1:if(Fu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Sc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Cl(n),r&512&&Tl(n,n.return);break;case 3:if(Fu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{wo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Rl(n);case 26:case 5:Fu(e,n),t===null&&r&4&&Ml(n),r&512&&Tl(n,n.return);break;case 12:Fu(e,n);break;case 31:Fu(e,n),r&4&&wu(e,n);break;case 13:Fu(e,n),r&4&&Tu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||iu,!r){var a=t!==null&&t.memoizedState!==null||G;t=iu,i=G,iu=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Lu(e,n,r)):Fu(e,n),iu=t,G=i}break;case 30:Fu(e,n),r&512&&Tl(n,n.return);break;case 7:r&512&&Tl(n,n.return);default:Fu(e,n)}}function gu(e,t){for(e=e.child;e!==null;)_u(e,t),e=e.sibling}function _u(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,L=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gu(e,t);break;default:gu(e,t)}}function vu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:_u(n,r);break e;case 22:n.memoizedState===null&&vu(n,r);break e;default:vu(n,r)}}e=e.sibling}}function yu(e){var t=e.alternate;t!==null&&(e.alternate=null,yu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Nt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var bu=null,xu=!1;function Su(e,t,n){for(n=n.child;n!==null;)Cu(e,t,n),n=n.sibling}function Cu(e,t,n){if(j&&typeof j.onCommitFiberUnmount==`function`)try{j.onCommitFiberUnmount(rt,n)}catch{}switch(n.tag){case 26:G||El(n,t),Su(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:G||El(n,t),kl(n);var r=bu,i=xu;Sp(n.type)&&(bu=n.stateNode,xu=!1),Su(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),bu=r,xu=i;break;case 5:G||El(n,t),kl(n);case 6:if(n.tag===6&&kl(n),r=bu,i=xu,bu=null,Su(e,t,n),bu=r,xu=i,bu!==null){if(xu)try{(bu.nodeType===9?bu.body:bu.nodeName===`HTML`?bu.ownerDocument.body:bu).removeChild(n.stateNode),L=!0}catch(e){Z(n,t,e)}else try{bu.removeChild(n.stateNode),L=!0}catch(e){Z(n,t,e)}}break;case 18:bu!==null&&(xu?(e=bu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(bu,n.stateNode));break;case 4:r=bu,i=xu,bu=n.stateNode.containerInfo,xu=!0,Su(e,t,n),bu=r,xu=i;break;case 0:case 11:case 14:case 15:Sl(2,n,t),G||Sl(4,n,t),Su(e,t,n);break;case 1:G||(El(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&wl(n,t,r)),Su(e,t,n);break;case 21:Su(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,Su(e,t,n),G=r;break;case 30:El(n,t),Su(e,t,n);break;case 7:G||El(n,t),Su(e,t,n);break;default:Su(e,t,n)}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Eu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new su),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new su),t;default:throw Error(s(435,e.tag))}}function Du(e,t){var n=Eu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Ou(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){bu=l.stateNode,xu=!1;break e}break;case 5:bu=l.stateNode,xu=!1;break e;case 3:case 4:bu=l.stateNode.containerInfo,xu=!0;break e}l=l.return}if(bu===null)throw Error(s(160));Cu(o,c,a),bu=null,xu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Au(t,e,n),t=t.sibling}var ku=null;function Au(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}Ou(t,e,n),ju(e),i&4&&(Sl(3,e,e.return),xl(3,e),Sl(5,e,e.return));break;case 1:Ou(t,e,n),ju(e),i&512&&(G||r===null||El(r,r.return)),i&64&&iu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ku,Ou(t,e,n),ju(e),i&512&&(G||r===null||El(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(iu)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[jt]||r[Tt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[Tt]=e,Rt(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[Tt]=e,Rt(r),t=r}e.stateNode=t}}else iu||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Nl(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||G||t.parentNode.removeChild(t)):i.count--,n===null?iu||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:Ou(t,e,n),ju(e),i&512&&(G||r===null||El(r,r.return)),r!==null&&i&4&&Nl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=au,au=!1,Ou(t,e,n),au=a,ju(e),i&512&&(G||r===null||El(r,r.return)),e.flags&32){t=e.stateNode;try{dn(t,``),L=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Nl(e,t,r===null?t:r.memoizedProps)),i&1024&&(ou=!0);break;case 6:if(Ou(t,e,n),ju(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,L=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(L=!1,Wm=null,a=ku,ku=bm(t.containerInfo),Ou(t,e,n),ku=a,ju(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}ou&&(ou=!1,Mu(e)),L=!1;break;case 4:i=au,au=iu,r=Jt(),a=ku,ku=bm(e.stateNode.containerInfo),Ou(t,e,n),ju(e),ku=a,L&&uu&&(du=!0),L=r,au=i;break;case 12:Ou(t,e,n),ju(e);break;case 31:Ou(t,e,n),ju(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 13:Ou(t,e,n),ju(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Je()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=iu,l=G,u=au;iu=c||a,au=u||a,G=l||o,Ou(t,e,n),G=l,au=u,iu=c,ju(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||iu||G||(t=o||G,n=iu,r=G,iu=a||iu,G=t,Iu(e,2),iu=n,G=r),!a&&au||gu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Du(e,n))));break;case 19:Ou(t,e,n),ju(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 30:i&512&&(G||r===null||El(r,r.return)),i=Jt(),a=uu,o=(n&335544064)===n,c=e.memoizedProps,uu=o&&yi(c.default,c.update)!==`none`,Ou(t,e,n),ju(e),o&&r!==null&&L&&(e.flags|=4),uu=a,L=i;break;case 21:break;case 7:i&512&&(G||r===null||El(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Ou(t,e,n),ju(e)}}function ju(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Pl(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(jl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Al(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Ll(e,Fl(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(dn(l,``),n.flags&=-33),Ll(e,Fl(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;Il(e,Fl(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Mu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Nu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Pu(t,e),t=t.sibling;else ru(t,!1)}function Pu(e,t){var n=e.alternate;if(n===null)Yl(e,!1);else switch(e.tag){case 3:if(fu=lu=!1,Ul(),Nu(t,e),!lu&&!du){if(e=Hl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fu=!0}Hl=null;break;case 5:Nu(t,e);break;case 4:r=lu,lu=!1,Nu(t,e),lu&&(du=!0),lu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Nu(t,e):Yl(e,!1));break;case 30:r=lu,i=Ul(),lu=!1,Nu(t,e),lu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=_i(a,o),o=_i(n.memoizedProps,o);var s=yi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Wl=0,t=nu(e,n,t,o,s,a,!0),Wl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Hl=i):i!==null&&(i.push.apply(i,Hl),Hl=i),lu=e.flags&32?!0:r;break;default:Nu(t,e)}}function Fu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hu(e,t.alternate,t),t=t.sibling}function Iu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Sl(4,n,n.return),Iu(n,r);break;case 1:El(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&wl(n,n.return,i),Iu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:El(n,n.return),n.tag!==5&&n.tag!==27||kl(n),Iu(n,r);break;case 6:kl(n);break;case 26:El(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),Iu(n,r);break;case 22:n.memoizedState===null&&Iu(n,r);break;case 30:El(n,n.return),Iu(n,r);break;case 7:El(n,n.return);default:Iu(n,r)}e=e.sibling}}function Lu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Lu(i,a,n),xl(4,a);break;case 1:if(Lu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Co(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Cl(a),Tl(a,a.return);break;case 27:n&2&&Rl(a);case 5:a.tag!==5&&a.tag!==27||Ol(a),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 6:Ol(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||iu||Km(bm(c.ownerDocument),a.type,c),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 12:Lu(i,a,n);break;case 31:Lu(i,a,n),s&&o&4&&wu(i,a);break;case 13:Lu(i,a,n),s&&o&4&&Tu(i,a);break;case 22:a.memoizedState===null&&Lu(i,a,n),Tl(a,a.return);break;case 30:Lu(i,a,n),Tl(a,a.return);break;case 7:Tl(a,a.return);default:Lu(i,a,n)}t=t.sibling}}function Ru(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ma(n))}function zu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ma(e))}function Bu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Vu(e,t,n,r),t=t.sibling;else i&&tu(t)}function Vu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&eu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Bu(e,t,n,r),a&2048&&xl(9,t);break;case 1:Bu(e,t,n,r);break;case 3:Bu(e,t,n,r),i&&fu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ma(a)));break;case 12:if(a&2048){Bu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Bu(e,t,n,r);break;case 31:case 13:Bu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&eu(t),o._visibility&2?Bu(e,t,n,r):(o._visibility|=2,Hu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&eu(s),o._visibility&2?Bu(e,t,n,r):Uu(e,t)),a&2048&&Ru(s,t);break;case 24:Bu(e,t,n,r),a&2048&&zu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(ql(a.child,!0),ql(t.child,!0))),Bu(e,t,n,r);break;default:Bu(e,t,n,r)}}function Hu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Hu(a,o,s,c,i),xl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Hu(a,o,s,c,i)):u._visibility&2?Hu(a,o,s,c,i):Uu(a,o),i&&l&2048&&Ru(o.alternate,o);break;case 24:Hu(a,o,s,c,i),i&&l&2048&&zu(o.alternate,o);break;default:Hu(a,o,s,c,i)}t=t.sibling}}function Uu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Uu(n,r),i&2048&&Ru(r.alternate,r);break;case 24:Uu(n,r),i&2048&&zu(r.alternate,r);break;default:Uu(n,r)}t=t.sibling}}var Wu=8192;function Gu(e,t,n){if(e.subtreeFlags&Wu)for(e=e.child;e!==null;)Ku(e,t,n),e=e.sibling}function Ku(e,t,n){switch(e.tag){case 26:Gu(e,t,n),e.flags&Wu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ku,e.memoizedState,e.memoizedProps));break;case 5:Gu(e,t,n),e.flags&Wu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ku;ku=bm(e.stateNode.containerInfo),Gu(e,t,n),ku=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Wu,Wu=16777216,Gu(e,t,n),Wu=r):Gu(e,t,n));break;case 30:if((e.flags&Wu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Bl===null&&(Bl=new Map),Bl.set(r,i)}Gu(e,t,n);break;default:Gu(e,t,n)}}function qu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ju(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yu(e),e=e.sibling}function Yu(e){switch(e.tag){case 0:case 11:case 15:Ju(e),e.flags&2048&&Sl(9,e,e.return);break;case 3:case 12:Ju(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xu(e)):Ju(e);break;default:Ju(e)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Sl(8,t,t.return),Xu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Xu(t));break;default:Xu(t)}e=e.sibling}}function Zu(e,t){for(;cu!==null;){var n=cu;switch(n.tag){case 0:case 11:case 15:Sl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ma(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,cu=r;else for(n=e;cu!==null;){r=cu;var i=r.sibling,a=r.return;if(yu(r),r===n){cu=null;break}if(i!==null){i.return=a,cu=i;break}cu=a}}}var Qu={getCacheForType:function(e){var t=wa(Aa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return wa(Aa).controller.signal}},$u=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return K&2&&Y!==0?Y&-Y:O.T===null?Ct():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||V){var e=ut;ut<<=1,!(ut&3932160)&&(ut=262144),ld=e}else ld=536870912}return e=Ao.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(_i(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),_t(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(K&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||pt(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=a,sd|=a,i=4;break e}a=fd,fd=i,a!==null&&(fd===null?fd=a:fd.push.apply(fd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break e;case 2:fd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=md+300-Je(),10<i)){if(Rd(r,t,ld,!td),ft(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,a,`Throttled`,-0,0),i);break e}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vn},Bl=null,Ku(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Je():(a&4194048)===a?hd-Je():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Vr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=mt(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-at(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&yt(e,n,t)}function zd(){return K&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,ga=ha=null,is(e),io=null,ao=0,e=J;for(;e!==null;)bl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),q=e,J=n=Pi(e.current,null),Y=t,X=0,ed=null,td=!1,nd=pt(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=mt(e,t),wi(),n}function Hd(e,t){H=null,O.H=mc,t===Ja||t===Xa?(t=no(),X=3):t===Ya?(t=no(),X=4):X=t===Mc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,Ec(e,Hi(t,e.current)))}function Ud(){var e=Ao.current;return e===null?!0:(Y&4194048)===Y?jo===null:(Y&62914560)===Y||Y&536870912?e===jo:!1}function Wd(){var e=O.H;return O.H=mc,e===null?mc:e}function Gd(){var e=O.A;return O.A=Qu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&Ao.current!==null||(nd=!0),!(od&0x7ffffff)&&!(sd&0x7ffffff)||q===null||Rd(q,Y,ld,!1)}function qd(e,t,n){var r=K;K|=2;var i=Wd(),a=Gd();(q!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;e:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Ao.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break e}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ga=ha=null,K=r,O.H=i,O.A=a,J===null&&(q=null,Y=0,wi()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=K;K|=2;var r=Wd(),i=Gd();q!==e||Y!==t?(_d=null,gd=Je()+500,Vd(e,t)):nd=pt(e,t);e:do try{if(X!==0&&J!==null){t=J;var a=ed;t:switch(X){case 1:X=0,ed=null,$d(e,t,a,1);break;case 2:case 9:if(Qa(a)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),Ef(e)},a.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:Qa(a)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,a,7));break;case 5:var o=null;switch(J.tag){case 26:o=J.memoizedState;case 5:case 27:var c=J;if(o?Ym(o):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break t}}X=0,ed=null,$d(e,t,a,5);break;case 6:X=0,ed=null,$d(e,t,a,6);break;case 8:Bd(),ad=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ga=ha=null,O.H=r,O.A=i,K=n,J===null?(q=null,Y=0,wi(),ad):0}function Xd(){for(;J!==null&&!Ke();)Zd(J)}function Zd(e){var t=fl(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Kc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Kc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:is(t);var r=t;r===ra&&(V?(la(r),r.tag===5&&r.stateNode!=null&&(B=r.stateNode)):(la(r),V=!0));default:bl(n,t),t=J=Fi(t,id),t=fl(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){ga=ha=null,is(t),io=null,ao=0;var i=t.return;try{if(jc(e,i,t,n,Y)){ad=1,Ec(e,Hi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,Ec(e,Hi(n,e.current)),J=null;return}t.flags&32768?(V||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=Ao.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=vl(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=yl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(K&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===q&&(J=q=null,Y=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ci,vt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Fa(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Qe,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),zl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=O.T,O.T=null,i=k.p,k.p=2,a=K,K|=4;try{pu(e,t,n)}finally{K=a,k.p=i,O.T=r}}yd=1,zl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){yd!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){yd===3&&(yd=0,Pu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=O.T,O.T=null;var i=k.p;k.p=2;var a=K;K|=4;try{uu=du=!1,Au(t,e,n),n=cp;var o=qr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Kr(s.ownerDocument.documentElement,s)){if(c!==null&&Jr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Gr(s,h),v=Gr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{K=a,k.p=i,O.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=O.T,O.T=null;var r=k.p;k.p=2;var i=K;K|=4;try{hu(e,t.alternate,t)}finally{K=i,k.p=r,O.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,qe();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),P(r),n=n.stateNode,j&&typeof j.onCommitFiberRoot==`function`)try{j.onCommitFiberRoot(rt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=O.T,a=k.p,k.p=2,O.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{O.T=n,k.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ma(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=P(Sd),r=O.T,i=k.p;try{k.p=32>n?32:n,O.T=null,n=wd,wd=null;var a=bd,o=Sd;if(yd=0,xd=bd=null,Sd=0,K&6)throw Error(s(331));var c=K;if(K|=4,Yu(a.current),Vu(a,a.current,o,n),K=c,Df(0,!1),j&&typeof j.onPostCommitFiberRoot==`function`)try{j.onPostCommitFiberRoot(rt,a)}catch{}return!0}finally{k.p=i,O.T=r,uf(e,t)}}function pf(e,t,n){t=Hi(n,t),t=Oc(e.stateNode,t,2),e=_o(e,t,2),e!==null&&(_t(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Hi(n,e),n=kc(2),r=_o(t,n,2),r!==null&&(Ac(n,r,t,e),_t(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new $u;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>Je()-md?K&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=ht()),e=Di(e,t),e!==null&&(_t(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return We(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-at(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=ft(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||pt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Je(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-at(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=N(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=ft(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ge(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||pt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ge(r),P(n)){case 2:case 8:n=Ze;break;case 32:n=Qe;break;case 268435456:n=et;break;default:n=Qe}return r=jf.bind(null,e),n=We(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ge(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=ft(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Je()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){K&6?We(Xe,Of):kf()})}function Pf(){if(Tf===0){var e=Ra;e===0&&(e=lt,lt<<=1,!(lt&261888)&&(lt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:_n(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Et]||null).action),o=r.submitter;o&&(t=(t=o[Et]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new zn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);ec(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ec(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<mi.length;Lf++){var Rf=mi[Lf];hi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}hi(oi,`onAnimationEnd`),hi(si,`onAnimationIteration`),hi(ci,`onAnimationStart`),hi(`dblclick`,`onDoubleClick`),hi(`focusin`,`onFocus`),hi(`focusout`,`onBlur`),hi(li,`onTransitionRun`),hi(ui,`onTransitionStart`),hi(di,`onTransitionCancel`),hi(fi,`onTransitionEnd`),Ut(`onMouseEnter`,[`mouseout`,`mouseover`]),Ut(`onMouseLeave`,[`mouseout`,`mouseover`]),Ut(`onPointerEnter`,[`pointerout`,`pointerover`]),Ut(`onPointerLeave`,[`pointerout`,`pointerover`]),Ht(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ht(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ht(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ht(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ht(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ht(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){bi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){bi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[I];n===void 0&&(n=t[I]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Bt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!On||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Pt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}Tn(function(){var r=a,i=bn(n),o=[];e:{var s=pi.get(e);if(s!==void 0){var c=zn,u=e;switch(e){case`keypress`:if(Pn(n)===0)break e;case`keydown`:case`keyup`:c=rr;break;case`focusin`:u=`focus`,c=Jn;break;case`focusout`:u=`blur`,c=Jn;break;case`beforeblur`:case`afterblur`:c=Jn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Kn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=qn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=or;break;case oi:case si:case ci:c=Yn;break;case fi:c=sr;break;case`scroll`:case`scrollend`:c=Vn;break;case`wheel`:c=cr;break;case`copy`:case`cut`:case`paste`:c=Xn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=ir;break;case`submit`:c=ar;break;case`toggle`:case`beforetoggle`:c=lr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=En(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==yn&&(u=n.relatedTarget||n.fromElement)&&(Pt(u)||u[Dt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Pt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Kn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ir,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:It(s),h=c==null?u:It(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Pt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?T(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?It(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=kr;else if(Cr(s)){if(Ar)_=zr;else{_=Lr;var v=Ir}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&mn(r.elementType)&&(_=kr):_=Rr;if(_&&=_(e,r)){wr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?It(r):window,e){case`focusin`:(Cr(v)||v.contentEditable===`true`)&&(Xr=v,Zr=r,Qr=null);break;case`focusout`:Qr=Zr=Xr=null;break;case`mousedown`:$r=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:$r=!1,ei(o,n,i);break;case`selectionchange`:if(Yr)break;case`keydown`:case`keyup`:ei(o,n,i)}var y;if(dr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else yr?_r(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(mr&&n.locale!==`ko`&&(yr||b!==`onCompositionStart`?b===`onCompositionEnd`&&yr&&(y=Nn()):(An=i,jn=`value`in An?An.value:An.textContent,yr=!0)),v=Jf(r,b),0<v.length&&(b=new Zn(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=vr(n),y!==null&&(b.data=y)))),(y=pr?br(e,n):xr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Zn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=En(e,n),i!=null&&r.unshift(qf(e,i,a)),i=En(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=En(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=En(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||dn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&dn(e,``+r);else return;break;case`className`:Yt(e,`class`,r);break;case`tabIndex`:Yt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Yt(e,n,r);break;case`style`:z(e,r,a);return;case`data`:if(t!==`object`){Yt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=_n(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=_n(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=vn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=_n(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),R(e,`popover`,r);break;case`xlinkActuate`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Xt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Xt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:R(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=hn.get(n)||n,R(e,n,r);else return}L=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:z(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)dn(e,r);else if(typeof r==`number`||typeof r==`bigint`)dn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=vn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Vt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Et]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}L=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):R(e,n,r)}return}L=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}on(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&cn(e,!!r,n,!0):cn(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}un(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(mn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(L=!0),a=m;break;case`name`:m!==f&&(L=!0),i=m;break;case`checked`:m!==f&&(L=!0),u=m;break;case`defaultChecked`:m!==f&&(L=!0),d=m;break;case`value`:m!==f&&(L=!0),o=m;break;case`defaultValue`:m!==f&&(L=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}an(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(L=!0),p=a;break;case`defaultValue`:a!==l&&(L=!0),c=a;break;case`multiple`:a!==l&&(L=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?cn(e,!!n,n?[]:``,!1):cn(e,!!n,t,!0)):cn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(L=!0),p=i;break;case`defaultValue`:i!==a&&(L=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}ln(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(L=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(mn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Tt]=r,n[Et]=t,np(n,e,t),Rt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[jt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:E({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Pt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=T(n,a,w),t===null?t=!1:(h(t,!0,ee,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=T(r,a,w),t===null?t=!1:(h(t,!0,C,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Nt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[jt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===vn&&(e.onclick=null),Nt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Nt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=k.d;k.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ft(e);t!==null&&t.tag===5&&t.type===`form`?nc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=rn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Rt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+rn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+rn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+rn(n.imageSizes)+`"]`)):i+=`[href="`+rn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=E({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Mt]=!0,o.onload=o.onerror=function(){zt(o)}),Rt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+rn(r)+`"][href="`+rn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=E({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Rt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Lt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=E({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Rt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Lt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=E({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Rt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Lt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=E({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Rt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=Ae.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Lt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Lt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Lt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+rn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Mt]){r.loading=1;return}}else t=e.createElement(`link`),t[Mt]=!0,t.onload=t.onerror=zt.bind(null,t),np(t,`link`,n),Rt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+rn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+rn(n.href)+`"]`);if(r)return t.instance=r,Rt(r),r;var i=E({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Rt(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,Rt(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),Rt(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,Rt(i),i):(r=n,(i=vm.get(a))&&(r=E({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),Rt(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[jt]||a[Tt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Rt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Rt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:se,Provider:null,Consumer:null,_currentValue:Ce,_currentValue2:Ce,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=gt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gt(0),this.hiddenUpdates=gt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Mi(3,null,null,t),e.current=a,a.stateNode=e,t=ja(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},mo(a),e}function uh(e){return e?e=Ai:Ai}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=go(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=_o(e,r,t),n!==null&&(Pd(n,e,t),vo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Di(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=St(t);var n=Di(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=O.T;O.T=null;var a=k.p;try{k.p=2,yh(e,t,n,r)}finally{k.p=a,O.T=i}}function vh(e,t,n,r){var i=O.T;O.T=null;var a=k.p;try{k.p=8,yh(e,t,n,r)}finally{k.p=a,O.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ft(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=dt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-at(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(K&6)&&(gd=Je()+500,Df(0,!1))}}break;case 31:case 13:s=Di(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=bn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Pt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ye()){case Xe:return 2;case Ze:return 8;case Qe:case $e:return 32;case et:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ft(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Pt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,wt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,wt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);yn=r,n.target.dispatchEvent(r),yn=null}else return t=Ft(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ft(n);a!==null&&(e.splice(t,3),t-=3,ec(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Et]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Et]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Dt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ct();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));k.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:O,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{rt=Jh.inject(qh),j=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Cc,a=wc,o=Tc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[Dt]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),u=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),d=e=>{let t=u(e);return t.charAt(0).toUpperCase()+t.slice(1)},f=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),p=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0},m={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},h=i(),g=(0,h.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>(0,h.createElement)(`svg`,{ref:c,...m,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:f(`lucide`,i),...!a&&!p(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,h.createElement)(e,t)),...Array.isArray(a)?a:[a]])),_=(e,t)=>{let n=(0,h.forwardRef)(({className:n,...r},i)=>(0,h.createElement)(g,{ref:i,iconNode:t,className:f(`lucide-${l(d(e))}`,`lucide-${e}`,n),...r}));return n.displayName=d(e),n},v=_(`battery-charging`,[[`path`,{d:`m11 7-3 5h4l-3 5`,key:`b4a64w`}],[`path`,{d:`M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935`,key:`lre1cr`}],[`path`,{d:`M22 14v-4`,key:`14q9d5`}],[`path`,{d:`M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936`,key:`13q5k0`}]]),y=_(`bell-ring`,[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M22 8c0-2.3-.8-4.3-2-6`,key:`5bb3ad`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}],[`path`,{d:`M4 2C2.8 3.7 2 5.7 2 8`,key:`tap9e0`}]]),b=_(`bluetooth-off`,[[`path`,{d:`m17 17-5 5V12l-5 5`,key:`v5aci6`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`M14.5 9.5 17 7l-5-5v4.5`,key:`1kddfz`}]]),x=_(`bluetooth`,[[`path`,{d:`m7 7 10 10-5 5V2l5 5L7 17`,key:`1q5490`}]]),S=_(`bookmark`,[[`path`,{d:`m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z`,key:`1fy3hk`}]]),ee=_(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),C=_(`circle-alert`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]]),w=_(`circle-check`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),T=_(`circle-x`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]]),E=_(`circle`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]),D=_(`compass`,[[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`,key:`9ktpf1`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]),te=_(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),ne=_(`corner-up-left`,[[`path`,{d:`M20 20v-7a4 4 0 0 0-4-4H4`,key:`1nkjon`}],[`path`,{d:`M9 14 4 9l5-5`,key:`102s5s`}]]),re=_(`corner-up-right`,[[`path`,{d:`m15 14 5-5-5-5`,key:`12vg1m`}],[`path`,{d:`M4 20v-7a4 4 0 0 1 4-4h12`,key:`1lu4f8`}]]),ie=_(`cpu`,[[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M17 20v2`,key:`1rnc9c`}],[`path`,{d:`M17 2v2`,key:`11trls`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M2 17h2`,key:`7oei6x`}],[`path`,{d:`M2 7h2`,key:`asdhe0`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`M20 17h2`,key:`1fpfkl`}],[`path`,{d:`M20 7h2`,key:`1o8tra`}],[`path`,{d:`M7 20v2`,key:`4gnj0m`}],[`path`,{d:`M7 2v2`,key:`1i4yhu`}],[`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`,key:`1vbyd7`}],[`rect`,{x:`8`,y:`8`,width:`8`,height:`8`,rx:`1`,key:`z9xiuo`}]]),ae=_(`disc`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}]]),oe=_(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]),se=_(`external-link`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]),ce=_(`fast-forward`,[[`path`,{d:`M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z`,key:`b19h5q`}],[`path`,{d:`M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z`,key:`h7h5ge`}]]),le=_(`file-json`,[[`path`,{d:`M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z`,key:`1rqfz7`}],[`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`,key:`tnqrlb`}],[`path`,{d:`M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1`,key:`1oajmo`}],[`path`,{d:`M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1`,key:`mpwhp6`}]]),ue=_(`git-branch`,[[`line`,{x1:`6`,x2:`6`,y1:`3`,y2:`15`,key:`17qcm7`}],[`circle`,{cx:`18`,cy:`6`,r:`3`,key:`1h7g24`}],[`circle`,{cx:`6`,cy:`18`,r:`3`,key:`fqmcym`}],[`path`,{d:`M18 9a9 9 0 0 1-9 9`,key:`n2h4wq`}]]),de=_(`globe`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]),fe=_(`key-round`,[[`path`,{d:`M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z`,key:`1s6t7t`}],[`circle`,{cx:`16.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`w0ekpg`}]]),pe=_(`layers`,[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]]),me=_(`loader-circle`,[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]]),he=_(`lock-open`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 9.9-1`,key:`1mm8w8`}]]),ge=_(`lock`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]),_e=_(`log-out`,[[`path`,{d:`m16 17 5-5-5-5`,key:`1bji2h`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,key:`1uf3rs`}]]),ve=_(`map`,[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`,key:`169xi5`}],[`path`,{d:`M15 5.764v15`,key:`1pn4in`}],[`path`,{d:`M9 3.236v15`,key:`1uimfh`}]]),ye=_(`menu`,[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]),be=_(`message-square`,[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}]]),xe=_(`moon`,[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]),Se=_(`navigation`,[[`polygon`,{points:`3 11 22 2 13 21 11 13 3 11`,key:`1ltx0t`}]]),O=_(`package`,[[`path`,{d:`M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z`,key:`1a0edw`}],[`path`,{d:`M12 22V12`,key:`d0xqtd`}],[`polyline`,{points:`3.29 7 12 12 20.71 7`,key:`ousv84`}],[`path`,{d:`m7.5 4.27 9 5.15`,key:`1c824w`}]]),k=_(`pause`,[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`kaeet6`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`1wsw3u`}]]),Ce=_(`phone-call`,[[`path`,{d:`M13 2a9 9 0 0 1 9 9`,key:`1itnx2`}],[`path`,{d:`M13 6a5 5 0 0 1 5 5`,key:`11nki7`}],[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,key:`9njp5v`}]]),we=_(`phone-off`,[[`path`,{d:`M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272`,key:`1wngk7`}],[`path`,{d:`M22 2 2 22`,key:`y4kqgn`}],[`path`,{d:`M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473`,key:`10hv5p`}]]),Te=_(`play`,[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]),Ee=_(`power`,[[`path`,{d:`M12 2v10`,key:`mnfbl`}],[`path`,{d:`M18.4 6.6a9 9 0 1 1-12.77.04`,key:`obofu9`}]]),De=_(`refresh-cw`,[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]),A=_(`rocket`,[[`path`,{d:`M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z`,key:`m3kijz`}],[`path`,{d:`m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z`,key:`1fmvmk`}],[`path`,{d:`M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0`,key:`1f8sc4`}],[`path`,{d:`M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5`,key:`qeys4`}]]),Oe=_(`rotate-ccw`,[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]),ke=_(`satellite`,[[`path`,{d:`m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5`,key:`dzhfyz`}],[`path`,{d:`M16.5 7.5 19 5`,key:`1ltcjm`}],[`path`,{d:`m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5`,key:`nfoymv`}],[`path`,{d:`M9 21a6 6 0 0 0-6-6`,key:`1iajcf`}],[`path`,{d:`M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z`,key:`nv9zqy`}]]),Ae=_(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),je=_(`settings`,[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]),Me=_(`shield-alert`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]]),Ne=_(`smartphone`,[[`rect`,{width:`14`,height:`20`,x:`5`,y:`2`,rx:`2`,ry:`2`,key:`1yt0o3`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}]]),Pe=_(`sun`,[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]),Fe=_(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),Ie=_(`triangle-alert`,[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]]),Le=_(`volume-2`,[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`,key:`1q6k2b`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`,key:`ijwkga`}]]),Re=_(`volume-x`,[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`line`,{x1:`22`,x2:`16`,y1:`9`,y2:`15`,key:`1ewh16`}],[`line`,{x1:`16`,x2:`22`,y1:`9`,y2:`15`,key:`5ykzw1`}]]),ze=_(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),Be=_(`zap`,[[`path`,{d:`M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z`,key:`1xq2db`}]]),Ve=c(),He={SERVICE:`4fafc201-1fb5-459e-8fcc-c5c9c331914b`,CHAR_TELEMETRY_NOTIFY:`beb5483e-36e1-4688-b7f5-ea07361b26a8`,CHAR_PHONE_SYNC_WRITE:`cba1d466-344c-4be3-ab3f-189f80dd7518`,CHAR_COMMAND_WRITE:`d3e60001-36e1-4688-b7f5-ea07361b26a8`},Ue=`123456`;function We(e){let t=(e??``).replace(/[^0-9A-Za-z]/g,``).slice(0,8);return t.length>=4?t:Ue}function Ge(e,t){let n=We(e),r=(t??``).trim();return r.length>0&&r===n}function Ke(e){return(e.navMapApp??e.preferredMapApp)===`amap`?`amap`:`google`}function qe(e){return(e.smsMapApp??e.preferredMapApp)===`amap`?`amap`:`google`}function Je(e){return e.sosDisplayMode===`popup`?`popup`:`fullscreen`}function Ye(e){return e.theftPhoneAlarm!==!1}function Xe(e){return e.turnSignalSound!==!1}var Ze={name:`緊急聯絡人（家人）`,phone:`0912-345-678`,countdownSec:10,autoSendSms:!0,preferredMapApp:`google`,navMapApp:`google`,smsMapApp:`google`,sosDisplayMode:`fullscreen`,theftPhoneAlarm:!0,turnSignalSound:!0,pairingPin:Ue},Qe=[`GPS`,`GLONASS`,`GALILEO`,`BEIDOU`,`QZSS`],$e={GPS:`GPS`,GLONASS:`GLO`,GALILEO:`GAL`,BEIDOU:`BDS`,QZSS:`QZSS`};function et(e){let t=0,n=[];for(let r of Qe){let i=Math.max(0,Math.round(e[r]??0));t+=i,i>0&&n.push($e[r])}return{satsUsed:t,activeLabel:n.length>0?n.join(`+`):`SEARCHING`}}function tt(e){if(e===`urban-canyon`){let t={GPS:4,GLONASS:3,GALILEO:3,BEIDOU:4,QZSS:1},{satsUsed:n,activeLabel:r}=et(t);return{presetId:e,label:`高樓峽谷`,constellations:t,satsUsed:n,accuracyM:4.2,source:`FUSED_MULTI_GNSS`,activeLabel:r}}if(e===`tunnel`){let t={GPS:2,GLONASS:0,GALILEO:1,BEIDOU:1,QZSS:0},{satsUsed:n,activeLabel:r}=et(t);return{presetId:e,label:`隧道遮蔽`,constellations:t,satsUsed:n,accuracyM:18.5,source:`NATIVE_GNSS`,activeLabel:r}}let t={GPS:8,GLONASS:5,GALILEO:5,BEIDOU:6,QZSS:2},{satsUsed:n,activeLabel:r}=et(t);return{presetId:`open-sky`,label:`開闊道路`,constellations:t,satsUsed:n,accuracyM:1.8,source:`FUSED_MULTI_GNSS`,activeLabel:r}}function nt(e,t,n=86){let r=e.turnSignal===`LEFT`?`L`:e.turnSignal===`RIGHT`?`R`:e.turnSignal===`HAZARD`?`HAZ`:`OFF`,i=e.outputs.essActive?2:t.leftBrake||t.rightBrake?1:0,a=e.tailMode===`MANUAL_ON`?`ON`:e.tailMode===`MANUAL_OFF`?`OFF`:`AUTO`,o=+(e.systemState===`CRASH_SOS`);return`T=${r};ALM=${e.systemState===`THEFT_ALARM`?`ALARM`:e.systemState===`THEFT_GRACE`?`GRACE`:e.systemState===`THEFT_SLEEP`||e.systemState===`THEFT_ARMING`?`ARMED`:`OFF`};B=${i};S=${o};M=${a};A=${Math.round(t.tiltDeg)};L=${t.ldrAdc};P=${n};AUTH=1`}function rt(e){let t=[`EPOCH=${Math.floor(e.epochSec)}`,`SPD=${e.speedKmh.toFixed(1)}`];return typeof e.satCount==`number`&&Number.isFinite(e.satCount)&&t.push(`SAT=${Math.max(0,Math.round(e.satCount))}`),typeof e.accuracyM==`number`&&Number.isFinite(e.accuracyM)&&t.push(`ACC=${Math.max(0,e.accuracyM).toFixed(1)}`),t.push(`ACK=${e.sosAck}`),t.join(`;`)}function j(e,t,n,r,i,a){let o=qe(e)===`amap`?`https://uri.amap.com/marker?position=${n.toFixed(5)},${t.toFixed(5)}&name=ESP32_SOS&coordinate=wgs84&callnative=1`:`https://maps.google.com/?q=${t.toFixed(5)},${n.toFixed(5)}`,s=a?`多星系 GNSS 融合定位（${a.satsUsed} 顆衛星 ${a.activeLabel} ±${a.accuracyM.toFixed(1)}m）：`:`多星系 GNSS 定位：`;return`【ESP32 智慧車燈 SOS 緊急通報】${e.name} 您好，系統偵測到單車摔車倒地（傾角 ${Math.round(i)}°、事發時速 ${r.toFixed(1)} km/h）且騎士未取消警報，請立即聯繫確認安全。${s}${o}`}function it(e=25.03396,t=121.56447){return{phase:`IDLE`,remainingSec:0,lat:e,lng:t,dialedAtIso:null,smsPreview:``}}function at(e,t,n,r,i){return e.phase===`COUNTDOWN`||e.phase===`DISPATCHED`?e:{...e,phase:`COUNTDOWN`,remainingSec:Math.max(3,Math.round(t.countdownSec)),dialedAtIso:null,smsPreview:j(t,e.lat,e.lng,n,r,i)}}function ot(e,t,n){if(e.phase!==`COUNTDOWN`)return e;let r=Math.max(0,e.remainingSec-t);return r<=0?{...e,phase:`DISPATCHED`,remainingSec:0,dialedAtIso:n}:{...e,remainingSec:r}}function st(e){return{...e,phase:`CANCELLED`,remainingSec:0}}function ct(e){let t=new Date(e);return`${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}:${String(t.getSeconds()).padStart(2,`0`)}`}var lt=3e4;function ut(e){let t=e.staleTimeoutMs??3e4,n=e.lastTelemetryRxMs===null?null:Math.max(0,e.nowMs-e.lastTelemetryRxMs),r=n===null?null:Math.floor(n/1e3);return e.connected?n!==null&&n>=t?{status:`STALE_RECONNECT`,label:`遙測逾時 (${r}s) · 自動重連`,shouldReconnect:!0,shouldRetryPin:!1,silentSec:r}:e.pinVerified?{status:`OK`,label:`BLE 連線正常`,shouldReconnect:!1,shouldRetryPin:!1,silentSec:r??0}:{status:`PIN_RETRY`,label:`配對碼未通過 · 重送驗證`,shouldReconnect:!1,shouldRetryPin:!0,silentSec:r}:{status:`SCAN_RECONNECT`,label:`未連線 · 重新掃描車燈`,shouldReconnect:!0,shouldRetryPin:!1,silentSec:null}}var M={BOOT_CAL_MS:1e3,BOOT_WELCOME_MS:1600,LDR_ON_THRESHOLD:2400,LDR_OFF_THRESHOLD:1800,TURN_AUTO_CANCEL_DEG:55,TURN_STRAIGHT_HOLD_MS:800,TURN_STRAIGHT_RATE_DEG_S:8,TURN_FAILSAFE_MS:12e4,THEFT_ARMING_MS:3e3,THEFT_GRACE_MS:3e3,THEFT_ALARM_MS:15e3,THEFT_BEACON_PERIOD_MS:5e3,THEFT_BEACON_ON_MS:200,THEFT_BEACON_PERCENT:10,IDLE_SLEEP_MS:3e5,ESS_DECEL_THRESHOLD:3.5,CRASH_TILT_THRESHOLD:65,CRASH_HOLD_MS:5e3,CRASH_UPRIGHT_THRESHOLD:35,BLINK_PERIOD_MS:800,TURN_BEEP_MS:80,ESS_PERIOD_MS:160},dt=[{on:!0,ms:120,sym:`.`},{on:!1,ms:120,sym:``},{on:!0,ms:120,sym:`.`},{on:!1,ms:120,sym:``},{on:!0,ms:120,sym:`.`},{on:!1,ms:280,sym:``},{on:!0,ms:360,sym:`-`},{on:!1,ms:120,sym:``},{on:!0,ms:360,sym:`-`},{on:!1,ms:120,sym:``},{on:!0,ms:360,sym:`-`},{on:!1,ms:280,sym:``},{on:!0,ms:120,sym:`.`},{on:!1,ms:120,sym:``},{on:!0,ms:120,sym:`.`},{on:!1,ms:120,sym:``},{on:!0,ms:120,sym:`.`},{on:!1,ms:700,sym:``}],ft=dt.reduce((e,t)=>e+t.ms,0);function pt(e){let t=(e%ft+ft)%ft;for(let e of dt){if(t<e.ms)return{on:e.on,sym:e.sym};t-=e.ms}return{on:!1,sym:``}}function mt(){return{ldrAdc:2650,leftBrake:!1,rightBrake:!1,decelMps2:0,tiltDeg:0,yawRateDegPerSec:0,isMoving:!0,gyroZSign:1}}function N(e,t,n=`info`){return{events:[{id:e.nextEventId,timeSec:Math.round(e.simTimeMs/1e3*10)/10,message:t,tone:n},...e.events].slice(0,12),nextEventId:e.nextEventId+1}}function ht(e=!1){return{systemState:e?`RIDING`:`BOOT_CALIBRATING`,stateElapsedMs:0,simTimeMs:0,tailMode:`AUTO`,autoTailOn:!0,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,idleElapsedMs:0,crashTiltHoldMs:0,beepPatternMs:0,beepCountRemaining:0,rtcZeroSaved:!0,rtcZeroOffsetDeg:.12,outputs:{leftYellow:!1,rightYellow:!1,tailRedPercent:e?30:0,whitePuddlePercent:e?30:0,buzzerOn:!1,essActive:!1,sosSymbol:``},lastActionLabel:e?`正常騎乘待命（AUTO 光敏）`:`立車靜止 1 秒自動校準中`,events:[{id:1,timeSec:0,message:e?`v2.5.1 已完成迎賓自檢，進入騎乘模式（AUTO 光敏）`:`通電開機：立車靜止 1 秒執行 MPU6050 零點校準`,tone:`info`}],nextEventId:2}}function gt(e,t){Math.floor(e.simTimeMs/(M.BLINK_PERIOD_MS/2))%2;let n=Math.floor(e.simTimeMs/(M.ESS_PERIOD_MS/2))%2==0,r=e.beepCountRemaining>0&&Math.floor(e.beepPatternMs/120)%2==0;if(e.systemState===`BOOT_CALIBRATING`)return{leftYellow:!1,rightYellow:!1,tailRedPercent:0,whitePuddlePercent:0,buzzerOn:!1,essActive:!1,sosSymbol:``};if(e.systemState===`BOOT_WELCOME`){let t=Math.min(3,Math.floor(e.stateElapsedMs/400)),n=e.stateElapsedMs%400<140;return t===0?{leftYellow:!0,rightYellow:!1,tailRedPercent:0,whitePuddlePercent:0,buzzerOn:n,essActive:!1,sosSymbol:``}:t===1?{leftYellow:!1,rightYellow:!1,tailRedPercent:100,whitePuddlePercent:100,buzzerOn:!1,essActive:!1,sosSymbol:``}:t===2?{leftYellow:!1,rightYellow:!0,tailRedPercent:0,whitePuddlePercent:0,buzzerOn:n,essActive:!1,sosSymbol:``}:{leftYellow:!0,rightYellow:!0,tailRedPercent:100,whitePuddlePercent:100,buzzerOn:n,essActive:!1,sosSymbol:``}}if(e.systemState===`THEFT_ARMING`){let t=e.stateElapsedMs%1e3,n=t<280;return{leftYellow:n,rightYellow:n,tailRedPercent:n?100:0,whitePuddlePercent:n?100:0,buzzerOn:t<140,essActive:!1,sosSymbol:``}}if(e.systemState===`THEFT_SLEEP`){let t=e.stateElapsedMs%M.THEFT_BEACON_PERIOD_MS<M.THEFT_BEACON_ON_MS;return{leftYellow:!1,rightYellow:!1,tailRedPercent:t?M.THEFT_BEACON_PERCENT:0,whitePuddlePercent:t?M.THEFT_BEACON_PERCENT:0,buzzerOn:!1,essActive:!1,sosSymbol:``}}if(e.systemState===`IDLE_SLEEP`)return{leftYellow:!1,rightYellow:!1,tailRedPercent:0,whitePuddlePercent:0,buzzerOn:!1,essActive:!1,sosSymbol:``};if(e.systemState===`THEFT_GRACE`){let t=e.stateElapsedMs%500<150;return{leftYellow:t,rightYellow:t,tailRedPercent:30,whitePuddlePercent:0,buzzerOn:t,essActive:!1,sosSymbol:``}}if(e.systemState===`THEFT_ALARM`){let t=Math.floor(e.stateElapsedMs/120)%2==0;return{leftYellow:t,rightYellow:t,tailRedPercent:t?100:0,whitePuddlePercent:t?100:0,buzzerOn:t,essActive:!0,sosSymbol:``}}if(e.systemState===`CRASH_SOS`){let t=pt(e.stateElapsedMs);return{leftYellow:t.on,rightYellow:t.on,tailRedPercent:t.on?100:0,whitePuddlePercent:t.on?100:0,buzzerOn:t.on,essActive:!1,sosSymbol:t.sym}}let i=e.turnElapsedMs%M.BLINK_PERIOD_MS,a=i<M.BLINK_PERIOD_MS/2,o=(e.turnSignal===`LEFT`||e.turnSignal===`HAZARD`)&&a,s=(e.turnSignal===`RIGHT`||e.turnSignal===`HAZARD`)&&a,c=(e.turnSignal===`LEFT`||e.turnSignal===`RIGHT`)&&i<M.TURN_BEEP_MS,l=t.leftBrake||t.rightBrake,u=t.decelMps2>M.ESS_DECEL_THRESHOLD,d=0;return d=u?n?100:0:l?100:e.tailMode===`MANUAL_ON`?30:e.tailMode===`MANUAL_OFF`?0:e.autoTailOn?30:0,{leftYellow:o,rightYellow:s,tailRedPercent:d,whitePuddlePercent:d,buzzerOn:r||c,essActive:u,sosSymbol:``}}function _t(e,t,n){if(t.type===`REBOOT`)return{...ht(!1),simTimeMs:e.simTimeMs,events:[{id:e.nextEventId,timeSec:Math.round(e.simTimeMs/1e3*10)/10,message:`重新通電開機：立車靜止 1 秒自動校準`,tone:`info`},...e.events].slice(0,12),nextEventId:e.nextEventId+1};if(t.type===`FAST_FORWARD_MS`){let r=e,i=t.ms;for(;i>0;){let e=Math.min(100,i);r=vt(r,n,e),i-=e}return r}if(e.systemState===`CRASH_SOS`&&(t.type===`LEFT_SHORT`||t.type===`RIGHT_SHORT`||t.type===`DUAL_PRESS_0_4S`||t.type===`LEFT_LONG_2_0S`||t.type===`RIGHT_LONG_1_2S`)){let t={...e,systemState:`RIDING`,stateElapsedMs:0,crashTiltHoldMs:0,idleElapsedMs:0,lastActionLabel:`已按鍵解除 SOS 求救`,...N(e,`按鍵確認安全：立即解除摩斯密碼 SOS 求救`,`success`)};return{...t,outputs:gt(t,n)}}if(t.type===`BLE_DISARM_THEFT`&&(e.systemState===`THEFT_ARMING`||e.systemState===`THEFT_SLEEP`||e.systemState===`THEFT_GRACE`||e.systemState===`THEFT_ALARM`)){let t={...e,systemState:`RIDING`,stateElapsedMs:0,idleElapsedMs:0,turnSignal:`OFF`,beepCountRemaining:2,beepPatternMs:0,lastActionLabel:`已由手機 BLE 遠端解除防盜，恢復騎乘待命`,...N(e,`手機 BLE 遠端解除防盜（DISARM_THEFT）：立即退出防盜警戒`,`success`)};return{...t,outputs:gt(t,n)}}if(t.type===`DUAL_PRESS_0_4S`&&(e.systemState===`THEFT_SLEEP`||e.systemState===`THEFT_GRACE`||e.systemState===`THEFT_ALARM`)){let t={...e,systemState:`BOOT_WELCOME`,stateElapsedMs:0,idleElapsedMs:0,turnSignal:`OFF`,lastActionLabel:`車主雙鍵解鎖防盜，執行迎賓掃描`,...N(e,`車主雙鍵解鎖成功：退出防盜模式並喚醒系統`,`success`)};return{...t,outputs:gt(t,n)}}if(t.type===`MOTION_INTERRUPT`){if(e.systemState===`THEFT_SLEEP`){let t={...e,systemState:`THEFT_GRACE`,stateElapsedMs:0,lastActionLabel:`偵測動車！3 秒緩衝等待雙鍵解鎖`,...N(e,`GPIO 34 觸發防盜動車喚醒：3 秒內未按雙鍵將全車爆閃狂叫 15 秒`,`warn`)};return{...t,outputs:gt(t,n)}}if(e.systemState===`IDLE_SLEEP`){let t={...e,systemState:`BOOT_WELCOME`,stateElapsedMs:0,idleElapsedMs:0,lastActionLabel:`牽車秒醒（沿用 RTC 靜止零點，不誤叫警報）`,...N(e,`省電深睡喚醒：偵測牽車立即秒醒，自動沿用 RTC 靜止零點防跑偏`,`success`)};return{...t,outputs:gt(t,n)}}return e}if(e.systemState!==`RIDING`)return e;let r={...e,idleElapsedMs:0};if(t.type===`LEFT_SHORT`)r=e.turnSignal===`HAZARD`?{...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`已關閉雙黃警示燈`,...N(e,`短按左鍵：立即關閉雙黃警示燈`,`info`)}:e.turnSignal===`LEFT`?{...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`手動關閉左方向燈`,...N(e,`短按左鍵：關閉左方向燈`,`info`)}:{...r,turnSignal:`LEFT`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`左方向燈閃爍中（>55° 回正自動關 / 120s 保底）`,...N(e,`短按左鍵：開啟左方向燈（後 6 ＋ 前 1 黃光）`,`info`)};else if(t.type===`RIGHT_SHORT`)r=e.turnSignal===`HAZARD`?{...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`已關閉雙黃警示燈`,...N(e,`短按右鍵：立即關閉雙黃警示燈`,`info`)}:e.turnSignal===`RIGHT`?{...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`手動關閉右方向燈`,...N(e,`短按右鍵：關閉右方向燈`,`info`)}:{...r,turnSignal:`RIGHT`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`右方向燈閃爍中（>55° 回正自動關 / 120s 保底）`,...N(e,`短按右鍵：開啟右方向燈（後 6 ＋ 前 1 黃光）`,`info`)};else if(t.type===`DUAL_PRESS_0_4S`){let t=e.turnSignal!==`HAZARD`;r={...r,turnSignal:t?`HAZARD`:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:t?`雙黃警示燈已開啟`:`已關閉雙黃警示燈`,...N(e,t?`雙鍵同按 0.4s：開啟雙黃警示燈`:`雙鍵同按：關閉雙黃警示燈`,t?`warn`:`info`)}}else if(t.type===`RIGHT_LONG_1_2S`){let t=e.tailMode===`AUTO`?`MANUAL_ON`:e.tailMode===`MANUAL_ON`?`MANUAL_OFF`:`AUTO`,n=t===`AUTO`?1:t===`MANUAL_ON`?2:3,i=t===`AUTO`?`AUTO 光敏自動（嗶 1 聲）`:t===`MANUAL_ON`?`手動強制開 30%（嗶 2 聲）`:`手動強制關（嗶 3 聲）`;r={...r,tailMode:t,beepCountRemaining:n,beepPatternMs:0,lastActionLabel:`尾燈模式：${i}`,...N(e,`長按右鍵 1.2s：切換尾燈＋照地燈為 ${i}`,`info`)}}else t.type===`LEFT_LONG_2_0S`&&(r={...r,systemState:`THEFT_ARMING`,stateElapsedMs:0,turnSignal:`OFF`,lastActionLabel:`防盜倒數 3 秒（閃 3 下）後進入防盜警戒（BLE 保持連線）`,...N(e,`長按左鍵 2.0s：閃 3 下倒數 3 秒後進入防盜警戒（v2.6.3 保持 BLE 不斷線）`,`warn`)});return{...r,outputs:gt(r,n)}}function vt(e,t,n){if(n<=0)return e;let r={...e,simTimeMs:e.simTimeMs+n,stateElapsedMs:e.stateElapsedMs+n};if(r.beepCountRemaining>0){r.beepPatternMs+=n;let e=r.beepCountRemaining*240;r.beepPatternMs>=e&&(r.beepCountRemaining=0,r.beepPatternMs=0)}if(t.ldrAdc>M.LDR_ON_THRESHOLD?r.autoTailOn=!0:t.ldrAdc<M.LDR_OFF_THRESHOLD&&(r.autoTailOn=!1),r.systemState===`BOOT_CALIBRATING`)return r.stateElapsedMs>=M.BOOT_CAL_MS&&(r={...r,systemState:`BOOT_WELCOME`,stateElapsedMs:0,rtcZeroSaved:!0,lastActionLabel:`執行迎賓自檢：左(嗶) ➔ 中紅白 ➔ 右(嗶) ➔ 全閃(嗶)`,...N(r,`1 秒靜止校準完成：執行迎賓自檢掃描`,`success`)}),{...r,outputs:gt(r,t)};if(r.systemState===`BOOT_WELCOME`)return r.stateElapsedMs>=M.BOOT_WELCOME_MS&&(r={...r,systemState:`RIDING`,stateElapsedMs:0,idleElapsedMs:0,lastActionLabel:`正常騎乘待命`,...N(r,`迎賓自檢完成，進入正常騎乘模式`,`success`)}),{...r,outputs:gt(r,t)};if(r.systemState===`THEFT_ARMING`)return r.stateElapsedMs>=M.THEFT_ARMING_MS&&(r={...r,systemState:`THEFT_SLEEP`,stateElapsedMs:0,lastActionLabel:`防盜警戒中（BLE 不斷線 · 尾燈每 5 秒閃 10%）`,...N(r,`倒數結束：進入防盜警戒（BLE 保持連線，尾燈每 5 秒以 10% 亮度閃一下；動車觸發 3 秒緩衝）`,`warn`)}),{...r,outputs:gt(r,t)};if(r.systemState===`THEFT_GRACE`)return r.stateElapsedMs>=M.THEFT_GRACE_MS&&(r={...r,systemState:`THEFT_ALARM`,stateElapsedMs:0,lastActionLabel:`防盜警報觸發！全車爆閃狂叫 15 秒`,...N(r,`3 秒緩衝逾時未解鎖：全車爆閃＋蜂鳴器狂叫 15 秒！`,`alert`)}),{...r,outputs:gt(r,t)};if(r.systemState===`THEFT_ALARM`)return r.stateElapsedMs>=M.THEFT_ALARM_MS&&(r={...r,systemState:`THEFT_SLEEP`,stateElapsedMs:0,lastActionLabel:`警報 15 秒結束，返回防盜警戒（BLE 連線 · 尾燈 5 秒閃一下）`,...N(r,`防盜警報 15 秒結束：返回防盜警戒待命（尾燈每 5 秒閃一下）`,`warn`)}),{...r,outputs:gt(r,t)};if(r.systemState===`THEFT_SLEEP`||r.systemState===`IDLE_SLEEP`)return{...r,outputs:gt(r,t)};if(r.systemState===`CRASH_SOS`)return t.tiltDeg<M.CRASH_UPRIGHT_THRESHOLD&&(r={...r,systemState:`RIDING`,stateElapsedMs:0,crashTiltHoldMs:0,idleElapsedMs:0,lastActionLabel:`車身已扶正（<35°），自動停止 SOS`,...N(r,`偵測車身扶正（<35°）：自動解除摩斯 SOS 求救`,`success`)}),{...r,outputs:gt(r,t)};if(t.tiltDeg>M.CRASH_TILT_THRESHOLD){if(r.crashTiltHoldMs+=n,r.crashTiltHoldMs>=M.CRASH_HOLD_MS)return r={...r,systemState:`CRASH_SOS`,stateElapsedMs:0,turnSignal:`OFF`,lastActionLabel:`摔車求救！發送摩斯密碼 SOS (... --- ...)`,...N(r,`偵測傾角 >65° 滿 5 秒：啟動全車燈＋蜂鳴器 SOS 求救！`,`alert`)},{...r,outputs:gt(r,t)}}else r.crashTiltHoldMs=0;if(r.turnSignal===`HAZARD`)r.turnElapsedMs+=n;else if(r.turnSignal===`LEFT`||r.turnSignal===`RIGHT`){r.turnElapsedMs+=n;let e=t.yawRateDegPerSec*t.gyroZSign,i=r.turnSignal===`LEFT`?1:-1,a=e*n/1e3;if(a*i>0&&(r.turnAccumulatedYawDeg+=Math.abs(a)),r.turnAccumulatedYawDeg>=M.TURN_AUTO_CANCEL_DEG&&(r.turnPeakReached=!0),r.turnPeakReached){if(Math.abs(e)<=M.TURN_STRAIGHT_RATE_DEG_S){if(r.turnStraightHoldMs+=n,r.turnStraightHoldMs>=M.TURN_STRAIGHT_HOLD_MS){let e=r.turnSignal===`LEFT`?`左`:`右`;r={...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`${e}轉彎 >55° 回正滿 0.8s，自動關燈`,...N(r,`陀螺儀偵測${e}轉 >55° 並回正滿 0.8 秒：自動關閉方向燈`,`success`)}}}else r.turnStraightHoldMs=0}r.turnSignal!==`OFF`&&r.turnElapsedMs>=M.TURN_FAILSAFE_MS&&(r={...r,turnSignal:`OFF`,turnElapsedMs:0,turnAccumulatedYawDeg:0,turnPeakReached:!1,turnStraightHoldMs:0,lastActionLabel:`方向燈逾 120 秒保底自動關閉`,...N(r,`停等紅燈逾 120 秒保底計時到達：自動關閉方向燈`,`info`)})}return t.isMoving||t.leftBrake||t.rightBrake||Math.abs(t.yawRateDegPerSec)>3||t.decelMps2>.3?r.idleElapsedMs=0:(r.idleElapsedMs+=n,r.idleElapsedMs>=M.IDLE_SLEEP_MS&&(r={...r,systemState:`IDLE_SLEEP`,stateElapsedMs:0,turnSignal:`OFF`,rtcZeroSaved:!0,lastActionLabel:`靜止滿 5 分鐘：已自動關閉 BLE 與尾燈，進入省電深睡`,...N(r,`靜止滿 5 分鐘：已關閉 BLE 射頻與尾燈並寫入 RTC 零點，進入省電深睡（牽車即秒醒重連）`,`info`)})),{...r,outputs:gt(r,t)}}var yt={edition:`v2.6.0-ble`,gyroZSign:1,ldrOnThreshold:2400,ldrOffThreshold:1800,turnCancelDeg:55,essDecelMps2:3.5,crashTiltDeg:65,idleSleepMin:5,alarmMotionThr:2,pairingPin:Ue};function bt(e){let t=e.gyroZSign===1?`1.0`:`-1.0`,n=e.idleSleepMin*6e4,r=e.alarmMotionThr??2,i=We(e.pairingPin),a=`// ============================================================================
// 腳踏車智慧車燈系統 ${e.edition===`v2.6.0-ble`?`v2.6.6-BLE (BLE MTU 128 / 配對碼驗證 / 防盜不斷開 BLE 與手機即時警報 / 多星系 GNSS)`:`v2.5.1`}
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
#define BLE_SERVICE_UUID      "${He.SERVICE}"
#define BLE_CHAR_TELEMETRY    "${He.CHAR_TELEMETRY_NOTIFY}"
#define BLE_CHAR_PHONE_SYNC   "${He.CHAR_PHONE_SYNC_WRITE}"
#define BLE_CHAR_COMMAND      "${He.CHAR_COMMAND_WRITE}"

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

// ================= v2.6.6 BLE 防盜不斷線 (可從手機遠端開啟/關閉與推播警報) ＆ 配對碼驗證閘門 =================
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
  BLEDevice::setMTU(128); // v2.6.6: 擴大 ATT MTU 至 128 bytes，避免防盜狀態 ALM= 被預設 20 bytes 截斷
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
  Serial.println("=== 腳踏車智慧車燈系統 ${e.edition===`v2.6.0-ble`?`v2.6.6-BLE`:`v2.5.1`} ===");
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

  // 1C. 單獨長按【左鍵】2 秒：進入防盜模式${e.edition===`v2.6.0-ble`?`（v2.6.6 保持 BLE 連線，可由手機開關並觸發手機警報聲）`:`（深度休眠防盜）`}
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
}`}var xt=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?0xedb88320^n>>>1:n>>>1;e[t]=n>>>0}return e})();function St(e){let t=0xffffffff;for(let n=0;n<e.length;n++)t=xt[(t^e[n])&255]^t>>>8;return(t^0xffffffff)>>>0}function P(e,t,n){e.setUint16(t,n&65535,!0)}function Ct(e,t,n){e.setUint32(t,n>>>0,!0)}function wt(e){let t=new TextEncoder,n=24576,r=23950,i=2048,a=e.map(e=>{let n=e.path.replace(/^\/+/,``),r=t.encode(n),i=typeof e.content==`string`?t.encode(e.content):e.content;return{nameBytes:r,dataBytes:i,checksum:St(i)}}),o=0,s=0;for(let e of a)o+=30+e.nameBytes.length+e.dataBytes.length,s+=46+e.nameBytes.length;let c=o+s+22,l=new Uint8Array(c),u=new DataView(l.buffer),d=[],f=0;for(let e of a)d.push(f),Ct(u,f,67324752),P(u,f+4,20),P(u,f+6,i),P(u,f+8,0),P(u,f+10,n),P(u,f+12,r),Ct(u,f+14,e.checksum),Ct(u,f+18,e.dataBytes.length),Ct(u,f+22,e.dataBytes.length),P(u,f+26,e.nameBytes.length),P(u,f+28,0),f+=30,l.set(e.nameBytes,f),f+=e.nameBytes.length,l.set(e.dataBytes,f),f+=e.dataBytes.length;let p=f;for(let e=0;e<a.length;e++){let t=a[e];Ct(u,f,33639248),P(u,f+4,20),P(u,f+6,20),P(u,f+8,i),P(u,f+10,0),P(u,f+12,n),P(u,f+14,r),Ct(u,f+16,t.checksum),Ct(u,f+20,t.dataBytes.length),Ct(u,f+24,t.dataBytes.length),P(u,f+28,t.nameBytes.length),P(u,f+30,0),P(u,f+32,0),P(u,f+34,0),P(u,f+36,0),Ct(u,f+38,0),Ct(u,f+42,d[e]),f+=46,l.set(t.nameBytes,f),f+=t.nameBytes.length}return Ct(u,f,0x6054b50),P(u,f+4,0),P(u,f+6,0),P(u,f+8,a.length),P(u,f+10,a.length),Ct(u,f+12,s),Ct(u,f+16,p),P(u,f+20,0),l}var F=`MIIK0gIBAzCCCogGCSqGSIb3DQEHAaCCCnkEggp1MIIKcTCCBMIGCSqGSIb3DQEHBqCCBLMwggSv.AgEAMIIEqAYJKoZIhvcNAQcBMFcGCSqGSIb3DQEFDTBKMCkGCSqGSIb3DQEFDDAcBAjfGlOZfuKd.zwICCAAwDAYIKoZIhvcNAgkFADAdBglghkgBZQMEASoEEOW7vlOp38z0d6T86N26CeuAggRApUFl.x22xgw+AAMOjSHvzJ1cmTL3xL+qAto6jyS/p4UtEUbWIygs+y59epj8AwiIRqBdIa6xTWEAwbjTt.PXWGbkqMTRhjY/PxvOrHl4Nf5eCocnC6hNQuIkMpXVcE96d5LM/Lkunj777GfUUmypbxkyuu2ucM./3b3bvps5IidTqazaBcbbeCrsrv4u3kfHTxkAC5jjj8SYNlcZvER8u5xAKY+RLHVzYsUiFegko72.7XtMK5B4ij4vo3SkTfvSQzwUJWNGMQDqqUuBe2kQTf59f76Jcr6DTKCm/zAfskAg9L73NrC695LI.+O48ChPcFHyrgYyMyd7or1ccOaGDeEVyNyhkFtykO0mQxijxm8p+ZdV2RitcGz4T/Ncooxs3hW73.p3u1IQUa1BA3/F70dIA1bR+GsroXJzf/XB3r7p7zdjO1ePa2Haiwo4YMbIwvcKHRib5/VttDanRj.3qw4Bye1xCBoE3LiJK5Aay7uZaXet/FcKwWGmtATfldWxrZXuBwnWIKITsOssTfxLWpw7NYABA3t.HZgsq9bOurUmBoZOHCbioeAnRevYz+oA6SYd5cSM2OivzSFPknsotghGoXBm5ltTQeyLd3hS4dMS.rG+Xiy9Kh/ZIjDCBv1wFPPz1JsiX5c1dEVPU680iADWiqfYp7JBR0gOMs9/dDhejSb20sjzwyPS1.QVuCedI982cWmfiLolhejGWAss5M9B+EpSIkAV4ddJ8lvUTRcWwUxSflVqDbjN0pXskewBdOKOzT.m7UMgrYicNDwYIXBkxAni+0tfnoDTnvefVKMpY6r+2XdzOS4MfqnmcnAw0grVotSkAyg6raxNTe/.I+4GXet5pMXatvmAW6z70hgD9j1uXN0j8Vt+8qLl9uclPs9Gbin/JskOUYLjPRdsg+7r6/N2XRls.Sp3QjElpul1DUnm8mCs/PD+Wrv5tMJ15JtOF0dvDijpva3avH8B8lZd3LifiAAIpRhhOvDaxI0sK.pAfVDPHvw1ZRrZH+A0PTm4YFbxI2+lWlDMYRmMK+thG/fQS7s3RiwsRO2oX/So5Z9yI6scKVxGEY.VeMTOWhGPTi3zh1p0D2gSNaLkLhKbZNcl1BEFtoy5elTayBVu4pj7+Z7FeVW8dPYTp3ldnvFry0w.QeQypYUmjQ2fG0OUuMTp9mymnoYBTtlEW76oYEiqora0omDJ9UZNPFmGfhDkB1TmNhsGJzoumhZN.sKG9B11V00O54FtRzn1ZvQb7xux+t3+u9TNmaObdUv3GmeQy/IOXYq+bj/Z02gMuL1KOoIeZ8f+d.VExI8NZGsh7HYnaQahXGjJevwyOG1iooW6HV9pCDVZZrtfXVR1ESRVTGyJmn/Xrio5RNjtSWGAF0.TadF5uAsBEZyRiVpMRpdKfpLRANT+hrbZO9rma7gbg3r7LjOLBIGoBo99LcoDdGS/Pmw3NUm9r8X.ZYwwggWnBgkqhkiG9w0BBwGgggWYBIIFlDCCBZAwggWMBgsqhkiG9w0BDAoBAqCCBTEwggUtMFcG.CSqGSIb3DQEFDTBKMCkGCSqGSIb3DQEFDDAcBAh2eqaGZZqJ0QICCAAwDAYIKoZIhvcNAgkFADAd.BglghkgBZQMEASoEEGUYau39MIaLoXZ1MQCYIDMEggTQtj+Nad5aOsx3S+JhY2TiwnK3dN+OPsLN.RqPahE4CGFpBjqNcLwqt64whVyCBv9eCSdWUjQoKJXNUz4MEzVXIELdNDS4hLo30bP2DmWUk0p6B.4gVyigSPQzYqWQGm0Vmb8qsNf1wUiIQmx62j1uFCMfu2xqk60H4cf7sc9Pr+RPNO9+B+u/ORuA3y.1j88KGqRcrmZ9Mq+ROuSxn6Hb4JmfEgpYGWg5C0s+/PNw+GcJ4eMxsKXLkRwFqVEgz7YgWIYGnLn.y4hAralI/2Oq3KBk51R0CmJ1vpGpSqBOtDjF6vPMB72XfAbNCIC+6Sts+qLcq6JkVy9al+6t9P+F.Sc4qvidqxqPD2ciSt7ZRYmvXb8yuLsLCEp8pP4B89bulsNfjp2ayGPS8o4iF1u8rfEiBoS8Gf1ca.RrlRrjKw1fRJReU9PJBFqwT/1V8c0jWOlSpmn5bkWY+agxkJl16kdD3bbj3EiK3mNpvuAPcD82jL.A6okAq/xOubxA9jnHkCZgM3Y2peHln12Phh8qbGeEQbzLP67NaD1L2fJIvqcEyJUXd0MSfIqTQd7.6rhr7HOelCwr0YreCBNxhou+x4KyP11EvyCvqTz6SVI4y+oWI+aG4vAvq79G2bFjhVFW3W0DwItO.wOl3YsuoWP76I5VDJIVdU/XCE8or+ZH4lh7U4ewlHvKXki/tOjbBvikMzTxphwUOYQPQ25pMmraG.5KtioeAH1l3RC6BKrKGHNUVNKwxvksHHfPHOYX0xKykgg5Ne/c/0rrtR41cVmT6z9gTUOwaeszkv.0sY99M7C029NwLjIdKXuzmBMX6oBBmkhwbTKg2i4BM+eLn0xHshCE1eslQeRioZXAz7mND7x5OCb.i6w6e+24xZKdhU9kI7+gSBkCX+cc6g9mwjYlq2nwy29cRbYoUu56j+TpQutYtm7wOe60HpadzEJA.xEewD7FulL9GTlbK30g1I6AXkzATKs4iV3AsD9xs6FXZm/ZJE5AfhedGNh5HFS0T1+9jSjP/9HVR.byl7+MDH0h6URLl2/Rxbqfcd8hhsLyrUspuF6FL/Md8AtL+EP95buPtHVd/KCAC1cHR6D8jzYTGP.3D3qkfxwTsPfcXzMifqlUBVIqxx2MC22mV4JVTKMerqMUV1fgKTDleYSpU8Sq4fRi67DEzUjbSyA.QeIqWeRkhhwQBU8Xpb6InSxPvK4fGZ/9MBVDc6Bha3VCXrIOta3Uv02nzUOyLL4zyLN394F9e3eK.ynPHBfxqxzJTrO7Sqp/7VyTNzOJJKPcRNqBg/Cd7bmXZEF+8XRx1bTwLmJPfEfydhuvTqoilQvj2.iuRmNhvn8UDoS+5N2pq3W9sc8lV/bQlHfLQFfwcd0O/iliZ6O3b6NZ1ngMqZ1zfArZbgXMmVuVci.qxo/yr8Q9koX5IU3WPLKZmO/U36UbDSnDRABxynk3sFXrTB1PqRDidxQCOn4WrurkCGqVFz/gpCa.2U9F8DDNzy3ko4YzP1ESwR+vhvUyHDC6Js5chav9FnYeKYEZIdLUK0+s1cQ+TpZ8MbsEaWB6CgvS.g7YI3Ej8wwC9wh63lP6mODPgK2Mb8jygzOl6n6rzJ/dKk8Kq5W2LQAx8kY2hkfShEPgxaAZrHPUa.LzN9RkAmiT/3Xf4xSDAhBgkqhkiG9w0BCRQxFB4SAHMAbQBhAHIAdABiAGkAawBlMCMGCSqGSIb3.DQEJFTEWBBRVOSdABs1DiHPUGIGXJ1mGNDl22zBBMDEwDQYJYIZIAWUDBAIBBQAEIEarO6wCGMdV.AJntsoFr4zj37CPwnkzv9o8qbmRzAKZOBAjHpN1th4rj2QICCAA=`.split(`.`).join(`
`)+`
`;function Tt(e){return e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`).replace(/\$/g,`\\$`)}function Et(e,t){let n=Tt(e.name.trim()||`緊急聯絡人`),r=Tt(e.phone.replace(/[^\d+]/g,``)||`0912345678`),i=Math.max(5,Math.min(30,Math.round(e.countdownSec||15))),a=e.autoSendSms?`true`:`false`,o=Ke(e),s=qe(e),c=Je(e),l=Ye(e)?`true`:`false`,u=Xe(e)?`true`:`false`,d=We(e.pairingPin),f=Tt(d),p=bt({...yt,edition:`v2.6.0-ble`,pairingPin:d}),m=t?.liveWebUrl?.trim(),h=m?`[![線上網頁模擬器](https://img.shields.io/badge/🌐_線上體驗-互動網頁工作台-0ea5e9?style=for-the-badge)](${m})\n`:``,g=m?`## 🌐 線上互動網頁工作台（免安裝，打開即玩！）

👉 **[點此直接開啟 ESP32 智慧車燈線上網頁模擬器](${m})**

本倉庫已同步透過 **GitHub Pages**（\`/docs\`）部屬完整網頁工作台，打開瀏覽器就能：
- 🚲 即時操作**車燈模擬測試台**（方向燈與提示音、煞車爆閃、防盜警報、摔車 SOS）
- 📱 預覽 **Android 懸浮導航儀表**與設定頁
- 🔌 查看**互動接線圖、零件清單與施工指南**
- 💾 客製參數並一鍵匯出 **ESP32 \`.ino\` 韌體**

> 若剛推送完還顯示 404，請稍候約 1 分鐘讓 GitHub Pages 自動完成發布（並確認倉庫為 **Public** 且 **Settings → Pages** 已指向 \`/docs\`）。`:`## 🌐 線上網頁工作台（支援 GitHub Pages 一鍵部屬）

透過網頁工作台的「**一鍵推送並雲端編譯 APK**」推送到 GitHub 公開倉庫時，會同步把完整網頁模擬器打包部屬到本倉庫的 \`docs/\` 目錄並自動啟用 **GitHub Pages**，也會將專屬線上網址直接更新到此處！`;return[{path:`.github/workflows/build-apk.yml`,category:`ci`,description:`GitHub Actions 雲端自動編譯 APK 並自動發布 v2.6.6 Releases（同步附上 .apk 與 .ino 韌體）`,content:`name: Build ESP32 BikeLight Android APK & Release v2.6.6

on:
  push:
    branches: [ main, master ]
  workflow_dispatch:

permissions:
  contents: write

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

      - name: Prepare Release Assets (.apk + .ino)
        run: |
          mkdir -p release-assets
          cp app/build/outputs/apk/debug/app-debug.apk release-assets/ESP32-BikeLight-v2.6.6.apk
          cp firmware/ESP32_BikeLight_v2.6.6_BLE.ino release-assets/ESP32_BikeLight_v2.6.6_BLE.ino
          ls -lh release-assets

      - name: Upload Installable APK & Firmware Artifact
        uses: actions/upload-artifact@v4
        with:
          name: ESP32-BikeLight-v2.6.6-APK
          path: |
            release-assets/ESP32-BikeLight-v2.6.6.apk
            release-assets/ESP32_BikeLight_v2.6.6_BLE.ino
          if-no-files-found: error

      - name: Publish GitHub Release v2.6.6 (.apk + .ino)
        env:
          GH_TOKEN: \${{ secrets.GITHUB_TOKEN }}
        run: |
          TAG="v2.6.6"
          TITLE="ESP32 智慧車燈 v2.6.6（Android APK ＋ ESP32 .ino 韌體）"
          NOTES=$(cat <<'EOF'
          ## 🚲 ESP32 智慧腳踏車燈組 v2.6.6 正式發布

          本次雲端建置已自動打包並附上以下檔案，點擊下方 Assets 即可直接下載：
          - **Android 伴侶 App**：\`ESP32-BikeLight-v2.6.6.apk\`（固定簽章，可直接覆蓋更新免卸載）
          - **ESP32 韌體原始碼**：\`ESP32_BikeLight_v2.6.6_BLE.ino\`（使用 Arduino IDE 燒錄至 ESP32）

          ### ✨ v2.6.6 更新重點
          - **每 30 秒自動檢查 BLE 連線狀態**：背景持續巡檢藍牙連線與遙測心跳，斷線或遙測逾時自動重新掃描重連，未通過配對碼自動重送，並支援於左側選單手動立即檢查。
          - **固定式單車儀表 ＋ 左側滑出導覽選單**：儀表主頁固定不上下滑動，左上角 \`☰\` 一鍵滑出切換單車儀表／自行車黑匣子／應用設定。
          - **自行車黑匣子**：1Hz 紀錄車速、方向燈、煞車、傾角與 GNSS 座標，急煞／摔車／防盜自動鎖檔並支援匯出 CSV。
          EOF
          )
          if gh release view "$TAG" >/dev/null 2>&1; then
            gh release upload "$TAG" \\
              release-assets/ESP32-BikeLight-v2.6.6.apk \\
              release-assets/ESP32_BikeLight_v2.6.6_BLE.ino \\
              --clobber
            gh release edit "$TAG" --title "$TITLE" --notes "$NOTES"
          else
            gh release create "$TAG" \\
              release-assets/ESP32-BikeLight-v2.6.6.apk \\
              release-assets/ESP32_BikeLight_v2.6.6_BLE.ino \\
              --title "$TITLE" \\
              --notes "$NOTES"
          fi
`},{path:`firmware/ESP32_BikeLight_v2.6.6_BLE.ino`,category:`firmware`,description:`ESP32 v2.6.6-BLE 車燈端完整 Arduino 韌體（建置完成後將與 .apk 一同自動發布至 GitHub Releases）`,content:p},{path:`README.md`,category:`docs`,description:`公開倉庫首頁說明文件（含線上網頁工作台連結、親切功能介紹與 Releases 下載教學）`,content:`# 🚲 ESP32 智慧腳踏車燈組 — 線上網頁工作台 & Android 伴侶 App

> 騎車開導航也能隨時看方向燈、聽方向燈提示音與車速，停車還能用手機一鍵開關防盜，並每 30 秒自動巡檢連線 ✨

${h}[![Build Android APK](https://img.shields.io/badge/Android-v2.6.6-2563EB?style=flat-square&logo=android)](.github/workflows/build-apk.yml)
[![Bluetooth](https://img.shields.io/badge/ESP32-Bluetooth_Companion-059669?style=flat-square)](#主要功能)

歡迎來到 **ESP32 智慧腳踏車燈組** 的公開專案倉庫！  
這裡同時包含可直接線上體驗的**互動網頁工作台**、**ESP32 \`.ino\` 車燈韌體**，以及可透過藍牙連線實車的 **Android 伴侶 App**。

---

${g}

---

## ✨ 主要功能

- **🔄 每 30 秒自動檢查 BLE 連線狀態（v2.6.6 新增）**  
  背景服務每 30 秒自動巡檢一次藍牙連線與遙測心跳：若斷線或逾時無回傳立即自動重掃重連，配對碼未通過也會自動重送，並可在左側選單隨時手動「立即檢查連線」。
- **🗺️ 地圖導航懸浮儀表（導航跳轉與簡訊地圖獨立設定）**  
  開啟 Google Maps 或高德地圖導航時，小巧的懸浮儀表會浮在畫面上方，左轉、右轉與雙黃警示燈會和實車同步閃爍，還能即時顯示目前時速。更棒的是，「**導航跳轉用哪個地圖**」與「**求救簡訊要送哪個地圖連結**」可以分開設定！
- **📼 自行車黑匣子（行車數據紀錄 ＋ 事故鎖檔）**  
  1Hz 自動紀錄時速、方向燈、煞車、傾角與 GNSS 定位，遇到急煞、摔車或防盜警報自動鎖檔保護，並支援一鍵匯出 CSV。
- **🔔 方向燈同步提示音（車燈 ＋ 手機）**  
  開啟左／右方向燈時，車燈蜂鳴器與手機都會跟著閃爍節奏發出清脆提示音，提醒自己方向燈正開啟中，也可在 App 設定內自由開關。
- **🚨 防盜手機推播通知 ＋ 直接響起警報聲**  
  停車後可直接從手機開啟或關閉防盜。萬一有人亂動車子觸發防盜警報，除了車燈與蜂鳴器鳴叫外，**手機也會跳出高優先通知並直接響起警報聲**，你可以直接在通知欄或 App 裡一鍵靜音或解除防盜。
- **🆘 摔車倒地求救（支援全螢幕／彈窗切換）**  
  偵測到單車傾倒未扶起時，若你正在 App 裡會預設以**醒目全螢幕**顯示倒數提醒，也可以在「應用設定」裡自由切換成**彈窗提示**；未取消時自動聯繫緊急聯絡人並附上定位。
- **🔑 專屬配對碼保護與免卸載覆蓋更新**  
  支援 4～8 碼配對碼防止路人誤連，畫面也會直接顯示版本號（\`v2.6.6\`）；之後升級新版本直接覆蓋安裝就行，設定通通保留。

---

## 📦 怎麼取得與安裝 APK 及 ESP32 \`.ino\` 韌體？

### 方法一：直接到 GitHub Releases 下載（推薦，最簡單！）

每次推送或手動執行雲端建置後，GitHub Actions 會自動編譯並發布到本倉庫的 **Releases（\`v2.6.6\`）**：

1. 點選本倉庫右側的 **Releases** 分頁，打開 **\`v2.6.6\`**。
2. 直接下載 Assets 中的：
   - **\`ESP32-BikeLight-v2.6.6.apk\`**（傳到 Android 手機點擊安裝）
   - **\`ESP32_BikeLight_v2.6.6_BLE.ino\`**（使用 Arduino IDE 燒錄到 ESP32）
3. 也可以到 **Actions → Build ESP32 BikeLight Android APK & Release v2.6.6 → Artifacts** 下載 **\`ESP32-BikeLight-v2.6.6-APK\`**。

> 💡 **更新小提醒**：如果你之前裝的是 v2.6.4 或 v2.6.5，直接點選 v2.6.6 就能覆蓋升級、免卸載！若是從 v2.6.3（含）以前的舊版本升級，只需先卸載舊版一次即可。

### 方法二：自己用 Android Studio 編譯

1. 下載或 \`git clone\` 本倉庫。
2. 用 **Android Studio** 開啟專案資料夾，等待專案同步完成。
3. 點選上方選單 **Build → Build Bundle(s) / APK(s) → Build APK(s)**，就能在輸出資料夾拿到安裝檔。

---

## 🚀 首次打開 App 的小設定

安裝好第一次打開時，只要照著畫面提示做完幾個小步驟就能上路：

1. **允許必要權限**：依序開啟「附近裝置（藍牙）」、「定位」、「通知」與「顯示在其他應用程式上層（懸浮窗）」，若要使用摔車求救再一併允許電話與簡訊權限。
2. **進入左側選單「⚙️ 應用設定」填寫偏好**：點擊左上角 \`☰\` 打開側滑選單，設定你的藍牙配對碼、緊急聯絡人、防盜手機警報聲、SOS 全螢幕／彈窗模式，以及「導航跳轉」與「簡訊發送」各自偏好的地圖 App。
3. **關閉省電限制（建議）**：把本 App 的電池用量設為「不受限制」，每 30 秒連線巡檢、背景防盜通知與黑匣子記錄會更穩定。

---

## ❓ 常見問題

- **Q：藍牙顯示已連線，但畫面沒有顯示方向燈或時速？**  
  A：請到 App 的「應用設定」檢查配對碼是否和車燈端設定的一樣。為了安全，配對碼不同時只會維持連線、不會傳送資料。
- **Q：停好車過了 5 分鐘藍牙斷開了，是當機嗎？**  
  A：不是喔！這是正常的省電休眠設計，只要輕晃或牽動車子，車燈就會立刻醒來，App 也會在每 30 秒巡檢時自動連回。
- **Q：安裝新版時手機跳出「與現有套件衝突」怎麼辦？**  
  A：若是從 v2.6.3 或更舊版本升級，只要先移除舊版再安裝一次即可；從 v2.6.4 起往後升級都能直接覆蓋安裝。

---

## 🤝 歡迎交流

喜歡這個小專案的話歡迎點個 **Star ⭐**！有任何使用心得、點子或遇到問題，都很歡迎開 **Issue** 一起討論。
`},{path:`README_APK_BUILD.md`,category:`docs`,description:`簡明 APK 與 .ino 韌體取得與安裝快速指南`,content:`# 📦 APK 與 ESP32 .ino 取得快速指南（v2.6.6）

完整功能介紹與使用方式請參考同目錄的 [\`README.md\`](./README.md) 👋

## 方法一：透過 GitHub Actions 自動打包並發布 Releases（推薦）

1. 將本專案檔案上傳或推送到你的 GitHub 倉庫。
2. 切換到倉庫上方的 **Actions** 分頁，點選 **Build ESP32 BikeLight Android APK & Release v2.6.6**，等待約 2 分鐘出現綠色勾勾。
3. 建置完成後，直接前往倉庫的 **Releases → \`v2.6.6\`**，即可下載：
   - **\`ESP32-BikeLight-v2.6.6.apk\`**（Android 安裝檔）
   - **\`ESP32_BikeLight_v2.6.6_BLE.ino\`**（ESP32 Arduino 韌體）
4. 亦可於 Actions 頁面下方的 **Artifacts** 下載 **\`ESP32-BikeLight-v2.6.6-APK\`**。

## 方法二：使用本機 Android Studio 編譯

1. 使用 **Android Studio**（建議 JDK 17 以上）開啟本專案資料夾。
2. 等待專案同步完成後，點選 **Build → Build Bundle(s) / APK(s) → Build APK(s)**。
3. 完成後即可在 \`app/build/outputs/apk/debug/app-debug.apk\` 找到安裝檔。

## 小提醒

- **初次開啟設定**：安裝後點擊左上角 \`☰\` 進入「⚙️ 應用設定」，設定你的藍牙配對碼、緊急聯絡人、SOS 顯示方式與導航／簡訊地圖。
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
`},{path:`app/smartbike-debug.p12.b64`,category:`gradle`,description:`內建固定 PKCS#12 簽章憑證（Base64），保證 v2.6.4 起所有編譯 APK 皆使用同一憑證可直接覆蓋更新`,content:F},{path:`app/build.gradle.kts`,category:`gradle`,description:`App 模組組態（SDK 26–34、v2.6.6、自動解碼固定 PKCS#12 簽章、Material3、Play Services GPS）`,content:`import java.util.Base64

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
        versionCode = 266
        versionName = "2.6.6"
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
    val SERVICE_UUID: UUID = UUID.fromString("${He.SERVICE}")
    val CHAR_TELEMETRY: UUID = UUID.fromString("${He.CHAR_TELEMETRY_NOTIFY}")
    val CHAR_PHONE_SYNC: UUID = UUID.fromString("${He.CHAR_PHONE_SYNC_WRITE}")
    val CHAR_COMMAND: UUID = UUID.fromString("${He.CHAR_COMMAND_WRITE}")
    val CCCD_UUID: UUID = UUID.fromString("00002902-0000-1000-8000-00805f9b34fb")
}

object BikeBroadcast {
    const val ACTION_TELEMETRY = "com.smartbike.v26.ACTION_TELEMETRY"
    const val ACTION_CANCEL_SOS = "com.smartbike.v26.ACTION_CANCEL_SOS"
    const val ACTION_DISARM_THEFT = "com.smartbike.v26.ACTION_DISARM_THEFT"
    const val ACTION_ARM_THEFT = "com.smartbike.v26.ACTION_ARM_THEFT"
    const val ACTION_SILENCE_THEFT_ALARM = "com.smartbike.v26.ACTION_SILENCE_THEFT_ALARM"
    const val ACTION_RETRY_PIN = "com.smartbike.v26.ACTION_RETRY_PIN"
    const val ACTION_BB_TOGGLE_REC = "com.smartbike.v26.ACTION_BB_TOGGLE_REC"
    const val ACTION_BB_MARK_LOCK = "com.smartbike.v26.ACTION_BB_MARK_LOCK"
    const val ACTION_BB_CLEAR_UNLOCKED = "com.smartbike.v26.ACTION_BB_CLEAR_UNLOCKED"
    const val ACTION_CHECK_CONN = "com.smartbike.v26.ACTION_CHECK_CONN"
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
    const val EXTRA_BB_RECORDING = "bbRecording"
    const val EXTRA_CONN_HEALTH = "connHealth"
    const val EXTRA_LAST_CONN_CHECK_MS = "lastConnCheckMs"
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
        return if (cleaned.length >= 4) cleaned else "${f}"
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
            pairingPin = sanitizePin(prefs.getString(KEY_PAIRING_PIN, "${f}"))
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
`},{path:`app/src/main/java/com/smartbike/v26/BlackBoxRecorder.kt`,category:`kotlin`,description:`自行車黑匣子（循環寫入行車數據、ESS/SOS/防盜自動鎖檔、手動標記與 CSV 匯出分享）`,content:`package com.smartbike.v26

import android.content.Context
import android.content.Intent
import android.os.Environment
import android.os.SystemClock
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

data class BlackBoxEntry(
    val timestampMs: Long,
    val category: String,
    val locked: Boolean,
    val speedKmh: Float,
    val tiltDeg: Int,
    val turn: String,
    val brakeLevel: Int,
    val alarmState: String,
    val lat: Double,
    val lng: Double,
    val gnssSats: Int,
    val gnssAccM: Float,
    val summary: String
)

class BlackBoxRecorder(private val context: Context) {

    companion object {
        private const val PREF_NAME = "smartbike_blackbox_prefs"
        private const val KEY_RECORDING = "bb_recording"
        private const val LOG_FILE_NAME = "bike_blackbox_v265.csv"
        private const val CSV_HEADER =
            "timestamp_ms,time_str,category,locked,speed_kmh,tilt_deg,turn,brake,alarm,lat,lng,sats,acc_m,summary"
        private const val MAX_UNLOCKED = 600
        private const val MAX_LOCKED = 120
        private const val PERIODIC_MS = 5000L
    }

    private var prevTurn = "OFF"
    private var prevBrake = 0
    private var prevSos = false
    private var prevAlarm = "OFF"
    private var lastPeriodicMs = 0L

    private fun logFile(): File = File(context.filesDir, LOG_FILE_NAME)

    fun isRecording(): Boolean {
        return context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            .getBoolean(KEY_RECORDING, true)
    }

    fun setRecording(enabled: Boolean) {
        context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            .edit()
            .putBoolean(KEY_RECORDING, enabled)
            .apply()
    }

    @Synchronized
    fun recordSample(telemetry: BikeTelemetry, gnss: GnssFusionSnapshot) {
        if (!isRecording() || !telemetry.connected || !telemetry.pinVerified) {
            prevTurn = telemetry.turn
            prevBrake = telemetry.brakeLevel
            prevSos = telemetry.crashSos
            prevAlarm = telemetry.alarmState
            return
        }

        val now = System.currentTimeMillis()
        val incoming = mutableListOf<BlackBoxEntry>()

        if (!prevSos && telemetry.crashSos) {
            incoming.add(
                buildEntry(
                    now,
                    "SOS",
                    true,
                    telemetry,
                    gnss,
                    "偵測摔車倒地（傾角 \${telemetry.tiltDeg}°）自動鎖檔"
                )
            )
        }
        if (prevAlarm != "ALARM" && telemetry.alarmState == "ALARM") {
            incoming.add(
                buildEntry(now, "THEFT", true, telemetry, gnss, "防盜警報觸發（車身異常移動）自動鎖檔")
            )
        } else if (prevAlarm != "ARMED" && telemetry.alarmState == "ARMED") {
            incoming.add(
                buildEntry(now, "THEFT", false, telemetry, gnss, "開啟防盜警戒（BLE 不斷線）")
            )
        }
        if (prevBrake != 2 && telemetry.brakeLevel == 2) {
            incoming.add(
                buildEntry(
                    now,
                    "ESS",
                    true,
                    telemetry,
                    gnss,
                    String.format(Locale.US, "ESS 緊急急煞爆閃（%.1f km/h）自動鎖檔", gnss.speedKmh)
                )
            )
        } else if (prevBrake == 0 && telemetry.brakeLevel == 1) {
            incoming.add(
                buildEntry(
                    now,
                    "BRAKE",
                    false,
                    telemetry,
                    gnss,
                    String.format(Locale.US, "煞車 100%% 爆亮（%.1f km/h）", gnss.speedKmh)
                )
            )
        }
        if (prevTurn != telemetry.turn && telemetry.turn != "OFF") {
            val label = when (telemetry.turn) {
                "L" -> "左方向燈"
                "R" -> "右方向燈"
                else -> "雙黃警示燈"
            }
            incoming.add(
                buildEntry(
                    now,
                    "TURN",
                    false,
                    telemetry,
                    gnss,
                    String.format(Locale.US, "開啟%s（%.1f km/h）", label, gnss.speedKmh)
                )
            )
        }

        val elapsed = SystemClock.elapsedRealtime()
        if (incoming.isEmpty() && elapsed - lastPeriodicMs >= PERIODIC_MS) {
            lastPeriodicMs = elapsed
            incoming.add(
                buildEntry(
                    now,
                    "RIDE",
                    false,
                    telemetry,
                    gnss,
                    String.format(
                        Locale.US,
                        "定時遙測（%.1f km/h · %d° · GNSS %d★）",
                        gnss.speedKmh,
                        telemetry.tiltDeg,
                        gnss.satsUsed
                    )
                )
            )
        }

        prevTurn = telemetry.turn
        prevBrake = telemetry.brakeLevel
        prevSos = telemetry.crashSos
        prevAlarm = telemetry.alarmState

        if (incoming.isNotEmpty()) {
            appendEntries(incoming)
        }
    }

    @Synchronized
    fun markManualLock(telemetry: BikeTelemetry, gnss: GnssFusionSnapshot) {
        val entry = buildEntry(
            System.currentTimeMillis(),
            "MANUAL",
            true,
            telemetry,
            gnss,
            String.format(
                Locale.US,
                "騎士手動鎖檔標記（%.1f km/h · 傾角 %d°）",
                gnss.speedKmh,
                telemetry.tiltDeg
            )
        )
        appendEntries(listOf(entry))
    }

    @Synchronized
    fun clearUnlocked() {
        val lockedOnly = loadAll().filter { it.locked }
        saveAll(lockedOnly)
    }

    @Synchronized
    fun getStatsSummary(): String {
        val all = loadAll()
        val locked = all.count { it.locked }
        val maxSpd = all.maxOfOrNull { it.speedKmh } ?: 0f
        val maxTilt = all.maxOfOrNull { it.tiltDeg } ?: 0
        val recLabel = if (isRecording()) "● REC 錄製中" else "⏸ 已暫停"
        return String.format(
            Locale.US,
            "%s · 共 %d 筆（🔒 鎖檔 %d）· 極速 %.1f km/h · 最大傾角 %d°",
            recLabel,
            all.size,
            locked,
            maxSpd,
            maxTilt
        )
    }

    @Synchronized
    fun getRecentFormatted(limit: Int = 24): String {
        val all = loadAll()
        if (all.isEmpty()) {
            return "尚無黑匣子紀錄。連上車燈騎乘或按「手動鎖檔標記」即開始記錄。"
        }
        val fmt = SimpleDateFormat("HH:mm:ss", Locale.US)
        return all.take(limit).joinToString("\\n") { e ->
            val lockIcon = if (e.locked) "🔒" else "•"
            String.format(
                Locale.US,
                "%s [%s] %s | %.1fkm/h %d° | %s",
                lockIcon,
                fmt.format(Date(e.timestampMs)),
                e.category,
                e.speedKmh,
                e.tiltDeg,
                e.summary
            )
        }
    }

    @Synchronized
    fun exportAndShareCsv(activityContext: Context): String {
        val file = logFile()
        val csvContent = if (file.exists()) {
            file.readText(Charsets.UTF_8)
        } else {
            CSV_HEADER + "\\n"
        }
        val stamp = SimpleDateFormat("yyyyMMdd_HHmmss", Locale.US).format(Date())
        val outDir = activityContext.getExternalFilesDir(Environment.DIRECTORY_DOCUMENTS)
        val exported = File(outDir ?: activityContext.filesDir, "BikeBlackBox_$stamp.csv")
        exported.writeText("\\uFEFF" + csvContent, Charsets.UTF_8)

        val shareIntent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, "ESP32 自行車黑匣子紀錄 ($stamp)")
            putExtra(Intent.EXTRA_TEXT, csvContent.take(12000))
        }
        activityContext.startActivity(Intent.createChooser(shareIntent, "分享自行車黑匣子 CSV 紀錄"))
        return exported.name
    }

    private fun buildEntry(
        timestampMs: Long,
        category: String,
        locked: Boolean,
        telemetry: BikeTelemetry,
        gnss: GnssFusionSnapshot,
        summary: String
    ): BlackBoxEntry {
        return BlackBoxEntry(
            timestampMs = timestampMs,
            category = category,
            locked = locked,
            speedKmh = gnss.speedKmh,
            tiltDeg = telemetry.tiltDeg,
            turn = telemetry.turn,
            brakeLevel = telemetry.brakeLevel,
            alarmState = telemetry.alarmState,
            lat = gnss.lat,
            lng = gnss.lng,
            gnssSats = gnss.satsUsed,
            gnssAccM = gnss.accuracyM,
            summary = summary.replace(",", "，").replace("\\n", " ")
        )
    }

    private fun appendEntries(incoming: List<BlackBoxEntry>) {
        val merged = incoming + loadAll()
        val kept = mutableListOf<BlackBoxEntry>()
        var unlockedCount = 0
        var lockedCount = 0
        for (item in merged) {
            if (item.locked) {
                if (lockedCount < MAX_LOCKED) {
                    kept.add(item)
                    lockedCount++
                }
            } else if (unlockedCount < MAX_UNLOCKED) {
                kept.add(item)
                unlockedCount++
            }
        }
        saveAll(kept)
    }

    private fun loadAll(): List<BlackBoxEntry> {
        val file = logFile()
        if (!file.exists()) return emptyList()
        val lines = try {
            file.readLines(Charsets.UTF_8)
        } catch (_: Exception) {
            return emptyList()
        }
        val result = mutableListOf<BlackBoxEntry>()
        for (line in lines.drop(1)) {
            val cols = line.split(",")
            if (cols.size < 14) continue
            val ts = cols[0].toLongOrNull() ?: continue
            result.add(
                BlackBoxEntry(
                    timestampMs = ts,
                    category = cols[2],
                    locked = cols[3] == "LOCKED",
                    speedKmh = cols[4].toFloatOrNull() ?: 0f,
                    tiltDeg = cols[5].toIntOrNull() ?: 0,
                    turn = cols[6],
                    brakeLevel = cols[7].toIntOrNull() ?: 0,
                    alarmState = cols[8],
                    lat = cols[9].toDoubleOrNull() ?: 0.0,
                    lng = cols[10].toDoubleOrNull() ?: 0.0,
                    gnssSats = cols[11].toIntOrNull() ?: 0,
                    gnssAccM = cols[12].toFloatOrNull() ?: 99f,
                    summary = cols.drop(13).joinToString(",")
                )
            )
        }
        return result
    }

    private fun saveAll(entries: List<BlackBoxEntry>) {
        val fmt = SimpleDateFormat("yyyy-MM-dd HH:mm:ss", Locale.US)
        val sb = StringBuilder()
        sb.append(CSV_HEADER).append("\\n")
        for (e in entries) {
            sb.append(
                String.format(
                    Locale.US,
                    "%d,%s,%s,%s,%.1f,%d,%s,%d,%s,%.5f,%.5f,%d,%.1f,%s\\n",
                    e.timestampMs,
                    fmt.format(Date(e.timestampMs)),
                    e.category,
                    if (e.locked) "LOCKED" else "RING",
                    e.speedKmh,
                    e.tiltDeg,
                    e.turn,
                    e.brakeLevel,
                    e.alarmState,
                    e.lat,
                    e.lng,
                    e.gnssSats,
                    e.gnssAccM,
                    e.summary
                )
            )
        }
        try {
            logFile().writeText(sb.toString(), Charsets.UTF_8)
        } catch (_: Exception) {
        }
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
        private const val CONNECTION_CHECK_INTERVAL_MS = 30_000L
    }

    private val handler = Handler(Looper.getMainLooper())
    private var bluetoothManager: BluetoothManager? = null
    private var bluetoothAdapter: BluetoothAdapter? = null
    private var gatt: BluetoothGatt? = null
    private var syncChar: BluetoothGattCharacteristic? = null
    private var cmdChar: BluetoothGattCharacteristic? = null

    private lateinit var gnssTracker: GnssFusionTracker
    private lateinit var sosCallManager: SosCallManager
    private lateinit var blackBoxRecorder: BlackBoxRecorder

    private var telemetry = BikeTelemetry()
    private var gnssSnapshot = GnssFusionSnapshot()
    private var isScanning = false
    private var pinVerified = false
    private var servicesDiscovered = false
    private var lastCmdWriteMs = 0L
    private var lastTelemetryRxMs = 0L
    private var lastConnCheckMs = 0L
    private var connHealth = "SCAN_RECONNECT"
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
            BikeBroadcast.ACTION_BB_TOGGLE_REC -> {
                val next = !blackBoxRecorder.isRecording()
                blackBoxRecorder.setRecording(next)
                broadcastState()
            }
            BikeBroadcast.ACTION_BB_MARK_LOCK -> {
                blackBoxRecorder.markManualLock(telemetry, gnssSnapshot)
                broadcastState()
            }
            BikeBroadcast.ACTION_BB_CLEAR_UNLOCKED -> {
                blackBoxRecorder.clearUnlocked()
                broadcastState()
            }
            BikeBroadcast.ACTION_CHECK_CONN -> {
                checkConnectionHealth(manual = true)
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

    private val connectionWatchdogRunnable = object : Runnable {
        override fun run() {
            checkConnectionHealth(manual = false)
            handler.postDelayed(this, CONNECTION_CHECK_INTERVAL_MS)
        }
    }

    @SuppressLint("MissingPermission")
    private fun checkConnectionHealth(manual: Boolean) {
        val nowElapsed = SystemClock.elapsedRealtime()
        lastConnCheckMs = System.currentTimeMillis()
        val activeGatt = gatt
        val deviceState = if (activeGatt != null && hasBleConnectPermission()) {
            try {
                bluetoothManager?.getConnectionState(activeGatt.device, BluetoothProfile.GATT)
                    ?: BluetoothProfile.STATE_DISCONNECTED
            } catch (_: Exception) {
                BluetoothProfile.STATE_DISCONNECTED
            }
        } else {
            BluetoothProfile.STATE_DISCONNECTED
        }

        if (!telemetry.connected || activeGatt == null || deviceState != BluetoothProfile.STATE_CONNECTED) {
            connHealth = "SCAN_RECONNECT"
            pinVerified = false
            servicesDiscovered = false
            telemetry = BikeTelemetry(connected = false, pinVerified = false)
            syncChar = null
            cmdChar = null
            try {
                activeGatt?.disconnect()
                activeGatt?.close()
            } catch (_: Exception) {
            }
            gatt = null
            stopBleScan()
            startBleScan()
            updateNotification(if (manual) "手動巡檢：重新搜尋 ESP32 車燈..." else "每 30 秒巡檢：未連線，自動重掃車燈...")
            broadcastState()
            return
        }

        val silentMs = if (lastTelemetryRxMs > 0L) nowElapsed - lastTelemetryRxMs else 0L
        if (pinVerified && lastTelemetryRxMs > 0L && silentMs >= CONNECTION_CHECK_INTERVAL_MS) {
            connHealth = "STALE_RECONNECT"
            pinVerified = false
            servicesDiscovered = false
            telemetry = BikeTelemetry(connected = false, pinVerified = false)
            syncChar = null
            cmdChar = null
            try {
                activeGatt.disconnect()
                activeGatt.close()
            } catch (_: Exception) {
            }
            gatt = null
            stopBleScan()
            updateNotification("每 30 秒巡檢：遙測逾時，自動重連車燈...")
            broadcastState()
            handler.postDelayed({ startBleScan() }, 600L)
            return
        }

        if (!pinVerified) {
            connHealth = "PIN_RETRY"
            sendPairingPin()
            updateNotification("每 30 秒巡檢：重送配對碼驗證...")
            broadcastState()
            return
        }

        connHealth = "OK"
        broadcastState()
    }

    override fun onCreate() {
        super.onCreate()
        sosCallManager = SosCallManager(this)
        blackBoxRecorder = BlackBoxRecorder(this)
        gnssTracker = GnssFusionTracker(this) { snap ->
            gnssSnapshot = snap
        }
        val btMgr = getSystemService(Context.BLUETOOTH_SERVICE) as BluetoothManager
        bluetoothManager = btMgr
        bluetoothAdapter = btMgr.adapter

        val filter = IntentFilter().apply {
            addAction(BikeBroadcast.ACTION_CANCEL_SOS)
            addAction(BikeBroadcast.ACTION_DISARM_THEFT)
            addAction(BikeBroadcast.ACTION_ARM_THEFT)
            addAction(BikeBroadcast.ACTION_SILENCE_THEFT_ALARM)
            addAction(BikeBroadcast.ACTION_RETRY_PIN)
            addAction(BikeBroadcast.ACTION_BB_TOGGLE_REC)
            addAction(BikeBroadcast.ACTION_BB_MARK_LOCK)
            addAction(BikeBroadcast.ACTION_BB_CLEAR_UNLOCKED)
            addAction(BikeBroadcast.ACTION_CHECK_CONN)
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
        handler.postDelayed(connectionWatchdogRunnable, CONNECTION_CHECK_INTERVAL_MS)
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
            .setContentTitle("ESP32 智慧車燈 v2.6.6")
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
                lastTelemetryRxMs = SystemClock.elapsedRealtime()
                connHealth = "PIN_RETRY"
                telemetry = BikeTelemetry(connected = true, pinVerified = false)
                updateNotification("BLE 已連線 · 協商 MTU 並驗證配對碼...")
                // v2.6.4+: Request 128-byte ATT MTU so full telemetry (including ALM=ARMED) is never truncated at 20 bytes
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
                connHealth = "SCAN_RECONNECT"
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
        lastTelemetryRxMs = SystemClock.elapsedRealtime()
        connHealth = "OK"
        telemetry = parsed.copy(connected = true, pinVerified = true)
        if (!wasVerified) {
            updateNotification("BLE 已連線 · 配對碼已驗證 · 每 30 秒連線巡檢中")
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
        blackBoxRecorder.recordSample(telemetry, gnssSnapshot)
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
            putExtra(BikeBroadcast.EXTRA_BB_RECORDING, blackBoxRecorder.isRecording())
            putExtra(BikeBroadcast.EXTRA_CONN_HEALTH, connHealth)
            putExtra(BikeBroadcast.EXTRA_LAST_CONN_CHECK_MS, lastConnCheckMs)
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
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class MainActivity : AppCompatActivity() {

    private lateinit var tvAppVersion: TextView
    private lateinit var tvPageTitle: TextView
    private lateinit var tvFooterVersion: TextView
    private lateinit var btnOpenDrawer: Button
    private lateinit var btnCloseDrawer: Button
    private lateinit var drawerScrim: View
    private lateinit var navDrawerPanel: LinearLayout
    private lateinit var tvDrawerBleStatus: TextView
    private lateinit var tvDrawerConnCheck: TextView
    private lateinit var btnDrawerCheckConn: Button
    private lateinit var navItemDashboard: Button
    private lateinit var navItemBlackBox: Button
    private lateinit var navItemSettings: Button
    private lateinit var btnDrawerLaunchMaps: Button
    private lateinit var panelDashboard: LinearLayout
    private lateinit var scrollBlackBox: ScrollView
    private lateinit var scrollSettings: ScrollView
    private lateinit var tvDashBlackBoxBadge: TextView

    // Black Box Views
    private lateinit var blackBoxRecorder: BlackBoxRecorder
    private lateinit var tvBlackBoxStats: TextView
    private lateinit var tvBlackBoxLog: TextView
    private lateinit var btnBlackBoxToggleRec: Button
    private lateinit var btnBlackBoxMarkLock: Button
    private lateinit var btnBlackBoxExport: Button
    private lateinit var btnBlackBoxClear: Button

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
    private var drawerOpen = false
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
    private var lastConnHealth = "SCAN_RECONNECT"
    private var lastConnCheckMs = 0L
    private val checkTimeFmt = SimpleDateFormat("HH:mm:ss", Locale.getDefault())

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
            lastConnHealth = intent.getStringExtra(BikeBroadcast.EXTRA_CONN_HEALTH) ?: "SCAN_RECONNECT"
            lastConnCheckMs = intent.getLongExtra(BikeBroadcast.EXTRA_LAST_CONN_CHECK_MS, 0L)
            renderDashboard()
            if (activeTab == "blackbox") {
                renderBlackBoxTab()
            }
        }
    }

    private fun openDrawer() {
        if (drawerOpen) return
        drawerOpen = true
        val drawerWidth = if (navDrawerPanel.width > 0) navDrawerPanel.width.toFloat() else 268f * resources.displayMetrics.density
        drawerScrim.visibility = View.VISIBLE
        drawerScrim.alpha = 0f
        drawerScrim.animate().alpha(1f).setDuration(200L).start()
        navDrawerPanel.visibility = View.VISIBLE
        navDrawerPanel.translationX = -drawerWidth
        navDrawerPanel.animate().translationX(0f).setDuration(220L).start()
    }

    private fun closeDrawer() {
        if (!drawerOpen) return
        drawerOpen = false
        val drawerWidth = if (navDrawerPanel.width > 0) navDrawerPanel.width.toFloat() else 268f * resources.displayMetrics.density
        drawerScrim.animate().alpha(0f).setDuration(180L).withEndAction {
            drawerScrim.visibility = View.GONE
        }.start()
        navDrawerPanel.animate().translationX(-drawerWidth).setDuration(200L).withEndAction {
            navDrawerPanel.visibility = View.GONE
        }.start()
    }

    private fun switchTab(tab: String) {
        activeTab = tab
        val isDash = tab == "dashboard"
        val isBlackBox = tab == "blackbox"
        val isSettings = tab == "settings"
        panelDashboard.visibility = if (isDash) View.VISIBLE else View.GONE
        scrollBlackBox.visibility = if (isBlackBox) View.VISIBLE else View.GONE
        scrollSettings.visibility = if (isSettings) View.VISIBLE else View.GONE
        tvPageTitle.text = when (tab) {
            "blackbox" -> "📼 自行車黑匣子"
            "settings" -> "⚙️ 應用設定"
            else -> "🚲 單車儀表"
        }
        navItemDashboard.backgroundTintList = android.content.res.ColorStateList.valueOf(
            Color.parseColor(if (isDash) "#2563EB" else "#1E293B")
        )
        navItemBlackBox.backgroundTintList = android.content.res.ColorStateList.valueOf(
            Color.parseColor(if (isBlackBox) "#2563EB" else "#1E293B")
        )
        navItemSettings.backgroundTintList = android.content.res.ColorStateList.valueOf(
            Color.parseColor(if (isSettings) "#2563EB" else "#1E293B")
        )
        if (isBlackBox) {
            renderBlackBoxTab()
        }
        closeDrawer()
    }

    private fun renderBlackBoxTab() {
        val rec = blackBoxRecorder.isRecording()
        tvBlackBoxStats.text = blackBoxRecorder.getStatsSummary()
        tvBlackBoxLog.text = blackBoxRecorder.getRecentFormatted(30)
        btnBlackBoxToggleRec.text = if (rec) "⏸ 暫停黑匣子錄製" else "● 開始黑匣子錄製"
        btnBlackBoxToggleRec.backgroundTintList = android.content.res.ColorStateList.valueOf(
            Color.parseColor(if (rec) "#334155" else "#E11D48")
        )
    }

    private fun renderDashboard() {
        val verified = lastConnected && lastPinVerified

        val bleLabel = when {
            !lastConnected -> "○ 等待 ESP32_BikeLight_v26 連線"
            !lastPinVerified -> "◐ BLE 已連線（配對碼不符）"
            lastAlarmState != "OFF" -> "● BLE 已連線 · 防盜警戒模式"
            else -> "● BLE 已連線 · 每 30 秒自動巡檢"
        }
        tvBleStatus.text = bleLabel
        tvDrawerBleStatus.text = bleLabel
        val healthLabel = when (lastConnHealth) {
            "OK" -> "連線正常"
            "PIN_RETRY" -> "重送配對碼"
            "STALE_RECONNECT" -> "逾時自動重連"
            else -> "重新掃描車燈"
        }
        val checkStamp = if (lastConnCheckMs > 0L) checkTimeFmt.format(Date(lastConnCheckMs)) else "待命中"
        tvDrawerConnCheck.text = "每 30 秒巡檢：$healthLabel ($checkStamp)"
        tvDashBlackBoxBadge.text = if (blackBoxRecorder.isRecording()) "● REC 黑匣子" else "○ REC 暫停"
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
        tvPageTitle = findViewById(R.id.tvPageTitle)
        tvFooterVersion = findViewById(R.id.tvFooterVersion)
        btnOpenDrawer = findViewById(R.id.btnOpenDrawer)
        btnCloseDrawer = findViewById(R.id.btnCloseDrawer)
        drawerScrim = findViewById(R.id.drawerScrim)
        navDrawerPanel = findViewById(R.id.navDrawerPanel)
        tvDrawerBleStatus = findViewById(R.id.tvDrawerBleStatus)
        tvDrawerConnCheck = findViewById(R.id.tvDrawerConnCheck)
        btnDrawerCheckConn = findViewById(R.id.btnDrawerCheckConn)
        navItemDashboard = findViewById(R.id.navItemDashboard)
        navItemBlackBox = findViewById(R.id.navItemBlackBox)
        navItemSettings = findViewById(R.id.navItemSettings)
        btnDrawerLaunchMaps = findViewById(R.id.btnDrawerLaunchMaps)
        panelDashboard = findViewById(R.id.panelDashboard)
        scrollBlackBox = findViewById(R.id.scrollBlackBox)
        scrollSettings = findViewById(R.id.scrollSettings)
        tvDashBlackBoxBadge = findViewById(R.id.tvDashBlackBoxBadge)

        blackBoxRecorder = BlackBoxRecorder(this)
        tvBlackBoxStats = findViewById(R.id.tvBlackBoxStats)
        tvBlackBoxLog = findViewById(R.id.tvBlackBoxLog)
        btnBlackBoxToggleRec = findViewById(R.id.btnBlackBoxToggleRec)
        btnBlackBoxMarkLock = findViewById(R.id.btnBlackBoxMarkLock)
        btnBlackBoxExport = findViewById(R.id.btnBlackBoxExport)
        btnBlackBoxClear = findViewById(R.id.btnBlackBoxClear)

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
        val vName = pkgInfo.versionName ?: "2.6.6"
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

        btnOpenDrawer.setOnClickListener { openDrawer() }
        btnCloseDrawer.setOnClickListener { closeDrawer() }
        drawerScrim.setOnClickListener { closeDrawer() }
        navItemDashboard.setOnClickListener { switchTab("dashboard") }
        navItemBlackBox.setOnClickListener { switchTab("blackbox") }
        navItemSettings.setOnClickListener { switchTab("settings") }
        tvDashBlackBoxBadge.setOnClickListener { switchTab("blackbox") }
        btnQuickOpenSettings.setOnClickListener { switchTab("settings") }
        btnDrawerLaunchMaps.setOnClickListener {
            closeDrawer()
            btnStartOverlayMaps.performClick()
        }
        btnDrawerCheckConn.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_CHECK_CONN).setPackage(packageName))
            Toast.makeText(this, "已立即執行 BLE 連線巡檢", Toast.LENGTH_SHORT).show()
        }
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (drawerOpen) {
                    closeDrawer()
                } else {
                    isEnabled = false
                    onBackPressedDispatcher.onBackPressed()
                }
            }
        })

        btnBlackBoxToggleRec.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_BB_TOGGLE_REC).setPackage(packageName))
            val next = !blackBoxRecorder.isRecording()
            blackBoxRecorder.setRecording(next)
            renderBlackBoxTab()
            Toast.makeText(this, if (next) "黑匣子已開始錄製" else "黑匣子已暫停", Toast.LENGTH_SHORT).show()
        }
        btnBlackBoxMarkLock.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_BB_MARK_LOCK).setPackage(packageName))
            handler.postDelayed({ renderBlackBoxTab() }, 150L)
            Toast.makeText(this, "已手動鎖檔目前行車數據", Toast.LENGTH_SHORT).show()
        }
        btnBlackBoxExport.setOnClickListener {
            val fileName = blackBoxRecorder.exportAndShareCsv(this)
            Toast.makeText(this, "已匯出黑匣子報表：$fileName", Toast.LENGTH_LONG).show()
        }
        btnBlackBoxClear.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_BB_CLEAR_UNLOCKED).setPackage(packageName))
            blackBoxRecorder.clearUnlocked()
            renderBlackBoxTab()
            Toast.makeText(this, "已清除未鎖定紀錄（事故鎖檔已保留）", Toast.LENGTH_SHORT).show()
        }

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
            "啟動懸浮＋高德地圖"
        } else {
            "啟動懸浮＋Google Maps"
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

        <!-- Top App Toolbar with Left Drawer Toggle Button -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:background="#0F172A"
            android:gravity="center_vertical"
            android:orientation="horizontal"
            android:paddingHorizontal="14dp"
            android:paddingVertical="10dp">

            <Button
                android:id="@+id/btnOpenDrawer"
                android:layout_width="42dp"
                android:layout_height="40dp"
                android:backgroundTint="#1E293B"
                android:insetTop="0dp"
                android:insetBottom="0dp"
                android:padding="0dp"
                android:text="☰"
                android:textColor="#F8FAFC"
                android:textSize="18sp"
                android:textStyle="bold" />

            <LinearLayout
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_marginStart="12dp"
                android:layout_weight="1"
                android:orientation="vertical">

                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="@string/app_name"
                    android:textColor="#F8FAFC"
                    android:textSize="16sp"
                    android:textStyle="bold" />

                <TextView
                    android:id="@+id/tvPageTitle"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="🚲 單車儀表"
                    android:textColor="#38BDF8"
                    android:textSize="11sp" />
            </LinearLayout>

            <TextView
                android:id="@+id/tvAppVersion"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:background="#1E293B"
                android:fontFamily="monospace"
                android:paddingHorizontal="10dp"
                android:paddingVertical="4dp"
                android:text="v2.6.6"
                android:textColor="#38BDF8"
                android:textSize="12sp"
                android:textStyle="bold" />
        </LinearLayout>

        <!-- Main Content Frame: Fixed Dashboard (No Scroll) + Scrollable BlackBox & Settings -->
        <FrameLayout
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_weight="1">

            <!-- ==================== PAGE 1: FIXED NON-SCROLLING DASHBOARD ==================== -->
            <LinearLayout
                android:id="@+id/panelDashboard"
                android:layout_width="match_parent"
                android:layout_height="match_parent"
                android:orientation="vertical"
                android:padding="14dp">

                <!-- BLE Status + Quick BlackBox REC Badge -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:gravity="center_vertical"
                    android:orientation="horizontal">

                    <TextView
                        android:id="@+id/tvBleStatus"
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:ellipsize="end"
                        android:maxLines="1"
                        android:text="○ 等待 ESP32_BikeLight_v26 連線"
                        android:textColor="#94A3B8"
                        android:textSize="12sp" />

                    <TextView
                        android:id="@+id/tvDashBlackBoxBadge"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:background="#4C0519"
                        android:fontFamily="monospace"
                        android:paddingHorizontal="8dp"
                        android:paddingVertical="3dp"
                        android:text="● REC 黑匣子"
                        android:textColor="#FDA4AF"
                        android:textSize="10sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <!-- Active Theft Phone Alarm Banner (Conditional) -->
                <LinearLayout
                    android:id="@+id/layoutTheftAlertBanner"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="8dp"
                    android:background="#881337"
                    android:orientation="vertical"
                    android:padding="10dp"
                    android:visibility="gone">

                    <TextView
                        android:id="@+id/tvTheftAlertMsg"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:text="🚨 防盜警報觸發！手機通知與警報聲響起中"
                        android:textColor="#FFF1F2"
                        android:textSize="12sp"
                        android:textStyle="bold" />

                    <Button
                        android:id="@+id/btnSilenceTheftAlarm"
                        android:layout_width="match_parent"
                        android:layout_height="38dp"
                        android:layout_marginTop="6dp"
                        android:backgroundTint="#FFFFFF"
                        android:text="🔇 先靜音手機警報聲"
                        android:textColor="#9F1239"
                        android:textSize="12sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <Button
                    android:id="@+id/btnCancelSos"
                    android:layout_width="match_parent"
                    android:layout_height="40dp"
                    android:layout_marginTop="8dp"
                    android:backgroundTint="#E11D48"
                    android:text="取消摔車 SOS"
                    android:textColor="#FFFFFF"
                    android:textSize="12sp"
                    android:textStyle="bold"
                    android:visibility="gone" />

                <!-- Turn Signals Row (Fixed Height) -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="10dp"
                    android:orientation="horizontal">

                    <TextView
                        android:id="@+id/tvDashLeft"
                        android:layout_width="0dp"
                        android:layout_height="76dp"
                        android:layout_marginEnd="6dp"
                        android:layout_weight="1"
                        android:background="#1E293B"
                        android:gravity="center"
                        android:text="◀ 左方向燈"
                        android:textColor="#64748B"
                        android:textSize="16sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/tvDashRight"
                        android:layout_width="0dp"
                        android:layout_height="76dp"
                        android:layout_marginStart="6dp"
                        android:layout_weight="1"
                        android:background="#1E293B"
                        android:gravity="center"
                        android:text="右方向燈 ▶"
                        android:textColor="#64748B"
                        android:textSize="16sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <!-- Center Speedometer Hero Card (Flex-grows to fill remaining screen height without scroll) -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_marginTop="10dp"
                    android:layout_weight="1"
                    android:background="#111827"
                    android:gravity="center"
                    android:orientation="vertical"
                    android:paddingHorizontal="16dp"
                    android:paddingVertical="12dp">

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
                        android:textSize="52sp"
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
                        android:layout_marginTop="6dp"
                        android:gravity="center"
                        android:text="正常騎乘 · 多星系 GNSS 與時間同步中"
                        android:textColor="#94A3B8"
                        android:textSize="12sp" />
                </LinearLayout>

                <!-- Always-visible Anti-Theft Dual Controls -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="10dp"
                    android:orientation="horizontal">

                    <Button
                        android:id="@+id/btnArmTheft"
                        android:layout_width="0dp"
                        android:layout_height="44dp"
                        android:layout_marginEnd="6dp"
                        android:layout_weight="1"
                        android:backgroundTint="#334155"
                        android:text="🔒 開啟防盜"
                        android:textColor="#FDE68A"
                        android:textSize="12sp"
                        android:textStyle="bold" />

                    <Button
                        android:id="@+id/btnDisarmTheft"
                        android:layout_width="0dp"
                        android:layout_height="44dp"
                        android:layout_marginStart="6dp"
                        android:layout_weight="1"
                        android:backgroundTint="#0F766E"
                        android:text="🔓 關閉防盜"
                        android:textColor="#FFFFFF"
                        android:textSize="12sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <!-- Launch / Stop Floating HUD Row (Compact Single Row) -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="8dp"
                    android:orientation="horizontal">

                    <Button
                        android:id="@+id/btnStartOverlayMaps"
                        android:layout_width="0dp"
                        android:layout_height="44dp"
                        android:layout_marginEnd="6dp"
                        android:layout_weight="2"
                        android:backgroundTint="#2563EB"
                        android:text="啟動懸浮＋Google Maps"
                        android:textColor="#FFFFFF"
                        android:textSize="12sp"
                        android:textStyle="bold" />

                    <Button
                        android:id="@+id/btnStopOverlay"
                        android:layout_width="0dp"
                        android:layout_height="44dp"
                        android:layout_weight="1"
                        android:backgroundTint="#1E293B"
                        android:text="關閉懸浮"
                        android:textColor="#CBD5E1"
                        android:textSize="12sp" />
                </LinearLayout>

                <!-- Compact Single-Line Settings Summary Strip -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="8dp"
                    android:background="#111827"
                    android:gravity="center_vertical"
                    android:orientation="horizontal"
                    android:paddingHorizontal="12dp"
                    android:paddingVertical="8dp">

                    <TextView
                        android:id="@+id/tvSettingsSummary"
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:ellipsize="end"
                        android:maxLines="1"
                        android:text="導航：Google · 簡訊：Google · SOS：全螢幕"
                        android:textColor="#CBD5E1"
                        android:textSize="11sp" />

                    <Button
                        android:id="@+id/btnQuickOpenSettings"
                        android:layout_width="wrap_content"
                        android:layout_height="32dp"
                        android:layout_marginStart="8dp"
                        android:backgroundTint="#1E293B"
                        android:insetTop="0dp"
                        android:insetBottom="0dp"
                        android:minWidth="0dp"
                        android:paddingHorizontal="10dp"
                        android:text="設定 ›"
                        android:textColor="#93C5FD"
                        android:textSize="11sp" />
                </LinearLayout>
            </LinearLayout>

            <!-- ==================== PAGE 2: BICYCLE BLACK BOX (SCROLLABLE) ==================== -->
            <ScrollView
                android:id="@+id/scrollBlackBox"
                android:layout_width="match_parent"
                android:layout_height="match_parent"
                android:fillViewport="true"
                android:visibility="gone">

                <LinearLayout
                    android:id="@+id/panelBlackBox"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:orientation="vertical"
                    android:padding="16dp">

                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:text="📼 自行車黑匣子（行車數據與事故鎖檔）"
                        android:textColor="#F8FAFC"
                        android:textSize="15sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/tvBlackBoxStats"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="8dp"
                        android:background="#111827"
                        android:fontFamily="monospace"
                        android:padding="10dp"
                        android:text="● REC 錄製中 · 等待行車數據..."
                        android:textColor="#38BDF8"
                        android:textSize="12sp" />

                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="10dp"
                        android:orientation="horizontal">

                        <Button
                            android:id="@+id/btnBlackBoxToggleRec"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginEnd="6dp"
                            android:layout_weight="1"
                            android:backgroundTint="#334155"
                            android:text="⏸ 暫停黑匣子錄製"
                            android:textColor="#FFFFFF"
                            android:textSize="12sp"
                            android:textStyle="bold" />

                        <Button
                            android:id="@+id/btnBlackBoxMarkLock"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="6dp"
                            android:layout_weight="1"
                            android:backgroundTint="#4F46E5"
                            android:text="🔒 手動鎖檔標記"
                            android:textColor="#FFFFFF"
                            android:textSize="12sp"
                            android:textStyle="bold" />
                    </LinearLayout>

                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="8dp"
                        android:orientation="horizontal">

                        <Button
                            android:id="@+id/btnBlackBoxExport"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginEnd="6dp"
                            android:layout_weight="1"
                            android:backgroundTint="#059669"
                            android:text="📤 匯出／分享 CSV"
                            android:textColor="#FFFFFF"
                            android:textSize="12sp"
                            android:textStyle="bold" />

                        <Button
                            android:id="@+id/btnBlackBoxClear"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="6dp"
                            android:layout_weight="1"
                            android:backgroundTint="#1E293B"
                            android:text="🧹 清未鎖檔紀錄"
                            android:textColor="#CBD5E1"
                            android:textSize="12sp" />
                    </LinearLayout>

                    <TextView
                        android:id="@+id/tvBlackBoxLog"
                        android:layout_width="match_parent"
                        android:layout_height="wrap_content"
                        android:layout_marginTop="12dp"
                        android:background="#0F172A"
                        android:fontFamily="monospace"
                        android:lineSpacingExtra="4dp"
                        android:padding="12dp"
                        android:text="尚無黑匣子紀錄..."
                        android:textColor="#E2E8F0"
                        android:textSize="11sp" />
                </LinearLayout>
            </ScrollView>

            <!-- ==================== PAGE 3: IN-APP SETTINGS (SCROLLABLE) ==================== -->
            <ScrollView
                android:id="@+id/scrollSettings"
                android:layout_width="match_parent"
                android:layout_height="match_parent"
                android:fillViewport="true"
                android:visibility="gone">

                <LinearLayout
                    android:id="@+id/panelSettings"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:orientation="vertical"
                    android:padding="16dp">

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
            </ScrollView>
        </FrameLayout>
    </LinearLayout>

    <!-- ==================== LEFT SLIDE-OUT NAVIGATION DRAWER ==================== -->
    <View
        android:id="@+id/drawerScrim"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:background="#A6020617"
        android:clickable="true"
        android:focusable="true"
        android:visibility="gone" />

    <LinearLayout
        android:id="@+id/navDrawerPanel"
        android:layout_width="268dp"
        android:layout_height="match_parent"
        android:layout_gravity="start"
        android:background="#0F172A"
        android:clickable="true"
        android:elevation="12dp"
        android:focusable="true"
        android:orientation="vertical"
        android:visibility="gone">

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:background="#0B1120"
            android:orientation="vertical"
            android:padding="16dp">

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
                    android:textSize="16sp"
                    android:textStyle="bold" />

                <Button
                    android:id="@+id/btnCloseDrawer"
                    android:layout_width="34dp"
                    android:layout_height="34dp"
                    android:backgroundTint="#1E293B"
                    android:insetTop="0dp"
                    android:insetBottom="0dp"
                    android:padding="0dp"
                    android:text="✕"
                    android:textColor="#CBD5E1"
                    android:textSize="14sp" />
            </LinearLayout>

            <TextView
                android:id="@+id/tvDrawerBleStatus"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="6dp"
                android:fontFamily="monospace"
                android:text="○ 等待 ESP32_BikeLight_v26 連線"
                android:textColor="#94A3B8"
                android:textSize="11sp" />

            <TextView
                android:id="@+id/tvDrawerConnCheck"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="4dp"
                android:fontFamily="monospace"
                android:text="每 30 秒巡檢：待命中"
                android:textColor="#38BDF8"
                android:textSize="10sp" />

            <Button
                android:id="@+id/btnDrawerCheckConn"
                android:layout_width="match_parent"
                android:layout_height="34dp"
                android:layout_marginTop="6dp"
                android:backgroundTint="#1E293B"
                android:insetTop="0dp"
                android:insetBottom="0dp"
                android:text="🔄 立即檢查連線"
                android:textColor="#93C5FD"
                android:textSize="11sp"
                android:textStyle="bold" />
        </LinearLayout>

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_weight="1"
            android:orientation="vertical"
            android:padding="12dp">

            <Button
                android:id="@+id/navItemDashboard"
                android:layout_width="match_parent"
                android:layout_height="48dp"
                android:backgroundTint="#2563EB"
                android:gravity="start|center_vertical"
                android:paddingHorizontal="14dp"
                android:text="🚲 單車儀表（固定頁）"
                android:textColor="#FFFFFF"
                android:textSize="13sp"
                android:textStyle="bold" />

            <Button
                android:id="@+id/navItemBlackBox"
                android:layout_width="match_parent"
                android:layout_height="48dp"
                android:layout_marginTop="8dp"
                android:backgroundTint="#1E293B"
                android:gravity="start|center_vertical"
                android:paddingHorizontal="14dp"
                android:text="📼 自行車黑匣子"
                android:textColor="#FFFFFF"
                android:textSize="13sp"
                android:textStyle="bold" />

            <Button
                android:id="@+id/navItemSettings"
                android:layout_width="match_parent"
                android:layout_height="48dp"
                android:layout_marginTop="8dp"
                android:backgroundTint="#1E293B"
                android:gravity="start|center_vertical"
                android:paddingHorizontal="14dp"
                android:text="⚙️ 應用設定"
                android:textColor="#FFFFFF"
                android:textSize="13sp"
                android:textStyle="bold" />
        </LinearLayout>

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:background="#0B1120"
            android:orientation="vertical"
            android:padding="14dp">

            <Button
                android:id="@+id/btnDrawerLaunchMaps"
                android:layout_width="match_parent"
                android:layout_height="42dp"
                android:backgroundTint="#1E293B"
                android:text="🗺️ 啟動懸浮導航視窗"
                android:textColor="#38BDF8"
                android:textSize="12sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/tvFooterVersion"
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="10dp"
                android:fontFamily="monospace"
                android:gravity="center"
                android:text="ESP32 智慧車燈 App v2.6.6 (Build 266)"
                android:textColor="#64748B"
                android:textSize="10sp" />
        </LinearLayout>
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
`}]}function Dt(e,t){let n=Et(e,t).map(e=>({path:`ESP32-BikeLight-Android/${e.path}`,content:e.content}));if(t?.extraBinaryFiles)for(let e of t.extraBinaryFiles){let t=e.path.replace(/^\/+/,``);n.push({path:`ESP32-BikeLight-Android/${t}`,content:e.bytes})}return wt(n)}var I=new class{constructor(){this.ctx=null,this.osc=null,this.gain=null,this.muted=!0,this.currentlyOn=!1}setMuted(e){this.muted=e,e?this.stopTone():this.currentlyOn&&this.startTone()}isMuted(){return this.muted}setBuzzerState(e){e!==this.currentlyOn&&(this.currentlyOn=e,this.muted||(e?this.startTone():this.stopTone()))}ensureContext(){if(typeof window>`u`)return null;let e=window.AudioContext||window.webkitAudioContext;return e?(this.ctx||=new e,this.ctx.state===`suspended`&&this.ctx.resume(),this.ctx):null}startTone(){try{let e=this.ensureContext();if(!e)return;this.stopTone();let t=e.createOscillator(),n=e.createGain();t.type=`square`,t.frequency.setValueAtTime(2700,e.currentTime),n.gain.setValueAtTime(.035,e.currentTime),t.connect(n),n.connect(e.destination),t.start(),this.osc=t,this.gain=n}catch{}}stopTone(){try{this.osc&&=(this.osc.stop(),this.osc.disconnect(),null),this.gain&&=(this.gain.disconnect(),null)}catch{this.osc=null,this.gain=null}}},Ot=`./assets/aistudio/07_Mitsukiyo_05_Unwelcome_School_a540a4d1.mp3`,kt=`Unwelcome School (Mitsukiyo)`,At=new class{constructor(){this.audioEl=null,this.ctx=null,this.osc=null,this.gain=null,this.intervalId=null,this.highTone=!0,this.muted=!1,this.active=!1,this.previewing=!1,this.playing=!1}setMuted(e){this.muted=e,this.syncPlayback()}setActive(e){e!==this.active&&(this.active=e,this.syncPlayback())}setPreviewing(e){e!==this.previewing&&(this.previewing=e,this.syncPlayback())}syncPlayback(){let e=!this.muted&&(this.active||this.previewing);e&&!this.playing?this.startAlarmAudio():!e&&this.playing&&this.stopAll()}ensureAudioElement(){if(typeof window>`u`||typeof Audio>`u`)return null;if(!this.audioEl){let e=new Audio(Ot);e.loop=!0,e.preload=`auto`,e.volume=1,this.audioEl=e}return this.audioEl}ensureContext(){if(typeof window>`u`)return null;let e=window.AudioContext||window.webkitAudioContext;return e?(this.ctx||=new e,this.ctx.state===`suspended`&&this.ctx.resume(),this.ctx):null}startAlarmAudio(){this.playing=!0;let e=this.ensureAudioElement();if(e)try{e.currentTime=0;let t=e.play();t&&typeof t.catch==`function`&&t.catch(()=>{this.playing&&this.startFallbackSiren()});return}catch{}this.startFallbackSiren()}startFallbackSiren(){try{let e=this.ensureContext();if(!e)return;this.stopFallbackSiren();let t=e.createOscillator(),n=e.createGain();t.type=`sawtooth`,t.frequency.setValueAtTime(1320,e.currentTime),n.gain.setValueAtTime(.05,e.currentTime),t.connect(n),n.connect(e.destination),t.start(),this.osc=t,this.gain=n,this.highTone=!0,this.intervalId=window.setInterval(()=>{this.osc&&this.ctx&&(this.highTone=!this.highTone,this.osc.frequency.setValueAtTime(this.highTone?1320:880,this.ctx.currentTime))},220)}catch{}}stopFallbackSiren(){this.intervalId!==null&&(window.clearInterval(this.intervalId),this.intervalId=null);try{this.osc&&=(this.osc.stop(),this.osc.disconnect(),null),this.gain&&=(this.gain.disconnect(),null)}catch{this.osc=null,this.gain=null}}stopAll(){this.playing=!1;try{this.audioEl&&(this.audioEl.pause(),this.audioEl.currentTime=0)}catch{}this.stopFallbackSiren()}},jt=new class{constructor(){this.ctx=null}play(){try{if(typeof window>`u`)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx||=new e,this.ctx.state===`suspended`&&this.ctx.resume();let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`triangle`,n.frequency.setValueAtTime(1150,t),n.frequency.exponentialRampToValueAtTime(860,t+.045),r.gain.setValueAtTime(.06,t),r.gain.exponentialRampToValueAtTime(.001,t+.055),n.connect(r),r.connect(this.ctx.destination),n.start(t),n.stop(t+.06)}catch{}}},Mt=`esp32_bikelight_blackbox_v1`,Nt=1;function Pt(e){return Nt+=1,`bb_${e}_${Nt}`}function Ft(e,t,n,r,i,a,o){let s=e.turnSignal===`LEFT`?`L`:e.turnSignal===`RIGHT`?`R`:e.turnSignal===`HAZARD`?`HAZ`:`OFF`,c=e.outputs.essActive?2:t.leftBrake||t.rightBrake?1:0,l=e.systemState===`THEFT_ALARM`?`ALARM`:e.systemState===`THEFT_GRACE`?`GRACE`:e.systemState===`THEFT_SLEEP`||e.systemState===`THEFT_ARMING`?`ARMED`:`OFF`;return{turn:s,brakeLevel:c,sos:e.systemState===`CRASH_SOS`,alarmState:l,speedKmh:Math.max(0,Math.round(n*10)/10),tiltDeg:Math.round(t.tiltDeg),decelMps2:Math.round(t.decelMps2*10)/10,lat:r,lng:i,gnssSats:a,gnssAccM:o,ldrAdc:t.ldrAdc}}function It(e,t,n,r,i,a=Date.now()){return{id:Pt(a),timestampMs:a,category:t,severity:n,locked:r,summary:i,speedKmh:e.speedKmh,tiltDeg:e.tiltDeg,decelMps2:e.decelMps2,turn:e.turn,brakeLevel:e.brakeLevel,alarmState:e.alarmState,lat:Number(e.lat.toFixed(5)),lng:Number(e.lng.toFixed(5)),gnssSats:e.gnssSats,gnssAccM:Number(e.gnssAccM.toFixed(1)),ldrAdc:e.ldrAdc}}function Lt(e,t,n=Date.now()){if(!e)return[];let r=[];if(!e.sos&&t.sos&&r.push(It(t,`SOS`,`critical`,!0,`偵測摔車倒地（傾角 ${t.tiltDeg}° · ${t.speedKmh.toFixed(1)} km/h）自動鎖檔`,n)),e.alarmState!==`ALARM`&&t.alarmState===`ALARM`?r.push(It(t,`THEFT`,`critical`,!0,`防盜警報觸發（車身異常移動）自動鎖檔`,n)):e.alarmState!==`GRACE`&&t.alarmState===`GRACE`?r.push(It(t,`THEFT`,`warn`,!1,`防盜警戒偵測車身晃動，進入 3 秒緩衝`,n)):e.alarmState!==`ARMED`&&t.alarmState===`ARMED`&&r.push(It(t,`THEFT`,`info`,!1,`開啟防盜警戒模式（BLE 不斷線）`,n)),e.brakeLevel!==2&&t.brakeLevel===2?r.push(It(t,`ESS`,`critical`,!0,`ESS 緊急急煞爆閃（減速 ${t.decelMps2.toFixed(1)} m/s² · ${t.speedKmh.toFixed(1)} km/h）自動鎖檔`,n)):e.brakeLevel===0&&t.brakeLevel===1&&r.push(It(t,`BRAKE`,`info`,!1,`煞車 100% 爆亮（時速 ${t.speedKmh.toFixed(1)} km/h）`,n)),e.turn!==t.turn&&t.turn!==`OFF`){let e=t.turn===`L`?`開啟左方向燈`:t.turn===`R`?`開啟右方向燈`:`開啟雙黃警示燈`;r.push(It(t,`TURN`,`info`,!1,`${e}（時速 ${t.speedKmh.toFixed(1)} km/h）`,n))}return r}function Rt(e,t,n=180,r=80){if(t.length===0)return e;let i=[...t,...e],a=[],o=0,s=0;for(let e of i)e.locked?s<r&&(a.push(e),s+=1):o<n&&(a.push(e),o+=1);return a}function zt(e){return e.filter(e=>e.locked)}function Bt(e,t){return e.map(e=>e.id===t?{...e,locked:!e.locked}:e)}function Vt(e,t){return t===`LOCKED`?e.filter(e=>e.locked):t===`INCIDENTS`?e.filter(e=>e.category===`SOS`||e.category===`ESS`||e.category===`THEFT`||e.category===`MANUAL`):t===`SIGNALS`?e.filter(e=>e.category===`TURN`||e.category===`BRAKE`):e}function Ht(e){let t=0,n=0,r=0,i=0,a=0,o=0,s=0;for(let c of e)c.locked&&(t+=1),c.speedKmh>n&&(n=c.speedKmh),c.tiltDeg>r&&(r=c.tiltDeg),c.decelMps2>i&&(i=c.decelMps2),c.category===`ESS`&&(a+=1),c.category===`SOS`&&(o+=1),c.category===`THEFT`&&c.severity===`critical`&&(s+=1);let c=[...e].sort((e,t)=>e.timestampMs-t.timestampMs),l=0;for(let e=1;e<c.length;e++){let t=(c[e].timestampMs-c[e-1].timestampMs)/1e3;if(t>0&&t<=15){let n=(c[e].speedKmh+c[e-1].speedKmh)/2;l+=n*t/3600}}return{totalCount:e.length,lockedCount:t,maxSpeedKmh:Math.round(n*10)/10,maxTiltDeg:Math.round(r),maxDecelMps2:Math.round(i*10)/10,essCount:a,sosCount:o,theftCount:s,estimatedDistanceKm:Math.round(l*100)/100}}function Ut(e){let t=String(e);return t.includes(`,`)||t.includes(`"`)||t.includes(`
`)?`"${t.replace(/"/g,`""`)}"`:t}function Wt(e){return`\uFEFFtimestamp_iso,category,severity,locked,speed_kmh,tilt_deg,decel_mps2,turn,brake_level,alarm_state,lat,lng,gnss_sats,gnss_acc_m,ldr_adc,summary\n${e.map(e=>[new Date(e.timestampMs).toISOString(),e.category,e.severity,e.locked?`LOCKED`:`RING`,e.speedKmh.toFixed(1),e.tiltDeg,e.decelMps2.toFixed(1),e.turn,e.brakeLevel,e.alarmState,e.lat.toFixed(5),e.lng.toFixed(5),e.gnssSats,e.gnssAccM.toFixed(1),e.ldrAdc,e.summary].map(Ut).join(`,`)).join(`
`)}\n`}function Gt(e){return JSON.stringify({schema:`esp32-bikelight-blackbox-v1`,exportedAtIso:new Date().toISOString(),stats:Ht(e),records:e},null,2)}function Kt(e=Date.now()){return[{id:`seed_bb_1`,timestampMs:e-14e3,category:`ESS`,severity:`critical`,locked:!0,summary:`ESS 緊急急煞爆閃（減速 4.3 m/s² · 26.4 km/h）自動鎖檔`,speedKmh:26.4,tiltDeg:6,decelMps2:4.3,turn:`OFF`,brakeLevel:2,alarmState:`OFF`,lat:25.03428,lng:121.56412,gnssSats:26,gnssAccM:1.8,ldrAdc:2680},{id:`seed_bb_2`,timestampMs:e-22e3,category:`TURN`,severity:`info`,locked:!1,summary:`開啟左方向燈（時速 21.6 km/h）`,speedKmh:21.6,tiltDeg:14,decelMps2:.4,turn:`L`,brakeLevel:0,alarmState:`OFF`,lat:25.03396,lng:121.56447,gnssSats:26,gnssAccM:1.8,ldrAdc:2650},{id:`seed_bb_3`,timestampMs:e-3e4,category:`RIDE`,severity:`info`,locked:!1,summary:`黑匣子開始記錄（多星系 GNSS 26★ · 1Hz 遙測）`,speedKmh:19.2,tiltDeg:2,decelMps2:.1,turn:`OFF`,brakeLevel:0,alarmState:`OFF`,lat:25.03352,lng:121.56488,gnssSats:26,gnssAccM:1.9,ldrAdc:2620}]}function qt(){if(typeof window>`u`)return Kt();try{let e=window.localStorage.getItem(Mt);if(!e)return Kt();let t=JSON.parse(e);if(Array.isArray(t))return t.filter(e=>!!e&&typeof e.id==`string`&&typeof e.timestampMs==`number`&&typeof e.summary==`string`)}catch{}return Kt()}function L(e){if(typeof window<`u`)try{window.localStorage.setItem(Mt,JSON.stringify(e))}catch{}}var Jt=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),R=e(((e,t)=>{t.exports=Jt()}))(),Yt={SOS:{label:`SOS 摔車`,badgeClass:`bg-rose-600 text-white`},ESS:{label:`ESS 急煞`,badgeClass:`bg-rose-100 text-rose-800 border border-rose-200`},THEFT:{label:`防盜事件`,badgeClass:`bg-amber-100 text-amber-900 border border-amber-300`},MANUAL:{label:`手動鎖檔`,badgeClass:`bg-indigo-100 text-indigo-800 border border-indigo-200`},BRAKE:{label:`煞車`,badgeClass:`bg-orange-50 text-orange-800 border border-orange-200`},TURN:{label:`方向燈`,badgeClass:`bg-amber-50 text-amber-800 border border-amber-200`},BLE:{label:`BLE`,badgeClass:`bg-sky-50 text-sky-800 border border-sky-200`},RIDE:{label:`騎乘取樣`,badgeClass:`bg-slate-100 text-slate-600 border border-slate-200`}};function Xt(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(i)}function Zt({records:e,recording:t,onToggleRecording:n,onManualBookmark:r,onToggleLock:i,onClearUnlocked:a,onOpenPhoneBlackBox:o}){let[s,c]=(0,h.useState)(`ALL`),l=(0,h.useMemo)(()=>Ht(e),[e]),u=(0,h.useMemo)(()=>Vt(e,s),[e,s]),d=(0,h.useMemo)(()=>{let t=[...e].slice(0,28).reverse();if(t.length<2)return null;let n=Math.max(35,...t.map(e=>e.speedKmh)),r=Math.max(45,...t.map(e=>e.tiltDeg)),i=700/(t.length-1);return{width:720,height:84,speedPts:t.map((e,t)=>{let r=10+t*i,a=74-e.speedKmh/n*64;return`${r.toFixed(1)},${a.toFixed(1)}`}).join(` `),tiltPts:t.map((e,t)=>{let n=10+t*i,a=74-e.tiltDeg/r*64;return`${n.toFixed(1)},${a.toFixed(1)}`}).join(` `),incidentDots:t.map((e,t)=>{if(!e.locked)return null;let r=10+t*i,a=74-e.speedKmh/n*64;return{id:e.id,x:r,y:a,critical:e.severity===`critical`}}).filter(e=>!!e),maxSpeed:n,maxTilt:r}},[e]);return(0,R.jsxs)(`section`,{"data-testid":`blackbox-panel`,"data-recording":t?`1`:`0`,"data-record-count":e.length,"data-locked-count":l.lockedCount,className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-start justify-between gap-3`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,R.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`自行車黑匣子（行車數據與事故自動鎖檔）`}),(0,R.jsxs)(`span`,{"data-testid":`bb-rec-badge`,className:`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${t?`bg-rose-50 text-rose-700 border border-rose-200`:`bg-slate-100 text-slate-600 border border-slate-200`}`,children:[(0,R.jsx)(E,{className:`w-2 h-2 ${t?`fill-rose-600 text-rose-600`:`fill-slate-400 text-slate-400`}`,"aria-hidden":`true`}),t?`REC 錄製中`:`已暫停`]})]}),(0,R.jsx)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:`循環記錄 GNSS 時速、WGS-84 座標、傾角、減速度與燈號；ESS 急煞、摔車 SOS 與防盜警報會自動鎖檔保護不被覆寫。`})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,R.jsxs)(`button`,{type:`button`,"data-testid":`bb-toggle-rec-btn`,onClick:n,className:`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${t?`bg-slate-900 text-white border-slate-900 hover:bg-slate-800`:`bg-rose-600 text-white border-rose-600 hover:bg-rose-700`}`,children:[t?(0,R.jsx)(k,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,R.jsx)(Te,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),t?`暫停錄製`:`開始錄製`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`bb-bookmark-btn`,onClick:r,className:`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-indigo-800 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors cursor-pointer`,children:[(0,R.jsx)(S,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`手動鎖檔`]}),(0,R.jsx)(`button`,{type:`button`,onClick:o,className:`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer`,children:`在手機檢視`})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 sm:grid-cols-4 gap-2.5`,children:[(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2`,children:[(0,R.jsx)(`div`,{className:`text-[11px] text-slate-500`,children:`最高時速`}),(0,R.jsxs)(`div`,{className:`text-base font-bold font-mono tabular-nums text-slate-900`,children:[l.maxSpeedKmh.toFixed(1),` `,(0,R.jsx)(`span`,{className:`text-[11px] font-normal text-slate-500`,children:`km/h`})]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2`,children:[(0,R.jsx)(`div`,{className:`text-[11px] text-slate-500`,children:`最大傾角 / 減速`}),(0,R.jsxs)(`div`,{className:`text-base font-bold font-mono tabular-nums text-slate-900`,children:[l.maxTiltDeg,`° `,(0,R.jsx)(`span`,{className:`text-slate-300`,children:`/`}),` `,(0,R.jsx)(`span`,{className:`text-sm`,children:l.maxDecelMps2.toFixed(1)}),` `,(0,R.jsx)(`span`,{className:`text-[10px] font-normal text-slate-500`,children:`m/s²`})]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg border border-rose-200 bg-rose-50/60 px-3 py-2`,children:[(0,R.jsx)(`div`,{className:`text-[11px] text-rose-700`,children:`鎖定事故紀錄`}),(0,R.jsxs)(`div`,{"data-testid":`bb-locked-stat`,className:`text-base font-bold font-mono tabular-nums text-rose-800`,children:[l.lockedCount,` `,(0,R.jsx)(`span`,{className:`text-[11px] font-normal text-rose-600`,children:`筆保護`})]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2`,children:[(0,R.jsx)(`div`,{className:`text-[11px] text-slate-500`,children:`總筆數 / 估算里程`}),(0,R.jsxs)(`div`,{className:`text-base font-bold font-mono tabular-nums text-slate-900`,children:[l.totalCount,` `,(0,R.jsxs)(`span`,{className:`text-[11px] font-normal text-slate-500`,children:[`· `,l.estimatedDistanceKm.toFixed(2),` km`]})]})]})]}),d&&(0,R.jsxs)(`div`,{className:`rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 space-y-1.5`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between text-[11px] font-mono`,children:[(0,R.jsx)(`span`,{className:`text-slate-300`,children:`近期黑匣子遙測波形（最近 28 筆）`}),(0,R.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,R.jsx)(`span`,{className:`text-sky-400`,children:`━ 時速 (km/h)`}),(0,R.jsx)(`span`,{className:`text-amber-400`,children:`┄ 傾角 (°)`}),(0,R.jsx)(`span`,{className:`text-rose-400`,children:`● 鎖定事件`})]})]}),(0,R.jsxs)(`svg`,{viewBox:`0 0 ${d.width} ${d.height}`,className:`w-full h-[84px] block`,role:`img`,"aria-label":`自行車黑匣子時速與傾角遙測曲線圖`,children:[(0,R.jsx)(`line`,{x1:`0`,y1:`22`,x2:d.width,y2:`22`,stroke:`#1E293B`,strokeDasharray:`3 3`}),(0,R.jsx)(`line`,{x1:`0`,y1:`52`,x2:d.width,y2:`52`,stroke:`#1E293B`,strokeDasharray:`3 3`}),(0,R.jsx)(`polyline`,{fill:`none`,stroke:`#F59E0B`,strokeWidth:`1.5`,strokeDasharray:`4 3`,points:d.tiltPts}),(0,R.jsx)(`polyline`,{fill:`none`,stroke:`#38BDF8`,strokeWidth:`2.2`,strokeLinejoin:`round`,strokeLinecap:`round`,points:d.speedPts}),d.incidentDots.map(e=>(0,R.jsx)(`circle`,{cx:e.x,cy:e.y,r:`4`,fill:e.critical?`#F43F5E`:`#818CF8`,stroke:`#0F172A`,strokeWidth:`1.5`},e.id))]})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 pt-1`,children:[(0,R.jsx)(`div`,{className:`inline-flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg`,children:[{id:`ALL`,label:`全部 (${e.length})`},{id:`LOCKED`,label:`鎖定事故 (${l.lockedCount})`},{id:`SIGNALS`,label:`燈號與煞車`}].map(e=>(0,R.jsx)(`button`,{type:`button`,"data-testid":`bb-filter-${e.id.toLowerCase()}`,onClick:()=>c(e.id),className:`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${s===e.id?`bg-white text-slate-900 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:e.label},e.id))}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,R.jsxs)(`button`,{type:`button`,"data-testid":`bb-export-csv-btn`,disabled:e.length===0,onClick:()=>{Xt(`ESP32-Bike-BlackBox-${new Date().toISOString().slice(0,19).replace(/[:T]/g,`-`)}.csv`,Wt(e),`text/csv;charset=utf-8`)},className:`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md hover:bg-emerald-100 disabled:opacity-45 cursor-pointer`,children:[(0,R.jsx)(oe,{className:`w-3 h-3`,"aria-hidden":`true`}),`匯出 CSV`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`bb-export-json-btn`,disabled:e.length===0,onClick:()=>{Xt(`ESP32-Bike-BlackBox-${new Date().toISOString().slice(0,19).replace(/[:T]/g,`-`)}.json`,Gt(e),`application/json;charset=utf-8`)},className:`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-45 cursor-pointer`,children:[(0,R.jsx)(le,{className:`w-3 h-3`,"aria-hidden":`true`}),`JSON`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`bb-clear-unlocked-btn`,onClick:a,className:`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer`,children:[(0,R.jsx)(Fe,{className:`w-3 h-3`,"aria-hidden":`true`}),`清未鎖檔`]})]})]}),(0,R.jsx)(`div`,{"data-testid":`bb-log-list`,className:`rounded-lg border border-slate-200 divide-y divide-slate-100 max-h-60 overflow-y-auto`,children:u.length===0?(0,R.jsxs)(`div`,{className:`py-8 text-center text-xs text-slate-500`,children:[(0,R.jsx)(Me,{className:`w-5 h-5 mx-auto mb-1.5 text-slate-400`,"aria-hidden":`true`}),`目前篩選條件下尚無黑匣子紀錄。`]}):u.slice(0,50).map(e=>{let t=Yt[e.category];return(0,R.jsxs)(`div`,{"data-testid":`bb-log-row`,"data-locked":e.locked?`1`:`0`,className:`px-3 py-2 flex items-start justify-between gap-2.5 text-xs ${e.locked?`bg-rose-50/35`:`bg-white`}`,children:[(0,R.jsxs)(`div`,{className:`min-w-0 space-y-0.5`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,R.jsx)(`span`,{className:`font-mono tabular-nums text-[11px] text-slate-400`,children:ct(e.timestampMs)}),(0,R.jsx)(`span`,{className:`px-1.5 py-0.5 rounded text-[10px] font-bold ${t.badgeClass}`,children:t.label}),e.locked&&(0,R.jsxs)(`span`,{className:`inline-flex items-center gap-0.5 text-[10px] font-semibold text-rose-700`,children:[(0,R.jsx)(ge,{className:`w-2.5 h-2.5`,"aria-hidden":`true`}),`已鎖檔`]}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums text-[10.5px] text-slate-500`,children:[e.speedKmh.toFixed(1),` km/h · `,e.tiltDeg,`° · `,e.decelMps2.toFixed(1),` m/s²`]})]}),(0,R.jsx)(`div`,{className:`text-slate-800 leading-snug`,children:e.summary}),(0,R.jsxs)(`div`,{className:`font-mono tabular-nums text-[10px] text-slate-400`,children:[`WGS84 `,e.lat.toFixed(5),`, `,e.lng.toFixed(5),` · GNSS `,e.gnssSats,`★ (±`,e.gnssAccM.toFixed(1),`m) · LDR `,e.ldrAdc]})]}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>i(e.id),"aria-label":e.locked?`解除鎖定 ${e.summary}`:`鎖定保護 ${e.summary}`,className:`p-1.5 rounded-md border shrink-0 transition-colors cursor-pointer ${e.locked?`bg-rose-100 border-rose-200 text-rose-700 hover:bg-rose-200`:`bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100`}`,children:e.locked?(0,R.jsx)(ge,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,R.jsx)(he,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]},e.id)})})]})}function Qt(e){return e===window.location.origin}function $t({contact:e,projectFileCount:t,apkDownloaded:n,onDownloadLocalZip:r}){let[i,a]=(0,h.useState)(null),[o,s]=(0,h.useState)(!1),[c,l]=(0,h.useState)(!1),[u,d]=(0,h.useState)(null),[f,p]=(0,h.useState)(!1),[m,g]=(0,h.useState)(`esp32-bikelight-android-apk`),[_,v]=(0,h.useState)(!1),[y,b]=(0,h.useState)(!1),[x,S]=(0,h.useState)(null),[C,E]=(0,h.useState)(null),[D,ne]=(0,h.useState)(!1),re=(0,h.useRef)(null),ie=(0,h.useRef)(null),ae=()=>{ie.current!==null&&(window.clearInterval(ie.current),ie.current=null)},ce=(0,h.useCallback)(async()=>{try{let e=await fetch(`/api/auth/status`,{credentials:`include`}),t=e.headers.get(`content-type`)||``;if(e.ok&&t.includes(`application/json`)){let t=await e.json();a(t),s(!1)}else s(!0)}catch{s(!0)}},[]);(0,h.useEffect)(()=>{ce()},[ce]),(0,h.useEffect)(()=>{let e=e=>{Qt(e.origin)&&re.current&&e.source===re.current&&(e.data?.type===`OAUTH_AUTH_SUCCESS`?(ae(),re.current=null,l(!1),d(null),ce()):e.data?.type===`OAUTH_AUTH_ERROR`&&(ae(),re.current=null,l(!1),d(typeof e.data.error==`string`?e.data.error:`GitHub 授權失敗，請重試`)))};return window.addEventListener(`message`,e),()=>{window.removeEventListener(`message`,e),ae()}},[ce]);let le=(0,h.useCallback)(async(e,t)=>{ne(!0);try{let n=await fetch(`/api/github/build-status?owner=${encodeURIComponent(e)}&repo=${encodeURIComponent(t)}`,{credentials:`include`});if(n.ok){let e=await n.json();E(e)}}catch{}finally{ne(!1)}},[]);(0,h.useEffect)(()=>{if(!x||C?.status===`completed`)return;let e=window.setInterval(()=>{le(x.owner,x.repo)},5e3);return()=>window.clearInterval(e)},[x,C?.status,le]);let fe=async()=>{d(null),l(!0);try{let e=await fetch(`/api/auth/url`,{credentials:`include`}),t=await e.json();if(!e.ok||!t.url)throw Error(t.error||`無法取得 GitHub 授權網址`);let n=window.open(t.url,`github_oauth_popup`,`width=600,height=720`);if(!n){l(!1),d(`瀏覽器封鎖了彈出視窗，請允許彈出視窗後再點一次連線。`);return}re.current=n,ae(),ie.current=window.setInterval(async()=>{n.closed&&(ae(),re.current=null,l(!1),await ce())},500)}catch(e){l(!1),d(e instanceof Error?e.message:`GitHub 連線發生錯誤`)}},pe=async()=>{d(null);try{await fetch(`/api/auth/logout`,{method:`POST`,credentials:`include`}),S(null),E(null),await ce()}catch{d(`登出失敗，請重試`)}},he=async()=>{d(null),b(!0),E(null);try{let t=await fetch(`/api/github/create-and-build`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`},body:JSON.stringify({repoName:m.trim(),isPrivate:_,contact:e})}),n=await t.json();if(!t.ok)throw Error(n.error||`推送專案到 GitHub 失敗`);S(n),window.setTimeout(()=>{le(n.owner,n.repo)},3e3)}catch(e){d(e instanceof Error?e.message:`推送失敗`)}finally{b(!1)}},ge=`${window.location.origin}/auth/callback`,ve=async()=>{try{await navigator.clipboard.writeText(ge),p(!0),window.setTimeout(()=>p(!1),1800)}catch{}},ye=x&&C?.artifactId?`/api/github/download-artifact?owner=${encodeURIComponent(x.owner)}&repo=${encodeURIComponent(x.repo)}&artifactId=${encodeURIComponent(String(C.artifactId))}`:null;return(0,R.jsxs)(`section`,{"data-testid":`apk-builder-section`,className:`rounded-xl border border-slate-200 bg-white overflow-hidden`,children:[(0,R.jsxs)(`div`,{className:`px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4`,children:[(0,R.jsxs)(`div`,{className:`space-y-1`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,R.jsx)(A,{className:`w-4 h-4 text-blue-600`,"aria-hidden":`true`}),(0,R.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`一鍵推送 GitHub：雲端編譯 v2.6.6 並自動發布 Releases（.apk ＋ .ino）`})]}),(0,R.jsxs)(`p`,{className:`text-xs text-slate-600`,children:[`連線 GitHub 帳號後，一次推送全部 `,t,` 個專案檔（含 `,(0,R.jsx)(`code`,{className:`font-mono text-slate-800`,children:`firmware/ESP32_BikeLight_v2.6.6_BLE.ino`}),` 與靜態網頁 `,(0,R.jsx)(`code`,{className:`font-mono text-slate-800`,children:`docs/`}),`，已預載配對碼`,` `,(0,R.jsx)(`code`,{className:`font-mono font-semibold text-slate-900`,children:e.pairingPin||`123456`}),` `,`與聯絡人`,` `,(0,R.jsxs)(`span`,{className:`font-semibold text-slate-900`,children:[e.name,` / `,e.phone]}),`），建置完成後自動將 `,(0,R.jsx)(`strong`,{className:`text-slate-900`,children:`.apk 與 .ino 一同發布到 GitHub Releases（v2.6.6）`}),`，並保留固定簽章直接覆蓋更新免卸載。`]})]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`download-apk-zip-card`,onClick:r,className:`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer`,children:[n?(0,R.jsx)(ee,{className:`w-3.5 h-3.5 text-emerald-600`,"aria-hidden":`true`}):(0,R.jsx)(oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),n?`已下載本機備份 ZIP`:`備用：下載本機專案 (.zip)`]})]}),(0,R.jsxs)(`div`,{className:`p-6 space-y-5`,children:[u&&(0,R.jsxs)(`div`,{role:`alert`,className:`rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800 flex items-start gap-2`,children:[(0,R.jsx)(T,{className:`w-4 h-4 text-rose-600 shrink-0 mt-0.5`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{children:u})]}),o?(0,R.jsxs)(`div`,{"data-testid":`github-static-mode-banner`,className:`rounded-xl border border-sky-200 bg-sky-50/70 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-sky-950`,children:[(0,R.jsxs)(`div`,{className:`space-y-1 max-w-2xl`,children:[(0,R.jsxs)(`div`,{className:`font-semibold flex items-center gap-1.5`,children:[(0,R.jsx)(de,{className:`w-4 h-4 text-sky-600`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{children:`目前正在瀏覽 GitHub Pages 線上靜態版工作台`})]}),(0,R.jsxs)(`p`,{className:`text-sky-900/80 leading-relaxed`,children:[`所有的車燈模擬、手機懸浮預覽、腳位接線圖、ESP32 韌體匯出與本機 APK 專案 ZIP 下載都能直接使用！若要直接取得最新編譯好的 `,(0,R.jsx)(`strong`,{children:`v2.6.6 Android .apk 與 ESP32 .ino`}),`，可前往倉庫的 `,(0,R.jsx)(`strong`,{children:`Releases → v2.6.6`}),` 或 `,(0,R.jsx)(`strong`,{children:`Actions → Artifacts`}),` 下載。`]})]}),(0,R.jsxs)(`button`,{type:`button`,onClick:r,className:`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors cursor-pointer shrink-0`,children:[(0,R.jsx)(oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`下載完整 Android 專案 (.zip)`]})]}):i?.connected?(0,R.jsxs)(`div`,{className:`space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-2.5 text-xs`,children:[(0,R.jsx)(w,{className:`w-4 h-4 text-emerald-600 shrink-0`,"aria-hidden":`true`}),(0,R.jsxs)(`span`,{className:`text-slate-700`,children:[`已連線 GitHub 帳號：`,(0,R.jsxs)(`strong`,{className:`font-mono text-slate-950 ml-1`,children:[`@`,i.user?.login]})]})]}),(0,R.jsxs)(`button`,{type:`button`,onClick:pe,className:`inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer`,children:[(0,R.jsx)(_e,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`中斷連線`]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end`,children:[(0,R.jsxs)(`div`,{className:`md:col-span-5`,children:[(0,R.jsx)(`label`,{htmlFor:`gh-repo-name`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`GitHub 倉庫名稱（若已存在會直接推送更新）`}),(0,R.jsx)(`input`,{id:`gh-repo-name`,type:`text`,value:m,onChange:e=>g(e.target.value),className:`w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]}),(0,R.jsxs)(`div`,{className:`md:col-span-3 pb-1.5`,children:[(0,R.jsxs)(`label`,{className:`inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer`,children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:_,onChange:e=>v(e.target.checked),className:`w-4 h-4 accent-blue-600 rounded`}),(0,R.jsx)(`span`,{children:`設為私人倉庫`})]}),(0,R.jsx)(`div`,{className:`text-[10px] text-slate-500 mt-0.5`,children:_?`免費帳號私人倉庫需公開才能用 Pages`:`公開倉庫可自動啟用 GitHub Pages 網頁`})]}),(0,R.jsx)(`div`,{className:`md:col-span-4`,children:(0,R.jsxs)(`button`,{type:`button`,"data-testid":`github-publish-apk-btn`,onClick:he,disabled:y,className:`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60 transition-colors cursor-pointer`,children:[y?(0,R.jsx)(me,{className:`w-4 h-4 animate-spin`,"aria-hidden":`true`}):(0,R.jsx)(A,{className:`w-4 h-4`,"aria-hidden":`true`}),y?`正在推送專案與網頁檔...`:`一鍵推送（編譯 APK ＋ 部屬網頁）`]})})]}),x&&(0,R.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,R.jsxs)(`div`,{className:`text-xs text-slate-700 flex flex-wrap items-center gap-2`,children:[(0,R.jsxs)(`span`,{className:`font-semibold text-slate-900`,children:[`已推送 `,x.fileCount,` 個檔案至`,` `,(0,R.jsxs)(`a`,{href:x.htmlUrl,target:`_blank`,rel:`noreferrer`,className:`font-mono text-blue-700 hover:underline`,children:[x.owner,`/`,x.repo]})]}),(0,R.jsx)(`span`,{className:`text-slate-300`,children:`|`}),(0,R.jsxs)(`a`,{href:x.actionsUrl,target:`_blank`,rel:`noreferrer`,className:`text-blue-600 font-semibold hover:underline inline-flex items-center gap-1`,children:[`開啟 GitHub Actions 進度`,(0,R.jsx)(se,{className:`w-3 h-3`,"aria-hidden":`true`})]}),(0,R.jsx)(`span`,{className:`text-slate-300`,children:`|`}),(0,R.jsxs)(`a`,{href:x.releasesUrl||`${x.htmlUrl}/releases/tag/v2.6.6`,target:`_blank`,rel:`noreferrer`,className:`text-emerald-700 font-semibold hover:underline inline-flex items-center gap-1`,children:[`前往 Releases v2.6.6（.apk + .ino）`,(0,R.jsx)(se,{className:`w-3 h-3`,"aria-hidden":`true`})]})]}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>le(x.owner,x.repo),disabled:D,className:`inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer`,children:[(0,R.jsx)(De,{className:`w-3.5 h-3.5 ${D?`animate-spin`:``}`,"aria-hidden":`true`}),`重新整理狀態`]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg border border-sky-200 bg-sky-50/80 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs`,children:[(0,R.jsxs)(`div`,{className:`space-y-0.5 min-w-0`,children:[(0,R.jsxs)(`div`,{className:`font-semibold text-sky-950 flex items-center gap-1.5`,children:[(0,R.jsx)(de,{className:`w-3.5 h-3.5 text-sky-600 shrink-0`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{children:x.pagesEnabled?`GitHub Pages 網頁已自動啟用，並已將線上連結寫入 README.md（含 ${x.webFilesCount} 個靜態檔）`:`網頁檔與線上連結已寫入 docs/ 與 README.md`})]}),x.pagesNote?(0,R.jsx)(`div`,{className:`text-[11px] text-amber-800`,children:x.pagesNote}):(0,R.jsxs)(`div`,{className:`text-[11px] text-sky-800 font-mono truncate`,children:[x.pagesUrl,`（約 1 分鐘內生效）`]})]}),(0,R.jsxs)(`a`,{href:x.pagesUrl,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0`,children:[(0,R.jsx)(se,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`開啟線上網頁版`]})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3 pt-1`,children:[(0,R.jsx)(`div`,{className:`flex items-center gap-2 text-xs`,children:C?.status===`completed`&&C.conclusion===`success`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(w,{className:`w-4 h-4 text-emerald-600`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{className:`font-semibold text-emerald-800`,children:`v2.6.6 雲端建置完成！已自動發布 .apk 與 .ino 到 GitHub Releases，或直接點右側下載`})]}):C?.status===`completed`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(T,{className:`w-4 h-4 text-rose-600`,"aria-hidden":`true`}),(0,R.jsxs)(`span`,{className:`font-semibold text-rose-700`,children:[`編譯結束（狀態：`,C.conclusion||`failed`,`），請點上方連結查看 Actions 日誌。`]})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(me,{className:`w-4 h-4 text-blue-600 animate-spin`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{className:`text-slate-700`,children:`GitHub Actions 雲端編譯 v2.6.6 並準備發布 Releases（.apk + .ino）中，每 5 秒自動更新...`})]})}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[C?.status===`completed`&&C.conclusion===`success`&&(0,R.jsxs)(`a`,{href:x.releasesUrl||`${x.htmlUrl}/releases/tag/v2.6.6`,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap`,children:[(0,R.jsx)(se,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`開啟 Releases v2.6.6（.apk + .ino）`]}),ye&&(0,R.jsxs)(`a`,{href:ye,className:`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors whitespace-nowrap`,children:[(0,R.jsx)(O,{className:`w-4 h-4`,"aria-hidden":`true`}),`下載編譯成品（`,C?.artifactSizeBytes?`${(C.artifactSizeBytes/1048576).toFixed(1)} MB`:`ZIP`,`）`]})]})]})]})]}):(0,R.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-5 items-start`,children:[(0,R.jsxs)(`div`,{className:`lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,R.jsx)(`span`,{className:`text-sm font-semibold text-slate-900`,children:`Step 1 · 授權連線 GitHub`}),(0,R.jsx)(`span`,{className:`text-[11px] font-mono text-slate-500`,children:`OAuth 2.0 · repo + workflow`})]}),(0,R.jsxs)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:[`授權完成後，本工具會一次提交 Android APK 專案、部屬互動網頁版到 `,(0,R.jsx)(`code`,{className:`font-mono text-slate-800`,children:`docs/`}),`（自動啟用 GitHub Pages 並將線上網頁連結寫入 `,(0,R.jsx)(`code`,{className:`font-mono text-slate-800`,children:`README.md`}),`），同時自動觸發雲端 APK 編譯。`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`github-oauth-connect-btn`,onClick:fe,disabled:c,className:`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer`,children:[c?(0,R.jsx)(me,{className:`w-4 h-4 animate-spin`,"aria-hidden":`true`}):(0,R.jsx)(ue,{className:`w-4 h-4`,"aria-hidden":`true`}),c?`等待 GitHub 視窗授權中...`:`連線 GitHub（編譯 APK ＋ 部屬網頁）`]})]}),(0,R.jsxs)(`div`,{className:`lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-3`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,R.jsx)(`h3`,{className:`text-xs font-semibold text-slate-900`,children:`首次啟用 GitHub 一鍵建置設定（只需設一次）`}),(0,R.jsx)(`span`,{className:`text-[11px] font-mono font-semibold px-2 py-0.5 rounded ${i?.configured?`bg-emerald-50 text-emerald-700`:`bg-amber-50 text-amber-800`}`,children:i?.configured?`Secrets 已就緒`:`需於 Secrets 填入 OAuth 金鑰`})]}),(0,R.jsx)(`ol`,{className:`text-xs text-slate-600 space-y-2 list-decimal list-inside leading-relaxed`,children:(0,R.jsxs)(`li`,{children:[`前往`,` `,(0,R.jsxs)(`a`,{href:`https://github.com/settings/developers`,target:`_blank`,rel:`noreferrer`,className:`font-semibold text-blue-600 hover:underline inline-flex items-center gap-0.5`,children:[`GitHub Developer Settings`,(0,R.jsx)(se,{className:`w-3 h-3`,"aria-hidden":`true`})]}),` `,`點 `,(0,R.jsx)(`strong`,{className:`text-slate-900`,children:`OAuth Apps → New OAuth App`}),`，將下方網址貼入`,` `,(0,R.jsx)(`strong`,{className:`text-slate-900`,children:`Authorization callback URL`}),`：`]})}),(0,R.jsxs)(`div`,{className:`flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2`,children:[(0,R.jsx)(`code`,{className:`text-[11px] font-mono text-slate-800 truncate flex-1`,children:ge}),(0,R.jsxs)(`button`,{type:`button`,onClick:ve,className:`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-100 cursor-pointer shrink-0`,children:[f?(0,R.jsx)(ee,{className:`w-3 h-3 text-emerald-600`,"aria-hidden":`true`}):(0,R.jsx)(te,{className:`w-3 h-3`,"aria-hidden":`true`}),f?`已複製`:`複製`]})]}),(0,R.jsxs)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:[`2. 接著在 AI Studio 右上角 `,(0,R.jsx)(`strong`,{className:`text-slate-900`,children:`Settings → Secrets`}),` 新增`,` `,(0,R.jsx)(`code`,{className:`font-mono text-slate-800`,children:`GITHUB_CLIENT_ID`}),` 與`,` `,(0,R.jsx)(`code`,{className:`font-mono text-slate-800`,children:`GITHUB_CLIENT_SECRET`}),`，即可點左側按鈕直接推送編譯 APK。`]})]})]})]})]})}function en({contact:e,onContactChange:t,sensors:n,setSensors:r,bikeState:i,setBikeState:a,bleConnected:o,onToggleBleConnected:s,esp32Pin:c,onOpenSimulator:l}){let[u,d]=(0,h.useState)(`dashboard`),[f,p]=(0,h.useState)(!1),[m,g]=(0,h.useState)(null),[_,v]=(0,h.useState)(`top-bar`),[C,w]=(0,h.useState)(!1),[T,E]=(0,h.useState)(22.8),[D,ie]=(0,h.useState)(`open-sky`),[se,ce]=(0,h.useState)(()=>Date.now()),[le,ue]=(0,h.useState)(!1),[de,me]=(0,h.useState)(!0),[_e,xe]=(0,h.useState)(!1),[O,k]=(0,h.useState)(!0),[Te,Ee]=(0,h.useState)(()=>qt()),[A,Oe]=(0,h.useState)(`ALL`),Ae=(0,h.useRef)(null),Pe=(0,h.useRef)(null),Be=e=>{g(e),Pe.current!==null&&window.clearTimeout(Pe.current),Pe.current=window.setTimeout(()=>{g(null),Pe.current=null},2200)};(0,h.useEffect)(()=>()=>{Pe.current!==null&&window.clearTimeout(Pe.current)},[]);let Ve=e=>{d(e),p(!1)},Ue=We(c),Ze=e.pairingPin??`123456`,$e=Ge(Ue,Ze),et=i.systemState===`IDLE_SLEEP`,j=o&&$e,M=Math.round(lt/1e3),dt=(0,h.useRef)(Date.now()),ft=(0,h.useRef)({bleConnected:o,pinMatched:$e,bleDataActive:j});ft.current={bleConnected:o,pinMatched:$e,bleDataActive:j};let[pt,mt]=(0,h.useState)(M),[N,gt]=(0,h.useState)(()=>Date.now()),[vt,yt]=(0,h.useState)(()=>ut({connected:o,pinVerified:$e,lastTelemetryRxMs:j?Date.now():null,nowMs:Date.now()})),bt=e=>{let t=Date.now(),{bleConnected:n,pinMatched:r,bleDataActive:i}=ft.current,a=ut({connected:n,pinVerified:r,lastTelemetryRxMs:i?dt.current:null,nowMs:t});yt(a),gt(t),mt(M),e&&Be(`連線巡檢：${a.label}`)},xt=Ke(e),St=qe(e),P=Je(e),Ct=Ye(e),wt=Xe(e),F=(0,h.useMemo)(()=>tt(D),[D]),Tt=(0,h.useMemo)(()=>({satsUsed:F.satsUsed,accuracyM:F.accuracyM,activeLabel:F.activeLabel}),[F]),[I,Mt]=(0,h.useState)(()=>it()),Nt=(0,h.useMemo)(()=>Et(e),[e]),[Pt,Ut]=(0,h.useState)(`app/src/main/java/com/smartbike/v26/MainActivity.kt`),[Gt,Kt]=(0,h.useState)(!1),[Jt,Yt]=(0,h.useState)(!1),Xt=[`.github/workflows/build-apk.yml`,`firmware/ESP32_BikeLight_v2.6.6_BLE.ino`,`README.md`,`app/build.gradle.kts`,`app/src/main/java/com/smartbike/v26/MainActivity.kt`,`app/src/main/java/com/smartbike/v26/BleBikeService.kt`,`app/src/main/java/com/smartbike/v26/BlackBoxRecorder.kt`,`app/src/main/java/com/smartbike/v26/ContactPrefs.kt`,`app/src/main/java/com/smartbike/v26/FloatingHudService.kt`,`app/src/main/java/com/smartbike/v26/SosCallManager.kt`,`app/src/main/java/com/smartbike/v26/BleProtocol.kt`,`app/src/main/res/layout/activity_main.xml`].map(e=>Nt.find(t=>t.path===e)).filter(e=>!!e),Qt=Nt.find(e=>e.path===Pt)??Xt[0]??Nt[0],en=async()=>{let t;try{let e=await fetch(Ot);if(e.ok){let n=await e.arrayBuffer();n.byteLength>0&&(t=[{path:`app/src/main/res/raw/theft_alarm_custom.mp3`,bytes:new Uint8Array(n)}])}}catch{}let n=Dt(e,{extraBinaryFiles:t}),r=new Blob([n.buffer],{type:`application/zip`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=`ESP32-BikeLight-v2.6.6-Android-APK-Project.zip`,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(i),Yt(!0),window.setTimeout(()=>Yt(!1),3e3)},tn=n=>{t({...e,navMapApp:n,preferredMapApp:n})},nn=n=>{t({...e,smsMapApp:n})},rn=n=>{t({...e,sosDisplayMode:n})},an=n=>{t({...e,theftPhoneAlarm:n})},on=n=>{t({...e,turnSignalSound:n})};(0,h.useEffect)(()=>{let e=window.setInterval(()=>{let e=Date.now();ce(e),ft.current.bleDataActive&&(dt.current=e),Mt(t=>ot(t,1,new Date(e).toISOString())),mt(t=>{if(t<=1){let{bleConnected:t,pinMatched:n,bleDataActive:r}=ft.current,i=ut({connected:t,pinVerified:n,lastTelemetryRxMs:r?dt.current:null,nowMs:e});return yt(i),gt(e),M}return t-1})},1e3);return()=>window.clearInterval(e)},[M]),(0,h.useEffect)(()=>{let e=Date.now();j&&(dt.current=e),yt(ut({connected:o,pinVerified:$e,lastTelemetryRxMs:j?dt.current:null,nowMs:e}))},[o,$e,j]),(0,h.useEffect)(()=>{L(Te)},[Te]);let sn=(0,h.useMemo)(()=>Ft(i,n,T,I.lat,I.lng,F.satsUsed,F.accuracyM),[i,n,T,I.lat,I.lng,F.satsUsed,F.accuracyM]),cn=(0,h.useRef)(sn);cn.current=sn,(0,h.useEffect)(()=>{if(!j||!O){Ae.current=sn;return}let e=Lt(Ae.current,sn,Date.now());Ae.current=sn,e.length>0&&Ee(t=>Rt(t,e))},[j,O,sn]),(0,h.useEffect)(()=>{if(!j||!O)return;let e=window.setInterval(()=>{let e=cn.current,t=It(e,`RIDE`,`info`,!1,`定時遙測（${e.speedKmh.toFixed(1)} km/h · 傾角 ${e.tiltDeg}° · GNSS ${e.gnssSats}★）`,Date.now());Ee(e=>Rt(e,[t]))},5e3);return()=>window.clearInterval(e)},[j,O]);let ln=(0,h.useMemo)(()=>Ht(Te),[Te]),un=(0,h.useMemo)(()=>Vt(Te,A),[Te,A]),dn=()=>{let e=cn.current,t=It(e,`MANUAL`,`warn`,!0,`騎士手動鎖檔標記（${e.speedKmh.toFixed(1)} km/h · 傾角 ${e.tiltDeg}°）`,Date.now());Ee(e=>Rt(e,[t]))},fn=e=>{Ee(t=>Bt(t,e))},pn=()=>{Ee(e=>zt(e))};(0,h.useEffect)(()=>{j&&i.systemState===`CRASH_SOS`&&Mt(t=>t.phase===`IDLE`||t.phase===`CANCELLED`?at(t,e,T,n.tiltDeg||72,Tt):t)},[j,i.systemState,e,T,n.tiltDeg,Tt]);let z=i.systemState===`THEFT_ALARM`?`ALARM`:i.systemState===`THEFT_GRACE`?`GRACE`:i.systemState===`THEFT_SLEEP`||i.systemState===`THEFT_ARMING`?`ARMED`:`OFF`;(0,h.useEffect)(()=>{z!==`ALARM`&&ue(!1)},[z]);let mn=j&&z===`ALARM`&&Ct,hn=mn&&!le;(0,h.useEffect)(()=>(At.setMuted(!de),At.setActive(hn&&de),At.setPreviewing(_e&&de),()=>{At.setActive(!1),At.setPreviewing(!1)}),[hn,de,_e]);let gn=e=>{j&&a(t=>_t(t.systemState===`BOOT_CALIBRATING`||t.systemState===`BOOT_WELCOME`?ht(!0):t,e,n))},_n=()=>{j&&a(e=>_t(_t(e.systemState===`RIDING`?e:ht(!0),{type:`LEFT_LONG_2_0S`},n),{type:`FAST_FORWARD_MS`,ms:3e3},n))},vn=()=>{j&&(ue(!1),a(e=>_t(_t(e,{type:`MOTION_INTERRUPT`},n),{type:`FAST_FORWARD_MS`,ms:3e3},n)))},yn=()=>{j&&(ue(!1),At.setActive(!1),a(e=>_t(e,{type:`BLE_DISARM_THEFT`},n)))},bn=()=>{ue(!0),xe(!1),At.setActive(!1),At.setPreviewing(!1)},xn=()=>{de?xe(e=>!e):(me(!0),xe(!0))},Sn=()=>{if(!j)return;let t={...n,tiltDeg:72,isMoving:!1};r(t),a(e=>_t(e.systemState===`RIDING`?e:ht(!0),{type:`FAST_FORWARD_MS`,ms:5100},t)),Mt(t=>at(it(t.lat,t.lng),e,T,72,Tt))},Cn=()=>{Mt(e=>st(e));let e={...n,tiltDeg:0,isMoving:!0};r(e),a(t=>t.systemState===`CRASH_SOS`?_t(t,{type:`LEFT_SHORT`},e):t)},wn=()=>{Mt(e=>ot(e,Math.max(1,e.remainingSec),new Date().toISOString()))},Tn=()=>{Mt(it()),r(e=>({...e,tiltDeg:0,isMoving:!0})),a(e=>e.systemState===`CRASH_SOS`?_t(e,{type:`LEFT_SHORT`},{...n,tiltDeg:0}):e)},En=nt(i,n,86),Dn=rt({epochSec:se/1e3,speedKmh:T,satCount:F.satsUsed,accuracyM:F.accuracyM,sosAck:+(I.phase===`CANCELLED`)}),On=ct(se),kn=j&&i.outputs.leftYellow,An=j&&i.outputs.rightYellow,jn=j&&(i.turnSignal===`LEFT`||i.turnSignal===`RIGHT`)&&(kn||An),Mn=(0,h.useRef)(!1);(0,h.useEffect)(()=>{let e=Mn.current;Mn.current=jn,!e&&jn&&wt&&de&&!hn&&jt.play()},[jn,wt,de,hn]);let Nn=j&&(n.leftBrake||n.rightBrake||i.outputs.essActive),Pn=j&&i.outputs.essActive,Fn=j&&z!==`OFF`,In=C?`bg-slate-950/78 backdrop-blur-md border-slate-500/60`:`bg-slate-950/95 border-slate-700`,Ln=async()=>{try{await navigator.clipboard.writeText(Qt.content),Kt(!0),window.setTimeout(()=>Kt(!1),1800)}catch{let e=document.createElement(`textarea`);e.value=Qt.content,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e),Kt(!0),window.setTimeout(()=>Kt(!1),1800)}},Rn=I.phase===`COUNTDOWN`||I.phase===`DISPATCHED`;return(0,R.jsxs)(`div`,{className:`space-y-8`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200`,children:[(0,R.jsxs)(`div`,{className:`space-y-1 max-w-3xl`,children:[(0,R.jsx)(`p`,{className:`text-xs font-mono text-slate-500`,children:`v2.6.6-BLE · 每 30 秒自動檢查連線 · 防盜手機通知＋警報聲 · 自行車黑匣子 · 建置自動發布 Releases (.apk + .ino)`}),(0,R.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:`Android BLE 伴侶與地圖懸浮儀表`}),(0,R.jsx)(`p`,{className:`text-sm text-slate-600`,children:`與實機 Android APK v2.6.6 1:1 同步：固定式不捲動單車儀表、左上角側滑選單切換「儀表／黑匣子／應用設定」、背景每 30 秒自動檢查 BLE 連線與重連，建置完成同步發布 .apk 與 .ino 到 GitHub Releases。`})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5 shrink-0`,children:[(0,R.jsxs)(`div`,{className:`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg`,children:[(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-mode-dashboard-btn`,onClick:()=>Ve(`dashboard`),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${u===`dashboard`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[(0,R.jsx)(Ne,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`單車儀表`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-mode-blackbox-btn`,onClick:()=>Ve(`blackbox`),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${u===`blackbox`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[(0,R.jsx)(ae,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`黑匣子紀錄`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-mode-settings-btn`,onClick:()=>Ve(`settings`),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${u===`settings`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[(0,R.jsx)(je,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`應用內設定`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-mode-maps-btn`,onClick:()=>Ve(`maps-overlay`),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${u===`maps-overlay`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[(0,R.jsx)(pe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`地圖懸浮窗`]})]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`download-apk-zip-top`,onClick:en,className:`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer`,children:[Jt?(0,R.jsx)(ee,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,R.jsx)(oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),Jt?`已下載 APK 專案 (.zip)`:`下載 APK 專案 (.zip)`]})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start`,children:[(0,R.jsx)(`div`,{className:`lg:col-span-5 flex flex-col items-center`,children:(0,R.jsxs)(`div`,{"data-testid":`android-phone-preview`,"data-phone-mode":u,"data-overlay-dock":_,"data-sos-phase":I.phase,"data-sos-mode":P,"data-nav-map":xt,"data-sms-map":St,"data-pin-matched":$e?`1`:`0`,"data-alarm-state":z,"data-phone-siren":hn?`1`:`0`,"data-turn-sound":wt?`1`:`0`,"data-left-lit":kn?`1`:`0`,"data-right-lit":An?`1`:`0`,className:`w-full max-w-[368px] rounded-[28px] border-[6px] border-slate-900 bg-slate-950 shadow-sm overflow-hidden`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between px-5 py-2 bg-slate-950 text-[11px] font-mono tabular-nums text-slate-200`,children:[(0,R.jsx)(`div`,{className:`flex items-center gap-2`,children:(0,R.jsx)(`span`,{className:`font-semibold`,children:On.slice(0,5)})}),(0,R.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,R.jsx)(`span`,{"data-testid":`phone-status-ble`,className:o?$e?`text-sky-400`:`text-amber-400`:`text-slate-500`,children:o?$e?`BLE`:`BLE 未驗證`:`BLE 離線`}),(0,R.jsxs)(`span`,{className:`text-cyan-300`,"data-testid":`phone-status-gnss`,children:[`GNSS `,F.satsUsed,`★`]}),(0,R.jsx)(`span`,{className:`text-emerald-400`,children:`86%`})]})]}),(0,R.jsxs)(`div`,{className:`relative h-[610px] bg-slate-900 overflow-hidden select-none`,children:[mn&&(0,R.jsxs)(`div`,{"data-testid":`phone-theft-notification`,className:`absolute top-2 inset-x-2.5 z-40 rounded-2xl border border-rose-400/90 bg-rose-950/95 backdrop-blur-md p-3 text-white shadow-xl`,children:[(0,R.jsxs)(`div`,{className:`flex items-start justify-between gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-start gap-2 min-w-0`,children:[(0,R.jsx)(`div`,{className:`w-7 h-7 rounded-lg bg-rose-600 flex items-center justify-center shrink-0 mt-0.5`,children:(0,R.jsx)(y,{className:`w-4 h-4 text-white animate-pulse`,"aria-hidden":`true`})}),(0,R.jsxs)(`div`,{className:`min-w-0`,children:[(0,R.jsx)(`div`,{className:`text-xs font-bold leading-tight text-white`,children:`🚨 愛車防盜警報觸發！`}),(0,R.jsx)(`div`,{className:`text-[11px] text-rose-100 mt-0.5 leading-snug`,children:hn?`ESP32 偵測異常移動，正循環播放警報聲（Unwelcome School (Mitsukiyo)）！`:`ESP32 防盜鳴叫中（手機警報聲已暫時靜音）`})]})]}),(0,R.jsx)(`span`,{className:`text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-800 text-rose-100 shrink-0`,children:`ALARM`})]}),(0,R.jsxs)(`div`,{className:`mt-2.5 grid grid-cols-2 gap-1.5`,children:[(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-silence-theft-notif`,onClick:bn,disabled:!hn,className:`py-1.5 px-2 rounded-lg bg-slate-900/90 hover:bg-slate-800 disabled:opacity-50 text-rose-100 text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer`,children:[(0,R.jsx)(Re,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),hn?`靜音手機警報`:`已靜音`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-disarm-theft-notif`,onClick:yn,className:`py-1.5 px-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer`,children:[(0,R.jsx)(he,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`關閉防盜`]})]})]}),u===`maps-overlay`?(0,R.jsxs)(`div`,{className:`relative w-full h-full bg-[#E8EEF2]`,children:[(0,R.jsxs)(`svg`,{viewBox:`0 0 360 610`,className:`w-full h-full block`,role:`img`,"aria-label":`模擬 Android 地圖導航底層畫面`,children:[(0,R.jsx)(`rect`,{width:`360`,height:`610`,fill:`#EAEFF3`}),(0,R.jsx)(`rect`,{x:`20`,y:`96`,width:`110`,height:`100`,rx:`6`,fill:`#DCE5EC`}),(0,R.jsx)(`rect`,{x:`195`,y:`96`,width:`145`,height:`100`,rx:`6`,fill:`#D4E8D9`}),(0,R.jsx)(`rect`,{x:`20`,y:`254`,width:`110`,height:`142`,rx:`6`,fill:`#DCE5EC`}),(0,R.jsx)(`rect`,{x:`195`,y:`254`,width:`145`,height:`142`,rx:`6`,fill:`#DCE5EC`}),(0,R.jsx)(`rect`,{x:`20`,y:`445`,width:`110`,height:`130`,rx:`6`,fill:`#D4E8D9`}),(0,R.jsx)(`rect`,{x:`195`,y:`445`,width:`145`,height:`130`,rx:`6`,fill:`#DCE5EC`}),(0,R.jsx)(`rect`,{x:`142`,y:`0`,width:`40`,height:`610`,fill:`#FFFFFF`}),(0,R.jsx)(`rect`,{x:`0`,y:`208`,width:`360`,height:`36`,fill:`#FFFFFF`}),(0,R.jsx)(`rect`,{x:`0`,y:`406`,width:`360`,height:`28`,fill:`#FFFFFF`}),(0,R.jsx)(`path`,{d:`M162 580 L162 226 L16 226`,fill:`none`,stroke:`#2563EB`,strokeWidth:`12`,strokeLinecap:`round`,strokeLinejoin:`round`}),(0,R.jsx)(`path`,{d:`M162 580 L162 226 L16 226`,fill:`none`,stroke:`#60A5FA`,strokeWidth:`5`,strokeDasharray:`10 8`,className:`animate-dash-flow`}),(0,R.jsx)(`text`,{x:`208`,y:`230`,fill:`#475569`,fontSize:`11`,fontWeight:`600`,children:`忠孝東路四段`}),(0,R.jsx)(`text`,{x:`166`,y:`336`,fill:`#475569`,fontSize:`11`,fontWeight:`600`,transform:`rotate(-90 166 336)`,children:`敦化南路一段`}),(0,R.jsxs)(`g`,{transform:`translate(162, 396)`,children:[(0,R.jsx)(`circle`,{r:`19`,fill:`#2563EB`,fillOpacity:`0.18`}),(0,R.jsx)(`polygon`,{points:`0,-13 11,10 0,5 -11,10`,fill:`#2563EB`,stroke:`#FFFFFF`,strokeWidth:`2`})]})]}),(0,R.jsxs)(`div`,{"data-testid":`phone-map-banner`,className:`absolute top-2.5 inset-x-3 rounded-xl text-white px-3.5 py-2.5 shadow-sm flex items-center gap-3 ${xt===`amap`?`bg-blue-600`:`bg-emerald-700`}`,children:[(0,R.jsx)(ne,{className:`w-6 h-6 shrink-0`,"aria-hidden":`true`}),(0,R.jsxs)(`div`,{className:`min-w-0`,children:[(0,R.jsx)(`div`,{className:`text-sm font-bold leading-tight`,children:xt===`amap`?`高德騎行 · 200 公尺後左轉`:`Google Maps · 200 公尺後左轉`}),(0,R.jsx)(`div`,{className:`text-[11px] truncate ${xt===`amap`?`text-blue-100`:`text-emerald-100`}`,children:`忠孝東路四段（自行車道）`})]})]}),(0,R.jsxs)(`div`,{className:`absolute bottom-3 inset-x-3 rounded-xl bg-white border border-slate-200 px-4 py-3 shadow-sm flex items-center justify-between`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`text-sm font-bold font-mono tabular-nums ${xt===`amap`?`text-blue-600`:`text-emerald-700`}`,children:`12 分鐘`}),(0,R.jsx)(`div`,{className:`text-[11px] text-slate-500`,children:xt===`amap`?`高德地圖 · 剩餘 3.4 公里`:`Google Maps · 3.4 公里 · 預計 19:58`})]}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>d(`dashboard`),className:`text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg cursor-pointer`,children:`返回 App`})]}),_===`top-bar`&&(0,R.jsxs)(`div`,{"data-testid":`floating-overlay-hud`,className:`absolute top-[78px] inset-x-3 rounded-xl border px-3 py-2 text-white shadow-md transition-all ${In}`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold transition-colors ${kn?`bg-amber-400 text-slate-950`:`bg-slate-800/80 text-slate-500`}`,children:[(0,R.jsx)(ne,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{children:`左`})]}),(0,R.jsxs)(`div`,{className:`text-center flex-1 min-w-0`,children:[(0,R.jsxs)(`div`,{className:`flex items-baseline justify-center gap-1 font-mono tabular-nums`,children:[(0,R.jsx)(`span`,{className:`text-lg font-bold leading-none text-white`,children:T.toFixed(1)}),(0,R.jsx)(`span`,{className:`text-[10px] text-slate-400`,children:`km/h`})]}),(0,R.jsxs)(`div`,{className:`mt-0.5 text-[10px] font-mono tabular-nums text-slate-300 flex items-center justify-center gap-1.5`,children:[(0,R.jsx)(`span`,{children:On}),o&&!$e?(0,R.jsx)(`span`,{className:`text-amber-400 font-semibold`,children:`配對碼未通過`}):Fn?(0,R.jsx)(`span`,{className:`text-rose-400 font-semibold`,children:z===`ALARM`?`防盜警報!`:`防盜警戒中`}):Nn?(0,R.jsx)(`span`,{className:`text-rose-400 font-semibold`,children:Pn?`ESS爆閃`:`煞車100%`}):j&&i.turnSignal===`HAZARD`?(0,R.jsx)(`span`,{className:`text-amber-300 font-semibold`,children:`雙黃燈閃爍`}):(0,R.jsxs)(`span`,{className:`text-cyan-300`,children:[F.satsUsed,`★ ±`,F.accuracyM.toFixed(1),`m`]})]})]}),(0,R.jsxs)(`div`,{className:`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold transition-colors ${An?`bg-amber-400 text-slate-950`:`bg-slate-800/80 text-slate-500`}`,children:[(0,R.jsx)(`span`,{children:`右`}),(0,R.jsx)(re,{className:`w-4 h-4`,"aria-hidden":`true`})]})]}),Fn&&(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-disarm-theft-hud`,onClick:yn,className:`mt-2 w-full py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer`,children:[(0,R.jsx)(he,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),z===`ALARM`?`防盜警報鳴叫中 — 點此從手機解除`:`防盜警戒（BLE 不斷線 · 尾燈 5s 閃）— 點此解除`]})]}),_===`right-pill`&&(0,R.jsxs)(`div`,{"data-testid":`floating-overlay-hud`,className:`absolute top-[118px] right-3 w-[112px] rounded-xl border p-2.5 text-white shadow-md space-y-2 transition-all ${In}`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-1`,children:[(0,R.jsx)(`span`,{className:`flex-1 py-1 rounded text-center text-xs font-bold ${kn?`bg-amber-400 text-slate-950`:`bg-slate-800 text-slate-500`}`,children:`◀`}),(0,R.jsx)(`span`,{className:`flex-1 py-1 rounded text-center text-xs font-bold ${An?`bg-amber-400 text-slate-950`:`bg-slate-800 text-slate-500`}`,children:`▶`})]}),(0,R.jsxs)(`div`,{className:`text-center font-mono tabular-nums`,children:[(0,R.jsx)(`div`,{className:`text-xl font-bold leading-none`,children:T.toFixed(0)}),(0,R.jsx)(`div`,{className:`text-[10px] text-slate-400 mt-0.5`,children:`km/h`})]}),(0,R.jsx)(`div`,{className:`text-center text-[10px] font-mono rounded py-0.5 ${Nn?`bg-rose-600 text-white font-semibold`:`bg-slate-800/80 text-cyan-300`}`,children:Pn?`ESS 急煞`:Nn?`煞車亮燈`:`${F.satsUsed}★ ±${F.accuracyM.toFixed(0)}m`})]}),_===`bottom-strip`&&(0,R.jsx)(`div`,{"data-testid":`floating-overlay-hud`,className:`absolute bottom-[78px] inset-x-3 rounded-xl border px-3 py-2 text-white shadow-md transition-all ${In}`,children:(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,R.jsx)(`span`,{className:`px-2 py-1 rounded text-xs font-bold ${kn?`bg-amber-400 text-slate-950`:`bg-slate-800 text-slate-500`}`,children:`◀ 左轉`}),(0,R.jsxs)(`div`,{className:`font-mono tabular-nums text-xs text-center`,children:[(0,R.jsx)(`span`,{className:`text-base font-bold text-white`,children:T.toFixed(1)}),` `,(0,R.jsx)(`span`,{className:`text-slate-400`,children:`km/h`}),(0,R.jsx)(`span`,{className:`mx-1.5 text-slate-600`,children:`·`}),(0,R.jsx)(`span`,{className:Nn?`text-rose-400 font-semibold`:`text-cyan-300`,children:Pn?`ESS`:Nn?`BRAKE`:`${F.satsUsed}★ ±${F.accuracyM.toFixed(1)}m`})]}),(0,R.jsx)(`span`,{className:`px-2 py-1 rounded text-xs font-bold ${An?`bg-amber-400 text-slate-950`:`bg-slate-800 text-slate-500`}`,children:`右轉 ▶`})]})})]}):(0,R.jsxs)(`div`,{className:`relative w-full h-full bg-[#0B1120] text-white flex flex-col overflow-hidden`,children:[(0,R.jsxs)(`div`,{className:`px-3.5 py-2.5 bg-[#0F172A] border-b border-slate-800 flex items-center justify-between gap-2.5 shrink-0`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-2.5 min-w-0`,children:[(0,R.jsx)(`button`,{type:`button`,"data-testid":`phone-drawer-open-btn`,"aria-label":`開啟左側導覽選單`,"aria-expanded":f,onClick:()=>p(!0),className:`w-9 h-9 rounded-lg bg-[#1E293B] hover:bg-slate-700 active:scale-95 text-slate-100 flex items-center justify-center transition-all shrink-0 cursor-pointer`,children:(0,R.jsx)(ye,{className:`w-4 h-4`,"aria-hidden":`true`})}),(0,R.jsxs)(`div`,{className:`min-w-0`,children:[(0,R.jsx)(`div`,{className:`text-[14px] font-bold text-slate-50 leading-tight truncate`,children:`ESP32 智慧車燈`}),(0,R.jsx)(`div`,{"data-testid":`phone-page-title`,className:`text-[11px] text-sky-400 font-medium leading-tight truncate`,children:u===`dashboard`?`🚲 單車儀表`:u===`blackbox`?`📼 自行車黑匣子`:`⚙️ 應用設定`})]})]}),(0,R.jsx)(`div`,{className:`flex items-center gap-1.5 shrink-0`,children:(0,R.jsx)(`span`,{"data-testid":`phone-dash-version`,className:`font-mono text-[11px] px-2 py-1 rounded bg-[#1E293B] text-sky-400 font-bold`,children:`v2.6.6`})})]}),u===`dashboard`?(0,R.jsxs)(`div`,{"data-testid":`phone-dashboard-view`,className:`flex-1 min-h-0 p-3.5 flex flex-col gap-2.5 overflow-hidden`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2 shrink-0`,children:[(0,R.jsx)(`span`,{className:`text-[11px] font-medium truncate ${o?$e?z===`ALARM`||z===`GRACE`?`text-rose-400`:`text-emerald-400`:`text-amber-400`:`text-slate-400`}`,children:o?$e?z===`OFF`?`● BLE 已連線 · 30s 巡檢 (${pt}s)`:`● BLE 已連線 · 防盜警戒模式`:`◐ 配對碼不符（不傳資料）`:`○ 等待 ESP32_BikeLight_v26 連線`}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>Ve(`blackbox`),className:`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold shrink-0 cursor-pointer ${O?`bg-rose-950/80 text-rose-300 border border-rose-500/40`:`bg-slate-800 text-slate-400 border border-slate-700`}`,children:[(0,R.jsx)(`span`,{className:`w-1.5 h-1.5 rounded-full ${O?`bg-rose-500`:`bg-slate-500`}`}),O?`REC ${ln.totalCount}`:`REC 暫停`]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-2.5 shrink-0`,children:[(0,R.jsxs)(`div`,{className:`h-[74px] rounded-xl border flex flex-col items-center justify-center gap-1 transition-colors ${kn?`bg-[#F59E0B] border-amber-300 text-[#0F172A]`:`bg-[#1E293B] border-slate-800 text-[#64748B]`}`,children:[(0,R.jsx)(ne,{className:`w-6 h-6`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{className:`text-[13px] font-bold`,children:`◀ 左方向燈`})]}),(0,R.jsxs)(`div`,{className:`h-[74px] rounded-xl border flex flex-col items-center justify-center gap-1 transition-colors ${An?`bg-[#F59E0B] border-amber-300 text-[#0F172A]`:`bg-[#1E293B] border-slate-800 text-[#64748B]`}`,children:[(0,R.jsx)(re,{className:`w-6 h-6`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{className:`text-[13px] font-bold`,children:`右方向燈 ▶`})]})]}),(0,R.jsxs)(`div`,{className:`flex-1 min-h-0 rounded-xl border border-slate-800/90 bg-[#111827] px-3.5 py-3 flex flex-col items-center justify-center text-center`,children:[(0,R.jsx)(`div`,{className:`text-[11px] text-[#94A3B8]`,children:`多星系 GNSS 融合時速 (km/h)`}),(0,R.jsxs)(`div`,{className:`mt-1 flex items-baseline justify-center gap-1.5 font-mono tabular-nums`,children:[(0,R.jsx)(`span`,{className:`text-[46px] font-bold tracking-tight text-white leading-none`,children:T.toFixed(1)}),(0,R.jsx)(`span`,{className:`text-xs text-slate-400`,children:`km/h`})]}),(0,R.jsxs)(`div`,{className:`mt-2 text-[10px] font-mono tabular-nums text-[#38BDF8] truncate max-w-full`,children:[`GNSS `,F.satsUsed,`★ (±`,F.accuracyM.toFixed(1),`m) · `,F.activeLabel]}),(0,R.jsx)(`div`,{className:`mt-2.5 w-full py-1.5 px-2.5 rounded-lg text-[11px] font-semibold truncate ${o&&!$e?`bg-amber-900/70 text-amber-200 border border-amber-500/60`:Fn?`bg-rose-900/80 text-rose-100 border border-rose-500/60`:Pn?`bg-rose-600 text-white`:Nn?`bg-rose-900/80 text-rose-200 border border-rose-500/60`:j&&i.turnSignal===`HAZARD`?`bg-amber-500/20 text-amber-300 border border-amber-400/50`:`bg-slate-800/90 text-slate-300`}`,children:o&&!$e?`配對碼未通過：僅保持連線，未傳送資料`:Fn?z===`ALARM`?`🚨 防盜警報鳴叫中（手機通知＋響鈴）`:`🔒 防盜警戒中（BLE 不斷線 · 尾燈 5s 閃）`:Pn?`ESS 急減速爆閃中！`:Nn?`煞車 100% 爆亮中`:j&&i.turnSignal===`HAZARD`?`⚠ 雙黃警示燈閃爍中`:`正常騎乘 · 尾燈 ${i.tailMode} · 傾角 ${Math.round(n.tiltDeg)}°`})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-2 shrink-0`,children:[(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-arm-theft-dash`,disabled:!j,onClick:_n,className:`h-10 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${Fn?`bg-slate-800 text-amber-300 border border-amber-500/40`:`bg-[#334155] hover:bg-slate-600 text-[#FDE68A]`}`,children:[(0,R.jsx)(ge,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),Fn?`防盜警戒中`:`開啟防盜`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-disarm-theft-dash`,disabled:!j,onClick:yn,className:`h-10 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${Fn?z===`ALARM`||z===`GRACE`?`bg-[#E11D48] hover:bg-rose-500 text-white`:`bg-[#D97706] hover:bg-amber-500 text-slate-950`:`bg-[#0F766E] hover:bg-teal-600 text-white`}`,children:[(0,R.jsx)(he,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),Fn?`關閉防盜（解除）`:`關閉防盜`]})]}),(0,R.jsxs)(`div`,{className:`flex items-center gap-2 shrink-0`,children:[(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-launch-nav-btn`,onClick:()=>Ve(`maps-overlay`),className:`flex-[2] h-10 px-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-500 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer`,children:[(0,R.jsx)(ve,{className:`w-3.5 h-3.5 shrink-0`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{className:`truncate`,children:xt===`amap`?`啟動懸浮＋高德地圖`:`啟動懸浮＋Google Maps`})]}),(0,R.jsx)(`button`,{type:`button`,"data-testid":`phone-stop-overlay-btn`,onClick:()=>Be(`已關閉懸浮儀表`),className:`flex-1 h-10 px-2 rounded-lg bg-[#1E293B] hover:bg-slate-700 text-[#CBD5E1] text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap`,children:`關閉懸浮`})]}),(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-800 bg-[#111827] px-3 py-2 text-[10px] flex items-center justify-between gap-2 shrink-0`,children:[(0,R.jsxs)(`span`,{className:`text-[#CBD5E1] truncate`,children:[`導航：`,xt===`amap`?`高德`:`Google`,` · 簡訊：`,St===`amap`?`高德`:`Google`,` · SOS：`,P===`fullscreen`?`全螢幕`:`彈窗`]}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>Ve(`settings`),className:`text-[#93C5FD] hover:text-sky-300 font-bold shrink-0 cursor-pointer`,children:`設定 ›`})]})]}):u===`blackbox`?(0,R.jsxs)(`div`,{"data-testid":`phone-blackbox-view`,className:`flex-1 min-h-0 p-3.5 overflow-y-auto space-y-2.5 text-xs`,children:[(0,R.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-[#111827] p-2.5 space-y-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,R.jsxs)(`span`,{className:`font-bold text-white flex items-center gap-1.5`,children:[(0,R.jsx)(`span`,{className:`w-2 h-2 rounded-full ${O?`bg-rose-500 animate-pulse`:`bg-slate-500`}`}),O?`REC 黑匣子錄製中`:`黑匣子已暫停`]}),(0,R.jsxs)(`span`,{className:`font-mono text-[10px] text-[#38BDF8]`,children:[ln.totalCount,` 筆 · 🔒 `,ln.lockedCount]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5`,children:[(0,R.jsx)(`button`,{type:`button`,"data-testid":`phone-bb-toggle-rec`,onClick:()=>{k(e=>(Be(e?`黑匣子已暫停`:`黑匣子已開始錄製`),!e))},className:`py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${O?`bg-[#334155] hover:bg-slate-600 text-slate-100`:`bg-[#E11D48] hover:bg-rose-500 text-white`}`,children:O?`⏸ 暫停錄製`:`● 開始錄製`}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-bb-bookmark`,onClick:()=>{dn(),Be(`已手動鎖檔目前行車數據`)},className:`py-1.5 rounded-lg bg-[#4F46E5] hover:bg-indigo-500 text-white text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer`,children:[(0,R.jsx)(S,{className:`w-3 h-3`,"aria-hidden":`true`}),`手動鎖檔`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-bb-export`,onClick:()=>{let e=Wt(Te),t=new Blob([e],{type:`text/csv;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`bike_blackbox_v265.csv`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(n),Be(`已匯出 bike_blackbox_v265.csv`)},className:`py-1.5 rounded-lg bg-[#059669] hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer`,children:[(0,R.jsx)(oe,{className:`w-3 h-3`,"aria-hidden":`true`}),`匯出 CSV`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-bb-clear`,onClick:()=>{pn(),Be(`已清未鎖檔（事故鎖檔保留）`)},className:`py-1.5 rounded-lg bg-[#1E293B] hover:bg-slate-700 text-[#CBD5E1] text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer`,children:[(0,R.jsx)(Fe,{className:`w-3 h-3`,"aria-hidden":`true`}),`清未鎖檔`]})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-3 gap-1.5 text-center font-mono tabular-nums`,children:[(0,R.jsxs)(`div`,{className:`rounded-lg bg-[#111827] border border-slate-800 py-1.5 px-1`,children:[(0,R.jsx)(`div`,{className:`text-[9px] text-slate-400 font-sans`,children:`極速`}),(0,R.jsx)(`div`,{className:`text-xs font-bold text-[#38BDF8]`,children:ln.maxSpeedKmh.toFixed(1)})]}),(0,R.jsxs)(`div`,{className:`rounded-lg bg-[#111827] border border-slate-800 py-1.5 px-1`,children:[(0,R.jsx)(`div`,{className:`text-[9px] text-slate-400 font-sans`,children:`最大傾角`}),(0,R.jsxs)(`div`,{className:`text-xs font-bold text-amber-300`,children:[ln.maxTiltDeg,`°`]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg bg-[#111827] border border-slate-800 py-1.5 px-1`,children:[(0,R.jsx)(`div`,{className:`text-[9px] text-slate-400 font-sans`,children:`事故鎖檔`}),(0,R.jsxs)(`div`,{className:`text-xs font-bold text-rose-400`,children:[ln.lockedCount,` 筆`]})]})]}),(0,R.jsx)(`div`,{className:`grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-[#111827] border border-slate-800`,children:[{id:`ALL`,label:`全部`},{id:`LOCKED`,label:`🔒 事故`},{id:`SIGNALS`,label:`燈號`}].map(e=>(0,R.jsx)(`button`,{type:`button`,onClick:()=>Oe(e.id),className:`py-1 rounded text-[10px] font-semibold cursor-pointer ${A===e.id?`bg-slate-700 text-white`:`text-slate-400 hover:text-slate-200`}`,children:e.label},e.id))}),(0,R.jsx)(`div`,{className:`space-y-1.5`,children:un.slice(0,14).map(e=>(0,R.jsxs)(`div`,{className:`rounded-lg border px-2.5 py-2 space-y-0.5 ${e.locked?`bg-rose-950/45 border-rose-500/40`:`bg-[#0F172A] border-slate-800`}`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-1 font-mono text-[10px]`,children:[(0,R.jsxs)(`span`,{className:e.severity===`critical`?`text-rose-300 font-bold`:e.locked?`text-indigo-300 font-bold`:`text-sky-300 font-semibold`,children:[e.locked?`🔒 `:``,e.category,` · `,ct(e.timestampMs)]}),(0,R.jsxs)(`span`,{className:`text-slate-400`,children:[e.speedKmh.toFixed(1),`km/h · `,e.tiltDeg,`°`]})]}),(0,R.jsx)(`div`,{className:`text-[11px] text-slate-200 leading-snug`,children:e.summary})]},e.id))})]}):(0,R.jsxs)(`div`,{"data-testid":`phone-inapp-settings`,className:`flex-1 min-h-0 p-3.5 overflow-y-auto space-y-3 text-xs`,children:[(0,R.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-[#111827] p-3 space-y-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,R.jsx)(`span`,{className:`font-bold text-amber-300`,children:`🚨 防盜手機提醒`}),(0,R.jsxs)(`label`,{className:`inline-flex items-center gap-1.5 cursor-pointer`,children:[(0,R.jsx)(`input`,{type:`checkbox`,"data-testid":`phone-setting-theft-alarm`,checked:Ct,onChange:e=>an(e.target.checked),className:`w-3.5 h-3.5 accent-amber-400`}),(0,R.jsx)(`span`,{className:`text-[11px] text-slate-200`,children:Ct?`通知＋響鈴`:`已關閉`})]})]}),(0,R.jsxs)(`p`,{className:`text-[11px] text-slate-400 leading-relaxed`,children:[`車燈觸發防盜警報時，手機自動彈出通知並循環播放自訂警報音（`,kt,`）。`]})]}),(0,R.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-[#111827] p-3 space-y-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,R.jsx)(`span`,{className:`font-bold text-amber-300`,children:`🔔 方向燈提示音`}),(0,R.jsxs)(`label`,{className:`inline-flex items-center gap-1.5 cursor-pointer`,children:[(0,R.jsx)(`input`,{type:`checkbox`,"data-testid":`phone-setting-turn-sound`,checked:wt,onChange:e=>on(e.target.checked),className:`w-3.5 h-3.5 accent-amber-400`}),(0,R.jsx)(`span`,{className:`text-[11px] text-slate-200`,children:wt?`同步滴答聲`:`靜音`})]})]}),(0,R.jsx)(`p`,{className:`text-[11px] text-slate-400 leading-relaxed`,children:`打左／右方向燈時，車燈 5V 蜂鳴器與手機皆同步發出清脆提示音。`})]}),(0,R.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-[#111827] p-3 space-y-2`,children:[(0,R.jsx)(`div`,{className:`font-bold text-rose-300`,children:`🆘 應用內 SOS 顯示方式`}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5`,children:[(0,R.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-sos-fullscreen`,onClick:()=>rn(`fullscreen`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${P===`fullscreen`?`bg-rose-600 border-rose-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`全螢幕警示（預設）`}),(0,R.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-sos-popup`,onClick:()=>rn(`popup`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${P===`popup`?`bg-rose-600 border-rose-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`彈窗對話框`})]})]}),(0,R.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-[#111827] p-3 space-y-2`,children:[(0,R.jsx)(`div`,{className:`font-bold text-sky-300`,children:`🧭 導航跳轉 App（開啟地圖）`}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5`,children:[(0,R.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-nav-google`,onClick:()=>tn(`google`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${xt===`google`?`bg-emerald-600 border-emerald-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`Google Maps`}),(0,R.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-nav-amap`,onClick:()=>tn(`amap`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${xt===`amap`?`bg-blue-600 border-blue-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`高德地圖`})]})]}),(0,R.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-[#111827] p-3 space-y-2`,children:[(0,R.jsx)(`div`,{className:`font-bold text-emerald-300`,children:`📍 SOS 導航發送地圖（簡訊連結）`}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5`,children:[(0,R.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-sms-google`,onClick:()=>nn(`google`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${St===`google`?`bg-emerald-600 border-emerald-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`Google 連結`}),(0,R.jsx)(`button`,{type:`button`,"data-testid":`phone-setting-sms-amap`,onClick:()=>nn(`amap`),className:`py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${St===`amap`?`bg-blue-600 border-blue-400 text-white`:`bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700`}`,children:`高德連結`})]})]}),(0,R.jsxs)(`div`,{className:`rounded-xl border border-slate-800 bg-[#111827] p-3 space-y-2`,children:[(0,R.jsx)(`div`,{className:`font-bold text-slate-200`,children:`📞 緊急聯絡人與 BLE 配對碼`}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-2`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`text-[10px] text-slate-400 mb-0.5`,children:`聯絡人姓名`}),(0,R.jsx)(`input`,{type:`text`,value:e.name,onChange:n=>t({...e,name:n.target.value}),className:`w-full px-2 py-1 rounded bg-slate-950 border border-slate-700 text-white text-[11px]`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`text-[10px] text-slate-400 mb-0.5`,children:`BLE 配對碼`}),(0,R.jsx)(`input`,{type:`text`,maxLength:8,value:Ze,onChange:n=>t({...e,pairingPin:n.target.value.toUpperCase().replace(/[^A-Z0-9]/g,``)}),className:`w-full px-2 py-1 rounded bg-slate-950 border border-amber-500/60 text-amber-200 font-mono text-[11px]`})]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`text-[10px] text-slate-400 mb-0.5`,children:`緊急聯絡電話`}),(0,R.jsx)(`input`,{type:`tel`,value:e.phone,onChange:n=>t({...e,phone:n.target.value}),className:`w-full px-2 py-1 rounded bg-slate-950 border border-slate-700 text-white font-mono text-[11px]`})]})]}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>{Be(`已儲存應用設定（配對碼 ${We(Ze)}）`),Ve(`dashboard`)},className:`w-full py-2.5 rounded-lg bg-[#0F766E] hover:bg-teal-600 text-white text-xs font-bold cursor-pointer`,children:`儲存全部應用設定`})]}),(0,R.jsx)(`div`,{"data-testid":`phone-drawer-scrim`,onClick:()=>p(!1),className:`absolute inset-0 z-20 bg-slate-950/65 backdrop-blur-[1px] transition-opacity duration-200 ${f?`opacity-100 pointer-events-auto`:`opacity-0 pointer-events-none`}`}),(0,R.jsxs)(`aside`,{"data-testid":`phone-nav-drawer`,"data-open":f?`1`:`0`,"aria-hidden":!f,className:`absolute inset-y-0 left-0 z-30 w-[248px] bg-[#0F172A] border-r border-slate-800 shadow-2xl flex flex-col justify-between transition-transform duration-200 ease-out ${f?`translate-x-0`:`-translate-x-full`}`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`px-4 pt-4 pb-3.5 border-b border-slate-800 bg-[#0B1120]`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,R.jsx)(`span`,{className:`text-sm font-bold text-white`,children:`ESP32 智慧車燈`}),(0,R.jsx)(`span`,{className:`font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#1E293B] text-sky-400 font-bold`,children:`v2.6.6`})]}),(0,R.jsx)(`button`,{type:`button`,"data-testid":`phone-drawer-close-btn`,"aria-label":`關閉選單`,onClick:()=>p(!1),className:`w-7 h-7 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer`,children:(0,R.jsx)(ze,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]}),(0,R.jsx)(`div`,{className:`mt-1.5 text-[11px] font-mono text-slate-400`,children:o?$e?`● BLE 已連線 · PIN ${Ue}`:`◐ BLE 配對碼未驗證`:`○ BLE 未連線`}),(0,R.jsxs)(`div`,{"data-testid":`phone-drawer-conn-check`,className:`mt-1.5 rounded-md bg-slate-900/90 border border-slate-800 px-2 py-1 text-[10px] font-mono tabular-nums space-y-0.5`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-1 text-sky-400`,children:[(0,R.jsx)(`span`,{children:`每 30 秒巡檢`}),(0,R.jsx)(`span`,{className:`font-semibold text-emerald-400`,children:vt.label})]}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-1 text-slate-400`,children:[(0,R.jsxs)(`span`,{children:[`上次 `,ct(N)]}),(0,R.jsxs)(`span`,{children:[`下次 `,pt,`s`]})]})]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-drawer-check-conn-btn`,onClick:()=>bt(!0),className:`mt-2 w-full py-1.5 px-2.5 rounded-lg bg-[#1E293B] hover:bg-slate-700 text-[#93C5FD] text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer`,children:[(0,R.jsx)(De,{className:`w-3 h-3`,"aria-hidden":`true`}),`立即檢查連線`]})]}),(0,R.jsxs)(`nav`,{className:`p-2.5 space-y-1.5`,"aria-label":`手機 App 側滑功能選單`,children:[(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-drawer-dashboard`,onClick:()=>Ve(`dashboard`),className:`w-full px-3 py-2.5 rounded-xl text-left text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${u===`dashboard`?`bg-[#2563EB] text-white`:`text-slate-300 hover:bg-[#1E293B] hover:text-white`}`,children:[(0,R.jsx)(`span`,{children:`🚲 單車儀表`}),(0,R.jsx)(`span`,{className:`text-[10px] font-mono opacity-80`,children:`固定頁`})]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-drawer-blackbox`,onClick:()=>Ve(`blackbox`),className:`w-full px-3 py-2.5 rounded-xl text-left text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${u===`blackbox`?`bg-[#2563EB] text-white`:`text-slate-300 hover:bg-[#1E293B] hover:text-white`}`,children:[(0,R.jsx)(`span`,{children:`📼 自行車黑匣子`}),(0,R.jsx)(`span`,{className:`text-[10px] font-mono px-1.5 py-0.5 rounded ${O?`bg-rose-500/20 text-rose-200`:`bg-slate-800 text-slate-400`}`,children:O?`REC · 🔒${ln.lockedCount}`:`暫停`})]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-drawer-settings`,onClick:()=>Ve(`settings`),className:`w-full px-3 py-2.5 rounded-xl text-left text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${u===`settings`?`bg-[#2563EB] text-white`:`text-slate-300 hover:bg-[#1E293B] hover:text-white`}`,children:[(0,R.jsx)(`span`,{children:`⚙️ 應用設定`}),(0,R.jsx)(`span`,{className:`text-[10px] font-mono opacity-75`,children:`BLE / SOS`})]})]})]}),(0,R.jsxs)(`div`,{className:`p-3 border-t border-slate-800 space-y-2.5`,children:[(0,R.jsxs)(`button`,{type:`button`,"data-testid":`phone-drawer-maps`,onClick:()=>Ve(`maps-overlay`),className:`w-full py-2 px-3 rounded-lg bg-[#1E293B] hover:bg-slate-700 text-sky-300 text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer`,children:[(0,R.jsx)(ve,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),xt===`amap`?`啟動高德地圖懸浮窗`:`啟動 Google 地圖懸浮窗`]}),(0,R.jsx)(`div`,{className:`text-center font-mono text-[10px] text-slate-500`,children:`ESP32 智慧車燈 App v2.6.6 (Build 266)`})]})]}),m&&(0,R.jsx)(`div`,{"data-testid":`phone-android-toast`,className:`absolute bottom-16 left-1/2 -translate-x-1/2 z-40 px-3.5 py-1.5 rounded-full bg-slate-800/95 border border-slate-700 text-white text-[11px] font-medium shadow-lg whitespace-nowrap`,children:m}),(0,R.jsx)(`div`,{className:`h-4 bg-[#0B1120] flex items-center justify-center shrink-0`,children:(0,R.jsx)(`div`,{className:`w-24 h-1 rounded-full bg-slate-600/70`})})]}),Rn&&(P===`fullscreen`?(0,R.jsxs)(`div`,{"data-testid":`android-sos-overlay`,"data-sos-style":`fullscreen`,className:`absolute inset-0 z-30 bg-rose-950/95 text-white p-5 flex flex-col justify-between`,children:[(0,R.jsxs)(`div`,{className:`space-y-3`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-rose-300 text-xs font-mono font-semibold`,children:[(0,R.jsxs)(`span`,{className:`inline-flex items-center gap-1.5`,children:[(0,R.jsx)(Me,{className:`w-4 h-4`,"aria-hidden":`true`}),`BLE 摔車求救（全螢幕模式）`]}),(0,R.jsx)(`span`,{className:`text-[10px] px-1.5 py-0.5 rounded bg-rose-900 text-rose-100`,children:`FULLSCREEN`})]}),I.phase===`COUNTDOWN`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`h3`,{className:`text-xl font-bold leading-snug`,children:`偵測到摔車倒地！即將自動撥打緊急電話`}),(0,R.jsxs)(`div`,{className:`rounded-xl bg-rose-900/80 border border-rose-500/60 py-5 text-center`,children:[(0,R.jsx)(`div`,{className:`text-xs text-rose-200`,children:`自動撥號與傳送定位倒數`}),(0,R.jsxs)(`div`,{className:`text-5xl font-bold font-mono tabular-nums text-white mt-1`,children:[I.remainingSec,`s`]}),(0,R.jsxs)(`div`,{className:`text-xs text-rose-100 mt-2 font-mono`,children:[e.name,` · `,e.phone]})]})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`h3`,{className:`text-xl font-bold leading-snug`,children:`已撥打緊急聯絡人並送出定位簡訊`}),(0,R.jsxs)(`div`,{className:`rounded-xl bg-emerald-950/80 border border-emerald-500/60 p-4 space-y-2 text-xs`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-2 text-emerald-300 font-semibold`,children:[(0,R.jsx)(Ce,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,R.jsxs)(`span`,{children:[`ACTION_CALL 撥號中：`,e.phone]})]}),e.autoSendSms&&(0,R.jsxs)(`div`,{className:`flex items-start gap-2 text-slate-200 pt-1 border-t border-emerald-800/70`,children:[(0,R.jsx)(be,{className:`w-4 h-4 shrink-0 mt-0.5 text-emerald-300`,"aria-hidden":`true`}),(0,R.jsx)(`p`,{"data-testid":`sos-sms-preview`,className:`leading-relaxed break-all`,children:I.smsPreview})]})]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg bg-black/30 border border-white/10 p-3 text-[11px] font-mono text-rose-100 space-y-1`,children:[(0,R.jsxs)(`div`,{children:[`發送地圖格式：`,St===`amap`?`高德地圖連結`:`Google Maps 連結`]}),(0,R.jsxs)(`div`,{children:[`WGS-84 座標：`,I.lat.toFixed(5),`° N, `,I.lng.toFixed(5),`° E`]}),(0,R.jsxs)(`div`,{children:[`事發時速：`,T.toFixed(1),` km/h`]})]})]}),(0,R.jsx)(`div`,{className:`space-y-2.5`,children:I.phase===`COUNTDOWN`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`button`,{type:`button`,"data-testid":`sos-cancel-btn`,onClick:Cn,className:`w-full py-3.5 rounded-xl bg-white text-rose-900 font-bold text-sm hover:bg-rose-50 transition-colors cursor-pointer`,children:`我沒事，取消通報（同步關燈）`}),(0,R.jsx)(`button`,{type:`button`,"data-testid":`sos-fast-forward-btn`,onClick:wn,className:`w-full py-2 rounded-lg bg-rose-900/80 border border-rose-500/60 text-xs font-medium text-rose-100 hover:bg-rose-800 transition-colors cursor-pointer`,children:`快轉倒數完成（預覽定位簡訊）`})]}):(0,R.jsxs)(`button`,{type:`button`,"data-testid":`sos-reset-btn`,onClick:Tn,className:`w-full py-3 rounded-xl bg-white text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-slate-100 transition-colors cursor-pointer`,children:[(0,R.jsx)(we,{className:`w-4 h-4`,"aria-hidden":`true`}),`結束模擬通話並恢復騎乘畫面`]})})]}):(0,R.jsx)(`div`,{"data-testid":`android-sos-overlay`,"data-sos-style":`popup`,className:`absolute inset-0 z-30 bg-slate-950/70 backdrop-blur-[2px] flex items-center justify-center p-4`,children:(0,R.jsxs)(`div`,{className:`w-full rounded-2xl border-2 border-rose-500/80 bg-slate-900 text-white p-4 shadow-2xl space-y-3`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-1.5 text-rose-400 text-xs font-bold`,children:[(0,R.jsx)(Me,{className:`w-4 h-4`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{children:`SOS 摔車求救（彈窗模式）`})]}),(0,R.jsx)(`span`,{className:`text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-950 text-rose-200`,children:`POPUP`})]}),I.phase===`COUNTDOWN`?(0,R.jsxs)(`div`,{className:`rounded-xl bg-rose-950/70 border border-rose-500/50 py-3.5 px-3 text-center space-y-1`,children:[(0,R.jsxs)(`div`,{className:`text-[11px] text-rose-200`,children:[`即將自動撥打 `,e.name]}),(0,R.jsxs)(`div`,{className:`text-4xl font-bold font-mono tabular-nums text-white`,children:[I.remainingSec,`s`]}),(0,R.jsx)(`div`,{className:`text-[11px] text-rose-100 font-mono`,children:e.phone})]}):(0,R.jsxs)(`div`,{className:`rounded-xl bg-emerald-950/70 border border-emerald-500/50 p-3 space-y-1.5 text-[11px]`,children:[(0,R.jsxs)(`div`,{className:`font-semibold text-emerald-300`,children:[`已撥號 `,e.phone,` 並發送定位簡訊`]}),e.autoSendSms&&(0,R.jsx)(`p`,{"data-testid":`sos-sms-preview`,className:`text-slate-200 leading-relaxed break-all`,children:I.smsPreview})]}),(0,R.jsxs)(`div`,{className:`text-[10px] font-mono text-slate-400`,children:[`簡訊地圖：`,St===`amap`?`高德地圖`:`Google Maps`,` · `,I.lat.toFixed(4),`°N, `,I.lng.toFixed(4),`°E`]}),(0,R.jsx)(`div`,{className:`space-y-2 pt-1`,children:I.phase===`COUNTDOWN`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`button`,{type:`button`,"data-testid":`sos-cancel-btn`,onClick:Cn,className:`w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs cursor-pointer`,children:`我沒事，取消通報`}),(0,R.jsx)(`button`,{type:`button`,"data-testid":`sos-fast-forward-btn`,onClick:wn,className:`w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium cursor-pointer`,children:`快轉倒數完成（預覽簡訊）`})]}):(0,R.jsx)(`button`,{type:`button`,"data-testid":`sos-reset-btn`,onClick:Tn,className:`w-full py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs cursor-pointer`,children:`結束模擬並關閉彈窗`})})]})}))]})]})}),(0,R.jsxs)(`div`,{className:`lg:col-span-7 space-y-5`,children:[(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`ESP32 模擬測試台 ↔ Android App 即時聯動`}),(0,R.jsx)(`p`,{className:`text-xs text-slate-500`,children:`App 配對碼須與「模擬測試台」的車燈配對碼完全一致，才開放傳輸資料與雙向模擬。`})]}),(0,R.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,R.jsxs)(`button`,{type:`button`,"aria-pressed":de,onClick:()=>me(e=>!e),className:`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${de?`bg-rose-50 text-rose-700 border-rose-200`:`bg-slate-100 text-slate-500 border-slate-200`}`,children:[de?(0,R.jsx)(Le,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,R.jsx)(Re,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`手機音效：`,de?`開`:`靜音`]}),(0,R.jsxs)(`button`,{type:`button`,"aria-pressed":o,disabled:et,onClick:s,className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer ${o?`bg-blue-600 text-white border-blue-600`:`bg-slate-100 text-slate-600 border-slate-300`}`,children:[o?(0,R.jsx)(x,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,R.jsx)(b,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),et?`休眠已關 BLE`:o?`BLE 已連線`:`BLE 已斷線`]})]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 space-y-3`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 text-xs`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-1.5 font-semibold text-slate-900`,children:[(0,R.jsx)(fe,{className:`w-3.5 h-3.5 text-amber-600`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{children:`BLE 配對碼雙端驗證（需與模擬測試台對上才能聯動模擬）`})]}),(0,R.jsx)(`span`,{"data-testid":`ble-pin-status-badge`,className:`font-mono text-[11px] font-semibold px-2 py-0.5 rounded ${o?$e?`bg-emerald-100 text-emerald-800`:`bg-amber-100 text-amber-900`:`bg-slate-200 text-slate-600`}`,children:et?`5 分鐘休眠（BLE 與尾燈已關）`:o?$e?`PIN ${Ue} 已驗證`:`App ${Ze||`空`} ≠ 車燈 ${Ue}（僅連線不傳資料）`:`BLE 離線`})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end`,children:[(0,R.jsxs)(`div`,{className:`sm:col-span-5`,children:[(0,R.jsx)(`label`,{htmlFor:`app-ble-pin-top`,className:`block text-[11px] font-medium text-slate-600 mb-1`,children:`Android App 端配對碼（輸入對齊車燈）`}),(0,R.jsx)(`input`,{id:`app-ble-pin-top`,"data-testid":`app-ble-pin-input`,type:`text`,maxLength:8,value:Ze,onChange:n=>t({...e,pairingPin:n.target.value.toUpperCase().replace(/[^A-Z0-9]/g,``)}),placeholder:`123456`,className:`w-full px-3 py-1.5 text-xs font-mono tracking-widest bg-white border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]}),(0,R.jsxs)(`div`,{className:`sm:col-span-4`,children:[(0,R.jsx)(`div`,{className:`block text-[11px] font-medium text-slate-600 mb-1`,children:`模擬測試台（ESP32）配對碼`}),(0,R.jsx)(`div`,{"data-testid":`app-esp32-pin-display`,className:`px-3 py-1.5 text-xs font-mono tracking-widest rounded-lg border border-slate-200 bg-slate-100 text-slate-800 font-semibold`,children:Ue})]}),(0,R.jsx)(`div`,{className:`sm:col-span-3`,children:(0,R.jsx)(`button`,{type:`button`,"data-testid":`app-open-simulator-btn`,onClick:l,className:`w-full px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap`,children:`回模擬測試台`})})]}),!j&&(0,R.jsx)(`div`,{"data-testid":`app-pin-locked-banner`,className:`rounded-md bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900`,children:et?`車燈靜止滿 5 分鐘已進入省電深睡（自動關閉 BLE 與尾燈）：請回模擬測試台觸發「動車中斷 (GPIO 34)」即可秒醒重連。`:o?`配對碼尚未對上（App「${Ze||`空白`}」≠ 模擬測試台「${Ue}」）：目前僅維持 BLE 連線、不傳任何資料，下方聯動模擬已鎖定。`:`BLE 目前已斷線，請先連線 BLE 後再進行聯動模擬。`}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-2`,children:[(0,R.jsxs)(`button`,{type:`button`,"data-testid":`arm-ble-theft-btn`,disabled:!j,onClick:z===`OFF`?_n:vn,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${z!==`OFF`&&j?`bg-rose-600 text-white border-rose-600`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-100`}`,children:[(0,R.jsx)(ge,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),z===`OFF`?`啟動 BLE 防盜警戒`:`模擬動車觸發警報（手機響鈴）`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`disarm-ble-theft-panel-btn`,disabled:!Fn,onClick:yn,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer`,children:[(0,R.jsx)(he,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`從手機解除防盜`]})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 sm:grid-cols-4 gap-2`,children:[(0,R.jsx)(`button`,{type:`button`,disabled:!j,onClick:()=>gn({type:`LEFT_SHORT`}),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${j&&i.turnSignal===`LEFT`?`bg-amber-500 text-slate-950 border-amber-500`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:`左方向燈`}),(0,R.jsx)(`button`,{type:`button`,disabled:!j,onClick:()=>gn({type:`RIGHT_SHORT`}),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${j&&i.turnSignal===`RIGHT`?`bg-amber-500 text-slate-950 border-amber-500`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:`右方向燈`}),(0,R.jsx)(`button`,{type:`button`,disabled:!j,onClick:()=>gn({type:`DUAL_PRESS_0_4S`}),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${j&&i.turnSignal===`HAZARD`?`bg-amber-600 text-white border-amber-600`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:`雙黃燈`}),(0,R.jsx)(`button`,{type:`button`,disabled:!j,"aria-pressed":j&&n.leftBrake,onClick:()=>r(e=>({...e,leftBrake:!e.leftBrake,decelMps2:0})),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${j&&n.leftBrake?`bg-rose-600 text-white border-rose-600`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:j&&n.leftBrake?`煞車中 (100%)`:`捏煞車`})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-2.5`,children:[(0,R.jsxs)(`button`,{type:`button`,disabled:!j,onClick:()=>r(e=>({...e,leftBrake:e.decelMps2<=3.5,decelMps2:e.decelMps2>3.5?0:4.6})),className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${j&&n.decelMps2>3.5?`bg-rose-600 text-white border-rose-600`:`bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100`}`,children:[(0,R.jsx)(Ie,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),j&&n.decelMps2>3.5?`關閉 ESS 急煞爆閃`:`測試 ESS 急煞爆閃`]}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`trigger-ble-sos-btn`,disabled:!j,onClick:Sn,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer`,children:[(0,R.jsx)(Me,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`模擬摔車觸發 BLE SOS 通報`]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between text-xs mb-1`,children:[(0,R.jsx)(`label`,{htmlFor:`gps-speed-slider`,className:`font-medium text-slate-700`,children:`多星系 GNSS 融合時速（每秒透過 BLE 寫入 ESP32）`}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[T.toFixed(1),` km/h`]})]}),(0,R.jsx)(`input`,{id:`gps-speed-slider`,type:`range`,min:0,max:45,step:.2,value:T,onChange:e=>E(Number(e.target.value)),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,R.jsxs)(`div`,{"data-testid":`gnss-fusion-panel`,className:`rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 space-y-3`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-1.5 text-xs font-semibold text-slate-900`,children:[(0,R.jsx)(ke,{className:`w-3.5 h-3.5 text-blue-600`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{children:`多星系 GNSS 融合狀態（Fused + 原生衛星加權）`})]}),(0,R.jsx)(`div`,{className:`inline-flex items-center gap-1 p-0.5 bg-slate-200/80 rounded-md`,children:[{id:`open-sky`,label:`開闊道路 26★`},{id:`urban-canyon`,label:`高樓峽谷 15★`},{id:`tunnel`,label:`隧道遮蔽 4★`}].map(e=>(0,R.jsx)(`button`,{type:`button`,"data-testid":`gnss-preset-${e.id}`,onClick:()=>ie(e.id),className:`px-2 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${D===e.id?`bg-white text-slate-900 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:e.label},e.id))})]}),(0,R.jsx)(`div`,{className:`grid grid-cols-5 gap-1.5`,children:Qe.map(e=>{let t=F.constellations[e],n=t>0;return(0,R.jsxs)(`div`,{className:`rounded-md border px-2 py-1.5 text-center font-mono tabular-nums ${n?`bg-white border-slate-200 text-slate-900`:`bg-slate-100 border-slate-200/70 text-slate-400`}`,children:[(0,R.jsx)(`div`,{className:`text-[10px] font-semibold tracking-tight`,children:e}),(0,R.jsxs)(`div`,{className:`text-xs font-bold ${n?`text-blue-700`:`text-slate-400`}`,children:[t,` 顆`]})]},e)})}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 font-mono`,children:[(0,R.jsxs)(`span`,{children:[`參與解算：`,(0,R.jsxs)(`strong`,{className:`text-slate-900`,children:[F.satsUsed,` 顆`]}),` · 精度`,` `,(0,R.jsxs)(`strong`,{className:`text-slate-900`,children:[`±`,F.accuracyM.toFixed(1),`m`]})]}),(0,R.jsx)(`span`,{className:`text-slate-500`,children:F.source===`FUSED_MULTI_GNSS`?`Fused + 原生多星系加權融合`:`原生多星系 GNSS 離線備援`})]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg bg-slate-900 text-slate-200 p-3 font-mono text-[11px] space-y-1.5`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-slate-400`,children:[(0,R.jsx)(`span`,{children:`BLE GATT 即時封包（Service: ...c331914b）`}),(0,R.jsx)(`span`,{className:o?$e?`text-emerald-400`:`text-amber-400`:`text-rose-400`,children:et?`Deep Sleep · BLE Off`:o?$e?`10Hz Notify / 1Hz Sync`:`Connected · PIN Mismatch (0 B/s)`:`Disconnected`})]}),(0,R.jsxs)(`div`,{className:`truncate text-sky-300`,"data-testid":`ble-telemetry-packet`,children:[`ESP32 → 手機：`,et?`(車燈 5 分鐘省電深睡：BLE 與尾燈已關閉)`:o?$e?En:`(配對碼不符：僅維持連線，不傳任何資料)`:`(斷線待機)`]}),(0,R.jsxs)(`div`,{className:`truncate text-emerald-300`,"data-testid":`ble-phone-sync-packet`,children:[`手機 → ESP32：`,et?`(等待牽車喚醒後自動重連)`:o?$e?Dn:`(App PIN=${Ze||`空`} ≠ 車燈 PIN=${Ue}，不傳送 GNSS／控制資料)`:`(等待重連)`]})]})]}),(0,R.jsx)(Zt,{records:Te,recording:O,onToggleRecording:()=>k(e=>!e),onManualBookmark:dn,onToggleLock:fn,onClearUnlocked:pn,onOpenPhoneBlackBox:()=>d(`blackbox`)}),(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-3.5`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,R.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`懸浮儀表停靠位置與透明度（不遮擋地圖導航）`}),(0,R.jsx)(Se,{className:`w-4 h-4 text-slate-400`,"aria-hidden":`true`})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[(0,R.jsxs)(`div`,{className:`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>{d(`maps-overlay`),v(`top-bar`)},className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${_===`top-bar`?`bg-white text-slate-900 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`上方精簡條`}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>{d(`maps-overlay`),v(`right-pill`)},className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${_===`right-pill`?`bg-white text-slate-900 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`右上懸浮塊`}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>{d(`maps-overlay`),v(`bottom-strip`)},className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${_===`bottom-strip`?`bg-white text-slate-900 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`底部列上緣`})]}),(0,R.jsx)(`button`,{type:`button`,"aria-pressed":C,onClick:()=>w(e=>!e),className:`px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer`,children:C?`外觀：半透明透視 (78%)`:`外觀：高對比實心 (95%)`})]})]}),(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`v2.6.6 應用內預設設定（與手機「⚙️ 應用設定」即時同步並寫入 APK）`}),(0,R.jsx)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:`打包安裝後仍可隨時直接在 Android App 的「⚙️ 應用設定」分頁內修改所有項目。`})]}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>d(`settings`),className:`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer`,children:[(0,R.jsx)(je,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`在手機預覽設定頁`]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-3`,children:[(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2`,children:[(0,R.jsx)(`div`,{className:`text-xs font-semibold text-slate-800`,children:`1. 導航跳轉地圖 App（點擊開啟導航）`}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-1 p-0.5 bg-slate-200/70 rounded-lg`,children:[(0,R.jsx)(`button`,{type:`button`,"data-testid":`panel-nav-map-google`,onClick:()=>tn(`google`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${xt===`google`?`bg-white text-emerald-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`Google Maps`}),(0,R.jsx)(`button`,{type:`button`,"data-testid":`panel-nav-map-amap`,onClick:()=>tn(`amap`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${xt===`amap`?`bg-white text-blue-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`高德地圖`})]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2`,children:[(0,R.jsx)(`div`,{className:`text-xs font-semibold text-slate-800`,children:`2. SOS 導航發送方式（簡訊定位連結）`}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-1 p-0.5 bg-slate-200/70 rounded-lg`,children:[(0,R.jsx)(`button`,{type:`button`,"data-testid":`panel-sms-map-google`,onClick:()=>nn(`google`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${St===`google`?`bg-white text-emerald-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`Google 連結`}),(0,R.jsx)(`button`,{type:`button`,"data-testid":`panel-sms-map-amap`,onClick:()=>nn(`amap`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${St===`amap`?`bg-white text-blue-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`高德連結`})]})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-3`,children:[(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2`,children:[(0,R.jsx)(`div`,{className:`text-xs font-semibold text-slate-800`,children:`應用內 SOS 顯示模式`}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-1 p-0.5 bg-slate-200/70 rounded-lg`,children:[(0,R.jsx)(`button`,{type:`button`,"data-testid":`panel-sos-mode-fullscreen`,onClick:()=>rn(`fullscreen`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${P===`fullscreen`?`bg-white text-rose-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`全螢幕（預設）`}),(0,R.jsx)(`button`,{type:`button`,"data-testid":`panel-sos-mode-popup`,onClick:()=>rn(`popup`),className:`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${P===`popup`?`bg-white text-rose-700 shadow-xs font-semibold`:`text-slate-600 hover:text-slate-900`}`,children:`彈窗提示`})]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-3 flex flex-col justify-between gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,R.jsx)(`div`,{className:`text-xs font-semibold text-slate-800`,children:`手機警示音連動（防盜警報 ＋ 方向燈提示音）`}),(0,R.jsxs)(`button`,{type:`button`,"data-testid":`preview-alarm-sound-btn`,"aria-pressed":_e,onClick:xn,className:`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${_e?`bg-rose-600 text-white border-rose-600`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-100`}`,children:[(0,R.jsx)(Le,{className:`w-3 h-3`,"aria-hidden":`true`}),_e?`停止試聽`:`試聽警報聲`]})]}),(0,R.jsxs)(`label`,{className:`inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer`,children:[(0,R.jsx)(`input`,{type:`checkbox`,"data-testid":`panel-theft-phone-alarm-toggle`,checked:Ct,onChange:e=>an(e.target.checked),className:`w-4 h-4 accent-rose-600 rounded`}),(0,R.jsxs)(`span`,{children:[`防盜警報鈴聲：`,kt]})]}),(0,R.jsxs)(`label`,{className:`inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer`,children:[(0,R.jsx)(`input`,{type:`checkbox`,"data-testid":`panel-turn-sound-toggle`,checked:wt,onChange:e=>on(e.target.checked),className:`w-4 h-4 accent-amber-500 rounded`}),(0,R.jsx)(`span`,{children:`方向燈閃爍時手機同步播放清脆提示音`})]})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-3 gap-3.5`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{htmlFor:`ble-pairing-pin`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`BLE 配對碼（4–8 位英數）`}),(0,R.jsx)(`input`,{id:`ble-pairing-pin`,type:`text`,maxLength:8,value:e.pairingPin??`123456`,onChange:n=>t({...e,pairingPin:n.target.value.toUpperCase().replace(/[^A-Z0-9]/g,``)}),className:`w-full px-3 py-2 text-xs font-mono tracking-widest bg-amber-50/60 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{htmlFor:`sos-contact-name`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`緊急聯絡人姓名`}),(0,R.jsx)(`input`,{id:`sos-contact-name`,type:`text`,value:e.name,onChange:n=>t({...e,name:n.target.value}),className:`w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{htmlFor:`sos-contact-phone`,className:`block text-xs font-medium text-slate-700 mb-1`,children:`自動撥打電話號碼`}),(0,R.jsx)(`input`,{id:`sos-contact-phone`,type:`tel`,value:e.phone,onChange:n=>t({...e,phone:n.target.value}),className:`w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4 pt-1`,children:[(0,R.jsxs)(`div`,{className:`flex-1 min-w-[200px]`,children:[(0,R.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,R.jsx)(`label`,{htmlFor:`sos-countdown-slider`,className:`font-medium text-slate-700`,children:`誤觸取消緩衝倒數`}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[e.countdownSec,` 秒`]})]}),(0,R.jsx)(`input`,{id:`sos-countdown-slider`,type:`range`,min:5,max:30,step:1,value:e.countdownSec,onChange:n=>t({...e,countdownSec:Number(n.target.value)}),className:`w-full accent-rose-600 cursor-pointer`})]}),(0,R.jsxs)(`label`,{className:`inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer`,children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:e.autoSendSms,onChange:n=>t({...e,autoSendSms:n.target.checked}),className:`w-4 h-4 accent-blue-600 rounded`}),(0,R.jsx)(`span`,{children:St===`amap`?`同時發送高德地圖定位簡訊（WGS84 自動校正）`:`同時發送 Google Maps 定位簡訊`})]})]})]})]})]}),(0,R.jsx)($t,{contact:e,projectFileCount:Nt.length,apkDownloaded:Jt,onDownloadLocalZip:en}),(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white overflow-hidden`,children:[(0,R.jsxs)(`div`,{className:`px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`APK 專案核心原始碼檢視（v2.6.6 · 含 .ino 韌體與自動 Releases 工作流）`}),(0,R.jsxs)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:[`Package: `,(0,R.jsx)(`code`,{className:`font-mono text-slate-700`,children:`com.smartbike.v26`}),` · Service UUID:`,` `,(0,R.jsx)(`code`,{className:`font-mono text-slate-700`,children:He.SERVICE}),` · 共打包 `,Nt.length,` 個專案檔`]})]}),(0,R.jsxs)(`button`,{type:`button`,onClick:Ln,className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer`,children:[Gt?(0,R.jsx)(ee,{className:`w-3.5 h-3.5 text-emerald-600`,"aria-hidden":`true`}):(0,R.jsx)(te,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),Gt?`已複製此檔案`:`複製 ${Qt.path.split(`/`).pop()}`]})]}),(0,R.jsx)(`div`,{className:`px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-1.5`,children:Xt.map(e=>{let t=e.path===Qt.path,n=e.path.split(`/`).pop()??e.path;return(0,R.jsx)(`button`,{type:`button`,onClick:()=>Ut(e.path),className:`px-3 py-1.5 text-xs font-mono rounded-md transition-colors cursor-pointer ${t?`bg-slate-900 text-white font-semibold`:`text-slate-600 hover:bg-slate-200/70 hover:text-slate-900`}`,children:n},e.path)})}),(0,R.jsx)(`div`,{className:`px-6 py-3 bg-white border-b border-slate-100 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2`,children:(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`span`,{className:`font-mono font-semibold text-slate-900`,children:Qt.path}),(0,R.jsx)(`span`,{className:`mx-2 text-slate-300`,children:`|`}),(0,R.jsx)(`span`,{children:Qt.description})]})}),(0,R.jsx)(`pre`,{className:`p-5 bg-[#0B1120] text-slate-200 font-mono text-xs leading-relaxed overflow-x-auto max-h-[440px]`,children:(0,R.jsx)(`code`,{children:Qt.content})})]})]})}var tn=[{id:`gpio-34`,order:1,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 34`,target:`MPU6050 INT`,shortLabel:`MPU INT`,direction:`INPUT`,voltageRail:`3.3V`,functionNote:`防盜動車喚醒 ＋ 5 分鐘靜止牽車秒醒（ESP32 EXT0 / 外部中斷喚醒腳）。`},{id:`gpio-35`,order:2,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 35`,target:`4 針光敏模組 AO`,shortLabel:`光敏 AO`,direction:`INPUT`,voltageRail:`3.3V`,functionNote:`12-bit ADC 數值雙門檻遲滯控制：>2400 開尾燈與照地燈、<1800 關閉，DO 腳位空接。`},{id:`gpio-32`,order:3,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 32`,target:`左方向燈按鈕`,shortLabel:`左鍵 BTN`,direction:`INPUT`,voltageRail:`GND`,functionNote:`內部上拉（INPUT_PULLUP），另一腳接 GND。短按切換左轉燈、雙鍵 0.4s 雙黃燈、單獨長按 2.0s 進防盜深睡。`},{id:`gpio-33`,order:4,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 33`,target:`右方向燈按鈕`,shortLabel:`右鍵 BTN`,direction:`INPUT`,voltageRail:`GND`,functionNote:`內部上拉（INPUT_PULLUP），另一腳接 GND。短按切換右轉燈、單獨長按 1.2s 循環切換尾燈與照地燈模式。`},{id:`gpio-25`,order:5,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 25`,target:`MOS #4 TRIG（5V 蜂鳴器）`,shortLabel:`MOS #4 蜂鳴`,direction:`OUTPUT`,voltageRail:`5V`,functionNote:`驅動 5V 兩腳有源蜂鳴器（方向燈同步滴答提示音、迎賓自檢、模式切換提示音、防盜狂叫與 SOS 摩斯密碼），DC+ 接全車 +5V 共正匯流排。`},{id:`gpio-26`,order:6,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 26`,target:`MOS #1 TRIG（左方向燈）`,shortLabel:`MOS #1 左燈`,direction:`OUTPUT`,voltageRail:`5V`,functionNote:`控制左側 5V 黃光燈條（車尾 6 顆 ＋ 車頭 1 顆並聯）之負極通斷，DC+ 接 5V 共正匯流排。`},{id:`gpio-27`,order:7,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 27`,target:`MOS #2 TRIG（右方向燈）`,shortLabel:`MOS #2 右燈`,direction:`OUTPUT`,voltageRail:`5V`,functionNote:`控制右側 5V 黃光燈條（車尾 6 顆 ＋ 車頭 1 顆並聯）之負極通斷，DC+ 接 5V 共正匯流排。`},{id:`gpio-14`,order:8,side:`left`,connector:`8P 連排膠殼`,gpio:`GPIO 14`,target:`左煞車 3144 霍爾 DO`,shortLabel:`左煞車 3144`,direction:`INPUT`,voltageRail:`3.3V`,functionNote:`平常磁鐵離開（HIGH），手指輕扣煞車拉桿使釹磁鐵靠近 3144 印字面 S 極即觸發 LOW，AO 空接。`},{id:`gpio-22`,order:1,side:`right`,connector:`4P 膠殼（中空2格）`,gpio:`GPIO 22`,target:`MPU6050 SCL`,shortLabel:`I2C SCL`,direction:`I2C`,voltageRail:`3.3V`,functionNote:`I2C 時脈線，讀取 MPU6050 六軸陀螺儀（轉彎回正偵測）與加速度計（ESS 急煞與 65° 摔車偵測）。`},{id:`tx0-empty`,order:2,side:`right`,connector:`4P 膠殼（中空2格）`,gpio:`TX0（留空）`,isEmpty:!0,target:`4P 膠殼防呆空孔`,shortLabel:`空孔（TX0）`,direction:`EMPTY`,voltageRail:`N/A`,functionNote:`刻意不插線，保留 USB 燒錄與序列埠除錯通道暢通，同時讓 4P 膠殼穩固卡住 GPIO 22 與 GPIO 21。`},{id:`rx0-empty`,order:3,side:`right`,connector:`4P 膠殼（中空2格）`,gpio:`RX0（留空）`,isEmpty:!0,target:`4P 膠殼防呆空孔`,shortLabel:`空孔（RX0）`,direction:`EMPTY`,voltageRail:`N/A`,functionNote:`刻意不插線，避免干擾韌體上傳。`},{id:`gpio-21`,order:4,side:`right`,connector:`4P 膠殼（中空2格）`,gpio:`GPIO 21`,target:`MPU6050 SDA`,shortLabel:`I2C SDA`,direction:`I2C`,voltageRail:`3.3V`,functionNote:`I2C 資料線，搭配 GPIO 22 與 MPU6050 通訊並於開機靜止 1 秒完成零點校準。`},{id:`gpio-19`,order:5,side:`right`,connector:`2P 連排膠殼`,gpio:`GPIO 19`,target:`右煞車 3144 霍爾 DO`,shortLabel:`右煞車 3144`,direction:`INPUT`,voltageRail:`3.3V`,functionNote:`右煞車拉桿 3144 霍爾數位輸出（AO 空接），任一煞車觸發即讓尾燈與屋頂照地燈瞬間 100% 爆亮。`},{id:`gpio-18`,order:6,side:`right`,connector:`2P 連排膠殼`,gpio:`GPIO 18`,target:`MOS #3 TRIG（尾紅燈＋白光照地燈）`,shortLabel:`MOS #3 尾燈`,direction:`OUTPUT`,voltageRail:`5V`,functionNote:`PWM 調光控制：常亮 30%（光敏自動／手動開）、煞車 100% 爆亮、急減速 >3.5 m/s² 觸發 ESS 高頻爆閃。車尾紅燈與屋頂 6 顆 5050 白光並聯。`}],nn=[{id:`owned-esp32`,status:`owned`,category:`核心與感測`,name:`ESP32-WROOM-32 開發板`,spec:`38P / 30P 標準板，支援 Deep Sleep 與 LEDC PWM`,quantity:`× 1`,note:`系統核心，由 5V 升壓板供電至 VIN，3V3 腳供應各 3.3V 感測器。`},{id:`owned-mpu6050`,status:`owned`,category:`核心與感測`,name:`MPU6050 六軸姿態模組`,spec:`I2C（SCL/SDA）＋ INT 中斷腳`,quantity:`× 1`,note:`負責轉彎 >55° 自動回正、急減速 >3.5 m/s² ESS、傾角 >65° SOS 與防盜動車喚醒。`},{id:`owned-ldr`,status:`owned`,category:`核心與感測`,name:`4 針光敏電阻感測模組`,spec:`使用 AO 類比腳接 GPIO 35（DO 空接）`,quantity:`× 1`,note:`探頭朝上避開尾燈光線，軟體以 >2400 開 / <1800 關遲滯判斷防閃爍。`},{id:`owned-hall`,status:`owned`,category:`核心與感測`,name:`4 針 3144 霍爾磁力模組`,spec:`使用 DO 數位輸出接 GPIO 14 / 19（AO 空接）`,quantity:`× 2`,note:`左右煞車拉桿各 1 顆，需對準印字面 S 極調整靈敏度至輕扣即亮板載燈。`},{id:`owned-buzzer`,status:`owned`,category:`核心與感測`,name:`5V 兩腳有源蜂鳴器`,spec:`DC 5V 驅動`,quantity:`× 1`,note:`經由 MOS #4（DC+ 接全車 +5V 共正匯流排）控制負極，免佔用 ESP32 GPIO 大電流。`},{id:`owned-buttons`,status:`owned`,category:`核心與感測`,name:`龍頭實體按鈕開關`,spec:`常開點動按鈕，一腳接 GPIO 32/33、一腳接 GND`,quantity:`× 2`,note:`支援短按、雙鍵 0.4s、右鍵長按 1.2s、左鍵長按 2.0s 等全套手勢。`},{id:`owned-yellow-led`,status:`owned`,category:`核心與感測`,name:`5V 黃光 LED 方向燈條`,spec:`左/右各「車尾 6 顆 ＋ 車頭 1 顆」`,quantity:`1 組（左右）`,note:`正極並聯接 +5V 共正，負極分別接入 MOS #1 / MOS #2 的 OUT-。`},{id:`owned-18650`,status:`owned`,category:`綠能小木屋移植包`,name:`松下 NCR18650B (3400mAh) ＋ 彈簧電池座`,spec:`3.7V 鋰離子電芯，電池座需綁魔鬼氈防震`,quantity:`× 1 組`,note:`接至 Solar Charger v1.0 的 BATT IN 插座。`},{id:`owned-solar-charger`,status:`owned`,category:`綠能小木屋移植包`,name:`Solar Charger v1.0 (4.4-6.0V) 充電管理板`,spec:`含 SOLAR、BATT IN、SYS OUT 插座與空焊孔`,quantity:`× 1`,note:`屋頂太陽能接 SOLAR 插座，後輪 RF-300 經保護二極體並入 SOLAR 旁 +/- 空孔。`},{id:`owned-solar-panel`,status:`owned`,category:`綠能小木屋移植包`,name:`屋頂太陽能板 ＋ 4 格鋰電電量表`,spec:`綠能小木屋移植件`,quantity:`× 1 套`,note:`電量表接在實體總開關後端，關機時不偷吃電池待電。`},{id:`owned-puddle-led`,status:`owned`,category:`綠能小木屋移植包`,name:`屋頂內建 6 顆 5050 白光照地燈`,spec:`5V 白光模組`,quantity:`× 1 組`,note:`與車尾紅燈並聯至 MOS #3，透過木屋底部透明硬塑膠窗照亮地面並防泥水。`},{id:`owned-rf300`,status:`owned`,category:`綠能小木屋移植包`,name:`RF-300 圓餅輪發小電機 ＋ 白色按壓快接端子 × 2`,spec:`後輪瓶蓋磨電發電`,quantity:`× 1 組`,note:`必須串聯 1N5819 防倒灌並並聯 5.6V 1W 稽納二極體防下坡超壓。`},{id:`buy-mosfet`,status:`to-buy`,category:`功率驅動與升壓`,name:`D4184 或 LR7843 MOS 開關模組`,spec:`支援 3.3V 邏輯電平完全導通（低 Rds(on)）`,quantity:`× 4 個`,note:`分別負責 #1 左方向燈、#2 右方向燈、#3 尾紅燈＋白光照地燈、#4 5V 蜂鳴器（皆共用 +5V 匯流排）。`,criticalWarning:`務必避開紅色 IRF520 模組（3.3V 無法完全導通，會嚴重發熱與燈條偏暗）！`},{id:`buy-boost`,status:`to-buy`,category:`功率驅動與升壓`,name:`3.7V 轉 5.0V 定壓升壓板 (1.5A~2A)`,spec:`輸出穩定 5.0V / 1.5A~2A`,quantity:`× 1 個`,note:`將 SYS OUT 3.7V 升壓為全車 5V 共正匯流排並供給 ESP32 VIN。`,criticalWarning:`若購買可調式 MT3608，接上 ESP32 前必先空載通電並用三用電錶調準至 5.0V！`},{id:`buy-red-led`,status:`to-buy`,category:`燈條與開關磁鐵`,name:`車尾 5V 紅光 LED 燈條`,spec:`5V 規格一小段`,quantity:`× 1 段`,note:`與屋頂 6 顆 5050 白光照地燈並聯至 MOS #3，兼顧常亮 30% 與煞車 100% 爆亮。`},{id:`buy-main-switch`,status:`to-buy`,category:`燈條與開關磁鐵`,name:`小型實體撥動總開關`,spec:`串接於 SYS OUT (3.7V) 與升壓板/電量表之間`,quantity:`× 1 個`,note:`長途停放或檢修時可徹底切斷電池輸出（包含電量表與升壓板靜態電流）。`},{id:`buy-magnets`,status:`to-buy`,category:`燈條與開關磁鐵`,name:`釹鐵硼小強磁`,spec:`貼附左右煞車拉桿，對應 3144 霍爾 S 極`,quantity:`× 2 顆`,note:`調校位置讓手指剛輕扣拉桿就點亮 3144 板載指示燈。`},{id:`buy-diodes`,status:`to-buy`,category:`保護元件`,name:`1N5819 蕭特基二極體 ＋ 5.6V (1W) 稽納二極體`,spec:`1N5819 × 1（低壓降防倒灌）＋ 5.6V 1W Zener × 1（鉗位防超壓）`,quantity:`各 × 1 顆`,note:`專為 RF-300 輪發設計：防太陽能倒灌讓電機空轉，並防大下坡發電超壓擊穿充電板。`},{id:`buy-dupont`,status:`to-buy`,category:`線材與防水機構`,name:`連排杜邦膠殼（8P × 1、4P × 1、2P × 1）＋ 熱縮套管`,spec:`左側 8P、右側 4P（中空2孔）＋ 2P`,quantity:`1 套`,note:`整合為 3 顆防呆大插頭，大幅降低騎乘震動鬆脫與插錯腳位風險。`},{id:`buy-waterproof`,status:`to-buy`,category:`線材與防水機構`,name:`上管窄長防水盒 ＋ 全透明硬塑膠片`,spec:`防水盒裝核心板與升壓/MOS；透明片封車尾木屋底部`,quantity:`各 × 1`,note:`透明硬塑膠片同時阻擋後輪泥水噴濺並讓屋頂 6 顆 5050 白光照地燈完全透光。`}],rn=[{stepNumber:1,id:`step-1`,title:`Step 1：桌上驗收 v2.5.1`,summary:`先不接大電流燈條與升壓板，直接用 USB 供電搭配測試小 LED，驗證韌體與感測邏輯 100% 正常。`,verificationTarget:`確認迎賓掃描、傾斜 65° 摩斯 SOS、長按左鍵防盜休眠皆如預期觸發。`,subtasks:[{id:`s1-1`,label:`燒錄 v2.5.1 韌體並檢查序列埠輸出`,detail:`確認 MPU6050 I2C（GPIO 22/21）正常連線，開機立車靜止 1 秒完成零點校準。`},{id:`s1-2`,label:`驗收開機迎賓掃描節奏`,detail:`確認依序亮起「左(嗶) ➔ 中紅白 ➔ 右(嗶) ➔ 全閃(嗶)」。`},{id:`s1-3`,label:`驗證 65° 摔車倒地摩斯 SOS 與扶正解除`,detail:`將 MPU6050 傾斜 >65° 維持 5 秒，確認全車燈與蜂鳴器送出 ... --- ...；扶正 <35° 或按任一鍵秒停。`},{id:`s1-4`,label:`驗證長按左鍵 2 秒防盜深睡與動車喚醒`,detail:`長按左鍵 2 秒後閃 3 下倒數 3 秒深睡；輕晃 MPU6050 觸發 3 秒緩衝，未按雙鍵即狂叫 15 秒再睡回。`}]},{stepNumber:2,id:`step-2`,title:`Step 2：組裝綠能供電與共正匯流排`,summary:`待升壓板、MOS 與保護二極體到貨後，先獨立建立乾淨穩定的 5.0V 與 3.3V 雙電源軌。`,verificationTarget:`電錶量測升壓板空載與帶載輸出皆穩定在 5.00V ±0.05V，且 MOS #1~#4 的 DC+ 皆接入 +5V 共正匯流排。`,subtasks:[{id:`s2-1`,label:`整合 Solar Charger v1.0 ＋ NCR18650B 電池座`,detail:`彈簧電池座綁上魔鬼氈防震脫落；屋頂太陽能接入 SOLAR 插座。`},{id:`s2-2`,label:`焊接 RF-300 保護電路（1N5819 ＋ 5.6V 1W 稽納）`,detail:`串聯 1N5819 防太陽能倒灌，並聯 5.6V 稽納二極體鉗位大下坡超壓，併接至 SOLAR 旁 +/- 空孔。`},{id:`s2-3`,label:`安裝實體撥動總開關與 5.0V 升壓板定壓測試`,detail:`SYS OUT (3.7V) 經總開關分接 4 格電量表與升壓板；若用 MT3608 必先調準 5.0V 再接 ESP32 VIN。`},{id:`s2-4`,label:`建立全車「共正極 +5V」與 N-MOS 控負極配線`,detail:`所有 5V 燈條與 5V 蜂鳴器正極並聯至 +5V，負極分別接進 MOS #1/#2/#3/#4 的 OUT-；ESP32 3V3 專供各感測模組。`}]},{stepNumber:3,id:`step-3`,title:`Step 3：固定上車與全天候防水封裝`,summary:`完成坐墊車尾木屋、上管窄長防水盒與龍頭煞車霍爾磁鐵的機構固定與防水處理。`,verificationTarget:`線組拉扯不鬆脫、底部透明窗透光防泥水、輕扣煞車拉桿即觸發 3144 板載指示燈。`,subtasks:[{id:`s3-1`,label:`車尾木屋綁固坐墊鐵弓 ＋ 封裝底部透明擋泥窗`,detail:`用粗束帶穿過骨架綁死在坐墊下方鐵弓；底部黏封全透明硬塑膠片，擋後輪泥水兼讓照地燈透光。`},{id:`s3-2`,label:`安裝光敏探頭朝上避開尾燈光線`,detail:`確保尾燈紅光或白光照地燈不會回照光敏電阻，避免夜間進入開關震盪。`},{id:`s3-3`,label:`上管防水盒朝後/朝下出線 ＋ 應力消除封膠`,detail:`出線孔朝後或朝下避免雨水倒流，盒內先用束帶固定線束防拉扯，孔洞內外打滿熱熔膠密封。`},{id:`s3-4`,label:`校正龍頭左右煞車拉桿釹磁鐵與 3144 霍爾`,detail:`強磁對準 3144 印字面 S 極，微調距離直到手指剛輕扣煞車就亮起板載 LED 指示燈。`}]},{stepNumber:4,id:`step-4`,title:`Step 4：首航路測與 GYRO_Z_SIGN 微調`,summary:`實車騎去巷口執行左轉與煞車測試，確認陀螺儀 Z 軸方向符號與實車安裝朝向完全一致。`,verificationTarget:`左轉超過 55° 回正 0.8 秒後左轉燈自動熄滅，煞車與急減速 ESS 反應即時無誤判。`,subtasks:[{id:`s4-1`,label:`執行巷口左轉實測（驗證 GYRO_Z_SIGN）`,detail:`打左方向燈並實際左轉 >55° 後回正；若左轉沒關、反而是右轉才關，將韌體第 27 行 GYRO_Z_SIGN 改為 -1.0。`},{id:`s4-2`,label:`實測急煞 ESS 爆閃與常亮光敏門檻`,detail:`於安全空地測試急煞（>3.5 m/s²）爆閃，並於黃昏／路燈下確認 2400 / 1800 雙門檻切換平順不閃爍。`}]}],an=[{id:`op-boot`,trigger:`開機 / 喚醒`,action:`1 秒自動校準 ＋ 迎賓掃描`,detail:`立車靜止 1 秒完成陀螺儀校準，執行「左(嗶) ➔ 中紅白 ➔ 右(嗶) ➔ 全閃(嗶)」。`},{id:`op-turn`,trigger:`左 / 右鍵短按`,action:`開啟左 / 右方向燈`,detail:`閃爍時附 5V 蜂鳴器同步滴答提示音（手機 App 亦可選擇同步播放）；轉彎 >55° 回正滿 0.8 秒自動關燈；停等紅燈滿 120 秒保底自動熄滅。`},{id:`op-hazard`,trigger:`雙鍵同按 0.4 秒`,action:`雙黃警示燈`,detail:`左右方向燈同步閃爍，短按任一鍵立即關閉。`},{id:`op-tail`,trigger:`單獨長按【右鍵】1.2 秒`,action:`切換尾燈＋白光照地燈模式`,detail:`嗶 1 聲＝AUTO 光敏自動、嗶 2 聲＝手動強制開 30%、嗶 3 聲＝手動強制關。`},{id:`op-theft`,trigger:`單獨長按【左鍵】2.0 秒`,action:`防盜警戒（BLE 不斷線 · 尾燈 5s 閃 10%）`,detail:`v2.6.6 防盜保持 BLE 連線不中斷，且尾燈每 5 秒以 10% 亮度閃一下警示；動車給 3 秒緩衝，未解除則全車爆閃＋5V 蜂鳴器鳴叫，同時手機跳出通知並直接響警報聲，隨時可從手機「關閉防盜」或實體雙鍵解除。`},{id:`op-idle`,trigger:`靜止滿 5 分鐘`,action:`省電深睡（關 BLE · 關尾燈）`,detail:`靜止超過 5 分鐘自動關閉 BLE 射頻與尾燈進深睡；牽車一晃即秒醒重連 BLE，並沿用 RTC 靜止零點防跑偏。`},{id:`op-brake`,trigger:`捏左 / 右煞車`,action:`100% 爆亮 / ESS 爆閃`,detail:`尾紅燈＋6 顆白光照地燈跳 100% 爆亮；急減速 >3.5 m/s² 觸發 ESS 高頻爆閃。`},{id:`op-sos`,trigger:`摔車傾角 >65° 滿 5 秒`,action:`摩斯密碼 SOS 求救`,detail:`全車燈號＋蜂鳴器發送 ... --- ...；扶正 (<35°) 或按任一鍵立即解除。`}];function on({checkedIds:e,onToggleItem:t,onResetChecklist:n}){let[r,i]=(0,h.useState)(`all`),[a,o]=(0,h.useState)(``),s=(0,h.useMemo)(()=>nn.filter(e=>e.status===`owned`),[]),c=(0,h.useMemo)(()=>nn.filter(e=>e.status===`to-buy`),[]),l=c.filter(t=>e[t.id]).length,u=s.filter(t=>e[t.id]!==!1).length+l,d=(0,h.useMemo)(()=>{let e=a.trim().toLowerCase();return nn.filter(t=>r!==`all`&&t.status!==r?!1:!e||t.name.toLowerCase().includes(e)||t.spec.toLowerCase().includes(e)||t.note.toLowerCase().includes(e)||t.category.toLowerCase().includes(e))},[r,a]);return(0,R.jsxs)(`div`,{className:`space-y-8`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200`,children:[(0,R.jsxs)(`div`,{className:`space-y-1`,children:[(0,R.jsxs)(`p`,{className:`text-xs font-mono text-slate-500`,children:[`手邊已就位 `,s.length,` 項 · 待補齊小零件 `,c.length,` 項`]}),(0,R.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:`硬體物料盤點清單（BOM）`}),(0,R.jsx)(`p`,{className:`text-sm text-slate-600`,children:`勾選採購或點交進度會自動保存在本機瀏覽器，並標註關鍵防雷選型規則（如避開紅色 IRF520、MT3608 預調 5.0V）。`})]}),(0,R.jsxs)(`button`,{type:`button`,onClick:n,className:`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer`,children:[(0,R.jsx)(Oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`重設勾選狀態`]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-3 gap-4`,children:[(0,R.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-5`,children:[(0,R.jsx)(`div`,{className:`text-xs text-slate-500`,children:`待補齊採購完成度`}),(0,R.jsxs)(`div`,{className:`mt-1 flex items-baseline gap-2`,children:[(0,R.jsxs)(`span`,{"data-testid":`bom-tobuy-count`,className:`text-2xl font-bold font-mono tabular-nums text-slate-900`,children:[l,` / `,c.length]}),(0,R.jsx)(`span`,{className:`text-xs text-slate-500`,children:`項待補零件已備齊`})]})]}),(0,R.jsxs)(`div`,{className:`rounded-xl border border-slate-200 bg-white p-5`,children:[(0,R.jsx)(`div`,{className:`text-xs text-slate-500`,children:`全專案物料總進度`}),(0,R.jsxs)(`div`,{className:`mt-1 flex items-baseline gap-2`,children:[(0,R.jsxs)(`span`,{className:`text-2xl font-bold font-mono tabular-nums text-emerald-700`,children:[Math.round(u/nn.length*100),`%`]}),(0,R.jsxs)(`span`,{className:`text-xs text-slate-500 font-mono tabular-nums`,children:[`(`,u,` / `,nn.length,`)`]})]})]}),(0,R.jsxs)(`div`,{className:`rounded-xl border border-amber-200 bg-amber-50/70 p-5`,children:[(0,R.jsx)(`div`,{className:`text-xs font-semibold text-amber-900`,children:`關鍵採購防雷提醒`}),(0,R.jsxs)(`p`,{className:`mt-1 text-xs text-amber-900/90 leading-relaxed`,children:[`MOS 必買支援 3.3V 觸發之 `,(0,R.jsx)(`strong`,{className:`font-mono`,children:`D4184 / LR7843`}),`，避開紅色 IRF520；升壓板通電接 ESP32 前必先確認輸出 `,(0,R.jsx)(`strong`,{className:`font-mono`,children:`5.0V`}),`。`]})]})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4`,children:[(0,R.jsxs)(`div`,{className:`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg`,children:[(0,R.jsxs)(`button`,{type:`button`,onClick:()=>i(`all`),className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${r===`all`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[`全部物料 (`,nn.length,`)`]}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>i(`to-buy`),className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${r===`to-buy`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[`待補齊清單 (`,c.length,`)`]}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>i(`owned`),className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${r===`owned`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:[`手邊已就位 (`,s.length,`)`]})]}),(0,R.jsxs)(`div`,{className:`relative w-full sm:w-72`,children:[(0,R.jsx)(Ae,{className:`w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none`,"aria-hidden":`true`}),(0,R.jsx)(`input`,{type:`search`,value:a,onChange:e=>o(e.target.value),placeholder:`搜尋零件型號（例如 D4184、1N5819）`,"aria-label":`搜尋硬體物料`,className:`w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]})]}),(0,R.jsx)(`div`,{className:`rounded-xl border border-slate-200 bg-white divide-y divide-slate-100`,children:d.length===0?(0,R.jsxs)(`div`,{className:`p-8 text-center text-sm text-slate-500`,children:[`找不到符合「`,a,`」的硬體零件。`]}):d.map(n=>{let r=n.status===`owned`?e[n.id]!==!1:!!e[n.id];return(0,R.jsxs)(`label`,{className:`flex items-start gap-4 p-4 sm:p-5 hover:bg-slate-50/80 transition-colors cursor-pointer`,children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:r,onChange:()=>t(n.id),className:`sr-only`}),(0,R.jsx)(`span`,{"aria-hidden":`true`,className:`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${r?`bg-emerald-600 border-emerald-600 text-white`:`bg-white border-slate-300 text-transparent`}`,children:(0,R.jsx)(ee,{className:`w-3.5 h-3.5`})}),(0,R.jsxs)(`div`,{className:`flex-1 min-w-0 space-y-1`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-baseline gap-2`,children:[(0,R.jsx)(`span`,{className:`text-sm font-semibold ${r&&n.status===`to-buy`?`line-through text-slate-400`:`text-slate-900`}`,children:n.name}),(0,R.jsx)(`span`,{className:`text-xs font-mono font-semibold text-slate-600`,children:n.quantity})]}),(0,R.jsxs)(`div`,{className:`text-xs text-slate-500`,children:[(0,R.jsx)(`span`,{children:n.category}),(0,R.jsx)(`span`,{className:`mx-1.5 text-slate-300`,"aria-hidden":`true`,children:`·`}),(0,R.jsx)(`span`,{className:n.status===`to-buy`?r?`text-emerald-700 font-medium`:`text-amber-700 font-medium`:`text-emerald-700 font-medium`,children:n.status===`to-buy`?r?`已補齊`:`待補齊`:`手邊已就位`})]})]}),(0,R.jsx)(`p`,{className:`text-xs font-mono text-slate-600`,children:n.spec}),(0,R.jsx)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:n.note}),n.criticalWarning&&(0,R.jsxs)(`div`,{className:`mt-1.5 inline-flex items-start gap-1.5 text-xs text-rose-700 font-medium`,children:[(0,R.jsx)(Ie,{className:`w-3.5 h-3.5 shrink-0 mt-0.5`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{children:n.criticalWarning})]})]})]},n.id)})})]})}function sn({completedSubtasks:e,onToggleSubtask:t,gyroZSign:n,onGyroZSignChange:r,onOpenFirmware:i}){let a=rn.reduce((e,t)=>e+t.subtasks.length,0),o=rn.reduce((t,n)=>t+n.subtasks.filter(t=>e[t.id]).length,0);return(0,R.jsxs)(`div`,{className:`space-y-8`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200`,children:[(0,R.jsxs)(`div`,{className:`space-y-1`,children:[(0,R.jsx)(`p`,{className:`text-xs font-mono text-slate-500`,children:`實裝通關路線 · 桌上驗收 ➔ 綠能供電 ➔ 固定防水 ➔ 首航微調`}),(0,R.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:`實裝 4 步通關施工指引`}),(0,R.jsx)(`p`,{className:`text-sm text-slate-600`,children:`依序完成桌上邏輯驗收與供電測試，再進行車身防水封裝與巷口首航調校，避免一次全接除錯困難。`})]}),(0,R.jsxs)(`div`,{className:`text-right`,children:[(0,R.jsx)(`div`,{className:`text-xs text-slate-500`,children:`施工進度`}),(0,R.jsxs)(`div`,{className:`text-2xl font-bold font-mono tabular-nums text-slate-900`,children:[o,` / `,a]})]})]}),(0,R.jsx)(`div`,{className:`grid grid-cols-1 lg:grid-cols-2 gap-6`,children:rn.map(n=>{let r=n.subtasks.filter(t=>e[t.id]).length,i=r===n.subtasks.length;return(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-5`,children:[(0,R.jsxs)(`div`,{className:`space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`p`,{className:`text-xs font-mono text-blue-700 font-semibold`,children:[`階段 0`,n.stepNumber]}),(0,R.jsx)(`h2`,{className:`text-lg font-bold text-slate-900 mt-0.5`,children:n.title})]}),(0,R.jsx)(`span`,{className:`text-xs font-mono tabular-nums font-semibold ${i?`text-emerald-700`:`text-slate-500`}`,children:i?`● 已通關`:`${r}/${n.subtasks.length}`})]}),(0,R.jsx)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:n.summary}),(0,R.jsx)(`div`,{className:`space-y-2.5`,children:n.subtasks.map(n=>{let r=!!e[n.id];return(0,R.jsxs)(`label`,{className:`flex items-start gap-3 p-3 rounded-lg border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer`,children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:r,onChange:()=>t(n.id),className:`sr-only`}),(0,R.jsx)(`span`,{"aria-hidden":`true`,className:`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${r?`bg-emerald-600 border-emerald-600 text-white`:`bg-white border-slate-300 text-transparent`}`,children:(0,R.jsx)(ee,{className:`w-3 h-3`})}),(0,R.jsxs)(`div`,{className:`space-y-0.5`,children:[(0,R.jsx)(`div`,{className:`text-xs font-semibold ${r?`line-through text-slate-400`:`text-slate-900`}`,children:n.label}),(0,R.jsx)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:n.detail})]})]},n.id)})})]}),(0,R.jsxs)(`div`,{className:`pt-3 border-t border-slate-100 text-xs text-slate-600`,children:[(0,R.jsx)(`span`,{className:`font-semibold text-slate-800`,children:`驗收標準：`}),n.verificationTarget]})]},n.id)})}),(0,R.jsx)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-6`,children:(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4`,children:[(0,R.jsxs)(`div`,{className:`flex items-start gap-3 max-w-2xl`,children:[(0,R.jsx)(D,{className:`w-5 h-5 text-blue-600 shrink-0 mt-0.5`,"aria-hidden":`true`}),(0,R.jsxs)(`div`,{className:`space-y-1`,children:[(0,R.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`Step 4 首航快速診斷：第 27 行 GYRO_Z_SIGN 方向符號校正`}),(0,R.jsxs)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:[`實車騎去巷口打左方向燈並左轉超過 55° 回正：若左轉自動關燈代表目前設定正確；若「左轉沒關、右轉才關」，代表 MPU6050 模組倒置安裝，直接切換為`,` `,(0,R.jsx)(`strong`,{className:`font-mono`,children:`-1.0f`}),` 並重新下載韌體即可同步更新第 27 行程式碼。`]})]})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,R.jsxs)(`div`,{className:`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>r(1),className:`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${n===1?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`+1.0f（預設正向）`}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>r(-1),className:`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${n===-1?`bg-white text-blue-700 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`-1.0f（反相修正）`})]}),(0,R.jsx)(`button`,{type:`button`,onClick:i,className:`px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer`,children:`檢視第 27 行韌體碼`})]})]})})]})}function cn({config:e,onConfigChange:t,onDownloadIno:n}){let[r,i]=(0,h.useState)(!1),a=(0,h.useMemo)(()=>bt(e),[e]),o=(0,h.useMemo)(()=>a.split(`
`),[a]);return(0,R.jsxs)(`div`,{className:`space-y-8`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200`,children:[(0,R.jsxs)(`div`,{className:`space-y-1`,children:[(0,R.jsxs)(`p`,{className:`text-xs font-mono text-slate-500`,children:[`Arduino / ESP32 Core 3.x ·`,` `,e.edition===`v2.6.0-ble`?`ESP32_BikeLight_v2.6.6_BLE.ino`:`esp32_smart_bike_v2_5_1.ino`]}),(0,R.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:e.edition===`v2.6.0-ble`?`v2.6.6-BLE 連手機版韌體工作台`:`v2.5.1 原版離線韌體工作台`}),(0,R.jsx)(`p`,{className:`text-sm text-slate-600`,children:`可自由切換 v2.5.1 純離線版或 v2.6.6-BLE 連手機版（BLE MTU 128、ALM 置前不截斷、配對碼安全驗證、防盜不斷線且手機即時推播響鈴、靜止 5 分鐘自動關 BLE 與尾燈深睡、多星系 GNSS 同步）。`})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5`,children:[(0,R.jsxs)(`button`,{type:`button`,onClick:async()=>{try{await navigator.clipboard.writeText(a),i(!0),window.setTimeout(()=>i(!1),2e3)}catch{let e=document.createElement(`textarea`);e.value=a,document.body.appendChild(e),e.select(),document.execCommand(`copy`),document.body.removeChild(e),i(!0),window.setTimeout(()=>i(!1),2e3)}},className:`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap`,children:[r?(0,R.jsx)(ee,{className:`w-3.5 h-3.5 text-emerald-600`,"aria-hidden":`true`}):(0,R.jsx)(te,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),r?`已複製完整程式碼`:`複製程式碼`]}),(0,R.jsxs)(`button`,{type:`button`,onClick:n,className:`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap`,children:[(0,R.jsx)(oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`下載 .ino 檔案`]})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start`,children:[(0,R.jsxs)(`aside`,{className:`lg:col-span-4 rounded-xl border border-slate-200 bg-white p-5 space-y-5`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,R.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`韌體版本與實車微調`}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>t(yt),className:`inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 cursor-pointer`,children:[(0,R.jsx)(Oe,{className:`w-3 h-3`,"aria-hidden":`true`}),`恢復預設`]})]}),(0,R.jsxs)(`div`,{className:`space-y-2 pb-4 border-b border-slate-100`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between text-xs`,children:[(0,R.jsx)(`span`,{className:`font-semibold text-slate-900`,children:`韌體版本選擇`}),(0,R.jsx)(`span`,{className:`font-mono text-blue-700 font-semibold`,children:e.edition===`v2.6.0-ble`?`v2.6.6-BLE`:`v2.5.1 原版`})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>t({...e,edition:`v2.6.0-ble`}),className:`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${e.edition===`v2.6.0-ble`?`bg-white text-blue-700 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`v2.6.6 BLE 連手機`}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>t({...e,edition:`v2.5.1`}),className:`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${e.edition===`v2.5.1`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`v2.5.1 純離線原版`})]})]}),e.edition===`v2.6.0-ble`&&(0,R.jsxs)(`div`,{className:`space-y-2 pb-4 border-b border-slate-100`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between text-xs`,children:[(0,R.jsx)(`label`,{htmlFor:`cfg-ble-pin`,className:`font-semibold text-slate-900`,children:`BLE_PAIRING_PIN 配對碼`}),(0,R.jsx)(`span`,{className:`font-mono text-amber-700 font-semibold`,children:`4–8 位英數`})]}),(0,R.jsx)(`input`,{id:`cfg-ble-pin`,type:`text`,maxLength:8,value:e.pairingPin??`123456`,onChange:n=>t({...e,pairingPin:n.target.value.toUpperCase().replace(/[^A-Z0-9]/g,``)}),placeholder:`123456`,className:`w-full px-3 py-1.5 text-xs font-mono tracking-widest bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`}),(0,R.jsxs)(`p`,{className:`text-[11px] text-slate-500`,children:[`手機連線後須送出相符 `,(0,R.jsx)(`code`,{className:`font-mono`,children:`PIN=`}),` 才傳輸資料；會與 Android App 設定同步。`]})]}),(0,R.jsxs)(`div`,{className:`space-y-2 pb-4 border-b border-slate-100`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between text-xs`,children:[(0,R.jsx)(`span`,{className:`font-semibold text-slate-900`,children:`GYRO_Z_SIGN 方向符號`}),(0,R.jsx)(`span`,{className:`font-mono text-blue-700 font-semibold`,children:e.gyroZSign===1?`1.0`:`-1.0`})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>t({...e,gyroZSign:1}),className:`py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${e.gyroZSign===1?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`1.0`}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>t({...e,gyroZSign:-1}),className:`py-1.5 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${e.gyroZSign===-1?`bg-white text-blue-700 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`-1.0`})]})]}),(0,R.jsxs)(`div`,{className:`space-y-3`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,R.jsx)(`label`,{htmlFor:`cfg-ldr-on`,className:`text-slate-700 font-medium`,children:`光敏開燈門檻（LDR_ON）`}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[`> `,e.ldrOnThreshold]})]}),(0,R.jsx)(`input`,{id:`cfg-ldr-on`,type:`range`,min:2e3,max:3200,step:50,value:e.ldrOnThreshold,onChange:n=>t({...e,ldrOnThreshold:Math.max(e.ldrOffThreshold+200,Number(n.target.value))}),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,R.jsx)(`label`,{htmlFor:`cfg-ldr-off`,className:`text-slate-700 font-medium`,children:`光敏關燈門檻（LDR_OFF）`}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[`< `,e.ldrOffThreshold]})]}),(0,R.jsx)(`input`,{id:`cfg-ldr-off`,type:`range`,min:1e3,max:2200,step:50,value:e.ldrOffThreshold,onChange:n=>t({...e,ldrOffThreshold:Math.min(e.ldrOnThreshold-200,Number(n.target.value))}),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,R.jsx)(`label`,{htmlFor:`cfg-turn-deg`,className:`text-slate-700 font-medium`,children:`轉彎回正自動關燈角度`}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[e.turnCancelDeg.toFixed(0),`°`]})]}),(0,R.jsx)(`input`,{id:`cfg-turn-deg`,type:`range`,min:35,max:80,step:5,value:e.turnCancelDeg,onChange:n=>t({...e,turnCancelDeg:Number(n.target.value)}),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,R.jsx)(`label`,{htmlFor:`cfg-ess`,className:`text-slate-700 font-medium`,children:`ESS 急減速爆閃門檻`}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[e.essDecelMps2.toFixed(1),` m/s²`]})]}),(0,R.jsx)(`input`,{id:`cfg-ess`,type:`range`,min:2,max:5.5,step:.1,value:e.essDecelMps2,onChange:n=>t({...e,essDecelMps2:Number(n.target.value)}),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,R.jsx)(`label`,{htmlFor:`cfg-crash`,className:`text-slate-700 font-medium`,children:`摔車 SOS 偵測傾角`}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[e.crashTiltDeg.toFixed(0),`°`]})]}),(0,R.jsx)(`input`,{id:`cfg-crash`,type:`range`,min:50,max:80,step:1,value:e.crashTiltDeg,onChange:n=>t({...e,crashTiltDeg:Number(n.target.value)}),className:`w-full accent-blue-600 cursor-pointer`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex justify-between text-xs mb-1`,children:[(0,R.jsx)(`label`,{htmlFor:`cfg-idle`,className:`text-slate-700 font-medium`,children:`靜止自動省電深睡時間`}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[e.idleSleepMin,` 分鐘`]})]}),(0,R.jsx)(`input`,{id:`cfg-idle`,type:`range`,min:2,max:15,step:1,value:e.idleSleepMin,onChange:n=>t({...e,idleSleepMin:Number(n.target.value)}),className:`w-full accent-blue-600 cursor-pointer`})]})]})]}),(0,R.jsxs)(`div`,{className:`lg:col-span-8 rounded-xl border border-slate-200 bg-[#0B1120] overflow-hidden`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-mono text-slate-400`,children:[(0,R.jsx)(`span`,{children:e.edition===`v2.6.0-ble`?`esp32_smart_bike_v2_6_4_ble.ino（BLE MTU 128＋防盜不斷線手機開關＋配對碼）`:`esp32_smart_bike_v2_5_1.ino（完整實車原版）`}),(0,R.jsxs)(`span`,{className:`tabular-nums`,children:[o.length,` 行 · GYRO_Z_SIGN / PIN 已標註`]})]}),(0,R.jsx)(`div`,{"data-testid":`firmware-code-viewer`,className:`overflow-x-auto max-h-[680px] overflow-y-auto py-2.5 font-mono text-[11.5px] leading-[1.48]`,children:o.map((e,t)=>{let n=t+1,r=e.includes(`const float GYRO_Z_SIGN`)||e.includes(`const char* BLE_PAIRING_PIN`);return(0,R.jsxs)(`div`,{"data-line-number":n,className:`flex px-4 ${r?`bg-blue-500/25 text-sky-200 font-semibold`:`text-slate-200 hover:bg-slate-800/40`}`,children:[(0,R.jsx)(`span`,{className:`w-10 shrink-0 select-none text-right pr-4 tabular-nums ${r?`text-sky-300`:`text-slate-500`}`,children:n}),(0,R.jsx)(`span`,{className:`whitespace-pre`,children:e||` `})]},n)})})]})]})]})}function ln(){let[e,t]=(0,h.useState)(`gpio-25`),[n,r]=(0,h.useState)(!0),[i,a]=(0,h.useState)(!0),[o,s]=(0,h.useState)(!0),c=tn.filter(e=>e.side===`left`),l=tn.filter(e=>e.side===`right`),u=tn.find(t=>t.id===e)??tn[0],d=e=>e===`5V`?`text-amber-700`:e===`3.3V`?`text-blue-700`:e===`GND`?`text-slate-700`:`text-slate-400`;return(0,R.jsxs)(`div`,{className:`space-y-8`,children:[(0,R.jsxs)(`div`,{className:`pb-5 border-b border-slate-200 space-y-1`,children:[(0,R.jsx)(`p`,{className:`text-xs font-mono text-slate-500`,children:`左側 8P 連排 ＋ 右側 4P（TX0/RX0 留空）＋ 右側 2P · 共正極 +5V / 3.3V 雙電源軌`}),(0,R.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:`v2.5.1 接腳交接圖與共正極供電拓樸`}),(0,R.jsx)(`p`,{className:`text-sm text-slate-600 max-w-3xl`,children:`點擊 ESP32 任一接腳檢視目標模組、杜邦膠殼歸屬與供電電壓提醒；下方互動電源圖可切換太陽能、後輪 RF-300 輪發與總開關流向。`})]}),(0,R.jsxs)(`section`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start`,children:[(0,R.jsxs)(`div`,{className:`lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 mb-5`,children:[(0,R.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`ESP32-WROOM-32 杜邦防呆插頭配置`}),(0,R.jsx)(`span`,{className:`text-xs font-mono text-slate-500`,children:`點選任意腳位檢視詳情`})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-12 gap-4 items-center`,children:[(0,R.jsxs)(`div`,{className:`sm:col-span-5 space-y-1.5`,children:[(0,R.jsx)(`p`,{className:`text-xs font-semibold text-slate-700 mb-2`,children:`左側 8P 連排膠殼（由上往下緊鄰相連）`}),(0,R.jsx)(`div`,{className:`rounded-lg border border-blue-200 bg-blue-50/40 p-2 space-y-1`,children:c.map(e=>{let n=e.id===u.id;return(0,R.jsxs)(`button`,{type:`button`,onClick:()=>t(e.id),className:`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-left text-xs transition-colors cursor-pointer ${n?`bg-blue-600 text-white font-semibold`:`bg-white text-slate-800 hover:bg-slate-100 border border-slate-200/80`}`,children:[(0,R.jsx)(`span`,{className:`truncate`,children:e.shortLabel}),(0,R.jsx)(`span`,{className:`font-mono tabular-nums shrink-0 ${n?`text-blue-100`:`text-slate-500`}`,children:e.gpio})]},e.id)})})]}),(0,R.jsx)(`div`,{className:`sm:col-span-2 flex flex-col items-center justify-center py-3`,children:(0,R.jsxs)(`div`,{className:`w-full max-w-[112px] rounded-xl bg-slate-900 border-2 border-slate-700 p-3 text-center text-slate-200 flex flex-col items-center justify-between min-h-[260px]`,children:[(0,R.jsx)(`div`,{className:`w-full rounded bg-slate-800 border border-slate-600 py-2 px-1`,children:(0,R.jsx)(`div`,{className:`text-[10px] font-mono text-slate-400`,children:`PCB 天線`})}),(0,R.jsxs)(`div`,{className:`my-3 w-full rounded bg-slate-800/90 border border-slate-600 py-4 px-1.5 space-y-1`,children:[(0,R.jsx)(ie,{className:`w-5 h-5 mx-auto text-slate-300`,"aria-hidden":`true`}),(0,R.jsx)(`div`,{className:`text-[10px] font-mono font-semibold text-white`,children:`ESP32`}),(0,R.jsx)(`div`,{className:`text-[9px] font-mono text-slate-400`,children:`WROOM-32`})]}),(0,R.jsxs)(`div`,{className:`space-y-1 text-[9px] font-mono text-slate-400`,children:[(0,R.jsx)(`div`,{children:`VIN ← 5.0V`}),(0,R.jsx)(`div`,{children:`3V3 → 各 3.3V 感測`})]}),(0,R.jsx)(`div`,{className:`mt-2 w-12 h-4 rounded-sm bg-slate-700 border border-slate-500 text-[8px] font-mono leading-4 text-slate-200`,children:`USB`})]})}),(0,R.jsxs)(`div`,{className:`sm:col-span-5 space-y-4`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`p`,{className:`text-xs font-semibold text-slate-700 mb-2`,children:`右側 4P 膠殼（中間 TX0 / RX0 留空）`}),(0,R.jsx)(`div`,{className:`rounded-lg border border-emerald-200 bg-emerald-50/40 p-2 space-y-1`,children:l.slice(0,4).map(e=>{let n=e.id===u.id;return(0,R.jsxs)(`button`,{type:`button`,onClick:()=>t(e.id),className:`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-left text-xs transition-colors cursor-pointer ${n?`bg-blue-600 text-white font-semibold`:e.isEmpty?`bg-slate-100/80 text-slate-400 border border-dashed border-slate-300 hover:bg-slate-100`:`bg-white text-slate-800 hover:bg-slate-100 border border-slate-200/80`}`,children:[(0,R.jsx)(`span`,{className:`font-mono tabular-nums shrink-0 ${n?`text-blue-100`:`text-slate-500`}`,children:e.gpio}),(0,R.jsx)(`span`,{className:`truncate`,children:e.shortLabel})]},e.id)})})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`p`,{className:`text-xs font-semibold text-slate-700 mb-2`,children:`右側 2P 膠殼（緊鄰相連）`}),(0,R.jsx)(`div`,{className:`rounded-lg border border-amber-200 bg-amber-50/40 p-2 space-y-1`,children:l.slice(4).map(e=>{let n=e.id===u.id;return(0,R.jsxs)(`button`,{type:`button`,onClick:()=>t(e.id),className:`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-left text-xs transition-colors cursor-pointer ${n?`bg-blue-600 text-white font-semibold`:`bg-white text-slate-800 hover:bg-slate-100 border border-slate-200/80`}`,children:[(0,R.jsx)(`span`,{className:`font-mono tabular-nums shrink-0 ${n?`text-blue-100`:`text-slate-500`}`,children:e.gpio}),(0,R.jsx)(`span`,{className:`truncate`,children:e.shortLabel})]},e.id)})})]})]})]})]}),(0,R.jsxs)(`div`,{className:`lg:col-span-5 space-y-5`,children:[(0,R.jsxs)(`div`,{"data-testid":`pin-inspector`,className:`rounded-xl border border-slate-200 bg-white p-6 space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex items-baseline justify-between gap-2 pb-3 border-b border-slate-100`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`p`,{className:`text-xs font-mono text-slate-500`,children:u.connector}),(0,R.jsx)(`h3`,{className:`text-xl font-bold font-mono text-slate-900 mt-0.5`,children:u.gpio})]}),(0,R.jsxs)(`div`,{className:`text-right text-xs font-mono`,children:[(0,R.jsx)(`div`,{className:`text-slate-500`,children:u.direction}),(0,R.jsxs)(`div`,{className:`font-semibold ${d(u.voltageRail)}`,children:[`參考電源軌：`,u.voltageRail]})]})]}),(0,R.jsxs)(`div`,{className:`space-y-3 text-sm`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`text-xs text-slate-500`,children:`連接目標`}),(0,R.jsx)(`div`,{className:`font-semibold text-slate-900 mt-0.5`,children:u.target})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`text-xs text-slate-500`,children:`功能與接線備註`}),(0,R.jsx)(`p`,{className:`text-slate-700 leading-relaxed mt-0.5`,children:u.functionNote})]})]}),u.criticalWarning&&(0,R.jsxs)(`div`,{className:`rounded-lg border border-rose-200 bg-rose-50 p-3.5 flex items-start gap-2.5 text-xs text-rose-800`,children:[(0,R.jsx)(C,{className:`w-4 h-4 shrink-0 mt-0.5 text-rose-600`,"aria-hidden":`true`}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`font-semibold`,children:`重要防燒毀警告`}),(0,R.jsx)(`p`,{className:`mt-0.5 leading-relaxed`,children:u.criticalWarning})]})]})]}),(0,R.jsxs)(`div`,{className:`rounded-xl border border-amber-200 bg-amber-50/70 p-5 space-y-2`,children:[(0,R.jsx)(`h3`,{className:`text-sm font-semibold text-amber-950`,children:`燈條接線鐵則：全車「共正極 +5V」，N-MOS 控負極（OUT-）`}),(0,R.jsxs)(`p`,{className:`text-xs text-amber-900/90 leading-relaxed`,children:[`D4184 / LR7843 N-MOS 模組是切斷負極迴路（OUT-）。所有前後方向燈條、尾紅燈、屋頂 6 顆白光照地燈與 5V 蜂鳴器的`,(0,R.jsx)(`strong`,{className:`font-mono`,children:` (+) `}),`正極全部並聯接至升壓板 `,(0,R.jsx)(`strong`,{className:`font-mono`,children:`+5V`}),`；各自負極`,(0,R.jsx)(`strong`,{className:`font-mono`,children:` (-) `}),`再分開接入對應 MOS #1、#2、#3、#4 的 `,(0,R.jsx)(`strong`,{className:`font-mono`,children:`OUT-`}),`。`]})]})]})]}),(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-6 space-y-5`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`全車綠能供電與保護拓樸圖（互動式電流模擬）`}),(0,R.jsx)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:`可切換太陽能、後輪 RF-300 輪發與實體總開關，觀察保護二極體防倒灌與 3.7V → 5.0V / 3.3V 配電路徑。`})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,R.jsxs)(`button`,{type:`button`,"aria-pressed":n,onClick:()=>r(e=>!e),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${n?`bg-emerald-600 text-white border-emerald-600`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-50`}`,children:[(0,R.jsx)(Pe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`太陽能充電：`,n?`供電中`:`遮蔽`]}),(0,R.jsxs)(`button`,{type:`button`,"aria-pressed":i,onClick:()=>a(e=>!e),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${i?`bg-blue-600 text-white border-blue-600`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-50`}`,children:[(0,R.jsx)(Be,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`RF-300 輪發：`,i?`騎乘發電`:`靜止`]}),(0,R.jsxs)(`button`,{type:`button`,"aria-pressed":o,onClick:()=>s(e=>!e),className:`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${o?`bg-slate-900 text-white border-slate-900`:`bg-rose-50 text-rose-700 border-rose-300`}`,children:[(0,R.jsx)(v,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`實體總開關：`,o?`ON 開啟`:`OFF 斷電`]})]})]}),(0,R.jsx)(`div`,{className:`overflow-x-auto rounded-lg border border-slate-200 bg-slate-50/70 p-4`,children:(0,R.jsxs)(`svg`,{viewBox:`0 0 960 350`,className:`w-full min-w-[760px] h-auto select-none`,role:`img`,"aria-label":`ESP32 智慧車燈全車供電與共正極拓樸圖`,children:[(0,R.jsx)(`path`,{d:`M210 62 L335 62 L335 98`,fill:`none`,stroke:n?`#059669`:`#CBD5E1`,strokeWidth:`3`,strokeDasharray:n?`8 4`:void 0,className:n?`animate-dash-flow`:void 0}),(0,R.jsx)(`path`,{d:`M210 148 L242 148`,fill:`none`,stroke:i?`#2563EB`:`#CBD5E1`,strokeWidth:`3`,strokeDasharray:i?`8 4`:void 0,className:i?`animate-dash-flow`:void 0}),(0,R.jsx)(`path`,{d:`M326 148 L355 148`,fill:`none`,stroke:i?`#2563EB`:`#CBD5E1`,strokeWidth:`3`,strokeDasharray:i?`8 4`:void 0,className:i?`animate-dash-flow`:void 0}),(0,R.jsx)(`path`,{d:`M210 242 L335 242 L335 196`,fill:`none`,stroke:`#0F766E`,strokeWidth:`3`}),(0,R.jsx)(`path`,{d:`M525 148 L572 148`,fill:`none`,stroke:`#0F766E`,strokeWidth:`3`}),(0,R.jsx)(`path`,{d:`M652 126 L652 62 L712 62`,fill:`none`,stroke:o?`#10B981`:`#CBD5E1`,strokeWidth:`2.5`,strokeDasharray:o?`6 4`:void 0,className:o?`animate-dash-flow`:void 0}),(0,R.jsx)(`path`,{d:`M686 148 L712 148`,fill:`none`,stroke:o?`#D97706`:`#CBD5E1`,strokeWidth:`3`,strokeDasharray:o?`8 4`:void 0,className:o?`animate-dash-flow`:void 0}),(0,R.jsx)(`path`,{d:`M826 186 L826 220`,fill:`none`,stroke:o?`#D97706`:`#CBD5E1`,strokeWidth:`3`,strokeDasharray:o?`8 4`:void 0,className:o?`animate-dash-flow`:void 0}),(0,R.jsx)(`path`,{d:`M712 278 L545 278`,fill:`none`,stroke:o?`#2563EB`:`#CBD5E1`,strokeWidth:`2.5`,strokeDasharray:o?`6 4`:void 0,className:o?`animate-dash-flow`:void 0}),(0,R.jsxs)(`g`,{transform:`translate(20, 32)`,children:[(0,R.jsx)(`rect`,{width:`190`,height:`60`,rx:`8`,fill:`#FFFFFF`,stroke:n?`#059669`:`#CBD5E1`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`14`,y:`26`,fill:`#0F172A`,fontSize:`12.5`,fontWeight:`600`,children:`屋頂太陽能板`}),(0,R.jsx)(`text`,{x:`14`,y:`45`,fill:`#64748B`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:`接 SOLAR 插座 (4.4–6V)`})]}),(0,R.jsxs)(`g`,{transform:`translate(20, 118)`,children:[(0,R.jsx)(`rect`,{width:`190`,height:`60`,rx:`8`,fill:`#FFFFFF`,stroke:i?`#2563EB`:`#CBD5E1`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`14`,y:`26`,fill:`#0F172A`,fontSize:`12.5`,fontWeight:`600`,children:`後輪 RF-300 瓶蓋輪發`}),(0,R.jsx)(`text`,{x:`14`,y:`45`,fill:`#64748B`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:`白色快接端子 → 保護段`})]}),(0,R.jsxs)(`g`,{transform:`translate(242, 114)`,children:[(0,R.jsx)(`rect`,{width:`84`,height:`68`,rx:`6`,fill:`#EFF6FF`,stroke:`#3B82F6`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`42`,y:`24`,textAnchor:`middle`,fill:`#1E40AF`,fontSize:`10.5`,fontWeight:`600`,fontFamily:`IBM Plex Mono, monospace`,children:`1N5819`}),(0,R.jsx)(`text`,{x:`42`,y:`39`,textAnchor:`middle`,fill:`#1E3A8A`,fontSize:`9.5`,children:`防太陽能倒灌`}),(0,R.jsx)(`text`,{x:`42`,y:`57`,textAnchor:`middle`,fill:`#1D4ED8`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:`並 5.6V 稽納`})]}),(0,R.jsxs)(`g`,{transform:`translate(20, 212)`,children:[(0,R.jsx)(`rect`,{width:`190`,height:`60`,rx:`8`,fill:`#FFFFFF`,stroke:`#0F766E`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`14`,y:`26`,fill:`#0F172A`,fontSize:`12.5`,fontWeight:`600`,children:`NCR18650B (3400mAh)`}),(0,R.jsx)(`text`,{x:`14`,y:`45`,fill:`#64748B`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:`BATT IN · 魔鬼氈防震`})]}),(0,R.jsxs)(`g`,{transform:`translate(355, 98)`,children:[(0,R.jsx)(`rect`,{width:`170`,height:`98`,rx:`8`,fill:`#0F172A`,stroke:`#334155`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`85`,y:`30`,textAnchor:`middle`,fill:`#F8FAFC`,fontSize:`13`,fontWeight:`600`,children:`Solar Charger v1.0`}),(0,R.jsx)(`text`,{x:`85`,y:`50`,textAnchor:`middle`,fill:`#94A3B8`,fontSize:`10`,fontFamily:`IBM Plex Mono, monospace`,children:`SOLAR 旁 +/- 並接輪發`}),(0,R.jsx)(`text`,{x:`85`,y:`74`,textAnchor:`middle`,fill:`#34D399`,fontSize:`11`,fontFamily:`IBM Plex Mono, monospace`,children:`SYS OUT: 3.7V`})]}),(0,R.jsxs)(`g`,{transform:`translate(572, 122)`,children:[(0,R.jsx)(`rect`,{width:`114`,height:`52`,rx:`8`,fill:o?`#FFFFFF`:`#FFF1F2`,stroke:o?`#0F172A`:`#E11D48`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`57`,y:`24`,textAnchor:`middle`,fill:`#0F172A`,fontSize:`11.5`,fontWeight:`600`,children:`實體撥動總開關`}),(0,R.jsx)(`text`,{x:`57`,y:`41`,textAnchor:`middle`,fill:o?`#059669`:`#BE123C`,fontSize:`10`,fontFamily:`IBM Plex Mono, monospace`,children:o?`CLOSED (ON)`:`OPEN (OFF)`})]}),(0,R.jsxs)(`g`,{transform:`translate(712, 32)`,children:[(0,R.jsx)(`rect`,{width:`228`,height:`60`,rx:`8`,fill:`#FFFFFF`,stroke:o?`#10B981`:`#CBD5E1`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`14`,y:`26`,fill:`#0F172A`,fontSize:`12.5`,fontWeight:`600`,children:`屋頂 4 格鋰電電量顯示表`}),(0,R.jsx)(`text`,{x:`14`,y:`45`,fill:`#64748B`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:`接總開關後端 (3.7V 直讀)`})]}),(0,R.jsxs)(`g`,{transform:`translate(712, 114)`,children:[(0,R.jsx)(`rect`,{width:`228`,height:`72`,rx:`8`,fill:`#FFFBEB`,stroke:o?`#D97706`:`#CBD5E1`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`14`,y:`26`,fill:`#78350F`,fontSize:`12.5`,fontWeight:`600`,children:`3.7V → 5.0V 定壓升壓板`}),(0,R.jsx)(`text`,{x:`14`,y:`45`,fill:`#92400E`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:`1.5A–2A · MT3608 必先調 5.0V`}),(0,R.jsx)(`text`,{x:`14`,y:`61`,fill:`#B45309`,fontSize:`10`,fontFamily:`IBM Plex Mono, monospace`,children:`全車共用 GND 參考地`})]}),(0,R.jsxs)(`g`,{transform:`translate(712, 220)`,children:[(0,R.jsx)(`rect`,{width:`228`,height:`106`,rx:`8`,fill:`#FFFFFF`,stroke:o?`#D97706`:`#CBD5E1`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`14`,y:`24`,fill:`#0F172A`,fontSize:`12.5`,fontWeight:`600`,children:`+5V 共正極匯流排`}),(0,R.jsx)(`text`,{x:`14`,y:`44`,fill:`#334155`,fontSize:`10.5`,children:`• ESP32 [VIN] 主板供電`}),(0,R.jsx)(`text`,{x:`14`,y:`62`,fill:`#334155`,fontSize:`10.5`,children:`• MOS #1~#4 [DC+]（燈條與 5V 蜂鳴器）`}),(0,R.jsx)(`text`,{x:`14`,y:`80`,fill:`#334155`,fontSize:`10.5`,children:`• 前後方向燈 / 尾紅 / 白光 / 蜂鳴 (+)`}),(0,R.jsx)(`text`,{x:`14`,y:`96`,fill:`#B45309`,fontSize:`10`,fontFamily:`IBM Plex Mono, monospace`,children:`各負載 (-) 分別進 MOS #1~#4 OUT-`})]}),(0,R.jsxs)(`g`,{transform:`translate(242, 236)`,children:[(0,R.jsx)(`rect`,{width:`303`,height:`90`,rx:`8`,fill:`#EFF6FF`,stroke:o?`#2563EB`:`#CBD5E1`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`14`,y:`24`,fill:`#1E3A8A`,fontSize:`12.5`,fontWeight:`600`,children:`ESP32 [3V3] 專用低壓電源軌`}),(0,R.jsx)(`text`,{x:`14`,y:`44`,fill:`#1E40AF`,fontSize:`10.5`,children:`• MPU6050 [VCC] ＋ 4 針光敏 [VCC]`}),(0,R.jsx)(`text`,{x:`14`,y:`62`,fill:`#1E40AF`,fontSize:`10.5`,children:`• 左右 3144 霍爾模組 [VCC]`}),(0,R.jsx)(`text`,{x:`14`,y:`80`,fill:`#0F766E`,fontSize:`10.5`,fontWeight:`600`,children:`• 專供低壓感測器，大電流負載全由 +5V 獨立供應`})]})]})})]}),(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white overflow-hidden`,children:[(0,R.jsx)(`div`,{className:`px-6 py-4 border-b border-slate-200`,children:(0,R.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`v2.5.1 完整接腳交接總表`})}),(0,R.jsx)(`div`,{className:`overflow-x-auto`,children:(0,R.jsxs)(`table`,{className:`w-full text-left border-collapse text-xs sm:text-sm`,children:[(0,R.jsx)(`thead`,{children:(0,R.jsxs)(`tr`,{className:`bg-slate-50 border-b border-slate-200 text-slate-500 font-medium`,children:[(0,R.jsx)(`th`,{className:`py-3 px-4 whitespace-nowrap`,children:`杜邦膠殼`}),(0,R.jsx)(`th`,{className:`py-3 px-4 whitespace-nowrap`,children:`ESP32 腳位`}),(0,R.jsx)(`th`,{className:`py-3 px-4 whitespace-nowrap`,children:`連接目標`}),(0,R.jsx)(`th`,{className:`py-3 px-4 whitespace-nowrap`,children:`電源軌`}),(0,R.jsx)(`th`,{className:`py-3 px-4`,children:`功能備註`})]})}),(0,R.jsx)(`tbody`,{className:`divide-y divide-slate-100`,children:tn.map(e=>{let n=e.id===u.id;return(0,R.jsxs)(`tr`,{onClick:()=>t(e.id),className:`transition-colors cursor-pointer ${n?`bg-blue-50/70`:`hover:bg-slate-50`}`,children:[(0,R.jsx)(`td`,{className:`py-3 px-4 text-slate-600 whitespace-nowrap font-mono text-xs`,children:e.connector}),(0,R.jsx)(`td`,{className:`py-3 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap tabular-nums`,children:e.gpio}),(0,R.jsx)(`td`,{className:`py-3 px-4 font-medium text-slate-800 whitespace-nowrap`,children:e.target}),(0,R.jsx)(`td`,{className:`py-3 px-4 font-mono font-semibold whitespace-nowrap ${d(e.voltageRail)}`,children:e.voltageRail}),(0,R.jsxs)(`td`,{className:`py-3 px-4 text-slate-600 leading-relaxed`,children:[e.functionNote,e.criticalWarning&&(0,R.jsxs)(`span`,{className:`block text-rose-700 font-medium mt-0.5`,children:[`提醒：`,e.criticalWarning]})]})]},e.id)})})]})})]})]})}var un={BOOT_CALIBRATING:{label:`開機靜止校準 (1s)`,glyph:`◐`,colorClass:`text-sky-300`},BOOT_WELCOME:{label:`迎賓自檢掃描中`,glyph:`◈`,colorClass:`text-sky-300`},RIDING:{label:`正常騎乘待命`,glyph:`●`,colorClass:`text-emerald-400`},THEFT_ARMING:{label:`防盜倒數 3 秒`,glyph:`▲`,colorClass:`text-amber-300`},THEFT_SLEEP:{label:`防盜警戒中（BLE 不斷線 · 尾燈 5s 閃）`,glyph:`■`,colorClass:`text-amber-400`},THEFT_GRACE:{label:`動車警示！3 秒解鎖緩衝`,glyph:`▲`,colorClass:`text-rose-300`},THEFT_ALARM:{label:`防盜全車爆閃狂叫 (15s)`,glyph:`✖`,colorClass:`text-rose-400`},IDLE_SLEEP:{label:`靜止 5 分鐘省電深睡（關 BLE · 關尾燈）`,glyph:`■`,colorClass:`text-slate-300`},CRASH_SOS:{label:`摔車摩斯 SOS 求救`,glyph:`✖`,colorClass:`text-rose-400`}},dn={AUTO:`AUTO 光敏自動`,MANUAL_ON:`手動強制開 30%`,MANUAL_OFF:`手動強制關`};function fn({state:e,sensors:t}){let{outputs:n}=e,r=un[e.systemState],i=e.systemState===`IDLE_SLEEP`,a=e.systemState===`THEFT_SLEEP`,o=n.tailRedPercent/100,s=n.whitePuddlePercent/100,c=Math.min(1,Math.max(0,(t.ldrAdc-800)/2800)),l=c>.55?`#090F1D`:c>.25?`#121C30`:`#1E293B`,u=Math.min(78,Math.max(0,t.tiltDeg));return(0,R.jsxs)(`div`,{"data-testid":`bike-optical-stage`,"data-system-state":e.systemState,"data-tail-percent":n.tailRedPercent,className:`rounded-xl border border-slate-200 bg-white overflow-hidden`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 bg-[#0F172A] border-b border-slate-800 text-xs`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,R.jsxs)(`span`,{className:`font-semibold ${r.colorClass}`,children:[r.glyph,` `,r.label]}),(0,R.jsx)(`span`,{className:`text-slate-600`,"aria-hidden":`true`,children:`·`}),(0,R.jsx)(`span`,{className:`text-slate-300`,children:dn[e.tailMode]}),e.outputs.essActive&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`span`,{className:`text-slate-600`,"aria-hidden":`true`,children:`·`}),(0,R.jsx)(`span`,{className:`font-semibold text-rose-400`,children:`ESS 急煞高頻爆閃`})]}),e.systemState===`CRASH_SOS`&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`span`,{className:`text-slate-600`,"aria-hidden":`true`,children:`·`}),(0,R.jsxs)(`span`,{className:`font-mono font-semibold text-rose-300`,children:[`SOS ··· --- ··· `,n.sosSymbol?`[${n.sosSymbol}]`:``]})]})]}),(0,R.jsxs)(`div`,{className:`flex items-center gap-4 font-mono tabular-nums text-slate-400`,children:[(0,R.jsxs)(`span`,{children:[`LDR `,t.ldrAdc]}),(0,R.jsxs)(`span`,{children:[`傾角 `,t.tiltDeg.toFixed(0),`°`]}),(0,R.jsxs)(`span`,{children:[`GYRO_Z `,t.gyroZSign===1?`+1.0`:`-1.0`]})]})]}),(0,R.jsxs)(`div`,{className:`relative px-4 py-4 transition-colors duration-300 space-y-3.5`,style:{backgroundColor:l},children:[(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-700/70 bg-slate-950/55 p-4`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mb-2`,children:[(0,R.jsx)(`span`,{className:`font-medium text-slate-200`,children:`車尾綠能小木屋燈組（座墊鐵弓後視圖）`}),(0,R.jsx)(`span`,{className:`font-mono tabular-nums whitespace-nowrap`,children:i?`Deep Sleep · BLE 關 / 尾燈關 (<15 μA)`:a?n.tailRedPercent>0?`防盜警示閃燈 · MOS #3 ${n.tailRedPercent}%`:`防盜警戒 · BLE 連線中 (每 5s 閃 10%)`:`MOS #3 PWM ${n.tailRedPercent}%`})]}),(0,R.jsxs)(`svg`,{viewBox:`0 0 560 280`,className:`w-full h-auto max-h-[260px] mx-auto select-none`,role:`img`,"aria-label":`車尾綠能小木屋燈組即時模擬視圖`,children:[(0,R.jsxs)(`defs`,{children:[(0,R.jsxs)(`radialGradient`,{id:`puddleBeam`,cx:`50%`,cy:`0%`,r:`90%`,children:[(0,R.jsx)(`stop`,{offset:`0%`,stopColor:`#F8FAFC`,stopOpacity:.62*s}),(0,R.jsx)(`stop`,{offset:`55%`,stopColor:`#E2E8F0`,stopOpacity:.22*s}),(0,R.jsx)(`stop`,{offset:`100%`,stopColor:`#94A3B8`,stopOpacity:`0`})]}),(0,R.jsxs)(`radialGradient`,{id:`redTailGlow`,cx:`50%`,cy:`50%`,r:`55%`,children:[(0,R.jsx)(`stop`,{offset:`0%`,stopColor:`#EF4444`,stopOpacity:.8*o}),(0,R.jsx)(`stop`,{offset:`100%`,stopColor:`#EF4444`,stopOpacity:`0`})]}),(0,R.jsxs)(`radialGradient`,{id:`amberGlow`,cx:`50%`,cy:`50%`,r:`55%`,children:[(0,R.jsx)(`stop`,{offset:`0%`,stopColor:`#F59E0B`,stopOpacity:`0.85`}),(0,R.jsx)(`stop`,{offset:`100%`,stopColor:`#F59E0B`,stopOpacity:`0`})]})]}),(0,R.jsx)(`line`,{x1:`20`,y1:`212`,x2:`540`,y2:`212`,stroke:`#334155`,strokeWidth:`1`,strokeDasharray:`4 4`}),(0,R.jsx)(`rect`,{x:`20`,y:`212`,width:`520`,height:`60`,rx:`4`,fill:`#0F172A`,opacity:`0.85`}),(0,R.jsxs)(`g`,{transform:`rotate(${u}, 280, 212)`,style:{transition:`transform 180ms cubic-bezier(0.16, 1, 0.3, 1)`},children:[s>0&&(0,R.jsx)(`polygon`,{points:`220,145 340,145 430,264 130,264`,fill:`url(#puddleBeam)`}),(0,R.jsx)(`rect`,{x:`270`,y:`145`,width:`20`,height:`104`,rx:`10`,fill:`#1E293B`,stroke:`#475569`,strokeWidth:`1.5`}),(0,R.jsx)(`line`,{x1:`252`,y1:`51`,x2:`252`,y2:`83`,stroke:`#64748B`,strokeWidth:`4`,strokeLinecap:`round`}),(0,R.jsx)(`line`,{x1:`308`,y1:`51`,x2:`308`,y2:`83`,stroke:`#64748B`,strokeWidth:`4`,strokeLinecap:`round`}),(0,R.jsx)(`path`,{d:`M210 43 Q280 25 350 43 L340 57 Q280 47 220 57 Z`,fill:`#1E293B`,stroke:`#475569`,strokeWidth:`1.5`}),(0,R.jsx)(`rect`,{x:`172`,y:`65`,width:`216`,height:`82`,rx:`8`,fill:`#1E293B`,stroke:`#475569`,strokeWidth:`1.5`}),(0,R.jsx)(`rect`,{x:`184`,y:`71`,width:`140`,height:`16`,rx:`3`,fill:`#0F172A`,stroke:`#38BDF8`,strokeOpacity:`0.45`,strokeWidth:`1`}),[0,1,2,3,4,5].map(e=>(0,R.jsx)(`line`,{x1:206+e*20,y1:`71`,x2:206+e*20,y2:`87`,stroke:`#38BDF8`,strokeOpacity:`0.28`,strokeWidth:`1`},e)),(0,R.jsx)(`text`,{x:`190`,y:`82`,fill:`#94A3B8`,fontSize:`8.5`,fontFamily:`IBM Plex Mono, monospace`,children:`SOLAR 5V · NCR18650B`}),(0,R.jsxs)(`g`,{transform:`translate(332, 72)`,children:[(0,R.jsx)(`rect`,{x:`0`,y:`0`,width:`44`,height:`14`,rx:`2`,fill:`#0F172A`,stroke:`#475569`,strokeWidth:`1`}),[0,1,2,3].map(e=>(0,R.jsx)(`rect`,{x:4+e*9.5,y:`3`,width:`7`,height:`8`,rx:`1`,fill:e<3?`#10B981`:`#34D399`,opacity:i?.25:.9},e))]}),n.leftYellow&&(0,R.jsx)(`ellipse`,{cx:`145`,cy:`109`,rx:`68`,ry:`30`,fill:`url(#amberGlow)`}),(0,R.jsx)(`rect`,{x:`78`,y:`96`,width:`108`,height:`26`,rx:`5`,fill:`#0F172A`,stroke:`#475569`,strokeWidth:`1`}),[0,1,2,3,4,5].map(e=>(0,R.jsx)(`circle`,{cx:91+e*16.4,cy:`109`,r:`5.2`,fill:n.leftYellow?`#FBBF24`:`#334155`,stroke:n.leftYellow?`#FEF3C7`:`#475569`,strokeWidth:`1`},e)),(0,R.jsx)(`text`,{x:`78`,y:`135`,fill:`#94A3B8`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:`左後 6 顆 (MOS #1)`}),o>0&&(0,R.jsx)(`ellipse`,{cx:`280`,cy:`109`,rx:`74`,ry:`32`,fill:`url(#redTailGlow)`}),(0,R.jsx)(`rect`,{x:`200`,y:`95`,width:`160`,height:`28`,rx:`5`,fill:`#0F172A`,stroke:`#475569`,strokeWidth:`1`}),[0,1,2,3,4,5,6,7].map(e=>(0,R.jsx)(`rect`,{x:210+e*18,y:`102`,width:`12`,height:`14`,rx:`2.5`,fill:o>0?`#EF4444`:`#334155`,fillOpacity:o>0?.35+o*.65:1,stroke:o>=.9?`#FCA5A5`:`#475569`,strokeWidth:`0.9`},e)),n.rightYellow&&(0,R.jsx)(`ellipse`,{cx:`415`,cy:`109`,rx:`68`,ry:`30`,fill:`url(#amberGlow)`}),(0,R.jsx)(`rect`,{x:`374`,y:`96`,width:`108`,height:`26`,rx:`5`,fill:`#0F172A`,stroke:`#475569`,strokeWidth:`1`}),[0,1,2,3,4,5].map(e=>(0,R.jsx)(`circle`,{cx:387+e*16.4,cy:`109`,r:`5.2`,fill:n.rightYellow?`#FBBF24`:`#334155`,stroke:n.rightYellow?`#FEF3C7`:`#475569`,strokeWidth:`1`},e)),(0,R.jsx)(`text`,{x:`380`,y:`135`,fill:`#94A3B8`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:`右後 6 顆 (MOS #2)`}),(0,R.jsx)(`rect`,{x:`212`,y:`133`,width:`136`,height:`13`,rx:`3`,fill:`#0F172A`,stroke:`#94A3B8`,strokeOpacity:`0.6`,strokeWidth:`1`}),[0,1,2,3,4,5].map(e=>(0,R.jsx)(`rect`,{x:224+e*20,y:`136`,width:`12`,height:`7`,rx:`1.5`,fill:s>0?`#FFFFFF`:`#475569`,fillOpacity:s>0?.35+s*.65:1},e))]}),(0,R.jsx)(`text`,{x:`280`,y:`262`,textAnchor:`middle`,fill:s>0?`#E2E8F0`:`#64748B`,fontSize:`10.5`,fontFamily:`IBM Plex Mono, monospace`,children:s>0?`底部透明擋泥窗 · 6 顆 5050 白光照地燈 ${n.whitePuddlePercent}% 照明中`:`底部透明擋泥窗 · 6 顆 5050 白光照地燈（與尾燈並聯 MOS #3）`})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch`,children:[(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-700/70 bg-slate-950/55 p-3.5 flex flex-col justify-between`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-xs text-slate-400 mb-2`,children:[(0,R.jsx)(`span`,{className:`font-medium text-slate-200 whitespace-nowrap`,children:`龍頭前燈與霍爾煞車`}),(0,R.jsx)(`span`,{className:`font-mono text-[11px] whitespace-nowrap`,children:`左/右前各 1 顆`})]}),(0,R.jsxs)(`svg`,{viewBox:`0 0 260 92`,className:`w-full h-auto select-none`,role:`img`,"aria-label":`龍頭前方向燈與煞車霍爾狀態`,children:[(0,R.jsx)(`path`,{d:`M28 46 Q130 34 232 46`,fill:`none`,stroke:`#64748B`,strokeWidth:`8`,strokeLinecap:`round`}),(0,R.jsx)(`rect`,{x:`122`,y:`34`,width:`16`,height:`26`,rx:`4`,fill:`#334155`,stroke:`#64748B`,strokeWidth:`1`}),(0,R.jsx)(`circle`,{cx:`52`,cy:`36`,r:`10`,fill:n.leftYellow?`#FBBF24`:`#1E293B`,stroke:n.leftYellow?`#FEF3C7`:`#475569`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`52`,y:`18`,textAnchor:`middle`,fill:`#CBD5E1`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:`左前 1 顆`}),(0,R.jsx)(`circle`,{cx:`208`,cy:`36`,r:`10`,fill:n.rightYellow?`#FBBF24`:`#1E293B`,stroke:n.rightYellow?`#FEF3C7`:`#475569`,strokeWidth:`1.5`}),(0,R.jsx)(`text`,{x:`208`,y:`18`,textAnchor:`middle`,fill:`#CBD5E1`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:`右前 1 顆`}),(0,R.jsx)(`rect`,{x:`22`,y:`62`,width:`96`,height:`22`,rx:`4`,fill:t.leftBrake?`#7F1D1D`:`#0F172A`,stroke:t.leftBrake?`#EF4444`:`#334155`,strokeWidth:`1`}),(0,R.jsxs)(`text`,{x:`70`,y:`76`,textAnchor:`middle`,fill:t.leftBrake?`#FECACA`:`#94A3B8`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:[`左煞 3144: `,t.leftBrake?`LOW 亮`:`HIGH`]}),(0,R.jsx)(`rect`,{x:`142`,y:`62`,width:`96`,height:`22`,rx:`4`,fill:t.rightBrake?`#7F1D1D`:`#0F172A`,stroke:t.rightBrake?`#EF4444`:`#334155`,strokeWidth:`1`}),(0,R.jsxs)(`text`,{x:`190`,y:`76`,textAnchor:`middle`,fill:t.rightBrake?`#FECACA`:`#94A3B8`,fontSize:`9.5`,fontFamily:`IBM Plex Mono, monospace`,children:[`右煞 3144: `,t.rightBrake?`LOW 亮`:`HIGH`]})]})]}),(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-700/70 bg-slate-950/55 p-3.5 flex flex-col justify-between`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-xs text-slate-400 mb-2`,children:[(0,R.jsx)(`span`,{className:`font-medium text-slate-200 whitespace-nowrap`,children:`4 通道 MOS 控負極即時狀態`}),(0,R.jsx)(`span`,{className:`font-mono text-[11px] whitespace-nowrap`,children:`+5V 共正`})]}),(0,R.jsxs)(`div`,{className:`space-y-2 font-mono text-xs tabular-nums`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2 py-1 border-b border-slate-800/80`,children:[(0,R.jsx)(`span`,{className:`text-slate-300 whitespace-nowrap`,children:`MOS #1 · GPIO 26 (5V)`}),(0,R.jsx)(`span`,{className:`whitespace-nowrap ${n.leftYellow?`text-amber-300 font-semibold`:`text-slate-500`}`,children:n.leftYellow?`ON 導通`:`OFF`})]}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2 py-1 border-b border-slate-800/80`,children:[(0,R.jsx)(`span`,{className:`text-slate-300 whitespace-nowrap`,children:`MOS #2 · GPIO 27 (5V)`}),(0,R.jsx)(`span`,{className:`whitespace-nowrap ${n.rightYellow?`text-amber-300 font-semibold`:`text-slate-500`}`,children:n.rightYellow?`ON 導通`:`OFF`})]}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2 py-1 border-b border-slate-800/80`,children:[(0,R.jsx)(`span`,{className:`text-slate-300 whitespace-nowrap`,children:`MOS #3 · GPIO 18 (5V)`}),(0,R.jsx)(`span`,{className:`whitespace-nowrap ${n.tailRedPercent>0?`text-rose-300 font-semibold`:`text-slate-500`}`,children:n.tailRedPercent>0?`PWM ${n.tailRedPercent}%`:`OFF 0%`})]}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2 py-1`,children:[(0,R.jsx)(`span`,{className:`text-slate-300 whitespace-nowrap`,children:`MOS #4 · GPIO 25 (5V)`}),(0,R.jsx)(`span`,{className:`whitespace-nowrap ${n.buzzerOn?`text-sky-300 font-semibold`:`text-slate-500`}`,children:n.buzzerOn?`BEEP 發聲`:`靜音`})]})]})]})]})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-slate-50 border-t border-slate-200 text-xs`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-2 text-slate-700 font-medium`,children:[(0,R.jsx)(`span`,{className:`text-slate-400`,children:`目前動作：`}),(0,R.jsx)(`span`,{"data-testid":`last-action-label`,children:e.lastActionLabel})]}),(0,R.jsx)(`div`,{className:`flex items-center gap-4 font-mono tabular-nums text-slate-500`,children:e.turnSignal===`LEFT`||e.turnSignal===`RIGHT`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`span`,{children:[`累積轉向 `,e.turnAccumulatedYawDeg.toFixed(0),`° / 55°`]}),(0,R.jsxs)(`span`,{children:[`保底倒數 `,Math.max(0,Math.ceil((12e4-e.turnElapsedMs)/1e3)),`s`]})]}):(0,R.jsxs)(`span`,{children:[`靜止計時 `,Math.floor(e.idleElapsedMs/1e3),`s / 300s`]})})]})]})}function pn({gyroZSign:e,onGyroZSignChange:t,sensors:n,setSensors:r,bikeState:i,setBikeState:a,bleConnected:o,onToggleBleConnected:s,esp32Pin:c,appPin:l,onEsp32PinChange:u,onSyncPinsToApp:d,onOpenAndroidApp:f}){let[p,m]=(0,h.useState)(!1),[g,_]=(0,h.useState)(`NONE`),v=(0,h.useRef)(n);v.current=n;let y=We(c),S=Ge(y,l),ee=i.systemState===`IDLE_SLEEP`,C=o&&S,w=i.systemState===`THEFT_ARMING`||i.systemState===`THEFT_SLEEP`||i.systemState===`THEFT_GRACE`||i.systemState===`THEFT_ALARM`,T=i.systemState===`THEFT_ALARM`;(0,h.useEffect)(()=>{I.setBuzzerState(!T&&i.outputs.buzzerOn)},[i.outputs.buzzerOn,T]),(0,h.useEffect)(()=>{At.setMuted(!p),At.setActive(p&&T)},[p,T]),(0,h.useEffect)(()=>()=>{I.setBuzzerState(!1),At.setActive(!1)},[]);let E=()=>{let e=!p;m(e),I.setMuted(!e),At.setMuted(!e)},D=e=>{a(t=>_t(t,e,v.current))},te=e=>{_(e),a(t=>t.systemState===`RIDING`&&t.turnSignal!==e?_t(t,{type:e===`LEFT`?`LEFT_SHORT`:`RIGHT_SHORT`},v.current):t);let t=e===`LEFT`?45:-45;r(e=>({...e,isMoving:!0,yawRateDegPerSec:t})),window.setTimeout(()=>{r(e=>({...e,yawRateDegPerSec:0})),_(`NONE`)},1450)},ie=()=>{let e={...v.current,tiltDeg:72,isMoving:!1};r(e),a(t=>_t(t.systemState===`RIDING`?t:ht(!0),{type:`FAST_FORWARD_MS`,ms:5100},e))},ae=()=>{let e={...v.current,tiltDeg:0,isMoving:!0};r(e),a(t=>vt(t,e,100))},oe=n.ldrAdc>M.LDR_ON_THRESHOLD?`天黑 (>2400 開啟)`:n.ldrAdc<M.LDR_OFF_THRESHOLD?`白天 (<1800 關閉)`:`遲滯緩衝區 (1800~2400 維持原狀)`;return(0,R.jsxs)(`div`,{className:`space-y-8`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200`,children:[(0,R.jsxs)(`div`,{className:`space-y-1 max-w-2xl`,children:[(0,R.jsx)(`p`,{className:`text-xs font-mono text-slate-500`,children:`ESP32-WROOM-32 · v2.6.6-BLE · MTU 128 · 配對碼驗證 · 防盜不斷線 · MPU6050 · 4 通道 5V N-MOS`}),(0,R.jsx)(`h1`,{className:`text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`,children:`v2.6.6 智慧車燈實機模擬台`}),(0,R.jsx)(`p`,{className:`text-sm text-slate-600`,children:`與「安卓懸浮 App」即時連動模擬：需與 App 輸入相同 BLE 配對碼才會傳輸資料；防盜警戒保持 BLE 連線且尾燈每 5 秒閃一下，超過 5 分鐘靜止休眠則自動關閉 BLE 與尾燈。`})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5`,children:[(0,R.jsxs)(`button`,{type:`button`,onClick:()=>D({type:`REBOOT`}),className:`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer`,children:[(0,R.jsx)(Oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`重新開機／迎賓自檢`]}),(0,R.jsxs)(`button`,{type:`button`,onClick:E,"aria-pressed":p,className:`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${p?`bg-blue-600 text-white border-blue-600 hover:bg-blue-700`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-50`}`,children:[p?(0,R.jsx)(Le,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,R.jsx)(Re,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),p?`蜂鳴器音效：開`:`開啟 5V 蜂鳴器音效`]})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start`,children:[(0,R.jsxs)(`div`,{className:`lg:col-span-7 space-y-6`,children:[(0,R.jsx)(fn,{state:i,sensors:n}),(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between mb-3`,children:[(0,R.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`即時狀態機事件紀錄`}),(0,R.jsxs)(`span`,{className:`text-xs font-mono tabular-nums text-slate-500`,children:[`運行時間 `,(i.simTimeMs/1e3).toFixed(1),`s`]})]}),(0,R.jsx)(`ul`,{className:`divide-y divide-slate-100 max-h-52 overflow-y-auto text-xs`,children:i.events.map(e=>(0,R.jsxs)(`li`,{className:`py-2 flex items-baseline gap-3`,children:[(0,R.jsxs)(`span`,{className:`font-mono tabular-nums text-slate-400 shrink-0 w-12`,children:[e.timeSec.toFixed(1),`s`]}),(0,R.jsx)(`span`,{className:e.tone===`alert`?`text-rose-700 font-medium`:e.tone===`warn`?`text-amber-700 font-medium`:e.tone===`success`?`text-emerald-700 font-medium`:`text-slate-700`,children:e.message})]},e.id))})]})]}),(0,R.jsxs)(`div`,{className:`lg:col-span-5 space-y-5`,children:[(0,R.jsxs)(`section`,{"data-testid":`sim-ble-pairing-card`,"data-ble-paired":C?`1`:`0`,className:`rounded-xl border border-slate-200 bg-white p-5 space-y-3.5`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,R.jsx)(fe,{className:`w-4 h-4 text-amber-600`,"aria-hidden":`true`}),(0,R.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`BLE 配對碼與安卓 App 聯動`})]}),(0,R.jsxs)(`button`,{type:`button`,"aria-pressed":o,disabled:ee,onClick:s,className:`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer ${o?`bg-blue-600 text-white border-blue-600`:`bg-slate-100 text-slate-600 border-slate-300`}`,children:[o?(0,R.jsx)(x,{className:`w-3 h-3`,"aria-hidden":`true`}):(0,R.jsx)(b,{className:`w-3 h-3`,"aria-hidden":`true`}),ee?`休眠已關 BLE`:o?`BLE 已連線`:`BLE 已斷線`]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-2.5`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`label`,{htmlFor:`sim-esp32-pin`,className:`block text-[11px] font-medium text-slate-600 mb-1`,children:`ESP32 車燈端配對碼`}),(0,R.jsx)(`input`,{id:`sim-esp32-pin`,"data-testid":`sim-esp32-pin-input`,type:`text`,maxLength:8,value:c,onChange:e=>u(e.target.value),placeholder:`123456`,className:`w-full px-2.5 py-1.5 text-xs font-mono tracking-widest bg-amber-50/70 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`block text-[11px] font-medium text-slate-600 mb-1`,children:`安卓 App 端配對碼`}),(0,R.jsxs)(`div`,{"data-testid":`sim-app-pin-display`,className:`px-2.5 py-1.5 text-xs font-mono tracking-widest rounded-lg border flex items-center justify-between ${S?`bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold`:`bg-rose-50 border-rose-200 text-rose-800 font-semibold`}`,children:[(0,R.jsx)(`span`,{children:l||`(空白)`}),(0,R.jsx)(`span`,{className:`text-[10px] font-sans`,children:S?`吻合`:`不符`})]})]})]}),(0,R.jsx)(`div`,{"data-testid":`sim-ble-pairing-status`,className:`rounded-lg px-3 py-2 text-xs font-medium border ${o?S?`bg-emerald-50 border-emerald-200 text-emerald-900`:`bg-amber-50 border-amber-300 text-amber-950`:`bg-slate-50 border-slate-200 text-slate-600`}`,children:ee?`○ 靜止滿 5 分鐘省電深睡：已自動關閉 BLE 射頻與尾燈（牽車觸發 GPIO 34 中斷即秒醒重連）。`:o?S?`● 配對碼驗證通過（${y}）：車燈與安卓 App 即時雙向聯動模擬中。`:`◐ 僅維持 BLE 連線，配對碼不符（車燈 ${c||`空`} ≠ App ${l||`空`}）：不傳資料、無法與 App 聯動模擬。`:`○ BLE 已斷線：目前僅本機燈組運作，未連線至手機 App。`}),(0,R.jsxs)(`div`,{"data-testid":`sim-ble-packet-preview`,className:`rounded-lg bg-slate-900 text-slate-200 px-3 py-2 font-mono text-[10.5px] break-all`,children:[(0,R.jsx)(`span`,{className:`text-slate-400`,children:`ESP32 → App：`}),(0,R.jsx)(`span`,{className:C?`text-sky-300`:`text-amber-300`,children:ee?`(5 分鐘省電深睡：BLE 與尾燈已關閉)`:o?S?nt(i,n,86):`(配對碼不符：0 B/s 不傳任何資料)`:`(BLE 斷線待機)`})]}),(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,R.jsxs)(`button`,{type:`button`,"data-testid":`sim-open-android-btn`,onClick:f,className:`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer`,children:[(0,R.jsx)(Ne,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`切換安卓 App 檢視聯動`]}),!S&&(0,R.jsx)(`button`,{type:`button`,"data-testid":`sim-sync-pin-btn`,onClick:d,className:`px-3 py-1.5 text-xs font-semibold text-amber-900 bg-amber-100 border border-amber-300 rounded-lg hover:bg-amber-200 transition-colors cursor-pointer`,children:`同步給 App`})]}),w&&(0,R.jsxs)(`button`,{type:`button`,"data-testid":`sim-ble-disarm-btn`,disabled:!C,onClick:()=>D({type:`BLE_DISARM_THEFT`}),className:`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors cursor-pointer`,children:[(0,R.jsx)(he,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),C?`BLE 保持連線 · 從手機遠端解除防盜`:`配對碼未通過或未連線（無法由手機遠端解除防盜）`]})]}),(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,R.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`龍頭實體按鈕（GPIO 32 / 33）`}),(0,R.jsx)(`span`,{className:`text-xs font-mono text-slate-500`,children:`INPUT_PULLUP`})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-2.5`,children:[(0,R.jsxs)(`button`,{type:`button`,onClick:()=>D({type:`LEFT_SHORT`}),className:`flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${i.turnSignal===`LEFT`?`bg-amber-500 text-slate-950 border-amber-500`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:[(0,R.jsx)(ne,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),`左方向燈（短按）`]}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>D({type:`RIGHT_SHORT`}),className:`flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${i.turnSignal===`RIGHT`?`bg-amber-500 text-slate-950 border-amber-500`:`bg-white text-slate-800 border-slate-300 hover:bg-slate-50`}`,children:[`右方向燈（短按）`,(0,R.jsx)(re,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`})]})]}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>D({type:`DUAL_PRESS_0_4S`}),className:`w-full flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${i.turnSignal===`HAZARD`?`bg-amber-600 text-white border-amber-600`:`bg-slate-900 text-white border-slate-900 hover:bg-slate-800`}`,children:[(0,R.jsx)(Ie,{className:`w-4 h-4 shrink-0`,"aria-hidden":`true`}),i.systemState===`THEFT_SLEEP`||i.systemState===`THEFT_GRACE`||i.systemState===`THEFT_ALARM`?`雙鍵同按：實體解鎖防盜`:`雙鍵同按 0.4s：雙黃警示燈`]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-2.5`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>D({type:`RIGHT_LONG_1_2S`}),className:`px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer`,children:`長按右鍵 1.2s：切尾燈模式`}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>D({type:`LEFT_LONG_2_0S`}),className:`px-3 py-2 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors cursor-pointer`,children:`長按左鍵 2.0s：防盜警戒（不斷 BLE）`})]})]}),(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,R.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`煞車霍爾與急減速 ESS`}),(0,R.jsx)(`span`,{className:`text-xs font-mono text-slate-500`,children:`GPIO 14 / 19`})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-2.5`,children:[(0,R.jsx)(`button`,{type:`button`,"aria-pressed":n.leftBrake,onClick:()=>r(e=>({...e,leftBrake:!e.leftBrake})),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${n.leftBrake?`bg-rose-600 text-white border-rose-600`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-50`}`,children:n.leftBrake?`左煞車：已捏下 (100%)`:`捏左煞車 (GPIO 14)`}),(0,R.jsx)(`button`,{type:`button`,"aria-pressed":n.rightBrake,onClick:()=>r(e=>({...e,rightBrake:!e.rightBrake})),className:`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${n.rightBrake?`bg-rose-600 text-white border-rose-600`:`bg-white text-slate-700 border-slate-300 hover:bg-slate-50`}`,children:n.rightBrake?`右煞車：已捏下 (100%)`:`捏右煞車 (GPIO 19)`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between text-xs mb-1.5`,children:[(0,R.jsx)(`label`,{htmlFor:`decel-slider`,className:`font-medium text-slate-700`,children:`MPU6050 減速度（> 3.5 m/s² 觸發 ESS 爆閃）`}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[n.decelMps2.toFixed(1),` m/s²`]})]}),(0,R.jsx)(`input`,{id:`decel-slider`,type:`range`,min:0,max:6,step:.1,value:n.decelMps2,onChange:e=>r(t=>({...t,decelMps2:Number(e.target.value)})),className:`w-full accent-rose-600 cursor-pointer`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between text-xs mb-1.5`,children:[(0,R.jsx)(`label`,{htmlFor:`ldr-slider`,className:`font-medium text-slate-700`,children:`光敏電阻 ADC（GPIO 35）`}),(0,R.jsx)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:n.ldrAdc})]}),(0,R.jsx)(`input`,{id:`ldr-slider`,type:`range`,min:400,max:3800,step:50,value:n.ldrAdc,onChange:e=>r(t=>({...t,ldrAdc:Number(e.target.value)})),className:`w-full accent-blue-600 cursor-pointer`}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between text-[11px] font-mono text-slate-500 mt-1`,children:[(0,R.jsx)(`span`,{children:`白天 400`}),(0,R.jsx)(`span`,{className:`text-slate-700 font-sans`,children:oe}),(0,R.jsx)(`span`,{children:`深夜 3800`})]})]})]}),(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-5 space-y-4`,children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,R.jsx)(`h2`,{className:`text-sm font-semibold text-slate-900`,children:`姿態感測、防盜喚醒與快轉測試`}),(0,R.jsxs)(`div`,{className:`flex items-center gap-1 p-0.5 bg-slate-100 rounded-md`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>t(1),className:`px-2 py-0.5 text-[11px] font-mono rounded transition-colors cursor-pointer ${e===1?`bg-white text-slate-900 font-semibold shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`+1.0`}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>t(-1),className:`px-2 py-0.5 text-[11px] font-mono rounded transition-colors cursor-pointer ${e===-1?`bg-white text-slate-900 font-semibold shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`-1.0`})]})]}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-2`,children:[(0,R.jsx)(`button`,{type:`button`,disabled:g!==`NONE`,onClick:()=>te(`LEFT`),className:`px-3 py-2 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-60 transition-colors cursor-pointer`,children:g===`LEFT`?`左轉 >55° 中...`:`模擬左轉 >55° 回正`}),(0,R.jsx)(`button`,{type:`button`,disabled:g!==`NONE`,onClick:()=>te(`RIGHT`),className:`px-3 py-2 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-60 transition-colors cursor-pointer`,children:g===`RIGHT`?`右轉 >55° 中...`:`模擬右轉 >55° 回正`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{className:`flex items-center justify-between text-xs mb-1.5`,children:[(0,R.jsx)(`label`,{htmlFor:`tilt-slider`,className:`font-medium text-slate-700`,children:`車身傾角（>65° 滿 5s 觸發 SOS，<35° 扶正）`}),(0,R.jsxs)(`span`,{className:`font-mono tabular-nums font-semibold text-slate-900`,children:[n.tiltDeg.toFixed(0),`°`]})]}),(0,R.jsx)(`input`,{id:`tilt-slider`,type:`range`,min:0,max:85,step:1,value:n.tiltDeg,onChange:e=>r(t=>({...t,tiltDeg:Number(e.target.value)})),className:`w-full accent-rose-600 cursor-pointer`}),(0,R.jsxs)(`div`,{className:`grid grid-cols-2 gap-2 mt-2`,children:[(0,R.jsxs)(`button`,{type:`button`,onClick:ie,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 transition-colors cursor-pointer`,children:[(0,R.jsx)(Me,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`模擬摔車 SOS`]}),(0,R.jsxs)(`button`,{type:`button`,onClick:ae,className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer`,children:[(0,R.jsx)(Ee,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`扶正車身 (<35°)`]})]})]}),(0,R.jsxs)(`div`,{className:`pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2`,children:[(0,R.jsxs)(`button`,{type:`button`,onClick:()=>D({type:`MOTION_INTERRUPT`}),className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer`,children:[(0,R.jsx)(Be,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`觸發動車中斷 (GPIO 34)`]}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>{let e={...v.current,isMoving:!1,leftBrake:!1,rightBrake:!1,decelMps2:0};r(e),a(t=>_t(t,{type:`FAST_FORWARD_MS`,ms:3e5},e))},className:`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer`,children:[(0,R.jsx)(xe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`快轉 5 分鐘（關 BLE 關尾燈）`]}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>D({type:`FAST_FORWARD_MS`,ms:12e4}),className:`sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer`,children:[(0,R.jsx)(ce,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`快轉 120 秒（驗證紅燈保底自動關燈 / 防盜倒數）`]})]})]})]})]}),(0,R.jsxs)(`section`,{className:`rounded-xl border border-slate-200 bg-white p-6`,children:[(0,R.jsxs)(`div`,{className:`mb-4`,children:[(0,R.jsx)(`h2`,{className:`text-base font-semibold text-slate-900`,children:`v2.6.6-BLE 全功能操作小抄`}),(0,R.jsx)(`p`,{className:`text-xs text-slate-500 mt-0.5`,children:`所有按鍵手勢、BLE 配對碼驗證、防盜不斷線手機解鎖與省電休眠邏輯完整對應實車韌體行為。`})]}),(0,R.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4`,children:an.map(e=>(0,R.jsxs)(`div`,{className:`rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-1.5`,children:[(0,R.jsx)(`p`,{className:`text-xs font-mono font-semibold text-blue-700`,children:e.trigger}),(0,R.jsx)(`h3`,{className:`text-sm font-semibold text-slate-900`,children:e.action}),(0,R.jsx)(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:e.detail})]},e.id))})]})]})}var z={bom:`esp32_bike_v251_bom_v1`,steps:`esp32_bike_v251_steps_v1`,firmware:`esp32_bike_v251_fw_v2`,contact:`esp32_bike_v26_sos_contact_v1`};function mn(e,t){try{let n=window.localStorage.getItem(e);return n?{...t,...JSON.parse(n)}:t}catch{return t}}function hn(e){try{let t=window.localStorage.getItem(e);return t?JSON.parse(t):{}}catch{return{}}}var gn=[{id:`simulator`,label:`模擬測試台`},{id:`android`,label:`安卓懸浮 App`},{id:`pinout`,label:`腳位與接線`},{id:`build`,label:`物料與施工`},{id:`firmware`,label:`韌體原始碼`}];function _n(){let[e,t]=(0,h.useState)(`simulator`),[n,r]=(0,h.useState)(`bom`),[i,a]=(0,h.useState)(()=>hn(z.bom)),[o,s]=(0,h.useState)(()=>hn(z.steps)),[c,l]=(0,h.useState)(()=>mn(z.firmware,yt)),[u,d]=(0,h.useState)(()=>mn(z.contact,Ze)),[f,p]=(0,h.useState)(()=>({...mt(),gyroZSign:mn(z.firmware,yt).gyroZSign})),[m,g]=(0,h.useState)(()=>ht(!1)),[_,v]=(0,h.useState)(!0),y=(0,h.useRef)(f);y.current=f,(0,h.useEffect)(()=>{p(e=>e.gyroZSign===c.gyroZSign?e:{...e,gyroZSign:c.gyroZSign})},[c.gyroZSign]),(0,h.useEffect)(()=>{let e=window.setInterval(()=>{g(e=>vt(e,y.current,50))},50);return()=>window.clearInterval(e)},[]),(0,h.useEffect)(()=>{try{window.localStorage.setItem(z.bom,JSON.stringify(i))}catch{}},[i]),(0,h.useEffect)(()=>{try{window.localStorage.setItem(z.steps,JSON.stringify(o))}catch{}},[o]),(0,h.useEffect)(()=>{try{window.localStorage.setItem(z.firmware,JSON.stringify(c))}catch{}},[c]),(0,h.useEffect)(()=>{try{window.localStorage.setItem(z.contact,JSON.stringify(u))}catch{}},[u]);let b=e=>{a(t=>{let n=t[e],r=e.startsWith(`owned-`)?n===!1:!n;return{...t,[e]:r}})},x=e=>{s(t=>({...t,[e]:!t[e]}))},S=e=>{l(t=>({...t,gyroZSign:e}))},ee=c.pairingPin??`123456`,C=u.pairingPin??`123456`,w=m.systemState===`IDLE_SLEEP`,T=!w&&_,E=e=>{let t=e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,8);l(e=>({...e,pairingPin:t}))},D=()=>{let e=We(ee);l(t=>({...t,pairingPin:e})),d(t=>({...t,pairingPin:e}))},te=()=>{let e=bt(c),t=new Blob([e],{type:`text/plain;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=c.edition===`v2.6.0-ble`?`ESP32_BikeLight_v2.6.6_BLE.ino`:`esp32_smart_bike_v2_5_1.ino`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(n)};return(0,R.jsxs)(`div`,{className:`min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900`,children:[(0,R.jsxs)(`header`,{className:`sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200`,children:[(0,R.jsxs)(`div`,{className:`max-w-7xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-8`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>t(`simulator`),className:`text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer`,children:`ESP32 智慧車燈 v2.6.6`}),(0,R.jsx)(`nav`,{"aria-label":`主要功能導覽`,className:`hidden md:flex items-center gap-7 text-sm font-medium`,children:gn.map(n=>{let r=e===n.id;return(0,R.jsx)(`button`,{type:`button`,"aria-current":r?`page`:void 0,onClick:()=>t(n.id),className:`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${r?`border-blue-600 text-slate-900 font-semibold`:`border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300`}`,children:n.label},n.id)})}),(0,R.jsx)(`div`,{className:`shrink-0`,children:(0,R.jsxs)(`button`,{type:`button`,onClick:te,className:`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer`,children:[(0,R.jsx)(oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),`下載 .ino 韌體`]})})]}),(0,R.jsx)(`nav`,{"aria-label":`行動版功能導覽`,className:`md:hidden border-t border-slate-100 px-3 py-1.5 flex items-center gap-1 overflow-x-auto bg-white`,children:gn.map(n=>{let r=e===n.id;return(0,R.jsx)(`button`,{type:`button`,"aria-current":r?`page`:void 0,onClick:()=>t(n.id),className:`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${r?`bg-blue-600 text-white`:`text-slate-600 hover:bg-slate-100 hover:text-slate-900`}`,children:n.label},n.id)})})]}),(0,R.jsxs)(`main`,{className:`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-9`,children:[e===`simulator`&&(0,R.jsx)(pn,{gyroZSign:c.gyroZSign,onGyroZSignChange:S,sensors:f,setSensors:p,bikeState:m,setBikeState:g,bleConnected:T,onToggleBleConnected:()=>{w||v(e=>!e)},esp32Pin:ee,appPin:C,onEsp32PinChange:E,onSyncPinsToApp:D,onOpenAndroidApp:()=>t(`android`)}),e===`android`&&(0,R.jsx)(en,{contact:u,onContactChange:d,sensors:f,setSensors:p,bikeState:m,setBikeState:g,bleConnected:T,onToggleBleConnected:()=>{w||v(e=>!e)},esp32Pin:ee,onOpenSimulator:()=>t(`simulator`)}),e===`pinout`&&(0,R.jsx)(ln,{}),e===`build`&&(0,R.jsxs)(`div`,{className:`space-y-6`,children:[(0,R.jsxs)(`div`,{className:`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>r(`bom`),className:`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${n===`bom`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`硬體物料盤點（BOM）`}),(0,R.jsx)(`button`,{type:`button`,onClick:()=>r(`steps`),className:`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${n===`steps`?`bg-white text-slate-900 shadow-xs`:`text-slate-600 hover:text-slate-900`}`,children:`實裝 4 步通關指引`})]}),n===`bom`?(0,R.jsx)(on,{checkedIds:i,onToggleItem:b,onResetChecklist:()=>a({})}):(0,R.jsx)(sn,{completedSubtasks:o,onToggleSubtask:x,gyroZSign:c.gyroZSign,onGyroZSignChange:S,onOpenFirmware:()=>t(`firmware`)})]}),e===`firmware`&&(0,R.jsx)(cn,{config:c,onConfigChange:l,onDownloadIno:te})]}),(0,R.jsx)(`footer`,{className:`border-t border-slate-200 bg-white`,children:(0,R.jsxs)(`div`,{className:`max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500`,children:[(0,R.jsx)(`span`,{children:`ESP32 智慧腳踏車燈組 v2.5.1 / v2.6.6-BLE · 專案交接與 Android 懸浮伴侶藍圖`}),(0,R.jsx)(`span`,{className:`font-mono`,children:`8P + 4P + 2P · BLE GATT · PIN AUTH · REMOTE UNLOCK`})]})})]})}(0,Ve.createRoot)(document.getElementById(`root`)).render((0,R.jsx)(_n,{}));
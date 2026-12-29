var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function M(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function N(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function P(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,P(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+M(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),P(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+M(a,u),c+=P(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+M(a,u++),c+=P(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return P(N(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function F(e,t,n){if(e==null)return e;var r=[],i=0;return P(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function I(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var L=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ee(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,L)}catch(e){L(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function R(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ee(R.bind(null,e))}var te={map:F,forEach:function(e,t,n){F(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return F(e,function(){t++}),t},toArray:function(e){return F(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=te,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=R,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:I}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ee,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=c(u(),1),f=d.use,p=d.useLayoutEffect;function m(e){return e[e.length-1]}function h(e,t){return typeof e==`function`?e(t):e}var g=Object.prototype.hasOwnProperty;function _(e){for(let t in e)if(g.call(e,t))return!0;return!1}var v=()=>Object.create(null),y=(e,t)=>b(e,t,!0);function b(e,t,n,r=0){if(e===t)return e;if(r++>500)return t;let i=Array.isArray(e)&&Array.isArray(t);if(!i&&!(x(e)&&x(t)))return t;let a=Object.keys(e),o=a.length,s=Object.keys(t),c=s.length;if(i?o!==e.length||c!==t.length||o&&m(a)!==`${o-1}`||c&&m(s)!==`${c-1}`:o!==Object.getOwnPropertyNames(e).length||c!==Object.getOwnPropertyNames(t).length||Object.getOwnPropertySymbols(t).length)return t;let l=0,u,d,f;if(i){for(;l<c&&(f=l,d=e[f],u=t[f],u=d===u?d:typeof d==`object`?b(d,u,n,r):u,u===d);l++);if(l===c&&o===c)return e}else{let i=o===c,p=!0;for(;l<c;l++){f=s[l],d=e[f];let o=t[f];u=d===o?d:typeof d==`object`?b(d,o,n,r):o,i&&=u===d&&(a[l]===f||g.call(e,f)),p&&=Object.is(u,o),a[l]=u}if(i)return Object.getOwnPropertySymbols(e).length?t:e;if(p)return t}let p=i?s.fill(0):n?v():{};for(let o=0;o<c;o++)f=i?o:s[o],i?(d=e[f],o>l&&(u=t[f],u=d===u?d:typeof d==`object`?b(d,u,n,r):u),p[f]=o<l?d:u):p[f]=a[o];return p}function x(e){return!e||typeof e!=`object`?!1:(Object.getPrototypeOf(e)?.constructor??Object)===Object}function S(e,t,n,r){if(e===t)return!0;if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return!1;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=t[i];if(a!==o&&!S(a,o,n,r))return!1}return!0}if(x(e)&&x(t)){if(n){for(let i in t)if((r||t[i]!==void 0)&&!S(e[i],t[i],n,r))return!1;return!0}let i=0;if(r)i=Object.keys(e).length;else for(let t in e)e[t]!==void 0&&i++;for(let a in t)if((r||t[a]!==void 0)&&(i--===0||!S(e[a],t[a],n,r)))return!1;return i===0}return!1}function C(e){return typeof e?.message==`string`?e.message.startsWith(`Failed to fetch dynamically imported module`)||e.message.startsWith(`error loading dynamically imported module`)||e.message.startsWith(`Importing a module script failed`):!1}var w=/[\x00-\x1f\x7f"<>`{}]/g;function T(e){return e.replace(w,e=>`%`+e.charCodeAt(0).toString(16).toUpperCase().padStart(2,`0`))}function E(e){let t;try{t=decodeURI(e)}catch{t=e.replaceAll(/%[0-9A-F]{2}/gi,e=>{try{return decodeURI(e)}catch{return e}})}return T(t)}var D=[`http:`,`https:`,`mailto:`,`tel:`];function O(e){if(e[0]!==`/`&&e.includes(`:`))return/^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(e)?.[1]?.replace(/[\t\n\r]/g,``).toLowerCase()}var k=/^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;function A(e,t){if(!e)return!1;if(k.test(e))return!0;let n=O(e);return n?!t.has(n):!1}function j(e){if(!e)return e;let t=e;if(/[%\\\x00-\x1f\x7f]/.test(e)){let n=/%25|%5C/gi,r=0,i;for(t=``;(i=n.exec(e))!==null;)t+=E(e.slice(r,i.index))+i[0],r=n.lastIndex;t+=E(r?e.slice(r):e)}return t}function M(e){return/[\s\u0080-\uFFFF]/.test(e)?e.replace(/\s|[^\u0000-\u007F]/gu,encodeURIComponent):e}function N(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function P(){throw Error(`Invariant failed`)}function F(e){return e.replace(/\/{2,}/g,`/`)}function I(e){return e===`/`?e:e.replace(/^\/+/,``)}function L(e){let t=e.length;return t>1&&e[t-1]===`/`?e.replace(/\/+$/,``):e}function ee(e){return L(I(e))}function R(e,t){return e?.endsWith(`/`)&&e!==`/`&&e!==`${t}/`?e.slice(0,-1):e}function te(e,t,n=`never`,r){if(t.includes(`//`)&&(t=F(t)),t.startsWith(`/`))return t.length===1||n===`preserve`?t:n===`always`?t.endsWith(`/`)?t:`${t}/`:t.endsWith(`/`)?t.slice(0,-1):t;let i=t===`.`,a;if(r){a=i?e:e+`\0`+t;let n=r.get(a);if(n)return n}let o;if(i)o=e.split(`/`);else{for(e.includes(`//`)&&(e=F(e)),o=e.split(`/`);o.length>1&&m(o)===``;)o.pop();let n=t.split(`/`);for(let e=0,t=n.length;e<t;e++){let r=n[e];r===``?e?e===t-1&&o.push(r):o=[r]:r===`..`?o.length>1?o.pop():o=[``]:r===`.`||o.push(r)}}o.length>1&&(m(o)===``?n===`never`&&o.pop():n===`always`&&o.push(``));let s=o.join(`/`),c=(i?F(s):s)||`/`;return a&&r&&r.set(a,c),c}function ne(e){let t=new Map(e.map(e=>[encodeURIComponent(e),e])),n=new RegExp([...t.keys()].join(`|`).replace(/[.*()]/g,`\\$&`),`g`);return e=>e.replace(n,e=>t.get(e)??e)}function re(e){return e==null||e===``}function ie(e,t,n){if(typeof t!=`string`)return``+(t??void 0);let r=e===`_splat`;if(r&&(!t||/^[a-zA-Z0-9\-._~!/]*$/.test(t)))return t;let i=encodeURIComponent(t);return r&&(i=i.replaceAll(`%2F`,`/`)),n?n(i):i}function ae(e,t,n,r,i){let a=e.endsWith(`/`)?`/`:``,o=``;for(let e of t){if(typeof e==`string`){o+=e;continue}let[t,s,c,l]=e,u=t===2,d=u&&l!==void 0?l+a:l,f=n[s];if(t!==3||f!=null){if(i&&(i[s]=f,u&&(i[`*`]=f)),u&&re(f)){if(c===`/`&&!d)continue;f=``}o+=c+ie(s,f,r)+(d||``)}}return o+a||`/`}function oe(e={}){if(e.isNotFound=!0,e.throw)throw e;return e}function se(e){return e?.isNotFound===!0}function ce(){try{return sessionStorage}catch{return}}var le=`tsr-scroll-restoration-v1_3`,ue=ce();function de(){try{return JSON.parse(ue?.getItem(`tsr-scroll-restoration-v1_3`)||`{}`)}catch{return{}}}var z=de(),fe=`data-scroll-restoration-id`,pe=e=>e.state.__TSR_key||e.href;function me(e){let t=e.getAttribute(fe);if(t)return`[${fe}="${t}"]`;let n=``,r=e,i;for(;i=r.parentNode;){let e=1,t=r;for(;t=t.previousElementSibling;)e++;let a=`${r.localName}:nth-child(${e})`;n=n?`${a} > ${n}`:a,r=i}return n}var he=!1,ge=`window`;function _e(e){try{return typeof e==`function`?e():document.querySelector(e)}catch{}}function ve(e){let t=new Set;for(let n of e){if(n===ge)continue;let e=_e(n);e&&t.add(e)}return t}function ye(e,t){let n=t??e.options.scrollRestoration,r=e._scroll;n&&(r.e=!0);let i=e.options.getScrollRestorationKey||pe,a=new Set,o=e=>{let t=z[e]||={};for(let e of a)e===document?t[ge]={scrollX,scrollY}:e.isConnected&&(t[me(e)]={scrollX:e.scrollLeft,scrollY:e.scrollTop})};n&&!r.s&&(r.s=!0,he=!1,history.scrollRestoration=`manual`,document.addEventListener(`scroll`,e=>{he||a.add(e.target)},!0),e.subscribe(`onBeforeLoad`,e=>{e.fromLocation&&o(i(e.fromLocation)),a.clear()}),addEventListener(`pagehide`,()=>{history.scrollRestoration=`auto`,o(i(e.stores.resolvedLocation.get()??e.stores.location.get()));try{ue?.setItem(le,JSON.stringify(z))}catch{}}),addEventListener(`pageshow`,e=>{e.persisted&&(history.scrollRestoration=`manual`)})),r.r||(r.r=!0,e.subscribe(`onRendered`,t=>{let n=e.options.scrollRestorationBehavior,o=e.options.scrollToTopSelectors,s=r.n,c=r.h,l;if(a.clear(),r.n=!0,r.h=!1,typeof e.options.scrollRestoration==`function`&&!e.options.scrollRestoration({location:e.latestLocation}))return;let u=i(t.toLocation),d=t.fromLocation&&i(t.fromLocation);if(r.e&&d&&d!==u){let e=z[d];if(e){let t=z[u];for(let n in e){if(n===ge){if(s)continue}else{let e=_e(n);if(!e||s&&o&&(l??=ve(o),l.has(e)))continue}t||=z[u]={},t[n]??=e[n]}}}he=!0;try{let e=t.toLocation.hash,i=t.toLocation.state.__hashScrollIntoViewOptions??!0,a=!1;if(s){!e&&o&&(l??=ve(o));let t=e&&i&&c,s=r.e?z[u]:void 0;if(s)for(let e in s){let{scrollX:r,scrollY:i}=s[e];if(e===ge){if(t)continue;scrollTo({top:i,left:r,behavior:n}),a=!0}else{let t=_e(e);t&&(t.scrollLeft=r,t.scrollTop=i,l?.delete(t))}}if(!e){let e={top:0,left:0,behavior:n};if(a||scrollTo(e),l)for(let t of l)t.scrollTo(e)}}!a&&e&&i&&document.getElementById(e)?.scrollIntoView(i)}finally{he=!1}}))}function be(e,t=String){let n;for(let r in e){let i=e[r];i!==void 0&&(n||=new URLSearchParams).set(r,t(i))}return n?n.toString():``}function xe(e){return e?e===`false`?!1:e===`true`?!0:e*0==0&&+e+``===e?+e:e:``}function Se(e){let t=new URLSearchParams(e),n=Object.create(null);for(let[e,r]of t.entries()){let t=n[e];t==null?n[e]=xe(r):Array.isArray(t)?t.push(xe(r)):n[e]=[t,xe(r)]}return n}var Ce=/^(?:\s|["[{\d-]|fa|nu|tr)/,we=Ee(JSON.parse),Te=De(JSON.stringify,JSON.parse);function Ee(e){let t=e===JSON.parse;return n=>{n[0]===`?`&&(n=n.slice(1));let r=Se(n);for(let n in r){let i=r[n];if(typeof i==`string`){if(t&&!Ce.test(i))continue;try{r[n]=e(i)}catch{}}}return r}}function De(e,t){let n=t===JSON.parse;function r(r){if(r&&typeof r==`object`)try{return e(r)}catch{}else if(t&&typeof r==`string`){if(n&&!Ce.test(r))return r;try{return t(r),e(r)}catch{}}return r}return e=>{let t=be(e,r);return t?`?${t}`:``}}var Oe=`__root__`;function ke(e){e.statusCode=e.statusCode||e.code||307;let t=new Headers(e.headers);e.href&&t.get(`Location`)===null&&t.set(`Location`,e.href);let n=new Response(null,{status:e.statusCode,headers:t});if(n.options=e,e.throw)throw n;return n}function Ae(e){return e instanceof Response&&!!e.options}function je(e){let t=new Map,n,r;return{get(e){let n=t.get(e);if(n)return n.visited=!0,n.value},set(i,a){let o=t.get(i);if(o){o.value=a;return}if(t.size>=e){let e=n?.next().value;for(;!e||e.visited;)e?e.visited=!1:n=t.values(),e=n.next().value;e===r&&(n=void 0),t.delete(e.key)}let s={key:i,value:a,visited:!1};r=s,t.set(i,s)},clear(){t.clear(),n=void 0,r=void 0}}}var B=4,Me=5;function Ne(e){let t=e.names;if(t)return t;let n=[];for(let t of e)typeof t!=`string`&&n.push(t[1]);return e.names=n}function Pe(e,t,n){let r=e.slice(t,n);if(r.charCodeAt(0)===36)return r.length===1?[2,`_splat`,``,void 0]:[1,r.slice(1),``,``];let i=r.indexOf(`{`);if(i>=0){let a=r.indexOf(`}`,i),o=r.charCodeAt(i+1)===45,s=i+(o?3:2);if(a>=0&&r.charCodeAt(s-1)===36&&(!o||s<a)){let c=r.slice(s,a);return[o?3:c?1:2,c||`_splat`,r.slice(0,i),e.slice(t+a+1,c?n:e.length)]}}return r}function Fe(e,t,n,r,i,a){let o=n,s=t.fullPath??t.from,c=t.options,l=s.length,u=s.endsWith(`/`)?l-1:l,d=c?.caseSensitive??e,f=c?.params?.parse??c?.parseParams,p,h=a?n-1:0;if(!r||s.includes(`$`)){p=a?.slice()??[];let e=m(p);e&&typeof e!=`string`&&e[0]===2&&(p[p.length-1]=[e[0],e[1],e[2],e[3]===void 0?void 0:e[3]+s.substring(n-(s[n-2]===`/`?2:1),u)],h=l)}for(;o<l;){let e=o,t=s.indexOf(`/`,e),n=t===-1?l:t,a=Pe(s,e,n);o=n+1;let c;if(typeof a==`string`){if(!r)continue;let e=a,t;d?t=r.static??=new Map:(e=a.toLowerCase(),t=r.staticInsensitive??=new Map);let n=t.get(e);if(n)c=n;else{let n=V(r);c=n,t.set(e,n)}}else{let t=a[0],m=a[2],g=a[3]??``;if(t===2&&(n=l,o=n+1),p&&h<n&&(h<e-1&&p.push(s.slice(h,e-1)),a[2]=`/`+m,t===2&&a[3]!==void 0&&u<l&&(a[3]=g.slice(0,-1)),p.push(a),h=n),!r)continue;let _=d&&!!(m||g);d||(m=m.toLowerCase(),g=g.toLowerCase());let v=t===1?r.dynamic??=[]:t===3?r.optional??=[]:r.wildcard??=[],y=t!==2&&!f&&v.find(e=>!e.parse&&e.caseSensitive===_&&e.prefix===m&&e.suffix===g);if(y)c=y;else{let e=V(r,t,_,m,g);c=e,v.push(e),v.length===2&&i?.push(v)}}r=c}p&&h<u&&p.push(s.slice(h,u));let g=p?.slice();if(!r)return g;if(f&&t.children&&!t.isRoot&&t.id&&t.id.charCodeAt(t.id.lastIndexOf(`/`)+1)===95){let e=V(r,Me);(r.pathless??=[]).push(e),r=e}let _=(t.path||!t.children)&&!t.isRoot;if(_&&u<l){let e=V(r,B);r.index=e,r=e}return r.parse=f??null,r.priority=c?.params?.priority??0,r.route||(r.data=g,_&&(r.route=t)),[r,o,g]}function Ie(e,t){if(e.parse&&!t.parse)return-1;if(!e.parse&&t.parse)return 1;if(e.parse&&t.parse&&(e.priority||t.priority))return t.priority-e.priority;if(e.prefix&&t.prefix&&e.prefix!==t.prefix){if(e.prefix.startsWith(t.prefix))return-1;if(t.prefix.startsWith(e.prefix))return 1}if(e.suffix&&t.suffix&&e.suffix!==t.suffix){if(e.suffix.endsWith(t.suffix))return-1;if(t.suffix.endsWith(e.suffix))return 1}return e.prefix&&!t.prefix?-1:!e.prefix&&t.prefix?1:e.suffix&&!t.suffix?-1:!e.suffix&&t.suffix?1:e.caseSensitive&&!t.caseSensitive?-1:!e.caseSensitive&&t.caseSensitive?1:0}function V(e,t=0,n,r,i){return{kind:t,depth:e?e.depth+1:0,pathless:null,index:null,static:null,staticInsensitive:null,dynamic:null,optional:null,wildcard:null,route:null,data:void 0,parent:e,parse:null,priority:0,caseSensitive:n,prefix:r,suffix:i}}function Le(e,t){let n=V(),r=[];function i(e,t,n,a){let[o,s,c]=Fe(!1,e,t,n,r,a);if(e.children)for(let t of e.children)i(t,s,o,c)}for(let t of e)i(t,1,n);for(let e of r)e.sort(Ie);t.masksTree=n,t.flatCache=je(1e3)}function Re(e,t){e||=`/`;let n=t.flatCache.get(e);if(n!==void 0)return n;let r=He(e,t.masksTree);return t.flatCache.set(e,r),r}function ze(e,t,n,r,i){e||=`/`,r||=`/`;let a=t?`case\0${e}`:e,o=i.singleCache.get(a);return o||(o=V(),Fe(t,{from:e},1,o),i.singleCache.set(a,o)),He(r,o,n)}function Be(e,t,n=!1){let r=n?e:`nofuzz\0${e}`,i=t.matchCache.get(r);if(i!==void 0)return i;e||=`/`;let a;try{a=He(e,t.segmentTree,n)}catch(e){if(e instanceof URIError)a=null;else throw e}return a&&(a.branch=We(a.route)),t.matchCache.set(r,a),a}function Ve(e,t=!1){let n=V(),r=[],i={},a={},o=0;function s(e,n,c,l){if(e.init(o),e.id in i&&P(),i[e.id]=e,o!==0&&e.path){let t=L(e.fullPath);(!a[t]||e.fullPath.endsWith(`/`))&&(a[t]=e)}o++;let[u,d,f]=Fe(t,e,n,c,r,l);if(e._interpolation=f,e.children)for(let t of e.children)s(t,d,u,f)}s(e,1,n);for(let e of r)e.sort(Ie);return{processedTree:{segmentTree:n,singleCache:je(1e3),matchCache:je(1e3),flatCache:null,masksTree:null},routesById:i,routesByPath:a}}function He(e,t,n=!1){let r=e.split(`/`),i=Ke(e,r,t,n);if(!i)return null;let[a]=Ue(e,r,i);return{route:i.node.route,rawParams:a}}function Ue(e,t,n){let r=Ge(n.node),i=n.node.data&&Ne(n.node.data),a=Object.create(null),o=n.extract?.part??0,s=n.extract?.node??0,c=n.extract?.path??0,l=n.extract?.param??0;for(;s<r.length;o++,s++,c++){let u=r[s];if(u.kind===B)break;if(u.kind===Me){o--,c--;continue}let d=t[o],f=c;if(d&&(c+=d.length),u.kind===1||u.kind===3){let e=i[l++];if(u.kind===3&&n.skipped&1<<s){o--,c=f-1;continue}let t=u.suffix||u.prefix?d.substring(u.prefix.length,d.length-u.suffix.length):d;(t||u.kind===1)&&(a[e]=decodeURIComponent(t))}else if(u.kind===2){let t=u,n=e.substring(f+t.prefix.length,e.length-t.suffix.length),r=decodeURIComponent(n);a[`*`]=r,a._splat=r;break}}return n.rawParams&&Object.assign(a,n.rawParams),[a,{part:o,node:s,path:c,param:l}]}function We(e){let t=[e];for(;e.parentRoute;)e=e.parentRoute,t.push(e);return t.reverse(),t}function Ge(e){let t=Array(e.depth+1);do t[e.depth]=e,e=e.parent;while(e);return t}function Ke(e,t,n,r){if(e===`/`&&n.index)return{node:n.index,skipped:0};let i=!m(t),a=i&&e!==`/`,o=t.length-+!!i,s=[{node:n,index:1,skipped:0,statics:0,dynamics:0,optionals:0}],c=null,l=null;for(;s.length;){let n=s.pop(),{node:i,index:u,skipped:d,statics:f,dynamics:p,optionals:m}=n,{extract:h,rawParams:g}=n;if(i.kind===2&&i.route&&!Xe(l,n))continue;if(i.parse){if(!Ye(e,t,n))continue;g=n.rawParams,h=n.extract}r&&i.route&&i.kind!==B&&Xe(c,n)&&(c=n);let _=u===o;if(_&&(i.route&&(!a||i.kind===B||i.kind===2)&&Xe(l,n)&&(l=n),!i.optional&&!i.wildcard&&!i.index&&!i.pathless))continue;let v=_?void 0:t[u],y;if(_&&i.index){let n={node:i.index,index:u,skipped:d,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g},r=!0;if(i.index.parse&&(Ye(e,t,n)||(r=!1)),r){if(!p&&!m&&!d&&Je(f,o))return n;Xe(l,n)&&(l=n)}}if(i.wildcard)for(let e=i.wildcard.length-1;e>=0;e--){let n=i.wildcard[e],{prefix:r,suffix:a}=n;if(!r||!_&&(n.caseSensitive?v:y??=v.toLowerCase()).startsWith(r)){if(a){if(_)continue;let e=t.slice(u).join(`/`),i=e.slice(-a.length);if((n.caseSensitive?i:i.toLowerCase())!==a||e.length-a.length<r.length)continue}s.push({node:n,index:o,skipped:d,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g})}}if(i.optional){let e=d|1<<i.depth+1;for(let t=i.optional.length-1;t>=0;t--){let n=i.optional[t];s.push({node:n,index:u,skipped:e,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g})}if(!_)for(let e=i.optional.length-1;e>=0;e--){let t=i.optional[e],{prefix:n,suffix:r}=t;if(n||r){let e=t.caseSensitive?v:y??=v.toLowerCase();if(n&&!e.startsWith(n)||r&&e.indexOf(r,e.length-r.length)<n.length)continue}s.push({node:t,index:u+1,skipped:d,statics:f,dynamics:p,optionals:m+qe(o,u),extract:h,rawParams:g})}}if(!_&&i.dynamic&&v)for(let e=i.dynamic.length-1;e>=0;e--){let t=i.dynamic[e],{prefix:n,suffix:r}=t;if(n||r){let e=t.caseSensitive?v:y??=v.toLowerCase();if(n&&!e.startsWith(n)||r&&e.indexOf(r,e.length-r.length)<n.length)continue}s.push({node:t,index:u+1,skipped:d,statics:f,dynamics:p+qe(o,u),optionals:m,extract:h,rawParams:g})}if(!_&&i.staticInsensitive){let e=i.staticInsensitive.get(y??=v.toLowerCase());e&&s.push({node:e,index:u+1,skipped:d,statics:f+qe(o,u),dynamics:p,optionals:m,extract:h,rawParams:g})}if(!_&&i.static){let e=i.static.get(v);e&&s.push({node:e,index:u+1,skipped:d,statics:f+qe(o,u),dynamics:p,optionals:m,extract:h,rawParams:g})}if(i.pathless)for(let e=i.pathless.length-1;e>=0;e--){let t=i.pathless[e];s.push({node:t,index:u,skipped:d,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g})}}if(l)return l;if(r&&c){let n=c.index;for(let e=0;e<c.index;e++)n+=t[e].length;let r=n===e.length?`/`:e.slice(n);return c.rawParams??=Object.create(null),c.rawParams[`**`]=decodeURIComponent(r),c}return null}function qe(e,t){return 2**(e-t-1)}function Je(e,t){return e===2**(t-1)-1}function Ye(e,t,n){let r,i;try{[r,i]=Ue(e,t,n)}catch{return null}if(n.rawParams=r,n.extract=i,!n.node.parse)return!0;try{if(n.node.parse(r)===!1)return null}catch{}return!0}function Xe(e,t){return!e||t.statics>e.statics||t.statics===e.statics&&(t.dynamics>e.dynamics||t.dynamics===e.dynamics&&(t.optionals>e.optionals||t.optionals===e.optionals&&((t.node.kind===B)>(e.node.kind===B)||t.node.kind===B==(e.node.kind===B)&&t.node.depth>e.node.depth)))}function Ze(e,t,n){let r=ee(e),i=`/${r}`,a=t?i:i.toLowerCase(),o=`${a}/`,s={input:({url:e})=>{let n=t?e.pathname:e.pathname.toLowerCase();return n===a?e.pathname=`/`:n.startsWith(o)&&(e.pathname=e.pathname.slice(i.length)),e},output:({url:e})=>(e.pathname=F(`/${r}${e.pathname}`),e)};return n?{input:({url:e})=>Qe(n,s.input({url:e})),output:({url:e})=>s.output({url:$e(n,e)})}:s}function Qe(e,t){let n=e?.input?.({url:t});if(n){if(typeof n==`string`)return new URL(n);if(n instanceof URL)return n}return t}function $e(e,t){let n=e?.output?.({url:t});if(n){if(typeof n==`string`)return new URL(n);if(n instanceof URL)return n}return t}function et(e){let t=e;return{get(){return t},set(e){t=h(e,t)}}}function tt(e){return{get(){return e()}}}function nt(e,t){let{createMutableStore:n,createReadonlyStore:r,batch:i}=t,a=new Map,o=n(`idle`),s=n(e),c=n(void 0),l=n([]),u=r(()=>l.get().map(e=>a.get(e).get())),d=r(()=>({status:o.get(),isLoading:o.get()===`pending`,matches:u.get(),location:s.get(),resolvedLocation:c.get()}));function f(e){let t=a.get(e);return t||(t=n(void 0),a.set(e,t)),t}let p={status:o,location:s,resolvedLocation:c,ids:l,matches:u,byRoute:a,__store:d,getMatchStore:f,setMatches:m};function m(e){let t=l.get(),n=e.map(e=>e.routeId);i(()=>{N(t,n)||l.set(n);for(let e of t)n.includes(e)||a.get(e).set(()=>void 0);for(let t of e){let e=f(t.routeId);e.get()!==t&&e.set(t)}})}return p}var H=`__TSR_index`,rt=`popstate`,it=`beforeunload`,at=/^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;function ot(e){let t=at.exec(e);return t?`/`+e.slice(t[0].length):e}function st(e){return/[\x00-\x1f\x7f]/.test(e)&&(e=e.replace(/[\x00-\x1f\x7f]/g,e=>`	
\r`.includes(e)?``:encodeURIComponent(e))),ot(e)}function ct(e){let t=e.getLocation(),n=new Set,r=r=>{t=e.getLocation(),n.forEach(e=>e({location:t,action:r}))},i=n=>{e.notifyOnIndexChange??!0?r(n):t=e.getLocation()},a=async n=>{let r=n.navigateOpts?.ignoreBlocker?void 0:e.getBlockers?.();if(typeof document<`u`&&r?.length&&(n.type===`PUSH`||n.type===`REPLACE`))for(let i of r){let r=ft(n.path,n.state);if(await i.blockerFn({currentLocation:t,nextLocation:r,action:n.type})){e.onBlocked?.();return}}n.task()};return{get location(){return t},get length(){return e.getLength()},subscribers:n,subscribe:e=>(n.add(e),()=>{n.delete(e)}),push:(n,i,o)=>{let s=t.state[H];i=lt(s+1,i),a({task:()=>{e.pushState(n,i),r({type:`PUSH`})},navigateOpts:o,type:`PUSH`,path:n,state:i})},replace:(n,i,o)=>{let s=t.state[H];i=lt(s,i),a({task:()=>{e.replaceState(n,i),r({type:`REPLACE`})},navigateOpts:o,type:`REPLACE`,path:n,state:i})},go:(t,n)=>{a({task:()=>{e.go(t,n?.ignoreBlocker??!1),i({type:`GO`,index:t})},navigateOpts:n,type:`GO`})},back:t=>{a({task:()=>{e.back(t?.ignoreBlocker??!1),i({type:`BACK`})},navigateOpts:t,type:`BACK`})},forward:t=>{a({task:()=>{e.forward(t?.ignoreBlocker??!1),i({type:`FORWARD`})},navigateOpts:t,type:`FORWARD`})},canGoBack:()=>t.state[H]!==0,createHref:t=>e.createHref(t),block:t=>{if(!e.setBlockers)return()=>{};let n=e.getBlockers?.()??[];return e.setBlockers([...n,t]),()=>{let n=e.getBlockers?.()??[];e.setBlockers?.(n.filter(e=>e!==t))}},flush:()=>e.flush?.(),destroy:()=>e.destroy?.(),notify:r,_getBlockers:()=>e.getBlockers?.()??[]}}function lt(e,t){let n=pt();return{...t,key:n,__TSR_key:n,[H]:e}}function ut(e){let t=e?.window??(typeof document<`u`?window:void 0),n=t.history.pushState,r=t.history.replaceState,i=[],a=()=>i,o=e=>i=e,s=t=>st(e?.createHref?e.createHref(t):t),c=e?.parseLocation??(()=>ft(`${t.location.pathname}${t.location.search}${t.location.hash}`,t.history.state));if(!t.history.state?.__TSR_key&&!t.history.state?.key){let e=pt();t.history.replaceState({[H]:0,key:e,__TSR_key:e},``)}let l=c(),u,d=!1,f=!1,p=!1,m=!1,h=()=>l,g,_=()=>{g&&(S._ignoreSubscribers=!0,(g[2]?t.history.pushState:t.history.replaceState)(g[1],``,g[0]),S._ignoreSubscribers=!1,g=void 0,u=void 0)},v=(t,n,r)=>{let i=e?.createHref?s(n):void 0,a=!!g;a||(u=l),l=ft(n,r),g=[i??l.href,r,g?.[2]||t],a||queueMicrotask(()=>_())},y=e=>{l=c(),S.notify({type:e})},b=async()=>{if(m=!1,f){f=!1;return}let e=c(),n=e.state[H]-l.state[H],r=n===1,i=n===-1,o=!r&&!i||d;d=!1;let s=o?`GO`:i?`BACK`:`FORWARD`,u=o?{type:`GO`,index:n}:{type:i?`BACK`:`FORWARD`};if(p)p=!1;else{let r=a();if(typeof document<`u`&&r.length){for(let i of r)if(await i.blockerFn({currentLocation:l,nextLocation:e,action:s})){f=!0,t.history.go(-n),S.notify(u);return}}}l=c(),S.notify(u)},x=e=>{if(m){m=!1;return}let t=!1,n=a();if(typeof document<`u`&&n.length)for(let e of n){let n=e.enableBeforeUnload??!0;if(n===!0||typeof n==`function`&&n()===!0){t=!0;break}}if(t)return e.preventDefault(),e.returnValue=``},S=ct({getLocation:h,getLength:()=>t.history.length,pushState:(e,t)=>v(!0,e,t),replaceState:(e,t)=>v(!1,e,t),back:e=>(e&&(p=!0,m=!0),t.history.back()),forward:e=>{e&&(p=!0,m=!0),t.history.forward()},go:(e,n)=>{d=!0,n&&(p=!0,m=!0),t.history.go(e)},createHref:s,flush:_,destroy:()=>{t.history.pushState=n,t.history.replaceState=r,t.removeEventListener(it,x,{capture:!0}),t.removeEventListener(rt,b)},onBlocked:()=>{u&&l!==u&&(l=u)},getBlockers:a,setBlockers:o,notifyOnIndexChange:!1});return S._ignoreNextBeforeUnload=e=>{m=!1;try{e=new URL(e,t.document.baseURI).href,m=/^https?:/.test(e)&&(!e.includes(`#`)||e.split(`#`)[0]!==t.location.href.split(`#`)[0])}catch{}},t.addEventListener(it,x,{capture:!0}),t.addEventListener(rt,b),t.history.pushState=function(...e){let r=n.apply(t.history,e);return S._ignoreSubscribers||y(`PUSH`),r},t.history.replaceState=function(...e){let n=r.apply(t.history,e);return S._ignoreSubscribers||y(`REPLACE`),n},S}function dt(e){let t=e?.window??(typeof document<`u`?window:void 0);return ut({window:t,parseLocation:()=>{let e=t.location.hash,n=e.indexOf(`#`,1);return n<0&&(n=e.length),ft(`${e?e.slice(1,n):`/`}${t.location.search}${e.slice(n)}`,t.history.state)},createHref:e=>`${t.location.pathname}${t.location.search}#${e}`})}function ft(e,t){let n=st(e),r=n.indexOf(`#`),i=n.indexOf(`?`);if(!t){let e=pt();t={[H]:0,key:e,__TSR_key:e}}return{href:n,pathname:n.slice(0,r>-1?i>-1?Math.min(r,i):r:i>-1?i:n.length),hash:r>-1?n.slice(r):``,search:i>-1?n.slice(i,r===-1?void 0:r):``,state:t}}function pt(){return(Math.random()+1).toString(36).slice(7)}function mt(e,t){return e.protocol!==`http:`&&e.protocol!==`https:`||e.origin!==t||!!e.username||!!e.password}function ht(e){return e.pathname+e.search+e.hash}function gt(e){return e.options.loader||e.options.beforeLoad||e.lazyFn||e.options.component?.preload||e.options.pendingComponent?.preload}function _t(e,t){return{fromLocation:t,toLocation:e,pathChanged:t?.pathname!==e.pathname,hrefChanged:t?.href!==e.href,hashChanged:t?.hash!==e.hash}}function vt({key:e,__TSR_key:t,__TSR_index:n,__hashScrollIntoViewOptions:r,...i}){return i}function yt(e){return e.findIndex(e=>e.status===`error`||e.status===`notFound`||e._notFound)+1}function bt(e,t,n,r,i,a){r&&(t=t.slice(0,r)),i&&(n=n.slice(0,i));for(let r of t){if(a&&e._tx!==a)return;n.some(e=>e.routeId===r.routeId)||e.routesById[r.routeId].options.onLeave?.(r)}for(let r of n){if(a&&e._tx!==a)return;e.routesById[r.routeId].options[t.some(e=>e.routeId===r.routeId)?`onStay`:`onEnter`]?.(r)}}var xt=class{constructor(e,t){this.tempLocationKey=`${Math.round(Math.random()*1e7)}`,this._scroll={n:!0},this.subscribers=new Set,this._cache=new Map,this._committed=[],this.startTransition=async e=>(e(),!1),this.update=e=>{let t=this.options;this.options={...t,...e},this.isServer=this.options.isServer??!1??typeof document>`u`,this.staticLocations=new WeakMap,this.protocolAllowlist=new Set(this.options.protocolAllowlist),(!this.history||this.options.history&&this.options.history!==this.history)&&(this.history=this.options.history?this.options.history:ut()),this.origin=this.options.origin,this.origin||=window?.origin&&window.origin!==`null`?window.origin:`http://localhost`;let n=this.options.basepath??`/`,r=this.options.rewrite,i=this.basepath!==n||t?.rewrite!==r||t?.caseSensitive!==this.options.caseSensitive;if(i&&(this.basepath=n,this.rewrite=n!==`/`&&ee(n)?Ze(n,this.options.caseSensitive,r):r),this.history&&this.updateLatestLocation(),this.options.routeTree!==this.routeTree){this.routeTree=this.options.routeTree;let e;e=this.buildRouteTree(),this.setRoutes(e)}if(this.stores)i&&this.stores.location.set(this.latestLocation);else if(this.latestLocation){let e=this.getStoreConfig(this);this.batch=e.batch,this.stores=nt(this.latestLocation,e),ye(this)}},this.updateLatestLocation=()=>{this.latestLocation=this.parseLocation(this.history.location,this.latestLocation)},this.buildRouteTree=()=>{let e=Ve(this.routeTree,this.options.caseSensitive);return this.options.routeMasks&&Le(this.options.routeMasks,e.processedTree),{...e,resolvePathCache:je(1e3)}},this.subscribe=(e,t)=>{let n={eventType:e,fn:t};return this.subscribers.add(n),()=>{this.subscribers.delete(n)}},this.emit=e=>{for(let t of this.subscribers)if(t.eventType===e.type)try{t.fn(e)}catch(e){console.error(e)}},this.parseLocation=(e,t)=>{let n=({pathname:e,search:n,hash:r,href:i},a)=>{if(!this.rewrite&&!/[ \x00-\x1f\x7f\u0080-\uffff]/.test(e)){let i=this.options.parseSearch(n),o=this.options.stringifySearch(i);return{href:e+o+r,publicHref:e+o+r,pathname:j(e),external:!1,searchStr:o,search:y(t?.search,i),hash:j(r.slice(1)),state:b(t?.state,a)}}let o=Qe(this.rewrite,new URL(i,this.origin)),s=this.options.parseSearch(o.search),c=this.options.stringifySearch(s);return o.search=c,{href:o.href.replace(o.origin,``),publicHref:i,pathname:j(ot(o.pathname)),external:!!this.rewrite&&mt(o,this.origin),searchStr:c,search:y(t?.search,s),hash:j(o.hash.slice(1)),state:b(t?.state,a)}},r=n(e,e.state),{__tempLocation:i,__tempKey:a}=r.state;if(i&&(!a||a===this.tempLocationKey)){let e=n(i,{...i.state,__tempLocation:void 0,key:r.state.key,__TSR_key:r.state.__TSR_key});return e.maskedLocation=r,e}return r},this.matchRoutes=(e,t,n)=>typeof e==`string`?this.matchRoutesInternal({pathname:e,search:t},n):this.matchRoutesInternal(e,t),this.getMatchedRoutes=e=>{let t=Object.create(null),n=Be(L(e),this.processedTree,!0);return n&&Object.assign(t,n.rawParams),[n?.branch||[this.routesById.__root__],t,n?.route]},this.buildLocation=e=>{{let t=this.staticLocations.get(e);if(t)return t}let t=!1,n=(n={})=>{if(n.href){let e=ft(n.href,{});n={...n,to:Qe(this.rewrite,new URL(e.pathname,this.origin)).pathname,search:this.options.parseSearch(e.search),hash:e.hash.slice(1)}}let r=e._fromLocation||this._pendingLocation||this.latestLocation,i,a=()=>(t=!0,r),o=()=>i??=this.matchRoutesLightweight(a()),s=n.to?`${n.to}`:`.`,c=te(s[0]===`/`?``:n.unsafeRelative===`path`?a().pathname:n.from??o()[1],s,this.options.trailingSlash,this.resolvePathCache),l=this.routesByPath[L(c)],u=c.includes(`$`),d;if(l)d=l._branch??=We(l);else if(u)d=[];else{let[e,t,n]=this.getMatchedRoutes(c);d=e,this.options.notFoundRoute&&(!n||n.path!==`/`&&t[`**`])&&(d=[...d,this.options.notFoundRoute])}let f=u?l?._interpolation??Fe(!1,{fullPath:c},0):void 0,p;for(let e of d){let t=e.options.params?.stringify??e.options.stringifyParams;if(t){let e=o()[3];if(p??=Et(n.params,e),!_(p))break;p===e&&(p=Object.assign(v(),p));try{Object.assign(p,t(p))}catch{}}}p??=Et(n.params,Dt(n.params,f)?o()[3]:Ot);let m=e.leaveParams?c:ot(j(f?ae(c,f,p,this.pathParamsDecoder):c)),h=kt(d,e._includeValidateSearch),g=()=>{let t=o()[2];if(e._includeValidateSearch&&this.options.search?.strict){let e={};d.forEach(n=>{if(n.options.validateSearch)try{Object.assign(e,Tt(n.options.validateSearch,{...e,...t}))}catch{}}),t=e}return t},y=h.length?At(h,g(),n):n.search===!0?g():typeof n.search==`function`?n.search(g()):n.search||Ot,b=this.options.stringifySearch(y),x=n.hash===!0?a().hash:typeof n.hash==`function`?n.hash(a().hash):n.hash||void 0,S=x?`#${x}`:``,C=n.state?n.state===!0?a().state:typeof n.state==`function`?n.state(a().state):n.state:Ot,w=`${m}${b}${S}`,T,E,D=!1;if(this.rewrite){let e=new URL(w,this.origin),t=e.origin,n=$e(this.rewrite,e);T=ht(e),mt(n,t)?(E=n.href,D=!0):E=ot(ht(n))}else T=M(w),E=T;return{publicHref:E,href:T,pathname:m,search:y,searchStr:b,state:C,hash:x??``,external:D,unmaskOnReload:n.unmaskOnReload}},r=n(e);if(e.mask)r.maskedLocation=n({from:e.from,...e.mask});else if(this.options.routeMasks){let t=Re(r.pathname,this.processedTree);if(t){let i=Object.assign(v(),t.rawParams),{from:a,params:o,...s}=t.route,c=Et(o,i);r.maskedLocation=n({from:e.from,...s,params:c})}}return!t&&e._fromLocation&&this.staticLocations.set(e,r),r},this.commitLocation=async({viewTransition:e,ignoreBlocker:t,...n})=>{let r=n.maskedLocation??n;if(r.external)return St(this,r.publicHref,{replace:n.replace,ignoreBlocker:t});let i,a=L(this.latestLocation.href)===L(n.href)&&S(vt(n.state),vt(this.latestLocation.state)),o=this._commitPromise,s,c=new Promise(e=>{s=e});if(c.resolve=()=>{s(),o?.resolve()},this._commitPromise=c,a)this.load();else{let{maskedLocation:r,hashScrollIntoView:a,...o}=n;r&&(o={...r,state:{...r.state,__tempKey:void 0,__tempLocation:{...o,search:o.searchStr,state:{...o.state,__tempKey:void 0,__tempLocation:void 0,__TSR_key:void 0,key:void 0}}}},(o.unmaskOnReload??this.options.unmaskOnReload??!1)&&(o.state.__tempKey=this.tempLocationKey)),o.state={...o.state,__hashScrollIntoViewOptions:a??this.options.defaultHashScrollIntoView??!0},this.shouldViewTransition=e,i=n.replace?`REPLACE`:`PUSH`,this.history[i===`REPLACE`?`replace`:`push`](o.publicHref,o.state,{ignoreBlocker:t}),this.history.subscribers.size||this.load({action:{type:i}})}return this._scroll.n=n.resetScroll??!0,this._commitPromise},this.buildAndCommitLocation=({replace:e,resetScroll:t,hashScrollIntoView:n,viewTransition:r,ignoreBlocker:i,...a}={})=>{let o=this.buildLocation({...a,_includeValidateSearch:!0});this._pendingLocation=o;let s=this.commitLocation({...o,viewTransition:r,replace:e,resetScroll:t,hashScrollIntoView:n,ignoreBlocker:i});return queueMicrotask(()=>{this._pendingLocation===o&&(this._pendingLocation=void 0)}),s},this.navigate=async({to:e,reloadDocument:t,href:n,publicHref:r,...i})=>{let a=n?O(n):void 0;if(a||t){if(e!==void 0||!n){let t=this.buildLocation({to:e,...i}),a=t.maskedLocation??t;n??=a.publicHref,r??=a.publicHref}let t=!a&&r?r:n;return St(this,t,i)}return this.buildAndCommitLocation({...i,href:n,to:e,_isNavigate:!0})},this.load=async e=>{this.updateLatestLocation(),e?.action&&(this._scroll.h=e.action.type===`PUSH`||e.action.type===`REPLACE`),await mn(this,e)},this.startViewTransition=e=>{let t=this.shouldViewTransition??this.options.defaultViewTransition;if(this.shouldViewTransition=void 0,t&&typeof document.startViewTransition==`function`){let n;if(typeof t==`object`&&window.CSS?.supports?.(`selector(:active-view-transition-type(a))`)){let r=this.latestLocation,i=this.stores.resolvedLocation.get(),a=typeof t.types==`function`?t.types(_t(r,i)):t.types;if(a===!1)return e();n={update:e,types:a}}else n=e;return document.startViewTransition(n).updateCallbackDone}return e()},this.invalidate=e=>{let t=this._committed,n=e?.filter,r=this._preloads,i=new Set,a=e=>{(!n||n(e))&&i.add(e.id)};t.forEach(a),this._cache.forEach(a),r?.forEach(e=>e.forEach(a)),this._tx?.[3].forEach(a);let o=[];for(let[e,t]of r??[])t.some(e=>i.has(e.id))&&(r.delete(e),o.push(e));let s=t=>{if(i.has(t.id)){let n=this.routesById[t.routeId],r={...t,invalid:!0,...(e?.forcePending||t.status===`error`||t.status===`notFound`)&&gt(n)?{status:`pending`,error:void 0}:void 0};return t._flight=void 0,r}return t};this._committed=t.map(s);for(let[t,n]of this._cache)i.has(t)&&(n.invalid=!0,e?.forcePending&&(n.status=`pending`));for(let e of i){let t=this._flights?.get(e);this._flights?.delete(e),t&&!t[2]&&o.push(t[1])}for(let e of o)e.abort();return this.shouldViewTransition=!1,this.load({sync:e?.sync})},this.resolveRedirect=e=>{let t=e.options,n=e.headers.get(`Location`)||t.href;if(!n){let e=this.buildLocation(t);n=(e.maskedLocation??e).publicHref||`/`}let r;if(k.test(n)||(r=O(n))&&!this.protocolAllowlist.has(r))throw Error(`Redirect blocked: unsafe protocol`);if(r===`http:`||r===`https:`){let e=new URL(n);e.pathname.startsWith(`//`)?n=e.href:mt(e,this.origin)||(n=ht(e),r=void 0)}return r&&(t.reloadDocument=!0),t.href=n,e.headers.set(`Location`,n),e},this.clearCache=e=>{let t=this._cache,n=this._preloads,r=e?.filter,i=[],a=[];for(let[e,n]of t)(!r||r(n))&&(a.push(e),i.push(n));let o=[];for(let[e,t]of n??[])(!r||t.some(r))&&(o.push(e),i.push(...t));for(let e of a)t.delete(e);for(let e of o)n.delete(e);for(let e of i){let t=e._flight;e._flight=void 0,t&&!--t[2]&&(this._flights?.get(e.id)===t&&this._flights.delete(e.id),o.push(t[1]))}for(let e of o)e.abort()},this.loadRouteChunk=U,this.preloadRoute=e=>hn(this,e),this.matchRoute=(e,t)=>{let n={...e,to:e.to?te(e.from||``,e.to,this.options.trailingSlash,this.resolvePathCache):void 0,params:e.params||{},leaveParams:!0},r=this.buildLocation(n),i=this.stores.status.get()===`pending`;if(t?.pending&&!i)return!1;let a=t?.pending??!i?this.latestLocation:this.stores.resolvedLocation.get()||this.stores.location.get(),o=ze(r.pathname,t?.caseSensitive??!1,t?.fuzzy??!1,a.pathname,this.processedTree);return!o||e.params&&!S(o.rawParams,e.params,!0)?!1:t?.includeSearch??!0?S(a.search,r.search,!0)?o.rawParams:!1:o.rawParams},this.getStoreConfig=t,e.pathParamsAllowedCharacters?.length&&(this.pathParamsDecoder=ne(e.pathParamsAllowedCharacters)),this.update({defaultPreloadDelay:50,defaultPendingMs:1e3,defaultPendingMinMs:500,context:void 0,...e,caseSensitive:e.caseSensitive??!1,notFoundMode:e.notFoundMode??`fuzzy`,stringifySearch:e.stringifySearch??Te,parseSearch:e.parseSearch??we,protocolAllowlist:e.protocolAllowlist??D}),self.__TSR_ROUTER__=this}isShell(){return!!this.options.isShell}get state(){return this.stores.__store.get()}setRoutes(e){Object.assign(this,e),this.lightweightCache=new WeakMap,this.staticLocations=new WeakMap;let t=this.options.notFoundRoute;t&&(t.init(99999999999),this.routesById[t.id]!==t&&(t._interpolation=Fe(!1,t,0)),this.routesById[t.id]=t)}matchRoutesInternal(e,t){let[n,r,i]=this.getMatchedRoutes(e.pathname),a=n,o=!1;(i?i.path!==`/`&&r[`**`]:L(e.pathname))&&(this.options.notFoundRoute?a=[...a,this.options.notFoundRoute]:o=!0);let s=o?jt(this.options.notFoundMode,a):void 0,c=Array(a.length),l=this._committed,u=(e,t)=>{let n=l[t];return n?.routeId===e.id?n:e===this.options.notFoundRoute?l.find(t=>t.routeId===e.id):void 0},d;for(let n=0;n<a.length;n++){let i=a[n],o=c[n-1],l,f,p;{let n=o?.search??e.search,r=o?._strictSearch??void 0;try{let e=Tt(i.options.validateSearch,{...n})??void 0;l={...n,...e},f={...r,...e}}catch(e){let r=e;if(e instanceof Ct||(r=new Ct(e.message,{cause:e})),t?.throwOnError)throw r;l=n,f={},p=r}}let m=``,h=``;try{m=i.options.loaderDeps?.({search:l})??``,h=m&&JSON.stringify(m)||``}catch(e){if(t?.throwOnError)throw e;p??=e}let g=v(),_=i._interpolation?ae(i.fullPath,i._interpolation,r,this.pathParamsDecoder,g):i.fullPath,x=i.id+_+h,S=u(i,n),C=this._cache.get(x)??(S?.id===x?S:void 0);d=C?._strictParams??Object.assign(g,d);let w;if(!C)try{Mt(i,d)}catch(e){if(w=se(e)||Ae(e)?e:new wt(e.message,{cause:e}),t?.throwOnError)throw w}let T=S?`stay`:`enter`,E;if(C)E={...C,cause:T,search:y(S?S.search:C.search,l),_strictSearch:f,searchError:p};else{let e=gt(i)?`pending`:`success`;E={id:x,ssr:i.options.ssr,index:n,routeId:i.id,params:S?.params??d,_strictParams:d,pathname:_,updatedAt:Date.now(),search:S?y(S.search,l):l,_strictSearch:f,searchError:p,status:e,isFetching:!1,error:void 0,paramsError:w,context:{},abortController:t?._controller??new AbortController,cause:T,loaderDeps:S?b(S.loaderDeps,m):m,invalid:!1,preload:!1,staticData:i.options.staticData||{},fullPath:i.fullPath}}let D=s===i.id;E._notFound&&!D&&(E.error=void 0),E._notFound=D,c[n]=E}for(let e=0;e<c.length;e++){let n=c[e];n.params=n.cause===`stay`?y(n.params,d):d,t?._controller&&(n.context={})}return c}matchRoutesLightweight(e){let t=m(this.stores.ids.get()),n=t?this.stores.byRoute.get(t).get():void 0,r=n?.id,i=this.lightweightCache.get(e);if(i&&i[0]===r)return i[1];let[a,o]=this.getMatchedRoutes(e.pathname),s=m(a),c={...e.search};for(let e of a)try{Object.assign(c,Tt(e.options.validateSearch,c))}catch{}let l=n&&n.routeId===s.id&&n.pathname===e.pathname,u;if(l)u=n.params;else{let e=o;for(let t of a)try{Mt(t,e)}catch{}u=e}let d=[a,s.fullPath,c,u];return this.lightweightCache.set(e,[r,d]),d}};async function St(e,t,{replace:n,ignoreBlocker:r}){if(!A(t,e.protocolAllowlist)){if(!r){let t=e.history._getBlockers();for(let r of t)if(r?.blockerFn&&await r.blockerFn({currentLocation:e.history.location,nextLocation:e.history.location,action:n?`REPLACE`:`PUSH`}))return}e.history._ignoreNextBeforeUnload?.(t),n?window.location.replace(t):window.location.href=t}}var Ct=class extends Error{},wt=class extends Error{};function Tt(e,t){if(e==null)return{};if(`~standard`in e){let n=e[`~standard`].validate(t);if(n instanceof Promise)throw new Ct(`Async validation not supported`);if(n.issues)throw new Ct(JSON.stringify(n.issues,void 0,2),{cause:n});return n.value}return`parse`in e?e.parse(t):typeof e==`function`?e(t):{}}function Et(e,t){if(e===void 0||e===!0)return t;let n=Object.create(null);return e===!1||e===null?n:typeof e==`function`?(Object.assign(n,t),Object.assign(n,e(n))):Object.assign(n,t,e)}function Dt(e,t){return typeof e==`function`?!0:!t||e===!1||e===null?!1:e===void 0||e===!0||t.some(t=>typeof t!=`string`&&!g.call(e,t[1]))}var Ot=Object.freeze({});function kt(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e[r].options;`search`in i?i.search?.middlewares&&n.push(...i.search.middlewares):(i.preSearchFilters||i.postSearchFilters)&&n.push(({search:e,next:t})=>{let n=t(i.preSearchFilters?i.preSearchFilters.reduce((e,t)=>t(e),e):e);return i.postSearchFilters?i.postSearchFilters.reduce((e,t)=>t(e),n):n});let a=i.validateSearch;t&&a&&n.push(({search:e,next:t,meta:n})=>{let r=t(e);try{let e=Tt(a,r);if(n&&e)for(let t in e)t in r||(n.defaulted||=new Map).set(t,e[t]);return{...r,...e}}catch{}return r})}return n}function At(e,t,n){let r=(t,i,a)=>{if(t>=e.length){if(!n.search)return{};if(n.search===!0)return i;let e=h(n.search,i);return a&&(a.explicit=e),e}return e[t]({search:i,next:(e,n)=>{if(n){let n=a||{};return{search:r(t+1,e,n),meta:n}}return r(t+1,e,a)},meta:a})};return r(0,t)}function jt(e,t){if(e!==`root`){let e;for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.options.notFoundComponent)return r.id;e||=r.children&&r.id}if(e)return e}return Oe}function Mt(e,t){let n=e.options.params?.parse??e.options.parseParams;n&&Object.assign(t,n(t))}function Nt(e,t){return e.options[t]?.preload?.()}function Pt(e,t){let n=Nt(e,`component`),r=Nt(e,`pendingComponent`);return t&&(r?r=r.then(t):t()),n&&r?Promise.all([n,r]).then(()=>{}):n??r}function U(e,t,n){let r=()=>t===!1?void 0:t?Nt(e,t):Pt(e,n),i=e._lazy;if(i)return i===!0?r():i.then(r);if(!e.lazyFn)return r();let a=e.lazyFn().then(t=>{{let{id:n,...r}=t.options;Object.assign(e.options,r),e._lazy=!0}},t=>{throw e._lazy=void 0,t});return e._lazy=a,a.then(r)}function Ft(e){let t=e.findIndex(e=>e.status!==`success`||e._notFound)+1;return t&&t<e.length?e.slice(0,t):e}function It(e,t,n){let r=e._tx;return t&&r?.[2]===n&&!r[3].some(e=>e.routeId===t)}var W=0,G=1,Lt=2,K=3,q=[4];function Rt(e){return typeof e[0]==`number`}function J(e,t){return t.aborted?Promise.race([Promise.reject(t),e]):new Promise((n,r)=>{let i=()=>r(t);t.addEventListener(`abort`,i,{once:!0}),Promise.resolve(e).then(n,r).then(()=>t.removeEventListener(`abort`,i))})}function Y(e,t){return e.routesById[t.routeId]}function zt(e,t,n){return Ae(e)?[K,e]:se(e)?(e.routeId||=n,[Lt,e]):t?(typeof e?.then==`function`&&(e=Error(`A Promise was thrown`,{cause:e})),[G,e]):[W,e]}function Bt(e,t){let n=zt(t,!0,e.id);if(n[0]!==G)return n;try{e.options.onError?.(n[1])}catch(t){n=zt(t,!0,e.id)}return n}function Vt(e,t,n,r,i){return i[0].signal.aborted?q:en(e,t,n,Bt(n,r),i)}async function Ht(e,t,n,r,i,a){let[o,s]=t,c=n[0].signal,l=!!n[3];for(let i=n[6]??0;i<r;i++){let r=s[i],u=Y(e,r);r.abortController=n[0];let d=s[i-1]?.context??e.options.context??{},f={params:r.params,location:o,navigate:t=>e.navigate({...t,_fromLocation:o}),buildLocation:e.buildLocation,cause:l?`preload`:r.cause,abortController:n[0],preload:l,matches:s,routeId:u.id};try{let e=r._ctx||=u.options.context?u.options.context({...f,deps:r.loaderDeps,context:d})||{}:void 0;r.context={...d,...e}}catch(a){return X(e,r),[i,Vt(e,t,u,a,n)]}if(c.aborted)return[i,q];let p=r.paramsError??r.searchError;if(p!==void 0)return X(e,r),[i,Vt(e,t,u,p,n)];let m=u.options.beforeLoad;if(!m)continue;let h=r.status;i>=a&&(r.status=`pending`,n[7]?.());try{Gt(e,r,`beforeLoad`,n[0]);let a=m({...f,search:r.search,context:r.context,...e.options.additionalContext}),o=await(typeof a?.then==`function`?J(a,c):a);if(c.aborted)return[i,q];let s=en(e,t,u,zt(o,!1,u.id),n);if(s[0]!==W)return X(e,r),[i,s];r.context={...r.context,...o}}catch(a){return X(e,r),[i,Vt(e,t,u,a,n)]}finally{r.status=h,Gt(e,r,!1,n[0])}}i()}function Ut(e,t,n){if(!(!n||--n[2])){if(e._flights?.get(t.id)===n){let n=e._tx;if(n&&!n[0].signal.aborted&&!n[3].includes(t)&&n[3].some(e=>e.id===t.id)&&n[3].some(e=>e.isFetching===`beforeLoad`))return;e._flights.delete(t.id)}return n[1]}}function X(e,t){let n=t._flight;t._flight=void 0,Ut(e,t,n)?.abort()}function Z(e,t,n,r){let i=[];for(let a of t)if(!n?.includes(a)){let t=a._flight;if(a._flight=void 0,r&&t?.[2]===1&&e._flights?.get(a.id)===t&&n?.some(e=>e.id===a.id))t[2]=0;else{let n=Ut(e,a,t);n&&i.push(n)}}for(let e of i)e.abort()}function Wt(e){for(let t of e){let e=t._flight;e&&e[2]++}}function Gt(e,t,n,r){if(t.isFetching=n,r&&e._tx?.[0]!==r)return;let i=e.stores.byRoute.get(t.routeId),a=i?.get();a?.id===t.id&&i.set({...a,isFetching:n})}function Kt(e,t,n,r,i,a,o){let s=t[0];return{params:n.params,location:s,navigate:t=>e.navigate({...t,_fromLocation:s}),cause:o?`preload`:n.cause,abortController:i,preload:o,deps:n.loaderDeps,parentMatchPromise:a,context:n.context,route:r,...e.options.additionalContext}}async function qt(e,t,n,r,i,a,o){let s=o[0],c=s.signal;if(c.aborted)return q;if(!i)return[W,void 0];let l=n._flight;Gt(e,n,`loader`,s);try{if(!l){let s=new AbortController;l=[Promise.resolve().then(()=>i(Kt(e,t,n,r,s,a,!!o[3]))).then(e=>zt(e,!1,r.id),e=>zt(e,!0,r.id)).then(t=>(t[0]!==W&&e._flights?.get(n.id)===l&&(e._flights.delete(n.id),l[2]||s.abort()),t[0]===G&&l[2]?Bt(r,t[1]):t)),s,1],(e._flights??=new Map).set(n.id,l)}return n._flight=l,n.abortController=l[1],en(e,t,r,await J(l[0],c),o)}catch(t){if(t!==c||!c.aborted)throw t;return X(e,n),q}finally{Gt(e,n,!1,s)}}function Jt(e,t,n){t[0]!==K&&(e.status=`success`,e.error=void 0,t[0]===W?(e.loaderData=t[1],e.invalid=!1,e.updatedAt=Date.now(),e.preload=n):e.invalid=!0)}function Yt(e,t,n){let r=e._cache.get(t.id);if(r!==n||e._committed.some(e=>e.id===t.id&&e._flight===t._flight))return;let i={...t,_notFound:void 0,context:{}};i._flight&&i._flight[2]++,e._cache.set(t.id,i),r&&X(e,r)}function Xt(e,t){return t[0]===G||t[0]===Lt?{...e,status:t[0]===G?`error`:`notFound`,error:t[1],_flight:void 0}:e}function Zt(e,t,n,r,i,a,o){let s=t[1][n],c=Y(e,s),l=!!a[3],u=e._cache.get(s.id),d,f=!1,p;try{if(s.status===`success`&&(d=c.options.shouldReload,typeof d==`function`&&(d=d(Kt(e,t,s,c,a[0],i,l))),a[0].signal.aborted&&(p=q)),!p){if(s.status!==`success`)f=!0;else{let t=l||s.preload?c.options.preloadStaleTime??e.options.defaultPreloadStaleTime??3e4:c.options.staleTime??e.options.defaultStaleTime??0;f=!!(s.invalid||d||d===void 0&&Date.now()-s.updatedAt>=t&&(a[5]||s.cause===`enter`||a[2].some(e=>e.routeId===s.routeId&&e.id!==s.id)))}}}catch(n){s.invalid=!0,X(e,s),p=Vt(e,t,c,n,a)}let m=c.options.loader,h=typeof m==`function`,g=h?m:m?.handler,_=!l||c.options.preload!==!1,v=_&&m?e._flights?.get(s.id):void 0;v===s._flight||p?v=void 0:v&&!f&&!l&&d===void 0?f=!0:f||(v=void 0);let y=!(!m||!f||s.status!==`success`||l||a[4]||((h?void 0:m.staleReloadMode)??e.options.defaultStaleReloadMode)===`blocking`),b=f&&_,x=b&&!y&&(s.status!==`success`||!!m),S=n>=o?a[7]:void 0,C=c.lazyFn&&c._lazy!==!0?S:void 0;if(b&&!m&&(s.invalid=!1,s.updatedAt=Date.now()),v&&v[2]++,x){let t=s._flight;s._flight=v,Ut(e,s,t)?.abort(),n>=o&&(s.status=`pending`),S?.()}b||(s.isFetching=!1);let w=!p&&x?qt(e,t,s,c,g,i,a).then(t=>(Jt(s,t,l),t[0]===W&&(m&&!a[0].signal.aborted&&Yt(e,s,u),n>=o&&(s.status=`pending`)),t)):Promise.resolve(p??[W,s.loaderData]),T=(async()=>{try{let e=U(c,void 0,C);e&&await J(e,a[0].signal)}catch(r){if(!t[1].some((e,t)=>t<=n&&(e.status===`error`||e.status===`notFound`||e._notFound)))return[n,Vt(e,t,c,r,a)]}let r=await w;x&&r[0]===W&&s.status===`pending`&&!a[0].signal.aborted&&(s.status=`success`,S?.())})();if(r.push([n,w,T]),!y)return w.then(e=>Xt(s,e));let E={...s,status:`pending`,preload:!1,_flight:v};s.invalid=!1,s.isFetching=`loader`;let D=qt(e,t,E,c,g,i,a).then(e=>(s.isFetching=!1,Jt(E,e,!1),e));return(t[2]??=[]).push([n,D,T,E]),D.then(e=>Xt(E,e))}async function Qt(e,t,n,r,i=0){let a=n?.[1][1],o=a?.routeId?t.findIndex(e=>e.routeId===a.routeId):n?.[0]??t.length-1;o<0&&(o=0);for(let n=o;n>=0;n--){let i=Y(e,t[n]);try{let e=U(i,!1);e&&await J(e,r)}catch(e){if(e===r&&r.aborted)throw e}if(i.options.notFoundComponent)return n}return a?.routeId?o:i}function Q(e,t){t[2]&&=(Z(e,t[2].map(e=>e[3])),void 0)}async function $t(e,t,n,r){let i;try{await Promise.all(e.map(e=>e[1].then(async t=>{let a=e[0];if(!(r&&a>=await r)){if(t[0]>=K)throw[a,t];!i&&t[0]!==W&&(i=[a,t],await Promise.all((n??[]).map(e=>{if(!(e[0]<=a))return e[1].then(t=>{if(t[0]===K)throw[e[0],t]})})))}})))}catch(e){return e}return t??i}function en(e,t,n,r,i,a){for(;r[0]===K;){let o=r[1],s=o.options;try{if((s.href||o.headers.has(`Location`))&&(e.resolveRedirect(o),s.reloadDocument)||(s.reloadDocument?i[3]:i[1]>=20))return r;let n=e.buildLocation({...s,_fromLocation:t[0],_includeValidateSearch:!0}),a=n.maskedLocation??n;if(a.external){let t=o.clone();return t.options={...s},t.headers.set(`Location`,a.publicHref),e.resolveRedirect(t),i[3]?[K,t]:[K,t,a]}return[K,o,n]}catch(e){r=a?[G,e]:Bt(n,e),a=!0}}return r}async function tn(e,t,n,r,i,a){let o=t[1],s=await i,c=!1,l=o.findIndex(e=>e._notFound),u=t=>t[1][0]===Lt?Qt(e,o,t,r.signal):t[0],d=l<0?o.length:l;if((s?.[1][0]??0)>=K)d=0;else if(s){d=s[2]??=await u(s);for(let e of n){if(e[0]>=d)break;let t=await e[1];if(t[0]!==W&&t[0]<K&&!(`loaderData`in o[e[0]])){s=[e[0],t],d=s[2]=await u(s);break}}}for(let e of n){if(e[0]>=d)break;let t=await e[2];if(t){s=t;break}}if((s?.[1][0]??0)>=K){let n=s[1];if(n[0]!==K||n[1].options.reloadDocument||n[2])return Q(e,t),n;c=!0,s=[0,[G,Error(`Too many redirects`)]]}let f=s?s[2]??await u(s):l;if(f>=0){let i=s?.[1],l=i?.[0],u=o[f],d=i?.[1],p=()=>{i&&(u._notFound=void 0,l===G?u.status=`error`:(d.routeId=u.routeId,u.routeId===e.routeTree.id?(u.status=`success`,u._notFound=!0):u.status=`notFound`),u.error=d,u.isFetching=!1)};p(),i||a?.();let m=Y(e,u);try{await J(i?Promise.resolve().then(()=>U(m,l===G?`errorComponent`:`notFoundComponent`)):Promise.all([U(m),U(m,`notFoundComponent`)]),r.signal)}catch(n){if(n===r.signal&&r.signal.aborted)return Q(e,t),q}i?c&&(r.abort(),await Promise.all([...n.map(e=>e[1]),...n.map(e=>e[2]),...(t[2]??[]).map(e=>e[1])]),Q(e,t),Z(e,o),p()):u.status=`success`}return t}async function nn(e,t,n,r=0,i=t[1].length){let a=t[1];for(let t=r;t<i;t++){let r=a[t],i=Y(e,r).options;if(i.head||i.scripts)try{let t={ssr:e.options.ssr,matches:a,match:r,params:r.params,loaderData:r.loaderData},[o,s]=await J(Promise.all([i.head?.(t),i.scripts?.(t)]),n);r.meta=o?.meta,r.links=o?.links,r.headScripts=o?.scripts,r.styles=o?.styles,r.scripts=s}catch(e){if(e===n&&n.aborted)break;console.error(e)}if(r.status!==`success`||r._notFound)break}return t}async function rn(e,t,n,r){let i=[t,n],a=r[0].signal,o;try{let t=e.stores.matches.get(),s=n.findIndex(e=>e._notFound);if(e.options.notFoundMode!==`root`&&s>=0){let t=await Qt(e,n,void 0,a,s);n[s]._notFound=void 0,n[t]._notFound=!0,s=t}let c=s<0?n.length:s+1,l=0;for(;l<c&&l!==s;){let e=n[l],i=r[2][l],a=t[l];if(i?.id!==e.id||i.status!==`success`||e.preload||a?.id!==e.id||a.status!==`success`||(l++,i._notFound||a._notFound))break}let u=[],d=r[6]??0,f=d?Promise.resolve(n[d-1]):void 0,p=()=>{for(let t=d;t<c&&!a.aborted;t++)f=Zt(e,i,t,u,f,r,l)},m=await Ht(e,i,r,c,p,l);if(m){if(r[4]=!0,c=m[0],m[1][0]===Lt){let t=await Qt(e,n,m,a);m[2]=t,c=Math.min(c,t+1)}else m[1][0]>=K&&(c=0);p()}if(!a.aborted&&!r[3]){let t=[];for(let[n,r]of e._flights??[])r[2]||(e._flights.delete(n),t.push(r[1]));for(let e of t)e.abort()}let h=tn(e,i,u,r[0],$t(u,m,i[2]),r[7]);i[2]?.length&&(i[3]=$t(i[2],void 0,void 0,h.then(e=>Rt(e)?0:Ft(n).length,()=>0))),o=await h}catch(t){if(Q(e,i),t===a&&a.aborted)return q;throw t}return Rt(o)?o:nn(e,o,a,r[6]===n.length?r[6]:0)}function an(e,t){if(e._tx!==t)return;let n=t[3],r=e.stores.matches.get(),i=e._pending;for(let a=0;a<n.length;a++){let o=n[a],s=o.status===`success`&&!o._notFound,c=r[a]?.id===o.id&&r[a]?.status===`pending`;if(s&&!c)continue;let l=Y(e,o),u=s||o.invalid?0:l.options.pendingMs??e.options.defaultPendingMs,d=l.options.pendingComponent??e.options.defaultPendingComponent;if(!d||typeof u!=`number`||u===1/0){i&&(i[0]=t,i[2]=0,i[4]=!0);return}let f=l.options.pendingMinMs??e.options.defaultPendingMinMs??0,p=!1;if(i?.[1]===o.id?(p=i[0]!==t,i[0]=t):(clearTimeout(i?.[3]),e._pending=i=void 0),i||(e._pending=i=[t,o.id,c?Date.now()+f:t[4]+u,void 0,c||void 0,d]),i[4]&&!p&&i[5]===d)return;if(i[5]=d,!i[4]){clearTimeout(i[3]);let n=i[2]-Date.now();if(n>0){i[3]=setTimeout(()=>an(e,t),n);return}i[2]=0}let m=n.map(e=>({...e,_flight:void 0}));m[a].status=`pending`;let h=i[4]=e.startTransition(()=>e.stores.setMatches(m),m).then(t=>(t&&e._pending===i&&i[4]===h&&!i[2]&&(i[2]=Date.now()+f),t));return}}function on(e,t){let n=e._pending;e._tx!==t&&e._tx?.[3].some(e=>e.id===n?.[1])||(clearTimeout(n?.[3]),e._pending=void 0)}async function sn(e,t){let n=e._pending;if(!n)return;clearTimeout(n[3]);let r=n[2]-Date.now();if(!n[4]||r<=0||!Ft(t[3]).some(e=>e.id===n[1]))return;let i;try{await J(new Promise(e=>{i=setTimeout(e,r)}),t[0].signal)}catch{}clearTimeout(i)}function cn(e,t){e._committed=t,e.stores.setMatches(t)}function ln(e,t,n,r){let i=e._committed,a=e._lifecycleEnd,o=e._cache;for(let e of n)e.preload=!1,r&&(e._assetEnd=void 0);let s=Ft(n).length,c=new Map;{let t=Date.now(),r=new Set;for(let e=0;e<n.length;e++){let t=n[e];(e<s||t.status===`success`)&&r.add(t.id)}for(let n of[...i,...o.values()]){if(n.status!==`success`||r.has(n.id))continue;let i=Y(e,n);!i.options.loader||t-n.updatedAt>=(n.preload?i.options.preloadGcTime??e.options.defaultPreloadGcTime??3e5:i.options.gcTime??e.options.defaultGcTime??3e5)||c.set(n.id,o.get(n.id)===n?n:{...n,_flight:void 0,isFetching:!1,context:{}})}}t[3]=[],e._cache=c;let l=e._lifecycleEnd=yt(n);cn(e,n),Z(e,[...o.values(),...i].filter(e=>e._flight&&c.get(e.id)!==e),n),bt(e,i,n,a,l,t)}async function un(e,t){let n=e._tx;for(;n&&n!==t;)t=n,await n[5],n=e._tx}function dn(e,t,n){let r=n[1].options,i=n[2];if(!i)return e.navigate({...r,replace:!0,ignoreBlocker:!0});if(r.reloadDocument)return e.navigate({href:(i.maskedLocation??i).publicHref,reloadDocument:!0,replace:!0,ignoreBlocker:!0});i._redirects=t[1]+1,e._pendingLocation=i;let a=e.commitLocation({...i,viewTransition:r.viewTransition,replace:!0,resetScroll:r.resetScroll,hashScrollIntoView:r.hashScrollIntoView,ignoreBlocker:!0});return queueMicrotask(()=>{e._pendingLocation===i&&(e._pendingLocation=void 0)}),a}async function fn(e,t,n,r,i){let a=n.map(e=>({...e}));Wt(a);for(let t of r)X(e,a[t[0]]),a[t[0]]=t[3];let o=[t[2],a],s;try{s=await tn(e,o,r,t[0],i)}catch(t){throw Z(e,a),t}if(Rt(s))Z(e,a),s[0]===K&&e._tx===t&&e._committed===n&&await dn(e,t,s);else if(await nn(e,s,t[0].signal),e._tx!==t||e._committed!==n)Z(e,a);else{for(let t of a){let n=e._cache.get(t.id);n?._flight&&n._flight===t._flight&&(e._cache.delete(t.id),X(e,n))}cn(e,a),Z(e,n,a)}}async function pn(e,t,n,r,i,a){let o=await rn(e,t[2],t[3],[t[0],t[1],e._committed,void 0,i,n,a,r]);if(Rt(o)){let n=o[0]===K&&e._tx===t;if((!n||o[1].options.reloadDocument)&&on(e,t),Z(e,t[3]),t[3]=[],!n)return;if(e._tx!==t){on(e,t);return}await dn(e,t,o);return}let s=o[1];if(e._tx===t&&await sn(e,t),e._tx!==t){on(e,t),Z(e,s),Q(e,o);return}let c=t[2],l=_t(c,e.stores.resolvedLocation.get()),u=o[2];await e.startViewTransition(async()=>{if(e._tx===t&&await sn(e,t),e._tx!==t){on(e,t),Z(e,s),Q(e,o);return}let n=await e.startTransition(()=>{on(e,t),ln(e,t,s,a),e._tx===t&&(e.emit({type:`onLoad`,...l}),e._tx===t&&e.emit({type:`onBeforeRouteMount`,...l}))},s);e._tx===t?(u?.length&&fn(e,t,s,u,o[3]).catch(console.error),e.batch(()=>{e.stores.resolvedLocation.set(c),e.stores.status.set(`idle`),e._tx===t&&e.emit({type:`onResolved`,...l}),n&&e._tx===t&&e.emit({type:`onRendered`,...l})}),e._tx===t&&(e._commitPromise?.resolve(),e._commitPromise=void 0)):Q(e,o)})}async function mn(e,t){let n=e._tx,r=e.stores.resolvedLocation.get(),i=r??e.stores.location.get(),a=e.latestLocation,o=e._pendingLocation,s=o?.href===a.href?o._redirects??0:0,c=e._handoff,l=c?.[0](),u=new AbortController,d=e._preflight;if(e._preflight=u,l||c?.[1](),d?.abort(),!u.signal.aborted){let t=_t(a,r);e.emit({type:`onBeforeNavigate`,...t}),u.signal.aborted||e.emit({type:`onBeforeLoad`,...t})}if(u.signal.aborted){await un(e,n);return}let f=i.href===a.href,p=u,m=e.matchRoutes(a,{_controller:u});Wt(m);let h=l?c[1](m):void 0;if(h?p=l:l?.abort(),u.signal.aborted){Z(e,m),await un(e,n);return}e._preflight=void 0;let g,_=()=>pn(e,y,f,()=>an(e,y),t?.sync,h),v=t?.sync?new Promise(e=>g=e):Promise.resolve().then(_),y=[p,s,a,m,Date.now(),v.then(()=>un(e,y))];if(e._tx=y,n){for(let t of e.stores.matches.get()){if(e._tx!==y)break;t.isFetching&&Gt(e,t,!1)}n[0].abort(),Z(e,n[3],y[3],!0)}e._tx===y?(e.batch(()=>{e.stores.status.set(`pending`),e.stores.location.set(a)}),(h||!e._committed.length&&m[0]?.status!==`success`&&!m.some(e=>e._notFound))&&an(e,y),g?.(_()),await y[5]):(Z(e,y[3]),y[3]=[],g?.(),await un(e,y))}async function hn(e,t){let n=e.buildLocation(t);for(let t=0;;t++){let r=e._committed,i=new AbortController,a,o,s;try{try{a=e.matchRoutes(n,{_controller:i}),Wt(a),o=(e._preloads??=new Map).set(i,a),s=await rn(e,n,a,[i,t,r,!0])}finally{o&&(o=o.delete(i),Z(e,a)),i.abort()}if(!Rt(s))return s[1];if(!o||s.length<3)return;n=s[2]}catch(e){se(e)||console.error(e);return}}}var gn=`Error preloading route! ☝️`,_n=class{get to(){return this._to}get id(){return this._id}get path(){return this._path}get fullPath(){return this._fullPath}constructor(e){if(this.init=e=>{this.originalIndex=e,this._branch=void 0;let t=this.options,n=!t?.path&&!t?.id;this.parentRoute=this.options.getParentRoute?.(),n?this._path=Oe:this.parentRoute||P();let r=n?Oe:t?.path;r&&r!==`/`&&(r=I(r));let i=t?.id||r,a=n?Oe:F((this.parentRoute.id===`__root__`?``:this.parentRoute.id)+`/`+(i??``));r===`__root__`&&(r=`/`);let o=a===`__root__`?`/`:r===void 0?this.parentRoute.fullPath:F(this.parentRoute.fullPath+`/`+r);this._path=r,this._id=a,this._fullPath=o,this._to=L(o)},this.addChildren=e=>this._addFileChildren(e),this._addFileChildren=e=>(Array.isArray(e)&&(this.children=e),typeof e==`object`&&e&&(this.children=Object.values(e)),this),this._addFileTypes=()=>this,this.updateLoader=e=>(Object.assign(this.options,e),this),this.update=e=>(Object.assign(this.options,e),this),this.lazy=e=>(this.lazyFn=e,this),this.redirect=e=>ke({from:this.fullPath,...e}),this.options=e||{},this.isRoot=!e?.getParentRoute,e?.id&&e?.path)throw Error(`Route cannot have both an 'id' and a 'path' option.`)}},vn=class extends _n{constructor(e){super(e)}},yn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),bn=o(((e,t)=>{t.exports=yn()})),xn=d.createContext(null);function Sn(e){return d.useContext(xn)}function Cn(e,t){let n=e.stores.location,r=new Set,i,a,o=n=>{It(e,t,n)||(i=n,r.forEach(e=>e()))};return[()=>i??n.get(),e=>(r.size||(i=n.get(),a=n.subscribe(o).unsubscribe),r.add(e),()=>{r.delete(e),r.size||(a(),i=void 0)})]}var wn=d.createContext(void 0),Tn=d.createContext(void 0),En=o((e=>{var t=u();function n(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var r=typeof Object.is==`function`?Object.is:n,i=t.useState,a=t.useEffect,o=t.useLayoutEffect,s=t.useDebugValue;function c(e,t){var n=t(),r=i({inst:{value:n,getSnapshot:t}}),c=r[0].inst,u=r[1];return o(function(){c.value=n,c.getSnapshot=t,l(c)&&u({inst:c})},[e,n,t]),a(function(){return l(c)&&u({inst:c}),e(function(){l(c)&&u({inst:c})})},[e]),s(n),n}function l(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!r(e,n)}catch{return!0}}function d(e,t){return t()}var f=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?d:c;e.useSyncExternalStore=t.useSyncExternalStore===void 0?f:t.useSyncExternalStore})),Dn=o(((e,t)=>{t.exports=En()})),On=o((e=>{var t=u(),n=Dn();function r(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var i=typeof Object.is==`function`?Object.is:r,a=n.useSyncExternalStore,o=t.useRef,s=t.useEffect,c=t.useMemo,l=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,r,u){var d=o(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=c(function(){function e(e){if(!a){if(a=!0,o=e,e=r(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return s=t}return s=e}if(t=s,i(o,e))return t;var n=r(e);return u!==void 0&&u(t,n)?(o=e,t):(o=e,s=n)}var a=!1,o,s,c=n===void 0?null:n;return[function(){return e(t())},c===null?void 0:function(){return e(c())}]},[t,n,r,u]);var p=a(e,d[0],d[1]);return s(function(){f.hasValue=!0,f.value=p},[p]),l(p),p}})),kn=o(((e,t)=>{t.exports=On()}))();function An(e,t){return e===t}function jn(e,t=e=>e,n){let r=n?.compare??An,i=(0,d.useCallback)(t=>{let{unsubscribe:n}=e.subscribe(t);return n},[e]),a=(0,d.useCallback)(()=>e.get(),[e]);return(0,kn.useSyncExternalStoreWithSelector)(i,a,a,t,r)}var Mn={};function Nn(e,t){let n=d.useRef();return r=>{let i=e?.select?e.select(r):r;return e?.structuralSharing??t.options.defaultStructuralSharing?n.current=b(n.current,i):i}}function $(e){let t=Sn(),n=d.useContext(e.from?Tn:wn),r=e.from??n,i=t.stores.getMatchStore(r),a=Nn(e,t),o=jn(i,e=>e?a(e):Mn);if(o!==Mn)return o;(e.shouldThrow??!0)&&P()}function Pn(e){return $({from:e.from,strict:e.strict,structuralSharing:e.structuralSharing,select:t=>e.select?e.select(t.loaderData):t.loaderData})}function Fn(e){let{select:t,...n}=e;return $({...n,select:e=>t?t(e.loaderDeps):e.loaderDeps})}function In(e){return $({from:e.from,shouldThrow:e.shouldThrow,structuralSharing:e.structuralSharing,strict:e.strict,select:t=>{let n=e.strict===!1?t.params:t._strictParams;return e.select?e.select(n):n}})}function Ln(e){return $({from:e.from,strict:e.strict,shouldThrow:e.shouldThrow,structuralSharing:e.structuralSharing,select:t=>e.select?e.select(t.search):t.search})}function Rn(e){let t=Sn();return d.useCallback(n=>t.navigate({...n,from:n.from??e?.from}),[e?.from,t])}function zn(e){return $({...e,select:t=>e.select?e.select(t.context):t.context})}var Bn=bn();function Vn(...e){let t=d.useRef(e),n=t.current;return e.forEach((e,t)=>{S(n[t],e,!1,!0)||(n[t]=e)}),t.current}function Hn(e,t){e.preloadRoute(t).catch(e=>{console.warn(e),console.warn(gn)})}function Un(e,t){let n=typeof e==`string`&&O(e);if(n)return t.has(n)?e:null}function Wn(e,t,n,r){let i=R(e.pathname,r),a=R(t.pathname,r);return(n?.exact?i!==a:!i.startsWith(a)||i.length!==a.length&&i[a.length]!==`/`)||(n?.includeSearch??!0)&&!S(e.search,t.search,!n?.exact,n?.explicitUndefined)?!1:!n?.includeHash||e.hash===t.hash}function Gn(e,t,n){let r=Sn(),i=d.useRef(null),a=d.useCallback(e=>{if(i.current=e,typeof t==`function`)return t(e);t&&(t.current=e)},[t]),{activeOptions:o,to:s,preload:c,preloadDelay:l,disabled:u,target:f,onClick:p,onBlur:m,onFocus:h,onMouseEnter:g,onMouseLeave:_,onTouchStart:v}=e,[y,b,x]=Vn(e.search,e.params,o),S=d.useContext(wn),C=(r.stores._linkScopes??={})[S]??=Cn(r,S),[w,T,E]=d.useMemo(()=>{let t=Un(s,r.protocolAllowlist);if(t!==void 0){let n=[t??void 0];return[e,()=>n]}let n={...e},i,a,o,c=()=>{let e=C[0]();if(e!==i){n._fromLocation=e;let t=r.buildLocation(n),o=$n(t,r,u),s=u||o&&!O(o)?Wn(e,t,x,r.basepath):void 0;a&&a[0]===o&&a[1]===s||(a=[o,s]),i=e}return a};return[n,c,x?.includeHash&&(()=>{let e=c();return e[1]?o??=[e[0],!1]:e})]},[r,C,e.from,e.hash,e.href,s,y,b,e.state,e.mask,e.unsafeRelative,x,u]),[D,k]=d.useSyncExternalStore(C[1],T,E||T),A=k===void 0&&D,j=u||D===void 0,M=d.useRef(!1),N=e.reloadDocument||A||j?!1:c??r.options.defaultPreload,P=l??r.options.defaultPreloadDelay??0,F=d.useCallback(e=>{let t=e?.isIntersecting;t??N===`intent`?P?i.t??=setTimeout(()=>{i.t=void 0,Hn(r,w)},P):Hn(r,w):t===!1&&Zn(i)},[r,w,i,N,P]);d.useEffect(()=>{if(!N)return;N===`render`&&!M.current&&(M.current=!0,Hn(r,w));let e=!0,t;return N===`viewport`&&i.current&&typeof IntersectionObserver==`function`&&(t=new IntersectionObserver(t=>{e&&F(t.pop())},{rootMargin:`100px`}),t.observe(i.current)),()=>{e=!1,t?.disconnect(),Zn(i)}},[r,w,N,F,i]);let I=Yn(e,n);if(I.ref=t?a:i,A)return I.href=A,I;let L=t=>{let n=f??t.currentTarget.getAttribute(`target`);j||t.metaKey||t.altKey||t.ctrlKey||t.shiftKey||t.defaultPrevented||n&&n!==`_self`||t.button!==0||(t.preventDefault(),Zn(i),r.navigate({...e,_fromLocation:w._fromLocation}))},ee=()=>{N===`intent`&&Hn(r,w)},R=()=>{N===`intent`&&Zn(i)};return I.onClick=Qn(p,L),I.onBlur=Qn(m,R),I.onFocus=Qn(h,F),I.onMouseEnter=Qn(g,F),I.onMouseLeave=Qn(_,R),I.onTouchStart=Qn(v,ee),Xn(I,e,k,D,j,n)}var Kn={},qn={className:`active`},Jn=new Set([`to`,`params`,`search`,`hash`,`state`,`mask`,`from`,`unsafeRelative`,`reloadDocument`,`preload`,`preloadDelay`,`preloadIntentProximity`,`hashScrollIntoView`,`replace`,`startTransition`,`resetScroll`,`viewTransition`,`ignoreBlocker`,`activeProps`,`inactiveProps`,`activeOptions`,`_asChild`]);function Yn(e,t){let n={};for(let r in e)Jn.has(r)||r===`type`&&t!==void 0||r===`disabled`&&t===`a`||(n[r]=e[r]);return n}function Xn(e,t,n,r,i,a){let{activeProps:o,inactiveProps:s,className:c,style:l,target:u}=t,d=h(n?o:s,{})??(n?qn:Kn);Object.assign(e,d),e.href=r,a!==`a`&&(e.disabled=i),e.target=u;let f=d.style;(l||f)&&(e.style=l&&f?{...l,...f}:l||f);let p=d.className;return(c||p)&&(e.className=c?p?`${c} ${p}`:c:p),i&&(e.role=`link`,e[`aria-disabled`]=!0),n&&(e[`data-status`]=`active`,e[`aria-current`]=`page`),e}var Zn=e=>{clearTimeout(e.t),e.t=void 0},Qn=(e,t)=>e?n=>n.defaultPrevented||(e(n),n.defaultPrevented||t(n)):t;function $n(e,t,n){if(n)return;let r=e.maskedLocation??e,i=r.external?r.publicHref:t.history.createHref(r.publicHref)||`/`;if(!r.external&&i===r.publicHref||!A(i,t.protocolAllowlist))return i}var er=d.memo(d.forwardRef((e,t)=>{let n=e._asChild||`a`,r=Gn(e,t,n),i=typeof e.children==`function`?e.children({isActive:r[`data-status`]===`active`}):e.children;return d.createElement(n,r,i)}),tr);function tr(e,t){let n=0;for(let r in t)if(n++,e[r]!==t[r]&&(!Jn.has(r)||!S(e[r],t[r],!1,!0)))return!1;for(let t in e)n--;return n===0}var nr=class extends _n{constructor(e){super(e),this.useMatch=e=>$({...e,from:this.id}),this.useRouteContext=e=>zn({...e,from:this.id}),this.useSearch=e=>Ln({...e,from:this.id}),this.useParams=e=>In({...e,from:this.id}),this.useLoaderDeps=e=>Fn({...e,from:this.id}),this.useLoaderData=e=>Pn({...e,from:this.id}),this.useNavigate=()=>Rn({from:this.fullPath}),this.Link=d.forwardRef((e,t)=>(0,Bn.jsx)(er,{ref:t,from:this.fullPath,...e}))}};function rr(e){return new nr(e)}var ir=class extends vn{constructor(e){super(e),this.useMatch=e=>$({...e,from:this.id}),this.useRouteContext=e=>zn({...e,from:this.id}),this.useSearch=e=>Ln({...e,from:this.id}),this.useParams=e=>In({...e,from:this.id}),this.useLoaderDeps=e=>Fn({...e,from:this.id}),this.useLoaderData=e=>Pn({...e,from:this.id}),this.useNavigate=()=>Rn({from:this.fullPath}),this.Link=d.forwardRef((e,t)=>(0,Bn.jsx)(er,{ref:t,from:this.fullPath,...e}))}};function ar(e){return new ir(e)}function or(e){return e=>{let t=rr(e);return t.isRoot=!1,t}}function sr(e,t){let n,r,i,a=()=>(n||=(i=void 0,e().then(e=>{n=void 0,o.preload=void 0,r=e[t??`default`]}).catch(e=>{n=void 0,i=e})),n),o=function(e){if(i){if(C(i)&&typeof sessionStorage<`u`){let e=`tanstack_router_reload:${i.message}`;if(!sessionStorage.getItem(e))throw sessionStorage.setItem(e,`1`),window.location.reload(),new Promise(()=>{})}throw i}if(!r){if(f)f(a());else throw a()}return d.createElement(r,e)};return o.preload=a,o}var cr=`modulepreload`,lr=function(e,t){return new URL(e,t).href},ur={},dr=function(e){return e.pathname.endsWith(`.css`)},fr=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},pr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=lr(t,n);let r=s(t),i=dr(r);return fr(ur,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:cr,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},mr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='287%20297%20450%20452'%3e%3cpath%20d='M%20494.75%20307.37%20A%2020.0%2020.0%200%200%201%20529.25%20307.37%20L%20648.24%20509.99%20A%20158.0%20158.0%200%201%201%20375.76%20509.99%20Z'%20fill='%23dc1f3a'/%3e%3c/svg%3e`,hr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cpath%20fill='%23a9bacd'%20d='M125%2050c-4-32-24-50-62-50C29%200%203%2024%203%2064c0%2039%2024%2064%2064%2064%2032%200%2055-19%2058-50H87c-2%2011-8%2020-20%2020-21%200-24-16-24-33%200-23%208-35%2022-35%2013%200%2020%207%2022%2020z'%20/%3e%3c/svg%3e`,gr=`data:image/svg+xml,%3csvg%20viewBox='0%200%20128%20128'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%2300599c'%20d='M118.766%2095.82c.89-1.543%201.441-3.28%201.441-4.843V36.78c0-1.558-.55-3.297-1.441-4.84l-55.32%2031.94Zm0%200'/%3e%3cpath%20fill='%23004482'%20d='m68.36%20126.586%2046.933-27.094c1.352-.781%202.582-2.129%203.473-3.672l-55.32-31.94L8.12%2095.82c.89%201.543%202.121%202.89%203.473%203.672l46.933%2027.094c2.703%201.562%207.13%201.562%209.832%200Zm0%200'/%3e%3cpath%20fill='%23659ad2'%20d='M118.766%2031.941c-.891-1.546-2.121-2.894-3.473-3.671L68.359%201.172c-2.703-1.563-7.129-1.563-9.832%200L11.594%2028.27C8.89%2029.828%206.68%2033.66%206.68%2036.78v54.196c0%201.562.55%203.3%201.441%204.843L63.445%2063.88Zm0%200'/%3e%3cpath%20fill='%23fff'%20d='M63.445%2026.035c-20.867%200-37.843%2016.977-37.843%2037.844s16.976%2037.844%2037.843%2037.844c13.465%200%2026.024-7.247%2032.77-18.91L79.84%2073.335c-3.38%205.84-9.66%209.465-16.395%209.465-10.433%200-18.922-8.488-18.922-18.922%200-10.434%208.49-18.922%2018.922-18.922%206.73%200%2013.017%203.629%2016.39%209.465l16.38-9.477c-6.75-11.664-19.305-18.91-32.77-18.91zM92.88%2057.57v4.207h-4.207v4.203h4.207v4.207h4.203V65.98h4.203v-4.203h-4.203V57.57H92.88zm15.766%200v4.207h-4.204v4.203h4.204v4.207h4.207V65.98h4.203v-4.203h-4.203V57.57h-4.207z'/%3e%3c/svg%3e`,_r=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cg%20fill='%2300acd7'%20fill-rule='evenodd'%3e%3cpath%20d='M11.156%2054.829c-.243%200-.303-.122-.182-.303l1.273-1.637c.12-.182.424-.303.666-.303H34.55c.243%200%20.303.182.182.364l-1.03%201.576c-.121.181-.424.363-.606.363zM2.004%2060.404c-.242%200-.303-.12-.182-.303l1.273-1.636c.121-.182.424-.303.667-.303h27.636c.242%200%20.364.182.303.364l-.485%201.454c-.06.243-.303.364-.545.364zM16.67%2065.98c-.242%200-.302-.182-.181-.364l.848-1.515c.122-.182.364-.363.607-.363h12.12c.243%200%20.364.181.364.424l-.12%201.454c0%20.243-.243.425-.425.425zM79.58%2053.738c-3.819.97-6.425%201.697-10.182%202.666-.91.243-.97.303-1.758-.606-.909-1.03-1.576-1.697-2.848-2.303-3.819-1.878-7.516-1.333-10.97.91-4.121%202.666-6.242%206.605-6.182%2011.514.06%204.849%203.394%208.849%208.182%209.516%204.121.545%207.576-.91%2010.303-4%20.545-.667%201.03-1.394%201.636-2.243H56.064c-1.272%200-1.575-.788-1.151-1.818.788-1.879%202.242-5.03%203.09-6.606.183-.364.607-.97%201.516-.97h22.06c-.12%201.637-.12%203.273-.363%204.91-.667%204.363-2.303%208.363-4.97%2011.878-4.364%205.758-10.06%209.333-17.273%2010.303-5.939.788-11.454-.364-16.302-4-4.485-3.394-7.03-7.879-7.697-13.454-.788-6.606%201.151-12.546%205.151-17.758%204.303-5.636%2010-9.212%2016.97-10.485%205.697-1.03%2011.151-.363%2016.06%202.97%203.212%202.121%205.515%205.03%207.03%208.545.364.546.122.849-.606%201.03z'/%3e%3cpath%20d='M99.64%2087.253c-5.515-.122-10.546-1.697-14.788-5.334-3.576-3.09-5.818-7.03-6.545-11.697-1.091-6.848.787-12.909%204.909-18.302%204.424-5.819%209.757-8.849%2016.97-10.122%206.181-1.09%2012-.484%2017.272%203.091%204.788%203.273%207.757%207.697%208.545%2013.515%201.03%208.182-1.333%2014.849-6.97%2020.546-4%204.06-8.909%206.606-14.545%207.757-1.636.303-3.273.364-4.848.546zm14.424-24.485c-.06-.788-.06-1.394-.182-2-1.09-6-6.606-9.394-12.363-8.06-5.637%201.272-9.273%204.848-10.606%2010.545-1.091%204.727%201.212%209.515%205.575%2011.454%203.334%201.455%206.667%201.273%209.879-.363%204.788-2.485%207.394-6.364%207.697-11.576z'%20fill-rule='nonzero'/%3e%3c/g%3e%3c/svg%3e`,vr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cpath%20fill='%230074BD'%20d='M47.617%2098.12s-4.767%202.774%203.397%203.71c9.892%201.13%2014.947.968%2025.845-1.092%200%200%202.871%201.795%206.873%203.351-24.439%2010.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348%203.959%202.823%204.805c10.567%201.091%2018.91%201.18%2033.354-1.6%200%200%201.993%202.025%205.132%203.131-29.542%208.64-62.446.68-41.309-6.336z'/%3e%3cpath%20fill='%23EA2D2E'%20d='M69.802%2061.271c6.025%206.935-1.58%2013.17-1.58%2013.17s15.289-7.891%208.269-17.777c-6.559-9.215-11.587-13.792%2015.635-29.58%200%20.001-42.731%2010.67-22.324%2034.187z'/%3e%3cpath%20fill='%230074BD'%20d='M102.123%20108.229s3.529%202.91-3.888%205.159c-14.102%204.272-58.706%205.56-71.094.171-4.451-1.938%203.899-4.625%206.526-5.192%202.739-.593%204.303-.485%204.303-.485-4.953-3.487-32.013%206.85-13.743%209.815%2049.821%208.076%2090.817-3.637%2077.896-9.468zM49.912%2070.294s-22.686%205.389-8.033%207.348c6.188.828%2018.518.638%2030.011-.326%209.39-.789%2018.813-2.474%2018.813-2.474s-3.308%201.419-5.704%203.053c-23.042%206.061-67.544%203.238-54.731-2.958%2010.832-5.239%2019.644-4.643%2019.644-4.643zm40.697%2022.747c23.421-12.167%2012.591-23.86%205.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079%202-1.543c14.953-5.255%2026.451%2015.503-4.823%2023.725%200-.002.359-.327.468-.617z'/%3e%3cpath%20fill='%23EA2D2E'%20d='M76.491%201.587S89.459%2014.563%2064.188%2034.51c-20.266%2016.006-4.621%2025.13-.007%2035.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041%2028.42%2081.722%2022.195%2076.491%201.587z'/%3e%3cpath%20fill='%230074BD'%20d='M52.214%20126.021c22.476%201.437%2057-.8%2057.817-11.436%200%200-1.571%204.032-18.577%207.231-19.186%203.612-42.854%203.191-56.887.874%200%20.001%202.875%202.381%2017.647%203.331z'/%3e%3c/svg%3e`,yr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='500.003'%20x2='-.097'%20y1='579.106'%20y2='1079.206'%20gradientTransform='translate(15.534%20-96.774)%20scale(.1939)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='.003'%20stop-color='%23e44857'/%3e%3cstop%20offset='.469'%20stop-color='%23c711e1'/%3e%3cstop%20offset='1'%20stop-color='%237f52ff'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='url(%23a)'%20d='M112.484%20112.484H15.516V15.516h96.968L64%2064Zm0%200'/%3e%3c/svg%3e`,br=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cpath%20fill='url(%23a)'%20d='M66.958.825a6.07%206.07%200%200%200-6.035%200L11.103%2029.76c-1.895%201.072-2.96%203.095-2.96%205.24v57.988c0%202.143%201.183%204.167%202.958%205.24l49.82%2028.934a6.07%206.07%200%200%200%206.036%200l49.82-28.935c1.894-1.072%202.958-3.096%202.958-5.24V35c0-2.144-1.183-4.167-2.958-5.24z'/%3e%3cpath%20fill='url(%23b)'%20d='M116.897%2029.76%2066.841.825A8.161%208.161%200%200%200%2065.302.23L9.21%2096.798a6.251%206.251%200%200%200%201.657%201.43l50.057%2028.934c1.42.833%203.076%201.072%204.615.595l52.66-96.925a3.702%203.702%200%200%200-1.302-1.072z'/%3e%3cpath%20fill='url(%23c)'%20d='M116.898%2098.225c1.42-.833%202.485-2.262%202.958-3.81L65.066.108c-1.42-.238-2.959-.119-4.26.715L11.104%2029.639l53.606%2098.355c.71-.12%201.54-.358%202.25-.715z'/%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='34.513'%20x2='27.157'%20y1='15.535'%20y2='30.448'%20gradientTransform='translate(-129.242%20-73.715)%20scale(6.18523)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233F873F'/%3e%3cstop%20offset='.33'%20stop-color='%233F8B3D'/%3e%3cstop%20offset='.637'%20stop-color='%233E9638'/%3e%3cstop%20offset='.934'%20stop-color='%233DA92E'/%3e%3cstop%20offset='1'%20stop-color='%233DAE2B'/%3e%3c/linearGradient%3e%3clinearGradient%20id='b'%20x1='30.009'%20x2='50.533'%20y1='23.359'%20y2='8.288'%20gradientTransform='translate(-129.242%20-73.715)%20scale(6.18523)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='.138'%20stop-color='%233F873F'/%3e%3cstop%20offset='.402'%20stop-color='%2352A044'/%3e%3cstop%20offset='.713'%20stop-color='%2364B749'/%3e%3cstop%20offset='.908'%20stop-color='%236ABF4B'/%3e%3c/linearGradient%3e%3clinearGradient%20id='c'%20x1='21.917'%20x2='40.555'%20y1='22.261'%20y2='22.261'%20gradientTransform='translate(-129.242%20-73.715)%20scale(6.18523)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='.092'%20stop-color='%236ABF4B'/%3e%3cstop%20offset='.287'%20stop-color='%2364B749'/%3e%3cstop%20offset='.598'%20stop-color='%2352A044'/%3e%3cstop%20offset='.862'%20stop-color='%233F873F'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e`,xr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3clinearGradient%20id='python-original-a'%20gradientUnits='userSpaceOnUse'%20x1='70.252'%20y1='1237.476'%20x2='170.659'%20y2='1151.089'%20gradientTransform='matrix(.563%200%200%20-.568%20-29.215%20707.817)'%3e%3cstop%20offset='0'%20stop-color='%235A9FD4'/%3e%3cstop%20offset='1'%20stop-color='%23306998'/%3e%3c/linearGradient%3e%3clinearGradient%20id='python-original-b'%20gradientUnits='userSpaceOnUse'%20x1='209.474'%20y1='1098.811'%20x2='173.62'%20y2='1149.537'%20gradientTransform='matrix(.563%200%200%20-.568%20-29.215%20707.817)'%3e%3cstop%20offset='0'%20stop-color='%23FFD43B'/%3e%3cstop%20offset='1'%20stop-color='%23FFE873'/%3e%3c/linearGradient%3e%3cpath%20fill='url(%23python-original-a)'%20d='M63.391%201.988c-4.222.02-8.252.379-11.8%201.007-10.45%201.846-12.346%205.71-12.346%2012.837v9.411h24.693v3.137H29.977c-7.176%200-13.46%204.313-15.426%2012.521-2.268%209.405-2.368%2015.275%200%2025.096%201.755%207.311%205.947%2012.519%2013.124%2012.519h8.491V67.234c0-8.151%207.051-15.34%2015.426-15.34h24.665c6.866%200%2012.346-5.654%2012.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037%209.557c2.55%200%204.634%202.117%204.634%204.721%200%202.593-2.083%204.69-4.634%204.69-2.56%200-4.633-2.097-4.633-4.69-.001-2.604%202.073-4.721%204.633-4.721z'%20transform='translate(0%2010.26)'/%3e%3cpath%20fill='url(%23python-original-b)'%20d='M91.682%2028.38v10.966c0%208.5-7.208%2015.655-15.426%2015.655H51.591c-6.756%200-12.346%205.783-12.346%2012.549v23.515c0%206.691%205.818%2010.628%2012.346%2012.547%207.816%202.297%2015.312%202.713%2024.665%200%206.216-1.801%2012.346-5.423%2012.346-12.547v-9.412H63.938v-3.138h37.012c7.176%200%209.852-5.005%2012.348-12.519%202.578-7.735%202.467-15.174%200-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809%2087.927c2.561%200%204.634%202.097%204.634%204.692%200%202.602-2.074%204.719-4.634%204.719-2.55%200-4.633-2.117-4.633-4.719%200-2.595%202.083-4.692%204.633-4.692z'%20transform='translate(0%2010.26)'/%3e%3cradialGradient%20id='python-original-c'%20cx='1825.678'%20cy='444.45'%20r='26.743'%20gradientTransform='matrix(0%20-.24%20-1.055%200%20532.979%20557.576)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23B8B8B8'%20stop-opacity='.498'/%3e%3cstop%20offset='1'%20stop-color='%237F7F7F'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cpath%20opacity='.444'%20fill='url(%23python-original-c)'%20d='M97.309%20119.597c0%203.543-14.816%206.416-33.091%206.416-18.276%200-33.092-2.873-33.092-6.416%200-3.544%2014.815-6.417%2033.092-6.417%2018.275%200%2033.091%202.872%2033.091%206.417z'/%3e%3c/svg%3e`,Sr=new URL(`rust-MUxGu8Uq.svg`,import.meta.url).href,Cr=Object.assign({"../../assets/logos/blood.svg":mr,"../../assets/logos/c.svg":hr,"../../assets/logos/cpp.svg":gr,"../../assets/logos/go.svg":_r,"../../assets/logos/java.svg":vr,"../../assets/logos/kotlin.svg":yr,"../../assets/logos/nodejs.svg":br,"../../assets/logos/python.svg":xr,"../../assets/logos/rust.svg":Sr,"../../assets/logos/scala.svg":`data:image/svg+xml,%3csvg%20version='1.0'%20viewBox='0%200%20128%20128'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M25%20110.437V94.874h5.616c3.113%200%208.052-.203%2011.03-.474l5.278-.406-7.038-1.894c-3.924-1.015-8.864-2.504-10.961-3.316L25%2087.364V55.627h6.293c3.383%200%208.323-.203%2010.894-.473l4.737-.406-8.323-2.233C34%2051.366%2029.128%2049.809%2027.639%2049.2L25%2047.982v-30.72l2.098-.473c1.15-.203%203.992-.406%206.293-.406%2011.367%200%2038.366-3.722%2051.628-7.105%209.27-2.436%2015.698-4.872%2017.931-6.902%201.15-1.015%201.218-.406%201.218%2014.548v15.63l-1.624%201.219-1.624%201.285%203.248%202.842v33.9l-1.624%201.218-1.624%201.286%203.248%202.842v33.9l-1.76%201.353c-1.894%201.489-9.202%203.993-17.524%206.09C71.892%20121.737%2040.157%20126%2029.33%20126H25z'%20fill='%23390d09'/%3e%3cg%20fill='%23de3423'%3e%3cpath%20d='M25%20110.572V95.077l11.842-.474c12.315-.473%2021.45-1.488%2034.847-3.789%2015.225-2.639%2030.246-7.375%2031.803-10.082.406-.677.676%204.534.676%2014.616v15.698l-1.76%201.353c-1.894%201.489-9.202%203.993-17.524%206.09C71.892%20121.737%2040.157%20126%2029.33%20126H25zM25%2071.327V55.83l11.842-.406c13.127-.541%2023.344-1.691%2036.877-4.195%2015.157-2.842%2028.96-7.443%2029.976-9.947.203-.473.406%206.09.406%2014.616.067%2013.533-.068%2015.698-1.083%2016.78-2.368%202.64-20.638%207.376-39.449%2010.286-11.435%201.76-30.381%203.79-35.66%203.79H25zM25%2032.352V17.195l2.098-.406c1.15-.203%203.992-.406%206.293-.406%2011.367%200%2038.366-3.722%2051.628-7.105%209.27-2.436%2015.698-4.872%2017.931-6.902%201.15-1.015%201.218-.406%201.218%2014.48%200%2014.548-.067%2015.63-1.285%2016.714-1.827%201.691-14.345%205.548-24.09%207.51-15.765%203.113-41.951%206.429-50.883%206.429H25z'/%3e%3c/g%3e%3c/svg%3e`,"../../assets/logos/swift.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cpath%20fill='%23f05138'%20d='M126.33%2034.06a39.32%2039.32%200%2000-.79-7.83%2028.78%2028.78%200%2000-2.65-7.58%2028.84%2028.84%200%2000-4.76-6.32%2023.42%2023.42%200%2000-6.62-4.55%2027.27%2027.27%200%2000-7.68-2.53c-2.65-.51-5.56-.51-8.21-.76H30.25a45.46%2045.46%200%2000-6.09.51%2021.82%2021.82%200%2000-5.82%201.52c-.53.25-1.32.51-1.85.76a33.82%2033.82%200%2000-5%203.28c-.53.51-1.06.76-1.59%201.26a22.41%2022.41%200%2000-4.76%206.32%2023.61%2023.61%200%2000-2.65%207.58%2078.5%2078.5%200%2000-.79%207.83v60.39a39.32%2039.32%200%2000.79%207.83%2028.78%2028.78%200%20002.65%207.58%2028.84%2028.84%200%20004.76%206.32%2023.42%2023.42%200%20006.62%204.55%2027.27%2027.27%200%20007.68%202.53c2.65.51%205.56.51%208.21.76h63.22a45.08%2045.08%200%20008.21-.76%2027.27%2027.27%200%20007.68-2.53%2030.13%2030.13%200%20006.62-4.55%2022.41%2022.41%200%20004.76-6.32%2023.61%2023.61%200%20002.65-7.58%2078.49%2078.49%200%2000.79-7.83V34.06z'/%3e%3cpath%20fill='%23fefefe'%20d='M85%2096.5c-11.11%206.13-26.38%206.76-41.75.47A64.53%2064.53%200%200113.84%2073a50%2050%200%200010.85%206.32c15.87%207.1%2031.73%206.61%2042.9%200-15.9-11.66-29.4-26.82-39.46-39.2a43.47%2043.47%200%2001-5.29-6.82c12.16%2010.61%2031.5%2024%2038.38%2027.79a271.77%20271.77%200%2001-27-32.34%20266.8%20266.8%200%200044.47%2034.87c.71.38%201.26.7%201.7%201a32.7%2032.7%200%20001.21-3.51c3.71-12.89-.53-27.54-9.79-39.67C93.25%2033.81%20106%2057.05%20100.66%2076.51c-.14.53-.29%201-.45%201.55l.19.22c10.59%2012.63%207.68%2026%206.35%2023.5C101%2091%2090.37%2094.33%2085%2096.5z'/%3e%3c/svg%3e`,"../../assets/logos/ts.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cpath%20fill='%23fff'%20d='M22.67%2047h99.67v73.67H22.67z'/%3e%3cpath%20data-name='original'%20fill='%23007acc'%20d='M1.5%2063.91v62.5h125v-125H1.5zm100.73-5a15.56%2015.56%200%20017.82%204.5%2020.58%2020.58%200%20013%204c0%20.16-5.4%203.81-8.69%205.85-.12.08-.6-.44-1.13-1.23a7.09%207.09%200%2000-5.87-3.53c-3.79-.26-6.23%201.73-6.21%205a4.58%204.58%200%2000.54%202.34c.83%201.73%202.38%202.76%207.24%204.86%208.95%203.85%2012.78%206.39%2015.16%2010%202.66%204%203.25%2010.46%201.45%2015.24-2%205.2-6.9%208.73-13.83%209.9a38.32%2038.32%200%2001-9.52-.1%2023%2023%200%2001-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34%209.34%200%20011.15-.73L82%20101l3.59-2.08.75%201.11a16.78%2016.78%200%20004.74%204.54c4%202.1%209.46%201.81%2012.16-.62a5.43%205.43%200%2000.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48%2016.48%200%2001-3.43-6.25%2025%2025%200%2001-.22-8c1.33-6.23%206-10.58%2012.82-11.87a31.66%2031.66%200%20019.49.26zm-29.34%205.24v5.12H56.66v46.23H45.15V69.26H28.88v-5a49.19%2049.19%200%2001.12-5.17C29.08%2059%2039%2059%2051%2059h21.83z'/%3e%3c/svg%3e`});function wr(e){return Cr[`../../assets/logos/${e}.svg`]}var Tr={java:`#e76f00`,scala:`#dc322f`,kotlin:`#7f52ff`,ts:`#3178c6`,nodejs:`#3c873a`,rust:`#b7410e`,go:`#00add8`,python:`#3776ab`,c:`#5c6bc0`,cpp:`#00599c`,swift:`#f05138`,blood:`#dc1f3a`,backend:`#0f766e`,frontend:`#db2777`};function Er(e){return Tr[e]??`#475569`}var Dr='# blood stack\n\n## Stack\n* Blood 0.0.26, pinned with `toolchain: "0.0.26"` in `package.blood`\n* Clang 16 or newer to link native binaries (Xcode Command Line Tools on macOS)\n* `http` for REST APIs and HTTP clients\n* `sql` with `sql.sqlite` for persistence, a SQLite engine written in Blood\n* `log` for structured JSON logs over `std.Log`\n* `@derive(std.Json)` for JSON\n* `std.tasks` for structured concurrency\n* `blood test` and `verify` for tests\n* `blood check` and `blood lint` for static checks\n\nEvery package above ships with Blood and uses `source: .Blood`, so there is no third party library.\n\n## Before you start\n* Blood is pre-alpha. Every release can break code before 1.0. Tell the user this once before starting a new project with it.\n* Blood\'s TLS and cryptography are unaudited. In production, put Caddy or nginx in front of the service to handle TLS.\n* Use `sql.pg` only when the user asks for Postgres. Its login uses that same unaudited cryptography.\n* Runs on macOS 15+ on Apple Silicon, Linux x86-64 and Linux arm64. Windows is experimental.\n* Most agents learned little Blood. Read `blood guide language`, `blood guide effects` and `blood guide traps` before writing code, and look up a signature with `blood map --sig \'std.text.*\'` or `blood show http.ServeOptions`. Never guess a name.\n* Install: download the archive for your system and `SHA256SUMS.txt` from the `anomalyco/blood` GitHub releases, check the sum, and keep `blood` and `std-store` in the same folder. `blood update` moves to a newer release, and `blood rewrite --to X.Y.Z` migrates the code.\n\n## Build mode\n* `blood build -o bin/app` makes a release binary. `--dev` is only for troubleshooting.\n* Every script runs `bin/app`. No script may use `--dev`.\n* `build.sh` runs `blood check`, `blood lint`, `blood test` and `blood build` in that order and stops at the first failure.\n* Commit `package.lock`. Keep `.blood/` and `bin/` out of Git.\n\n## Manifest\n`blood pkg add http` prints the `Dep` and `Grant` lines a package needs and changes nothing. Read them, paste them, then run `blood pkg lock`.\n```blood\nPackage {\n    name: "shop"\n    version: "0.1.0"\n    entry: "shop.main"\n    toolchain: "0.0.26"\n    deps: [\n        Dep { name: "http", source: .Blood, caps: [.Clock, .Fs, .Net, .Process, .Random, .Scheduler] }\n        Dep { name: "log", source: .Blood, caps: [.Clock, .Env, .Fs, .Stdio] }\n        Dep { name: "sql", source: .Blood, caps: [.Clock] }\n        Dep { name: "sql.sqlite", source: .Blood, caps: [.Clock, .Fs, .Stdio] }\n    ]\n    test_deps: [Dep { name: "verify", source: .Blood }]\n    grants: [\n        Grant { via: ["http", "schedule"], caps: [.Clock] }\n        Grant { via: ["http", "tls"], caps: [.Fs] }\n        Grant { via: ["http", "tls.io"], caps: [.Fs, .Net] }\n        Grant { via: ["sql.sqlite", "bsqlite"], caps: [.Clock, .Fs, .Stdio] }\n    ]\n}\n```\n\n## Idiomatic Blood\n* `struct` and `enum` for data, `service` for a boundary, `layer` for one implementation of it.\n* A function lists what it uses with `needs { .. }` and how it fails with `fails { .. }`. Both come after the return type.\n* Only `main` and tests call `provide { .. }` with `std.sys.Host`. Every other function declares `needs`.\n* Errors are an `enum` with one variant per case. Use `?` to pass a failure on, `??` for a default, `try { .. } catch { .. }` to translate it.\n* Never hide a failure with a default that looks like real data, such as `?? 0` for a port.\n* A trap stops the whole process with status 101. On request data use calls that return: `v.get_view(i)`, `std.num.parse_u64`, `Percent.check(n)`, `checked_add`. Never `v[i]` or `Percent(n)`.\n* `type Percent = u64 where self <= 100` for numbers with a range. The compiler proves the range only over unsigned types.\n* Parameters borrow by default. Write `mut` to change one and `move` to take it. Do not add `.clone()` before the compiler asks for it.\n* `get_view` to read from a `Map` or `Vec`. `get` clones.\n* Comprehensions to build a `Vec`: `[x.name.clone() for x in xs if x.ok]`.\n* `match` names every variant. No `_` arm on your own enums, so a new variant breaks the build.\n* `std.SecureMap` when users choose the keys. `Map` has a predictable hash.\n* `scope`, `all` and `race` for tasks, and `with_timeout` on every wait. No task outlives its scope.\n* `pub` on exports and exported fields, `priv` on file helpers.\n* No `;` at the end of a line, no `as`, no `+` on strings. Use `x.to_u64()` and `"$name"`.\n* `blood check` and `blood lint` print 0 findings before saying it is done.\n\n## Principles in Blood\n* Separation of concerns: `api.blood` has the HTTP service, `service.blood` the rules, `repository.blood` the SQL, `main.blood` only wires layers. No `sql"..."` outside the repository and no `http` types in the service, except one `impl http.Status` next to the error enum.\n* DRY: shared logic is a function in the file that owns the type. No `util` or `common` package.\n* Interfaces: a `service` at every boundary (`OrderRepository`, `Rates`). Tests provide another `layer`.\n\n## Centralization rules in Blood\n* Logging: `main` provides `log.Stderr(.{ format: .Json })` once, over `std.Log.Null`, with `log.With` for the service name. The API layer adds the correlation id with another `log.With`. All code calls `std.Log.info` and `std.Log.error`. No `std.sys.Stdio.eprintln` outside `main` and no `dbg`.\n* HTTP client: one `layer` per external service, with base URL, timeout and error mapping. No `http.Client.execute` anywhere else.\n* Config: one `Config.from_env()` called in `main`. No `std.sys.Env.var` anywhere else.\n* Errors: one enum per module, and one `impl http.Status` maps it to status codes.\n* Database: `main` provides `sql.sqlite.Open` once. Migrations are a `sql.Migration` list run by `sql.migrate` at startup.\n* Time: `needs { std.sys.Clock }`. Tests provide `std.sys.Clock.Fixed`.\n\n## Bad vs Good\n\n### 1. Config that fails at startup\nBad\n```blood\npub fn port() -> u64 needs { std.sys.Env } {\n    std.num.parse_u64(std.sys.Env.var("PORT") ?? "") ?? 0\n}\n```\nGood\n```blood\n@derive(Eq, Show)\npub enum ConfigError { Missing(str), Invalid(str) }\n\npub fn Config.from_env() -> Config needs { std.sys.Env } fails { ConfigError } {\n    let raw = required("PORT")?\n    let port = std.num.parse_u64(raw) ?? fail ConfigError.Invalid("PORT")\n    if port == 0 || port > 65535 { fail ConfigError.Invalid("PORT") }\n    Config { port: port.to_u16(), database: required("DATABASE_PATH")? }\n}\n\nfn required(name: str) -> str needs { std.sys.Env } fails { ConfigError } {\n    std.sys.Env.var(name) ?? fail ConfigError.Missing(name.clone())\n}\n```\nThe bad version starts on port 0 when the variable is missing.\n\n### 2. States that cannot contradict\nBad\n```blood\npub struct Payment { pub paid: bool, pub refunded: bool, pub reason: Option<str> }\n```\nGood\n```blood\n@derive(Eq, Show)\npub enum Payment {\n    Pending\n    Paid { at: i64 }\n    Refunded { at: i64, reason: str }\n}\n```\n\n### 3. Enums over strings\nBad\n```blood\npub fn fee(kind: str) -> u64 { if kind == "express" { 2000 } else { 500 } }\n```\nGood\n```blood\n@derive(Copy, Eq, Show)\npub enum Shipping { Standard, Express }\n\npub fn Shipping.fee(kind: Shipping) -> u64 {\n    match kind {\n        .Standard => 500\n        .Express => 2000\n    }\n}\n```\nWith strings, a typo such as `"exprès"` pays the standard fee. The `match` stops the build when a variant is added.\n\n### 4. Numbers that carry their range\nBad\n```blood\npub fn discounted(cents: i64, off: i64) -> i64 { cents - cents * off / 100 }\n```\nGood\n```blood\npub type Percent = u64 where self <= 100\n\npub fn discounted(cents: u64, off: Percent) -> u64\n    requires cents <= 1_000_000_000\n    ensures { result => result <= cents } {\n    cents - cents * off / 100\n}\n```\nThe bad version gives a negative price for 150 percent. Check outside values with `Percent.check(n)`, which returns an `Option`.\n\n### 5. Strong IDs\nBad\n```blood\npub fn transfer(from: i64, to: i64, cents: i64) -> str\n```\nGood\n```blood\n@derive(Copy, Eq, Show)\npub struct AccountId { pub value: i64 }\n\npub fn transfer(from: AccountId, to: AccountId, cents: u64) -> str\n```\n\n### 6. A trap takes the server down\nBad\n```blood\npub fn first_item(orders: [Order]) -> str { orders[0].item.clone() }\n```\nGood\n```blood\npub fn first_item(orders: [Order]) -> Option<str> {\n    if orders.is_empty() { .None } else { .Some(orders[0].item.clone()) }\n}\n```\nAn index outside the slice traps, and a trap ends the process with every open request.\n\n### 7. SQL values are bound\nBad\n```blood\npub fn find(name: str) -> Vec<Order> needs { sql.Db } fails { sql.Error } {\n    sql.query_as<Order>("SELECT id, item, cents FROM orders WHERE item = \'$name\'", [])?\n}\n```\nGood\n```blood\npub service OrderRepository {\n    fn find(id: i64) -> Option<Order> fails { sql.Error }\n    fn insert(draft: Order.Draft) -> Order fails { sql.Error }\n}\n\npub layer OrderRepository.Sqlite: OrderRepository needs { sql.Db } {\n    fn find(id: i64) -> Option<Order> fails { sql.Error } {\n        sql"SELECT id, item, cents FROM orders WHERE id = $id".query_opt<Order>()?\n    }\n\n    fn insert(draft: Order.Draft) -> Order fails { sql.Error } {\n        sql"INSERT INTO orders(item, cents) VALUES(${draft.item}, ${draft.cents}) RETURNING id, item, cents".returning_one<Order>()?\n    }\n}\n```\nInside `sql"..."` a `$id` becomes a bound parameter. Inside a plain string it is pasted into the SQL, which is an injection.\n\n### 8. Errors that say what happened\nBad\n```blood\npub fn place(draft: Order.Draft) -> Option<Order>\n```\nGood\n```blood\n@derive(Copy, Eq, Show)\npub enum OrderError { BlankItem, BadAmount, Missing, Storage }\n\nimpl http.Status for OrderError {\n    fn status(e: Self) -> u16 {\n        match e {\n            .BlankItem | .BadAmount => 400\n            .Missing => 404\n            .Storage => 500\n        }\n    }\n}\n```\n\n### 9. Rules live in the service\nBad\n```blood\nfn place(draft: Order.Draft) -> Order fails { sql.Error } {\n    sql"INSERT INTO orders(item, cents) VALUES(${draft.item}, ${draft.cents}) RETURNING id, item, cents".returning_one<Order>()?\n}\n```\nGood\n```blood\nfn storage_failed(e: sql.Error) -> OrderError needs { std.Log } {\n    let detail = "$e"\n    std.Log.error("storage failed", [.Str("error", detail)])\n    .Storage\n}\n\npub fn checked(draft: Order.Draft) -> Order.Draft fails { OrderError } {\n    let item = draft.item.trim().clone()\n    if item.is_empty() { fail OrderError.BlankItem }\n    if draft.cents <= 0 { fail OrderError.BadAmount }\n    Order.Draft { item, cents: draft.cents }\n}\n\npub layer OrderService.Live: OrderService needs { OrderRepository, std.Log } {\n    fn get(id: i64) -> Order fails { OrderError } {\n        let found = try { OrderRepository.find(id)? } catch { e => fail storage_failed(e) }\n        found ?? fail OrderError.Missing\n    }\n\n    fn place(draft: Order.Draft) -> Order fails { OrderError } {\n        let ready = checked(draft)?\n        let order = try { OrderRepository.insert(ready)? } catch { e => fail storage_failed(e) }\n        std.Log.info("order placed", [.Int("order_id", order.id)])\n        order\n    }\n}\n```\n\n### 10. The API comes from one definition\nBad\n```blood\nfn handle(mut req: http.Request) -> http.Response {\n    match req.route_id {\n        1 => http.Response.text(200, "{\\"id\\": 1}")\n        _ => http.Response.text(200, "not found")\n    }\n}\n```\nGood\n```blood\n@derive(http.Api)\npub service OrderApi {\n    @http.get(path: "/orders/{id}")\n    fn get(id: i64) -> Order fails { OrderError }\n\n    @http.post(path: "/orders", status: 201)\n    @http.body(draft)\n    @http.headers(correlation_id: "X-Correlation-Id")\n    fn place(draft: Order.Draft, correlation_id: str) -> Order fails { OrderError }\n}\n\npub layer OrderApi.Live: OrderApi needs { OrderRepository, std.Log } {\n    fn get(id: i64) -> Order fails { OrderError } {\n        provide { OrderService.Live } { OrderService.get(id)? }\n    }\n\n    fn place(draft: Order.Draft, correlation_id: str) -> Order fails { OrderError } {\n        provide { log.With([log.OwnedField.str("correlation_id", correlation_id)]), OrderService.Live } {\n            OrderService.place(draft)?\n        }\n    }\n}\n```\n`@derive(http.Api)` writes the router and a typed client. A missing header or a bad body gets a 4xx before your code runs. The correlation id lands on every log line of the request.\n\n### 11. One client per external service\nBad\n```blood\nlet rate = http.Client.execute(http.ClientRequest.get("https://rates.local/rates/EUR"))?.json<Rate>()?\n```\nGood\n```blood\npub service Rates {\n    fn rate(currency: str) -> Rate fails { RatesError }\n}\n\npub layer Rates.Http(base: str): Rates needs { http.Client } {\n    fn rate(currency: str) -> Rate fails { RatesError } {\n        let request = http.ClientRequest.get("$base/rates/$currency")\n            .with_timeout(http.ClientTimeout { total_ms: 2_000 })\n        try { http.Client.execute(request)?.filter_status_ok()?.json<Rate>()? } catch { _ => fail RatesError.Unavailable }\n    }\n}\n```\n\n### 12. Comprehensions\nBad\n```blood\npub fn items_over(orders: [Order], limit: i64) -> Vec<str> {\n    let names: Vec<str> = []\n    for order in orders {\n        if order.cents > limit { names.push(order.item.clone()) }\n    }\n    names\n}\n```\nGood\n```blood\npub fn items_over(orders: [Order], limit: i64) -> Vec<str> {\n    [order.item.clone() for order in orders if order.cents > limit]\n}\n```\n\n### 13. Time is a service\nBad\n```blood\npub fn stamp(name: str) -> str {\n    provide { std.sys.Host } { "$name-${std.sys.Clock.now()}" }\n}\n```\nGood\n```blood\npub fn stamp(name: str) -> str needs { std.sys.Clock } { "$name-${std.sys.Clock.now()}" }\n```\nThe compiler refuses a hidden `provide { std.sys.Host }` outside `main` and tests. Declare the clock and let the caller choose it.\n\n### 14. main only wires\nBad\n```blood\npub fn main() fails { std.sys.IoError, http.RouteConflict } {\n    provide { std.sys.Host, OrderApi.Live, OrderApi.Http.App } { http.serve(8080)? }\n}\n```\nGood\n```blood\npub fn main() -> u8 fails { std.sys.IoError, http.RouteConflict, sql.Error } {\n    provide { std.sys.Host } {\n        let config = try { Config.from_env()? } catch { e => { std.sys.Stdio.eprintln("config: $e"); return 1 } }\n        provide {\n            std.Log.Null,\n            log.Stderr(.{ format: .Json }),\n            log.With([log.OwnedField.str("service", "shop")]),\n            sql.sqlite.Open(config.database, .{}),\n            OrderRepository.Sqlite,\n            OrderApi.Live,\n            OrderApi.Http.App,\n        } {\n            migrate()?\n            let listener = http.listen(config.port)?\n            defer { std.sys.Net.close(move listener) ?? () }\n            let signals = std.sys.Signals.open([.Int, .Term])?\n            defer signals.close() ?? ()\n            std.Log.info("listening", [.Uint("port", config.port.to_u64())])\n            http.serve_on_signals(listener, signals, http.ServeOptions {}, { _ => .Continue })?\n        }\n        0\n    }\n}\n```\nThe good version reads the config first, migrates, and finishes open requests on Ctrl-C or SIGTERM. In a container, use `http.listen_on(http.ANY_ADDR, config.port)`, because `http.listen` only accepts connections from the same machine.\n',Or=`# c stack

## Stack
* C23 (\`-std=c23\`)
* Clang 23.x or GCC 16.x
* CMake 4.4.x with \`CMakePresets.json\`, Ninja
* libcurl for HTTP, libpq for Postgres
* CTest with plain test executables, no test framework
* clang-format, clang-tidy, AddressSanitizer and UndefinedBehaviorSanitizer

## Build mode
* Debug builds with \`-fsanitize=address,undefined\` are fine while testing and troubleshooting.
* Once the app is done and working, everything must be in release mode: \`cmake --preset release\`, \`cmake --build --preset release\`, \`ctest --preset release\`.
* Every script (build, run, start, test, install) must use the release preset. No script may use a debug build.
* If a debug build was used, delete its build folder (\`build/debug\`) before finishing.
* Warnings are errors in every preset: \`-Wall -Wextra -Wpedantic -Wconversion -Wshadow -Wswitch-enum -Werror\`.

## Idiomatic C
* Every fallible function returns a status \`enum\` and writes its result through an out parameter. Callers always check it. Mark these functions \`[[nodiscard]]\`.
* Use C23: \`nullptr\`, \`bool\`, \`constexpr\` constants, \`[[nodiscard]]\`, \`[[maybe_unused]]\`, \`typeof\`, \`<stdckdint.h>\` for checked arithmetic. No \`NULL\`, no \`#define\` for constants.
* Every resource has one owner and a pair of functions: \`x_create\` and \`x_destroy\`. \`x_destroy(nullptr)\` is a no-op.
* Use a single \`goto cleanup\` exit when a function acquires more than one resource.
* Hide struct layouts behind opaque types in the header (\`typedef struct Order Order;\`). The fields live in the \`.c\` file.
* Functions and globals that are not part of the header are \`static\`.
* \`const\` on every pointer parameter that is not written.
* Pass arrays as a pointer and a length (\`const Item *items, size_t len\`). Use \`size_t\` for sizes and \`<stdint.h>\` types for fixed widths.
* No \`strcpy\`, \`strcat\`, \`sprintf\`, \`gets\` or \`atoi\`. Use \`snprintf\`, \`memcpy\` with a checked length and \`strtol\` with error checks.
* No VLAs and no mutable globals.
* One header per module with include guards or \`#pragma once\`. Headers include only what they use.
* Run \`clang-format\`, \`clang-tidy\` and the sanitizer test run before saying it is done.

## Principles in C
* Separation of concerns: one module (a \`.h\` and a \`.c\`) per concern: \`http\`, \`order\`, \`order_repo\`, \`config\`, \`log\`. \`order.c\` does not include \`curl.h\` or \`libpq-fe.h\`.
* DRY: shared logic goes into a function in the owning module. No \`util.c\`.
* Interfaces: a struct of function pointers plus a \`void *ctx\` at every boundary. Services take that struct, so tests pass in a fake.

## Centralization rules in C
* Logging: one \`log\` module is the only place that writes logs. It writes one JSON line per entry to \`stderr\` and always adds the common fields from a \`thread_local\` request context: correlation id, request path, user id and service name. The entry point reads or creates \`X-Correlation-Id\` and sets the context. The \`http\` module forwards the header on every call. No \`printf\` or \`fprintf\` for logs anywhere else.
* HTTP client: one \`HttpClient\` wrapping a libcurl handle with base URL, timeouts and headers, created once in \`main\`. Never \`curl_easy_init\` in feature code.
* Config: one \`Config\` struct loaded once in \`main\` and passed down. No \`getenv\` outside the \`config\` module.
* Errors: one status \`enum\` per module, one place maps them to exit codes or HTTP status.
* Database: one \`PGconn\` (or pool) opened in \`main\` and passed to repositories.
* Time: a \`Clock\` struct of function pointers injected where time matters.

## Bad vs Good

### 1. Status codes
Bad
\`\`\`c
int parse_port(const char *s) {
    return atoi(s);
}
\`\`\`
Good
\`\`\`c
typedef enum { CONFIG_OK, CONFIG_MISSING, CONFIG_INVALID } ConfigStatus;

[[nodiscard]] ConfigStatus parse_port(const char *s, uint16_t *out) {
    if (s == nullptr) return CONFIG_MISSING;
    char *end = nullptr;
    errno = 0;
    long value = strtol(s, &end, 10);
    if (errno != 0 || *end != '\\0' || value < 1 || value > UINT16_MAX) return CONFIG_INVALID;
    *out = (uint16_t)value;
    return CONFIG_OK;
}
\`\`\`

### 2. Opaque types
Bad
\`\`\`c
typedef struct {
    char id[37];
    int64_t cents;
    int status;
} Order;
\`\`\`
Good
\`\`\`c
typedef struct Order Order;

[[nodiscard]] OrderStatus order_create(const char *id, int64_t cents, Order **out);
int64_t order_total(const Order *order);
void order_destroy(Order *order);
\`\`\`
\`\`\`c
struct Order {
    char id[37];
    int64_t cents;
};
\`\`\`

### 3. Cleanup on every path
Bad
\`\`\`c
char *load(const char *path) {
    FILE *f = fopen(path, "rb");
    char *buf = malloc(4096);
    if (fread(buf, 1, 4096, f) == 0) return nullptr;
    fclose(f);
    return buf;
}
\`\`\`
Good
\`\`\`c
[[nodiscard]] LoadStatus load(const char *path, char **out, size_t *len) {
    LoadStatus status = LOAD_IO;
    char *buf = nullptr;
    FILE *f = fopen(path, "rb");
    if (f == nullptr) goto cleanup;
    buf = malloc(MAX_FILE);
    if (buf == nullptr) {
        status = LOAD_NO_MEMORY;
        goto cleanup;
    }
    *len = fread(buf, 1, MAX_FILE, f);
    if (ferror(f)) goto cleanup;
    *out = buf;
    buf = nullptr;
    status = LOAD_OK;
cleanup:
    free(buf);
    if (f != nullptr) fclose(f);
    return status;
}
\`\`\`

### 4. Bounded strings
Bad
\`\`\`c
char url[64];
sprintf(url, "%s/orders/%s", base, id);
\`\`\`
Good
\`\`\`c
char url[256];
int n = snprintf(url, sizeof url, "%s/orders/%s", base, id);
if (n < 0 || (size_t)n >= sizeof url) return HTTP_URL_TOO_LONG;
\`\`\`

### 5. Constants
Bad
\`\`\`c
#define MAX_ITEMS 100
#define TIMEOUT 5
\`\`\`
Good
\`\`\`c
constexpr size_t max_items = 100;
constexpr long timeout_seconds = 5;
\`\`\`

### 6. Enums and exhaustive switch
Bad
\`\`\`c
int fee(int kind) {
    if (kind == 1) return 20;
    return 5;
}
\`\`\`
Good
\`\`\`c
typedef enum { SHIPPING_STANDARD, SHIPPING_EXPRESS } Shipping;

int fee(Shipping kind) {
    switch (kind) {
    case SHIPPING_STANDARD: return 5;
    case SHIPPING_EXPRESS: return 20;
    }
    unreachable();
}
\`\`\`

### 7. Pointer and length with const
Bad
\`\`\`c
long total(Item items[], int n) {
    long sum = 0;
    for (int i = 0; i < n; i++) sum += items[i].cents;
    return sum;
}
\`\`\`
Good
\`\`\`c
[[nodiscard]] OrderStatus total(const Item *items, size_t len, int64_t *out) {
    int64_t sum = 0;
    for (size_t i = 0; i < len; i++) {
        if (ckd_add(&sum, sum, items[i].cents)) return ORDER_OVERFLOW;
    }
    *out = sum;
    return ORDER_OK;
}
\`\`\`

### 8. Private by default
Bad
\`\`\`c
int request_count = 0;

char *trim(char *s) {
    return s;
}
\`\`\`
Good
\`\`\`c
static char *trim(char *s) {
    return s;
}
\`\`\`

### 9. Logging
Bad
\`\`\`c
printf("order %s created\\n", order_id);
\`\`\`
Good
\`\`\`c
typedef struct {
    char correlation_id[64];
    char path[256];
    char user_id[64];
} LogContext;

static thread_local LogContext current;
static const char *service_name = "app";

void log_init(const char *service) {
    service_name = service;
}

void log_set_context(const LogContext *ctx) {
    current = *ctx;
}

const char *log_correlation_id(void) {
    return current.correlation_id;
}

void log_info(const char *message, const char *key, const char *value) {
    fprintf(stderr,
            "{\\"level\\":\\"info\\",\\"service\\":\\"%s\\",\\"correlation_id\\":\\"%s\\",\\"path\\":\\"%s\\",\\"user_id\\":\\"%s\\",\\"msg\\":\\"%s\\",\\"%s\\":\\"%s\\"}\\n",
            service_name, current.correlation_id, current.path, current.user_id, message, key, value);
}
\`\`\`
\`\`\`c
log_info("order created", "order_id", order_id);
\`\`\`

### 10. Centralized HTTP client
Bad
\`\`\`c
RatesStatus fetch_rate(const char *currency) {
    CURL *curl = curl_easy_init();
    char url[256];
    snprintf(url, sizeof url, "https://rates.internal/rates/%s", currency);
    curl_easy_setopt(curl, CURLOPT_URL, url);
    curl_easy_perform(curl);
    return RATES_OK;
}
\`\`\`
Good
\`\`\`c
struct HttpClient {
    CURL *curl;
    char base_url[256];
    long timeout_seconds;
};

[[nodiscard]] HttpStatus http_get(HttpClient *client, const char *path, Buffer *body) {
    char url[512];
    int n = snprintf(url, sizeof url, "%s%s", client->base_url, path);
    if (n < 0 || (size_t)n >= sizeof url) return HTTP_URL_TOO_LONG;
    char header[128];
    snprintf(header, sizeof header, "X-Correlation-Id: %s", log_correlation_id());
    struct curl_slist *headers = curl_slist_append(nullptr, header);
    curl_easy_reset(client->curl);
    curl_easy_setopt(client->curl, CURLOPT_URL, url);
    curl_easy_setopt(client->curl, CURLOPT_HTTPHEADER, headers);
    curl_easy_setopt(client->curl, CURLOPT_TIMEOUT, client->timeout_seconds);
    curl_easy_setopt(client->curl, CURLOPT_WRITEFUNCTION, buffer_append);
    curl_easy_setopt(client->curl, CURLOPT_WRITEDATA, body);
    CURLcode rc = curl_easy_perform(client->curl);
    curl_slist_free_all(headers);
    return rc == CURLE_OK ? HTTP_OK : HTTP_FAILED;
}
\`\`\`

### 11. Interface at the boundary
Bad
\`\`\`c
OrderStatus order_place(PGconn *db, const Order *order) {
    PQexec(db, "insert into orders values (...)");
    return ORDER_OK;
}
\`\`\`
Good
\`\`\`c
typedef struct {
    void *ctx;
    RepoStatus (*save)(void *ctx, const Order *order);
} OrderRepository;

typedef struct {
    OrderRepository repo;
} OrderService;

[[nodiscard]] OrderStatus order_place(const OrderService *service, const Order *order) {
    return service->repo.save(service->repo.ctx, order) == REPO_OK ? ORDER_OK : ORDER_SAVE_FAILED;
}
\`\`\`

### 12. Configuration
Bad
\`\`\`c
PGconn *db_open(void) {
    return PQconnectdb(getenv("DATABASE_URL"));
}
\`\`\`
Good
\`\`\`c
typedef struct {
    char database_url[512];
    uint16_t port;
} Config;

[[nodiscard]] ConfigStatus config_load(Config *out) {
    const char *url = getenv("DATABASE_URL");
    if (url == nullptr) return CONFIG_MISSING;
    int n = snprintf(out->database_url, sizeof out->database_url, "%s", url);
    if (n < 0 || (size_t)n >= sizeof out->database_url) return CONFIG_INVALID;
    return parse_port(getenv("PORT"), &out->port);
}
\`\`\`

### 13. Checked arithmetic
Bad
\`\`\`c
int64_t total = price * quantity;
\`\`\`
Good
\`\`\`c
int64_t total = 0;
if (ckd_mul(&total, price, quantity)) return ORDER_OVERFLOW;
\`\`\`

### 14. Tests that say why
Bad
\`\`\`c
int main(void) {
    assert(fee(1) == 20);
}
\`\`\`
Good
\`\`\`c
static void express_costs_more_for_next_day_delivery(void) {
    assert(fee(SHIPPING_EXPRESS) == 20);
}

static void total_rejects_overflow_instead_of_wrapping(void) {
    Item items[] = {{.cents = INT64_MAX}, {.cents = 1}};
    int64_t out = 0;
    assert(total(items, 2, &out) == ORDER_OVERFLOW);
}

int main(void) {
    express_costs_more_for_next_day_delivery();
    total_rejects_overflow_instead_of_wrapping();
    return 0;
}
\`\`\`
\`\`\`cmake
add_executable(order_test tests/order_test.c)
target_link_libraries(order_test PRIVATE order)
add_test(NAME order_test COMMAND order_test)
\`\`\`

### 15. Release scripts
Bad
\`\`\`bash
cc *.c -o app
./app
\`\`\`
Good
\`\`\`bash
cmake --preset release
cmake --build --preset release
ctest --preset release
./build/release/app
\`\`\`
`,kr=`# cpp stack

## Stack
* C++26 (\`CMAKE_CXX_STANDARD 26\`), using only the C++26 features both compilers ship
* Clang 23.x or GCC 16.x
* CMake 4.4.x with \`CMakePresets.json\`, Ninja
* Dependencies through CMake \`FetchContent\` pinned to a tag
* cpp-httplib for HTTP, nlohmann/json for JSON, libpqxx for Postgres
* GoogleTest
* clang-format, clang-tidy, AddressSanitizer and UndefinedBehaviorSanitizer

## Build mode
* Debug builds with \`-fsanitize=address,undefined\` are fine while testing and troubleshooting.
* Once the app is done and working, everything must be in release mode: \`cmake --preset release\`, \`cmake --build --preset release\`, \`ctest --preset release\`.
* Every script (build, run, start, test, install) must use the release preset. No script may use a debug build.
* If a debug build was used, delete its build folder (\`build/debug\`) before finishing.
* Warnings are errors in every preset: \`-Wall -Wextra -Wpedantic -Wconversion -Wshadow -Werror\`.

## Idiomatic C++
* Values first. Use RAII for every resource. No \`new\`, \`delete\`, \`malloc\` or owning raw pointers. Use \`std::unique_ptr\` when ownership must move and \`std::shared_ptr\` only for real shared ownership.
* Rule of zero: classes hold members that clean up after themselves, so no destructor, copy or move is written by hand.
* Expected failures return \`std::expected<T, Error>\`. Exceptions only for broken invariants and startup failures. Mark results \`[[nodiscard]]\`.
* \`std::optional\` for a value that may be missing. No sentinel values like \`-1\` or empty strings.
* Parameters: \`std::string_view\` and \`std::span<const T>\` for read only input, \`const T&\` for large objects, by value for things the function keeps.
* Use \`std::ranges\` algorithms and views instead of index loops.
* \`enum class\` for closed sets and \`switch\` without \`default\`, so the compiler flags a missing case.
* Strong types for IDs and money (\`struct OrderId { std::string value; };\`).
* \`std::format\` and \`std::print\`. No \`printf\`, no \`std::cout <<\` chains.
* \`const\` and \`constexpr\` by default. No mutable globals and no singletons.
* Use concepts to constrain templates. Use templates only when the same code would repeat for several types.
* Headers expose the public surface. Helpers go in an anonymous namespace in the \`.cpp\` file.
* Run \`clang-format\`, \`clang-tidy\` and the sanitizer test run before saying it is done.

## Principles in C++
* Separation of concerns: one library target per concern (\`http\`, \`domain\`, \`repo\`, \`config\`, \`log\`) and an \`app\` executable that wires them. \`domain\` does not include \`httplib.h\` or \`pqxx\`.
* DRY: shared logic goes into a free function or class in the owning target. No \`utils\` target.
* Interfaces: an abstract class with pure virtual functions at every boundary, injected through the constructor as a reference or \`std::unique_ptr\`. Tests pass in a fake.

## Centralization rules in C++
* Logging: one \`log\` target owns the \`Logger\` class. It writes one JSON line per entry and always adds the common fields from a \`thread_local\` request context: correlation id, request path, user id and service name. The server middleware reads or creates \`X-Correlation-Id\` and sets the context. The shared \`HttpClient\` forwards it on every call. No \`std::cout\`, \`std::print\` or \`printf\` for logs anywhere else.
* HTTP client: one \`HttpClient\` class wrapping \`httplib::Client\` with base URL, timeouts and headers, built once in \`main\`. Never create \`httplib::Client\` in feature code.
* Config: one \`Config\` struct loaded once in \`main\` and passed down. No \`std::getenv\` outside the \`config\` target.
* Errors: one error \`enum class\` per target, one place maps them to HTTP status or exit codes.
* JSON: \`to_json\` and \`from_json\` next to each type, with one naming rule (snake_case) for the whole app.
* Database: one \`pqxx::connection\` (or pool) created in \`main\` and passed to repositories.
* Time: a \`Clock\` interface injected where time matters.

## Bad vs Good

### 1. Ownership
Bad
\`\`\`cpp
Order* load(std::string id) {
    Order* order = new Order(id);
    return order;
}
\`\`\`
Good
\`\`\`cpp
[[nodiscard]] Order load(OrderId id) {
    return Order{std::move(id)};
}
\`\`\`
\`\`\`cpp
auto repo = std::make_unique<PgOrderRepository>(connection);
\`\`\`

### 2. std::expected
Bad
\`\`\`cpp
bool parse_port(const std::string& s, int& out) {
    try {
        out = std::stoi(s);
        return true;
    } catch (...) {
        return false;
    }
}
\`\`\`
Good
\`\`\`cpp
enum class ConfigError { Missing, Invalid };

[[nodiscard]] std::expected<std::uint16_t, ConfigError> parse_port(std::string_view s) {
    std::uint16_t port{};
    auto [end, ec] = std::from_chars(s.data(), s.data() + s.size(), port);
    if (ec != std::errc{} || end != s.data() + s.size() || port == 0) {
        return std::unexpected(ConfigError::Invalid);
    }
    return port;
}
\`\`\`

### 3. Ranges
Bad
\`\`\`cpp
long total = 0;
for (size_t i = 0; i < items.size(); i++) {
    if (items[i].active) {
        total += items[i].cents;
    }
}
\`\`\`
Good
\`\`\`cpp
auto active = items | std::views::filter(&Item::active) | std::views::transform(&Item::cents);
auto total = std::ranges::fold_left(active, std::int64_t{0}, std::plus{});
\`\`\`

### 4. Parameters
Bad
\`\`\`cpp
std::string greet(std::string name);
std::int64_t total(std::vector<Item> items);
\`\`\`
Good
\`\`\`cpp
std::string greet(std::string_view name);
std::int64_t total(std::span<const Item> items);
\`\`\`

### 5. enum class
Bad
\`\`\`cpp
int fee(const std::string& kind) {
    if (kind == "express") return 20;
    return 5;
}
\`\`\`
Good
\`\`\`cpp
enum class Shipping { Standard, Express };

constexpr int fee(Shipping kind) {
    switch (kind) {
    case Shipping::Standard: return 5;
    case Shipping::Express: return 20;
    }
    std::unreachable();
}
\`\`\`

### 6. Strong types
Bad
\`\`\`cpp
void transfer(std::string from, std::string to, long cents);
\`\`\`
Good
\`\`\`cpp
struct AccountId {
    std::string value;
    auto operator<=>(const AccountId&) const = default;
};

struct Cents {
    std::int64_t value;
};

[[nodiscard]] std::expected<void, BankError> transfer(const AccountId& from, const AccountId& to, Cents amount);
\`\`\`

### 7. Optional
Bad
\`\`\`cpp
int find_index(const std::vector<User>& users, std::string_view name) {
    for (int i = 0; i < users.size(); i++) {
        if (users[i].name == name) return i;
    }
    return -1;
}
\`\`\`
Good
\`\`\`cpp
std::optional<User> find(std::span<const User> users, std::string_view name) {
    auto it = std::ranges::find(users, name, &User::name);
    return it == users.end() ? std::nullopt : std::optional{*it};
}
\`\`\`

### 8. Formatting
Bad
\`\`\`cpp
std::cout << "total: " << total << " for " << id << std::endl;
\`\`\`
Good
\`\`\`cpp
auto line = std::format("total: {} for {}", total, id.value);
\`\`\`

### 9. Logging
Bad
\`\`\`cpp
std::cout << "order " << order.id().value << " created" << std::endl;
\`\`\`
Good
\`\`\`cpp
struct RequestContext {
    std::string correlation_id;
    std::string path;
    std::string user_id;
};

class Logger {
public:
    explicit Logger(std::string service) : service_{std::move(service)} {}

    static void set_context(RequestContext ctx) { current_ = std::move(ctx); }
    static const RequestContext& context() { return current_; }

    void info(std::string_view message, const nlohmann::json& fields = {}) const {
        nlohmann::json line = fields;
        line["level"] = "info";
        line["msg"] = message;
        line["service"] = service_;
        line["correlation_id"] = current_.correlation_id;
        line["path"] = current_.path;
        line["user_id"] = current_.user_id;
        std::println(stderr, "{}", line.dump());
    }

private:
    std::string service_;
    static thread_local RequestContext current_;
};
\`\`\`
\`\`\`cpp
server.set_pre_routing_handler([](const httplib::Request& req, httplib::Response& res) {
    auto id = req.has_header("X-Correlation-Id") ? req.get_header_value("X-Correlation-Id") : ids.next();
    res.set_header("X-Correlation-Id", id);
    Logger::set_context({id, req.path, req.get_header_value("X-User-Id")});
    return httplib::Server::HandlerResponse::Unhandled;
});

logger.info("order created", {{"order_id", order.id().value}});
\`\`\`

### 10. Centralized HTTP client
Bad
\`\`\`cpp
Rate fetch_rate(const std::string& currency) {
    httplib::Client client("https://rates.internal");
    auto res = client.Get("/rates/" + currency);
    return nlohmann::json::parse(res->body).get<Rate>();
}
\`\`\`
Good
\`\`\`cpp
class HttpClient {
public:
    HttpClient(const std::string& base_url, std::chrono::seconds timeout) : client_{base_url} {
        client_.set_connection_timeout(timeout);
        client_.set_read_timeout(timeout);
    }

    template <typename T>
    [[nodiscard]] std::expected<T, HttpError> get_json(const std::string& path) {
        auto res = client_.Get(path, {{"X-Correlation-Id", Logger::context().correlation_id}});
        if (!res) return std::unexpected(HttpError::Unreachable);
        if (res->status != 200) return std::unexpected(HttpError::BadStatus);
        return nlohmann::json::parse(res->body).get<T>();
    }

private:
    httplib::Client client_;
};

class RatesGateway {
public:
    explicit RatesGateway(HttpClient& http) : http_{http} {}

    std::expected<Rate, HttpError> rate(const Currency& currency) {
        return http_.get_json<Rate>(std::format("/rates/{}", currency.code));
    }

private:
    HttpClient& http_;
};
\`\`\`

### 11. Interface at the boundary
Bad
\`\`\`cpp
class OrderService {
public:
    void place(const Order& order) {
        pqxx::work tx{connection_};
        tx.exec("insert into orders values (...)");
        tx.commit();
    }

private:
    pqxx::connection connection_{std::getenv("DATABASE_URL")};
};
\`\`\`
Good
\`\`\`cpp
class OrderRepository {
public:
    virtual ~OrderRepository() = default;
    [[nodiscard]] virtual std::expected<void, RepoError> save(const Order& order) = 0;
};

class OrderService {
public:
    explicit OrderService(OrderRepository& repo) : repo_{repo} {}

    [[nodiscard]] std::expected<void, RepoError> place(const Order& order) {
        return repo_.save(order);
    }

private:
    OrderRepository& repo_;
};
\`\`\`

### 12. Rule of zero
Bad
\`\`\`cpp
class Buffer {
public:
    Buffer(size_t n) : data_(new char[n]) {}
    ~Buffer() { delete[] data_; }

private:
    char* data_;
};
\`\`\`
Good
\`\`\`cpp
class Buffer {
public:
    explicit Buffer(size_t n) : data_(n) {}

private:
    std::vector<std::byte> data_;
};
\`\`\`

### 13. Configuration
Bad
\`\`\`cpp
pqxx::connection connect() {
    return pqxx::connection{std::getenv("DATABASE_URL")};
}
\`\`\`
Good
\`\`\`cpp
struct Config {
    std::string database_url;
    std::uint16_t port;
};

[[nodiscard]] std::expected<Config, ConfigError> load_config() {
    const char* url = std::getenv("DATABASE_URL");
    const char* port = std::getenv("PORT");
    if (url == nullptr || port == nullptr) return std::unexpected(ConfigError::Missing);
    return parse_port(port).transform([&](std::uint16_t p) { return Config{url, p}; });
}
\`\`\`

### 14. Global state
Bad
\`\`\`cpp
std::map<std::string, Order> g_orders;

void add(const Order& order) {
    g_orders[order.id().value] = order;
}
\`\`\`
Good
\`\`\`cpp
class InMemoryOrderRepository final : public OrderRepository {
public:
    std::expected<void, RepoError> save(const Order& order) override {
        orders_.insert_or_assign(order.id().value, order);
        return {};
    }

    std::optional<Order> find(const OrderId& id) const {
        auto it = orders_.find(id.value);
        return it == orders_.end() ? std::nullopt : std::optional{it->second};
    }

private:
    std::map<std::string, Order, std::less<>> orders_;
};
\`\`\`

### 15. Tests that say why
Bad
\`\`\`cpp
TEST(Fee, Test1) {
    EXPECT_EQ(fee(Shipping::Express), 20);
}
\`\`\`
Good
\`\`\`cpp
TEST(Fee, ExpressCostsMoreForNextDayDelivery) {
    EXPECT_GT(fee(Shipping::Express), fee(Shipping::Standard));
}

TEST(OrderService, PlacedOrderIsSavedSoItSurvivesARestart) {
    InMemoryOrderRepository repo;
    OrderService service{repo};
    ASSERT_TRUE(service.place(order_with_id("o-1")).has_value());
    EXPECT_TRUE(repo.find(OrderId{"o-1"}).has_value());
}
\`\`\`

### 16. Release scripts
Bad
\`\`\`bash
g++ src/*.cpp -o app
./app
\`\`\`
Good
\`\`\`bash
cmake --preset release
cmake --build --preset release
ctest --preset release
./build/release/app
\`\`\`
`,Ar=`# go stack

## Stack
* Go 1.26.x
* Modular code with packages
* Proper types

## Idiomatic Go
* Return \`error\` as the last value and check it right away. Wrap with \`fmt.Errorf("context: %w", err)\`.
* Use \`errors.Is\` and \`errors.As\`, never compare error strings.
* Accept interfaces, return structs. Define the interface in the package that uses it, not the one that implements it.
* Keep interfaces small: one or two methods.
* Pass \`context.Context\` as the first parameter of anything that does IO.
* Use the standard library first: \`net/http\` with method patterns in \`ServeMux\`, \`log/slog\`, \`encoding/json\`, \`database/sql\`.
* Package names are short, lower case, singular, with no \`util\`, \`common\` or \`helpers\`.
* Make the zero value useful. Use constructors (\`NewX\`) only when setup is needed.
* Use generics only when the same code would be repeated for several types.
* Do not start goroutines you cannot stop. Every goroutine has an exit through \`ctx\` or a closed channel.
* Use table driven tests.
* Run \`go vet\` and \`gofmt\` before saying it is done.

## Principles in Go
* Separation of concerns: \`cmd/app\` for \`main\`, \`internal/<feature>\` for handlers, services and stores. Handlers do not touch \`database/sql\`.
* DRY: shared logic goes into a function in the owning package. Do not create a \`utils\` package.
* Interfaces: consumers define the small interface they need. Constructors take it as a parameter.

## Centralization rules in Go
* Logging: one centralized \`logx\` package is the only place that builds the logger. It wraps \`slog\` with a handler that always adds the common fields from the \`context.Context\`: correlation id, request path, user id and service name. A middleware reads or creates the \`X-Correlation-Id\` header and puts it in the context. The shared HTTP client forwards it on outbound calls. All logs use the \`...Context\` methods (\`InfoContext\`, \`ErrorContext\`). No \`fmt.Println\`, \`log.Printf\` or a second \`slog.New\`.
* HTTP client: one \`*http.Client\` with timeouts, wrapped in a small client type with the base URL. Every outbound REST call goes through it. Never use \`http.Get\` or \`http.DefaultClient\`.
* Config: one \`Config\` struct loaded in \`main\`. No \`os.Getenv\` deep in the code.
* Errors: sentinel and typed errors per package, mapped to HTTP status in one middleware or helper.
* Database: one \`*sql.DB\` opened in \`main\` and passed to stores.
* Time: inject a \`func() time.Time\` or a \`Clock\` interface.

## Bad vs Good

### 1. Error wrapping
Bad
\`\`\`go
user, err := store.Get(ctx, id)
if err != nil {
    return nil, errors.New("failed")
}
\`\`\`
Good
\`\`\`go
user, err := store.Get(ctx, id)
if err != nil {
    return nil, fmt.Errorf("get user %s: %w", id, err)
}
\`\`\`

### 2. Comparing errors
Bad
\`\`\`go
if err.Error() == "sql: no rows in result set" {
    return nil, nil
}
\`\`\`
Good
\`\`\`go
if errors.Is(err, sql.ErrNoRows) {
    return nil, ErrUserNotFound
}
\`\`\`

### 3. Ignored error
Bad
\`\`\`go
data, _ := json.Marshal(order)
w.Write(data)
\`\`\`
Good
\`\`\`go
if err := json.NewEncoder(w).Encode(order); err != nil {
    logger.ErrorContext(ctx, "encode order", "err", err)
}
\`\`\`

### 4. Interface defined by the consumer
Bad
\`\`\`go
package store

type UserStore interface {
    Get(ctx context.Context, id string) (User, error)
    List(ctx context.Context) ([]User, error)
    Save(ctx context.Context, u User) error
    Delete(ctx context.Context, id string) error
}
\`\`\`
Good
\`\`\`go
package billing

type userGetter interface {
    Get(ctx context.Context, id string) (user.User, error)
}

type Service struct {
    users userGetter
}

func NewService(users userGetter) *Service {
    return &Service{users: users}
}
\`\`\`

### 5. Context
Bad
\`\`\`go
func (s *Store) Get(id string) (User, error) {
    row := s.db.QueryRow("select id, name from users where id = $1", id)
}
\`\`\`
Good
\`\`\`go
func (s *Store) Get(ctx context.Context, id string) (User, error) {
    row := s.db.QueryRowContext(ctx, "select id, name from users where id = $1", id)
}
\`\`\`

### 6. Logging
Bad
\`\`\`go
fmt.Println("order created", order.ID)
\`\`\`
\`\`\`go
slog.Info("order created", "order_id", order.ID)
\`\`\`
Good
\`\`\`go
package logx

type ctxKey struct{}

const Header = "X-Correlation-Id"

type Fields struct {
    CorrelationID string
    Path          string
    UserID        string
}

func With(ctx context.Context, f Fields) context.Context {
    return context.WithValue(ctx, ctxKey{}, f)
}

type handler struct {
    slog.Handler
    service string
}

func (h handler) Handle(ctx context.Context, r slog.Record) error {
    f, _ := ctx.Value(ctxKey{}).(Fields)
    r.AddAttrs(
        slog.String("correlation_id", f.CorrelationID),
        slog.String("path", f.Path),
        slog.String("user_id", f.UserID),
        slog.String("service", h.service),
    )
    return h.Handler.Handle(ctx, r)
}

func New(service string) *slog.Logger {
    return slog.New(handler{Handler: slog.NewJSONHandler(os.Stdout, nil), service: service})
}

func Middleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        id := r.Header.Get(Header)
        if id == "" {
            id = rand.Text()
        }
        w.Header().Set(Header, id)
        ctx := With(r.Context(), Fields{CorrelationID: id, Path: r.URL.Path})
        next.ServeHTTP(w, r.WithContext(ctx))
    })
}
\`\`\`
\`\`\`go
s.logger.InfoContext(ctx, "order created", "order_id", order.ID)
\`\`\`

### 7. Centralized HTTP client
Bad
\`\`\`go
func Rate(currency string) (Rate, error) {
    resp, err := http.Get("https://rates.internal/rates/" + currency)
}
\`\`\`
Good
\`\`\`go
type Client struct {
    http    *http.Client
    baseURL string
}

func NewClient(baseURL string, timeout time.Duration) *Client {
    return &Client{http: &http.Client{Timeout: timeout}, baseURL: baseURL}
}

func (c *Client) GetJSON(ctx context.Context, path string, out any) error {
    req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.baseURL+path, nil)
    if err != nil {
        return fmt.Errorf("build request %s: %w", path, err)
    }
    resp, err := c.http.Do(req)
    if err != nil {
        return fmt.Errorf("get %s: %w", path, err)
    }
    defer resp.Body.Close()
    if resp.StatusCode != http.StatusOK {
        return fmt.Errorf("get %s: status %d", path, resp.StatusCode)
    }
    return json.NewDecoder(resp.Body).Decode(out)
}

func (g *RatesGateway) Rate(ctx context.Context, currency string) (Rate, error) {
    var r Rate
    err := g.client.GetJSON(ctx, "/rates/"+currency, &r)
    return r, err
}
\`\`\`

### 8. Standard router
Bad
\`\`\`go
http.HandleFunc("/orders/", func(w http.ResponseWriter, r *http.Request) {
    if r.Method != http.MethodGet {
        w.WriteHeader(405)
        return
    }
    id := strings.TrimPrefix(r.URL.Path, "/orders/")
})
\`\`\`
Good
\`\`\`go
mux := http.NewServeMux()
mux.HandleFunc("GET /orders/{id}", h.getOrder)

func (h *Handler) getOrder(w http.ResponseWriter, r *http.Request) {
    id := r.PathValue("id")
}
\`\`\`

### 9. Utils package
Bad
\`\`\`go
package utils

func FormatMoney(cents int64) string
func ParseUserID(s string) string
\`\`\`
Good
\`\`\`go
package money

func (c Cents) String() string

package user

func ParseID(s string) (ID, error)
\`\`\`

### 10. Goroutine leak
Bad
\`\`\`go
go func() {
    for {
        poll()
        time.Sleep(time.Second)
    }
}()
\`\`\`
Good
\`\`\`go
go func() {
    ticker := time.NewTicker(time.Second)
    defer ticker.Stop()
    for {
        select {
        case <-ctx.Done():
            return
        case <-ticker.C:
            poll(ctx)
        }
    }
}()
\`\`\`

### 11. Configuration
Bad
\`\`\`go
func (s *Store) Open() error {
    db, err := sql.Open("pgx", os.Getenv("DATABASE_URL"))
}
\`\`\`
Good
\`\`\`go
type Config struct {
    DatabaseURL string
    Port        int
}

func Load() (Config, error) {
    port, err := strconv.Atoi(os.Getenv("PORT"))
    if err != nil {
        return Config{}, fmt.Errorf("PORT: %w", err)
    }
    url := os.Getenv("DATABASE_URL")
    if url == "" {
        return Config{}, errors.New("DATABASE_URL is required")
    }
    return Config{DatabaseURL: url, Port: port}, nil
}
\`\`\`

### 12. Table driven tests
Bad
\`\`\`go
func TestFee(t *testing.T) {
    if Fee(Express) != 20 {
        t.Fail()
    }
    if Fee(Standard) != 5 {
        t.Fail()
    }
}
\`\`\`
Good
\`\`\`go
func TestFee(t *testing.T) {
    tests := []struct {
        name string
        in   Shipping
        want int
    }{
        {"express costs more for next day delivery", Express, 20},
        {"standard is the cheap default", Standard, 5},
    }
    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            if got := Fee(tt.in); got != tt.want {
                t.Errorf("Fee(%v) = %d, want %d", tt.in, got, tt.want)
            }
        })
    }
}
\`\`\`

### 13. Typed constants
Bad
\`\`\`go
func Fee(kind string) int
\`\`\`
Good
\`\`\`go
type Shipping int

const (
    Standard Shipping = iota
    Express
)

func Fee(kind Shipping) int
\`\`\`

### 14. Errors mapped in one place
Bad
\`\`\`go
if err != nil {
    http.Error(w, err.Error(), 500)
    return
}
\`\`\`
Good
\`\`\`go
func writeError(ctx context.Context, w http.ResponseWriter, logger *slog.Logger, err error) {
    switch {
    case errors.Is(err, ErrNotFound):
        http.Error(w, "not found", http.StatusNotFound)
    case errors.Is(err, ErrInvalid):
        http.Error(w, "invalid request", http.StatusBadRequest)
    default:
        logger.ErrorContext(ctx, "request failed", "err", err)
        http.Error(w, "internal error", http.StatusInternalServerError)
    }
}
\`\`\`
`,jr=`# java stack

## Stack
* Java 25
* Maven
* Spring Boot 4.2.0
* Spring Data JDBC
* Postgres
* HikariCP
* Modular code

## Idiomatic Java
* Use \`record\` for data carriers and value objects.
* Use \`sealed interface\` plus \`record\` for closed sets of cases, and \`switch\` pattern matching over them.
* Use \`Optional\` as a return type only. Never as a field or a parameter.
* Use virtual threads (\`spring.threads.virtual.enabled=true\`) instead of reactive code.
* Constructor injection only, with \`final\` fields. No field \`@Autowired\`.
* Use text blocks for SQL and multi line strings.
* Use \`List.of\`, \`Map.of\`, \`Set.of\` for immutable collections.

## Principles in Java
* Separation of concerns: \`@RestController\` parses and returns DTOs, \`@Service\` holds rules, Spring Data JDBC \`Repository\` talks to Postgres.
* DRY: shared rules go into a domain method or a small \`final\` utility class in the feature package.
* Interfaces: the service depends on interfaces for outbound ports (\`PaymentGateway\`, \`Clock\`). Spring wires the implementation.

## Centralization rules in Java
* Logging: one centralized \`AppLogger\` class is the only way to log. It wraps SLF4J and always adds the common fields: correlation id, request path, user id and service name, taken from the MDC. A servlet filter reads or creates the \`X-Correlation-Id\` header, puts it in the MDC and clears it at the end of the request. The \`RestClient\` bean forwards the same header on outbound calls. No \`System.out\`, no \`LoggerFactory.getLogger\` outside \`AppLogger\`.
* HTTP client: one \`RestClient\` bean built in a \`@Configuration\` class with base URL, timeouts and error handler. Inject it. Never call \`RestClient.create()\` or \`new HttpClient\` in a service.
* Config: one \`@ConfigurationProperties\` record per area. No \`@Value\` scattered around, no \`System.getenv\`.
* Errors: one \`@RestControllerAdvice\` maps exceptions to \`ProblemDetail\`.
* JSON: the Spring \`ObjectMapper\` bean. Never \`new ObjectMapper()\`.
* Time: inject \`java.time.Clock\`. Never \`LocalDateTime.now()\` without a clock.

## Bad vs Good

### 1. Data carrier
Bad
\`\`\`java
public class Order {
    private String id;
    private BigDecimal total;
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public BigDecimal getTotal() { return total; }
    public void setTotal(BigDecimal total) { this.total = total; }
}
\`\`\`
Good
\`\`\`java
public record Order(String id, BigDecimal total) {}
\`\`\`

### 2. Dependency injection
Bad
\`\`\`java
@Service
public class OrderService {
    @Autowired
    private OrderRepository repository;
}
\`\`\`
Good
\`\`\`java
@Service
public class OrderService {
    private final OrderRepository repository;

    public OrderService(OrderRepository repository) {
        this.repository = repository;
    }
}
\`\`\`

### 3. Closed set of cases
Bad
\`\`\`java
public double area(Object shape) {
    if (shape instanceof Circle) {
        Circle c = (Circle) shape;
        return Math.PI * c.r() * c.r();
    } else if (shape instanceof Square) {
        Square s = (Square) shape;
        return s.side() * s.side();
    }
    throw new IllegalArgumentException();
}
\`\`\`
Good
\`\`\`java
public sealed interface Shape permits Circle, Square {}
public record Circle(double r) implements Shape {}
public record Square(double side) implements Shape {}

public double area(Shape shape) {
    return switch (shape) {
        case Circle c -> Math.PI * c.r() * c.r();
        case Square s -> s.side() * s.side();
    };
}
\`\`\`

### 4. Optional
Bad
\`\`\`java
public Customer find(String id) {
    return repository.findById(id).orElse(null);
}
\`\`\`
Good
\`\`\`java
public Optional<Customer> find(String id) {
    return repository.findById(id);
}
\`\`\`

### 5. Logging
Bad
\`\`\`java
System.out.println("order created " + order.id());
\`\`\`
\`\`\`java
private static final Logger log = LoggerFactory.getLogger(OrderService.class);

log.info("order created id={}", order.id());
\`\`\`
Good
\`\`\`java
public final class AppLogger {
    private final Logger log;

    private AppLogger(Class<?> owner) {
        this.log = LoggerFactory.getLogger(owner);
    }

    public static AppLogger of(Class<?> owner) {
        return new AppLogger(owner);
    }

    public void info(String event, Map<String, Object> fields) {
        log.atInfo().addKeyValue("correlationId", MDC.get(CorrelationId.KEY)).setMessage(event)
                .addKeyValue("fields", fields).log();
    }

    public void error(String event, Throwable cause, Map<String, Object> fields) {
        log.atError().addKeyValue("correlationId", MDC.get(CorrelationId.KEY)).setMessage(event)
                .addKeyValue("fields", fields).setCause(cause).log();
    }
}

@Component
public class CorrelationIdFilter extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        String id = Optional.ofNullable(req.getHeader(CorrelationId.HEADER)).orElseGet(() -> UUID.randomUUID().toString());
        MDC.put(CorrelationId.KEY, id);
        res.setHeader(CorrelationId.HEADER, id);
        try {
            chain.doFilter(req, res);
        } finally {
            MDC.remove(CorrelationId.KEY);
        }
    }
}

private static final AppLogger log = AppLogger.of(OrderService.class);

log.info("order created", Map.of("orderId", order.id()));
\`\`\`

### 6. Centralized REST client
Bad
\`\`\`java
public Rate fetchRate(String currency) {
    RestClient client = RestClient.create("https://rates.internal");
    return client.get().uri("/rates/{c}", currency).retrieve().body(Rate.class);
}
\`\`\`
Good
\`\`\`java
@Configuration
public class HttpClients {
    @Bean
    RestClient ratesClient(RatesProperties props, RestClient.Builder builder) {
        return builder.baseUrl(props.baseUrl())
                .defaultStatusHandler(HttpStatusCode::isError, (req, res) -> {
                    throw new RatesUnavailable(res.getStatusCode());
                })
                .build();
    }
}

@Component
public class RatesGateway {
    private final RestClient ratesClient;

    public RatesGateway(RestClient ratesClient) {
        this.ratesClient = ratesClient;
    }

    public Rate fetchRate(String currency) {
        return ratesClient.get().uri("/rates/{c}", currency).retrieve().body(Rate.class);
    }
}
\`\`\`

### 7. Configuration
Bad
\`\`\`java
String url = System.getenv("RATES_URL");
int timeout = Integer.parseInt(System.getenv("RATES_TIMEOUT"));
\`\`\`
Good
\`\`\`java
@ConfigurationProperties("rates")
public record RatesProperties(URI baseUrl, Duration timeout) {}
\`\`\`

### 8. Separation of concerns
Bad
\`\`\`java
@RestController
public class OrderController {
    private final JdbcTemplate jdbc;

    @PostMapping("/orders")
    public void create(@RequestBody Map<String, Object> body) {
        jdbc.update("insert into orders(id, total) values (?, ?)", body.get("id"), body.get("total"));
    }
}
\`\`\`
Good
\`\`\`java
@RestController
public class OrderController {
    private final OrderService service;

    public OrderController(OrderService service) {
        this.service = service;
    }

    @PostMapping("/orders")
    public OrderResponse create(@Valid @RequestBody CreateOrderRequest request) {
        return OrderResponse.from(service.create(request.toCommand()));
    }
}
\`\`\`

### 9. Error handling in one place
Bad
\`\`\`java
@GetMapping("/orders/{id}")
public ResponseEntity<?> get(@PathVariable String id) {
    try {
        return ResponseEntity.ok(service.get(id));
    } catch (Exception e) {
        return ResponseEntity.status(500).body(e.getMessage());
    }
}
\`\`\`
Good
\`\`\`java
@GetMapping("/orders/{id}")
public OrderResponse get(@PathVariable String id) {
    return OrderResponse.from(service.get(id));
}

@RestControllerAdvice
public class ApiErrors {
    @ExceptionHandler(OrderNotFound.class)
    ProblemDetail notFound(OrderNotFound e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }
}
\`\`\`

### 10. Swallowed exception
Bad
\`\`\`java
try {
    gateway.charge(payment);
} catch (Exception e) {
}
\`\`\`
Good
\`\`\`java
try {
    gateway.charge(payment);
} catch (GatewayTimeout e) {
    throw new PaymentFailed(payment.id(), e);
}
\`\`\`

### 11. Clock
Bad
\`\`\`java
public boolean isExpired(Token token) {
    return token.expiresAt().isBefore(Instant.now());
}
\`\`\`
Good
\`\`\`java
public boolean isExpired(Token token) {
    return token.expiresAt().isBefore(clock.instant());
}
\`\`\`

### 12. Interface at the boundary
Bad
\`\`\`java
@Service
public class CheckoutService {
    private final StripeClient stripe = new StripeClient();
}
\`\`\`
Good
\`\`\`java
public interface PaymentGateway {
    Receipt charge(Payment payment);
}

@Service
public class CheckoutService {
    private final PaymentGateway gateway;

    public CheckoutService(PaymentGateway gateway) {
        this.gateway = gateway;
    }
}
\`\`\`

### 13. DRY
Bad
\`\`\`java
BigDecimal invoiceTotal = items.stream().map(i -> i.price().multiply(BigDecimal.valueOf(i.qty()))).reduce(BigDecimal.ZERO, BigDecimal::add);
BigDecimal cartTotal = lines.stream().map(l -> l.price().multiply(BigDecimal.valueOf(l.qty()))).reduce(BigDecimal.ZERO, BigDecimal::add);
\`\`\`
Good
\`\`\`java
public record LineItem(BigDecimal price, int qty) {
    BigDecimal subtotal() {
        return price.multiply(BigDecimal.valueOf(qty));
    }

    static BigDecimal total(List<LineItem> items) {
        return items.stream().map(LineItem::subtotal).reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
\`\`\`

### 14. SQL
Bad
\`\`\`java
jdbc.query("select * from orders where customer_id = '" + customerId + "'", mapper);
\`\`\`
Good
\`\`\`java
public interface OrderRepository extends ListCrudRepository<Order, String> {
    @Query("""
            select id, total
            from orders
            where customer_id = :customerId
            """)
    List<Order> findByCustomer(String customerId);
}
\`\`\`

### 15. Immutable collections
Bad
\`\`\`java
List<String> roles = new ArrayList<>();
roles.add("admin");
roles.add("user");
return roles;
\`\`\`
Good
\`\`\`java
return List.of("admin", "user");
\`\`\`
`,Mr=`# kotlin stack

## Stack
* Kotlin 2.x
* Java 25
* Gradle wrapper (\`./gradlew\`)
* Spring Boot 4.2.0
* Postgres
* HikariCP
* Proper types and modular code

## Idiomatic Kotlin
* Use \`data class\` for value objects and DTOs, with \`val\` fields.
* Use \`sealed interface\` plus \`when\` for closed sets of cases. No \`else\` branch when the \`when\` is exhaustive.
* Use nullable types (\`T?\`) with \`?.\`, \`?:\` and \`let\`. Never \`!!\`.
* Use expression bodies for short functions.
* Use \`val\` everywhere, \`var\` only when a value must change.
* Use \`require\` and \`check\` for preconditions.
* Use named and default arguments instead of overloads and builders.
* Use \`List\`, \`Map\`, \`Set\` (read only) in signatures, never \`MutableList\` unless the caller must mutate.
* Use \`@JvmInline value class\` for typed IDs.

## Principles in Kotlin
* Separation of concerns: controller, service and repository in the same feature package, each with one job.
* DRY: shared logic goes into a member function, an extension function or a top level function in the feature package.
* Interfaces: outbound ports are Kotlin interfaces injected through the primary constructor.

## Centralization rules in Kotlin
* Logging: one centralized \`AppLogger\` class is the only way to log. It wraps SLF4J and always adds the common fields: correlation id, request path, user id and service name, taken from the MDC. A servlet filter reads or creates the \`X-Correlation-Id\` header, puts it in the MDC and clears it at the end of the request. The \`RestClient\` bean forwards the same header on outbound calls. No \`println\`, no \`LoggerFactory.getLogger\` outside \`AppLogger\`.
* HTTP client: one \`RestClient\` bean in a \`@Configuration\` class. Every outbound REST call uses it through a gateway class.
* Config: one \`@ConfigurationProperties\` data class per area. No \`System.getenv\` in the code.
* Errors: one \`@RestControllerAdvice\`.
* JSON: the Spring \`ObjectMapper\` bean with the Kotlin module. Never build a new mapper.
* Time: inject \`java.time.Clock\`.

## Bad vs Good

### 1. Data class
Bad
\`\`\`kotlin
class User {
    var id: String = ""
    var email: String = ""
}
\`\`\`
Good
\`\`\`kotlin
data class User(val id: UserId, val email: String)
\`\`\`

### 2. Null safety
Bad
\`\`\`kotlin
fun emailDomain(user: User?): String = user!!.email.split("@")[1]
\`\`\`
Good
\`\`\`kotlin
fun emailDomain(user: User?): String? = user?.email?.substringAfter("@")
\`\`\`

### 3. Sealed types
Bad
\`\`\`kotlin
fun describe(result: Any): String =
    if (result is Success) "ok \${result.value}"
    else if (result is Failure) "failed \${result.reason}"
    else "unknown"
\`\`\`
Good
\`\`\`kotlin
sealed interface Result
data class Success(val value: Int) : Result
data class Failure(val reason: String) : Result

fun describe(result: Result): String = when (result) {
    is Success -> "ok \${result.value}"
    is Failure -> "failed \${result.reason}"
}
\`\`\`

### 4. Constructor injection
Bad
\`\`\`kotlin
@Service
class OrderService {
    @Autowired
    lateinit var repository: OrderRepository
}
\`\`\`
Good
\`\`\`kotlin
@Service
class OrderService(private val repository: OrderRepository)
\`\`\`

### 5. Default arguments
Bad
\`\`\`kotlin
fun page(size: Int): Page = page(size, 0)
fun page(size: Int, offset: Int): Page = Page(size, offset)
\`\`\`
Good
\`\`\`kotlin
fun page(size: Int = 20, offset: Int = 0): Page = Page(size, offset)
\`\`\`

### 6. Typed IDs
Bad
\`\`\`kotlin
fun transfer(from: String, to: String, amount: Long)
\`\`\`
Good
\`\`\`kotlin
@JvmInline value class AccountId(val value: String)

fun transfer(from: AccountId, to: AccountId, amount: Money)
\`\`\`

### 7. Logging
Bad
\`\`\`kotlin
println("payment failed for $orderId")
\`\`\`
\`\`\`kotlin
private val log = LoggerFactory.getLogger(PaymentService::class.java)

log.warn("payment failed orderId={}", orderId.value)
\`\`\`
Good
\`\`\`kotlin
class AppLogger private constructor(private val log: Logger) {
    fun info(event: String, vararg fields: Pair<String, Any?>) =
        log.atInfo().withCommon().setMessage(event).addKeyValue("fields", mapOf(*fields)).log()

    fun error(event: String, cause: Throwable, vararg fields: Pair<String, Any?>) =
        log.atError().withCommon().setMessage(event).addKeyValue("fields", mapOf(*fields)).setCause(cause).log()

    private fun LoggingEventBuilder.withCommon(): LoggingEventBuilder =
        addKeyValue("correlationId", MDC.get(CorrelationId.KEY))

    companion object {
        fun of(owner: KClass<*>): AppLogger = AppLogger(LoggerFactory.getLogger(owner.java))
    }
}

@Component
class CorrelationIdFilter : OncePerRequestFilter() {
    override fun doFilterInternal(req: HttpServletRequest, res: HttpServletResponse, chain: FilterChain) {
        val id = req.getHeader(CorrelationId.HEADER) ?: UUID.randomUUID().toString()
        MDC.put(CorrelationId.KEY, id)
        res.setHeader(CorrelationId.HEADER, id)
        try {
            chain.doFilter(req, res)
        } finally {
            MDC.remove(CorrelationId.KEY)
        }
    }
}

class PaymentService {
    private val log = AppLogger.of(PaymentService::class)

    fun fail(orderId: OrderId) = log.info("payment failed", "orderId" to orderId.value)
}
\`\`\`

### 8. Centralized REST client
Bad
\`\`\`kotlin
fun stock(sku: String): Stock =
    RestClient.create("https://stock.internal").get().uri("/stock/$sku").retrieve().body(Stock::class.java)!!
\`\`\`
Good
\`\`\`kotlin
@Configuration
class HttpClients {
    @Bean
    fun stockClient(props: StockProperties, builder: RestClient.Builder): RestClient =
        builder.baseUrl(props.baseUrl.toString()).build()
}

@Component
class StockGateway(private val stockClient: RestClient) {
    fun stock(sku: Sku): Stock? =
        stockClient.get().uri("/stock/{sku}", sku.value).retrieve().body<Stock>()
}
\`\`\`

### 9. Configuration
Bad
\`\`\`kotlin
val baseUrl = System.getenv("STOCK_URL") ?: "http://localhost"
\`\`\`
Good
\`\`\`kotlin
@ConfigurationProperties("stock")
data class StockProperties(val baseUrl: URI, val timeout: Duration)
\`\`\`

### 10. Preconditions
Bad
\`\`\`kotlin
fun withdraw(amount: Long) {
    if (amount <= 0) throw IllegalArgumentException("bad amount")
}
\`\`\`
Good
\`\`\`kotlin
fun withdraw(amount: Long) {
    require(amount > 0) { "amount must be positive, was $amount" }
}
\`\`\`

### 11. Collections
Bad
\`\`\`kotlin
val names = ArrayList<String>()
for (u in users) {
    if (u.active) names.add(u.name)
}
\`\`\`
Good
\`\`\`kotlin
val names = users.filter { it.active }.map { it.name }
\`\`\`

### 12. Read only signatures
Bad
\`\`\`kotlin
fun total(items: MutableList<Item>): Money
\`\`\`
Good
\`\`\`kotlin
fun total(items: List<Item>): Money
\`\`\`

### 13. Interface at the boundary
Bad
\`\`\`kotlin
@Service
class NotificationService {
    private val smtp = SmtpClient("smtp.internal", 25)
}
\`\`\`
Good
\`\`\`kotlin
interface Mailer {
    fun send(mail: Mail)
}

@Service
class NotificationService(private val mailer: Mailer)
\`\`\`
`,Nr=`# nodejs stack

## Stack
* Node.js 26
* npm
* TypeScript 7.x
* Express.js
* Modular code and proper types

## Idiomatic Node.js and TypeScript
* \`strict: true\`, ES modules (\`"type": "module"\`), no \`require\`.
* No \`any\`. Use \`unknown\` for request bodies and parse them at the edge.
* \`async\` and \`await\` everywhere. No callbacks, no \`.then\` chains.
* Use the built in \`fetch\`, \`node:test\`, \`node:fs/promises\`, \`AbortSignal.timeout\`. Import core modules with the \`node:\` prefix.
* Express 5 forwards rejected promises to the error middleware, so handlers do not need \`try\` and \`catch\` around every call.
* One router per feature, mounted in \`app.ts\`. The \`server.ts\` file only calls \`listen\`, so tests import \`app\` without opening a port.
* \`const\` by default, \`let\` only when a value must change, never \`var\`.
* Graceful shutdown on \`SIGTERM\`: stop accepting requests, close the pool, then exit.
* Never block the event loop with sync IO (\`readFileSync\`) or heavy CPU work in a request.

## Principles in Node.js
* Separation of concerns: \`routes\` (Express), \`services\` (rules), \`repos\` (database), \`config\`, \`http\`. Services never import \`express\`.
* DRY: shared logic goes into the module that owns it. No \`utils.ts\` dumping ground.
* Interfaces: services receive repositories and gateways as typed interfaces through a factory function or constructor.

## Centralization rules in Node.js
* Logging: one centralized \`logger.ts\` module is the only way to log. It always adds the common fields: correlation id, request path, user id and service name, read from an \`AsyncLocalStorage\` request context. One Express middleware reads or creates the \`X-Correlation-Id\` header and runs the request inside that context. The shared \`http.ts\` client forwards it on outbound calls. No \`console.log\` anywhere else.
* HTTP client: one \`http.ts\` module wrapping \`fetch\` with base URL, timeout, headers and error mapping. Every outbound REST call goes through it. No raw \`fetch\` in services.
* Config: one \`config.ts\` reads \`process.env\` once at startup into a typed, frozen object. No \`process.env\` anywhere else.
* Errors: one \`AppError\` hierarchy and one Express error middleware that maps it to HTTP status.
* Validation: one parse step per route at the edge. Services receive typed values.
* Database: one pool created at startup and passed to repositories.

## Bad vs Good

### 1. any request body
Bad
\`\`\`ts
router.post("/orders", async (req, res) => {
  const order = await service.create(req.body as any);
  res.json(order);
});
\`\`\`
Good
\`\`\`ts
router.post("/orders", async (req, res) => {
  const input = parseNewOrder(req.body);
  res.status(201).json(await service.create(input));
});
\`\`\`

### 2. Callbacks
Bad
\`\`\`ts
fs.readFile(path, "utf8", (err, data) => {
  if (err) throw err;
  handle(data);
});
\`\`\`
Good
\`\`\`ts
import { readFile } from "node:fs/promises";

const data = await readFile(path, "utf8");
handle(data);
\`\`\`

### 3. Express in services
Bad
\`\`\`ts
export async function createOrder(req: Request, res: Response) {
  const result = await db.query("insert into orders(total) values ($1) returning *", [req.body.total]);
  res.json(result.rows[0]);
}
\`\`\`
Good
\`\`\`ts
export function orderService(repo: OrderRepo, clock: Clock) {
  return {
    create: (input: NewOrder): Promise<Order> => repo.insert({ ...input, createdAt: clock.now() }),
  };
}
\`\`\`

### 4. Errors mapped in one place
Bad
\`\`\`ts
router.get("/orders/:id", async (req, res) => {
  try {
    res.json(await service.get(req.params.id));
  } catch (e) {
    res.status(500).send(String(e));
  }
});
\`\`\`
Good
\`\`\`ts
router.get("/orders/:id", async (req, res) => {
  res.json(await service.get(req.params.id));
});

export class AppError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  logger.error("unhandled error", { err });
  res.status(500).json({ error: "internal error" });
};
\`\`\`

### 5. Centralized HTTP client
Bad
\`\`\`ts
export async function getRate(currency: string) {
  const res = await fetch(\`https://rates.internal/rates/\${currency}\`);
  return res.json();
}
\`\`\`
Good
\`\`\`ts
export function httpClient(baseUrl: string, timeoutMs: number) {
  return {
    async getJson<T>(path: string, parse: (raw: unknown) => T): Promise<T> {
      const res = await fetch(new URL(path, baseUrl), {
        signal: AbortSignal.timeout(timeoutMs),
        headers: { [CORRELATION_HEADER]: correlationId() },
      });
      if (!res.ok) throw new AppError(502, \`upstream \${path} returned \${res.status}\`);
      return parse(await res.json());
    },
  };
}

export type HttpClient = ReturnType<typeof httpClient>;

export function ratesGateway(http: HttpClient) {
  return {
    rate: (currency: Currency) => http.getJson(\`/rates/\${currency}\`, parseRate),
  };
}
\`\`\`

### 6. Configuration
Bad
\`\`\`ts
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
\`\`\`
Good
\`\`\`ts
function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(\`\${name} is required\`);
  return value;
}

export const config = Object.freeze({
  databaseUrl: required("DATABASE_URL"),
  port: Number(process.env.PORT ?? 3000),
  ratesUrl: required("RATES_URL"),
});
\`\`\`

### 7. Logging
Bad
\`\`\`ts
console.log("order created", order.id);
\`\`\`
Good
\`\`\`ts
import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";

export const CORRELATION_HEADER = "x-correlation-id";

type RequestContext = { readonly correlationId: string; readonly path: string; userId?: string };
type Fields = Readonly<Record<string, unknown>>;

const storage = new AsyncLocalStorage<RequestContext>();

export function correlationId(): string {
  return storage.getStore()?.correlationId ?? randomUUID();
}

export const correlationMiddleware: RequestHandler = (req, res, next) => {
  const id = req.header(CORRELATION_HEADER) ?? randomUUID();
  res.setHeader(CORRELATION_HEADER, id);
  storage.run({ correlationId: id, path: req.path }, next);
};

function write(level: "info" | "warn" | "error", event: string, fields: Fields): void {
  const ctx = storage.getStore();
  const entry = {
    time: new Date().toISOString(),
    level,
    event,
    service: config.serviceName,
    correlationId: ctx?.correlationId,
    path: ctx?.path,
    userId: ctx?.userId,
    ...fields,
  };
  process.stdout.write(\`\${JSON.stringify(entry)}\\n\`);
}

export const logger = {
  info: (event: string, fields: Fields = {}) => write("info", event, fields),
  warn: (event: string, fields: Fields = {}) => write("warn", event, fields),
  error: (event: string, fields: Fields = {}) => write("error", event, fields),
};
\`\`\`
\`\`\`ts
logger.info("order created", { orderId: order.id });
\`\`\`

### 8. Blocking the event loop
Bad
\`\`\`ts
router.get("/report", (_req, res) => {
  res.send(fs.readFileSync("report.csv", "utf8"));
});
\`\`\`
Good
\`\`\`ts
router.get("/report", async (_req, res) => {
  res.type("text/csv").send(await readFile(reportPath, "utf8"));
});
\`\`\`

### 9. App and server split
Bad
\`\`\`ts
const app = express();
app.use("/orders", ordersRouter);
app.listen(3000);
export default app;
\`\`\`
Good
\`\`\`ts
export function createApp(deps: Deps): Express {
  const app = express();
  app.use(correlationMiddleware);
  app.use(express.json());
  app.use("/orders", ordersRouter(deps.orders));
  app.use(errorHandler);
  return app;
}
\`\`\`
\`\`\`ts
const deps = buildDeps(config);
const server = createApp(deps).listen(config.port);
process.on("SIGTERM", () => server.close(() => deps.pool.end()));
\`\`\`

### 10. Interfaces for repositories
Bad
\`\`\`ts
import { pool } from "../db.js";

export async function getUser(id: string) {
  return (await pool.query("select * from users where id = $1", [id])).rows[0];
}
\`\`\`
Good
\`\`\`ts
export interface UserRepo {
  find(id: UserId): Promise<User | undefined>;
}

export function userService(users: UserRepo) {
  return {
    async get(id: UserId): Promise<User> {
      const user = await users.find(id);
      if (!user) throw new AppError(404, \`user \${id} not found\`);
      return user;
    },
  };
}
\`\`\`

### 11. Promise chains
Bad
\`\`\`ts
getUser(id).then((u) => getOrders(u.id)).then((orders) => res.json(orders)).catch(next);
\`\`\`
Good
\`\`\`ts
const user = await getUser(id);
res.json(await getOrders(user.id));
\`\`\`

### 12. Parallel independent calls
Bad
\`\`\`ts
const user = await users.get(id);
const prefs = await prefsRepo.get(id);
\`\`\`
Good
\`\`\`ts
const [user, prefs] = await Promise.all([users.get(id), prefsRepo.get(id)]);
\`\`\`

### 13. Tests with node:test
Bad
\`\`\`ts
test("works", async () => {
  const res = await fetch("http://localhost:3000/orders/1");
  assert.ok(res);
});
\`\`\`
Good
\`\`\`ts
import { test } from "node:test";
import assert from "node:assert/strict";

test("missing order returns 404 so clients can tell it apart from a server failure", async () => {
  const app = createApp(fakeDeps({ orders: [] }));
  const server = app.listen(0);
  const { port } = server.address() as AddressInfo;
  const res = await fetch(\`http://127.0.0.1:\${port}/orders/nope\`);
  server.close();
  assert.equal(res.status, 404);
});
\`\`\`
`,Pr=`# python stack

## Stack
* Python 3.15.x
* uv
* ty for type checking
* Granian as the server
* Proper type hints and modular code
* Tests

## Idiomatic Python
* Type hints on every function signature and every class attribute. \`ty check\` must pass.
* Use builtin generics and unions: \`list[str]\`, \`dict[str, int]\`, \`str | None\`. No \`typing.List\`, no \`Optional\`.
* Use \`@dataclass(frozen=True, slots=True)\` for value objects.
* Use \`enum.Enum\` or \`StrEnum\` for closed sets of values, and \`match\` for branching on them.
* Use \`typing.Protocol\` for interfaces.
* Use comprehensions for simple transformations, plain loops when there are side effects.
* Use context managers (\`with\`) for every resource: files, connections, locks.
* Use \`pathlib.Path\`, never string paths with \`os.path\`.
* Use f-strings for formatting, except in log calls.
* Raise specific exceptions, never bare \`except:\` or \`except Exception: pass\`.
* No mutable default arguments.
* \`uv add\` for dependencies, \`uv run\` to run anything. No \`pip install\`.

## Principles in Python
* Separation of concerns: \`api\` (ASGI app, routes), \`domain\` (rules, dataclasses), \`repo\` (database), \`config\`. Domain imports nothing from \`api\`.
* DRY: shared logic goes into a function in the owning module. No \`utils.py\` dumping ground.
* Interfaces: \`Protocol\` classes for repositories, gateways and clocks. Pass implementations into constructors.

## Centralization rules in Python
* Logging: one centralized \`log.py\` module is the only place that configures logging. It installs a filter that always adds the common fields: correlation id, request path, user id and service name, read from a \`contextvars.ContextVar\`. An ASGI middleware reads or creates the \`X-Correlation-Id\` header and sets the context var for the request. The shared HTTP client forwards it on outbound calls. Modules get their logger with \`log.get(__name__)\`. No \`print\`, no \`logging.basicConfig\` anywhere else.
* HTTP client: one \`HttpClient\` class built on the standard \`urllib.request\`, with base URL, timeout, correlation id header and error mapping. No extra HTTP library. Every outbound REST call goes through it. Never call \`requests.get\` or \`urlopen\` across the code.
* Config: one frozen \`Settings\` dataclass built from the environment at startup. No \`os.environ\` reads deep in the code.
* Errors: one exception hierarchy per app (\`AppError\` base), mapped to HTTP status in one place.
* Database: one connection pool created at startup and passed to repositories.
* Time: inject a \`Clock\` protocol or a \`Callable[[], datetime]\`.

## Bad vs Good

### 1. Type hints
Bad
\`\`\`python
def total(items):
    return sum(i["price"] * i["qty"] for i in items)
\`\`\`
Good
\`\`\`python
def total(items: list[LineItem]) -> Decimal:
    return sum((i.subtotal() for i in items), Decimal(0))
\`\`\`

### 2. Dataclass instead of dict
Bad
\`\`\`python
user = {"id": "u1", "email": "a@b.com", "active": True}
\`\`\`
Good
\`\`\`python
@dataclass(frozen=True, slots=True)
class User:
    id: UserId
    email: str
    active: bool
\`\`\`

### 3. Modern typing
Bad
\`\`\`python
from typing import List, Optional, Dict

def find(ids: List[str]) -> Optional[Dict[str, int]]: ...
\`\`\`
Good
\`\`\`python
def find(ids: list[str]) -> dict[str, int] | None: ...
\`\`\`

### 4. Enum and match
Bad
\`\`\`python
def fee(kind: str) -> int:
    if kind == "express":
        return 20
    elif kind == "standard":
        return 5
    return 0
\`\`\`
Good
\`\`\`python
class Shipping(StrEnum):
    EXPRESS = "express"
    STANDARD = "standard"


def fee(kind: Shipping) -> int:
    match kind:
        case Shipping.EXPRESS:
            return 20
        case Shipping.STANDARD:
            return 5
\`\`\`

### 5. Protocol at the boundary
Bad
\`\`\`python
class OrderService:
    def __init__(self) -> None:
        self.db = psycopg.connect("postgresql://localhost/app")
\`\`\`
Good
\`\`\`python
class OrderRepository(Protocol):
    def save(self, order: Order) -> None: ...
    def get(self, order_id: OrderId) -> Order | None: ...


class OrderService:
    def __init__(self, repo: OrderRepository, clock: Clock) -> None:
        self._repo = repo
        self._clock = clock
\`\`\`

### 6. Mutable default argument
Bad
\`\`\`python
def add_tag(tag: str, tags: list[str] = []) -> list[str]:
    tags.append(tag)
    return tags
\`\`\`
Good
\`\`\`python
def add_tag(tag: str, tags: tuple[str, ...] = ()) -> tuple[str, ...]:
    return (*tags, tag)
\`\`\`

### 7. Swallowed exception
Bad
\`\`\`python
try:
    gateway.charge(payment)
except:
    pass
\`\`\`
Good
\`\`\`python
try:
    gateway.charge(payment)
except GatewayTimeout as e:
    raise PaymentFailed(payment.id) from e
\`\`\`

### 8. Logging
Bad
\`\`\`python
print(f"order {order.id} created")
\`\`\`
\`\`\`python
logging.basicConfig(level=logging.INFO)
logging.info("order created id=%s", order.id)
\`\`\`
Good
\`\`\`python
HEADER = "x-correlation-id"


@dataclass(frozen=True, slots=True)
class RequestContext:
    correlation_id: str
    path: str
    user_id: str | None = None


_current: ContextVar[RequestContext | None] = ContextVar("request_context", default=None)


class _ContextFilter(logging.Filter):
    def __init__(self, service: str) -> None:
        super().__init__()
        self._service = service

    def filter(self, record: logging.LogRecord) -> bool:
        ctx = _current.get()
        record.correlation_id = ctx.correlation_id if ctx else "-"
        record.path = ctx.path if ctx else "-"
        record.user_id = ctx.user_id if ctx and ctx.user_id else "-"
        record.service = self._service
        return True


def setup(service: str) -> None:
    handler = logging.StreamHandler()
    handler.addFilter(_ContextFilter(service))
    handler.setFormatter(logging.Formatter(
        "%(asctime)s %(levelname)s %(service)s %(correlation_id)s %(path)s %(user_id)s %(name)s %(message)s"
    ))
    logging.basicConfig(level=logging.INFO, handlers=[handler])


def get(name: str) -> logging.Logger:
    return logging.getLogger(name)


def correlation_id() -> str:
    ctx = _current.get()
    return ctx.correlation_id if ctx else uuid.uuid4().hex


def correlation_middleware(app: ASGIApp) -> ASGIApp:
    async def wrapped(scope: Scope, receive: Receive, send: Send) -> None:
        headers = dict(scope.get("headers", []))
        incoming = headers.get(HEADER.encode())
        cid = incoming.decode() if incoming else uuid.uuid4().hex
        token = _current.set(RequestContext(correlation_id=cid, path=scope.get("path", "")))
        try:
            await app(scope, receive, send)
        finally:
            _current.reset(token)
    return wrapped
\`\`\`
\`\`\`python
logger = log.get(__name__)

logger.info("order created id=%s", order.id)
\`\`\`

### 9. Centralized HTTP client
Bad
\`\`\`python
def rate(currency: str) -> dict:
    return json.load(urllib.request.urlopen(f"https://rates.internal/rates/{currency}"))
\`\`\`
Good
\`\`\`python
class HttpClient:
    def __init__(self, base_url: str, timeout: float) -> None:
        self._base_url = base_url.rstrip("/")
        self._timeout = timeout

    def get_json(self, path: str) -> object:
        request = urllib.request.Request(
            f"{self._base_url}{path}",
            headers={"Accept": "application/json", log.HEADER: log.correlation_id()},
        )
        try:
            with urllib.request.urlopen(request, timeout=self._timeout) as response:
                return json.load(response)
        except urllib.error.HTTPError as e:
            raise UpstreamError(path, e.code) from e


class RatesGateway:
    def __init__(self, http: HttpClient) -> None:
        self._http = http

    def rate(self, currency: Currency) -> Rate:
        return Rate.from_json(self._http.get_json(f"/rates/{currency.value}"))
\`\`\`

### 10. Configuration
Bad
\`\`\`python
def connect() -> Connection:
    return psycopg.connect(os.environ["DATABASE_URL"])
\`\`\`
Good
\`\`\`python
@dataclass(frozen=True, slots=True)
class Settings:
    database_url: str
    port: int

    @classmethod
    def from_env(cls, env: Mapping[str, str]) -> "Settings":
        return cls(database_url=env["DATABASE_URL"], port=int(env.get("PORT", "8000")))
\`\`\`

### 11. Context managers
Bad
\`\`\`python
f = open(path)
data = f.read()
f.close()
\`\`\`
Good
\`\`\`python
data = Path(path).read_text()
\`\`\`

### 12. Pathlib
Bad
\`\`\`python
report = os.path.join(os.path.dirname(__file__), "reports", name + ".csv")
\`\`\`
Good
\`\`\`python
report = Path(__file__).parent / "reports" / f"{name}.csv"
\`\`\`

### 13. Comprehension
Bad
\`\`\`python
names = []
for u in users:
    if u.active:
        names.append(u.name)
\`\`\`
Good
\`\`\`python
names = [u.name for u in users if u.active]
\`\`\`

### 14. Errors mapped in one place
Bad
\`\`\`python
def get_order(order_id: str) -> tuple[int, dict[str, object]]:
    try:
        return 200, service.get(order_id).to_json()
    except Exception as e:
        return 500, {"error": str(e)}
\`\`\`
Good
\`\`\`python
class AppError(Exception):
    status = 500


class NotFound(AppError):
    status = 404


class Invalid(AppError):
    status = 400


def to_response(exc: AppError) -> tuple[int, dict[str, object]]:
    logger.warning("request failed status=%s error=%s", exc.status, exc)
    return exc.status, {"error": str(exc)}
\`\`\`

### 15. Running tools
Bad
\`\`\`bash
pip install granian
python -m pytest
\`\`\`
Good
\`\`\`bash
uv add granian
uv run pytest
uv run ty check
\`\`\`
`,Fr=`# rust stack

## Stack
* Rust 1.100.1, edition 2024
* Tokio
* Async code, functions return \`Result\`
* Traits and modular code

## Build mode
* Debug builds are fine while testing and troubleshooting.
* Once the app is done and working, everything must be in release mode: \`cargo build --release\`, \`cargo run --release\`, \`cargo test --release\`.
* Every script (build, run, start, test, install) must use release mode. No script may use a debug build.
* If debug was used, clean it before finishing: delete \`target/debug\` (or run \`cargo clean\` and rebuild in release). Debug leftovers compound the disk size, so never leave them behind.
* Fix the problems found in debug, then confirm the final build, scripts and tests all run in release and no debug artifacts remain.

## Idiomatic Rust
* Every fallible function returns \`Result<T, E>\`. Use \`?\` to propagate.
* No \`unwrap()\` or \`expect()\` outside tests and \`main\` startup.
* One error \`enum\` per module, implementing \`std::error::Error\` and \`Display\`, with \`From\` impls so \`?\` converts.
* Borrow (\`&str\`, \`&[T]\`) in parameters, own (\`String\`, \`Vec<T>\`) in struct fields.
* Use iterators and combinators instead of index loops.
* Use newtypes (\`struct UserId(String)\`) for typed IDs.
* Use \`enum\` for closed sets of cases and exhaustive \`match\`.
* Derive the common traits (\`Debug\`, \`Clone\`, \`PartialEq\`) where they make sense.
* Never block inside async code. Use \`tokio::fs\`, \`tokio::time\` and \`spawn_blocking\` for blocking work.
* Share state with \`Arc\`. Avoid \`Mutex\` when message passing or ownership works.
* Run \`cargo clippy\` and \`cargo fmt\` before saying it is done.

## Principles in Rust
* Separation of concerns: one module per concern (\`http\`, \`domain\`, \`repo\`, \`config\`). \`domain\` does not import \`http\` types.
* DRY: shared behavior goes into a trait impl or a function in the owning module.
* Interfaces: traits at every boundary. Services are generic over the trait (\`OrderService<R: OrderRepository>\`), so tests plug in a fake.

## Centralization rules in Rust
* Logging: one centralized \`telemetry\` module is the only place that sets up logging. It installs the \`tracing\` subscriber once and exposes \`request_span\`, which always carries the common fields: correlation id, request path, user id and service name. Every request runs inside that span, so every \`tracing::info!\` below it gets the fields. The entry point reads or creates the \`X-Correlation-Id\` header, and the shared \`HttpClient\` forwards it on outbound calls. No \`println!\` or \`eprintln!\` for logs, no second subscriber.
* HTTP client: one \`reqwest::Client\` built once with timeouts and base URL, wrapped in a struct, shared through \`Arc\` or cloned (it is cheap). Never \`reqwest::get\` or \`Client::new()\` per call.
* Config: one \`Config\` struct loaded once in \`main\` and passed down.
* Errors: one error enum per module, one place maps them to HTTP responses or exit codes.
* Database: one pool created in \`main\`, passed to repositories.
* Time: a \`Clock\` trait injected where time matters.

## Bad vs Good

### 1. Unwrap
Bad
\`\`\`rust
fn port() -> u16 {
    std::env::var("PORT").unwrap().parse().unwrap()
}
\`\`\`
Good
\`\`\`rust
fn port() -> Result<u16, ConfigError> {
    let raw = std::env::var("PORT").map_err(|_| ConfigError::Missing("PORT"))?;
    raw.parse().map_err(|_| ConfigError::Invalid("PORT"))
}
\`\`\`

### 2. Error enum
Bad
\`\`\`rust
fn load(path: &str) -> Result<Settings, String> {
    let text = std::fs::read_to_string(path).map_err(|e| e.to_string())?;
    serde_json::from_str(&text).map_err(|e| e.to_string())
}
\`\`\`
Good
\`\`\`rust
#[derive(Debug)]
pub enum LoadError {
    Io(std::io::Error),
    Parse(serde_json::Error),
}

impl From<std::io::Error> for LoadError {
    fn from(e: std::io::Error) -> Self {
        LoadError::Io(e)
    }
}

impl From<serde_json::Error> for LoadError {
    fn from(e: serde_json::Error) -> Self {
        LoadError::Parse(e)
    }
}

pub async fn load(path: &Path) -> Result<Settings, LoadError> {
    let text = tokio::fs::read_to_string(path).await?;
    Ok(serde_json::from_str(&text)?)
}
\`\`\`

### 3. Borrow in parameters
Bad
\`\`\`rust
fn greet(name: String) -> String {
    format!("hello {name}")
}
\`\`\`
Good
\`\`\`rust
fn greet(name: &str) -> String {
    format!("hello {name}")
}
\`\`\`

### 4. Iterators
Bad
\`\`\`rust
let mut total = 0;
for i in 0..items.len() {
    if items[i].active {
        total += items[i].price;
    }
}
\`\`\`
Good
\`\`\`rust
let total: u64 = items.iter().filter(|i| i.active).map(|i| i.price).sum();
\`\`\`

### 5. Newtypes
Bad
\`\`\`rust
fn transfer(from: String, to: String, cents: i64) -> Result<(), BankError>
\`\`\`
Good
\`\`\`rust
pub struct AccountId(String);
pub struct Cents(i64);

fn transfer(from: &AccountId, to: &AccountId, amount: Cents) -> Result<(), BankError>
\`\`\`

### 6. Exhaustive match
Bad
\`\`\`rust
fn fee(kind: &str) -> u32 {
    if kind == "express" { 20 } else if kind == "standard" { 5 } else { 0 }
}
\`\`\`
Good
\`\`\`rust
pub enum Shipping {
    Express,
    Standard,
}

fn fee(kind: Shipping) -> u32 {
    match kind {
        Shipping::Express => 20,
        Shipping::Standard => 5,
    }
}
\`\`\`

### 7. Blocking in async
Bad
\`\`\`rust
async fn read_report(path: &Path) -> Result<String, std::io::Error> {
    std::thread::sleep(Duration::from_secs(1));
    std::fs::read_to_string(path)
}
\`\`\`
Good
\`\`\`rust
async fn read_report(path: &Path) -> Result<String, std::io::Error> {
    tokio::time::sleep(Duration::from_secs(1)).await;
    tokio::fs::read_to_string(path).await
}
\`\`\`

### 8. Logging
Bad
\`\`\`rust
println!("order {} created", order.id);
\`\`\`
\`\`\`rust
tracing::info!("order {} created", order.id);
\`\`\`
Good
\`\`\`rust
pub const CORRELATION_HEADER: &str = "X-Correlation-Id";

pub fn init(service: &'static str) {
    tracing_subscriber::fmt().json().with_current_span(true).init();
    tracing::info!(service, "telemetry ready");
}

pub fn correlation_id(incoming: Option<&str>) -> String {
    incoming.map(str::to_owned).unwrap_or_else(|| Uuid::new_v4().to_string())
}

pub fn request_span(correlation_id: &str, path: &str, user_id: Option<&str>) -> Span {
    tracing::info_span!("request", correlation_id, path, user_id, service = SERVICE_NAME)
}
\`\`\`
\`\`\`rust
async fn handle(req: Request) -> Result<Response, AppError> {
    let id = telemetry::correlation_id(req.header(telemetry::CORRELATION_HEADER));
    let span = telemetry::request_span(&id, req.path(), req.user_id());
    route(req).instrument(span).await
}

tracing::info!(order_id = %order.id, "order created");
\`\`\`

### 9. Centralized HTTP client
Bad
\`\`\`rust
async fn rate(currency: &str) -> Result<Rate, reqwest::Error> {
    reqwest::get(format!("https://rates.internal/rates/{currency}")).await?.json().await
}
\`\`\`
Good
\`\`\`rust
#[derive(Clone)]
pub struct HttpClient {
    inner: reqwest::Client,
    base_url: Url,
}

impl HttpClient {
    pub fn new(base_url: Url, timeout: Duration) -> Result<Self, HttpError> {
        let inner = reqwest::Client::builder().timeout(timeout).build()?;
        Ok(Self { inner, base_url })
    }

    pub async fn get_json<T: DeserializeOwned>(&self, path: &str) -> Result<T, HttpError> {
        let url = self.base_url.join(path)?;
        Ok(self.inner.get(url).send().await?.error_for_status()?.json().await?)
    }
}

pub struct RatesGateway {
    http: HttpClient,
}

impl RatesGateway {
    pub async fn rate(&self, currency: &Currency) -> Result<Rate, HttpError> {
        self.http.get_json(&format!("rates/{}", currency.code())).await
    }
}
\`\`\`

### 10. Trait at the boundary
Bad
\`\`\`rust
pub struct OrderService {
    pool: PgPool,
}

impl OrderService {
    pub async fn place(&self, order: Order) -> Result<(), sqlx::Error> {
        sqlx::query("insert into orders values ($1)").bind(&order.id).execute(&self.pool).await?;
        Ok(())
    }
}
\`\`\`
Good
\`\`\`rust
pub trait OrderRepository: Send + Sync {
    async fn save(&self, order: &Order) -> Result<(), RepoError>;
}

pub struct OrderService<R: OrderRepository> {
    repo: R,
}

impl<R: OrderRepository> OrderService<R> {
    pub async fn place(&self, order: Order) -> Result<(), RepoError> {
        self.repo.save(&order).await
    }
}
\`\`\`

### 11. Shared state
Bad
\`\`\`rust
static mut COUNTER: u64 = 0;
\`\`\`
Good
\`\`\`rust
#[derive(Clone)]
pub struct AppState {
    pub config: Arc<Config>,
    pub http: HttpClient,
    pub hits: Arc<AtomicU64>,
}
\`\`\`

### 12. Option combinators
Bad
\`\`\`rust
let name = match user {
    Some(u) => match u.nickname {
        Some(n) => n,
        None => u.name,
    },
    None => "guest".to_string(),
};
\`\`\`
Good
\`\`\`rust
let name = user
    .map(|u| u.nickname.unwrap_or(u.name))
    .unwrap_or_else(|| "guest".to_string());
\`\`\`

### 13. Clone to silence the borrow checker
Bad
\`\`\`rust
fn total(orders: Vec<Order>) -> u64 {
    orders.clone().iter().map(|o| o.amount).sum()
}
\`\`\`
Good
\`\`\`rust
fn total(orders: &[Order]) -> u64 {
    orders.iter().map(|o| o.amount).sum()
}
\`\`\`

### 14. Configuration
Bad
\`\`\`rust
async fn connect() -> Result<PgPool, sqlx::Error> {
    PgPool::connect(&std::env::var("DATABASE_URL").unwrap()).await
}
\`\`\`
Good
\`\`\`rust
pub struct Config {
    pub database_url: String,
    pub port: u16,
}

impl Config {
    pub fn from_env() -> Result<Self, ConfigError> {
        Ok(Self {
            database_url: env_var("DATABASE_URL")?,
            port: env_var("PORT")?.parse().map_err(|_| ConfigError::Invalid("PORT"))?,
        })
    }
}
\`\`\`

### 15. Release scripts
Bad
\`\`\`bash
cargo build
./target/debug/app
\`\`\`
Good
\`\`\`bash
cargo build --release
./target/release/app
\`\`\`
`,Ir=`# scala stack

## Stack
* Scala 3.10.1
* sbt
* Netty
* Postgres
* HikariCP
* Spring Boot 4.2.0
* Proper types and modular code

## Idiomatic Scala
* Use Scala 3 syntax: \`enum\`, \`given\` and \`using\`, \`extension\`, optional braces.
* Use \`case class\` for data and \`enum\` for closed sets of cases.
* Use \`Option\`, \`Either\` and \`Try\` instead of \`null\` and thrown exceptions in domain code.
* Use pattern matching with exhaustive \`match\`.
* Use immutable collections (\`List\`, \`Vector\`, \`Map\`) and \`val\`. No \`var\` in domain code.
* Use \`opaque type\` for typed IDs and units.
* Use \`for\` comprehensions to chain \`Option\` and \`Either\`.
* Keep functions pure. Push side effects to the edges.
* Use \`trait\` for interfaces.

## Principles in Scala
* Separation of concerns: HTTP layer, domain services and repositories in separate packages. Domain code has no Netty or Spring types.
* DRY: shared logic goes into the companion object, an \`extension\` or a small module object.
* Interfaces: outbound ports are \`trait\`s passed through the constructor.

## Centralization rules in Scala
* Logging: one centralized \`AppLogger\` is the only way to log. It wraps SLF4J and always adds the common fields: correlation id, request path, user id and service name, taken from the MDC. The HTTP entry point (Netty handler or Spring filter) reads or creates the \`X-Correlation-Id\` header, puts it in the MDC and clears it at the end of the request. The HTTP client forwards the same header on outbound calls. No \`println\`, no \`LoggerFactory.getLogger\` outside \`AppLogger\`.
* HTTP client: one client module (configured \`java.net.http.HttpClient\` or the Spring \`RestClient\` bean) wrapped in a trait. Every outbound REST call goes through it.
* Config: one typed \`AppConfig\` case class loaded at startup.
* Errors: one \`AppError\` enum, mapped to HTTP status in one place.
* Database: one HikariCP \`DataSource\`, repositories receive it.
* Time: inject \`java.time.Clock\`.

## Bad vs Good

### 1. Null
Bad
\`\`\`scala
def findUser(id: String): User =
  users.find(_.id == id).orNull
\`\`\`
Good
\`\`\`scala
def findUser(id: UserId): Option[User] =
  users.find(_.id == id)
\`\`\`

### 2. Enum
Bad
\`\`\`scala
val Pending = "PENDING"
val Paid = "PAID"
def label(status: String): String = if status == Pending then "waiting" else "done"
\`\`\`
Good
\`\`\`scala
enum Status:
  case Pending, Paid

def label(status: Status): String = status match
  case Status.Pending => "waiting"
  case Status.Paid    => "done"
\`\`\`

### 3. Errors as values
Bad
\`\`\`scala
def parseAge(s: String): Int =
  val n = s.toInt
  if n < 0 then throw IllegalArgumentException("negative")
  n
\`\`\`
Good
\`\`\`scala
def parseAge(s: String): Either[AppError, Age] =
  s.toIntOption.filter(_ >= 0).map(Age(_)).toRight(AppError.InvalidAge(s))
\`\`\`

### 4. For comprehension
Bad
\`\`\`scala
findUser(id) match
  case Some(user) =>
    findAccount(user.accountId) match
      case Some(account) => Some(account.balance)
      case None          => None
  case None => None
\`\`\`
Good
\`\`\`scala
for
  user    <- findUser(id)
  account <- findAccount(user.accountId)
yield account.balance
\`\`\`

### 5. Mutable state
Bad
\`\`\`scala
var total = 0
for item <- items do total += item.price
total
\`\`\`
Good
\`\`\`scala
items.map(_.price).sum
\`\`\`

### 6. Opaque types
Bad
\`\`\`scala
def charge(customerId: String, orderId: String, cents: Long): Unit
\`\`\`
Good
\`\`\`scala
opaque type CustomerId = String
object CustomerId:
  def apply(value: String): CustomerId = value

def charge(customerId: CustomerId, orderId: OrderId, amount: Money): Either[AppError, Receipt]
\`\`\`

### 7. Extension methods
Bad
\`\`\`scala
object MoneyUtils:
  def withTax(m: Money, rate: BigDecimal): Money = Money(m.value * (1 + rate))
\`\`\`
Good
\`\`\`scala
extension (m: Money)
  def withTax(rate: BigDecimal): Money = Money(m.value * (1 + rate))
\`\`\`

### 8. Trait at the boundary
Bad
\`\`\`scala
class OrderService:
  private val db = DriverManager.getConnection("jdbc:postgresql://localhost/app")
\`\`\`
Good
\`\`\`scala
trait OrderRepository:
  def save(order: Order): Either[AppError, Unit]
  def find(id: OrderId): Either[AppError, Option[Order]]

class OrderService(repository: OrderRepository, clock: Clock)
\`\`\`

### 9. Logging
Bad
\`\`\`scala
println(s"order $id saved")
\`\`\`
\`\`\`scala
private val log = LoggerFactory.getLogger(classOf[OrderService])

log.info("order saved id={}", id)
\`\`\`
Good
\`\`\`scala
object CorrelationId:
  val Header = "X-Correlation-Id"
  val Key = "correlationId"

  def within[A](incoming: Option[String])(body: => A): A =
    MDC.put(Key, incoming.getOrElse(UUID.randomUUID().toString))
    try body
    finally MDC.remove(Key)

final class AppLogger private (log: Logger):
  def info(event: String, fields: (String, Any)*): Unit =
    log.atInfo().addKeyValue(CorrelationId.Key, MDC.get(CorrelationId.Key))
      .addKeyValue("fields", fields.toMap).setMessage(event).log()

  def error(event: String, cause: Throwable, fields: (String, Any)*): Unit =
    log.atError().addKeyValue(CorrelationId.Key, MDC.get(CorrelationId.Key))
      .addKeyValue("fields", fields.toMap).setCause(cause).setMessage(event).log()

object AppLogger:
  def of[A](using ct: ClassTag[A]): AppLogger = AppLogger(LoggerFactory.getLogger(ct.runtimeClass))

class OrderService(repository: OrderRepository):
  private val log = AppLogger.of[OrderService]

  def save(order: Order): Either[AppError, Unit] =
    repository.save(order).map(_ => log.info("order saved", "orderId" -> order.id))
\`\`\`

### 10. Centralized HTTP client
Bad
\`\`\`scala
def price(sku: String): String =
  val client = HttpClient.newHttpClient()
  val req = HttpRequest.newBuilder(URI.create(s"https://prices.internal/$sku")).build()
  client.send(req, BodyHandlers.ofString()).body()
\`\`\`
Good
\`\`\`scala
trait HttpJson:
  def get[A: Decoder](path: String): Either[AppError, A]

final class JdkHttpJson(client: HttpClient, baseUrl: URI, timeout: Duration) extends HttpJson:
  def get[A: Decoder](path: String): Either[AppError, A] =
    val req = HttpRequest.newBuilder(baseUrl.resolve(path)).timeout(timeout).build()
    val res = client.send(req, BodyHandlers.ofString())
    if res.statusCode() == 200 then summon[Decoder[A]].decode(res.body())
    else Left(AppError.Upstream(res.statusCode()))

final class PriceGateway(http: HttpJson):
  def price(sku: Sku): Either[AppError, Price] = http.get[Price](s"/prices/\${sku.value}")
\`\`\`

### 11. Errors mapped in one place
Bad
\`\`\`scala
case Left(e) => Response(500, e.toString)
\`\`\`
Good
\`\`\`scala
enum AppError:
  case NotFound(id: String)
  case InvalidAge(raw: String)
  case Upstream(status: Int)
  case MissingConfig(key: String)

object AppError:
  def status(e: AppError): Int = e match
    case NotFound(_)      => 404
    case InvalidAge(_)    => 400
    case Upstream(_)      => 502
    case MissingConfig(_) => 500
\`\`\`

### 12. Given and using
Bad
\`\`\`scala
def save(order: Order, ds: DataSource, clock: Clock): Unit
def update(order: Order, ds: DataSource, clock: Clock): Unit
\`\`\`
Good
\`\`\`scala
class OrderRepository(using ds: DataSource, clock: Clock):
  def save(order: Order): Either[AppError, Unit]
  def update(order: Order): Either[AppError, Unit]
\`\`\`

### 13. Configuration
Bad
\`\`\`scala
val port = sys.env("PORT").toInt
\`\`\`
Good
\`\`\`scala
final case class AppConfig(port: Int, dbUrl: String, pricesUrl: URI)

object AppConfig:
  def load(env: Map[String, String]): Either[AppError, AppConfig] =
    for
      port   <- env.get("PORT").flatMap(_.toIntOption).toRight(AppError.MissingConfig("PORT"))
      db     <- env.get("DB_URL").toRight(AppError.MissingConfig("DB_URL"))
      prices <- env.get("PRICES_URL").map(URI.create).toRight(AppError.MissingConfig("PRICES_URL"))
    yield AppConfig(port, db, prices)
\`\`\`
`,Lr=`# swift stack

## Stack
* Swift 6.4 in Swift 6 language mode (complete strict concurrency)
* Xcode 27.x, iOS 27 and macOS 27 SDKs
* SwiftUI with Observation (\`@Observable\`)
* SwiftData for local persistence
* URLSession with async/await for HTTP
* os \`Logger\` for logs
* Swift Package Manager local packages for modules
* Swift Testing (\`import Testing\`)
* swift-format from the toolchain

## Build mode
* Debug builds are fine while testing and troubleshooting.
* Once the app is done and working, everything must be in release mode: \`swift build -c release\`, \`swift test -c release\`, \`xcodebuild -configuration Release\`.
* Every script (build, run, start, test, install) must use release mode. No script may use a debug build.
* If debug was used, delete \`.build/debug\` and the Debug DerivedData folder before finishing.
* Warnings are errors: \`SWIFT_TREAT_WARNINGS_AS_ERRORS = YES\` in the app and \`.unsafeFlags(["-warnings-as-errors"])\` only in local packages.

## Idiomatic Swift
* \`struct\` and \`enum\` by default. Use \`class\` only for identity or shared mutable state, and mark it \`final\`.
* \`let\` by default. \`var\` only when the value changes.
* No force unwrap (\`!\`), \`try!\` or \`as!\` outside tests. Use \`guard let\`, \`if let\` and \`throws\`.
* Errors are an \`enum\` per module conforming to \`Error\`. Use typed throws (\`throws(ConfigError)\`) inside a module, plain \`throws\` across modules.
* async/await for all async work. No completion handlers and no \`DispatchQueue\` in new code.
* The app target uses \`MainActor\` as the default isolation. Move heavy work off the main actor with \`@concurrent\` functions or an \`actor\`.
* Shared mutable state lives in an \`actor\`. Values that cross isolation boundaries are \`Sendable\`.
* Structured concurrency first (\`async let\`, \`withThrowingTaskGroup\`). Use unstructured \`Task\` only at UI entry points, and never \`Task.detached\` without a reason.
* \`@Observable\` models for UI state. No \`ObservableObject\` or \`@Published\` in new code.
* Views stay small and only render state. They do not call the network or the database.
* \`Codable\` for JSON with one shared \`JSONEncoder\` and \`JSONDecoder\` setup.
* Access control: \`private\` by default, \`internal\` inside a package, \`public\` only for the package API.
* Protocols at boundaries. Use \`some Protocol\` for generics and \`any Protocol\` only when you need a mixed collection.
* Run \`swift format lint --strict\` and the tests before saying it is done.

## Principles in Swift
* Separation of concerns: one local package per concern (\`Networking\`, \`Domain\`, \`Persistence\`, \`Features\`) and a thin app target that wires them. \`Domain\` imports neither \`SwiftUI\`, \`SwiftData\` nor \`URLSession\` types.
* DRY: shared behavior goes into a protocol extension or a function in the owning package. No \`Utils\` package.
* Interfaces: a protocol at every boundary (\`OrderRepository\`, \`RatesService\`, \`Clock\`), injected through the initializer. Tests pass in a fake.

## Centralization rules in Swift
* Logging: one \`Log\` type in its own package is the only place that creates \`os.Logger\` instances. Every entry always carries the common fields: correlation id, request path, user id and service name (the subsystem). The \`APIClient\` creates an \`X-Correlation-Id\` per request, sends it and logs with it. No \`print\`, \`debugPrint\`, \`NSLog\` or a second \`Logger(subsystem:)\`.
* HTTP client: one \`APIClient\` with base URL, a configured \`URLSession\`, timeouts, auth headers and error mapping. Every REST call goes through it. Never use \`URLSession.shared\` in feature code.
* Config: one \`AppConfig\` struct built at launch from \`Info.plist\` and the environment, passed down. No \`Bundle.main.infoDictionary\` or \`ProcessInfo\` reads deep in the code.
* Errors: one error enum per package, one place maps them to user facing messages.
* JSON: one \`JSONCoding\` with the same key strategy and date strategy for the whole app.
* Persistence: one \`ModelContainer\` created at launch and passed to repositories.
* Time and IDs: inject a \`Clock\` and an ID provider so tests are deterministic.

## Bad vs Good

### 1. Force unwrap
Bad
\`\`\`swift
let url = URL(string: config["baseURL"]!)!
\`\`\`
Good
\`\`\`swift
guard let raw = info["BaseURL"] as? String, let url = URL(string: raw) else {
    throw ConfigError.invalid("BaseURL")
}
\`\`\`

### 2. Typed errors
Bad
\`\`\`swift
func port() throws -> Int {
    guard let value = Int(env["PORT"] ?? "") else {
        throw NSError(domain: "config", code: 1)
    }
    return value
}
\`\`\`
Good
\`\`\`swift
enum ConfigError: Error, Equatable {
    case missing(String)
    case invalid(String)
}

func port(from env: [String: String]) throws(ConfigError) -> Int {
    guard let raw = env["PORT"] else { throw .missing("PORT") }
    guard let value = Int(raw), (1...65535).contains(value) else { throw .invalid("PORT") }
    return value
}
\`\`\`

### 3. Value types
Bad
\`\`\`swift
class Order {
    var id: String
    var cents: Int

    init(id: String, cents: Int) {
        self.id = id
        self.cents = cents
    }
}
\`\`\`
Good
\`\`\`swift
struct Order: Identifiable, Hashable, Codable, Sendable {
    let id: OrderID
    let cents: Int
}
\`\`\`

### 4. async/await
Bad
\`\`\`swift
func loadOrders(completion: @escaping ([Order]?, Error?) -> Void) {
    URLSession.shared.dataTask(with: url) { data, _, error in
        completion(try? JSONDecoder().decode([Order].self, from: data!), error)
    }.resume()
}
\`\`\`
Good
\`\`\`swift
func loadOrders() async throws -> [Order] {
    try await api.get("orders")
}
\`\`\`

### 5. Actor for shared state
Bad
\`\`\`swift
final class Cache {
    static let shared = Cache()
    var rates: [String: Rate] = [:]
    let queue = DispatchQueue(label: "cache")
}
\`\`\`
Good
\`\`\`swift
actor RateCache {
    private var rates: [Currency: Rate] = [:]

    func rate(for currency: Currency) -> Rate? {
        rates[currency]
    }

    func store(_ rate: Rate, for currency: Currency) {
        rates[currency] = rate
    }
}
\`\`\`

### 6. Enums
Bad
\`\`\`swift
func fee(_ kind: String) -> Int {
    kind == "express" ? 20 : 5
}
\`\`\`
Good
\`\`\`swift
enum Shipping: String, Codable, Sendable {
    case standard
    case express

    var fee: Int {
        switch self {
        case .standard: 5
        case .express: 20
        }
    }
}
\`\`\`

### 7. Strong IDs
Bad
\`\`\`swift
func transfer(from: String, to: String, cents: Int) async throws
\`\`\`
Good
\`\`\`swift
struct AccountID: Hashable, Codable, Sendable {
    let rawValue: String
}

struct Cents: Hashable, Codable, Sendable {
    let rawValue: Int
}

func transfer(from: AccountID, to: AccountID, amount: Cents) async throws(BankError)
\`\`\`

### 8. Logging
Bad
\`\`\`swift
print("order \\(order.id) created")
\`\`\`
Good
\`\`\`swift
import os

public struct LogContext: Sendable {
    public let correlationID: String
    public let path: String
    public let userID: String
}

public struct Log: Sendable {
    public static let service = "com.acme.shop"
    private let logger: Logger

    public init(category: String) {
        logger = Logger(subsystem: Self.service, category: category)
    }

    public func info(_ message: String, _ context: LogContext) {
        logger.info("\\(message, privacy: .public) service=\\(Self.service, privacy: .public) correlation_id=\\(context.correlationID, privacy: .public) path=\\(context.path, privacy: .public) user_id=\\(context.userID, privacy: .private)")
    }

    public func error(_ message: String, _ error: any Error, _ context: LogContext) {
        logger.error("\\(message, privacy: .public) error=\\(String(describing: error), privacy: .public) service=\\(Self.service, privacy: .public) correlation_id=\\(context.correlationID, privacy: .public) path=\\(context.path, privacy: .public) user_id=\\(context.userID, privacy: .private)")
    }
}
\`\`\`

### 9. Centralized HTTP client
Bad
\`\`\`swift
func rate(for currency: String) async throws -> Rate {
    let url = URL(string: "https://rates.internal/rates/\\(currency)")!
    let (data, _) = try await URLSession.shared.data(from: url)
    return try JSONDecoder().decode(Rate.self, from: data)
}
\`\`\`
Good
\`\`\`swift
enum APIError: Error {
    case transport(any Error)
    case status(Int)
    case decoding(any Error)
}

final class APIClient: Sendable {
    private let baseURL: URL
    private let session: URLSession
    private let ids: any IDProvider
    private let userID: String
    private let log = Log(category: "http")

    init(baseURL: URL, timeout: TimeInterval, ids: any IDProvider, userID: String) {
        let configuration = URLSessionConfiguration.ephemeral
        configuration.timeoutIntervalForRequest = timeout
        self.baseURL = baseURL
        self.session = URLSession(configuration: configuration)
        self.ids = ids
        self.userID = userID
    }

    func get<T: Decodable & Sendable>(_ path: String) async throws(APIError) -> T {
        let context = LogContext(correlationID: ids.next(), path: path, userID: userID)
        var request = URLRequest(url: baseURL.appending(path: path))
        request.setValue(context.correlationID, forHTTPHeaderField: "X-Correlation-Id")
        let data: Data
        let response: URLResponse
        do {
            (data, response) = try await session.data(for: request)
        } catch {
            log.error("request failed", error, context)
            throw .transport(error)
        }
        guard let http = response as? HTTPURLResponse, http.statusCode == 200 else {
            throw .status((response as? HTTPURLResponse)?.statusCode ?? 0)
        }
        do {
            return try JSONCoding.decoder.decode(T.self, from: data)
        } catch {
            throw .decoding(error)
        }
    }
}

struct RatesGateway: RatesService {
    let api: APIClient

    func rate(for currency: Currency) async throws -> Rate {
        try await api.get("rates/\\(currency.code)")
    }
}
\`\`\`

### 10. Protocol at the boundary
Bad
\`\`\`swift
@Observable
final class OrdersModel {
    var orders: [Order] = []

    func place(_ order: Order, context: ModelContext) throws {
        context.insert(OrderRecord(order))
        try context.save()
        orders.append(order)
    }
}
\`\`\`
Good
\`\`\`swift
protocol OrderRepository: Sendable {
    func save(_ order: Order) async throws
    func all() async throws -> [Order]
}

@Observable
final class OrdersModel {
    private(set) var orders: [Order] = []
    private let repository: any OrderRepository

    init(repository: any OrderRepository) {
        self.repository = repository
    }

    func place(_ order: Order) async throws {
        try await repository.save(order)
        orders = try await repository.all()
    }
}
\`\`\`

### 11. Observation
Bad
\`\`\`swift
final class CartModel: ObservableObject {
    @Published var items: [Item] = []
}

struct CartView: View {
    @ObservedObject var model: CartModel
}
\`\`\`
Good
\`\`\`swift
@Observable
final class CartModel {
    private(set) var items: [Item] = []

    var total: Int {
        items.reduce(0) { $0 + $1.cents }
    }

    func add(_ item: Item) {
        items.append(item)
    }
}

struct CartView: View {
    let model: CartModel

    var body: some View {
        List(model.items) { item in
            Text(item.name)
        }
    }
}
\`\`\`

### 12. Views only render
Bad
\`\`\`swift
struct OrdersView: View {
    @State private var orders: [Order] = []

    var body: some View {
        List(orders) { Text($0.id.rawValue) }
            .task {
                let (data, _) = try! await URLSession.shared.data(from: URL(string: "https://api/orders")!)
                orders = try! JSONDecoder().decode([Order].self, from: data)
            }
    }
}
\`\`\`
Good
\`\`\`swift
struct OrdersView: View {
    let model: OrdersModel

    var body: some View {
        List(model.orders) { order in
            OrderRow(order: order)
        }
        .task { await model.refresh() }
        .overlay {
            if let message = model.errorMessage {
                ContentUnavailableView(message, systemImage: "exclamationmark.triangle")
            }
        }
    }
}
\`\`\`

### 13. Configuration
Bad
\`\`\`swift
let base = Bundle.main.infoDictionary?["BaseURL"] as! String
\`\`\`
Good
\`\`\`swift
struct AppConfig: Sendable {
    let baseURL: URL
    let timeout: TimeInterval

    init(info: [String: Any]) throws(ConfigError) {
        guard let raw = info["BaseURL"] as? String, let url = URL(string: raw) else {
            throw .invalid("BaseURL")
        }
        baseURL = url
        timeout = info["Timeout"] as? TimeInterval ?? 10
    }
}

@main
struct ShopApp: App {
    private let model: OrdersModel

    init() {
        do {
            let config = try AppConfig(info: Bundle.main.infoDictionary ?? [:])
            model = Composition(config: config).ordersModel()
        } catch {
            fatalError("invalid configuration: \\(error)")
        }
    }

    var body: some Scene {
        WindowGroup { OrdersView(model: model) }
    }
}
\`\`\`

### 14. Structured concurrency
Bad
\`\`\`swift
func loadAll(ids: [OrderID]) {
    for id in ids {
        Task.detached {
            _ = try? await self.repository.order(id)
        }
    }
}
\`\`\`
Good
\`\`\`swift
func loadAll(ids: [OrderID]) async throws -> [Order] {
    try await withThrowingTaskGroup(of: Order.self) { group in
        for id in ids {
            group.addTask { try await self.repository.order(id) }
        }
        return try await group.reduce(into: []) { $0.append($1) }
    }
}
\`\`\`

### 15. Swift Testing
Bad
\`\`\`swift
final class FeeTests: XCTestCase {
    func test1() {
        XCTAssertEqual(Shipping.express.fee, 20)
    }
}
\`\`\`
Good
\`\`\`swift
import Testing

@Test("express costs more because it ships next day")
func expressCostsMore() {
    #expect(Shipping.express.fee > Shipping.standard.fee)
}

@Test("a placed order is saved so it is still there after relaunch")
func placedOrderIsSaved() async throws {
    let repository = InMemoryOrderRepository()
    let model = OrdersModel(repository: repository)
    try await model.place(Order(id: OrderID(rawValue: "o-1"), cents: 500))
    #expect(try await repository.all().map(\\.id.rawValue) == ["o-1"])
}

@Test("invalid ports are rejected at startup", arguments: ["0", "70000", "abc"])
func invalidPort(raw: String) {
    #expect(throws: ConfigError.invalid("PORT")) {
        try port(from: ["PORT": raw])
    }
}
\`\`\`

### 16. Release scripts
Bad
\`\`\`bash
swift build
.build/debug/App
\`\`\`
Good
\`\`\`bash
swift build -c release
swift test -c release
.build/release/App
\`\`\`
\`\`\`bash
xcodebuild -scheme Shop -configuration Release -destination 'platform=macOS' build
\`\`\`
`,Rr=`# ts stack

## Stack
* TypeScript 7.x
* Bun 1.5.x
* Vite
* React 19.3.x
* TanStack 1.x for everything it covers: Router, Query, Table, Form
* Modular code and proper types

## Idiomatic TypeScript and React
* \`strict: true\` in \`tsconfig.json\`. No \`any\`, no \`as\` casts to silence errors, no \`@ts-ignore\`.
* Use \`unknown\` for untrusted input and narrow it with a parser or type guard.
* Use \`type\` for data shapes and discriminated unions for closed sets of cases, with exhaustive \`switch\` and a \`never\` check.
* Use \`readonly\` and \`as const\` for data that must not change.
* Function components only, with typed props. No class components.
* Server state lives in TanStack Query. Never \`useEffect\` plus \`fetch\` plus \`useState\` for loading data.
* Routing with TanStack Router file based routes and typed params.
* Forms with TanStack Form, tables with TanStack Table.
* Derive values during render. Do not mirror props or query data into \`useState\`.
* Custom hooks (\`useOrders\`) wrap query keys and query functions per feature.
* Named exports, no default exports except where a tool requires them.
* \`bun install\`, \`bun run\`, \`bun test\`. No npm or yarn.

## Principles in TypeScript
* Separation of concerns: \`features/<name>/\` holds \`api.ts\` (calls), \`hooks.ts\` (queries and mutations), \`components/\` (UI), \`types.ts\`. Components never call \`fetch\`.
* DRY: shared UI goes into \`components/\`, shared logic into the feature module that owns it. No \`utils.ts\` dumping ground.
* Interfaces: feature \`api.ts\` modules depend on the shared HTTP client, so tests can swap it.

## Centralization rules in TypeScript
* Logging: one centralized \`logger.ts\` module is the only way to log. It always adds the common fields: correlation id, current route, user id and app name. The correlation id is created once per session and \`http.ts\` sends it as the \`X-Correlation-Id\` header on every call, so browser logs match backend logs. No \`console.log\` anywhere else.
* HTTP client: one \`http.ts\` module with the base URL, headers, auth, JSON parsing and error mapping. Every REST call goes through it. No raw \`fetch\` in components, hooks or features.
* Config: one \`config.ts\` reads \`import.meta.env\` once and exports a typed object.
* Query keys: one key factory per feature. No string keys typed by hand at call sites.
* Errors: one \`ApiError\` class and one error boundary per route.
* Query client: one \`QueryClient\` created at the app root.

## Bad vs Good

### 1. any
Bad
\`\`\`ts
function total(items: any): number {
  return items.reduce((s: any, i: any) => s + i.price, 0);
}
\`\`\`
Good
\`\`\`ts
type LineItem = { readonly price: number; readonly qty: number };

function total(items: readonly LineItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
\`\`\`

### 2. Discriminated union
Bad
\`\`\`ts
type Payment = { kind: string; card?: string; iban?: string };
\`\`\`
Good
\`\`\`ts
type Payment =
  | { kind: "card"; card: string }
  | { kind: "bank"; iban: string };

function label(p: Payment): string {
  switch (p.kind) {
    case "card":
      return \`card \${p.card.slice(-4)}\`;
    case "bank":
      return \`bank \${p.iban}\`;
    default: {
      const unreachable: never = p;
      return unreachable;
    }
  }
}
\`\`\`

### 3. Unknown input
Bad
\`\`\`ts
const user = JSON.parse(raw) as User;
\`\`\`
Good
\`\`\`ts
function parseUser(raw: unknown): User {
  if (typeof raw === "object" && raw !== null && "id" in raw && typeof raw.id === "string" && "email" in raw && typeof raw.email === "string") {
    return { id: raw.id, email: raw.email };
  }
  throw new ApiError(422, "invalid user payload");
}
\`\`\`

### 4. Data loading
Bad
\`\`\`tsx
function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    fetch("/api/orders").then((r) => r.json()).then(setOrders);
  }, []);
  return <OrderList orders={orders} />;
}
\`\`\`
Good
\`\`\`tsx
function Orders() {
  const { data } = useOrders();
  return <OrderList orders={data ?? []} />;
}
\`\`\`

### 5. Centralized HTTP client
Bad
\`\`\`ts
export async function getOrder(id: string): Promise<Order> {
  const res = await fetch(\`https://api.internal/orders/\${id}\`, {
    headers: { Authorization: \`Bearer \${localStorage.getItem("token")}\` },
  });
  return res.json();
}
\`\`\`
Good
\`\`\`ts
export class ApiError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

async function request<T>(path: string, parse: (raw: unknown) => T, init?: RequestInit): Promise<T> {
  const res = await fetch(\`\${config.apiUrl}\${path}\`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      [CORRELATION_HEADER]: currentCorrelationId(),
      ...authHeaders(),
      ...init?.headers,
    },
  });
  if (!res.ok) throw new ApiError(res.status, await res.text());
  return parse(await res.json());
}

export const http = {
  get: <T>(path: string, parse: (raw: unknown) => T) => request(path, parse),
  post: <T>(path: string, body: unknown, parse: (raw: unknown) => T) =>
    request(path, parse, { method: "POST", body: JSON.stringify(body) }),
};
\`\`\`
\`\`\`ts
export const ordersApi = {
  get: (id: OrderId) => http.get(\`/orders/\${id}\`, parseOrder),
  list: () => http.get("/orders", parseOrders),
  create: (input: NewOrder) => http.post("/orders", input, parseOrder),
};
\`\`\`

### 6. Query keys and hooks
Bad
\`\`\`tsx
useQuery({ queryKey: ["order", id], queryFn: () => ordersApi.get(id) });
useQuery({ queryKey: ["orders", id], queryFn: () => ordersApi.get(id) });
\`\`\`
Good
\`\`\`ts
export const orderKeys = {
  all: ["orders"] as const,
  detail: (id: OrderId) => [...orderKeys.all, id] as const,
};

export function useOrder(id: OrderId) {
  return useQuery({ queryKey: orderKeys.detail(id), queryFn: () => ordersApi.get(id) });
}
\`\`\`

### 7. Derived state
Bad
\`\`\`tsx
const [fullName, setFullName] = useState("");
useEffect(() => {
  setFullName(\`\${user.first} \${user.last}\`);
}, [user]);
\`\`\`
Good
\`\`\`tsx
const fullName = \`\${user.first} \${user.last}\`;
\`\`\`

### 8. Typed props
Bad
\`\`\`tsx
export default function Badge(props) {
  return <span className={props.color}>{props.text}</span>;
}
\`\`\`
Good
\`\`\`tsx
type BadgeProps = { readonly text: string; readonly tone: "info" | "warn" | "error" };

export function Badge({ text, tone }: BadgeProps) {
  return <span className={\`badge badge-\${tone}\`}>{text}</span>;
}
\`\`\`

### 9. Configuration
Bad
\`\`\`ts
const res = await fetch(import.meta.env.VITE_API_URL + "/orders");
\`\`\`
Good
\`\`\`ts
function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(\`\${name} is required\`);
  return value;
}

export const config = {
  apiUrl: required("VITE_API_URL", import.meta.env.VITE_API_URL),
} as const;
\`\`\`

### 10. Logging
Bad
\`\`\`ts
console.log("saved", order);
\`\`\`
Good
\`\`\`ts
export const CORRELATION_HEADER = "X-Correlation-Id";

const correlationId = crypto.randomUUID();
let userId: string | undefined;

export function setUser(id: string | undefined): void {
  userId = id;
}

export function currentCorrelationId(): string {
  return correlationId;
}

type Level = "info" | "warn" | "error";
type Fields = Readonly<Record<string, string | number | boolean | undefined>>;

function write(level: Level, event: string, fields: Fields): void {
  const entry = {
    level,
    event,
    correlationId,
    route: window.location.pathname,
    userId,
    app: config.appName,
    ...fields,
  };
  console[level](JSON.stringify(entry));
}

export const logger = {
  info: (event: string, fields: Fields = {}) => write("info", event, fields),
  warn: (event: string, fields: Fields = {}) => write("warn", event, fields),
  error: (event: string, fields: Fields = {}) => write("error", event, fields),
};
\`\`\`
\`\`\`ts
logger.info("order saved", { orderId: order.id });
\`\`\`

### 11. Typed route params
Bad
\`\`\`tsx
const id = window.location.pathname.split("/")[2];
\`\`\`
Good
\`\`\`tsx
export const Route = createFileRoute("/orders/$orderId")({
  component: OrderPage,
});

function OrderPage() {
  const { orderId } = Route.useParams();
  const { data } = useOrder(orderId);
}
\`\`\`

### 12. Mutations
Bad
\`\`\`tsx
async function onSave() {
  await fetch("/api/orders", { method: "POST", body: JSON.stringify(form) });
  window.location.reload();
}
\`\`\`
Good
\`\`\`tsx
export function useCreateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: NewOrder) => ordersApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: orderKeys.all }),
  });
}
\`\`\`

### 13. Immutable updates
Bad
\`\`\`ts
cart.items.push(item);
setCart(cart);
\`\`\`
Good
\`\`\`ts
setCart((c) => ({ ...c, items: [...c.items, item] }));
\`\`\`

### 14. Constants
Bad
\`\`\`ts
if (user.role === "admn") {
}
\`\`\`
Good
\`\`\`ts
const ROLES = ["admin", "member", "guest"] as const;
type Role = (typeof ROLES)[number];

function isAdmin(role: Role): boolean {
  return role === "admin";
}
\`\`\`
`,zr='# backend layer\n\nLoad this file together with the stack file when the user builds a backend: a REST API, a service, a microservice or the server side of a fullstack app. It works the same for every stack. The stack file says how to write the code, this file says how the service behaves on the wire.\n\n## Contract first\n* Every HTTP contract is written up front in `openapi.yml` (OpenAPI 3.2) at the root of the service, before any handler code.\n* The contract is the source of truth. When code and contract disagree, the code is wrong. To change the API, change `openapi.yml` first, then the code.\n* Every endpoint, request body, response body, header, query parameter and error response is in the contract. Nothing ships that is not in the contract.\n* Schemas live in `components/schemas` and are reused with `$ref`. No inline duplicate schemas.\n* Every schema has `required` fields, types, formats (`uuid`, `date-time`, `email`), limits (`maxLength`, `minimum`, `maxItems`) and `additionalProperties: false` on request bodies.\n* Every operation has an `operationId`, a summary, a tag, and at least one success response and its error responses.\n* Contract objects are not database rows. Map between the API types and the domain types in the transport layer. A new column must never leak into the API by accident.\n* A contract test runs in the build: it calls the running service and checks every response against `openapi.yml`. A response that does not match fails the build.\n\n## Lint the contract\n* `openapi.yml` is linted with Redocly CLI 2.87.0 on every build, before compiling. A lint error fails the build, the same as a failing test.\n* The rules live in `redocly.yaml` next to `openapi.yml`. Copy the file below as is. Do not turn a rule off to make the build pass, fix the contract.\n* Run it with `npx @redocly/cli@2.87.0 lint openapi.yml` when Node or Bun is present, or with `podman run --rm -v "$PWD":/spec:Z redocly/cli:2.87.0 lint /spec/openapi.yml` on any stack.\n* Put the command in the build script (`build.sh`, `build-backend.sh` or the stack build) and in `test-all.sh`, so nobody can skip it.\n* Health check operations have an `operationId` that starts with `health` (`healthLive`, `healthReady`). They are the only operations allowed to skip the 4xx response rule and the `/v1` prefix.\n\nWhat the rules check:\n\n| Rule | Checks |\n|---|---|\n| `recommended-strict` | Redocly\'s base rules as errors: valid spec, unique `operationId`, defined security, no ambiguous paths |\n| `operation-operationId`, `operation-summary`, `operation-tag-defined` | Every operation has an `operationId`, a summary and a declared tag |\n| `paths-kebab-case`, `path-segment-plural`, `no-path-trailing-slash`, `path-not-include-query` | Lowercase kebab-case plural nouns, no trailing slash, no query in the path |\n| `rule/path-no-verbs` | No verbs such as `get`, `create` or `cancel` in a path segment |\n| `rule/path-versioned` | Every path starts with `/v1` (or another major version), except `/health` |\n| `rule/operation-error-response` | Every operation except health checks declares at least one 4xx response |\n| `operation-4xx-problem-details-rfc7807` | 4xx responses use `application/problem+json` |\n| `response-contains-header` | `201` has `Location`, `429` has `Retry-After` |\n| `rule/properties-camel-case` | Every JSON field is camelCase |\n| `rule/request-body-closed` | Request body schemas set `additionalProperties: false` |\n| `no-unused-components` | No dead schemas, parameters or responses |\n\n`redocly.yaml`:\n```yaml\nextends:\n  - recommended-strict\nrules:\n  operation-operationId: error\n  operation-summary: error\n  operation-tag-defined: error\n  tags-alphabetical: off\n  info-license: off\n  no-server-example.com: off\n  paths-kebab-case: error\n  path-segment-plural:\n    severity: error\n    ignoreLastPathSegment: false\n    exceptions: [v1, v2, v3, health, live, ready]\n  no-path-trailing-slash: error\n  path-not-include-query: error\n  operation-4xx-response: off\n  operation-4xx-problem-details-rfc7807: error\n  no-unused-components: error\n  response-contains-header:\n    severity: error\n    names:\n      "201": [Location]\n      "429": [Retry-After]\n  rule/path-versioned:\n    subject:\n      type: Paths\n    message: "Paths start with a major version like /v1, only /health is unversioned"\n    severity: error\n    assertions:\n      pattern: \'/^\\/(v[0-9]+|health)(\\/|$)/\'\n  rule/path-no-verbs:\n    subject:\n      type: Paths\n    message: "Paths are nouns, not verbs"\n    severity: error\n    assertions:\n      notPattern: \'/\\/(get|create|update|delete|remove|add|list|fetch|cancel|do|make|set)([A-Z\\/-]|$)/\'\n  rule/properties-camel-case:\n    subject:\n      type: SchemaProperties\n    message: "JSON fields are camelCase"\n    severity: error\n    assertions:\n      casing: camelCase\n  rule/request-body-closed:\n    subject:\n      type: Schema\n      property: additionalProperties\n    where:\n      - subject:\n          type: RequestBody\n        assertions:\n          defined: true\n    message: "Request bodies set additionalProperties: false"\n    severity: error\n    assertions:\n      const: false\n      defined: true\n  rule/operation-error-response:\n    subject:\n      type: Responses\n    where:\n      - subject:\n          type: Operation\n          property: operationId\n        assertions:\n          notPattern: \'/^health/\'\n    message: "Every operation except health checks declares at least one 4xx response"\n    severity: error\n    assertions:\n      requireAny: ["400", "401", "403", "404", "409", "412", "422", "429"]\n```\n\n## SOA principles\n* One service owns one business capability and its data. No other service reads or writes its tables. The contract is the only way in.\n* No shared database between services. Share data through the API or through events.\n* Loose coupling: a caller depends on the contract, never on the internals, the database or the language of the service.\n* Autonomy: a service builds, tests, deploys and scales on its own. Deploying one service never requires deploying another at the same time.\n* Abstraction: the contract hides how the work is done. No table names, internal ids, stack traces or framework names in the API.\n* Statelessness: no user session in memory. Any instance can serve any request. State lives in the database or in the token.\n* Standardized contracts: every service uses the same rules from this file, so a caller who knows one service knows them all.\n* Composability: services are small enough to be combined. When a service needs data from another, it calls its API through the centralized HTTP client, with a timeout.\n\n## REST design\n* Resources are plural nouns: `/orders`, `/orders/{orderId}`. No verbs in paths. Use lowercase and kebab-case: `/payment-methods`.\n* Nest at most one level: `/orders/{orderId}/items`. Deeper relations get their own top level resource.\n* Methods keep their meaning: `GET` reads and never changes state, `POST` creates, `PUT` replaces, `PATCH` updates part, `DELETE` removes.\n* `GET`, `PUT` and `DELETE` are idempotent. `POST` that creates money movements or orders accepts an `Idempotency-Key` header and returns the first result on a retry.\n* An action that is not CRUD becomes a resource: `POST /orders/{orderId}/cancellations`, not `POST /cancelOrder`.\n* Status codes are exact: `200` read or update, `201` created with a `Location` header, `202` accepted for async work, `204` no body, `400` malformed, `401` not authenticated, `403` not allowed, `404` not found, `409` conflict, `412` precondition failed, `422` valid JSON but breaks a rule, `429` rate limited with `Retry-After`, `500` bug, `503` dependency down. Never `200` with an error in the body.\n* Errors use one shape for the whole service: RFC 9457 Problem Details with `application/problem+json` (`type`, `title`, `status`, `detail`, `instance`), plus the correlation id. Validation errors list each bad field.\n* Collections are always paginated. Use cursor pagination (`limit`, `cursor`, response `nextCursor`) with a default and a maximum `limit`. Never return an unbounded list.\n* Filter, sort and search with query parameters: `/orders?status=paid&sort=-createdAt`.\n* JSON fields are camelCase. Dates are ISO 8601 in UTC (`2026-12-04T17:02:05Z`). Money is an integer in minor units plus a currency code, never a float. Ids are strings.\n* Concurrent updates use optimistic locking: return an `ETag`, require `If-Match` on `PUT`, `PATCH` and `DELETE`, and answer `412` when it does not match.\n* Version in the path with the major version only: `/v1/orders`.\n* Inside a version, changes are additive only: new optional fields, new endpoints. Never remove, rename or retype a field, and never make an optional field required. A breaking change is a new major version.\n* Deprecate with the `Deprecation` and `Sunset` headers and a note in the contract before removing anything.\n\n## Security\n* Authentication happens at the edge with a bearer token. Authorization is checked in the service layer on every call, per resource, not only per route.\n* Validate every input against the contract at the boundary. Reject unknown fields. Limit body size.\n* Never put secrets, tokens or personal data in logs, URLs or error messages.\n* CORS lists exact origins. Never `*` with credentials.\n* Rate limit per client and answer `429` with `Retry-After`.\n\n## Reliability\n* Every outbound call has a timeout. No call waits forever.\n* Retry only idempotent calls, with exponential backoff and jitter, and a maximum number of tries.\n* When a dependency keeps failing, stop calling it for a while (circuit breaker) and answer `503` fast.\n* Graceful shutdown: on `SIGTERM` stop taking new requests, finish the ones in flight, close the pool, then exit.\n* Database writes that also publish an event use the outbox pattern: write the event in the same transaction, publish it after commit.\n* Little\'s Law: slow means full. Requests in flight equal arrival rate times latency (200 req/s at 500 ms is 100 in flight). Size connection pools and worker queues from that number, and keep every queue bounded. A full queue rejects fast with `503`, it does not grow.\n* Metastable failure: retries can keep an outage going after its cause is gone. Each client has a retry budget (at most 10% extra calls), only one layer retries, and a service over capacity sheds load with `503` and `Retry-After` before it falls over.\n* Graceful degradation: lose a feature, not the whole call. When a non-essential dependency is down, the response leaves that part out and still returns `200`. Only a required dependency being down returns `503`.\n* Linearizability: once a write is confirmed, every reader sees it. Money, stock and seat bookings read and write the primary database in a transaction. Counters, feeds and search can lag, and the contract says which fields can be stale.\n* Deadlock freedom: if waiting can form a circle, one day it will. Lock rows in a fixed order (by id), keep transactions short, and set a lock timeout on every database transaction.\n* Invariants: say what must never break. The service layer checks business rules, such as the order total equals the sum of its items, after every change, and rejects the change with `422` when a rule breaks.\n\n## Persistence\n* Schema changes go through versioned migrations in the repository. No manual changes to the database.\n* Migrations are backward compatible with the running version: add, backfill, switch, then remove in a later release.\n* Transactions start and end in the service layer, never in the handler.\n* Pagination, filters and sorting run in SQL, not in memory. No queries inside loops.\n* Every column used in a `WHERE`, `JOIN` or `ORDER BY` on a hot path has an index.\n\n## Operations\n* `GET /health/live` (`healthLive`) answers if the process runs. `GET /health/ready` (`healthReady`) answers only when the database and required dependencies are reachable. Both are in the contract.\n* Expose request count, error count and latency per endpoint as metrics.\n* Port, database URL and every external URL come from the config module. Nothing is hardcoded.\n* The service starts with one command and runs in a container next to its database for tests.\n\n## Tests for a backend\n* Unit tests for the service layer with fakes at the boundaries.\n* Integration tests against a real Postgres in a container, not an in-memory substitute.\n* Contract tests against `openapi.yml` for every endpoint, including error responses.\n* `redocly lint` on `openapi.yml` with the rules in `redocly.yaml`, run by `test-all.sh`.\n* Tests for the rules that cost money when broken: idempotency keys, optimistic locking, pagination limits and authorization per resource.\n\n## Bad vs Good\n\n### 1. Verbs in paths\nBad\n```\nPOST /getOrders\nPOST /createOrder\nGET  /deleteOrder?id=42\n```\nGood\n```\nGET    /v1/orders\nPOST   /v1/orders\nDELETE /v1/orders/42\n```\n\n### 2. Actions as resources\nBad\n```\nPOST /v1/orders/42/cancel\n```\nGood\n```\nPOST /v1/orders/42/cancellations\n```\n\n### 3. Errors\nBad\n```\nHTTP/1.1 200 OK\n{ "success": false, "error": "something went wrong" }\n```\nGood\n```\nHTTP/1.1 422 Unprocessable Content\nContent-Type: application/problem+json\n\n{\n  "type": "https://api.acme.dev/problems/insufficient-stock",\n  "title": "Insufficient stock",\n  "status": 422,\n  "detail": "Item sku-17 has 2 units, 5 were requested",\n  "instance": "/v1/orders",\n  "correlationId": "c0a8012e-7d1f-4b5e-9f3a-2b1c4d5e6f70"\n}\n```\n\n### 4. Pagination\nBad\n```\nGET /v1/orders\n[ ...50000 orders... ]\n```\nGood\n```\nGET /v1/orders?limit=50&cursor=b3JkZXItNDI\n\n{ "items": [ ... ], "nextCursor": "b3JkZXItOTI" }\n```\n\n### 5. Money and dates\nBad\n```json\n{ "total": 19.99, "created": "12/04/2026 5:02 PM" }\n```\nGood\n```json\n{ "total": { "amount": 1999, "currency": "USD" }, "createdAt": "2026-12-04T17:02:05Z" }\n```\n\n### 6. Contract schema\nBad\n```yaml\npaths:\n  /orders:\n    post:\n      requestBody:\n        content:\n          application/json:\n            schema:\n              type: object\n      responses:\n        "200":\n          description: ok\n```\nGood\n```yaml\npaths:\n  /v1/orders:\n    post:\n      operationId: createOrder\n      summary: Create an order\n      tags: [orders]\n      parameters:\n        - $ref: "#/components/parameters/IdempotencyKey"\n      requestBody:\n        required: true\n        content:\n          application/json:\n            schema:\n              $ref: "#/components/schemas/CreateOrderRequest"\n      responses:\n        "201":\n          description: Order created\n          headers:\n            Location:\n              schema: { type: string }\n          content:\n            application/json:\n              schema:\n                $ref: "#/components/schemas/Order"\n        "422":\n          $ref: "#/components/responses/Problem"\ncomponents:\n  schemas:\n    CreateOrderRequest:\n      type: object\n      additionalProperties: false\n      required: [customerId, items]\n      properties:\n        customerId: { type: string, format: uuid }\n        items:\n          type: array\n          minItems: 1\n          maxItems: 100\n          items:\n            $ref: "#/components/schemas/OrderItem"\n```\n\n### 7. Breaking change inside a version\nBad\n```\nv1 Order: { "customerName": "Ana" }  becomes  { "customer": { "name": "Ana" } }\n```\nGood\n```\nv1 Order: { "customerName": "Ana", "customer": { "name": "Ana" } }\nv2 Order: { "customer": { "name": "Ana" } }\n```\n\n### 8. Shared database\nBad\n```\nbilling-service runs: SELECT * FROM orders_service.orders WHERE id = $1\n```\nGood\n```\nbilling-service calls: GET /v1/orders/{orderId} on orders-service through the centralized HTTP client\n```\n',Br=`# frontend layer

Load this file together with the stack file when the user builds something people look at and touch: a web app, a mobile app, a desktop app or the client side of a fullstack app. It works the same for every stack. The stack file says how to write the code, this file says how the UI must feel.

## Frontend UX principles
* Perceived latency: people judge speed with their eyes, not with a stopwatch. Never show a blank screen with a spinner. Render the layout at once. While data loads, show skeleton screens: grey shapes shaped like the real content, so people see what is coming and the wait feels shorter. Show progress for anything over 1 second.
* Optimistic UI: do not make people wait for an answer you can safely guess. For likes, toggles, reorders and sent messages, update the local state first, roll back on error and tell the user, then refresh from the server. Do not use it for payments or anything that cannot be undone.
* Progressive disclosure: do not make everyone pay for features only a few people need. Show the 2 or 3 fields most people need, and put the rest behind an "Advanced" toggle or a next step.
* Information scent: people click what looks closest to their goal, not what you meant. Label links, buttons and menu items with the user's goal ("Returns & refunds", "Pricing"), never vague words ("Solutions", "Resources", "Click here").
* Vacuously true: "all passed" means nothing until you know how many there were. \`test-all.sh\` prints the number of tests that ran and fails when it is 0. In the UI, an empty list says "No orders yet", never "All orders are valid".
* Coyote time: build for how people really behave, not for what the rules say. Tap targets are at least 44px. Destructive actions show an undo for a few seconds instead of an "are you sure" dialog. Search accepts typos.
* Hitstop: a short pause at the right moment makes an action feel like it mattered. Give a short, clear feedback moment only to events that matter, like a payment going through or a real error. Everything else stays quiet.
* Graceful degradation: when something fails, fail a little, not completely. When one widget's API fails, hide or replace that widget and keep the rest of the page working. Never fail the whole page.
* Peak-end: people remember a flow by its best moment and how it ended. The success screen at the end of a key flow, such as checkout or setup, says what happened and what comes next. No bare "Saved."
* Default effect: most people keep whatever is already selected, so the default is the decision. Defaults are safe for the user: emails, tracking and sharing are opt-in.

## Visual design principles
* Visual hierarchy: if everything is loud, nothing is. Each screen has one headline and one primary button, and everything else is quieter.
* Whitespace: space is a design element, not leftover room. Leave generous space between sections, never push cards edge to edge.
* 8-point grid: one spacing rule makes a whole screen feel designed. Every margin, padding and gap is a multiple of 8 (8, 16, 24, 32), never 13px or 17px.
* Type scale: fewer sizes, used the same way everywhere. Use a type scale with a 1.25 ratio and at most 5 font sizes per app.
* One accent colour: colour is a signal, use it once. Neutral greys for the UI plus one accent colour used only for actions. No purple gradients.
* Contrast ratio: if it cannot be read, it is broken, not minimal. Body text passes WCAG AA, at least 4.5:1 against its background. On white, \`#6b7280\` passes at 4.83:1, while \`#9ca3af\` fails at 2.54:1 and \`#d1d5db\` fails at 1.47:1.
* Optical alignment: design for eyes, not for rulers. Nudge shapes like a play triangle until they look centred, not until the box is centred.
* Empty state: the empty screen is the real welcome screen. Explain what goes here and give one action to start, such as "No projects yet" with a "Create your first project" button. Never a blank page.
* Micro-interaction: motion answers the user, it does not perform for them. One small response per action, such as 150ms ease-out when a button is pressed. Nothing bounces, slides and fades at once.
* Affordance: if people have to guess what is clickable, the design failed. Buttons are filled, rounded and have hover, pressed and focus states. Flat text is never a button.
* Restraint: premium design is mostly what you leave out. Do not stack shadows, gradients, glows and badges. When in doubt, remove one effect from every component.

## How each stack applies them
* \`ts\`: skeletons while TanStack Query is pending. Optimistic updates write the query cache in \`onMutate\`, roll back in \`onError\` and invalidate in \`onSettled\`.
* \`swift\`: \`.redacted(reason: .placeholder)\` on the real view while loading. Optimistic updates change the \`@Observable\` model first and restore the old value in the \`catch\`.
* Any other UI stack: the same rules with its own loading state and local state tools.

## Bad vs Good

### 1. Loading
Bad
\`\`\`tsx
if (query.isPending) return <Spinner />;
\`\`\`
Good
\`\`\`tsx
if (query.isPending) return <OrderListSkeleton rows={8} />;
\`\`\`

### 2. Optimistic toggle
Bad
\`\`\`swift
func toggleLike() async throws {
    post.liked = try await api.setLike(post.id, !post.liked)
}
\`\`\`
Good
\`\`\`swift
func toggleLike() async {
    let previous = post.liked
    post.liked.toggle()
    do {
        try await api.setLike(post.id, post.liked)
    } catch {
        post.liked = previous
        banner = "Could not save your like"
    }
}
\`\`\`

### 3. Labels
Bad
\`\`\`tsx
<Link to="/resources">Resources</Link>
\`\`\`
Good
\`\`\`tsx
<Link to="/returns">Returns & refunds</Link>
\`\`\`

### 4. Empty state
Bad
\`\`\`tsx
{orders.every(isValid) && <p>All orders are valid</p>}
\`\`\`
Good
\`\`\`tsx
{orders.length === 0 ? <p>No orders yet</p> : <p>{orders.length} orders, all valid</p>}
\`\`\`

### 5. 8-point grid
Bad
\`\`\`css
.card { padding: 13px 17px; margin-bottom: 22px; gap: 10px; }
\`\`\`
Good
\`\`\`css
:root { --space-1: 8px; --space-2: 16px; --space-3: 24px; --space-4: 32px; }
.card { padding: var(--space-2) var(--space-3); margin-bottom: var(--space-4); gap: var(--space-1); }
\`\`\`

### 6. Type scale
Bad
\`\`\`css
h1 { font-size: 34px; }
h2 { font-size: 27px; }
.card-title { font-size: 21px; }
p { font-size: 15px; }
.label { font-size: 13px; }
.hint { font-size: 11px; }
\`\`\`
Good
\`\`\`css
:root { --text-sm: 0.8rem; --text-base: 1rem; --text-lg: 1.25rem; --text-xl: 1.563rem; --text-2xl: 1.953rem; }
h1 { font-size: var(--text-2xl); }
h2 { font-size: var(--text-xl); }
.card-title { font-size: var(--text-lg); }
p { font-size: var(--text-base); }
.label, .hint { font-size: var(--text-sm); }
\`\`\`

### 7. Contrast ratio
Bad
\`\`\`css
body { background: #ffffff; color: #9ca3af; }
.hint { color: #d1d5db; }
\`\`\`
Good
\`\`\`css
body { background: #ffffff; color: #374151; }
.hint { color: #6b7280; }
\`\`\`

### 8. Affordance
Bad
\`\`\`css
.save { background: none; border: none; padding: 0; color: #374151; }
\`\`\`
Good
\`\`\`css
.save {
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  cursor: pointer;
  transition: background 150ms ease-out, transform 150ms ease-out;
}
.save:hover { background: #1d4ed8; }
.save:active { transform: translateY(1px); }
.save:focus-visible { outline: 2px solid #1d4ed8; outline-offset: 2px; }
\`\`\`
`,Vr='---\nname: stacks-skill\ndescription: Predefined technology stacks (java, scala, kotlin, ts, nodejs, rust, go, python, c, cpp, swift, blood). Use when the user mentions a stack by name such as "java stack", "java-stack", "rust stack", "rs stack", "ts-stack", "python stack", "c stack", "cpp stack", "c++ stack", "swift stack", "blood stack", or asks to create a project, service or app with one of these stacks. If the user asks for a stack but it is not clear which one, ask the user to choose from the list.\nallowed-tools: [Bash, Read, Write, Edit, AskUserQuestion]\n---\n\n## How to pick a stack\n* The user refers to a stack as `<name> stack`, `<name>-stack`, `<name>_stack` or just `<name>` in the context of creating a project.\n* Valid names: `java`, `scala`, `kotlin`, `ts`, `nodejs`, `rust`, `go`, `python`, `c`, `cpp`, `swift`, `blood`.\n* Aliases: `typescript`, `react`, `bun` -> `ts`. `node`, `express` -> `nodejs`. `golang` -> `go`. `py` -> `python`. `kt` -> `kotlin`. `rs` -> `rust`. `c++`, `cxx` -> `cpp`. `ios`, `swiftui` -> `swift`. `blood-lang`, `bloodlang` -> `blood`.\n* If the stack is not clear, or more than one could fit, ask the user with AskUserQuestion and show the stacks as options. Never guess.\n* Use exactly the stack chosen. Do not add libraries or tools outside the stack unless the user asks.\n* If a version listed in a stack file is not available, stop and tell the user, then use the latest stable version only after the user agrees.\n\n## Progressive disclosure\nOnce the stack is known, read only its file before writing any code. Do not load the other stack files.\n\n| Stack | File |\n|---|---|\n| `java` | [stacks/java.md](stacks/java.md) |\n| `scala` | [stacks/scala.md](stacks/scala.md) |\n| `kotlin` | [stacks/kotlin.md](stacks/kotlin.md) |\n| `ts` | [stacks/ts.md](stacks/ts.md) |\n| `nodejs` | [stacks/nodejs.md](stacks/nodejs.md) |\n| `rust` | [stacks/rust.md](stacks/rust.md) |\n| `go` | [stacks/go.md](stacks/go.md) |\n| `python` | [stacks/python.md](stacks/python.md) |\n| `c` | [stacks/c.md](stacks/c.md) |\n| `cpp` | [stacks/cpp.md](stacks/cpp.md) |\n| `swift` | [stacks/swift.md](stacks/swift.md) |\n| `blood` | [stacks/blood.md](stacks/blood.md) |\n\nEach stack file has the versions, the idiomatic way to write that language, how the principles below apply to it, and bad vs good code samples. Write code that looks like the good samples.\n\n## Layers\nLayers are rules that apply on top of any stack. Load a layer together with the stack file when the work matches it.\n\n| Layer | Load when | File |\n|---|---|---|\n| `backend` | the user builds a REST API, a service, a microservice or the server side of a fullstack app | [layers/backend.md](layers/backend.md) |\n| `frontend` | the user builds a web, mobile or desktop UI, or the client side of a fullstack app | [layers/frontend.md](layers/frontend.md) |\n\n* If the work is a backend, read the backend layer before writing the contract or any code. If it has a UI, read the frontend layer before writing any screen. A fullstack app loads both.\n* When the stack file and a layer disagree on how the service behaves on the wire, the layer wins. On how to write the language, the stack file wins.\n\n## Rules for every stack\n* Modular code: small modules or packages with one responsibility each.\n* Proper types: no `any`, no raw types, no untyped maps standing in for domain objects.\n* No comments in the code.\n* Keep the code as simple as possible and use the least number of libraries.\n* Tests for the core logic, and the build and tests must pass before saying it is done.\n\n## Principles\n* Separation of concerns: transport (HTTP, CLI), domain logic and persistence live in different modules. Handlers parse input and call a service. Services hold the rules. Repositories talk to the database. No SQL in handlers, no HTTP types in services.\n* DRY: one piece of knowledge lives in one place. The second time the same logic shows up, extract it. Do not extract on the first use, and do not merge code that only looks alike but changes for different reasons.\n* Interfaces at the boundaries: depend on an interface (or trait, protocol) for anything that leaves the process: database, HTTP, clock, file system, queue. Inject the implementation through the constructor. Tests swap in a fake.\n* Small public surface: expose only what callers need. Everything else stays private to the module.\n* Immutability by default: values are immutable unless there is a clear reason to mutate.\n* Fail loud: never swallow errors. Return them in the type (`Result`, `error`) or throw a typed exception, and handle them at one boundary.\n\n## Centralization rules\nSome concerns must have exactly one owner in the codebase. Before writing code for any of them, search the codebase for the existing one. If it exists, every call site must use it. If it does not exist and the concern is needed, create it once in its own module and use it everywhere.\n\n* Logging: one centralized logger module is the only way to log. It always adds the common fields: correlation id, request path, user id and service name. The HTTP entry point reads or creates the `X-Correlation-Id` header, and the centralized HTTP client forwards it on every outbound call, so logs can be followed across services. No `println`, `console.log`, `print` or `fmt.Println` for logs.\n* HTTP client: one configured REST client (base URL, timeouts, retries, auth headers, error mapping). Every outbound REST call goes through it. No ad hoc `fetch`, `requests`, `reqwest` or `HttpClient` calls spread around the code.\n* Configuration: one config module reads environment and files at startup into a typed object. No reading env vars deep in the code.\n* Database access: one connection pool and repositories per aggregate. No opening connections in random places.\n* Error handling: one error type hierarchy per module and one place that maps errors to HTTP responses or exit codes.\n* JSON: one serializer setup with the same naming and date rules for the whole app.\n* Time and IDs: one clock and one ID generator, injected, so tests are deterministic.\n* Validation: one validation layer at the boundary. Inside the domain, values are already valid.\n\nIf you find two owners for the same concern, do not add a third and do not blend them. Pick the more used or more tested one, use it, and tell the user about the other so it can be removed.\n',Hr=/`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;function Ur(e){let t=[],n=0;for(let r of e.matchAll(Hr))r.index>n&&t.push({kind:`text`,text:e.slice(n,r.index)}),r[1]===void 0?r[2]===void 0?r[3]!==void 0&&r[4]!==void 0&&t.push({kind:`link`,text:r[3],href:r[4]}):t.push({kind:`strong`,text:r[2]}):t.push({kind:`code`,text:r[1]}),n=r.index+r[0].length;return n<e.length&&t.push({kind:`text`,text:e.slice(n)}),t}function Wr(e){return e.map(e=>e.text).join(``)}function Gr(e){return e.toLowerCase().replace(/[`*]/g,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)}function Kr(){let e=new Map;return t=>{let n=Gr(t)||`section`,r=e.get(n)??0;return e.set(n,r+1),r===0?n:`${n}-${r}`}}var qr=/^(#{1,6})\s+(.*)$/,Jr=/^```(\S*)\s*$/,Yr=/^\s*(?:([*-])|(\d+)\.)\s+(.*)$/,Xr=/^\s*\|.*\|\s*$/,Zr=/^\s*\|[\s|:-]+\|\s*$/,Qr={bad:`bad`,good:`good`};function $r(e){let t=/^---\n([\s\S]*?)\n---\n?/.exec(e);if(!t||t[1]===void 0)return{frontmatter:{},body:e};let n={};for(let e of t[1].split(`
`)){let t=e.indexOf(`:`);t>0&&(n[e.slice(0,t).trim()]=e.slice(t+1).trim())}return{frontmatter:n,body:e.slice(t[0].length)}}function ei(e){return e.trim().replace(/^\||\|$/g,``).split(`|`).map(e=>Ur(e.trim()))}function ti(e){return qr.test(e)||Jr.test(e)||Yr.test(e)||Xr.test(e)}function ni(e){let{frontmatter:t,body:n}=$r(e.replace(/\r\n/g,`
`)),r=n.split(`
`),i=Kr(),a=[],o,s=0;for(;s<r.length;){let e=r[s]??``;if(e.trim()===``){s++;continue}let t=qr.exec(e);if(t?.[1]&&t[2]!==void 0){o=void 0,a.push({kind:`heading`,level:t[1].length,text:t[2].trim(),id:i(t[2])}),s++;continue}let n=Jr.exec(e);if(n){let e=[];for(s++;s<r.length&&!/^```\s*$/.test(r[s]??``);)e.push(r[s++]??``);s++,a.push({kind:`code`,lang:n[1]??``,code:e.join(`
`),verdict:o});continue}if(Xr.test(e)&&Zr.test(r[s+1]??``)){let t=ei(e),n=[];for(s+=2;s<r.length&&Xr.test(r[s]??``);)n.push(ei(r[s++]??``));a.push({kind:`table`,header:t,rows:n});continue}let c=Yr.exec(e);if(c){let e=c[2]!==void 0,t=[];for(;s<r.length;){let n=Yr.exec(r[s]??``);if(!n||n[2]!==void 0!==e)break;t.push(Ur(n[3]??``)),s++}a.push({kind:`list`,ordered:e,items:t});continue}let l=[];for(;s<r.length&&(r[s]??``).trim()!==``&&!ti(r[s]??``);)l.push((r[s++]??``).trim());let u=l.join(` `),d=Qr[u.toLowerCase()];d?(o=d,a.push({kind:`verdict`,verdict:d})):a.push({kind:`paragraph`,inlines:Ur(u)})}return{frontmatter:t,blocks:a}}function ri(e){return e.split(`/`).at(-1)?.replace(/\.md$/,``)??e}function ii(e,t){let n=e.findIndex(e=>e.kind===`heading`&&e.level===2&&e.text.toLowerCase()===t);if(n<0)return[];let r=e.findIndex((e,t)=>t>n&&e.kind===`heading`&&e.level<=2);return e.slice(n+1,r<0?void 0:r)}function ai(e,t,n){let r=ni(t),i=r.blocks.flatMap(e=>e.kind===`heading`&&e.level>=2&&e.level<=3?[{id:e.id,title:e.text,level:e.level}]:[]),a=r.blocks.find(e=>e.kind===`heading`&&e.level===1),o=ii(r.blocks,`stack`).flatMap(e=>e.kind===`list`?e.items.map(Wr):[]),s=ii(r.blocks,`bad vs good`).filter(e=>e.kind===`heading`&&e.level===3).length;return{id:e,kind:n,title:a?.kind===`heading`?a.text:e,source:t,doc:r,tools:o,sections:i,samples:s,lines:t.split(`
`).length}}function oi(e,t=`stack`){return Object.entries(e).map(([e,n])=>ai(ri(e),n,t)).sort((e,t)=>e.id.localeCompare(t.id))}var si=Object.assign({"../../../../stacks/blood.md":Dr,"../../../../stacks/c.md":Or,"../../../../stacks/cpp.md":kr,"../../../../stacks/go.md":Ar,"../../../../stacks/java.md":jr,"../../../../stacks/kotlin.md":Mr,"../../../../stacks/nodejs.md":Nr,"../../../../stacks/python.md":Pr,"../../../../stacks/rust.md":Fr,"../../../../stacks/scala.md":Ir,"../../../../stacks/swift.md":Lr,"../../../../stacks/ts.md":Rr}),ci=Object.assign({"../../../../layers/backend.md":zr,"../../../../layers/frontend.md":Br}),li=Object.assign({"../../../../SKILL.md":Vr}),ui=oi(si),di=oi(ci,`layer`),fi=ai(`skill`,Object.values(li)[0]??``,`skill`);function pi(e){return ui.find(t=>t.id===e)}function mi(e){return di.find(t=>t.id===e)}export{_ as A,dt as C,se as D,Oe as E,u as M,o as N,oe as O,c as P,_t as S,tt as T,wn as _,ui as a,bn as b,wr as c,or as d,ar as f,jn as g,Ln as h,fi as i,p as j,L as k,pr as l,Rn as m,pi as n,Wr as o,er as p,di as r,Er as s,mi as t,sr as u,Sn as v,et as w,xt as x,xn as y};
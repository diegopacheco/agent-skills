var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function M(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function N(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function P(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,P(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+M(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),P(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+M(a,u),c+=P(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+M(a,u++),c+=P(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return P(N(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function F(e,t,n){if(e==null)return e;var r=[],i=0;return P(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function I(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var L=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ee(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,L)}catch(e){L(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function R(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ee(R.bind(null,e))}var te={map:F,forEach:function(e,t,n){F(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return F(e,function(){t++}),t},toArray:function(e){return F(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=te,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=R,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:I}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ee,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=c(u(),1),f=d.use,p=d.useLayoutEffect;function m(e){return e[e.length-1]}function h(e,t){return typeof e==`function`?e(t):e}var g=Object.prototype.hasOwnProperty;function _(e){for(let t in e)if(g.call(e,t))return!0;return!1}var v=()=>Object.create(null),y=(e,t)=>b(e,t,!0);function b(e,t,n,r=0){if(e===t)return e;if(r++>500)return t;let i=Array.isArray(e)&&Array.isArray(t);if(!i&&!(x(e)&&x(t)))return t;let a=Object.keys(e),o=a.length,s=Object.keys(t),c=s.length;if(i?o!==e.length||c!==t.length||o&&m(a)!==`${o-1}`||c&&m(s)!==`${c-1}`:o!==Object.getOwnPropertyNames(e).length||c!==Object.getOwnPropertyNames(t).length||Object.getOwnPropertySymbols(t).length)return t;let l=0,u,d,f;if(i){for(;l<c&&(f=l,d=e[f],u=t[f],u=d===u?d:typeof d==`object`?b(d,u,n,r):u,u===d);l++);if(l===c&&o===c)return e}else{let i=o===c,p=!0;for(;l<c;l++){f=s[l],d=e[f];let o=t[f];u=d===o?d:typeof d==`object`?b(d,o,n,r):o,i&&=u===d&&(a[l]===f||g.call(e,f)),p&&=Object.is(u,o),a[l]=u}if(i)return Object.getOwnPropertySymbols(e).length?t:e;if(p)return t}let p=i?s.fill(0):n?v():{};for(let o=0;o<c;o++)f=i?o:s[o],i?(d=e[f],o>l&&(u=t[f],u=d===u?d:typeof d==`object`?b(d,u,n,r):u),p[f]=o<l?d:u):p[f]=a[o];return p}function x(e){return!e||typeof e!=`object`?!1:(Object.getPrototypeOf(e)?.constructor??Object)===Object}function S(e,t,n,r){if(e===t)return!0;if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return!1;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=t[i];if(a!==o&&!S(a,o,n,r))return!1}return!0}if(x(e)&&x(t)){if(n){for(let i in t)if((r||t[i]!==void 0)&&!S(e[i],t[i],n,r))return!1;return!0}let i=0;if(r)i=Object.keys(e).length;else for(let t in e)e[t]!==void 0&&i++;for(let a in t)if((r||t[a]!==void 0)&&(i--===0||!S(e[a],t[a],n,r)))return!1;return i===0}return!1}function C(e){return typeof e?.message==`string`?e.message.startsWith(`Failed to fetch dynamically imported module`)||e.message.startsWith(`error loading dynamically imported module`)||e.message.startsWith(`Importing a module script failed`):!1}var w=/[\x00-\x1f\x7f"<>`{}]/g;function T(e){return e.replace(w,e=>`%`+e.charCodeAt(0).toString(16).toUpperCase().padStart(2,`0`))}function E(e){let t;try{t=decodeURI(e)}catch{t=e.replaceAll(/%[0-9A-F]{2}/gi,e=>{try{return decodeURI(e)}catch{return e}})}return T(t)}var D=[`http:`,`https:`,`mailto:`,`tel:`];function O(e){if(e[0]!==`/`&&e.includes(`:`))return/^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(e)?.[1]?.replace(/[\t\n\r]/g,``).toLowerCase()}var k=/^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;function A(e,t){if(!e)return!1;if(k.test(e))return!0;let n=O(e);return n?!t.has(n):!1}function j(e){if(!e)return e;let t=e;if(/[%\\\x00-\x1f\x7f]/.test(e)){let n=/%25|%5C/gi,r=0,i;for(t=``;(i=n.exec(e))!==null;)t+=E(e.slice(r,i.index))+i[0],r=n.lastIndex;t+=E(r?e.slice(r):e)}return t}function M(e){return/[\s\u0080-\uFFFF]/.test(e)?e.replace(/\s|[^\u0000-\u007F]/gu,encodeURIComponent):e}function N(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function P(){throw Error(`Invariant failed`)}function F(e){return e.replace(/\/{2,}/g,`/`)}function I(e){return e===`/`?e:e.replace(/^\/+/,``)}function L(e){let t=e.length;return t>1&&e[t-1]===`/`?e.replace(/\/+$/,``):e}function ee(e){return L(I(e))}function R(e,t){return e?.endsWith(`/`)&&e!==`/`&&e!==`${t}/`?e.slice(0,-1):e}function te(e,t,n=`never`,r){if(t.includes(`//`)&&(t=F(t)),t.startsWith(`/`))return t.length===1||n===`preserve`?t:n===`always`?t.endsWith(`/`)?t:`${t}/`:t.endsWith(`/`)?t.slice(0,-1):t;let i=t===`.`,a;if(r){a=i?e:e+`\0`+t;let n=r.get(a);if(n)return n}let o;if(i)o=e.split(`/`);else{for(e.includes(`//`)&&(e=F(e)),o=e.split(`/`);o.length>1&&m(o)===``;)o.pop();let n=t.split(`/`);for(let e=0,t=n.length;e<t;e++){let r=n[e];r===``?e?e===t-1&&o.push(r):o=[r]:r===`..`?o.length>1?o.pop():o=[``]:r===`.`||o.push(r)}}o.length>1&&(m(o)===``?n===`never`&&o.pop():n===`always`&&o.push(``));let s=o.join(`/`),c=(i?F(s):s)||`/`;return a&&r&&r.set(a,c),c}function ne(e){let t=new Map(e.map(e=>[encodeURIComponent(e),e])),n=new RegExp([...t.keys()].join(`|`).replace(/[.*()]/g,`\\$&`),`g`);return e=>e.replace(n,e=>t.get(e)??e)}function re(e){return e==null||e===``}function ie(e,t,n){if(typeof t!=`string`)return``+(t??void 0);let r=e===`_splat`;if(r&&(!t||/^[a-zA-Z0-9\-._~!/]*$/.test(t)))return t;let i=encodeURIComponent(t);return r&&(i=i.replaceAll(`%2F`,`/`)),n?n(i):i}function ae(e,t,n,r,i){let a=e.endsWith(`/`)?`/`:``,o=``;for(let e of t){if(typeof e==`string`){o+=e;continue}let[t,s,c,l]=e,u=t===2,d=u&&l!==void 0?l+a:l,f=n[s];if(t!==3||f!=null){if(i&&(i[s]=f,u&&(i[`*`]=f)),u&&re(f)){if(c===`/`&&!d)continue;f=``}o+=c+ie(s,f,r)+(d||``)}}return o+a||`/`}function oe(e={}){if(e.isNotFound=!0,e.throw)throw e;return e}function se(e){return e?.isNotFound===!0}function ce(){try{return sessionStorage}catch{return}}var le=`tsr-scroll-restoration-v1_3`,ue=ce();function de(){try{return JSON.parse(ue?.getItem(`tsr-scroll-restoration-v1_3`)||`{}`)}catch{return{}}}var fe=de(),pe=`data-scroll-restoration-id`,me=e=>e.state.__TSR_key||e.href;function he(e){let t=e.getAttribute(pe);if(t)return`[${pe}="${t}"]`;let n=``,r=e,i;for(;i=r.parentNode;){let e=1,t=r;for(;t=t.previousElementSibling;)e++;let a=`${r.localName}:nth-child(${e})`;n=n?`${a} > ${n}`:a,r=i}return n}var ge=!1,_e=`window`;function ve(e){try{return typeof e==`function`?e():document.querySelector(e)}catch{}}function ye(e){let t=new Set;for(let n of e){if(n===_e)continue;let e=ve(n);e&&t.add(e)}return t}function be(e,t){let n=t??e.options.scrollRestoration,r=e._scroll;n&&(r.e=!0);let i=e.options.getScrollRestorationKey||me,a=new Set,o=e=>{let t=fe[e]||={};for(let e of a)e===document?t[_e]={scrollX,scrollY}:e.isConnected&&(t[he(e)]={scrollX:e.scrollLeft,scrollY:e.scrollTop})};n&&!r.s&&(r.s=!0,ge=!1,history.scrollRestoration=`manual`,document.addEventListener(`scroll`,e=>{ge||a.add(e.target)},!0),e.subscribe(`onBeforeLoad`,e=>{e.fromLocation&&o(i(e.fromLocation)),a.clear()}),addEventListener(`pagehide`,()=>{history.scrollRestoration=`auto`,o(i(e.stores.resolvedLocation.get()??e.stores.location.get()));try{ue?.setItem(le,JSON.stringify(fe))}catch{}}),addEventListener(`pageshow`,e=>{e.persisted&&(history.scrollRestoration=`manual`)})),r.r||(r.r=!0,e.subscribe(`onRendered`,t=>{let n=e.options.scrollRestorationBehavior,o=e.options.scrollToTopSelectors,s=r.n,c=r.h,l;if(a.clear(),r.n=!0,r.h=!1,typeof e.options.scrollRestoration==`function`&&!e.options.scrollRestoration({location:e.latestLocation}))return;let u=i(t.toLocation),d=t.fromLocation&&i(t.fromLocation);if(r.e&&d&&d!==u){let e=fe[d];if(e){let t=fe[u];for(let n in e){if(n===_e){if(s)continue}else{let e=ve(n);if(!e||s&&o&&(l??=ye(o),l.has(e)))continue}t||=fe[u]={},t[n]??=e[n]}}}ge=!0;try{let e=t.toLocation.hash,i=t.toLocation.state.__hashScrollIntoViewOptions??!0,a=!1;if(s){!e&&o&&(l??=ye(o));let t=e&&i&&c,s=r.e?fe[u]:void 0;if(s)for(let e in s){let{scrollX:r,scrollY:i}=s[e];if(e===_e){if(t)continue;scrollTo({top:i,left:r,behavior:n}),a=!0}else{let t=ve(e);t&&(t.scrollLeft=r,t.scrollTop=i,l?.delete(t))}}if(!e){let e={top:0,left:0,behavior:n};if(a||scrollTo(e),l)for(let t of l)t.scrollTo(e)}}!a&&e&&i&&document.getElementById(e)?.scrollIntoView(i)}finally{ge=!1}}))}function xe(e,t=String){let n;for(let r in e){let i=e[r];i!==void 0&&(n||=new URLSearchParams).set(r,t(i))}return n?n.toString():``}function Se(e){return e?e===`false`?!1:e===`true`?!0:e*0==0&&+e+``===e?+e:e:``}function Ce(e){let t=new URLSearchParams(e),n=Object.create(null);for(let[e,r]of t.entries()){let t=n[e];t==null?n[e]=Se(r):Array.isArray(t)?t.push(Se(r)):n[e]=[t,Se(r)]}return n}var we=/^(?:\s|["[{\d-]|fa|nu|tr)/,Te=De(JSON.parse),Ee=Oe(JSON.stringify,JSON.parse);function De(e){let t=e===JSON.parse;return n=>{n[0]===`?`&&(n=n.slice(1));let r=Ce(n);for(let n in r){let i=r[n];if(typeof i==`string`){if(t&&!we.test(i))continue;try{r[n]=e(i)}catch{}}}return r}}function Oe(e,t){let n=t===JSON.parse;function r(r){if(r&&typeof r==`object`)try{return e(r)}catch{}else if(t&&typeof r==`string`){if(n&&!we.test(r))return r;try{return t(r),e(r)}catch{}}return r}return e=>{let t=xe(e,r);return t?`?${t}`:``}}var ke=`__root__`;function Ae(e){e.statusCode=e.statusCode||e.code||307;let t=new Headers(e.headers);e.href&&t.get(`Location`)===null&&t.set(`Location`,e.href);let n=new Response(null,{status:e.statusCode,headers:t});if(n.options=e,e.throw)throw n;return n}function je(e){return e instanceof Response&&!!e.options}function Me(e){let t=new Map,n,r;return{get(e){let n=t.get(e);if(n)return n.visited=!0,n.value},set(i,a){let o=t.get(i);if(o){o.value=a;return}if(t.size>=e){let e=n?.next().value;for(;!e||e.visited;)e?e.visited=!1:n=t.values(),e=n.next().value;e===r&&(n=void 0),t.delete(e.key)}let s={key:i,value:a,visited:!1};r=s,t.set(i,s)},clear(){t.clear(),n=void 0,r=void 0}}}var z=4,Ne=5;function Pe(e){let t=e.names;if(t)return t;let n=[];for(let t of e)typeof t!=`string`&&n.push(t[1]);return e.names=n}function Fe(e,t,n){let r=e.slice(t,n);if(r.charCodeAt(0)===36)return r.length===1?[2,`_splat`,``,void 0]:[1,r.slice(1),``,``];let i=r.indexOf(`{`);if(i>=0){let a=r.indexOf(`}`,i),o=r.charCodeAt(i+1)===45,s=i+(o?3:2);if(a>=0&&r.charCodeAt(s-1)===36&&(!o||s<a)){let c=r.slice(s,a);return[o?3:c?1:2,c||`_splat`,r.slice(0,i),e.slice(t+a+1,c?n:e.length)]}}return r}function Ie(e,t,n,r,i,a){let o=n,s=t.fullPath??t.from,c=t.options,l=s.length,u=s.endsWith(`/`)?l-1:l,d=c?.caseSensitive??e,f=c?.params?.parse??c?.parseParams,p,h=a?n-1:0;if(!r||s.includes(`$`)){p=a?.slice()??[];let e=m(p);e&&typeof e!=`string`&&e[0]===2&&(p[p.length-1]=[e[0],e[1],e[2],e[3]===void 0?void 0:e[3]+s.substring(n-(s[n-2]===`/`?2:1),u)],h=l)}for(;o<l;){let e=o,t=s.indexOf(`/`,e),n=t===-1?l:t,a=Fe(s,e,n);o=n+1;let c;if(typeof a==`string`){if(!r)continue;let e=a,t;d?t=r.static??=new Map:(e=a.toLowerCase(),t=r.staticInsensitive??=new Map);let n=t.get(e);if(n)c=n;else{let n=B(r);c=n,t.set(e,n)}}else{let t=a[0],m=a[2],g=a[3]??``;if(t===2&&(n=l,o=n+1),p&&h<n&&(h<e-1&&p.push(s.slice(h,e-1)),a[2]=`/`+m,t===2&&a[3]!==void 0&&u<l&&(a[3]=g.slice(0,-1)),p.push(a),h=n),!r)continue;let _=d&&!!(m||g);d||(m=m.toLowerCase(),g=g.toLowerCase());let v=t===1?r.dynamic??=[]:t===3?r.optional??=[]:r.wildcard??=[],y=t!==2&&!f&&v.find(e=>!e.parse&&e.caseSensitive===_&&e.prefix===m&&e.suffix===g);if(y)c=y;else{let e=B(r,t,_,m,g);c=e,v.push(e),v.length===2&&i?.push(v)}}r=c}p&&h<u&&p.push(s.slice(h,u));let g=p?.slice();if(!r)return g;if(f&&t.children&&!t.isRoot&&t.id&&t.id.charCodeAt(t.id.lastIndexOf(`/`)+1)===95){let e=B(r,Ne);(r.pathless??=[]).push(e),r=e}let _=(t.path||!t.children)&&!t.isRoot;if(_&&u<l){let e=B(r,z);r.index=e,r=e}return r.parse=f??null,r.priority=c?.params?.priority??0,r.route||(r.data=g,_&&(r.route=t)),[r,o,g]}function Le(e,t){if(e.parse&&!t.parse)return-1;if(!e.parse&&t.parse)return 1;if(e.parse&&t.parse&&(e.priority||t.priority))return t.priority-e.priority;if(e.prefix&&t.prefix&&e.prefix!==t.prefix){if(e.prefix.startsWith(t.prefix))return-1;if(t.prefix.startsWith(e.prefix))return 1}if(e.suffix&&t.suffix&&e.suffix!==t.suffix){if(e.suffix.endsWith(t.suffix))return-1;if(t.suffix.endsWith(e.suffix))return 1}return e.prefix&&!t.prefix?-1:!e.prefix&&t.prefix?1:e.suffix&&!t.suffix?-1:!e.suffix&&t.suffix?1:e.caseSensitive&&!t.caseSensitive?-1:!e.caseSensitive&&t.caseSensitive?1:0}function B(e,t=0,n,r,i){return{kind:t,depth:e?e.depth+1:0,pathless:null,index:null,static:null,staticInsensitive:null,dynamic:null,optional:null,wildcard:null,route:null,data:void 0,parent:e,parse:null,priority:0,caseSensitive:n,prefix:r,suffix:i}}function Re(e,t){let n=B(),r=[];function i(e,t,n,a){let[o,s,c]=Ie(!1,e,t,n,r,a);if(e.children)for(let t of e.children)i(t,s,o,c)}for(let t of e)i(t,1,n);for(let e of r)e.sort(Le);t.masksTree=n,t.flatCache=Me(1e3)}function ze(e,t){e||=`/`;let n=t.flatCache.get(e);if(n!==void 0)return n;let r=Ue(e,t.masksTree);return t.flatCache.set(e,r),r}function Be(e,t,n,r,i){e||=`/`,r||=`/`;let a=t?`case\0${e}`:e,o=i.singleCache.get(a);return o||(o=B(),Ie(t,{from:e},1,o),i.singleCache.set(a,o)),Ue(r,o,n)}function Ve(e,t,n=!1){let r=n?e:`nofuzz\0${e}`,i=t.matchCache.get(r);if(i!==void 0)return i;e||=`/`;let a;try{a=Ue(e,t.segmentTree,n)}catch(e){if(e instanceof URIError)a=null;else throw e}return a&&(a.branch=Ge(a.route)),t.matchCache.set(r,a),a}function He(e,t=!1){let n=B(),r=[],i={},a={},o=0;function s(e,n,c,l){if(e.init(o),e.id in i&&P(),i[e.id]=e,o!==0&&e.path){let t=L(e.fullPath);(!a[t]||e.fullPath.endsWith(`/`))&&(a[t]=e)}o++;let[u,d,f]=Ie(t,e,n,c,r,l);if(e._interpolation=f,e.children)for(let t of e.children)s(t,d,u,f)}s(e,1,n);for(let e of r)e.sort(Le);return{processedTree:{segmentTree:n,singleCache:Me(1e3),matchCache:Me(1e3),flatCache:null,masksTree:null},routesById:i,routesByPath:a}}function Ue(e,t,n=!1){let r=e.split(`/`),i=qe(e,r,t,n);if(!i)return null;let[a]=We(e,r,i);return{route:i.node.route,rawParams:a}}function We(e,t,n){let r=Ke(n.node),i=n.node.data&&Pe(n.node.data),a=Object.create(null),o=n.extract?.part??0,s=n.extract?.node??0,c=n.extract?.path??0,l=n.extract?.param??0;for(;s<r.length;o++,s++,c++){let u=r[s];if(u.kind===z)break;if(u.kind===Ne){o--,c--;continue}let d=t[o],f=c;if(d&&(c+=d.length),u.kind===1||u.kind===3){let e=i[l++];if(u.kind===3&&n.skipped&1<<s){o--,c=f-1;continue}let t=u.suffix||u.prefix?d.substring(u.prefix.length,d.length-u.suffix.length):d;(t||u.kind===1)&&(a[e]=decodeURIComponent(t))}else if(u.kind===2){let t=u,n=e.substring(f+t.prefix.length,e.length-t.suffix.length),r=decodeURIComponent(n);a[`*`]=r,a._splat=r;break}}return n.rawParams&&Object.assign(a,n.rawParams),[a,{part:o,node:s,path:c,param:l}]}function Ge(e){let t=[e];for(;e.parentRoute;)e=e.parentRoute,t.push(e);return t.reverse(),t}function Ke(e){let t=Array(e.depth+1);do t[e.depth]=e,e=e.parent;while(e);return t}function qe(e,t,n,r){if(e===`/`&&n.index)return{node:n.index,skipped:0};let i=!m(t),a=i&&e!==`/`,o=t.length-+!!i,s=[{node:n,index:1,skipped:0,statics:0,dynamics:0,optionals:0}],c=null,l=null;for(;s.length;){let n=s.pop(),{node:i,index:u,skipped:d,statics:f,dynamics:p,optionals:m}=n,{extract:h,rawParams:g}=n;if(i.kind===2&&i.route&&!Ze(l,n))continue;if(i.parse){if(!Xe(e,t,n))continue;g=n.rawParams,h=n.extract}r&&i.route&&i.kind!==z&&Ze(c,n)&&(c=n);let _=u===o;if(_&&(i.route&&(!a||i.kind===z||i.kind===2)&&Ze(l,n)&&(l=n),!i.optional&&!i.wildcard&&!i.index&&!i.pathless))continue;let v=_?void 0:t[u],y;if(_&&i.index){let n={node:i.index,index:u,skipped:d,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g},r=!0;if(i.index.parse&&(Xe(e,t,n)||(r=!1)),r){if(!p&&!m&&!d&&Ye(f,o))return n;Ze(l,n)&&(l=n)}}if(i.wildcard)for(let e=i.wildcard.length-1;e>=0;e--){let n=i.wildcard[e],{prefix:r,suffix:a}=n;if(!r||!_&&(n.caseSensitive?v:y??=v.toLowerCase()).startsWith(r)){if(a){if(_)continue;let e=t.slice(u).join(`/`),i=e.slice(-a.length);if((n.caseSensitive?i:i.toLowerCase())!==a||e.length-a.length<r.length)continue}s.push({node:n,index:o,skipped:d,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g})}}if(i.optional){let e=d|1<<i.depth+1;for(let t=i.optional.length-1;t>=0;t--){let n=i.optional[t];s.push({node:n,index:u,skipped:e,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g})}if(!_)for(let e=i.optional.length-1;e>=0;e--){let t=i.optional[e],{prefix:n,suffix:r}=t;if(n||r){let e=t.caseSensitive?v:y??=v.toLowerCase();if(n&&!e.startsWith(n)||r&&e.indexOf(r,e.length-r.length)<n.length)continue}s.push({node:t,index:u+1,skipped:d,statics:f,dynamics:p,optionals:m+Je(o,u),extract:h,rawParams:g})}}if(!_&&i.dynamic&&v)for(let e=i.dynamic.length-1;e>=0;e--){let t=i.dynamic[e],{prefix:n,suffix:r}=t;if(n||r){let e=t.caseSensitive?v:y??=v.toLowerCase();if(n&&!e.startsWith(n)||r&&e.indexOf(r,e.length-r.length)<n.length)continue}s.push({node:t,index:u+1,skipped:d,statics:f,dynamics:p+Je(o,u),optionals:m,extract:h,rawParams:g})}if(!_&&i.staticInsensitive){let e=i.staticInsensitive.get(y??=v.toLowerCase());e&&s.push({node:e,index:u+1,skipped:d,statics:f+Je(o,u),dynamics:p,optionals:m,extract:h,rawParams:g})}if(!_&&i.static){let e=i.static.get(v);e&&s.push({node:e,index:u+1,skipped:d,statics:f+Je(o,u),dynamics:p,optionals:m,extract:h,rawParams:g})}if(i.pathless)for(let e=i.pathless.length-1;e>=0;e--){let t=i.pathless[e];s.push({node:t,index:u,skipped:d,statics:f,dynamics:p,optionals:m,extract:h,rawParams:g})}}if(l)return l;if(r&&c){let n=c.index;for(let e=0;e<c.index;e++)n+=t[e].length;let r=n===e.length?`/`:e.slice(n);return c.rawParams??=Object.create(null),c.rawParams[`**`]=decodeURIComponent(r),c}return null}function Je(e,t){return 2**(e-t-1)}function Ye(e,t){return e===2**(t-1)-1}function Xe(e,t,n){let r,i;try{[r,i]=We(e,t,n)}catch{return null}if(n.rawParams=r,n.extract=i,!n.node.parse)return!0;try{if(n.node.parse(r)===!1)return null}catch{}return!0}function Ze(e,t){return!e||t.statics>e.statics||t.statics===e.statics&&(t.dynamics>e.dynamics||t.dynamics===e.dynamics&&(t.optionals>e.optionals||t.optionals===e.optionals&&((t.node.kind===z)>(e.node.kind===z)||t.node.kind===z==(e.node.kind===z)&&t.node.depth>e.node.depth)))}function Qe(e,t,n){let r=ee(e),i=`/${r}`,a=t?i:i.toLowerCase(),o=`${a}/`,s={input:({url:e})=>{let n=t?e.pathname:e.pathname.toLowerCase();return n===a?e.pathname=`/`:n.startsWith(o)&&(e.pathname=e.pathname.slice(i.length)),e},output:({url:e})=>(e.pathname=F(`/${r}${e.pathname}`),e)};return n?{input:({url:e})=>$e(n,s.input({url:e})),output:({url:e})=>s.output({url:et(n,e)})}:s}function $e(e,t){let n=e?.input?.({url:t});if(n){if(typeof n==`string`)return new URL(n);if(n instanceof URL)return n}return t}function et(e,t){let n=e?.output?.({url:t});if(n){if(typeof n==`string`)return new URL(n);if(n instanceof URL)return n}return t}function tt(e){let t=e;return{get(){return t},set(e){t=h(e,t)}}}function nt(e){return{get(){return e()}}}function rt(e,t){let{createMutableStore:n,createReadonlyStore:r,batch:i}=t,a=new Map,o=n(`idle`),s=n(e),c=n(void 0),l=n([]),u=r(()=>l.get().map(e=>a.get(e).get())),d=r(()=>({status:o.get(),isLoading:o.get()===`pending`,matches:u.get(),location:s.get(),resolvedLocation:c.get()}));function f(e){let t=a.get(e);return t||(t=n(void 0),a.set(e,t)),t}let p={status:o,location:s,resolvedLocation:c,ids:l,matches:u,byRoute:a,__store:d,getMatchStore:f,setMatches:m};function m(e){let t=l.get(),n=e.map(e=>e.routeId);i(()=>{N(t,n)||l.set(n);for(let e of t)n.includes(e)||a.get(e).set(()=>void 0);for(let t of e){let e=f(t.routeId);e.get()!==t&&e.set(t)}})}return p}var V=`__TSR_index`,it=`popstate`,at=`beforeunload`,ot=/^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;function st(e){let t=ot.exec(e);return t?`/`+e.slice(t[0].length):e}function ct(e){return/[\x00-\x1f\x7f]/.test(e)&&(e=e.replace(/[\x00-\x1f\x7f]/g,e=>`	
\r`.includes(e)?``:encodeURIComponent(e))),st(e)}function lt(e){let t=e.getLocation(),n=new Set,r=r=>{t=e.getLocation(),n.forEach(e=>e({location:t,action:r}))},i=n=>{e.notifyOnIndexChange??!0?r(n):t=e.getLocation()},a=async n=>{let r=n.navigateOpts?.ignoreBlocker?void 0:e.getBlockers?.();if(typeof document<`u`&&r?.length&&(n.type===`PUSH`||n.type===`REPLACE`))for(let i of r){let r=pt(n.path,n.state);if(await i.blockerFn({currentLocation:t,nextLocation:r,action:n.type})){e.onBlocked?.();return}}n.task()};return{get location(){return t},get length(){return e.getLength()},subscribers:n,subscribe:e=>(n.add(e),()=>{n.delete(e)}),push:(n,i,o)=>{let s=t.state[V];i=ut(s+1,i),a({task:()=>{e.pushState(n,i),r({type:`PUSH`})},navigateOpts:o,type:`PUSH`,path:n,state:i})},replace:(n,i,o)=>{let s=t.state[V];i=ut(s,i),a({task:()=>{e.replaceState(n,i),r({type:`REPLACE`})},navigateOpts:o,type:`REPLACE`,path:n,state:i})},go:(t,n)=>{a({task:()=>{e.go(t,n?.ignoreBlocker??!1),i({type:`GO`,index:t})},navigateOpts:n,type:`GO`})},back:t=>{a({task:()=>{e.back(t?.ignoreBlocker??!1),i({type:`BACK`})},navigateOpts:t,type:`BACK`})},forward:t=>{a({task:()=>{e.forward(t?.ignoreBlocker??!1),i({type:`FORWARD`})},navigateOpts:t,type:`FORWARD`})},canGoBack:()=>t.state[V]!==0,createHref:t=>e.createHref(t),block:t=>{if(!e.setBlockers)return()=>{};let n=e.getBlockers?.()??[];return e.setBlockers([...n,t]),()=>{let n=e.getBlockers?.()??[];e.setBlockers?.(n.filter(e=>e!==t))}},flush:()=>e.flush?.(),destroy:()=>e.destroy?.(),notify:r,_getBlockers:()=>e.getBlockers?.()??[]}}function ut(e,t){let n=mt();return{...t,key:n,__TSR_key:n,[V]:e}}function dt(e){let t=e?.window??(typeof document<`u`?window:void 0),n=t.history.pushState,r=t.history.replaceState,i=[],a=()=>i,o=e=>i=e,s=t=>ct(e?.createHref?e.createHref(t):t),c=e?.parseLocation??(()=>pt(`${t.location.pathname}${t.location.search}${t.location.hash}`,t.history.state));if(!t.history.state?.__TSR_key&&!t.history.state?.key){let e=mt();t.history.replaceState({[V]:0,key:e,__TSR_key:e},``)}let l=c(),u,d=!1,f=!1,p=!1,m=!1,h=()=>l,g,_=()=>{g&&(S._ignoreSubscribers=!0,(g[2]?t.history.pushState:t.history.replaceState)(g[1],``,g[0]),S._ignoreSubscribers=!1,g=void 0,u=void 0)},v=(t,n,r)=>{let i=e?.createHref?s(n):void 0,a=!!g;a||(u=l),l=pt(n,r),g=[i??l.href,r,g?.[2]||t],a||queueMicrotask(()=>_())},y=e=>{l=c(),S.notify({type:e})},b=async()=>{if(m=!1,f){f=!1;return}let e=c(),n=e.state[V]-l.state[V],r=n===1,i=n===-1,o=!r&&!i||d;d=!1;let s=o?`GO`:i?`BACK`:`FORWARD`,u=o?{type:`GO`,index:n}:{type:i?`BACK`:`FORWARD`};if(p)p=!1;else{let r=a();if(typeof document<`u`&&r.length){for(let i of r)if(await i.blockerFn({currentLocation:l,nextLocation:e,action:s})){f=!0,t.history.go(-n),S.notify(u);return}}}l=c(),S.notify(u)},x=e=>{if(m){m=!1;return}let t=!1,n=a();if(typeof document<`u`&&n.length)for(let e of n){let n=e.enableBeforeUnload??!0;if(n===!0||typeof n==`function`&&n()===!0){t=!0;break}}if(t)return e.preventDefault(),e.returnValue=``},S=lt({getLocation:h,getLength:()=>t.history.length,pushState:(e,t)=>v(!0,e,t),replaceState:(e,t)=>v(!1,e,t),back:e=>(e&&(p=!0,m=!0),t.history.back()),forward:e=>{e&&(p=!0,m=!0),t.history.forward()},go:(e,n)=>{d=!0,n&&(p=!0,m=!0),t.history.go(e)},createHref:s,flush:_,destroy:()=>{t.history.pushState=n,t.history.replaceState=r,t.removeEventListener(at,x,{capture:!0}),t.removeEventListener(it,b)},onBlocked:()=>{u&&l!==u&&(l=u)},getBlockers:a,setBlockers:o,notifyOnIndexChange:!1});return S._ignoreNextBeforeUnload=e=>{m=!1;try{e=new URL(e,t.document.baseURI).href,m=/^https?:/.test(e)&&(!e.includes(`#`)||e.split(`#`)[0]!==t.location.href.split(`#`)[0])}catch{}},t.addEventListener(at,x,{capture:!0}),t.addEventListener(it,b),t.history.pushState=function(...e){let r=n.apply(t.history,e);return S._ignoreSubscribers||y(`PUSH`),r},t.history.replaceState=function(...e){let n=r.apply(t.history,e);return S._ignoreSubscribers||y(`REPLACE`),n},S}function ft(e){let t=e?.window??(typeof document<`u`?window:void 0);return dt({window:t,parseLocation:()=>{let e=t.location.hash,n=e.indexOf(`#`,1);return n<0&&(n=e.length),pt(`${e?e.slice(1,n):`/`}${t.location.search}${e.slice(n)}`,t.history.state)},createHref:e=>`${t.location.pathname}${t.location.search}#${e}`})}function pt(e,t){let n=ct(e),r=n.indexOf(`#`),i=n.indexOf(`?`);if(!t){let e=mt();t={[V]:0,key:e,__TSR_key:e}}return{href:n,pathname:n.slice(0,r>-1?i>-1?Math.min(r,i):r:i>-1?i:n.length),hash:r>-1?n.slice(r):``,search:i>-1?n.slice(i,r===-1?void 0:r):``,state:t}}function mt(){return(Math.random()+1).toString(36).slice(7)}function ht(e,t){return e.protocol!==`http:`&&e.protocol!==`https:`||e.origin!==t||!!e.username||!!e.password}function gt(e){return e.pathname+e.search+e.hash}function _t(e){return e.options.loader||e.options.beforeLoad||e.lazyFn||e.options.component?.preload||e.options.pendingComponent?.preload}function vt(e,t){return{fromLocation:t,toLocation:e,pathChanged:t?.pathname!==e.pathname,hrefChanged:t?.href!==e.href,hashChanged:t?.hash!==e.hash}}function yt({key:e,__TSR_key:t,__TSR_index:n,__hashScrollIntoViewOptions:r,...i}){return i}function bt(e){return e.findIndex(e=>e.status===`error`||e.status===`notFound`||e._notFound)+1}function xt(e,t,n,r,i,a){r&&(t=t.slice(0,r)),i&&(n=n.slice(0,i));for(let r of t){if(a&&e._tx!==a)return;n.some(e=>e.routeId===r.routeId)||e.routesById[r.routeId].options.onLeave?.(r)}for(let r of n){if(a&&e._tx!==a)return;e.routesById[r.routeId].options[t.some(e=>e.routeId===r.routeId)?`onStay`:`onEnter`]?.(r)}}var St=class{constructor(e,t){this.tempLocationKey=`${Math.round(Math.random()*1e7)}`,this._scroll={n:!0},this.subscribers=new Set,this._cache=new Map,this._committed=[],this.startTransition=async e=>(e(),!1),this.update=e=>{let t=this.options;this.options={...t,...e},this.isServer=this.options.isServer??!1??typeof document>`u`,this.staticLocations=new WeakMap,this.protocolAllowlist=new Set(this.options.protocolAllowlist),(!this.history||this.options.history&&this.options.history!==this.history)&&(this.history=this.options.history?this.options.history:dt()),this.origin=this.options.origin,this.origin||=window?.origin&&window.origin!==`null`?window.origin:`http://localhost`;let n=this.options.basepath??`/`,r=this.options.rewrite,i=this.basepath!==n||t?.rewrite!==r||t?.caseSensitive!==this.options.caseSensitive;if(i&&(this.basepath=n,this.rewrite=n!==`/`&&ee(n)?Qe(n,this.options.caseSensitive,r):r),this.history&&this.updateLatestLocation(),this.options.routeTree!==this.routeTree){this.routeTree=this.options.routeTree;let e;e=this.buildRouteTree(),this.setRoutes(e)}if(this.stores)i&&this.stores.location.set(this.latestLocation);else if(this.latestLocation){let e=this.getStoreConfig(this);this.batch=e.batch,this.stores=rt(this.latestLocation,e),be(this)}},this.updateLatestLocation=()=>{this.latestLocation=this.parseLocation(this.history.location,this.latestLocation)},this.buildRouteTree=()=>{let e=He(this.routeTree,this.options.caseSensitive);return this.options.routeMasks&&Re(this.options.routeMasks,e.processedTree),{...e,resolvePathCache:Me(1e3)}},this.subscribe=(e,t)=>{let n={eventType:e,fn:t};return this.subscribers.add(n),()=>{this.subscribers.delete(n)}},this.emit=e=>{for(let t of this.subscribers)if(t.eventType===e.type)try{t.fn(e)}catch(e){console.error(e)}},this.parseLocation=(e,t)=>{let n=({pathname:e,search:n,hash:r,href:i},a)=>{if(!this.rewrite&&!/[ \x00-\x1f\x7f\u0080-\uffff]/.test(e)){let i=this.options.parseSearch(n),o=this.options.stringifySearch(i);return{href:e+o+r,publicHref:e+o+r,pathname:j(e),external:!1,searchStr:o,search:y(t?.search,i),hash:j(r.slice(1)),state:b(t?.state,a)}}let o=$e(this.rewrite,new URL(i,this.origin)),s=this.options.parseSearch(o.search),c=this.options.stringifySearch(s);return o.search=c,{href:o.href.replace(o.origin,``),publicHref:i,pathname:j(st(o.pathname)),external:!!this.rewrite&&ht(o,this.origin),searchStr:c,search:y(t?.search,s),hash:j(o.hash.slice(1)),state:b(t?.state,a)}},r=n(e,e.state),{__tempLocation:i,__tempKey:a}=r.state;if(i&&(!a||a===this.tempLocationKey)){let e=n(i,{...i.state,__tempLocation:void 0,key:r.state.key,__TSR_key:r.state.__TSR_key});return e.maskedLocation=r,e}return r},this.matchRoutes=(e,t,n)=>typeof e==`string`?this.matchRoutesInternal({pathname:e,search:t},n):this.matchRoutesInternal(e,t),this.getMatchedRoutes=e=>{let t=Object.create(null),n=Ve(L(e),this.processedTree,!0);return n&&Object.assign(t,n.rawParams),[n?.branch||[this.routesById.__root__],t,n?.route]},this.buildLocation=e=>{{let t=this.staticLocations.get(e);if(t)return t}let t=!1,n=(n={})=>{if(n.href){let e=pt(n.href,{});n={...n,to:$e(this.rewrite,new URL(e.pathname,this.origin)).pathname,search:this.options.parseSearch(e.search),hash:e.hash.slice(1)}}let r=e._fromLocation||this._pendingLocation||this.latestLocation,i,a=()=>(t=!0,r),o=()=>i??=this.matchRoutesLightweight(a()),s=n.to?`${n.to}`:`.`,c=te(s[0]===`/`?``:n.unsafeRelative===`path`?a().pathname:n.from??o()[1],s,this.options.trailingSlash,this.resolvePathCache),l=this.routesByPath[L(c)],u=c.includes(`$`),d;if(l)d=l._branch??=Ge(l);else if(u)d=[];else{let[e,t,n]=this.getMatchedRoutes(c);d=e,this.options.notFoundRoute&&(!n||n.path!==`/`&&t[`**`])&&(d=[...d,this.options.notFoundRoute])}let f=u?l?._interpolation??Ie(!1,{fullPath:c},0):void 0,p;for(let e of d){let t=e.options.params?.stringify??e.options.stringifyParams;if(t){let e=o()[3];if(p??=Dt(n.params,e),!_(p))break;p===e&&(p=Object.assign(v(),p));try{Object.assign(p,t(p))}catch{}}}p??=Dt(n.params,Ot(n.params,f)?o()[3]:kt);let m=e.leaveParams?c:st(j(f?ae(c,f,p,this.pathParamsDecoder):c)),h=At(d,e._includeValidateSearch),g=()=>{let t=o()[2];if(e._includeValidateSearch&&this.options.search?.strict){let e={};d.forEach(n=>{if(n.options.validateSearch)try{Object.assign(e,Et(n.options.validateSearch,{...e,...t}))}catch{}}),t=e}return t},y=h.length?jt(h,g(),n):n.search===!0?g():typeof n.search==`function`?n.search(g()):n.search||kt,b=this.options.stringifySearch(y),x=n.hash===!0?a().hash:typeof n.hash==`function`?n.hash(a().hash):n.hash||void 0,S=x?`#${x}`:``,C=n.state?n.state===!0?a().state:typeof n.state==`function`?n.state(a().state):n.state:kt,w=`${m}${b}${S}`,T,E,D=!1;if(this.rewrite){let e=new URL(w,this.origin),t=e.origin,n=et(this.rewrite,e);T=gt(e),ht(n,t)?(E=n.href,D=!0):E=st(gt(n))}else T=M(w),E=T;return{publicHref:E,href:T,pathname:m,search:y,searchStr:b,state:C,hash:x??``,external:D,unmaskOnReload:n.unmaskOnReload}},r=n(e);if(e.mask)r.maskedLocation=n({from:e.from,...e.mask});else if(this.options.routeMasks){let t=ze(r.pathname,this.processedTree);if(t){let i=Object.assign(v(),t.rawParams),{from:a,params:o,...s}=t.route,c=Dt(o,i);r.maskedLocation=n({from:e.from,...s,params:c})}}return!t&&e._fromLocation&&this.staticLocations.set(e,r),r},this.commitLocation=async({viewTransition:e,ignoreBlocker:t,...n})=>{let r=n.maskedLocation??n;if(r.external)return Ct(this,r.publicHref,{replace:n.replace,ignoreBlocker:t});let i,a=L(this.latestLocation.href)===L(n.href)&&S(yt(n.state),yt(this.latestLocation.state)),o=this._commitPromise,s,c=new Promise(e=>{s=e});if(c.resolve=()=>{s(),o?.resolve()},this._commitPromise=c,a)this.load();else{let{maskedLocation:r,hashScrollIntoView:a,...o}=n;r&&(o={...r,state:{...r.state,__tempKey:void 0,__tempLocation:{...o,search:o.searchStr,state:{...o.state,__tempKey:void 0,__tempLocation:void 0,__TSR_key:void 0,key:void 0}}}},(o.unmaskOnReload??this.options.unmaskOnReload??!1)&&(o.state.__tempKey=this.tempLocationKey)),o.state={...o.state,__hashScrollIntoViewOptions:a??this.options.defaultHashScrollIntoView??!0},this.shouldViewTransition=e,i=n.replace?`REPLACE`:`PUSH`,this.history[i===`REPLACE`?`replace`:`push`](o.publicHref,o.state,{ignoreBlocker:t}),this.history.subscribers.size||this.load({action:{type:i}})}return this._scroll.n=n.resetScroll??!0,this._commitPromise},this.buildAndCommitLocation=({replace:e,resetScroll:t,hashScrollIntoView:n,viewTransition:r,ignoreBlocker:i,...a}={})=>{let o=this.buildLocation({...a,_includeValidateSearch:!0});this._pendingLocation=o;let s=this.commitLocation({...o,viewTransition:r,replace:e,resetScroll:t,hashScrollIntoView:n,ignoreBlocker:i});return queueMicrotask(()=>{this._pendingLocation===o&&(this._pendingLocation=void 0)}),s},this.navigate=async({to:e,reloadDocument:t,href:n,publicHref:r,...i})=>{let a=n?O(n):void 0;if(a||t){if(e!==void 0||!n){let t=this.buildLocation({to:e,...i}),a=t.maskedLocation??t;n??=a.publicHref,r??=a.publicHref}let t=!a&&r?r:n;return Ct(this,t,i)}return this.buildAndCommitLocation({...i,href:n,to:e,_isNavigate:!0})},this.load=async e=>{this.updateLatestLocation(),e?.action&&(this._scroll.h=e.action.type===`PUSH`||e.action.type===`REPLACE`),await hn(this,e)},this.startViewTransition=e=>{let t=this.shouldViewTransition??this.options.defaultViewTransition;if(this.shouldViewTransition=void 0,t&&typeof document.startViewTransition==`function`){let n;if(typeof t==`object`&&window.CSS?.supports?.(`selector(:active-view-transition-type(a))`)){let r=this.latestLocation,i=this.stores.resolvedLocation.get(),a=typeof t.types==`function`?t.types(vt(r,i)):t.types;if(a===!1)return e();n={update:e,types:a}}else n=e;return document.startViewTransition(n).updateCallbackDone}return e()},this.invalidate=e=>{let t=this._committed,n=e?.filter,r=this._preloads,i=new Set,a=e=>{(!n||n(e))&&i.add(e.id)};t.forEach(a),this._cache.forEach(a),r?.forEach(e=>e.forEach(a)),this._tx?.[3].forEach(a);let o=[];for(let[e,t]of r??[])t.some(e=>i.has(e.id))&&(r.delete(e),o.push(e));let s=t=>{if(i.has(t.id)){let n=this.routesById[t.routeId],r={...t,invalid:!0,...(e?.forcePending||t.status===`error`||t.status===`notFound`)&&_t(n)?{status:`pending`,error:void 0}:void 0};return t._flight=void 0,r}return t};this._committed=t.map(s);for(let[t,n]of this._cache)i.has(t)&&(n.invalid=!0,e?.forcePending&&(n.status=`pending`));for(let e of i){let t=this._flights?.get(e);this._flights?.delete(e),t&&!t[2]&&o.push(t[1])}for(let e of o)e.abort();return this.shouldViewTransition=!1,this.load({sync:e?.sync})},this.resolveRedirect=e=>{let t=e.options,n=e.headers.get(`Location`)||t.href;if(!n){let e=this.buildLocation(t);n=(e.maskedLocation??e).publicHref||`/`}let r;if(k.test(n)||(r=O(n))&&!this.protocolAllowlist.has(r))throw Error(`Redirect blocked: unsafe protocol`);if(r===`http:`||r===`https:`){let e=new URL(n);e.pathname.startsWith(`//`)?n=e.href:ht(e,this.origin)||(n=gt(e),r=void 0)}return r&&(t.reloadDocument=!0),t.href=n,e.headers.set(`Location`,n),e},this.clearCache=e=>{let t=this._cache,n=this._preloads,r=e?.filter,i=[],a=[];for(let[e,n]of t)(!r||r(n))&&(a.push(e),i.push(n));let o=[];for(let[e,t]of n??[])(!r||t.some(r))&&(o.push(e),i.push(...t));for(let e of a)t.delete(e);for(let e of o)n.delete(e);for(let e of i){let t=e._flight;e._flight=void 0,t&&!--t[2]&&(this._flights?.get(e.id)===t&&this._flights.delete(e.id),o.push(t[1]))}for(let e of o)e.abort()},this.loadRouteChunk=H,this.preloadRoute=e=>gn(this,e),this.matchRoute=(e,t)=>{let n={...e,to:e.to?te(e.from||``,e.to,this.options.trailingSlash,this.resolvePathCache):void 0,params:e.params||{},leaveParams:!0},r=this.buildLocation(n),i=this.stores.status.get()===`pending`;if(t?.pending&&!i)return!1;let a=t?.pending??!i?this.latestLocation:this.stores.resolvedLocation.get()||this.stores.location.get(),o=Be(r.pathname,t?.caseSensitive??!1,t?.fuzzy??!1,a.pathname,this.processedTree);return!o||e.params&&!S(o.rawParams,e.params,!0)?!1:t?.includeSearch??!0?S(a.search,r.search,!0)?o.rawParams:!1:o.rawParams},this.getStoreConfig=t,e.pathParamsAllowedCharacters?.length&&(this.pathParamsDecoder=ne(e.pathParamsAllowedCharacters)),this.update({defaultPreloadDelay:50,defaultPendingMs:1e3,defaultPendingMinMs:500,context:void 0,...e,caseSensitive:e.caseSensitive??!1,notFoundMode:e.notFoundMode??`fuzzy`,stringifySearch:e.stringifySearch??Ee,parseSearch:e.parseSearch??Te,protocolAllowlist:e.protocolAllowlist??D}),self.__TSR_ROUTER__=this}isShell(){return!!this.options.isShell}get state(){return this.stores.__store.get()}setRoutes(e){Object.assign(this,e),this.lightweightCache=new WeakMap,this.staticLocations=new WeakMap;let t=this.options.notFoundRoute;t&&(t.init(99999999999),this.routesById[t.id]!==t&&(t._interpolation=Ie(!1,t,0)),this.routesById[t.id]=t)}matchRoutesInternal(e,t){let[n,r,i]=this.getMatchedRoutes(e.pathname),a=n,o=!1;(i?i.path!==`/`&&r[`**`]:L(e.pathname))&&(this.options.notFoundRoute?a=[...a,this.options.notFoundRoute]:o=!0);let s=o?Mt(this.options.notFoundMode,a):void 0,c=Array(a.length),l=this._committed,u=(e,t)=>{let n=l[t];return n?.routeId===e.id?n:e===this.options.notFoundRoute?l.find(t=>t.routeId===e.id):void 0},d;for(let n=0;n<a.length;n++){let i=a[n],o=c[n-1],l,f,p;{let n=o?.search??e.search,r=o?._strictSearch??void 0;try{let e=Et(i.options.validateSearch,{...n})??void 0;l={...n,...e},f={...r,...e}}catch(e){let r=e;if(e instanceof wt||(r=new wt(e.message,{cause:e})),t?.throwOnError)throw r;l=n,f={},p=r}}let m=``,h=``;try{m=i.options.loaderDeps?.({search:l})??``,h=m&&JSON.stringify(m)||``}catch(e){if(t?.throwOnError)throw e;p??=e}let g=v(),_=i._interpolation?ae(i.fullPath,i._interpolation,r,this.pathParamsDecoder,g):i.fullPath,x=i.id+_+h,S=u(i,n),C=this._cache.get(x)??(S?.id===x?S:void 0);d=C?._strictParams??Object.assign(g,d);let w;if(!C)try{Nt(i,d)}catch(e){if(w=se(e)||je(e)?e:new Tt(e.message,{cause:e}),t?.throwOnError)throw w}let T=S?`stay`:`enter`,E;if(C)E={...C,cause:T,search:y(S?S.search:C.search,l),_strictSearch:f,searchError:p};else{let e=_t(i)?`pending`:`success`;E={id:x,ssr:i.options.ssr,index:n,routeId:i.id,params:S?.params??d,_strictParams:d,pathname:_,updatedAt:Date.now(),search:S?y(S.search,l):l,_strictSearch:f,searchError:p,status:e,isFetching:!1,error:void 0,paramsError:w,context:{},abortController:t?._controller??new AbortController,cause:T,loaderDeps:S?b(S.loaderDeps,m):m,invalid:!1,preload:!1,staticData:i.options.staticData||{},fullPath:i.fullPath}}let D=s===i.id;E._notFound&&!D&&(E.error=void 0),E._notFound=D,c[n]=E}for(let e=0;e<c.length;e++){let n=c[e];n.params=n.cause===`stay`?y(n.params,d):d,t?._controller&&(n.context={})}return c}matchRoutesLightweight(e){let t=m(this.stores.ids.get()),n=t?this.stores.byRoute.get(t).get():void 0,r=n?.id,i=this.lightweightCache.get(e);if(i&&i[0]===r)return i[1];let[a,o]=this.getMatchedRoutes(e.pathname),s=m(a),c={...e.search};for(let e of a)try{Object.assign(c,Et(e.options.validateSearch,c))}catch{}let l=n&&n.routeId===s.id&&n.pathname===e.pathname,u;if(l)u=n.params;else{let e=o;for(let t of a)try{Nt(t,e)}catch{}u=e}let d=[a,s.fullPath,c,u];return this.lightweightCache.set(e,[r,d]),d}};async function Ct(e,t,{replace:n,ignoreBlocker:r}){if(!A(t,e.protocolAllowlist)){if(!r){let t=e.history._getBlockers();for(let r of t)if(r?.blockerFn&&await r.blockerFn({currentLocation:e.history.location,nextLocation:e.history.location,action:n?`REPLACE`:`PUSH`}))return}e.history._ignoreNextBeforeUnload?.(t),n?window.location.replace(t):window.location.href=t}}var wt=class extends Error{},Tt=class extends Error{};function Et(e,t){if(e==null)return{};if(`~standard`in e){let n=e[`~standard`].validate(t);if(n instanceof Promise)throw new wt(`Async validation not supported`);if(n.issues)throw new wt(JSON.stringify(n.issues,void 0,2),{cause:n});return n.value}return`parse`in e?e.parse(t):typeof e==`function`?e(t):{}}function Dt(e,t){if(e===void 0||e===!0)return t;let n=Object.create(null);return e===!1||e===null?n:typeof e==`function`?(Object.assign(n,t),Object.assign(n,e(n))):Object.assign(n,t,e)}function Ot(e,t){return typeof e==`function`?!0:!t||e===!1||e===null?!1:e===void 0||e===!0||t.some(t=>typeof t!=`string`&&!g.call(e,t[1]))}var kt=Object.freeze({});function At(e,t){let n=[];for(let r=0;r<e.length;r++){let i=e[r].options;`search`in i?i.search?.middlewares&&n.push(...i.search.middlewares):(i.preSearchFilters||i.postSearchFilters)&&n.push(({search:e,next:t})=>{let n=t(i.preSearchFilters?i.preSearchFilters.reduce((e,t)=>t(e),e):e);return i.postSearchFilters?i.postSearchFilters.reduce((e,t)=>t(e),n):n});let a=i.validateSearch;t&&a&&n.push(({search:e,next:t,meta:n})=>{let r=t(e);try{let e=Et(a,r);if(n&&e)for(let t in e)t in r||(n.defaulted||=new Map).set(t,e[t]);return{...r,...e}}catch{}return r})}return n}function jt(e,t,n){let r=(t,i,a)=>{if(t>=e.length){if(!n.search)return{};if(n.search===!0)return i;let e=h(n.search,i);return a&&(a.explicit=e),e}return e[t]({search:i,next:(e,n)=>{if(n){let n=a||{};return{search:r(t+1,e,n),meta:n}}return r(t+1,e,a)},meta:a})};return r(0,t)}function Mt(e,t){if(e!==`root`){let e;for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.options.notFoundComponent)return r.id;e||=r.children&&r.id}if(e)return e}return ke}function Nt(e,t){let n=e.options.params?.parse??e.options.parseParams;n&&Object.assign(t,n(t))}function Pt(e,t){return e.options[t]?.preload?.()}function Ft(e,t){let n=Pt(e,`component`),r=Pt(e,`pendingComponent`);return t&&(r?r=r.then(t):t()),n&&r?Promise.all([n,r]).then(()=>{}):n??r}function H(e,t,n){let r=()=>t===!1?void 0:t?Pt(e,t):Ft(e,n),i=e._lazy;if(i)return i===!0?r():i.then(r);if(!e.lazyFn)return r();let a=e.lazyFn().then(t=>{{let{id:n,...r}=t.options;Object.assign(e.options,r),e._lazy=!0}},t=>{throw e._lazy=void 0,t});return e._lazy=a,a.then(r)}function It(e){let t=e.findIndex(e=>e.status!==`success`||e._notFound)+1;return t&&t<e.length?e.slice(0,t):e}function Lt(e,t,n){let r=e._tx;return t&&r?.[2]===n&&!r[3].some(e=>e.routeId===t)}var U=0,W=1,Rt=2,G=3,K=[4];function zt(e){return typeof e[0]==`number`}function q(e,t){return t.aborted?Promise.race([Promise.reject(t),e]):new Promise((n,r)=>{let i=()=>r(t);t.addEventListener(`abort`,i,{once:!0}),Promise.resolve(e).then(n,r).then(()=>t.removeEventListener(`abort`,i))})}function J(e,t){return e.routesById[t.routeId]}function Bt(e,t,n){return je(e)?[G,e]:se(e)?(e.routeId||=n,[Rt,e]):t?(typeof e?.then==`function`&&(e=Error(`A Promise was thrown`,{cause:e})),[W,e]):[U,e]}function Vt(e,t){let n=Bt(t,!0,e.id);if(n[0]!==W)return n;try{e.options.onError?.(n[1])}catch(t){n=Bt(t,!0,e.id)}return n}function Ht(e,t,n,r,i){return i[0].signal.aborted?K:tn(e,t,n,Vt(n,r),i)}async function Ut(e,t,n,r,i,a){let[o,s]=t,c=n[0].signal,l=!!n[3];for(let i=n[6]??0;i<r;i++){let r=s[i],u=J(e,r);r.abortController=n[0];let d=s[i-1]?.context??e.options.context??{},f={params:r.params,location:o,navigate:t=>e.navigate({...t,_fromLocation:o}),buildLocation:e.buildLocation,cause:l?`preload`:r.cause,abortController:n[0],preload:l,matches:s,routeId:u.id};try{let e=r._ctx||=u.options.context?u.options.context({...f,deps:r.loaderDeps,context:d})||{}:void 0;r.context={...d,...e}}catch(a){return Y(e,r),[i,Ht(e,t,u,a,n)]}if(c.aborted)return[i,K];let p=r.paramsError??r.searchError;if(p!==void 0)return Y(e,r),[i,Ht(e,t,u,p,n)];let m=u.options.beforeLoad;if(!m)continue;let h=r.status;i>=a&&(r.status=`pending`,n[7]?.());try{Kt(e,r,`beforeLoad`,n[0]);let a=m({...f,search:r.search,context:r.context,...e.options.additionalContext}),o=await(typeof a?.then==`function`?q(a,c):a);if(c.aborted)return[i,K];let s=tn(e,t,u,Bt(o,!1,u.id),n);if(s[0]!==U)return Y(e,r),[i,s];r.context={...r.context,...o}}catch(a){return Y(e,r),[i,Ht(e,t,u,a,n)]}finally{r.status=h,Kt(e,r,!1,n[0])}}i()}function Wt(e,t,n){if(!(!n||--n[2])){if(e._flights?.get(t.id)===n){let n=e._tx;if(n&&!n[0].signal.aborted&&!n[3].includes(t)&&n[3].some(e=>e.id===t.id)&&n[3].some(e=>e.isFetching===`beforeLoad`))return;e._flights.delete(t.id)}return n[1]}}function Y(e,t){let n=t._flight;t._flight=void 0,Wt(e,t,n)?.abort()}function X(e,t,n,r){let i=[];for(let a of t)if(!n?.includes(a)){let t=a._flight;if(a._flight=void 0,r&&t?.[2]===1&&e._flights?.get(a.id)===t&&n?.some(e=>e.id===a.id))t[2]=0;else{let n=Wt(e,a,t);n&&i.push(n)}}for(let e of i)e.abort()}function Gt(e){for(let t of e){let e=t._flight;e&&e[2]++}}function Kt(e,t,n,r){if(t.isFetching=n,r&&e._tx?.[0]!==r)return;let i=e.stores.byRoute.get(t.routeId),a=i?.get();a?.id===t.id&&i.set({...a,isFetching:n})}function qt(e,t,n,r,i,a,o){let s=t[0];return{params:n.params,location:s,navigate:t=>e.navigate({...t,_fromLocation:s}),cause:o?`preload`:n.cause,abortController:i,preload:o,deps:n.loaderDeps,parentMatchPromise:a,context:n.context,route:r,...e.options.additionalContext}}async function Jt(e,t,n,r,i,a,o){let s=o[0],c=s.signal;if(c.aborted)return K;if(!i)return[U,void 0];let l=n._flight;Kt(e,n,`loader`,s);try{if(!l){let s=new AbortController;l=[Promise.resolve().then(()=>i(qt(e,t,n,r,s,a,!!o[3]))).then(e=>Bt(e,!1,r.id),e=>Bt(e,!0,r.id)).then(t=>(t[0]!==U&&e._flights?.get(n.id)===l&&(e._flights.delete(n.id),l[2]||s.abort()),t[0]===W&&l[2]?Vt(r,t[1]):t)),s,1],(e._flights??=new Map).set(n.id,l)}return n._flight=l,n.abortController=l[1],tn(e,t,r,await q(l[0],c),o)}catch(t){if(t!==c||!c.aborted)throw t;return Y(e,n),K}finally{Kt(e,n,!1,s)}}function Yt(e,t,n){t[0]!==G&&(e.status=`success`,e.error=void 0,t[0]===U?(e.loaderData=t[1],e.invalid=!1,e.updatedAt=Date.now(),e.preload=n):e.invalid=!0)}function Xt(e,t,n){let r=e._cache.get(t.id);if(r!==n||e._committed.some(e=>e.id===t.id&&e._flight===t._flight))return;let i={...t,_notFound:void 0,context:{}};i._flight&&i._flight[2]++,e._cache.set(t.id,i),r&&Y(e,r)}function Zt(e,t){return t[0]===W||t[0]===Rt?{...e,status:t[0]===W?`error`:`notFound`,error:t[1],_flight:void 0}:e}function Qt(e,t,n,r,i,a,o){let s=t[1][n],c=J(e,s),l=!!a[3],u=e._cache.get(s.id),d,f=!1,p;try{if(s.status===`success`&&(d=c.options.shouldReload,typeof d==`function`&&(d=d(qt(e,t,s,c,a[0],i,l))),a[0].signal.aborted&&(p=K)),!p){if(s.status!==`success`)f=!0;else{let t=l||s.preload?c.options.preloadStaleTime??e.options.defaultPreloadStaleTime??3e4:c.options.staleTime??e.options.defaultStaleTime??0;f=!!(s.invalid||d||d===void 0&&Date.now()-s.updatedAt>=t&&(a[5]||s.cause===`enter`||a[2].some(e=>e.routeId===s.routeId&&e.id!==s.id)))}}}catch(n){s.invalid=!0,Y(e,s),p=Ht(e,t,c,n,a)}let m=c.options.loader,h=typeof m==`function`,g=h?m:m?.handler,_=!l||c.options.preload!==!1,v=_&&m?e._flights?.get(s.id):void 0;v===s._flight||p?v=void 0:v&&!f&&!l&&d===void 0?f=!0:f||(v=void 0);let y=!(!m||!f||s.status!==`success`||l||a[4]||((h?void 0:m.staleReloadMode)??e.options.defaultStaleReloadMode)===`blocking`),b=f&&_,x=b&&!y&&(s.status!==`success`||!!m),S=n>=o?a[7]:void 0,C=c.lazyFn&&c._lazy!==!0?S:void 0;if(b&&!m&&(s.invalid=!1,s.updatedAt=Date.now()),v&&v[2]++,x){let t=s._flight;s._flight=v,Wt(e,s,t)?.abort(),n>=o&&(s.status=`pending`),S?.()}b||(s.isFetching=!1);let w=!p&&x?Jt(e,t,s,c,g,i,a).then(t=>(Yt(s,t,l),t[0]===U&&(m&&!a[0].signal.aborted&&Xt(e,s,u),n>=o&&(s.status=`pending`)),t)):Promise.resolve(p??[U,s.loaderData]),T=(async()=>{try{let e=H(c,void 0,C);e&&await q(e,a[0].signal)}catch(r){if(!t[1].some((e,t)=>t<=n&&(e.status===`error`||e.status===`notFound`||e._notFound)))return[n,Ht(e,t,c,r,a)]}let r=await w;x&&r[0]===U&&s.status===`pending`&&!a[0].signal.aborted&&(s.status=`success`,S?.())})();if(r.push([n,w,T]),!y)return w.then(e=>Zt(s,e));let E={...s,status:`pending`,preload:!1,_flight:v};s.invalid=!1,s.isFetching=`loader`;let D=Jt(e,t,E,c,g,i,a).then(e=>(s.isFetching=!1,Yt(E,e,!1),e));return(t[2]??=[]).push([n,D,T,E]),D.then(e=>Zt(E,e))}async function $t(e,t,n,r,i=0){let a=n?.[1][1],o=a?.routeId?t.findIndex(e=>e.routeId===a.routeId):n?.[0]??t.length-1;o<0&&(o=0);for(let n=o;n>=0;n--){let i=J(e,t[n]);try{let e=H(i,!1);e&&await q(e,r)}catch(e){if(e===r&&r.aborted)throw e}if(i.options.notFoundComponent)return n}return a?.routeId?o:i}function Z(e,t){t[2]&&=(X(e,t[2].map(e=>e[3])),void 0)}async function en(e,t,n,r){let i;try{await Promise.all(e.map(e=>e[1].then(async t=>{let a=e[0];if(!(r&&a>=await r)){if(t[0]>=G)throw[a,t];!i&&t[0]!==U&&(i=[a,t],await Promise.all((n??[]).map(e=>{if(!(e[0]<=a))return e[1].then(t=>{if(t[0]===G)throw[e[0],t]})})))}})))}catch(e){return e}return t??i}function tn(e,t,n,r,i,a){for(;r[0]===G;){let o=r[1],s=o.options;try{if((s.href||o.headers.has(`Location`))&&(e.resolveRedirect(o),s.reloadDocument)||(s.reloadDocument?i[3]:i[1]>=20))return r;let n=e.buildLocation({...s,_fromLocation:t[0],_includeValidateSearch:!0}),a=n.maskedLocation??n;if(a.external){let t=o.clone();return t.options={...s},t.headers.set(`Location`,a.publicHref),e.resolveRedirect(t),i[3]?[G,t]:[G,t,a]}return[G,o,n]}catch(e){r=a?[W,e]:Vt(n,e),a=!0}}return r}async function nn(e,t,n,r,i,a){let o=t[1],s=await i,c=!1,l=o.findIndex(e=>e._notFound),u=t=>t[1][0]===Rt?$t(e,o,t,r.signal):t[0],d=l<0?o.length:l;if((s?.[1][0]??0)>=G)d=0;else if(s){d=s[2]??=await u(s);for(let e of n){if(e[0]>=d)break;let t=await e[1];if(t[0]!==U&&t[0]<G&&!(`loaderData`in o[e[0]])){s=[e[0],t],d=s[2]=await u(s);break}}}for(let e of n){if(e[0]>=d)break;let t=await e[2];if(t){s=t;break}}if((s?.[1][0]??0)>=G){let n=s[1];if(n[0]!==G||n[1].options.reloadDocument||n[2])return Z(e,t),n;c=!0,s=[0,[W,Error(`Too many redirects`)]]}let f=s?s[2]??await u(s):l;if(f>=0){let i=s?.[1],l=i?.[0],u=o[f],d=i?.[1],p=()=>{i&&(u._notFound=void 0,l===W?u.status=`error`:(d.routeId=u.routeId,u.routeId===e.routeTree.id?(u.status=`success`,u._notFound=!0):u.status=`notFound`),u.error=d,u.isFetching=!1)};p(),i||a?.();let m=J(e,u);try{await q(i?Promise.resolve().then(()=>H(m,l===W?`errorComponent`:`notFoundComponent`)):Promise.all([H(m),H(m,`notFoundComponent`)]),r.signal)}catch(n){if(n===r.signal&&r.signal.aborted)return Z(e,t),K}i?c&&(r.abort(),await Promise.all([...n.map(e=>e[1]),...n.map(e=>e[2]),...(t[2]??[]).map(e=>e[1])]),Z(e,t),X(e,o),p()):u.status=`success`}return t}async function rn(e,t,n,r=0,i=t[1].length){let a=t[1];for(let t=r;t<i;t++){let r=a[t],i=J(e,r).options;if(i.head||i.scripts)try{let t={ssr:e.options.ssr,matches:a,match:r,params:r.params,loaderData:r.loaderData},[o,s]=await q(Promise.all([i.head?.(t),i.scripts?.(t)]),n);r.meta=o?.meta,r.links=o?.links,r.headScripts=o?.scripts,r.styles=o?.styles,r.scripts=s}catch(e){if(e===n&&n.aborted)break;console.error(e)}if(r.status!==`success`||r._notFound)break}return t}async function an(e,t,n,r){let i=[t,n],a=r[0].signal,o;try{let t=e.stores.matches.get(),s=n.findIndex(e=>e._notFound);if(e.options.notFoundMode!==`root`&&s>=0){let t=await $t(e,n,void 0,a,s);n[s]._notFound=void 0,n[t]._notFound=!0,s=t}let c=s<0?n.length:s+1,l=0;for(;l<c&&l!==s;){let e=n[l],i=r[2][l],a=t[l];if(i?.id!==e.id||i.status!==`success`||e.preload||a?.id!==e.id||a.status!==`success`||(l++,i._notFound||a._notFound))break}let u=[],d=r[6]??0,f=d?Promise.resolve(n[d-1]):void 0,p=()=>{for(let t=d;t<c&&!a.aborted;t++)f=Qt(e,i,t,u,f,r,l)},m=await Ut(e,i,r,c,p,l);if(m){if(r[4]=!0,c=m[0],m[1][0]===Rt){let t=await $t(e,n,m,a);m[2]=t,c=Math.min(c,t+1)}else m[1][0]>=G&&(c=0);p()}if(!a.aborted&&!r[3]){let t=[];for(let[n,r]of e._flights??[])r[2]||(e._flights.delete(n),t.push(r[1]));for(let e of t)e.abort()}let h=nn(e,i,u,r[0],en(u,m,i[2]),r[7]);i[2]?.length&&(i[3]=en(i[2],void 0,void 0,h.then(e=>zt(e)?0:It(n).length,()=>0))),o=await h}catch(t){if(Z(e,i),t===a&&a.aborted)return K;throw t}return zt(o)?o:rn(e,o,a,r[6]===n.length?r[6]:0)}function on(e,t){if(e._tx!==t)return;let n=t[3],r=e.stores.matches.get(),i=e._pending;for(let a=0;a<n.length;a++){let o=n[a],s=o.status===`success`&&!o._notFound,c=r[a]?.id===o.id&&r[a]?.status===`pending`;if(s&&!c)continue;let l=J(e,o),u=s||o.invalid?0:l.options.pendingMs??e.options.defaultPendingMs,d=l.options.pendingComponent??e.options.defaultPendingComponent;if(!d||typeof u!=`number`||u===1/0){i&&(i[0]=t,i[2]=0,i[4]=!0);return}let f=l.options.pendingMinMs??e.options.defaultPendingMinMs??0,p=!1;if(i?.[1]===o.id?(p=i[0]!==t,i[0]=t):(clearTimeout(i?.[3]),e._pending=i=void 0),i||(e._pending=i=[t,o.id,c?Date.now()+f:t[4]+u,void 0,c||void 0,d]),i[4]&&!p&&i[5]===d)return;if(i[5]=d,!i[4]){clearTimeout(i[3]);let n=i[2]-Date.now();if(n>0){i[3]=setTimeout(()=>on(e,t),n);return}i[2]=0}let m=n.map(e=>({...e,_flight:void 0}));m[a].status=`pending`;let h=i[4]=e.startTransition(()=>e.stores.setMatches(m),m).then(t=>(t&&e._pending===i&&i[4]===h&&!i[2]&&(i[2]=Date.now()+f),t));return}}function sn(e,t){let n=e._pending;e._tx!==t&&e._tx?.[3].some(e=>e.id===n?.[1])||(clearTimeout(n?.[3]),e._pending=void 0)}async function cn(e,t){let n=e._pending;if(!n)return;clearTimeout(n[3]);let r=n[2]-Date.now();if(!n[4]||r<=0||!It(t[3]).some(e=>e.id===n[1]))return;let i;try{await q(new Promise(e=>{i=setTimeout(e,r)}),t[0].signal)}catch{}clearTimeout(i)}function ln(e,t){e._committed=t,e.stores.setMatches(t)}function un(e,t,n,r){let i=e._committed,a=e._lifecycleEnd,o=e._cache;for(let e of n)e.preload=!1,r&&(e._assetEnd=void 0);let s=It(n).length,c=new Map;{let t=Date.now(),r=new Set;for(let e=0;e<n.length;e++){let t=n[e];(e<s||t.status===`success`)&&r.add(t.id)}for(let n of[...i,...o.values()]){if(n.status!==`success`||r.has(n.id))continue;let i=J(e,n);!i.options.loader||t-n.updatedAt>=(n.preload?i.options.preloadGcTime??e.options.defaultPreloadGcTime??3e5:i.options.gcTime??e.options.defaultGcTime??3e5)||c.set(n.id,o.get(n.id)===n?n:{...n,_flight:void 0,isFetching:!1,context:{}})}}t[3]=[],e._cache=c;let l=e._lifecycleEnd=bt(n);ln(e,n),X(e,[...o.values(),...i].filter(e=>e._flight&&c.get(e.id)!==e),n),xt(e,i,n,a,l,t)}async function dn(e,t){let n=e._tx;for(;n&&n!==t;)t=n,await n[5],n=e._tx}function fn(e,t,n){let r=n[1].options,i=n[2];if(!i)return e.navigate({...r,replace:!0,ignoreBlocker:!0});if(r.reloadDocument)return e.navigate({href:(i.maskedLocation??i).publicHref,reloadDocument:!0,replace:!0,ignoreBlocker:!0});i._redirects=t[1]+1,e._pendingLocation=i;let a=e.commitLocation({...i,viewTransition:r.viewTransition,replace:!0,resetScroll:r.resetScroll,hashScrollIntoView:r.hashScrollIntoView,ignoreBlocker:!0});return queueMicrotask(()=>{e._pendingLocation===i&&(e._pendingLocation=void 0)}),a}async function pn(e,t,n,r,i){let a=n.map(e=>({...e}));Gt(a);for(let t of r)Y(e,a[t[0]]),a[t[0]]=t[3];let o=[t[2],a],s;try{s=await nn(e,o,r,t[0],i)}catch(t){throw X(e,a),t}if(zt(s))X(e,a),s[0]===G&&e._tx===t&&e._committed===n&&await fn(e,t,s);else if(await rn(e,s,t[0].signal),e._tx!==t||e._committed!==n)X(e,a);else{for(let t of a){let n=e._cache.get(t.id);n?._flight&&n._flight===t._flight&&(e._cache.delete(t.id),Y(e,n))}ln(e,a),X(e,n,a)}}async function mn(e,t,n,r,i,a){let o=await an(e,t[2],t[3],[t[0],t[1],e._committed,void 0,i,n,a,r]);if(zt(o)){let n=o[0]===G&&e._tx===t;if((!n||o[1].options.reloadDocument)&&sn(e,t),X(e,t[3]),t[3]=[],!n)return;if(e._tx!==t){sn(e,t);return}await fn(e,t,o);return}let s=o[1];if(e._tx===t&&await cn(e,t),e._tx!==t){sn(e,t),X(e,s),Z(e,o);return}let c=t[2],l=vt(c,e.stores.resolvedLocation.get()),u=o[2];await e.startViewTransition(async()=>{if(e._tx===t&&await cn(e,t),e._tx!==t){sn(e,t),X(e,s),Z(e,o);return}let n=await e.startTransition(()=>{sn(e,t),un(e,t,s,a),e._tx===t&&(e.emit({type:`onLoad`,...l}),e._tx===t&&e.emit({type:`onBeforeRouteMount`,...l}))},s);e._tx===t?(u?.length&&pn(e,t,s,u,o[3]).catch(console.error),e.batch(()=>{e.stores.resolvedLocation.set(c),e.stores.status.set(`idle`),e._tx===t&&e.emit({type:`onResolved`,...l}),n&&e._tx===t&&e.emit({type:`onRendered`,...l})}),e._tx===t&&(e._commitPromise?.resolve(),e._commitPromise=void 0)):Z(e,o)})}async function hn(e,t){let n=e._tx,r=e.stores.resolvedLocation.get(),i=r??e.stores.location.get(),a=e.latestLocation,o=e._pendingLocation,s=o?.href===a.href?o._redirects??0:0,c=e._handoff,l=c?.[0](),u=new AbortController,d=e._preflight;if(e._preflight=u,l||c?.[1](),d?.abort(),!u.signal.aborted){let t=vt(a,r);e.emit({type:`onBeforeNavigate`,...t}),u.signal.aborted||e.emit({type:`onBeforeLoad`,...t})}if(u.signal.aborted){await dn(e,n);return}let f=i.href===a.href,p=u,m=e.matchRoutes(a,{_controller:u});Gt(m);let h=l?c[1](m):void 0;if(h?p=l:l?.abort(),u.signal.aborted){X(e,m),await dn(e,n);return}e._preflight=void 0;let g,_=()=>mn(e,y,f,()=>on(e,y),t?.sync,h),v=t?.sync?new Promise(e=>g=e):Promise.resolve().then(_),y=[p,s,a,m,Date.now(),v.then(()=>dn(e,y))];if(e._tx=y,n){for(let t of e.stores.matches.get()){if(e._tx!==y)break;t.isFetching&&Kt(e,t,!1)}n[0].abort(),X(e,n[3],y[3],!0)}e._tx===y?(e.batch(()=>{e.stores.status.set(`pending`),e.stores.location.set(a)}),(h||!e._committed.length&&m[0]?.status!==`success`&&!m.some(e=>e._notFound))&&on(e,y),g?.(_()),await y[5]):(X(e,y[3]),y[3]=[],g?.(),await dn(e,y))}async function gn(e,t){let n=e.buildLocation(t);for(let t=0;;t++){let r=e._committed,i=new AbortController,a,o,s;try{try{a=e.matchRoutes(n,{_controller:i}),Gt(a),o=(e._preloads??=new Map).set(i,a),s=await an(e,n,a,[i,t,r,!0])}finally{o&&(o=o.delete(i),X(e,a)),i.abort()}if(!zt(s))return s[1];if(!o||s.length<3)return;n=s[2]}catch(e){se(e)||console.error(e);return}}}var _n=`Error preloading route! ☝️`,vn=class{get to(){return this._to}get id(){return this._id}get path(){return this._path}get fullPath(){return this._fullPath}constructor(e){if(this.init=e=>{this.originalIndex=e,this._branch=void 0;let t=this.options,n=!t?.path&&!t?.id;this.parentRoute=this.options.getParentRoute?.(),n?this._path=ke:this.parentRoute||P();let r=n?ke:t?.path;r&&r!==`/`&&(r=I(r));let i=t?.id||r,a=n?ke:F((this.parentRoute.id===`__root__`?``:this.parentRoute.id)+`/`+(i??``));r===`__root__`&&(r=`/`);let o=a===`__root__`?`/`:r===void 0?this.parentRoute.fullPath:F(this.parentRoute.fullPath+`/`+r);this._path=r,this._id=a,this._fullPath=o,this._to=L(o)},this.addChildren=e=>this._addFileChildren(e),this._addFileChildren=e=>(Array.isArray(e)&&(this.children=e),typeof e==`object`&&e&&(this.children=Object.values(e)),this),this._addFileTypes=()=>this,this.updateLoader=e=>(Object.assign(this.options,e),this),this.update=e=>(Object.assign(this.options,e),this),this.lazy=e=>(this.lazyFn=e,this),this.redirect=e=>Ae({from:this.fullPath,...e}),this.options=e||{},this.isRoot=!e?.getParentRoute,e?.id&&e?.path)throw Error(`Route cannot have both an 'id' and a 'path' option.`)}},yn=class extends vn{constructor(e){super(e)}},bn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),xn=o(((e,t)=>{t.exports=bn()})),Sn=d.createContext(null);function Cn(e){return d.useContext(Sn)}function wn(e,t){let n=e.stores.location,r=new Set,i,a,o=n=>{Lt(e,t,n)||(i=n,r.forEach(e=>e()))};return[()=>i??n.get(),e=>(r.size||(i=n.get(),a=n.subscribe(o).unsubscribe),r.add(e),()=>{r.delete(e),r.size||(a(),i=void 0)})]}var Tn=d.createContext(void 0),En=d.createContext(void 0),Dn=o((e=>{var t=u();function n(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var r=typeof Object.is==`function`?Object.is:n,i=t.useState,a=t.useEffect,o=t.useLayoutEffect,s=t.useDebugValue;function c(e,t){var n=t(),r=i({inst:{value:n,getSnapshot:t}}),c=r[0].inst,u=r[1];return o(function(){c.value=n,c.getSnapshot=t,l(c)&&u({inst:c})},[e,n,t]),a(function(){return l(c)&&u({inst:c}),e(function(){l(c)&&u({inst:c})})},[e]),s(n),n}function l(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!r(e,n)}catch{return!0}}function d(e,t){return t()}var f=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?d:c;e.useSyncExternalStore=t.useSyncExternalStore===void 0?f:t.useSyncExternalStore})),On=o(((e,t)=>{t.exports=Dn()})),kn=o((e=>{var t=u(),n=On();function r(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var i=typeof Object.is==`function`?Object.is:r,a=n.useSyncExternalStore,o=t.useRef,s=t.useEffect,c=t.useMemo,l=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,r,u){var d=o(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=c(function(){function e(e){if(!a){if(a=!0,o=e,e=r(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return s=t}return s=e}if(t=s,i(o,e))return t;var n=r(e);return u!==void 0&&u(t,n)?(o=e,t):(o=e,s=n)}var a=!1,o,s,c=n===void 0?null:n;return[function(){return e(t())},c===null?void 0:function(){return e(c())}]},[t,n,r,u]);var p=a(e,d[0],d[1]);return s(function(){f.hasValue=!0,f.value=p},[p]),l(p),p}})),An=o(((e,t)=>{t.exports=kn()}))();function jn(e,t){return e===t}function Mn(e,t=e=>e,n){let r=n?.compare??jn,i=(0,d.useCallback)(t=>{let{unsubscribe:n}=e.subscribe(t);return n},[e]),a=(0,d.useCallback)(()=>e.get(),[e]);return(0,An.useSyncExternalStoreWithSelector)(i,a,a,t,r)}var Nn={};function Pn(e,t){let n=d.useRef();return r=>{let i=e?.select?e.select(r):r;return e?.structuralSharing??t.options.defaultStructuralSharing?n.current=b(n.current,i):i}}function Q(e){let t=Cn(),n=d.useContext(e.from?En:Tn),r=e.from??n,i=t.stores.getMatchStore(r),a=Pn(e,t),o=Mn(i,e=>e?a(e):Nn);if(o!==Nn)return o;(e.shouldThrow??!0)&&P()}function Fn(e){return Q({from:e.from,strict:e.strict,structuralSharing:e.structuralSharing,select:t=>e.select?e.select(t.loaderData):t.loaderData})}function In(e){let{select:t,...n}=e;return Q({...n,select:e=>t?t(e.loaderDeps):e.loaderDeps})}function Ln(e){return Q({from:e.from,shouldThrow:e.shouldThrow,structuralSharing:e.structuralSharing,strict:e.strict,select:t=>{let n=e.strict===!1?t.params:t._strictParams;return e.select?e.select(n):n}})}function Rn(e){return Q({from:e.from,strict:e.strict,shouldThrow:e.shouldThrow,structuralSharing:e.structuralSharing,select:t=>e.select?e.select(t.search):t.search})}function zn(e){let t=Cn();return d.useCallback(n=>t.navigate({...n,from:n.from??e?.from}),[e?.from,t])}function Bn(e){return Q({...e,select:t=>e.select?e.select(t.context):t.context})}var Vn=xn();function Hn(...e){let t=d.useRef(e),n=t.current;return e.forEach((e,t)=>{S(n[t],e,!1,!0)||(n[t]=e)}),t.current}function Un(e,t){e.preloadRoute(t).catch(e=>{console.warn(e),console.warn(_n)})}function Wn(e,t){let n=typeof e==`string`&&O(e);if(n)return t.has(n)?e:null}function Gn(e,t,n,r){let i=R(e.pathname,r),a=R(t.pathname,r);return(n?.exact?i!==a:!i.startsWith(a)||i.length!==a.length&&i[a.length]!==`/`)||(n?.includeSearch??!0)&&!S(e.search,t.search,!n?.exact,n?.explicitUndefined)?!1:!n?.includeHash||e.hash===t.hash}function Kn(e,t,n){let r=Cn(),i=d.useRef(null),a=d.useCallback(e=>{if(i.current=e,typeof t==`function`)return t(e);t&&(t.current=e)},[t]),{activeOptions:o,to:s,preload:c,preloadDelay:l,disabled:u,target:f,onClick:p,onBlur:m,onFocus:h,onMouseEnter:g,onMouseLeave:_,onTouchStart:v}=e,[y,b,x]=Hn(e.search,e.params,o),S=d.useContext(Tn),C=(r.stores._linkScopes??={})[S]??=wn(r,S),[w,T,E]=d.useMemo(()=>{let t=Wn(s,r.protocolAllowlist);if(t!==void 0){let n=[t??void 0];return[e,()=>n]}let n={...e},i,a,o,c=()=>{let e=C[0]();if(e!==i){n._fromLocation=e;let t=r.buildLocation(n),o=$n(t,r,u),s=u||o&&!O(o)?Gn(e,t,x,r.basepath):void 0;a&&a[0]===o&&a[1]===s||(a=[o,s]),i=e}return a};return[n,c,x?.includeHash&&(()=>{let e=c();return e[1]?o??=[e[0],!1]:e})]},[r,C,e.from,e.hash,e.href,s,y,b,e.state,e.mask,e.unsafeRelative,x,u]),[D,k]=d.useSyncExternalStore(C[1],T,E||T),A=k===void 0&&D,j=u||D===void 0,M=d.useRef(!1),N=e.reloadDocument||A||j?!1:c??r.options.defaultPreload,P=l??r.options.defaultPreloadDelay??0,F=d.useCallback(e=>{let t=e?.isIntersecting;t??N===`intent`?P?i.t??=setTimeout(()=>{i.t=void 0,Un(r,w)},P):Un(r,w):t===!1&&Qn(i)},[r,w,i,N,P]);d.useEffect(()=>{if(!N)return;N===`render`&&!M.current&&(M.current=!0,Un(r,w));let e=!0,t;return N===`viewport`&&i.current&&typeof IntersectionObserver==`function`&&(t=new IntersectionObserver(t=>{e&&F(t.pop())},{rootMargin:`100px`}),t.observe(i.current)),()=>{e=!1,t?.disconnect(),Qn(i)}},[r,w,N,F,i]);let I=Xn(e,n);if(I.ref=t?a:i,A)return I.href=A,I;let L=t=>{let n=f??t.currentTarget.getAttribute(`target`);j||t.metaKey||t.altKey||t.ctrlKey||t.shiftKey||t.defaultPrevented||n&&n!==`_self`||t.button!==0||(t.preventDefault(),Qn(i),r.navigate({...e,_fromLocation:w._fromLocation}))},ee=()=>{N===`intent`&&Un(r,w)},R=()=>{N===`intent`&&Qn(i)};return I.onClick=$(p,L),I.onBlur=$(m,R),I.onFocus=$(h,F),I.onMouseEnter=$(g,F),I.onMouseLeave=$(_,R),I.onTouchStart=$(v,ee),Zn(I,e,k,D,j,n)}var qn={},Jn={className:`active`},Yn=new Set([`to`,`params`,`search`,`hash`,`state`,`mask`,`from`,`unsafeRelative`,`reloadDocument`,`preload`,`preloadDelay`,`preloadIntentProximity`,`hashScrollIntoView`,`replace`,`startTransition`,`resetScroll`,`viewTransition`,`ignoreBlocker`,`activeProps`,`inactiveProps`,`activeOptions`,`_asChild`]);function Xn(e,t){let n={};for(let r in e)Yn.has(r)||r===`type`&&t!==void 0||r===`disabled`&&t===`a`||(n[r]=e[r]);return n}function Zn(e,t,n,r,i,a){let{activeProps:o,inactiveProps:s,className:c,style:l,target:u}=t,d=h(n?o:s,{})??(n?Jn:qn);Object.assign(e,d),e.href=r,a!==`a`&&(e.disabled=i),e.target=u;let f=d.style;(l||f)&&(e.style=l&&f?{...l,...f}:l||f);let p=d.className;return(c||p)&&(e.className=c?p?`${c} ${p}`:c:p),i&&(e.role=`link`,e[`aria-disabled`]=!0),n&&(e[`data-status`]=`active`,e[`aria-current`]=`page`),e}var Qn=e=>{clearTimeout(e.t),e.t=void 0},$=(e,t)=>e?n=>n.defaultPrevented||(e(n),n.defaultPrevented||t(n)):t;function $n(e,t,n){if(n)return;let r=e.maskedLocation??e,i=r.external?r.publicHref:t.history.createHref(r.publicHref)||`/`;if(!r.external&&i===r.publicHref||!A(i,t.protocolAllowlist))return i}var er=d.memo(d.forwardRef((e,t)=>{let n=e._asChild||`a`,r=Kn(e,t,n),i=typeof e.children==`function`?e.children({isActive:r[`data-status`]===`active`}):e.children;return d.createElement(n,r,i)}),tr);function tr(e,t){let n=0;for(let r in t)if(n++,e[r]!==t[r]&&(!Yn.has(r)||!S(e[r],t[r],!1,!0)))return!1;for(let t in e)n--;return n===0}var nr=class extends vn{constructor(e){super(e),this.useMatch=e=>Q({...e,from:this.id}),this.useRouteContext=e=>Bn({...e,from:this.id}),this.useSearch=e=>Rn({...e,from:this.id}),this.useParams=e=>Ln({...e,from:this.id}),this.useLoaderDeps=e=>In({...e,from:this.id}),this.useLoaderData=e=>Fn({...e,from:this.id}),this.useNavigate=()=>zn({from:this.fullPath}),this.Link=d.forwardRef((e,t)=>(0,Vn.jsx)(er,{ref:t,from:this.fullPath,...e}))}};function rr(e){return new nr(e)}var ir=class extends yn{constructor(e){super(e),this.useMatch=e=>Q({...e,from:this.id}),this.useRouteContext=e=>Bn({...e,from:this.id}),this.useSearch=e=>Rn({...e,from:this.id}),this.useParams=e=>Ln({...e,from:this.id}),this.useLoaderDeps=e=>In({...e,from:this.id}),this.useLoaderData=e=>Fn({...e,from:this.id}),this.useNavigate=()=>zn({from:this.fullPath}),this.Link=d.forwardRef((e,t)=>(0,Vn.jsx)(er,{ref:t,from:this.fullPath,...e}))}};function ar(e){return new ir(e)}function or(e){return e=>{let t=rr(e);return t.isRoot=!1,t}}function sr(e,t){let n,r,i,a=()=>(n||=(i=void 0,e().then(e=>{n=void 0,o.preload=void 0,r=e[t??`default`]}).catch(e=>{n=void 0,i=e})),n),o=function(e){if(i){if(C(i)&&typeof sessionStorage<`u`){let e=`tanstack_router_reload:${i.message}`;if(!sessionStorage.getItem(e))throw sessionStorage.setItem(e,`1`),window.location.reload(),new Promise(()=>{})}throw i}if(!r){if(f)f(a());else throw a()}return d.createElement(r,e)};return o.preload=a,o}var cr=`modulepreload`,lr=function(e,t){return new URL(e,t).href},ur={},dr=function(e){return e.pathname.endsWith(`.css`)},fr=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},pr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=lr(t,n);let r=s(t),i=dr(r);return fr(ur,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:cr,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},mr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='287%20297%20450%20452'%3e%3cpath%20d='M%20494.75%20307.37%20A%2020.0%2020.0%200%200%201%20529.25%20307.37%20L%20648.24%20509.99%20A%20158.0%20158.0%200%201%201%20375.76%20509.99%20Z'%20fill='%23dc1f3a'/%3e%3c/svg%3e`,hr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cpath%20fill='%23a9bacd'%20d='M125%2050c-4-32-24-50-62-50C29%200%203%2024%203%2064c0%2039%2024%2064%2064%2064%2032%200%2055-19%2058-50H87c-2%2011-8%2020-20%2020-21%200-24-16-24-33%200-23%208-35%2022-35%2013%200%2020%207%2022%2020z'%20/%3e%3c/svg%3e`,gr=`data:image/svg+xml,%3csvg%20viewBox='0%200%20128%20128'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%2300599c'%20d='M118.766%2095.82c.89-1.543%201.441-3.28%201.441-4.843V36.78c0-1.558-.55-3.297-1.441-4.84l-55.32%2031.94Zm0%200'/%3e%3cpath%20fill='%23004482'%20d='m68.36%20126.586%2046.933-27.094c1.352-.781%202.582-2.129%203.473-3.672l-55.32-31.94L8.12%2095.82c.89%201.543%202.121%202.89%203.473%203.672l46.933%2027.094c2.703%201.562%207.13%201.562%209.832%200Zm0%200'/%3e%3cpath%20fill='%23659ad2'%20d='M118.766%2031.941c-.891-1.546-2.121-2.894-3.473-3.671L68.359%201.172c-2.703-1.563-7.129-1.563-9.832%200L11.594%2028.27C8.89%2029.828%206.68%2033.66%206.68%2036.78v54.196c0%201.562.55%203.3%201.441%204.843L63.445%2063.88Zm0%200'/%3e%3cpath%20fill='%23fff'%20d='M63.445%2026.035c-20.867%200-37.843%2016.977-37.843%2037.844s16.976%2037.844%2037.843%2037.844c13.465%200%2026.024-7.247%2032.77-18.91L79.84%2073.335c-3.38%205.84-9.66%209.465-16.395%209.465-10.433%200-18.922-8.488-18.922-18.922%200-10.434%208.49-18.922%2018.922-18.922%206.73%200%2013.017%203.629%2016.39%209.465l16.38-9.477c-6.75-11.664-19.305-18.91-32.77-18.91zM92.88%2057.57v4.207h-4.207v4.203h4.207v4.207h4.203V65.98h4.203v-4.203h-4.203V57.57H92.88zm15.766%200v4.207h-4.204v4.203h4.204v4.207h4.207V65.98h4.203v-4.203h-4.203V57.57h-4.207z'/%3e%3c/svg%3e`,_r=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cg%20fill='%2300acd7'%20fill-rule='evenodd'%3e%3cpath%20d='M11.156%2054.829c-.243%200-.303-.122-.182-.303l1.273-1.637c.12-.182.424-.303.666-.303H34.55c.243%200%20.303.182.182.364l-1.03%201.576c-.121.181-.424.363-.606.363zM2.004%2060.404c-.242%200-.303-.12-.182-.303l1.273-1.636c.121-.182.424-.303.667-.303h27.636c.242%200%20.364.182.303.364l-.485%201.454c-.06.243-.303.364-.545.364zM16.67%2065.98c-.242%200-.302-.182-.181-.364l.848-1.515c.122-.182.364-.363.607-.363h12.12c.243%200%20.364.181.364.424l-.12%201.454c0%20.243-.243.425-.425.425zM79.58%2053.738c-3.819.97-6.425%201.697-10.182%202.666-.91.243-.97.303-1.758-.606-.909-1.03-1.576-1.697-2.848-2.303-3.819-1.878-7.516-1.333-10.97.91-4.121%202.666-6.242%206.605-6.182%2011.514.06%204.849%203.394%208.849%208.182%209.516%204.121.545%207.576-.91%2010.303-4%20.545-.667%201.03-1.394%201.636-2.243H56.064c-1.272%200-1.575-.788-1.151-1.818.788-1.879%202.242-5.03%203.09-6.606.183-.364.607-.97%201.516-.97h22.06c-.12%201.637-.12%203.273-.363%204.91-.667%204.363-2.303%208.363-4.97%2011.878-4.364%205.758-10.06%209.333-17.273%2010.303-5.939.788-11.454-.364-16.302-4-4.485-3.394-7.03-7.879-7.697-13.454-.788-6.606%201.151-12.546%205.151-17.758%204.303-5.636%2010-9.212%2016.97-10.485%205.697-1.03%2011.151-.363%2016.06%202.97%203.212%202.121%205.515%205.03%207.03%208.545.364.546.122.849-.606%201.03z'/%3e%3cpath%20d='M99.64%2087.253c-5.515-.122-10.546-1.697-14.788-5.334-3.576-3.09-5.818-7.03-6.545-11.697-1.091-6.848.787-12.909%204.909-18.302%204.424-5.819%209.757-8.849%2016.97-10.122%206.181-1.09%2012-.484%2017.272%203.091%204.788%203.273%207.757%207.697%208.545%2013.515%201.03%208.182-1.333%2014.849-6.97%2020.546-4%204.06-8.909%206.606-14.545%207.757-1.636.303-3.273.364-4.848.546zm14.424-24.485c-.06-.788-.06-1.394-.182-2-1.09-6-6.606-9.394-12.363-8.06-5.637%201.272-9.273%204.848-10.606%2010.545-1.091%204.727%201.212%209.515%205.575%2011.454%203.334%201.455%206.667%201.273%209.879-.363%204.788-2.485%207.394-6.364%207.697-11.576z'%20fill-rule='nonzero'/%3e%3c/g%3e%3c/svg%3e`,vr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cpath%20fill='%230074BD'%20d='M47.617%2098.12s-4.767%202.774%203.397%203.71c9.892%201.13%2014.947.968%2025.845-1.092%200%200%202.871%201.795%206.873%203.351-24.439%2010.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348%203.959%202.823%204.805c10.567%201.091%2018.91%201.18%2033.354-1.6%200%200%201.993%202.025%205.132%203.131-29.542%208.64-62.446.68-41.309-6.336z'/%3e%3cpath%20fill='%23EA2D2E'%20d='M69.802%2061.271c6.025%206.935-1.58%2013.17-1.58%2013.17s15.289-7.891%208.269-17.777c-6.559-9.215-11.587-13.792%2015.635-29.58%200%20.001-42.731%2010.67-22.324%2034.187z'/%3e%3cpath%20fill='%230074BD'%20d='M102.123%20108.229s3.529%202.91-3.888%205.159c-14.102%204.272-58.706%205.56-71.094.171-4.451-1.938%203.899-4.625%206.526-5.192%202.739-.593%204.303-.485%204.303-.485-4.953-3.487-32.013%206.85-13.743%209.815%2049.821%208.076%2090.817-3.637%2077.896-9.468zM49.912%2070.294s-22.686%205.389-8.033%207.348c6.188.828%2018.518.638%2030.011-.326%209.39-.789%2018.813-2.474%2018.813-2.474s-3.308%201.419-5.704%203.053c-23.042%206.061-67.544%203.238-54.731-2.958%2010.832-5.239%2019.644-4.643%2019.644-4.643zm40.697%2022.747c23.421-12.167%2012.591-23.86%205.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079%202-1.543c14.953-5.255%2026.451%2015.503-4.823%2023.725%200-.002.359-.327.468-.617z'/%3e%3cpath%20fill='%23EA2D2E'%20d='M76.491%201.587S89.459%2014.563%2064.188%2034.51c-20.266%2016.006-4.621%2025.13-.007%2035.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041%2028.42%2081.722%2022.195%2076.491%201.587z'/%3e%3cpath%20fill='%230074BD'%20d='M52.214%20126.021c22.476%201.437%2057-.8%2057.817-11.436%200%200-1.571%204.032-18.577%207.231-19.186%203.612-42.854%203.191-56.887.874%200%20.001%202.875%202.381%2017.647%203.331z'/%3e%3c/svg%3e`,yr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='500.003'%20x2='-.097'%20y1='579.106'%20y2='1079.206'%20gradientTransform='translate(15.534%20-96.774)%20scale(.1939)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='.003'%20stop-color='%23e44857'/%3e%3cstop%20offset='.469'%20stop-color='%23c711e1'/%3e%3cstop%20offset='1'%20stop-color='%237f52ff'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='url(%23a)'%20d='M112.484%20112.484H15.516V15.516h96.968L64%2064Zm0%200'/%3e%3c/svg%3e`,br=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cpath%20fill='url(%23a)'%20d='M66.958.825a6.07%206.07%200%200%200-6.035%200L11.103%2029.76c-1.895%201.072-2.96%203.095-2.96%205.24v57.988c0%202.143%201.183%204.167%202.958%205.24l49.82%2028.934a6.07%206.07%200%200%200%206.036%200l49.82-28.935c1.894-1.072%202.958-3.096%202.958-5.24V35c0-2.144-1.183-4.167-2.958-5.24z'/%3e%3cpath%20fill='url(%23b)'%20d='M116.897%2029.76%2066.841.825A8.161%208.161%200%200%200%2065.302.23L9.21%2096.798a6.251%206.251%200%200%200%201.657%201.43l50.057%2028.934c1.42.833%203.076%201.072%204.615.595l52.66-96.925a3.702%203.702%200%200%200-1.302-1.072z'/%3e%3cpath%20fill='url(%23c)'%20d='M116.898%2098.225c1.42-.833%202.485-2.262%202.958-3.81L65.066.108c-1.42-.238-2.959-.119-4.26.715L11.104%2029.639l53.606%2098.355c.71-.12%201.54-.358%202.25-.715z'/%3e%3cdefs%3e%3clinearGradient%20id='a'%20x1='34.513'%20x2='27.157'%20y1='15.535'%20y2='30.448'%20gradientTransform='translate(-129.242%20-73.715)%20scale(6.18523)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%233F873F'/%3e%3cstop%20offset='.33'%20stop-color='%233F8B3D'/%3e%3cstop%20offset='.637'%20stop-color='%233E9638'/%3e%3cstop%20offset='.934'%20stop-color='%233DA92E'/%3e%3cstop%20offset='1'%20stop-color='%233DAE2B'/%3e%3c/linearGradient%3e%3clinearGradient%20id='b'%20x1='30.009'%20x2='50.533'%20y1='23.359'%20y2='8.288'%20gradientTransform='translate(-129.242%20-73.715)%20scale(6.18523)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='.138'%20stop-color='%233F873F'/%3e%3cstop%20offset='.402'%20stop-color='%2352A044'/%3e%3cstop%20offset='.713'%20stop-color='%2364B749'/%3e%3cstop%20offset='.908'%20stop-color='%236ABF4B'/%3e%3c/linearGradient%3e%3clinearGradient%20id='c'%20x1='21.917'%20x2='40.555'%20y1='22.261'%20y2='22.261'%20gradientTransform='translate(-129.242%20-73.715)%20scale(6.18523)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='.092'%20stop-color='%236ABF4B'/%3e%3cstop%20offset='.287'%20stop-color='%2364B749'/%3e%3cstop%20offset='.598'%20stop-color='%2352A044'/%3e%3cstop%20offset='.862'%20stop-color='%233F873F'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e`,xr=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3clinearGradient%20id='python-original-a'%20gradientUnits='userSpaceOnUse'%20x1='70.252'%20y1='1237.476'%20x2='170.659'%20y2='1151.089'%20gradientTransform='matrix(.563%200%200%20-.568%20-29.215%20707.817)'%3e%3cstop%20offset='0'%20stop-color='%235A9FD4'/%3e%3cstop%20offset='1'%20stop-color='%23306998'/%3e%3c/linearGradient%3e%3clinearGradient%20id='python-original-b'%20gradientUnits='userSpaceOnUse'%20x1='209.474'%20y1='1098.811'%20x2='173.62'%20y2='1149.537'%20gradientTransform='matrix(.563%200%200%20-.568%20-29.215%20707.817)'%3e%3cstop%20offset='0'%20stop-color='%23FFD43B'/%3e%3cstop%20offset='1'%20stop-color='%23FFE873'/%3e%3c/linearGradient%3e%3cpath%20fill='url(%23python-original-a)'%20d='M63.391%201.988c-4.222.02-8.252.379-11.8%201.007-10.45%201.846-12.346%205.71-12.346%2012.837v9.411h24.693v3.137H29.977c-7.176%200-13.46%204.313-15.426%2012.521-2.268%209.405-2.368%2015.275%200%2025.096%201.755%207.311%205.947%2012.519%2013.124%2012.519h8.491V67.234c0-8.151%207.051-15.34%2015.426-15.34h24.665c6.866%200%2012.346-5.654%2012.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037%209.557c2.55%200%204.634%202.117%204.634%204.721%200%202.593-2.083%204.69-4.634%204.69-2.56%200-4.633-2.097-4.633-4.69-.001-2.604%202.073-4.721%204.633-4.721z'%20transform='translate(0%2010.26)'/%3e%3cpath%20fill='url(%23python-original-b)'%20d='M91.682%2028.38v10.966c0%208.5-7.208%2015.655-15.426%2015.655H51.591c-6.756%200-12.346%205.783-12.346%2012.549v23.515c0%206.691%205.818%2010.628%2012.346%2012.547%207.816%202.297%2015.312%202.713%2024.665%200%206.216-1.801%2012.346-5.423%2012.346-12.547v-9.412H63.938v-3.138h37.012c7.176%200%209.852-5.005%2012.348-12.519%202.578-7.735%202.467-15.174%200-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809%2087.927c2.561%200%204.634%202.097%204.634%204.692%200%202.602-2.074%204.719-4.634%204.719-2.55%200-4.633-2.117-4.633-4.719%200-2.595%202.083-4.692%204.633-4.692z'%20transform='translate(0%2010.26)'/%3e%3cradialGradient%20id='python-original-c'%20cx='1825.678'%20cy='444.45'%20r='26.743'%20gradientTransform='matrix(0%20-.24%20-1.055%200%20532.979%20557.576)'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%23B8B8B8'%20stop-opacity='.498'/%3e%3cstop%20offset='1'%20stop-color='%237F7F7F'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cpath%20opacity='.444'%20fill='url(%23python-original-c)'%20d='M97.309%20119.597c0%203.543-14.816%206.416-33.091%206.416-18.276%200-33.092-2.873-33.092-6.416%200-3.544%2014.815-6.417%2033.092-6.417%2018.275%200%2033.091%202.872%2033.091%206.417z'/%3e%3c/svg%3e`,Sr=new URL(`rust-MUxGu8Uq.svg`,import.meta.url).href,Cr=Object.assign({"../../assets/logos/blood.svg":mr,"../../assets/logos/c.svg":hr,"../../assets/logos/cpp.svg":gr,"../../assets/logos/go.svg":_r,"../../assets/logos/java.svg":vr,"../../assets/logos/kotlin.svg":yr,"../../assets/logos/nodejs.svg":br,"../../assets/logos/python.svg":xr,"../../assets/logos/rust.svg":Sr,"../../assets/logos/scala.svg":`data:image/svg+xml,%3csvg%20version='1.0'%20viewBox='0%200%20128%20128'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M25%20110.437V94.874h5.616c3.113%200%208.052-.203%2011.03-.474l5.278-.406-7.038-1.894c-3.924-1.015-8.864-2.504-10.961-3.316L25%2087.364V55.627h6.293c3.383%200%208.323-.203%2010.894-.473l4.737-.406-8.323-2.233C34%2051.366%2029.128%2049.809%2027.639%2049.2L25%2047.982v-30.72l2.098-.473c1.15-.203%203.992-.406%206.293-.406%2011.367%200%2038.366-3.722%2051.628-7.105%209.27-2.436%2015.698-4.872%2017.931-6.902%201.15-1.015%201.218-.406%201.218%2014.548v15.63l-1.624%201.219-1.624%201.285%203.248%202.842v33.9l-1.624%201.218-1.624%201.286%203.248%202.842v33.9l-1.76%201.353c-1.894%201.489-9.202%203.993-17.524%206.09C71.892%20121.737%2040.157%20126%2029.33%20126H25z'%20fill='%23390d09'/%3e%3cg%20fill='%23de3423'%3e%3cpath%20d='M25%20110.572V95.077l11.842-.474c12.315-.473%2021.45-1.488%2034.847-3.789%2015.225-2.639%2030.246-7.375%2031.803-10.082.406-.677.676%204.534.676%2014.616v15.698l-1.76%201.353c-1.894%201.489-9.202%203.993-17.524%206.09C71.892%20121.737%2040.157%20126%2029.33%20126H25zM25%2071.327V55.83l11.842-.406c13.127-.541%2023.344-1.691%2036.877-4.195%2015.157-2.842%2028.96-7.443%2029.976-9.947.203-.473.406%206.09.406%2014.616.067%2013.533-.068%2015.698-1.083%2016.78-2.368%202.64-20.638%207.376-39.449%2010.286-11.435%201.76-30.381%203.79-35.66%203.79H25zM25%2032.352V17.195l2.098-.406c1.15-.203%203.992-.406%206.293-.406%2011.367%200%2038.366-3.722%2051.628-7.105%209.27-2.436%2015.698-4.872%2017.931-6.902%201.15-1.015%201.218-.406%201.218%2014.48%200%2014.548-.067%2015.63-1.285%2016.714-1.827%201.691-14.345%205.548-24.09%207.51-15.765%203.113-41.951%206.429-50.883%206.429H25z'/%3e%3c/g%3e%3c/svg%3e`,"../../assets/logos/swift.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cpath%20fill='%23f05138'%20d='M126.33%2034.06a39.32%2039.32%200%2000-.79-7.83%2028.78%2028.78%200%2000-2.65-7.58%2028.84%2028.84%200%2000-4.76-6.32%2023.42%2023.42%200%2000-6.62-4.55%2027.27%2027.27%200%2000-7.68-2.53c-2.65-.51-5.56-.51-8.21-.76H30.25a45.46%2045.46%200%2000-6.09.51%2021.82%2021.82%200%2000-5.82%201.52c-.53.25-1.32.51-1.85.76a33.82%2033.82%200%2000-5%203.28c-.53.51-1.06.76-1.59%201.26a22.41%2022.41%200%2000-4.76%206.32%2023.61%2023.61%200%2000-2.65%207.58%2078.5%2078.5%200%2000-.79%207.83v60.39a39.32%2039.32%200%2000.79%207.83%2028.78%2028.78%200%20002.65%207.58%2028.84%2028.84%200%20004.76%206.32%2023.42%2023.42%200%20006.62%204.55%2027.27%2027.27%200%20007.68%202.53c2.65.51%205.56.51%208.21.76h63.22a45.08%2045.08%200%20008.21-.76%2027.27%2027.27%200%20007.68-2.53%2030.13%2030.13%200%20006.62-4.55%2022.41%2022.41%200%20004.76-6.32%2023.61%2023.61%200%20002.65-7.58%2078.49%2078.49%200%2000.79-7.83V34.06z'/%3e%3cpath%20fill='%23fefefe'%20d='M85%2096.5c-11.11%206.13-26.38%206.76-41.75.47A64.53%2064.53%200%200113.84%2073a50%2050%200%200010.85%206.32c15.87%207.1%2031.73%206.61%2042.9%200-15.9-11.66-29.4-26.82-39.46-39.2a43.47%2043.47%200%2001-5.29-6.82c12.16%2010.61%2031.5%2024%2038.38%2027.79a271.77%20271.77%200%2001-27-32.34%20266.8%20266.8%200%200044.47%2034.87c.71.38%201.26.7%201.7%201a32.7%2032.7%200%20001.21-3.51c3.71-12.89-.53-27.54-9.79-39.67C93.25%2033.81%20106%2057.05%20100.66%2076.51c-.14.53-.29%201-.45%201.55l.19.22c10.59%2012.63%207.68%2026%206.35%2023.5C101%2091%2090.37%2094.33%2085%2096.5z'/%3e%3c/svg%3e`,"../../assets/logos/ts.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20128%20128'%3e%3cpath%20fill='%23fff'%20d='M22.67%2047h99.67v73.67H22.67z'/%3e%3cpath%20data-name='original'%20fill='%23007acc'%20d='M1.5%2063.91v62.5h125v-125H1.5zm100.73-5a15.56%2015.56%200%20017.82%204.5%2020.58%2020.58%200%20013%204c0%20.16-5.4%203.81-8.69%205.85-.12.08-.6-.44-1.13-1.23a7.09%207.09%200%2000-5.87-3.53c-3.79-.26-6.23%201.73-6.21%205a4.58%204.58%200%2000.54%202.34c.83%201.73%202.38%202.76%207.24%204.86%208.95%203.85%2012.78%206.39%2015.16%2010%202.66%204%203.25%2010.46%201.45%2015.24-2%205.2-6.9%208.73-13.83%209.9a38.32%2038.32%200%2001-9.52-.1%2023%2023%200%2001-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34%209.34%200%20011.15-.73L82%20101l3.59-2.08.75%201.11a16.78%2016.78%200%20004.74%204.54c4%202.1%209.46%201.81%2012.16-.62a5.43%205.43%200%2000.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48%2016.48%200%2001-3.43-6.25%2025%2025%200%2001-.22-8c1.33-6.23%206-10.58%2012.82-11.87a31.66%2031.66%200%20019.49.26zm-29.34%205.24v5.12H56.66v46.23H45.15V69.26H28.88v-5a49.19%2049.19%200%2001.12-5.17C29.08%2059%2039%2059%2051%2059h21.83z'/%3e%3c/svg%3e`});function wr(e){return Cr[`../../assets/logos/${e}.svg`]}var Tr={java:`#e76f00`,scala:`#dc322f`,kotlin:`#7f52ff`,ts:`#3178c6`,nodejs:`#3c873a`,rust:`#b7410e`,go:`#00add8`,python:`#3776ab`,c:`#5c6bc0`,cpp:`#00599c`,swift:`#f05138`,blood:`#dc1f3a`,backend:`#0f766e`,frontend:`#db2777`,devops:`#ca8a04`,data:`#0891b2`,principles:`#16a34a`};function Er(e){return Tr[e]??`#475569`}var Dr='# blood tests\n\n## Stack\n* `blood test` from Blood 0.0.26 as the test runner\n* `verify` for property-based tests, with shrinking and replay\n* `std.Tape` seeded tests, which `--fuzz` also runs\n* `std.sys.MemFs`, `std.sys.Clock.Fixed`, `std.sys.Env.Test` and `std.Log.Null` as test layers\n* `http.Call.Loopback` and `http.Client.Stub` for HTTP without a socket\n* `sql.sqlite.Memory` for the same SQLite engine as production\n* `std.sim` for disk faults\n* `blood map --hotspots` for cyclomatic complexity\n* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Playwright 1.x from the shared tools\n\n## Layout\n* Unit tests: `<file>_tests.blood` next to the file, in the same `namespace`. Builds leave these files out.\n* Integration tests: `*_tests.blood` with `@tag("integration")`. Chaos tests: `@tag("chaos")`.\n* Tests on fibers, which use `std.tasks.Tasks.Deterministic`, also get `@tag("vm")`, because they do not run in release.\n* `verify` goes in `test_deps`, never in `deps`.\n* `e2e/`, `contract/` and `stress/` at the root of the app.\n* A test name is a sentence with the rule: `test "an order of zero cents is refused"`.\n\n## Test types\n| Type | Tool | Lives in | Command |\n|---|---|---|---|\n| unit | `blood test` | `*_tests.blood` | `blood test --skip-tag integration --skip-tag chaos` |\n| integration | `blood test` with `sql.sqlite.Memory` and `http.Call.Loopback` | `*_tests.blood` with `@tag("integration")` | `blood test --tag integration` |\n| e2e | Playwright 1.x (shared) against `bin/app` | `e2e/` | `bunx playwright test e2e` |\n| contract | Schemathesis 4.x in podman against `openapi.yml` | `contract/` | `./test-contract.sh` |\n| property-based | `verify.property` | `*_tests.blood` | `blood test` |\n| snapshot | `assert` against a literal string | `*_tests.blood` | `blood test` |\n| css | not run by Blood. Playwright `toHaveScreenshot` from the frontend stack | `e2e/visual/` | `bunx playwright test e2e/visual` |\n| fuzz | `blood test --fuzz` on seeded tests | `*_tests.blood` | `blood test --fuzz 60s line_tests.blood` |\n| stress | k6 1.x (shared) against `bin/app` | `stress/` | `k6 run stress/orders.ts` |\n| chaos | `std.sim` and `http.Client.Stub`, Toxiproxy 2.x (shared) for the running service | `*_tests.blood` with `@tag("chaos")`, `chaos/` | `blood test --tag chaos` |\n| mutation | no tool yet, see Mutation below | none | by hand |\n\nBefore a release, run the suite on the optimized code too: `blood test --release --skip-tag vm`.\n\n## Coverage\nBlood 0.0.26 has no line or branch coverage. The 80% and 70% gates cannot run on this stack.\n\n* Say so to the user in the final report. Never write a `test-coverage.sh` that prints a made up number or always passes.\n* Until a tool exists, three checks take its place:\n  1. Every `match` arm and every `fail` in `service.blood` and the domain files has a test that reaches it. List them in the report.\n  2. `blood lint` has 0 findings. `conditional_assert` finds a test that can pass without checking anything, and `unwired_export` finds code that only tests call.\n  3. The mutation check below on every rule you changed.\n* Look for a coverage flag in `blood test --help` after every Blood update.\n\n## Mutation\n* No mutation tool reads Blood. For each rule you changed, break the line (`<=` to `<`, a flipped sign, a removed `fail`), run `blood test`, see a test fail, then restore the line.\n* For a property, keep a planted bug in the suite and assert that `verify.check` finds it, as in sample 7.\n\n## Cyclomatic complexity\n* Tool: `blood map --hotspots`, part of Blood. arborist does not read Blood.\n* A `layer` is counted as one item with all its functions added up. When a layer goes over 15, move its rules into free functions.\n* The output includes `std` and packages, so the script keeps only files of the app.\n\ntest-complexity.sh:\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\nmkdir -p bin\nblood map --hotspots --limit 1000000 --json . > bin/complexity.json\njq -r \'.hotspots[] | select(.metric == "cc") | .defs[]\n  | select(.file | test("^(std/|/|\\\\.blood/)") | not) | "\\(.cc) \\(.name) \\(.file)"\' bin/complexity.json > bin/own.txt\n[ -s bin/own.txt ] || { echo "ERROR: no functions measured" >&2; exit 1; }\necho "top 10 functions by cyclomatic complexity:"\nsed -n \'1,10p\' bin/own.txt\nawk \'$1 > 15\' bin/own.txt > bin/over.txt\n[ ! -s bin/over.txt ] || { cat bin/over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }\necho "complexity gate passed: no function over 15"\n```\n\n## Idiomatic tests in Blood\n* Swap a dependency with `provide`. A fake is another `layer` of your own `service`. No mock library exists or is needed.\n* Assert the exact failure: `assert (try checked(draft)) is .Err(.BlankItem)`.\n* Use `?` for setup steps. A failure there fails the test and prints the error.\n* `@derive(Eq, Show)` on domain types, so `assert a == b` compares the whole value and prints both sides.\n* `provide { std.sys.Clock.Fixed }` for time. `std.tasks.Tasks.Deterministic` for `sleep`, `race` and timeouts, in virtual time.\n* A failed property prints a `--replay` token. Add the shrunk input as a normal test before fixing the bug.\n* `blood test` caches results and shows `cached=N`. Set `BLOOD_NO_VERDICT_CACHE=1` for a full run in CI.\n* `blood test` exits with 2 when no test matches, so an empty run fails the build. Read `picked`, `skipped` and `refused` in the last line: a refused test did not run.\n* Do not gate on `--asan`. On macOS 27 with Blood 0.0.26 every test timed out under it.\n\n## Do not test in Blood\n* `Vec`, `Map`, `Option`, `str` and `std.num`. Test your function that uses them.\n* `@derive(Eq, Show, std.Json, sql.Row)` output. Test a rule you wrote on top of it.\n* That `@derive(http.Api)` routes a path. Test the status and the body your error enum and service produce.\n* That `race` cancels the slower task. Test which answer your code returns.\n* What the compiler proves: an exhaustive `match`, ownership, a missing `needs`.\n* That `sql.migrate` records a version. Test that your query works on the migrated schema.\n\n## Bad vs Good\n\n### 1. Assert the exact failure\nBad\n```blood\ntest "bad order" {\n    assert (try checked(draft("   ", 100))).is_err()\n}\n```\nGood\n```blood\ntest "a blank item is refused" {\n    assert (try checked(draft("   ", 100))) is .Err(.BlankItem)\n}\n```\n\n### 2. Test the edges of a rule\nBad\n```blood\ntest "discount" {\n    assert discounted(10000, 25) > 0\n}\n```\nGood\n```blood\ntest "a discount takes the percent off and keeps the edges" {\n    assert discounted(10000, 25) == 7500\n    assert discounted(10000, 0) == 10000\n    assert discounted(10000, 100) == 0\n}\n```\n\n### 3. A fake is a layer\nBad\n```blood\ntest "missing order" {\n    provide { std.sys.Host, std.Log.Null, sql.sqlite.Open("data/shop.db", .{}), OrderRepository.Sqlite, OrderService.Live } {\n        assert (try OrderService.get(999999)) is .Err(.Missing)\n    }\n}\n```\nGood\n```blood\npub layer OrderRepository.Empty: OrderRepository {\n    fn find(id: i64) -> Option<Order> fails { sql.Error } { .None }\n    fn insert(draft: Order.Draft) -> Order fails { sql.Error } { fail sql.Error.Busy }\n}\n\ntest "an order that does not exist is Missing" {\n    provide { std.Log.Null, OrderRepository.Empty, OrderService.Live } {\n        assert (try OrderService.get(7)) is .Err(.Missing)\n    }\n}\n\ntest "a busy database is reported as Storage" {\n    provide { std.Log.Null, OrderRepository.Empty, OrderService.Live } {\n        assert (try OrderService.place(Order.Draft { item: "milk", cents: 100 })) is .Err(.Storage)\n    }\n}\n```\nThe bad test opens the real database file and depends on what is in it.\n\n### 4. The whole API without a socket\nBad\n```blood\ntest "find" {\n    provide { sql.Recorder(.Sqlite), OrderRepository.Sqlite } {\n        let _ = OrderRepository.find(1) ?? .None\n    }\n}\n```\nGood\n```blood\n@tag("integration")\ntest "a placed order can be read back" {\n    provide { std.sys.Host, std.Log.Null, sql.sqlite.Memory, OrderRepository.Sqlite, OrderApi.Live, OrderApi.Http.App, http.Call.Loopback } {\n        migrate()?\n        let api = OrderApi.Http.Client { base: "http://local" }\n        let placed = api.place(Order.Draft { item: " milk ", cents: 250 }, "c-1")?\n        assert placed == Order { id: 1, item: "milk", cents: 250 }\n        assert api.get(1)? == placed\n        assert http.call(.Get, "/orders/7").status == 404\n    }\n}\n```\nThe good test runs the real SQL, the rules, the JSON and the status codes.\n\n### 5. A partner that is down\nBad\n```blood\ntest "rates work" {\n    provide { http.Client.Host, Rates.Http("https://api.partner.com") } {\n        assert Rates.rate("EUR")?.per_mille > 0\n    }\n}\n```\nGood\n```blood\n@tag("chaos")\ntest "a partner that answers 503 is Unavailable" {\n    provide { http.Client.Stub(.empty()), Rates.Http("https://rates.local") } {\n        http.ClientStubCtrl.on_get("/rates/EUR", 503, "down")\n        assert (try Rates.rate("EUR")) is .Err(.Unavailable)\n    }\n}\n```\n\n### 6. A property that holds for every input\nBad\n```blood\ntest "discount is fine" {\n    for off in 0..=100 { assert discounted(1000, Percent(off)) == 1000 - 1000 * off / 100 }\n}\n```\nGood\n```blood\ntest "a discount never raises the price" {\n    verify.property(.{ name: "discount", seed: 1, trials: 500 }) { mut random =>\n        let cents = random.pick(1_000_000_001)\n        discounted(cents, Percent(random.pick(101))) <= cents\n    }\n}\n```\nThe bad test copies the formula, so a wrong formula passes in both places.\n\n### 7. Prove the property can fail\nBad\n```blood\ntest "the property is good" {\n    assert true\n}\n```\nGood\n```blood\nfn rounds_up(cents: u64, off: u64) -> u64 { cents + cents * off / 100 }\n\ntest "the property catches a discount that adds" {\n    let found = verify.check(.{ name: "planted", seed: 1, trials: 200 }) { mut random =>\n        let cents = random.pick(1000)\n        rounds_up(cents, random.pick(101)) <= cents\n    }\n    assert found is .Violated { .. }\n}\n```\n\n### 8. A fuzz test that always checks something\nBad\n```blood\ntest "random bytes" (seed: u64, mut random: std.Tape) {\n    if (try Order.Draft.from_line(random.bytes(32))) is .Ok(draft) {\n        assert draft.cents > 0\n    }\n}\n```\nGood\n```blood\nfn refused_or_valid(raw: [u8]) -> bool {\n    match try Order.Draft.from_line(raw) {\n        .Ok(draft) => !draft.item.is_empty() && draft.cents > 0\n        .Err(_) => true\n    }\n}\n\ntest "any bytes are refused or give a valid order" (seed: u64, mut random: std.Tape) {\n    assert refused_or_valid(random.bytes(32))\n}\n```\n`blood lint` reports the bad one as `conditional_assert`. Run the good one with `blood test --fuzz 60s line_tests.blood`.\n\n### 9. A disk that fails in the middle\nBad\n```blood\ntest "save works" {\n    provide { std.sys.MemFs } { save_receipt("/receipt.txt", "first")? }\n}\n```\nGood\n```blood\n@tag("chaos")\ntest "a failed save keeps the previous receipt" {\n    provide { std.sim.SimDisk, std.sys.SimFs } {\n        save_receipt("/receipt.txt", "first")?\n        std.sim.Disk.faults(.{ eio_at: 2, space: 0 })\n        assert (try save_receipt("/receipt.txt", "second")) is .Err(_)\n        assert std.sys.Fs.read_text("/receipt.txt")? == "first"\n    }\n}\n```\n\n### 10. Virtual time, never a real wait\nBad\n```blood\ntest "timeout" {\n    provide { std.sys.Host, std.tasks.PoolTasks } {\n        std.tasks.sleep(std.time.millis(2000))?\n    }\n}\n```\nGood\n```blood\n@tag("vm")\ntest "the faster replica answers first" {\n    provide { std.tasks.Tasks.Deterministic } {\n        let source = race {\n            { std.tasks.sleep(std.time.millis(40))?; "primary" },\n            { std.tasks.sleep(std.time.millis(10))?; "replica" },\n        }\n        assert source == "replica"\n    }\n}\n```\nUse this shape for your own fallback or timeout code, in place of the two literal tasks.\n\n### 11. Snapshot as a literal\nBad\n```blood\ntest "receipt" {\n    assert quote(order, 25).contains("7")\n}\n```\nGood\n```blood\ntest "a receipt shows the discounted total" {\n    let order = Order { id: 7, item: "milk", cents: 1000 }\n    assert quote(order, 25) == "order 7\\nitem milk\\ntotal 750\\n"\n}\n```\n',Or='# c tests\n\n## Stack\n* CTest from CMake 4.4.x with plain test executables, one `tests/check.h` header, no test framework\n* Seeded random loop in a plain test executable for property tests\n* Golden files in `tests/golden/` for snapshot tests\n* libpq against Postgres 18 in podman for integration tests\n* libFuzzer from LLVM Clang (`-fsanitize=fuzzer`) for fuzz tests\n* Mull 0.39.x for mutation tests\n* gcovr 8.x for line and branch coverage\n* arborist-cli 0.2.x for cyclomatic complexity\n* Playwright 1.x, Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Chaos Mesh 2.x from the shared tools\n\n## Layout\n* `tests/check.h`: the `CHECK`, `CHECK_STR`, `RUN` macros and `check_report()`. Every test executable includes it.\n* `tests/unit/<module>_test.c`: one executable per module, CTest label `unit`. Property tests live here too, in `<module>_property_test.c`.\n* `tests/integration/<module>_it.c`: executables that talk to a real Postgres, CTest label `integration`.\n* `tests/golden/<case>.txt`: approved snapshot output. `tests/support/`: builders, fakes for ports, the seeded generator.\n* `fuzz/<target>_fuzz.c` and `fuzz/corpus/<target>/`: libFuzzer targets and their seed inputs.\n* `e2e/`, `e2e/visual/`, `contract/`, `stress/`, `chaos/`: the shared tools. `mull.yml` at the root.\n* Register each test with `add_test(NAME order_test COMMAND order_test WORKING_DIRECTORY ${CMAKE_SOURCE_DIR})` and label it with `set_tests_properties(order_test PROPERTIES LABELS unit)`. Test names are `snake_case` sentences.\n\n## Test types\n| Type | Tool | Lives in | Command |\n|---|---|---|---|\n| unit | CTest with plain test executables and `tests/check.h` | `tests/unit/` | `ctest --preset release -L unit --no-tests=error` |\n| integration | CTest executables with libpq against Postgres 18 started in podman by the script | `tests/integration/` | `./test-integration.sh` |\n| e2e | Playwright 1.x (shared), the `request` fixture for an API only service | `e2e/` | `./test-e2e.sh` |\n| contract | Schemathesis 4.x in podman against `openapi.yml` (shared). Pact only when other teams consume the API | `contract/` | `./test-contract.sh` |\n| property-based | seeded random loop in a plain test executable, the seed printed on failure | `tests/unit/*_property_test.c` | `ctest --preset release -L unit --no-tests=error` |\n| snapshot | golden files compared byte for byte, rewritten only with `UPDATE_GOLDEN=1` | `tests/golden/` | `ctest --preset release -L unit --no-tests=error` |\n| css | not run in C. Playwright 1.x `toHaveScreenshot` (shared) when the service serves a web UI | `e2e/visual/` | `./test-css.sh` |\n| fuzz | libFuzzer with AddressSanitizer and UndefinedBehaviorSanitizer, LLVM Clang only | `fuzz/` | `./test-fuzz.sh` |\n| stress | k6 1.x (shared) against the release build | `stress/` | `./test-stress.sh` |\n| chaos | Toxiproxy 2.x (shared) in podman between the service and Postgres. Chaos Mesh 2.x on Kubernetes | `chaos/` | `./test-chaos.sh` |\n| mutation | Mull with the Clang pass plugin, run on the unit test executables | `mull.yml` | `./test-mutation.sh` |\n\n* `mull.yml` sets `mutators` to `cxx_default` and `cxx_logical` (Mull uses the `cxx_` mutators for C too) and `excludePaths` to `.*tests/.*` and `.*_deps/.*`.\n* `test-mutation.sh` builds the unit tests with `clang-18` and `-O0 -g -grecord-command-line -fpass-plugin=/usr/lib/mull-ir-frontend-18`, then runs `mull-runner-18 build/mull/tests/unit/order_test` for each test executable. The plugin version must match the Clang version, check the names with `mull-runner-18 --help`.\n* Mull 0.23 and later has `--mutation-score-threshold` on `mull-runner`. Set it to the gate in [types/mutation.md](../types/mutation.md). Every survived mutant gets a new test or a written reason.\n\n## Coverage\ngcovr 8.x reads the `.gcda` files of a `--coverage` build. The gate is line 80 and branch 70, checked as two numbers.\n\n* The `coverage` preset is a test build that is never shipped. It swaps the build type, so the `-O3` of `Release` does not override `-O0`.\n* With Clang, set `GCOV="llvm-cov gcov"`. Leave out `src/main.c` and generated code with `--exclude`, with the reason in the commit message.\n\n```json\n{\n  "version": 6,\n  "configurePresets": [\n    {\n      "name": "coverage", "inherits": "release", "binaryDir": "build/coverage",\n      "cacheVariables": { "CMAKE_BUILD_TYPE": "Coverage", "CMAKE_C_FLAGS_COVERAGE": "--coverage -O0 -g",\n                          "CMAKE_EXE_LINKER_FLAGS_COVERAGE": "--coverage" }\n    }\n  ],\n  "buildPresets": [{ "name": "coverage", "configurePreset": "coverage" }],\n  "testPresets": [\n    { "name": "coverage", "configurePreset": "coverage", "execution": { "noTestsAction": "error" } }\n  ]\n}\n```\n\n`test-coverage.sh`:\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\nrm -rf build/coverage\ncmake --preset coverage\ncmake --build --preset coverage\nctest --preset coverage -L unit\nstatus=0\ngcovr --root . --filter src/ --exclude src/main.c --exclude-unreachable-branches \\\n  --gcov-executable "${GCOV:-gcov}" \\\n  --json-summary build/coverage/summary.json \\\n  --fail-under-line 80 --fail-under-branch 70 \\\n  build/coverage || status=$?\njq -r \'"line: \\(.line_percent)% (\\(.line_covered)/\\(.line_total))"\' build/coverage/summary.json\njq -r \'"branch: \\(.branch_percent)% (\\(.branch_covered)/\\(.branch_total))"\' build/coverage/summary.json\n[ "$status" -eq 0 ] || { echo "ERROR: coverage under the gate, line 80 and branch 70" >&2; exit 1; }\n```\ngcovr exits with 2 under the line gate and 4 under the branch gate. The script prints both numbers before it fails.\n\n## Cyclomatic complexity\narborist-cli 0.2.x (binary `arborist`) reads C. Target 10 per function, the build fails above 15. Do not use `--threshold`, it gates cognitive complexity.\n\n* C is an opt-in language feature in arborist. Check that your build reads C with `arborist --help`, and run it once on a known function before you trust an empty report. Test code has the same gate, so the script reads `tests` and `fuzz` too.\n\n`test-complexity.sh`:\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\nfor dir in src tests fuzz; do\n  arborist "$dir" --gitignore --format json\ndone | jq -s \'add\' > build/complexity.json\ncount="$(jq \'[.[].functions[]] | length\' build/complexity.json)"\n[ "$count" -gt 0 ] || { echo "ERROR: arborist found 0 functions" >&2; exit 1; }\necho "functions checked: $count, top 10 by cyclomatic complexity:"\njq -r \'[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\\($p):\\(.start_line)", name}]\n  | sort_by(-.c) | .[:10][] | "\\(.c) \\(.at) \\(.name)"\' build/complexity.json\njq -r \'.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\\($p):\\(.start_line) \\(.name) \\(.cyclomatic)"\' \\\n  build/complexity.json > build/over.txt\n[ ! -s build/over.txt ] || { cat build/over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }\n```\n\n## Idiomatic tests in c\n* One test executable per module. Each test is a `static void` function with a sentence name, called through `RUN` in `main`, and `main` returns `check_report()`.\n* Use `CHECK`, never `assert`. The release preset defines `NDEBUG`, and `assert` compiles to nothing.\n* Compare strings with `CHECK_STR`, never with `==`, which compares pointers. `CHECK_STR` uses `strcmp` and prints both values.\n* Fakes for ports are a struct of function pointers plus a `void *ctx`, the same shape the production code takes. The fake keeps its state in the `ctx` struct.\n* Inject time through a `Clock` struct. Never call `time`, `clock_gettime` or `gettimeofday` in code under test.\n* Property tests draw inputs from a small seeded generator in `tests/support/rng.h`. The seed comes from `TEST_SEED` or a fixed default, and every failure prints it.\n* Integration tests read `TEST_DATABASE_URL`, truncate the tables they use at the start of each test and insert their own rows.\n* Fuzz targets are deterministic: no `rand`, no time, no global state. They free everything they allocate, and they call `abort()` when an invariant breaks.\n* Unit tests build in the release preset, so they run the code you ship, with the same `-Werror` warnings. The sanitizer run uses the debug preset while you work, then `build/debug` is deleted.\n* Run `ctest` with `--no-tests=error`, so a run that found no tests fails.\n\n`tests/check.h` counts tests and failed checks, and does not depend on `NDEBUG`:\n```c\nstatic int tests_ran;\nstatic int checks_failed;\n#define CHECK(cond) \\\n    do { if (!(cond)) { fprintf(stderr, "%s:%d: %s\\n", __FILE__, __LINE__, #cond); checks_failed++; } } while (0)\n#define CHECK_STR(got, want) \\\n    do { if (strcmp((got), (want)) != 0) { \\\n        fprintf(stderr, "%s:%d: got \\"%s\\", want \\"%s\\"\\n", __FILE__, __LINE__, (got), (want)); \\\n        checks_failed++; } } while (0)\n#define RUN(test) do { test(); tests_ran++; } while (0)\n\nstatic int check_report(void) {\n    fprintf(stderr, "%d tests ran, %d checks failed\\n", tests_ran, checks_failed);\n    return tests_ran > 0 && checks_failed == 0 ? 0 : 1;\n}\n```\n\n## Do not test in c\n* The C standard library: `strlen`, `memcpy`, `strcmp`, `snprintf` truncation, `qsort`, `strtol`, `malloc`, `ckd_add`. Test your function that calls them: `parse_port` rejects `"0"` and `"70000"`, `total` returns `ORDER_OVERFLOW`.\n* libpq: that `PQexec` runs SQL, that `PQconnectdb` connects, that Postgres enforces a `NOT NULL` you did not write. Test your repository SQL and your status mapping against the real Postgres in podman.\n* libcurl: that `curl_easy_perform` sends a request or follows redirects. Test that your `http_get` returns `HTTP_URL_TOO_LONG` and forwards `X-Correlation-Id` to a local stub server.\n* The compiler and CMake: `sizeof` a struct, struct padding, that `static` hides a symbol, that CTest runs a test.\n* Trivial code: `x_destroy(nullptr)` being a no-op, getters on opaque types, `constexpr` constants, enum values.\n* Do not `-Wl,--wrap` or stub a library symbol (`__wrap_PQexec`). Put the library behind a port struct you own and fake the port.\n\n## Bad vs Good\n\n### 1. Name the rule and assert the exact status\nBad\n```c\nstatic void test1(void) {\n    uint16_t port = 0;\n    CHECK(parse_port("70000", &port) != CONFIG_OK);\n}\n```\nGood\n```c\nstatic void port_above_65535_is_invalid_so_the_service_refuses_to_start_on_a_wrong_port(void) {\n    uint16_t port = 0;\n    CHECK(parse_port("70000", &port) == CONFIG_INVALID);\n}\n```\n\n### 2. assert disappears in the release build\nBad\n```c\n#include <assert.h>\nint main(void) {\n    int64_t out = 0;\n    Item items[] = {{.cents = INT64_MAX}, {.cents = 1}};\n    assert(total(items, 2, &out) == ORDER_OVERFLOW);\n    return 0;\n}\n```\nGood\n```c\n#include "check.h"\n\nstatic void total_rejects_overflow_so_a_huge_cart_never_wraps_to_a_negative_charge(void) {\n    int64_t out = 0;\n    Item items[] = {{.cents = INT64_MAX}, {.cents = 1}};\n    CHECK(total(items, 2, &out) == ORDER_OVERFLOW);\n}\n\nint main(void) {\n    RUN(total_rejects_overflow_so_a_huge_cart_never_wraps_to_a_negative_charge);\n    return check_report();\n}\n```\n\n### 3. Fake the port you own, not the library\nBad\n```c\nPGresult *__wrap_PQexec(PGconn *conn, const char *query) {\n    return fake_ok_result();\n}\n\nstatic void place_order(void) {\n    CHECK(order_place(&service, order) == ORDER_OK);\n}\n```\nGood\n```c\ntypedef struct {\n    char ids[8][37];\n    size_t len;\n} InMemoryOrders;\n\nstatic RepoStatus in_memory_save(void *ctx, const Order *order) {\n    InMemoryOrders *orders = ctx;\n    if (orders->len == 8) return REPO_FULL;\n    snprintf(orders->ids[orders->len++], sizeof orders->ids[0], "%s", order_id(order));\n    return REPO_OK;\n}\n\nstatic void placed_order_is_saved_so_it_survives_a_restart(void) {\n    InMemoryOrders orders = {0};\n    OrderService service = {.repo = {.ctx = &orders, .save = in_memory_save}};\n    Order *order = an_order_with_id("o-1");\n    OrderStatus status = order_place(&service, order);\n    CHECK(status == ORDER_OK);\n    CHECK(orders.len == 1);\n    CHECK_STR(orders.ids[0], "o-1");\n    order_destroy(order);\n}\n```\n\n### 4. Real Postgres, not a stand in\nBad\n```c\nstatic void finds_overdue(void) {\n    sqlite3 *db = nullptr;\n    sqlite3_open(":memory:", &db);\n    CHECK(invoice_repo_count_overdue_sqlite(db, "2026-02-01") == 0);\n}\n```\nGood\n```c\nstatic void overdue_skips_paid_invoices_so_paid_customers_get_no_reminder(PGconn *db) {\n    exec_ok(db, "truncate invoices");\n    exec_ok(db, "insert into invoices (id, due, paid) values "\n                "(\'paid\', \'2026-01-01\', true), (\'late\', \'2026-01-01\', false)");\n    InvoiceIds ids = {0};\n    RepoStatus status = invoice_repo_overdue(db, "2026-02-01", &ids);\n    CHECK(status == REPO_OK);\n    CHECK(ids.len == 1);\n    CHECK_STR(ids.items[0], "late");\n}\n```\n`main` opens one `PGconn` with `PQconnectdb(getenv("TEST_DATABASE_URL"))`, fails when `PQstatus` is not `CONNECTION_OK`, and passes it to each test.\n\n### 5. Inject the clock\nBad\n```c\nstatic void token_expires(void) {\n    Token token = token_issue();\n    sleep(61);\n    CHECK(token_is_expired(&token));\n}\n```\nGood\n```c\nstatic int64_t fixed_now(void *ctx) {\n    return *(const int64_t *)ctx;\n}\n\nstatic void token_expires_after_sixty_seconds_so_stolen_tokens_stop_working(void) {\n    int64_t now = 1767268800;\n    Clock clock = {.ctx = &now, .now_unix = fixed_now};\n    Token token = token_issue(&clock);\n    now += 61;\n    CHECK(token_is_expired(&token, &clock));\n}\n```\n\n### 6. Property test with a seed you can replay\nBad\n```c\nstatic void split_works(void) {\n    srand((unsigned)time(nullptr));\n    int64_t shares[3];\n    int64_t total = rand() % 10000;\n    CHECK(split_bill(total, 3, shares) == BILL_OK);\n}\n```\nGood\n```c\nstatic void shares_always_add_up_to_the_bill_so_no_cent_is_lost_or_invented(void) {\n    uint64_t seed = test_seed();\n    Rng rng = rng_new(seed);\n    for (int i = 0; i < 1000 && checks_failed == 0; i++) {\n        int64_t total = rng_range(&rng, 0, 100000000);\n        size_t people = (size_t)rng_range(&rng, 1, 50);\n        int64_t shares[50] = {0};\n        CHECK(split_bill(total, people, shares) == BILL_OK && sum(shares, people) == total);\n    }\n    if (checks_failed > 0) fprintf(stderr, "replay with TEST_SEED=%" PRIu64 "\\n", seed);\n}\n```\n\n### 7. Golden file for a big output\nBad\n```c\nstatic void receipt(void) {\n    char out[4096];\n    receipt_render(two_item_order(), out, sizeof out);\n    CHECK(strstr(out, "Total") != nullptr);\n}\n```\nGood\n```c\nstatic void receipt_matches_the_approved_layout_so_printed_receipts_never_shift_columns(void) {\n    char out[4096];\n    size_t len = 0;\n    RenderStatus status = receipt_render(two_item_order(), out, sizeof out, &len);\n    CHECK(status == RENDER_OK);\n    CHECK(golden_match("tests/golden/receipt_two_items.txt", out, len));\n}\n```\n`golden_match` in `tests/support/golden.c` compares with `memcmp`, prints the path when the bytes differ, and writes the file instead when `UPDATE_GOLDEN=1`.\n\n### 8. Fuzz target\nBad\n```c\nint LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {\n    char buf[256];\n    memcpy(buf, data, size);\n    Order *order = nullptr;\n    order_parse(buf, strlen(buf), &order);\n    return 0;\n}\n```\nGood\n```c\nint LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {\n    Order *order = nullptr;\n    if (order_parse((const char *)data, size, &order) != ORDER_OK) return 0;\n    char text[ORDER_MAX_TEXT];\n    size_t len = 0;\n    Order *again = nullptr;\n    if (order_format(order, text, sizeof text, &len) != ORDER_OK) abort();\n    if (order_parse(text, len, &again) != ORDER_OK || !order_equal(order, again)) abort();\n    order_destroy(again);\n    order_destroy(order);\n    return 0;\n}\n```\n```bash\nclang -std=c23 -g -O1 -fsanitize=fuzzer,address,undefined -Isrc \\\n  fuzz/order_parse_fuzz.c src/order.c -o build/fuzz/order_parse_fuzz\n./build/fuzz/order_parse_fuzz -max_total_time=60 fuzz/corpus/order_parse\n```\nApple Clang ships no libFuzzer. On macOS use the Clang from LLVM.\n\n### 9. Do not test the library\nBad\n```c\nstatic void curl_follows_redirects(void) {\n    CURL *curl = curl_easy_init();\n    curl_easy_setopt(curl, CURLOPT_URL, "https://shop.acme.io/old");\n    curl_easy_setopt(curl, CURLOPT_FOLLOWLOCATION, 1L);\n    CHECK(curl_easy_perform(curl) == CURLE_OK);\n    curl_easy_cleanup(curl);\n}\n```\nGood\n```c\nstatic void long_order_id_is_refused_so_the_url_is_never_cut_short(void) {\n    HttpClient *client = http_client_for("http://localhost:8089");\n    const char *long_id = repeat_char(\'a\', 600);\n    Buffer body = {0};\n    HttpStatus status = orders_fetch(client, long_id, &body);\n    CHECK(status == HTTP_URL_TOO_LONG);\n    http_client_destroy(client);\n}\n```\n\n### 10. Do not test the standard library\nBad\n```c\nstatic void qsort_sorts(void) {\n    int values[] = {3, 1, 2};\n    qsort(values, 3, sizeof values[0], compare_int);\n    CHECK(values[0] == 1);\n    CHECK(strlen("abc") == 3);\n}\n```\nGood\n```c\nstatic void express_orders_ship_before_older_standard_orders_so_paid_speed_is_honoured(void) {\n    Pick picks[] = {\n        {.id = "standard-old", .shipping = SHIPPING_STANDARD, .placed_at = 100},\n        {.id = "express-new", .shipping = SHIPPING_EXPRESS, .placed_at = 200},\n    };\n    pick_queue_sort(picks, 2);\n    CHECK_STR(picks[0].id, "express-new");\n}\n```\n\n### 11. Wait for the condition, not a fixed time\nBad\n```bash\npodman run -d --name orders-db -e POSTGRES_PASSWORD=test -p 5432:5432 postgres:18\nsleep 5\nctest --preset release -L integration\n```\nGood\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\nname="orders-it-$$"\npodman run -d --rm --name "$name" -e POSTGRES_PASSWORD=test -p 127.0.0.1::5432 postgres:18 >/dev/null\ntrap \'podman rm -f "$name" >/dev/null\' EXIT\ndeadline=$((SECONDS + 60))\nuntil podman exec "$name" pg_isready -h 127.0.0.1 -U postgres >/dev/null 2>&1; do\n  [ "$SECONDS" -lt "$deadline" ] || { echo "ERROR: postgres not ready in 60s" >&2; exit 1; }\n  sleep 1\ndone\npodman exec -i "$name" psql -U postgres -v ON_ERROR_STOP=1 < db/schema.sql\nport="$(podman port "$name" 5432 | cut -d: -f2)"\nexport TEST_DATABASE_URL="postgresql://postgres:test@127.0.0.1:$port/postgres"\nctest --preset release -L integration --no-tests=error\n```\nThe `-h 127.0.0.1` matters: the image runs a socket only server while it initializes, so a socket check passes too early.\n\n### 12. Test data builder\nBad\n```c\nstatic void brazil_tax(void) {\n    OrderInput input = {.id = "o-1", .customer_id = "c-1", .street = "Main St", .city = "Porto Alegre", .country = "BR",\n                        .zip = "90000-000", .items = {{.sku = "pen", .cents = 500}}, .item_count = 1, .coupon = ""};\n    CHECK(import_tax(&input) == 300);\n}\n```\nGood\n```c\nstatic OrderInput an_order(void) {\n    return (OrderInput){.id = "o-1", .country = "US", .items = {{.sku = "pen", .cents = 500}}, .item_count = 1};\n}\n\nstatic void orders_to_brazil_pay_sixty_percent_import_tax_so_customs_never_holds_the_box(void) {\n    OrderInput input = an_order();\n    input.country = "BR";\n\n    CHECK(import_tax(&input) == 300);\n}\n```\n\n',kr='# cpp tests\n\n## Stack\n* GoogleTest 1.17.x with CTest (`gtest_discover_tests`), pinned with CMake `FetchContent`\n* Google FuzzTest (`FUZZ_TEST`), pinned to a commit, for property tests and fuzz tests\n* Golden files in `tests/golden/` for snapshot tests\n* libpqxx against Postgres 18 in podman for integration tests\n* Mull 0.39.x for mutation tests\n* gcovr 8.x for line and branch coverage\n* arborist-cli 0.2.x for cyclomatic complexity\n* Playwright 1.x, Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Chaos Mesh 2.x from the shared tools\n\n## Layout\n* `tests/unit/<module>_test.cpp`: one GoogleTest executable per module, CTest label `unit`. `FUZZ_TEST` property tests live in the same files.\n* `tests/integration/<module>_it.cpp`: GoogleTest executables against a real Postgres, CTest label `integration`.\n* `tests/golden/<case>.txt`: approved snapshot output. `tests/support/`: builders and in-memory fakes for ports.\n* `fuzz/<target>_fuzz_test.cpp`: `FUZZ_TEST` targets built in FuzzTest fuzzing mode.\n* `e2e/`, `e2e/visual/`, `contract/`, `stress/`, `chaos/`: the shared tools. `mull.yml` at the root.\n* Each test target: `fuzztest_setup_fuzzing_flags()` once before the targets, then `add_executable(order_test ...)`, `link_fuzztest(order_test)` and `gtest_discover_tests(order_test PROPERTIES LABELS unit)`.\n* FuzzTest fetches its own GoogleTest. Declare GoogleTest 1.17.x with `FetchContent_Declare` first, the first declaration wins.\n* Suite and test names are `PascalCase` sentences with no underscores, GoogleTest reserves `_` in names.\n\n## Test types\n| Type | Tool | Lives in | Command |\n|---|---|---|---|\n| unit | GoogleTest 1.17.x | `tests/unit/` | `ctest --preset release -L unit --no-tests=error` |\n| integration | GoogleTest with libpqxx against Postgres 18 started in podman by the script | `tests/integration/` | `./test-integration.sh` |\n| e2e | Playwright 1.x (shared), the `request` fixture for an API only service | `e2e/` | `./test-e2e.sh` |\n| contract | Schemathesis 4.x in podman against `openapi.yml` (shared). Pact only when other teams consume the API | `contract/` | `./test-contract.sh` |\n| property-based | FuzzTest `FUZZ_TEST` in unit mode, run with the other tests for a short time | `tests/unit/` | `ctest --preset release -L unit --no-tests=error` |\n| snapshot | golden files compared byte for byte, rewritten only with `UPDATE_GOLDEN=1` | `tests/golden/` | `ctest --preset release -L unit --no-tests=error` |\n| css | not run in C++. Playwright 1.x `toHaveScreenshot` (shared) when the service serves a web UI | `e2e/visual/` | `./test-css.sh` |\n| fuzz | FuzzTest in fuzzing mode (`-DFUZZTEST_FUZZING_MODE=on`), Clang only | `fuzz/` | `./test-fuzz.sh` |\n| stress | k6 1.x (shared) against the release build | `stress/` | `./test-stress.sh` |\n| chaos | Toxiproxy 2.x (shared) in podman between the service and Postgres. Chaos Mesh 2.x on Kubernetes | `chaos/` | `./test-chaos.sh` |\n| mutation | Mull with the Clang pass plugin, run on the unit test executables | `mull.yml` | `./test-mutation.sh` |\n\n* `test-fuzz.sh` configures `build/fuzz` with `CMAKE_CXX_COMPILER=clang++` and `-DFUZZTEST_FUZZING_MODE=on`, builds it, and runs each fuzz executable with `--fuzz_for=60s`. `--fuzz=OrderParser.ParseNeverCrashes` runs one test with no time limit, for a local hunt.\n* `mull.yml` sets `mutators` to `cxx_default` and `cxx_logical`, and `excludePaths` to `.*tests/.*` and `.*_deps/.*`, so GoogleTest and FuzzTest are not mutated.\n* `test-mutation.sh` builds the unit tests with `clang++-18` and `-O0 -g -grecord-command-line -fpass-plugin=/usr/lib/mull-ir-frontend-18`, then runs `mull-runner-18 build/mull/tests/unit/order_test` for each test executable. The plugin version must match the Clang version, check the names with `mull-runner-18 --help`.\n* Mull 0.23 and later has `--mutation-score-threshold` on `mull-runner`. Set it to the gate in [types/mutation.md](../types/mutation.md). Every survived mutant gets a new test or a written reason.\n* Mull drops operator mutants inside templates when an overload of that operator is visible, which `gtest.h` brings in. Keep business rules in plain functions, not in templates, so they get mutated.\n\n## Coverage\ngcovr 8.x reads the `.gcda` files of a `--coverage` build. The gate is line 80 and branch 70, checked as two numbers.\n\n* The `coverage` preset is a test build that is never shipped. It swaps the build type, so the `-O3` of `Release` does not override `-O0`.\n* `--exclude-throw-branches` drops the branches the compiler adds for exception paths, and `--exclude-unreachable-branches` drops branches on lines with no code. Without them C++ branch numbers count compiler arcs, not your `if`s.\n* With Clang, set `GCOV="llvm-cov gcov"`. Leave out `src/main.cpp` and generated code with `--exclude`, with the reason in the commit message.\n\n```json\n{\n  "version": 6,\n  "configurePresets": [\n    {\n      "name": "coverage", "inherits": "release", "binaryDir": "build/coverage",\n      "cacheVariables": { "CMAKE_BUILD_TYPE": "Coverage", "CMAKE_CXX_FLAGS_COVERAGE": "--coverage -O0 -g",\n                          "CMAKE_EXE_LINKER_FLAGS_COVERAGE": "--coverage" }\n    }\n  ],\n  "buildPresets": [{ "name": "coverage", "configurePreset": "coverage" }],\n  "testPresets": [\n    { "name": "coverage", "configurePreset": "coverage", "execution": { "noTestsAction": "error" } }\n  ]\n}\n```\n\n`test-coverage.sh`:\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\nrm -rf build/coverage\ncmake --preset coverage\ncmake --build --preset coverage\nctest --preset coverage -L unit\nstatus=0\ngcovr --root . --filter src/ --exclude src/main.cpp \\\n  --exclude-throw-branches --exclude-unreachable-branches \\\n  --gcov-executable "${GCOV:-gcov}" \\\n  --json-summary build/coverage/summary.json \\\n  --fail-under-line 80 --fail-under-branch 70 \\\n  build/coverage || status=$?\njq -r \'"line: \\(.line_percent)% (\\(.line_covered)/\\(.line_total))"\' build/coverage/summary.json\njq -r \'"branch: \\(.branch_percent)% (\\(.branch_covered)/\\(.branch_total))"\' build/coverage/summary.json\n[ "$status" -eq 0 ] || { echo "ERROR: coverage under the gate, line 80 and branch 70" >&2; exit 1; }\n```\ngcovr exits with 2 under the line gate and 4 under the branch gate. The script prints both numbers before it fails.\n\n## Cyclomatic complexity\narborist-cli 0.2.x (binary `arborist`) reads C++. Target 10 per function, the build fails above 15. Do not use `--threshold`, it gates cognitive complexity.\n\n* C++ is an opt-in language feature in arborist. Check that your build reads C++ with `arborist --help`, and run it once on a known function before you trust an empty report. Test code has the same gate, so the script reads `tests` and `fuzz` too.\n\n`test-complexity.sh`:\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\nfor dir in src tests fuzz; do\n  arborist "$dir" --gitignore --format json\ndone | jq -s \'add\' > build/complexity.json\ncount="$(jq \'[.[].functions[]] | length\' build/complexity.json)"\n[ "$count" -gt 0 ] || { echo "ERROR: arborist found 0 functions" >&2; exit 1; }\necho "functions checked: $count, top 10 by cyclomatic complexity:"\njq -r \'[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\\($p):\\(.start_line)", name}]\n  | sort_by(-.c) | .[:10][] | "\\(.c) \\(.at) \\(.name)"\' build/complexity.json\njq -r \'.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\\($p):\\(.start_line) \\(.name) \\(.cyclomatic)"\' \\\n  build/complexity.json > build/over.txt\n[ ! -s build/over.txt ] || { cat build/over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }\n```\n\n## Idiomatic tests in cpp\n* `TEST(Suite, RuleAndWhy)` for plain tests, `TEST_F` only when a fixture owns a resource, such as a database connection.\n* `ASSERT_*` when the next line reads the value (`*result`, `result.error()`, `vec[0]`). `EXPECT_*` for the rest, so one run shows every failed check.\n* Assert the exact value of a `std::expected`: `ASSERT_FALSE(r.has_value())` then `EXPECT_EQ(r.error(), ConfigError::Invalid)`. Never `EXPECT_ANY_THROW`.\n* Hand written fakes that implement your own interface (`InMemoryOrderRepository`, `FixedClock`). Do not use gMock for ports you own, and never mock `pqxx` or `httplib`.\n* Inject time as a `std::function<std::chrono::sys_seconds()>` or a `Clock` interface. No `system_clock::now()` in code under test.\n* Money in integer cents (`Cents`), compared with `EXPECT_EQ`. `EXPECT_DOUBLE_EQ` only for real measurements.\n* `FUZZ_TEST` with `.WithDomains` for property tests. It runs in unit mode with the suite, and the same test fuzzes for real in fuzzing mode.\n* Golden output is built from sorted data. Never print a `std::unordered_map` in iteration order, it differs between libstdc++ and libc++.\n* Wait for threads with `std::future::wait_for`, a `std::latch` or a `std::condition_variable` with a timeout. Never `sleep_for`.\n* Integration tests read `TEST_DATABASE_URL` and truncate their tables in `SetUp`, so each test owns its rows.\n* Compare sizes with unsigned literals (`1u`): tests build with `-Wconversion -Werror` too.\n* Unit tests build in the release preset. The sanitizer run uses the debug preset while you work, then `build/debug` is deleted.\n\n## Do not test in cpp\n* The standard library: `std::vector`, `std::map`, `std::ranges::sort`, `std::optional`, `std::expected::transform`, `std::format`, `std::chrono` arithmetic, `std::unique_ptr` cleanup. Test the rule that uses them: your pick order, your `parse_port` errors, your token expiry.\n* The compiler: rule of zero copies and moves, `operator<=>` when it is `= default`, `constexpr` evaluation.\n* nlohmann/json parsing and dumping, cpp-httplib routing and headers, libpqxx `commit`. Test your `to_json` for `Money`, your handler through a real HTTP call to `localhost`, and your SQL on the real Postgres.\n* GoogleTest and FuzzTest: that a fixture runs `SetUp`, that a domain stays in range.\n* Trivial code: getters, strong type wrappers with no rules, `enum class` values.\n\n## Bad vs Good\n\n### 1. Name the rule and assert the exact error\nBad\n```cpp\nTEST(Config, Test1) {\n    EXPECT_FALSE(parse_port("70000").has_value());\n}\n```\nGood\n```cpp\nTEST(ParsePort, PortAbove65535IsInvalidSoTheServiceRefusesToStartOnAWrongPort) {\n    auto port = parse_port("70000");\n    ASSERT_FALSE(port.has_value());\n    EXPECT_EQ(port.error(), ConfigError::Invalid);\n}\n```\n\n### 2. ASSERT before you read the value\nBad\n```cpp\nTEST(OrderParser, ParsesQuantity) {\n    auto order = parse_order(R"({"sku":"pen","qty":2})");\n    EXPECT_TRUE(order.has_value());\n    EXPECT_EQ(order->quantity, 2);\n}\n```\nGood\n```cpp\nTEST(OrderParser, QuantityIsReadFromTheBodySoTheWarehousePicksTheRightAmount) {\n    auto order = parse_order(R"({"sku":"pen","qty":2})");\n    ASSERT_TRUE(order.has_value());\n    EXPECT_EQ(order->quantity, 2);\n}\n```\nWith `EXPECT_TRUE` the test goes on and reads an empty `std::expected`, which is undefined behaviour, not a test failure.\n\n### 3. Hand written fake, not gMock\nBad\n```cpp\nclass MockMailer : public Mailer {\npublic:\n    MOCK_METHOD(void, send, (const Email&), (override));\n};\n\nTEST(Checkout, Pay) {\n    MockMailer mailer;\n    EXPECT_CALL(mailer, send(testing::_)).Times(1);\n    Checkout{mailer}.pay(a_cart().build());\n}\n```\nGood\n```cpp\nclass InMemoryMailer final : public Mailer {\npublic:\n    void send(const Email& email) override { sent.push_back(email); }\n    std::vector<Email> sent;\n};\n\nTEST(Checkout, PaidCartSendsTheReceiptToTheBuyerSoTheyHaveProofOfPayment) {\n    InMemoryMailer mailer;\n    Checkout{mailer}.pay(a_cart().for_buyer("ana@shop.acme.io").build());\n    ASSERT_EQ(mailer.sent.size(), 1u);\n    EXPECT_EQ(mailer.sent[0].to, "ana@shop.acme.io");\n}\n```\n\n### 4. Real Postgres, not a stand in\nBad\n```cpp\nTEST(InvoiceRepository, Overdue) {\n    SqliteInvoiceRepository repo{":memory:"};\n    EXPECT_TRUE(repo.overdue(Date{"2026-02-01"}).has_value());\n}\n```\nGood\n```cpp\nclass InvoiceRepositoryIT : public testing::Test {\nprotected:\n    void SetUp() override {\n        pqxx::work tx{db_};\n        tx.exec("truncate invoices");\n        tx.commit();\n    }\n\n    pqxx::connection db_{test_database_url()};\n};\n\nTEST_F(InvoiceRepositoryIT, OverdueSkipsPaidInvoicesSoPaidCustomersGetNoReminder) {\n    insert_invoice(db_, {.id = "paid", .due = "2026-01-01", .paid = true});\n    insert_invoice(db_, {.id = "late", .due = "2026-01-01", .paid = false});\n    PgInvoiceRepository repo{db_};\n    auto overdue = repo.overdue(Date{"2026-02-01"});\n    ASSERT_TRUE(overdue.has_value());\n    EXPECT_EQ(ids_of(*overdue), std::vector<std::string>{"late"});\n}\n```\n`test-integration.sh` starts `postgres:18` in podman on a random local port, waits for `pg_isready -h 127.0.0.1` with a deadline, loads the schema and exports `TEST_DATABASE_URL`.\n\n### 5. Inject the clock\nBad\n```cpp\nTEST(Token, Expires) {\n    auto token = Token::issue();\n    std::this_thread::sleep_for(std::chrono::seconds{61});\n    EXPECT_TRUE(token.is_expired());\n}\n```\nGood\n```cpp\nTEST(Token, ExpiresAfterSixtySecondsSoStolenTokensStopWorking) {\n    using namespace std::chrono;\n    const sys_seconds issued = sys_days{2026y / January / 1} + 12h;\n    auto token = Token::issue(issued);\n    EXPECT_TRUE(token.is_expired(issued + 61s));\n}\n```\n\n### 6. Property test with FuzzTest\nBad\n```cpp\nTEST(SplitBill, Splits) {\n    auto shares = split_bill(Cents{100}, 3);\n    EXPECT_EQ(shares.size(), 3u);\n}\n```\nGood\n```cpp\nvoid SharesAlwaysAddUpToTheBillSoNoCentIsLostOrInvented(std::int64_t total, int people) {\n    auto shares = split_bill(Cents{total}, people);\n    auto sum = std::ranges::fold_left(shares, std::int64_t{0}, [](std::int64_t acc, Cents c) { return acc + c.value; });\n    EXPECT_EQ(sum, total);\n}\n\nFUZZ_TEST(SplitBill, SharesAlwaysAddUpToTheBillSoNoCentIsLostOrInvented)\n    .WithDomains(fuzztest::InRange<std::int64_t>(0, 100\'000\'000), fuzztest::InRange(1, 50));\n```\n\n### 7. Golden file from sorted data\nBad\n```cpp\nTEST(Report, Renders) {\n    std::unordered_map<std::string, Cents> totals{{"pen", Cents{500}}, {"ink", Cents{900}}};\n    EXPECT_EQ(render_report(totals), read_file("tests/golden/report.txt"));\n}\n```\nGood\n```cpp\nTEST(Report, SalesReportMatchesTheApprovedLayoutSoFinanceImportsNeverBreak) {\n    std::map<std::string, Cents, std::less<>> totals{{"ink", Cents{900}}, {"pen", Cents{500}}};\n    expect_golden("tests/golden/sales_report.txt", render_report(totals));\n}\n```\n`expect_golden` in `tests/support/golden.cpp` compares the bytes, prints the path when they differ, and writes the file instead when `UPDATE_GOLDEN=1`.\n\n### 8. Fuzz target\nBad\n```cpp\nTEST(OrderParser, Fuzz) {\n    for (auto input : {"", "{", "{}", "null"}) {\n        parse_order(input);\n    }\n}\n```\nGood\n```cpp\nvoid ParseNeverCrashesAndRoundTripsSoBadUploadsCannotTakeTheServiceDown(const std::string& text) {\n    auto order = parse_order(text);\n    if (!order) return;\n    auto again = parse_order(format_order(*order));\n    ASSERT_TRUE(again.has_value());\n    EXPECT_EQ(*again, *order);\n}\n\nFUZZ_TEST(OrderParser, ParseNeverCrashesAndRoundTripsSoBadUploadsCannotTakeTheServiceDown)\n    .WithSeeds({{R"({"sku":"pen","qty":2})"}});\n```\n\n### 9. Do not test the library\nBad\n```cpp\nTEST(Json, Parses) {\n    auto json = nlohmann::json::parse(R"({"cents":500})");\n    EXPECT_EQ(json["cents"], 500);\n}\n```\nGood\n```cpp\nTEST(MoneyJson, CentsAreWrittenAsAnIntegerSoBrowsersNeverRoundThePrice) {\n    nlohmann::json json = Money{Cents{1999}, Currency{"USD"}};\n    EXPECT_EQ(json.dump(), R"({"cents":1999,"currency":"USD"})");\n}\n```\n\n### 10. Do not test the standard library\nBad\n```cpp\nTEST(Ranges, Sorts) {\n    std::vector values{3, 1, 2};\n    std::ranges::sort(values);\n    EXPECT_EQ(values, (std::vector{1, 2, 3}));\n}\n```\nGood\n```cpp\nTEST(PickQueue, ExpressOrdersShipBeforeOlderStandardOrdersSoPaidSpeedIsHonoured) {\n    PickQueue queue;\n    queue.add(a_pick("standard-old").standard().placed_at(100));\n    queue.add(a_pick("express-new").express().placed_at(200));\n    EXPECT_EQ(queue.next().id, "express-new");\n}\n```\n\n### 11. Wait for the condition, not a fixed time\nBad\n```cpp\nTEST(Worker, Publishes) {\n    InMemoryBus bus;\n    Worker worker{bus};\n    std::jthread thread{[&](std::stop_token stop) { worker.run(stop); }};\n    worker.push(Job{"j-1"});\n    std::this_thread::sleep_for(std::chrono::seconds{2});\n    EXPECT_EQ(bus.events().size(), 1u);\n}\n```\nGood\n```cpp\nTEST(Worker, PublishesOneEventPerJobSoDownstreamSeesEveryOrder) {\n    InMemoryBus bus;\n    Worker worker{bus};\n    std::jthread thread{[&](std::stop_token stop) { worker.run(stop); }};\n    worker.push(Job{"j-1"});\n    auto event = bus.next(std::chrono::seconds{5});\n    ASSERT_TRUE(event.has_value());\n    EXPECT_EQ(event->job_id, "j-1");\n}\n```\n`bus.next` waits on a `std::condition_variable` with `wait_for` and returns `std::nullopt` at the deadline.\n\n### 12. Test data builder\nBad\n```cpp\nTEST(ImportTax, Brazil) {\n    Order order{OrderId{"o-1"}, CustomerId{"c-1"}, {{"pen", Cents{500}}},\n                Address{"Main St", "1", "Porto Alegre", "RS", "90000-000", "BR"}, Status::New, std::nullopt};\n    EXPECT_EQ(import_tax(order), Cents{300});\n}\n```\nGood\n```cpp\nclass OrderBuilder {\npublic:\n    OrderBuilder& shipping_to(std::string country) { country_ = std::move(country); return *this; }\n    Order build() const { return Order{OrderId{"o-1"}, CustomerId{"c-1"}, items_, Address{.country = country_}}; }\n\nprivate:\n    std::vector<Item> items_{{"pen", Cents{500}}};\n    std::string country_{"US"};\n};\n\nTEST(ImportTax, OrdersToBrazilPaySixtyPercentSoCustomsNeverHoldsTheBox) {\n    EXPECT_EQ(import_tax(OrderBuilder{}.shipping_to("BR").build()), Cents{300});\n}\n```\n\n### 13. Money is not a double\nBad\n```cpp\nTEST(Cart, Total) {\n    EXPECT_EQ(cart_total({0.10, 0.20}), 0.30);\n}\n```\nGood\n```cpp\nTEST(Cart, TotalAddsExactCentsSoTheChargeMatchesThePriceOnTheShelf) {\n    EXPECT_EQ(cart_total({Cents{10}, Cents{20}}), Cents{30});\n}\n```\n',Ar=`# go tests

## Stack
* Go 1.26 \`testing\` with table tests, no assert library
* rapid 1.3.x for property-based tests
* testcontainers-go 0.45.x with the \`modules/postgres\` module
* golden files in \`testdata/\` with an \`-update\` flag
* go native fuzzing with \`testing.F\`
* gremlins 0.8.x for mutation tests
* \`go test -coverprofile\` for lines and gobco 1.3.x for branches
* arborist-cli 0.2.x for cyclomatic complexity
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Playwright 1.x from the shared tools

## Layout
* Unit tests: \`<file>_test.go\` next to the code, same package (\`package order\`) for internals, \`package order_test\` when the test should only see the public API.
* Integration tests: \`<feature>_integration_test.go\` with \`//go:build integration\` on the first line, so \`go test ./...\` stays fast.
* Fakes and builders other packages import: \`internal/<feature>/<feature>test/\`, like \`net/http/httptest\`.
* Golden files: \`testdata/<test name>.golden\` next to the test. The \`go\` tool ignores \`testdata\`.
* Fuzz corpus: \`testdata/fuzz/<FuzzName>/\`. Commit the files a failing fuzz run writes there, they become regression tests.
* \`e2e/\`, \`contract/\`, \`stress/\` and \`chaos/\` at the root of the module.
* Test names are \`Test\` plus the rule in camel case, subtests in a table get a sentence: \`"one cent below the threshold pays shipping"\`.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | \`testing\` table tests | \`*_test.go\` next to the code | \`go test -race -count=1 ./...\` |
| integration | \`testing\` with testcontainers-go | \`*_integration_test.go\` with the \`integration\` build tag | \`go test -race -count=1 -tags integration ./...\` |
| e2e | Playwright 1.x (shared) against the running binary | \`e2e/\` | \`bunx playwright test e2e\` |
| contract | Schemathesis 4.x in podman against \`openapi.yml\`, Pact only when other teams consume the API | \`contract/\` | \`./test-contract.sh\` |
| property-based | rapid 1.3.x | \`*_test.go\` next to the code | \`go test -rapid.checks=1000 ./internal/order\` |
| snapshot | golden files | \`testdata/*.golden\` | \`go test ./...\`, rewrite with \`go test ./internal/report -update\` |
| css | not run by Go. Playwright \`toHaveScreenshot\` from the frontend stack | \`e2e/visual/\` | \`bunx playwright test e2e/visual\` |
| fuzz | go native fuzzing | \`Fuzz*\` in \`*_test.go\`, corpus in \`testdata/fuzz/\` | \`go test -run='^$' -fuzz='^FuzzParseOrder$' -fuzztime=60s ./internal/order\` |
| stress | k6 1.x (shared) | \`stress/\` | \`k6 run stress/orders.ts\` |
| chaos | Toxiproxy 2.x locally, Chaos Mesh 2.x on Kubernetes (shared) | \`chaos/\` | \`./test-chaos.sh\` |
| mutation | gremlins 0.8.x | \`.gremlins.yaml\` | \`go run github.com/go-gremlins/gremlins/cmd/gremlins@v0.8.0 unleash ./internal/...\` |

* \`-fuzz\` runs one fuzz target in one package per call. Without \`-fuzz\`, \`go test\` runs every seed and every corpus file as a normal test.
* \`go test\` prints \`no test files\` and exits 0 for a package with no tests. The test scripts count what ran: \`go test -json ./... > target/unit.json\`, then \`jq -s '[.[] | select(.Test != null and .Action == "pass")] | length' target/unit.json\` must be over 0.
* gremlins 0.8.0 needs Go 1.27 to build. \`go run\` downloads that toolchain for gremlins only, the module stays on 1.26. Do not add it as a \`tool\` in \`go.mod\`, that raises the module's Go version.

The mutation gate goes in the config file. Reports say \`--threshold-efficacy\` on the command line was ignored in older releases, and the config file works. Gremlins exits with code 10 under the gate:
\`\`\`yaml
unleash:
  threshold:
    efficacy: 80
\`\`\`

## Coverage
* Lines: \`go test -coverprofile\`. Go counts statements, the script reports them as lines.
* Branches: gobco 1.3.x with \`-branch\`. It prints \`Branch coverage: covered/total\` per package directory. The script sums them.
* Leave out \`cmd/\` (bootstrap) and generated files (\`*.pb.go\`, \`*_gen.go\`) by filtering the profile. With \`-coverpkg=./...\` a block can show up once per test binary, so the script counts each block once.

test-coverage.sh:
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"
mkdir -p target
go test -race -count=1 -covermode=atomic -coverpkg=./... -coverprofile=target/cover.out ./...
read -r lc lt < <(grep -v -E '^mode:|/cmd/|\\.pb\\.go:|_gen\\.go:' target/cover.out \\
  | awk '{ s[$1] = $2; if ($3 > 0) hit[$1] = 1 } END { for (b in s) { t += s[b]; if (hit[b]) c += s[b] } print c + 0, t + 0 }')
bc=0
bt=0
for dir in $(go list -f '{{.Dir}}' ./internal/...); do
  line="$(go run github.com/rillig/gobco@v1.3.4 -branch "$dir" | grep '^Branch coverage:' || true)"
  [ -n "$line" ] || continue
  pair="\${line#Branch coverage: }"
  bc=$((bc + \${pair%/*}))
  bt=$((bt + \${pair#*/}))
done
lp="$(awk -v c="$lc" -v t="$lt" 'BEGIN { printf "%.1f", t ? 100 * c / t : 0 }')"
bp="$(awk -v c="$bc" -v t="$bt" 'BEGIN { printf "%.1f", t ? 100 * c / t : 0 }')"
echo "lines: $lc of $lt statements covered, $lp%"
echo "branches: $bc of $bt covered, $bp%"
awk -v p="$lp" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: line coverage $lp% is under 80%" >&2; exit 1; }
awk -v p="$bp" 'BEGIN { exit !(p >= 70) }' || { echo "ERROR: branch coverage $bp% is under 70%" >&2; exit 1; }
\`\`\`

## Cyclomatic complexity
* Tool: arborist-cli 0.2.x, binary \`arborist\`. Install with \`cargo install arborist-cli --locked\`.
* Never use \`--threshold\`: it gates cognitive complexity. Read \`cyclomatic\` from the JSON.
* Scan the module with \`--gitignore\`. \`_test.go\` files are in: a table test with branches in its loop body counts too.

test-complexity.sh:
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"
mkdir -p target
arborist . --gitignore --format json > target/complexity.json
echo "top 10 functions by cyclomatic complexity:"
jq -r '[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\\($p):\\(.start_line) \\(.name)"}]
  | sort_by(-.c) | .[:10][] | "\\(.c) \\(.at)"' target/complexity.json
jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\\($p):\\(.start_line) \\(.name) \\(.cyclomatic)"' \\
  target/complexity.json > target/over.txt
[ ! -s target/over.txt ] || { cat target/over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
echo "complexity gate passed: no function over 15"
\`\`\`

## Idiomatic tests in go
* Table tests: a slice of structs with \`name\`, input and \`want\`, one \`t.Run(tt.name, ...)\` per row. The row name is the rule.
* No assert library. \`if got != want { t.Errorf("Fee(%v) = %d, want %d", in, got, want) }\`. Use \`t.Fatalf\` when the next line cannot run. Compare slices with \`slices.Equal\`, structs with \`==\` or \`reflect.DeepEqual\`.
* Errors: \`errors.Is(err, ErrNotFound)\` for sentinels, \`errors.As(err, &target)\` for typed errors. Never compare \`err.Error()\` strings.
* Small interfaces defined by the consumer, faked by a hand written struct. No gomock, no mockery.
* Time: inject \`func() time.Time\` or a \`Clock\`. For code with timers and goroutines, wrap the test in \`synctest.Test\` from \`testing/synctest\`: time is fake inside the bubble and \`synctest.Wait()\` waits until every goroutine is blocked.
* \`t.Context()\` for a context that is cancelled when the test ends, \`t.Cleanup\` to stop containers and servers, \`t.TempDir()\` for files.
* \`t.Helper()\` in every helper that calls \`t.Fatal\`, such as \`insertInvoices\` and \`writeGolden\`, so the failure points at the test line. Call \`t.Fatal\` only from the test goroutine.
* \`t.Parallel()\` in tests that own their data. Every run uses \`-race\`.
* Golden files: a package level \`var update = flag.Bool("update", false, "rewrite golden files")\`. Review the diff of every rewritten file before commit.
* \`-count=1\` in scripts so cached results never count as a run.

## Do not test in go
* \`strings\`, \`strconv\`, \`sort\`, \`slices\`, \`maps\`, \`time.Parse\` layouts and \`encoding/json\` on plain structs. Test your function that uses them, with your edge inputs.
* \`net/http\` \`ServeMux\` routing (\`"GET /orders/{id}"\` matching, 405 on a wrong method). Test your handler with \`httptest\` and assert the status and body your code writes.
* \`database/sql\` and the driver: that \`Open\` works, that \`Scan\` fills a struct. Test your query against real Postgres.
* \`context\` cancellation, goroutine scheduling, \`sync.WaitGroup\` and channels. Test that your worker returns \`context.Canceled\` and the result it produces.
* \`log/slog\` output format, struct tags, zero values, constructors that only assign fields, \`String()\` on an enum with no logic.

## Bad vs Good

### 1. Name the rule in the table row
Bad
\`\`\`go
func TestFee(t *testing.T) {
	if Fee(9999) != 990 {
		t.Fail()
	}
}
\`\`\`
Good
\`\`\`go
func TestShippingFeeIsFreeFromOneHundredDollarsSoTheBannerPromiseHolds(t *testing.T) {
	tests := []struct {
		name  string
		total Cents
		want  Cents
	}{
		{"one cent below the threshold pays shipping", 9999, 990},
		{"exactly the threshold ships free", 10000, 0},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := Fee(tt.total); got != tt.want {
				t.Errorf("Fee(%d) = %d, want %d", tt.total, got, tt.want)
			}
		})
	}
}
\`\`\`

### 2. Hand written fake for a port you own
Bad
\`\`\`go
func TestPlace(t *testing.T) {
	ctrl := gomock.NewController(t)
	repo := mocks.NewMockOrderRepository(ctrl)
	repo.EXPECT().Save(gomock.Any(), gomock.Any()).Return(nil).Times(1)
	NewService(repo).Place(t.Context(), anOrder())
}
\`\`\`
Good
\`\`\`go
type memOrders struct {
	saved []Order
}

func (m *memOrders) Save(_ context.Context, o Order) error {
	m.saved = append(m.saved, o)
	return nil
}

func TestPlacedOrderIsStoredAsPendingSoTheWarehouseCanPickIt(t *testing.T) {
	orders := &memOrders{}

	if err := NewService(orders).Place(t.Context(), anOrder()); err != nil {
		t.Fatalf("Place: %v", err)
	}

	if len(orders.saved) != 1 || orders.saved[0].Status != Pending {
		t.Fatalf("saved = %+v, want one pending order", orders.saved)
	}
}
\`\`\`

### 3. Real Postgres in a container
Bad
\`\`\`go
func TestOverdue(t *testing.T) {
	db, _ := sql.Open("pgx", "postgres://app:app@localhost:5432/app")
	if got, _ := NewStore(db).Overdue(context.Background(), day(2026, 2, 1)); len(got) == 0 {
		t.Fatal("empty")
	}
}
\`\`\`
Good
\`\`\`go
//go:build integration

func TestOverdueSkipsPaidInvoicesSoPaidCustomersGetNoReminder(t *testing.T) {
	ctx := t.Context()
	ctr, err := postgres.Run(ctx, "postgres:18", postgres.WithDatabase("shop"), postgres.BasicWaitStrategies())
	testcontainers.CleanupContainer(t, ctr)
	if err != nil {
		t.Fatalf("start postgres: %v", err)
	}
	store := newMigratedStore(t, ctr.MustConnectionString(ctx, "sslmode=disable"))
	insertInvoices(t, store, anInvoice("paid", day(2026, 1, 1), true), anInvoice("late", day(2026, 1, 1), false))

	got, err := store.Overdue(ctx, day(2026, 2, 1))

	if err != nil || len(got) != 1 || got[0].ID != "late" {
		t.Fatalf("Overdue = %v, %v, want only invoice late", got, err)
	}
}
\`\`\`

### 4. Inject the clock
Bad
\`\`\`go
func TestTrial(t *testing.T) {
	acc := StartTrial()
	if !acc.TrialActive() {
		t.Fatal("trial not active")
	}
}
\`\`\`
Good
\`\`\`go
func TestTrialEndsAfterFourteenDaysSoFreeUsersStartPaying(t *testing.T) {
	started := time.Date(2026, 3, 1, 9, 0, 0, 0, time.UTC)
	acc := StartTrial(started)

	if acc.TrialActive(started.AddDate(0, 0, 14)) {
		t.Fatal("trial still active on day 14, want ended")
	}
}
\`\`\`

### 5. Assert the exact error
Bad
\`\`\`go
func TestFind(t *testing.T) {
	_, err := svc.Find(t.Context(), "nope")
	if err == nil {
		t.Fatal("want error")
	}
}
\`\`\`
Good
\`\`\`go
func TestMissingOrderIsNotFoundSoTheAPIAnswers404Not500(t *testing.T) {
	_, err := NewService(&memOrders{}).Find(t.Context(), "nope")

	if !errors.Is(err, ErrNotFound) {
		t.Fatalf("Find error = %v, want ErrNotFound", err)
	}
}
\`\`\`

### 6. Property-based invariant with rapid
Bad
\`\`\`go
func TestSplit(t *testing.T) {
	if got := SplitBill(100, 3); !slices.Equal(got, []Cents{34, 33, 33}) {
		t.Fatalf("got %v", got)
	}
}
\`\`\`
Good
\`\`\`go
func TestSplitBillNeverLosesACentSoTheSharesAlwaysAddUp(t *testing.T) {
	rapid.Check(t, func(t *rapid.T) {
		total := Cents(rapid.Int64Range(0, 10_000_000).Draw(t, "total"))
		people := rapid.IntRange(1, 50).Draw(t, "people")

		shares := SplitBill(total, people)

		if len(shares) != people || sum(shares) != total {
			t.Fatalf("SplitBill(%d, %d) = %v, want %d shares adding up to %d", total, people, shares, people, total)
		}
	})
}
\`\`\`

### 7. Golden file for a big output
Bad
\`\`\`go
func TestReport(t *testing.T) {
	out := MonthlyReport(marchSales())
	if !strings.Contains(out, "total") {
		t.Fatal("no total")
	}
}
\`\`\`
Good
\`\`\`go
var update = flag.Bool("update", false, "rewrite golden files")

func TestMonthlyReportKeepsItsCSVLayoutSoTheFinanceImportDoesNotBreak(t *testing.T) {
	got := []byte(MonthlyReport(marchSales()))
	golden := filepath.Join("testdata", t.Name()+".golden")
	if *update {
		writeGolden(t, golden, got)
	}

	want, err := os.ReadFile(golden)

	if err != nil || !bytes.Equal(got, want) {
		t.Fatalf("report differs from %s (run with -update to rewrite):\\n%s", golden, got)
	}
}
\`\`\`

### 8. Fuzz target with a round trip
Bad
\`\`\`go
func FuzzParseOrder(f *testing.F) {
	f.Fuzz(func(t *testing.T, data []byte) {
		ParseOrder(data)
	})
}
\`\`\`
Good
\`\`\`go
func FuzzParseOrderRoundTripsSoNoOrderIsChangedOnTheWire(f *testing.F) {
	f.Add([]byte(\`{"sku":"pen","qty":2}\`))
	f.Fuzz(func(t *testing.T, data []byte) {
		order, err := ParseOrder(data)
		if err != nil {
			return
		}
		again, err := ParseOrder(EncodeOrder(order))
		if err != nil || again != order {
			t.Fatalf("round trip of %q gave %+v, %v, want %+v", data, again, err, order)
		}
	})
}
\`\`\`
The bad target only finds panics. The good one has a seed and checks that what parses also survives encoding.

### 9. Do not test the router, test your handler
Bad
\`\`\`go
func TestRoute(t *testing.T) {
	rec := httptest.NewRecorder()
	NewRouter(nil).ServeHTTP(rec, httptest.NewRequest(http.MethodPost, "/orders/1", nil))
	if rec.Code != http.StatusMethodNotAllowed {
		t.Fatal("want 405")
	}
}
\`\`\`
Good
\`\`\`go
func TestGettingAnUnknownOrderAnswers404SoClientsDoNotRetry(t *testing.T) {
	srv := httptest.NewServer(NewRouter(NewService(&memOrders{})))
	t.Cleanup(srv.Close)

	resp, err := srv.Client().Get(srv.URL + "/orders/nope")

	if err != nil || resp.StatusCode != http.StatusNotFound {
		t.Fatalf("GET /orders/nope = %v, %v, want 404", resp, err)
	}
}
\`\`\`

### 10. Do not test the standard library
Bad
\`\`\`go
func TestSplitString(t *testing.T) {
	if got := strings.Split("a,b", ","); len(got) != 2 {
		t.Fatal("bad split")
	}
}
\`\`\`
Good
\`\`\`go
func TestSkuListIgnoresBlanksAndSpacesSoAPastedListImportsCleanly(t *testing.T) {
	got := ParseSkuList(" pen , ,ink,")

	if !slices.Equal(got, []string{"pen", "ink"}) {
		t.Fatalf("ParseSkuList = %q, want [pen ink]", got)
	}
}
\`\`\`

### 11. Fake time with synctest instead of sleep
Bad
\`\`\`go
func TestRetry(t *testing.T) {
	gw := &flakyGateway{failures: 2}
	go ChargeWithRetry(context.Background(), gw, aPayment())
	time.Sleep(5 * time.Second)
	if gw.calls != 3 {
		t.Fatalf("calls = %d", gw.calls)
	}
}
\`\`\`
Good
\`\`\`go
func TestChargeRetriesTwiceWithBackoffSoAShortGatewayBlipDoesNotLoseTheSale(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		gw := &flakyGateway{failures: 2}

		receipt, err := ChargeWithRetry(t.Context(), gw, aPayment())

		if err != nil || receipt.Attempts != 3 {
			t.Fatalf("ChargeWithRetry = %+v, %v, want 3 attempts", receipt, err)
		}
	})
}
\`\`\`
Inside the \`synctest\` bubble the backoff \`time.Sleep\` uses a fake clock, so the test runs in microseconds and has no data race.

### 12. Test data builder with options
Bad
\`\`\`go
order := Order{
	ID: "o-1", CustomerID: "c-1", Items: []Item{{SKU: "a", Qty: 1, Price: 1000}},
	Country: "US", Status: New, CreatedAt: time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC),
}
\`\`\`
Good
\`\`\`go
func anOrder(opts ...func(*Order)) Order {
	o := Order{
		ID: "o-1", CustomerID: "c-1", Items: []Item{{SKU: "a", Qty: 1, Price: 1000}},
		Country: "US", Status: New, CreatedAt: time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC),
	}
	for _, opt := range opts {
		opt(&o)
	}
	return o
}

func shippedTo(country string) func(*Order) {
	return func(o *Order) { o.Country = country }
}

func TestBrazilianOrdersPaySixtyPercentImportTaxSoCustomsReleasesTheParcel(t *testing.T) {
	if got := ImportTax(anOrder(shippedTo("BR"))); got != 600 {
		t.Fatalf("ImportTax = %d, want 600", got)
	}
}
\`\`\`
`,jr=`# java tests

## Stack
* JUnit 6.1.x
* AssertJ 3.x
* Testcontainers 2.x
* Spring Boot Test 4.2.0
* jqwik 1.10.x
* Golden files (no snapshot library)
* Jazzer (jazzer-junit)
* PIT 1.x with pitest-junit5-plugin
* JaCoCo 0.8.x
* arborist-cli 0.2.x

## Layout
* Unit, property-based and golden tests: \`src/test/java/<package>/<Class>Test.java\`, run by Surefire. Builders: \`<Thing>Builder.java\` with a static \`a<Thing>()\`.
* Integration and chaos tests: \`src/test/java/<package>/<Class>IT.java\`, run by Failsafe. Chaos tests end in \`ChaosIT\`.
* Golden files: \`src/test/resources/golden/<name>.txt\` or \`.json\`.
* Fuzz tests: \`src/test/java/<package>/<Class>FuzzTest.java\`, seeds in \`src/test/resources/<package path>/<Class>FuzzTestInputs/<method>/\`.
* Shared tools outside Maven: \`e2e/\`, \`e2e/visual/\`, \`contract/\`, \`stress/\`, \`chaos/\` at the repo root.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | JUnit 6.1 and AssertJ | \`src/test/java\`, \`*Test\` | \`mvn test\` |
| integration | Testcontainers 2 Postgres with Spring Boot Test 4.2.0 | \`src/test/java\`, \`*IT\` | \`mvn verify\` |
| e2e | shared: Playwright 1.x | \`e2e/\` | \`npx playwright test e2e\` |
| contract | shared: Schemathesis 4.x in podman against \`openapi.yml\`, Pact only when other teams consume the API | \`contract/\` | \`podman run --rm -v "$PWD:/work:ro" docker.io/schemathesis/schemathesis:stable run /work/openapi.yml --url http://host.containers.internal:8080 --checks all\` |
| property-based | jqwik 1.10.x | \`src/test/java\`, \`*Test\` | \`mvn test\` |
| snapshot | golden files with AssertJ | \`src/test/resources/golden\` | \`mvn test\`, refresh with \`UPDATE_GOLDEN=1 mvn test\` |
| css | shared: Playwright 1.x \`toHaveScreenshot\` | \`e2e/visual/\` | \`npx playwright test e2e/visual\` |
| fuzz | Jazzer \`@FuzzTest\` | \`src/test/java\`, \`*FuzzTest\` | \`JAZZER_FUZZ=1 mvn test -Dtest=OrderCsvFuzzTest\` |
| stress | shared: k6 1.x | \`stress/\` | \`k6 run stress/orders.ts\` |
| chaos | Toxiproxy 2.x through the Testcontainers Toxiproxy module, Chaos Mesh 2.x on Kubernetes | \`*ChaosIT\`, \`chaos/\` | \`mvn verify -Dit.test=*ChaosIT\` |
| mutation | PIT 1.x | \`pom.xml\` only | \`mvn test-compile org.pitest:pitest-maven:mutationCoverage\` |

* jqwik 1.10.x and Jazzer do not state JUnit 6 support yet. Next to JUnit 6.1, check that the Surefire report lists the jqwik and Jazzer tests. 0 of them is a failure. Without \`JAZZER_FUZZ=1\`, \`mvn test\` replays each \`@FuzzTest\` seed as a regression test.

PIT in \`pom.xml\`, the build fails when fewer than 70% of mutants are killed:
\`\`\`xml
<plugin>
  <groupId>org.pitest</groupId>
  <artifactId>pitest-maven</artifactId>
  <version>1.30.2</version>
  <dependencies>
    <dependency><groupId>org.pitest</groupId><artifactId>pitest-junit5-plugin</artifactId><version>1.2.3</version></dependency>
  </dependencies>
  <configuration>
    <targetClasses><param>shop.acme.*</param></targetClasses>
    <mutationThreshold>70</mutationThreshold>
  </configuration>
</plugin>
\`\`\`

## Coverage
JaCoCo runs on \`mvn verify\`. \`prepare-agent\` sets \`argLine\` for Surefire and Failsafe, so unit and integration tests write to one \`jacoco.exec\`. If Surefire sets its own \`argLine\`, start it with \`@{argLine}\`. \`test-coverage.sh\` lets the check report instead of halting, reads \`jacoco.csv\` and gates line and branch on their own.
\`\`\`xml
<plugin>
  <groupId>org.jacoco</groupId>
  <artifactId>jacoco-maven-plugin</artifactId>
  <version>0.8.14</version>
  <configuration>
    <excludes><exclude>**/Application.class</exclude><exclude>**/*Request.class</exclude><exclude>**/*Response.class</exclude></excludes>
  </configuration>
  <executions>
    <execution><id>prepare</id><goals><goal>prepare-agent</goal></goals></execution>
    <execution><id>report</id><phase>verify</phase><goals><goal>report</goal></goals></execution>
    <execution>
      <id>check</id>
      <phase>verify</phase>
      <goals><goal>check</goal></goals>
      <configuration>
        <rules>
          <rule>
            <element>BUNDLE</element>
            <limits>
              <limit><counter>LINE</counter><value>COVEREDRATIO</value><minimum>0.80</minimum></limit>
              <limit><counter>BRANCH</counter><value>COVEREDRATIO</value><minimum>0.70</minimum></limit>
            </limits>
          </rule>
        </rules>
      </configuration>
    </execution>
  </executions>
</plugin>
\`\`\`
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"

mvn -q verify -Djacoco.haltOnFailure=false
csv=target/site/jacoco/jacoco.csv
[ -s "$csv" ] || { echo "ERROR: no JaCoCo report at $csv" >&2; exit 1; }

read -r lines_covered lines_total branches_covered branches_total < <(
  awk -F, 'NR > 1 { lc += $9; lt += $8 + $9; bc += $7; bt += $6 + $7 } END { print lc, lt, bc, bt }' "$csv")

gate() {
  local name="$1" covered="$2" total="$3" min="$4"
  [ "$total" -gt 0 ] || { echo "ERROR: 0 $name measured" >&2; exit 1; }
  local pct=$(( covered * 100 / total ))
  echo "$name coverage: $pct% ($covered of $total), gate $min%"
  [ "$pct" -ge "$min" ] || { echo "ERROR: $name coverage $pct% is under $min%" >&2; exit 1; }
}

gate line "$lines_covered" "$lines_total" 80
gate branch "$branches_covered" "$branches_total" 70
\`\`\`

## Cyclomatic complexity
arborist-cli reads Java with no config. Its \`--threshold\` flag is cognitive complexity, so the script reads the JSON. Target 10, fail above 15, test code included.
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"

report="$(arborist src --gitignore --format json)"
count="$(jq '[.[] | .functions[]] | length' <<< "$report")"
[ "$count" -gt 0 ] || { echo "ERROR: arborist found 0 functions" >&2; exit 1; }

echo "top 10 of $count functions by cyclomatic complexity:"
jq -r '[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\\($p):\\(.start_line)", n: .name}]
  | sort_by(-.c) | .[:10][] | "\\(.c) \\(.at) \\(.n)"' <<< "$report"

jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\\($p):\\(.start_line) \\(.name) \\(.cyclomatic)"' <<< "$report" > over.txt
[ ! -s over.txt ] || { cat over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
echo "OK: no function over cyclomatic 15"
\`\`\`

## Idiomatic tests in java
* Name test methods as a sentence in camelCase that says the rule and why: \`expiredCouponIsRejectedSoOldPromotionsCannotBeReused\`. No \`@DisplayName\` needed.
* Use AssertJ only. \`assertThat(x).isEqualTo(y)\` reads in the right order and prints both values. No JUnit \`assertEquals\`, no Hamcrest.
* Compare \`BigDecimal\` with \`isEqualByComparingTo("45.00")\`. \`isEqualTo\` also compares the scale, so \`45.0\` and \`45.00\` differ.
* Check errors with \`assertThatThrownBy(...).isInstanceOf(X.class).hasMessage(...)\` or \`assertThatExceptionOfType(X.class)\`.
* Wait for async results with AssertJ \`succeedsWithin(Duration)\` on a \`CompletableFuture\`. No \`Thread.sleep\`.
* Pass \`java.time.Clock\` into the class. In tests use \`Clock.fixed\` at a literal instant, or a small \`TestClock\` subclass with an \`advance(Duration)\` method when one test needs time to move.
* Fakes are plain classes that implement your port interface with a \`List\` or \`Map\` inside. Mockito is not in the stack.
* A domain rule gets \`new\` and a plain JUnit test. Load Spring only for code that needs it: \`@WebMvcTest\` for a controller and its advice, \`@DataJdbcTest\` for a repository, \`@SpringBootTest\` for one wiring smoke test.
* In Boot 4, \`@DataJdbcTest\` lives in \`spring-boot-data-jdbc-test\` (\`org.springframework.boot.data.jdbc.test.autoconfigure\`) and \`@WebMvcTest\` in \`spring-boot-webmvc-test\`. Add the module, not only \`spring-boot-starter-test\`.
* Testcontainers 2 renamed the modules: \`org.testcontainers:testcontainers-postgresql\` with \`org.testcontainers.postgresql.PostgreSQLContainer\`, no generic type. Add \`@ServiceConnection\` so Spring reads the URL, user and password, and make the container \`static\` with the production tag, such as \`postgres:18\`. Seed data with \`@Sql\` or a builder, never a shared dump.
* Use \`@ParameterizedTest\` with \`@CsvSource\` for edge tables: empty, one, limit, limit plus one.
* jqwik \`@Property\` methods use \`@ForAll\` with \`@IntRange\`, \`@BigRange\` or \`@StringLength\` so the inputs match the domain. A failing run prints the seed. Put it in \`@Property(seed = "...")\` while you fix the bug, then remove it.

## Do not test in java
* \`java.util\` collections (\`List.of\`, \`Map.of\`, \`ArrayList.add\`, \`Collections.sort\`), \`Optional\`, \`Stream\` operations, \`String.format\`, \`BigDecimal.setScale\`, \`LocalDate.parse\`. Test the rule that uses them, such as the split that keeps every cent.
* \`record\` accessors, \`equals\`, \`hashCode\` and \`toString\`, \`enum.valueOf\`, getters, setters, \`main\` and DTOs. Test a compact constructor only when it rejects bad input. Leave the rest out of JaCoCo.
* Spring injection: a test that \`@Autowired\` a bean and asserts \`isNotNull()\`. One \`@SpringBootTest\` that starts the context covers wiring for the whole app.
* Spring Data JDBC derived methods such as \`findById\`, \`save\` and \`deleteAll\`. Test your own \`@Query\` SQL against real Postgres.
* \`@Transactional\` rollback, \`@Valid\` with \`@NotNull\` on a field, Jackson mapping a plain field, \`@ConfigurationProperties\` binding a plain value. Test your custom \`ConstraintValidator\`, your \`@RestControllerAdvice\` mapping and your Jackson customizations.
* HikariCP pool settings and Postgres constraints you did not write.

## Bad vs Good

### 1. Name the rule and why
Bad
\`\`\`java
@Test
void test1() {
    assertThat(shipping.fee(new BigDecimal("100.00"))).isEqualByComparingTo("0.00");
}
\`\`\`
Good
\`\`\`java
@Test
void ordersOfOneHundredOrMoreShipFreeSoTheBannerPromiseIsKept() {
    assertThat(shipping.fee(new BigDecimal("100.00"))).isEqualByComparingTo("0.00");
}
\`\`\`

### 2. Hand written fake, no Spring context for a domain rule
Bad
\`\`\`java
@SpringBootTest
class CheckoutTest {
    @MockitoBean
    PaymentGateway gateway;
    @Autowired
    Checkout checkout;

    @Test
    void pay() {
        when(gateway.charge(any())).thenReturn(new Receipt("r-1"));
        checkout.pay(cart);
        verify(gateway).charge(any());
    }
}
\`\`\`
Good
\`\`\`java
final class InMemoryPaymentGateway implements PaymentGateway {
    final List<Payment> charges = new ArrayList<>();

    @Override
    public Receipt charge(Payment payment) {
        charges.add(payment);
        return new Receipt("r-" + charges.size());
    }
}

@Test
void payingACartChargesItsTotalOnceSoTheBuyerIsNeverBilledTwice() {
    var gateway = new InMemoryPaymentGateway();

    new Checkout(gateway).pay(aCart().withItem("book", "45.00").build());

    assertThat(gateway.charges).extracting(Payment::amount).containsExactly(new BigDecimal("45.00"));
}
\`\`\`

### 3. Real Postgres with Testcontainers
Bad
\`\`\`java
@DataJdbcTest
@AutoConfigureTestDatabase(replace = Replace.ANY)
class InvoiceRepositoryTest {
}
\`\`\`
Good
\`\`\`java
@DataJdbcTest
@Testcontainers
@AutoConfigureTestDatabase(replace = Replace.NONE)
class InvoiceRepositoryIT {
    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:18");
    @Autowired
    InvoiceRepository invoices;

    @Test
    @Sql(statements = "insert into invoice(id, due, paid) values ('paid', '2026-01-01', true), ('late', '2026-01-01', false)")
    void overdueSkipsPaidInvoicesSoPaidCustomersGetNoReminder() {
        var overdue = invoices.findOverdue(LocalDate.parse("2026-02-01"));

        assertThat(overdue).extracting(Invoice::id).containsExactly("late");
    }
}
\`\`\`

### 4. Inject the clock
Bad
\`\`\`java
@Test
void tokenExpires() throws InterruptedException {
    var token = tokens.issue("ana");
    Thread.sleep(61_000);
    assertThat(tokens.isExpired(token)).isTrue();
}
\`\`\`
Good
\`\`\`java
@Test
void tokenExpiresSixtySecondsAfterIssueSoAStolenTokenStopsWorking() {
    var issued = Instant.parse("2026-01-01T12:00:00Z");
    var token = new Token("ana", issued);
    var tokens = new Tokens(Clock.fixed(issued.plusSeconds(61), ZoneOffset.UTC));

    assertThat(tokens.isExpired(token)).isTrue();
}
\`\`\`

### 5. Assert the exact error
Bad
\`\`\`java
@Test
void reserveTooMany() {
    assertThrows(Exception.class, () -> stock.reserve("pen", 11));
}
\`\`\`
Good
\`\`\`java
@Test
void reservingMoreThanOnHandFailsWithTheMissingCountSoTheUiCanOfferTheRest() {
    var stock = new Stock(Map.of("pen", 10));

    assertThatThrownBy(() -> stock.reserve("pen", 11))
            .isInstanceOf(InsufficientStock.class)
            .hasMessage("pen: asked 11, on hand 10");
}
\`\`\`

### 6. Property-based test with jqwik
Bad
\`\`\`java
@Test
void split() {
    assertThat(Bill.split(100, 3)).containsExactly(34, 33, 33);
}
\`\`\`
Good
\`\`\`java
@Property
void splittingABillKeepsEveryCentSoTheSharesAlwaysAddUpToTheTotal(
        @ForAll @IntRange(min = 0, max = 1_000_000) int cents,
        @ForAll @IntRange(min = 1, max = 50) int people) {
    var shares = Bill.split(cents, people);

    assertThat(shares.stream().mapToInt(Integer::intValue).sum()).isEqualTo(cents);
}
\`\`\`

### 7. Golden file for a big output
Bad
\`\`\`java
@Test
void statement() {
    var text = Statement.render(account, YearMonth.of(2026, 1));
    assertThat(text).contains("Total");
}
\`\`\`
Good
\`\`\`java
final class Golden {
    private static final Path DIR = Path.of("src/test/resources/golden");

    static void assertMatches(String name, String actual) throws IOException {
        var file = DIR.resolve(name);
        if (System.getenv("UPDATE_GOLDEN") != null) {
            Files.writeString(file, actual);
        }
        assertThat(actual).isEqualTo(Files.readString(file));
    }
}

@Test
void monthlyStatementLayoutStaysStableSoTheBankImportKeepsReadingIt() throws IOException {
    var account = anAccount().withPayment("2026-01-05", "120.00").withPayment("2026-01-20", "80.00").build();
    Golden.assertMatches("statement-2026-01.txt", Statement.render(account, YearMonth.of(2026, 1)));
}
\`\`\`

### 8. Fuzz target that checks something
Bad
\`\`\`java
@FuzzTest
void fuzz(FuzzedDataProvider data) {
    try {
        OrderCsv.parse(data.consumeRemainingAsString());
    } catch (Exception e) {
    }
}
\`\`\`
Good
\`\`\`java
@FuzzTest(maxDuration = "60s")
void anyUploadIsParsedOrRejectedWithALineNumberSoBadFilesNeverCrashTheImport(FuzzedDataProvider data) {
    switch (OrderCsv.parse(data.consumeRemainingAsString())) {
        case Parsed parsed -> assertThat(OrderCsv.parse(OrderCsv.write(parsed.orders()))).isEqualTo(parsed);
        case Rejected rejected -> assertThat(rejected.line()).isPositive();
    }
}
\`\`\`

### 9. Test your code, not Spring
Bad
\`\`\`java
@SpringBootTest
class OrderServiceWiringTest {
    @Autowired
    OrderService service;
    @Test
    void serviceIsInjected() {
        assertThat(service).isNotNull();
    }
}
\`\`\`
Good
\`\`\`java
@WebMvcTest(OrderController.class)
@Import({OrderService.class, InMemoryOrderRepository.class, ApiErrors.class})
class OrderControllerTest {
    @Autowired
    MockMvcTester mvc;

    @Test
    void unknownOrderAnswers404WithProblemDetailSoClientsCanTellItFromAServerBug() {
        assertThat(mvc.get().uri("/orders/{id}", "o-404"))
                .hasStatus(HttpStatus.NOT_FOUND)
                .bodyJson().extractingPath("$.detail").isEqualTo("order o-404 not found");
    }
}
\`\`\`

### 10. Test your rule, not the JDK
Bad
\`\`\`java
@Test
void rounding() {
    assertThat(new BigDecimal("10.005").setScale(2, RoundingMode.HALF_EVEN)).isEqualByComparingTo("10.00");
}
\`\`\`
Good
\`\`\`java
@Test
void tenDollarsSplitThreeWaysGivesTheExtraCentToTheFirstShareSoNoCentIsLost() {
    assertThat(Money.of("10.00").splitInto(3)).containsExactly(Money.of("3.34"), Money.of("3.33"), Money.of("3.33"));
}
\`\`\`

### 11. Wait for the result, do not sleep
Bad
\`\`\`java
@Test
void publishes() throws InterruptedException {
    outbox.enqueue(new OrderPlaced("o-1"));
    Thread.sleep(2000);
    assertThat(bus.events()).hasSize(1);
}
\`\`\`
Good
\`\`\`java
@Test
void outboxPublishesEachPlacedOrderSoTheWarehouseSeesEveryOrder() {
    CompletableFuture<Event> published = bus.next();
    outbox.enqueue(new OrderPlaced("o-1"));
    assertThat(published).succeedsWithin(Duration.ofSeconds(5)).isEqualTo(new OrderPlaced("o-1"));
}
\`\`\`

### 12. Test data builder
Bad
\`\`\`java
var order = new Order("o-1", "c-1", List.of(new Line("book", 1, new BigDecimal("10.00"))),
        new Address("Main St", "1", "Porto Alegre", "RS", "90000-000", "BR"), Status.NEW, Instant.parse("2026-01-01T00:00:00Z"), null);
\`\`\`
Good
\`\`\`java
final class OrderBuilder {
    private String country = "US";

    static OrderBuilder anOrder() {
        return new OrderBuilder();
    }
    OrderBuilder withCountry(String country) {
        this.country = country;
        return this;
    }
    Order build() {
        return new Order("o-1", "c-1", List.of(Line.of("book", "10.00")), Address.in(country), Status.NEW, Instant.parse("2026-01-01T00:00:00Z"), null);
    }
}

@Test
void ordersToBrazilPayImportDutySoTheLandedCostIsShownBeforePayment() {
    assertThat(duties.of(anOrder().withCountry("BR").build())).isEqualByComparingTo("6.00");
}
\`\`\`
`,Mr=`# kotlin tests

## Stack
* Kotest 6.1.x (runner, assertions, property)
* Testcontainers 2.x with kotest-extensions-testcontainers
* Spring Boot Test 4.2.0 with kotest-extensions-spring
* Golden files (no snapshot library)
* Jazzer (jazzer-junit)
* PIT 1.x with kotest-extensions-pitest
* Kover 0.9.x
* arborist-cli 0.2.x

## Layout
* Unit, property-based and golden tests: \`src/test/kotlin/<package>/<Thing>Test.kt\`, one \`FunSpec\` per file.
* Integration and chaos tests: \`src/test/kotlin/<package>/<Thing>IT.kt\`, run by the \`integrationTest\` task. Chaos tests end in \`ChaosIT\`.
* Golden files: \`src/test/resources/golden/\`.
* Fuzz tests: \`src/test/kotlin/<package>/<Thing>FuzzTest.kt\`, a JUnit Jupiter class, because Jazzer runs on Jupiter, not on Kotest.
* Test data: \`src/test/kotlin/<package>/TestData.kt\` with factory functions that use default arguments.
* Shared tools outside Gradle: \`e2e/\`, \`e2e/visual/\`, \`contract/\`, \`stress/\`, \`chaos/\` at the repo root.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | Kotest 6.1 \`FunSpec\` and assertions | \`*Test.kt\` | \`./gradlew test\` |
| integration | Testcontainers 2 Postgres through kotest-extensions-testcontainers | \`*IT.kt\` | \`./gradlew integrationTest\` |
| e2e | shared: Playwright 1.x | \`e2e/\` | \`npx playwright test e2e\` |
| contract | shared: Schemathesis 4.x in podman against \`openapi.yml\`, Pact only when other teams consume the API | \`contract/\` | \`podman run --rm -v "$PWD:/work:ro" docker.io/schemathesis/schemathesis:stable run /work/openapi.yml --url http://host.containers.internal:8080 --checks all\` |
| property-based | Kotest property (\`checkAll\`, \`Arb\`) | \`*Test.kt\` | \`./gradlew test\` |
| snapshot | golden files with Kotest \`shouldBe\` | \`src/test/resources/golden\` | \`./gradlew test\`, refresh with \`UPDATE_GOLDEN=1 ./gradlew test\` |
| css | shared: Playwright 1.x \`toHaveScreenshot\` | \`e2e/visual/\` | \`npx playwright test e2e/visual\` |
| fuzz | Jazzer \`@FuzzTest\` in a JUnit Jupiter class | \`*FuzzTest.kt\` | \`JAZZER_FUZZ=1 ./gradlew test --tests "*OrderCsvFuzzTest"\` |
| stress | shared: k6 1.x | \`stress/\` | \`k6 run stress/orders.ts\` |
| chaos | Toxiproxy 2.x through the Testcontainers Toxiproxy module, Chaos Mesh 2.x on Kubernetes | \`*ChaosIT.kt\`, \`chaos/\` | \`./gradlew integrationTest --tests "*ChaosIT"\` |
| mutation | PIT 1.x through \`info.solidsoft.pitest\` with kotest-extensions-pitest | \`build.gradle.kts\` | \`./gradlew pitest\` |

Test tasks and tools in \`build.gradle.kts\`. Kotest and the Jupiter engine both run on the JUnit Platform, so Jazzer tests run next to the specs. Pick the Jupiter engine version that matches the JUnit Platform Kotest brings, check with \`./gradlew dependencies\`.
\`\`\`kotlin
val kotest = "6.1.0"

dependencies {
    testImplementation("io.kotest:kotest-runner-junit5:$kotest")
    testImplementation("io.kotest:kotest-assertions-core:$kotest")
    testImplementation("io.kotest:kotest-property:$kotest")
    testImplementation("io.kotest:kotest-extensions-testcontainers:$kotest")
    testImplementation("org.testcontainers:testcontainers-postgresql:2.0.5")
    testImplementation("com.code-intelligence:jazzer-junit:0.30.0")
    pitest("io.kotest:kotest-extensions-pitest:$kotest")
}

tasks.test {
    useJUnitPlatform()
    exclude("**/*IT.class")
}

val integrationTest by tasks.registering(Test::class) {
    useJUnitPlatform()
    testClassesDirs = sourceSets.test.get().output.classesDirs
    classpath = sourceSets.test.get().runtimeClasspath
    include("**/*IT.class")
    shouldRunAfter(tasks.test)
}

pitest {
    targetClasses.set(listOf("shop.acme.*"))
    excludedTestClasses.set(listOf("*IT"))
    mutationThreshold.set(70)
}
\`\`\`

## Coverage
Kover 0.9.x measures every \`Test\` task. \`./gradlew koverVerify\` fails the build under either bound.
\`\`\`kotlin
import kotlinx.kover.gradle.plugin.dsl.CoverageUnit

kover {
    reports {
        filters {
            excludes {
                classes("shop.acme.ApplicationKt", "*Request", "*Response")
            }
        }
        verify {
            rule {
                minBound(80, CoverageUnit.LINE)
                minBound(70, CoverageUnit.BRANCH)
            }
        }
    }
}
\`\`\`

\`test-coverage.sh\` reads the report level counters of the Kover XML report (JaCoCo format) and gates line and branch on their own:
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"

./gradlew --quiet koverXmlReport
xml=build/reports/kover/report.xml
[ -s "$xml" ] || { echo "ERROR: no Kover report at $xml" >&2; exit 1; }

counter() {
  grep -o "<counter type=\\"$1\\" missed=\\"[0-9]*\\" covered=\\"[0-9]*\\"/>" "$xml" | tail -1 | grep -oE '[0-9]+' | tr '\\n' ' '
}

gate() {
  local name="$1" covered="$2" total="$3" min="$4"
  [ "$total" -gt 0 ] || { echo "ERROR: 0 $name measured" >&2; exit 1; }
  local pct=$(( covered * 100 / total ))
  echo "$name coverage: $pct% ($covered of $total), gate $min%"
  [ "$pct" -ge "$min" ] || { echo "ERROR: $name coverage $pct% is under $min%" >&2; exit 1; }
}

read -r line_missed line_covered <<< "$(counter LINE)"
read -r branch_missed branch_covered <<< "$(counter BRANCH)"
gate line "$line_covered" "$(( line_missed + line_covered ))" 80
gate branch "$branch_covered" "$(( branch_missed + branch_covered ))" 70
\`\`\`

## Cyclomatic complexity
arborist-cli reads Kotlin with no config. Its \`--threshold\` flag is cognitive complexity, so the script reads the JSON. Target 10, fail above 15, specs included.
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"

report="$(arborist src --gitignore --format json)"
count="$(jq '[.[] | .functions[]] | length' <<< "$report")"
[ "$count" -gt 0 ] || { echo "ERROR: arborist found 0 functions" >&2; exit 1; }

echo "top 10 of $count functions by cyclomatic complexity:"
jq -r '[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\\($p):\\(.start_line)", n: .name}]
  | sort_by(-.c) | .[:10][] | "\\(.c) \\(.at) \\(.n)"' <<< "$report"

jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\\($p):\\(.start_line) \\(.name) \\(.cyclomatic)"' <<< "$report" > over.txt
[ ! -s over.txt ] || { cat over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
echo "OK: no function over cyclomatic 15"
\`\`\`

## Idiomatic tests in kotlin
* One spec style per project: \`FunSpec\` with \`test("the rule and why")\`. The name is a plain sentence.
* Use Kotest matchers: \`shouldBe\`, \`shouldContainExactly\`, \`shouldHaveSize\`. \`shouldThrow<T> { }\` returns the exception, so assert its fields.
* Test bodies are already \`suspend\`. Call suspend functions directly. No \`runBlocking\` in a spec.
* Edge tables use \`withTests(...)\` in a \`FunSpec\` (Kotest 6.1 data tests, built into the framework). Rows are data classes or \`Pair\`s.
* Property tests use \`checkAll(Arb...)\` with assertions inside. \`forAll\` needs a \`Boolean\` result. A failure prints the seed. Replay it with \`checkAll(PropTestConfig(seed = ...), ...)\` while you fix the bug, then remove the seed.
* Wait for async results with \`eventually(5.seconds) { }\` from \`io.kotest.assertions.nondeterministic\`. No \`Thread.sleep\`, no \`delay\`.
* Fakes are classes that implement your port interface over a \`mutableListOf\`. MockK is not in the stack.
* Build test data with factory functions that have default arguments, \`anOrder(country = "BR")\`, and \`copy\` for one more change.
* Vals declared at spec level are shared by every test in the spec. Create fakes and mutable state inside the test, or in a function the test calls.
* \`install(JdbcDatabaseContainerSpecExtension(postgres))\` starts Postgres once per spec and hands back a HikariCP \`DataSource\`.
* Spring slices (\`@WebMvcTest\`, \`@DataJdbcTest\`) need the Kotest Spring extension from \`kotest-extensions-spring\`. Prefer plain constructors, load Spring only for controllers, advice and repositories.
* Jazzer \`@FuzzTest\` methods use camelCase names, since Jazzer turns the name into the seed folder.

## Do not test in kotlin
* \`data class\` \`equals\`, \`hashCode\`, \`toString\`, \`copy\` and \`componentN\`. \`@JvmInline value class\` wrapping. Default and named arguments.
* Null safety (\`?.\`, \`?:\`), \`lazy\`, \`sealed\` \`when\` exhaustiveness (the compiler checks it), \`require\` and \`check\` themselves. Test the rule that calls them, such as a paid order that cannot be cancelled.
* \`kotlin.collections\` (\`filter\`, \`map\`, \`sortedBy\`, \`groupBy\`, \`sum\`) and \`kotlinx.coroutines\` (\`launch\`, \`delay\`, \`withTimeout\`).
* Spring injection, Spring Data derived methods (\`findById\`, \`save\`), \`@ConfigurationProperties\` binding a plain value, \`@Transactional\` rollback. Test your own \`@Query\` SQL against real Postgres and your \`@RestControllerAdvice\` mapping.
* Jackson with the Kotlin module reading a plain data class. Test your own serializers and naming rules.
* \`main\`, DTOs and generated code. Leave them out of Kover with \`filters\`.

## Bad vs Good

### 1. Name the rule and why
Bad
\`\`\`kotlin
test("fee") {
    shipping.fee(Money("100.00")) shouldBe Money("0.00")
}
\`\`\`
Good
\`\`\`kotlin
test("orders of 100 or more ship free so the banner promise is kept") {
    shipping.fee(Money("100.00")) shouldBe Money("0.00")
}
\`\`\`

### 2. Hand written fake for the port you own
Bad
\`\`\`kotlin
test("pay") {
    val gateway = mockk<PaymentGateway>()
    every { gateway.charge(any()) } returns Receipt("r-1")
    Checkout(gateway).pay(cart)
    verify { gateway.charge(any()) }
}
\`\`\`
Good
\`\`\`kotlin
class InMemoryPaymentGateway : PaymentGateway {
    val charges = mutableListOf<Payment>()

    override fun charge(payment: Payment): Receipt {
        charges += payment
        return Receipt("r-\${charges.size}")
    }
}

test("paying a cart charges its total once so the buyer is never billed twice") {
    val gateway = InMemoryPaymentGateway()

    Checkout(gateway).pay(aCart(total = "45.00"))

    gateway.charges.map { it.amount } shouldContainExactly listOf(Money("45.00"))
}
\`\`\`

### 3. Real Postgres with Testcontainers
Bad
\`\`\`kotlin
val dataSource = JdbcDataSource().apply { setURL("jdbc:h2:mem:test;MODE=PostgreSQL") }
val invoices = JdbcInvoiceRepository(dataSource)
\`\`\`
Good
\`\`\`kotlin
class InvoiceRepositoryIT : FunSpec({
    val postgres = PostgreSQLContainer("postgres:18").withInitScript("schema.sql")
    val invoices = JdbcInvoiceRepository(install(JdbcDatabaseContainerSpecExtension(postgres)))

    test("overdue skips paid invoices so paid customers get no reminder") {
        invoices.save(anInvoice(id = "paid", due = LocalDate.parse("2026-01-01"), paid = true))
        invoices.save(anInvoice(id = "late", due = LocalDate.parse("2026-01-01"), paid = false))

        invoices.findOverdue(LocalDate.parse("2026-02-01")).map { it.id } shouldContainExactly listOf("late")
    }
})
\`\`\`

### 4. Inject the clock
Bad
\`\`\`kotlin
test("token expires") {
    val token = tokens.issue("ana")
    Thread.sleep(61_000)
    tokens.isExpired(token) shouldBe true
}
\`\`\`
Good
\`\`\`kotlin
test("a token expires sixty seconds after issue so a stolen token stops working") {
    val issued = Instant.parse("2026-01-01T12:00:00Z")
    val token = Token(user = "ana", issuedAt = issued)
    val tokens = Tokens(Clock.fixed(issued.plusSeconds(61), ZoneOffset.UTC))

    tokens.isExpired(token) shouldBe true
}
\`\`\`

### 5. Assert the exact error
Bad
\`\`\`kotlin
test("reserve too many") {
    shouldThrowAny { stock.reserve("pen", 11) }
}
\`\`\`
Good
\`\`\`kotlin
test("reserving more than on hand reports the missing count so the UI can offer the rest") {
    val stock = Stock(mapOf("pen" to 10))

    val error = shouldThrow<InsufficientStock> { stock.reserve("pen", 11) }

    error.sku shouldBe "pen"
    error.missing shouldBe 1
}
\`\`\`

### 6. Property-based test with Kotest
Bad
\`\`\`kotlin
test("split") {
    Bill.split(100, 3) shouldBe listOf(34L, 33L, 33L)
}
\`\`\`
Good
\`\`\`kotlin
test("splitting a bill keeps every cent so the shares always add up to the total") {
    checkAll(Arb.long(0L..1_000_000L), Arb.int(1..50)) { cents, people ->
        Bill.split(cents, people).sum() shouldBe cents
    }
}
\`\`\`

### 7. Golden file for a big output
Bad
\`\`\`kotlin
test("statement") {
    Statement.render(account, YearMonth.of(2026, 1)) shouldContain "Total"
}
\`\`\`
Good
\`\`\`kotlin
object Golden {
    private val dir = Path("src/test/resources/golden")

    fun assertMatches(name: String, actual: String) {
        val file = dir.resolve(name)
        if (System.getenv("UPDATE_GOLDEN") != null) file.writeText(actual)
        actual shouldBe file.readText()
    }
}

test("the monthly statement layout stays stable so the bank import keeps reading it") {
    val account = anAccount(payments = listOf(payment("2026-01-05", "120.00"), payment("2026-01-20", "80.00")))
    Golden.assertMatches("statement-2026-01.txt", Statement.render(account, YearMonth.of(2026, 1)))
}
\`\`\`

### 8. Fuzz target that checks something
Bad
\`\`\`kotlin
@FuzzTest
fun fuzz(data: FuzzedDataProvider) {
    runCatching { OrderCsv.parse(data.consumeRemainingAsString()) }
}
\`\`\`
Good
\`\`\`kotlin
class OrderCsvFuzzTest {
    @FuzzTest(maxDuration = "60s")
    fun anyUploadIsParsedOrRejectedWithALineNumberSoBadFilesNeverCrashTheImport(data: FuzzedDataProvider) {
        when (val result = OrderCsv.parse(data.consumeRemainingAsString())) {
            is Parsed -> OrderCsv.parse(OrderCsv.write(result.orders)) shouldBe result
            is Rejected -> result.line shouldBeGreaterThan 0
        }
    }
}
\`\`\`

### 9. Test your JSON rules, not Jackson
Bad
\`\`\`kotlin
test("jackson reads data class") {
    val request = jacksonObjectMapper().readValue<OrderRequest>("""{"sku":"pen","qty":2}""")
    request shouldBe OrderRequest("pen", 2)
}
\`\`\`
Good
\`\`\`kotlin
test("money is written as a string with two decimals so browser clients never lose a cent") {
    AppJson.mapper.writeValueAsString(Money("10.1")) shouldBe "\\"10.10\\""
}
\`\`\`

### 10. Test your rule, not the data class
Bad
\`\`\`kotlin
test("copy changes status") {
    val order = Order(id = OrderId("o-1"), status = Status.NEW)
    order.copy(status = Status.PAID).status shouldBe Status.PAID
}
\`\`\`
Good
\`\`\`kotlin
test("a paid order cannot be cancelled so the warehouse never ships a refunded box") {
    val error = shouldThrow<IllegalStateException> { anOrder(status = Status.PAID).cancel() }

    error.message shouldBe "order o-1 is PAID and cannot be cancelled"
}
\`\`\`

### 11. Wait for the result, do not sleep
Bad
\`\`\`kotlin
test("publishes") {
    outbox.enqueue(OrderPlaced("o-1"))
    runBlocking { delay(2000) }
    bus.events.size shouldBe 1
}
\`\`\`
Good
\`\`\`kotlin
test("the outbox publishes each placed order so the warehouse sees every order") {
    outbox.enqueue(OrderPlaced("o-1"))

    eventually(5.seconds) {
        bus.events shouldContainExactly listOf(OrderPlaced("o-1"))
    }
}
\`\`\`

### 12. Test data with default arguments
Bad
\`\`\`kotlin
val order = Order(
    OrderId("o-1"), CustomerId("c-1"), listOf(Line("book", 1, Money("10.00"))),
    Address("Main St", "1", "Porto Alegre", "RS", "90000-000", "BR"), Status.NEW, Instant.parse("2026-01-01T00:00:00Z"),
)
\`\`\`
Good
\`\`\`kotlin
fun anOrder(country: String = "US", status: Status = Status.NEW) = Order(
    OrderId("o-1"), CustomerId("c-1"), listOf(Line("book", 1, Money("10.00"))),
    Address.inCountry(country), status, Instant.parse("2026-01-01T00:00:00Z"),
)

test("orders to Brazil pay import duty so the landed cost is shown before payment") {
    duties.of(anOrder(country = "BR")) shouldBe Money("6.00")
}
\`\`\`

### 13. State shared across tests in a spec
Bad
\`\`\`kotlin
class CheckoutTest : FunSpec({
    val gateway = InMemoryPaymentGateway()
    val checkout = Checkout(gateway)

    test("pays") {
        checkout.pay(aCart(total = "45.00"))
        gateway.charges shouldHaveSize 1
    }

    test("empty cart") {
        checkout.pay(aCart(total = "0.00"))
        gateway.charges shouldHaveSize 0
    }
})
\`\`\`
Good
\`\`\`kotlin
class CheckoutTest : FunSpec({
    test("an empty cart is never charged so nobody pays for nothing") {
        val gateway = InMemoryPaymentGateway()

        Checkout(gateway).pay(aCart(total = "0.00"))

        gateway.charges.shouldBeEmpty()
    }
})
\`\`\`
`,Nr='# nodejs tests\n\n## Stack\n* node:test and node:assert/strict (Node.js 26)\n* Node built in coverage (`--experimental-test-coverage`)\n* Testcontainers for Node 11.x (@testcontainers/postgresql)\n* fast-check 4.x\n* node:test snapshots (`t.assert.snapshot`)\n* Jazzer.js (@jazzer.js/core)\n* StrykerJS 9.x with the command runner\n* oxlint (complexity rule, oxlint 1.37 or newer)\n* Playwright 1.x when the service serves pages\n* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x (shared)\n\n## Layout\n* Unit, property-based and snapshot tests: `test/unit/<feature>.test.ts`. Snapshot files are written next to the test as `<feature>.test.ts.snapshot`.\n* Integration tests: `test/integration/<feature>.it.test.ts`, with Postgres in a container and the real Express app on port 0.\n* Fakes for ports: `test/fakes/` (`in-memory-order-repo.ts`, `fixed-clock.ts`). Builders: `test/builders.ts`.\n* e2e journeys: `e2e/`, against the stack started by `podman compose`.\n* Contract: `contract/openapi.yml`. Fuzz: `fuzz/<name>.fuzz.ts`. Stress: `stress/`. Chaos: `chaos/`.\n* Node 26 runs `.ts` files by stripping types. Tests import with the `.ts` extension and use only erasable syntax.\n\n## Test types\n| Type | Tool | Lives in | Command |\n|---|---|---|---|\n| unit | node:test and node:assert/strict | `test/unit/` | `node --test "test/unit/**/*.test.ts"` |\n| integration | node:test, Testcontainers for Node 11.x, the real Express app on port 0 | `test/integration/` | `node --test "test/integration/**/*.test.ts"` |\n| e2e | node:test with `fetch` against `podman compose`. Playwright 1.x when the service serves pages | `e2e/` | `node --test "e2e/**/*.test.ts"` |\n| contract | Schemathesis 4.x in podman against `openapi.yml`. Pact JS only when another team consumes the API | `contract/` | `./test-contract.sh` |\n| property-based | fast-check 4.x inside node:test | `test/unit/` | `node --test "test/unit/**/*.test.ts"` |\n| snapshot | `t.assert.snapshot` | next to the test | `node --test --test-update-snapshots` to write, plain `node --test` to check |\n| css | Playwright 1.x `toHaveScreenshot`, only when the service renders HTML | `e2e/visual/` | `npx playwright test e2e/visual` |\n| fuzz | Jazzer.js on a target compiled to CommonJS | `fuzz/` | `./test-fuzz.sh` |\n| stress | k6 1.x | `stress/` | `k6 run stress/orders.js` |\n| chaos | Toxiproxy 2.x between the app and Postgres, through @testcontainers/toxiproxy | `chaos/` | `node --test "chaos/**/*.test.ts"` |\n| mutation | StrykerJS 9.x with `testRunner: "command"` | `stryker.config.json` | `npx stryker run` |\n\n`test-contract.sh` runs Schemathesis against the app on localhost:\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\npodman run --rm --network host -v "$PWD/contract:/spec:ro" \\\n  docker.io/schemathesis/schemathesis:stable run /spec/openapi.yml --url http://localhost:8080\n```\n\nStrykerJS has no node:test runner, so it runs the unit command and turns off per test coverage:\n```json\n{\n  "$schema": "./node_modules/@stryker-mutator/core/schema/stryker-schema.json",\n  "testRunner": "command",\n  "commandRunner": { "command": "node --test \\"test/unit/**/*.test.ts\\"" },\n  "coverageAnalysis": "off",\n  "mutate": ["src/**/*.ts", "!src/server.ts"],\n  "thresholds": { "high": 80, "low": 60, "break": 60 }\n}\n```\n\n## Coverage\n* Tool: the coverage built into Node. `--test-coverage-lines=80` and `--test-coverage-branches=70` fail the run on their own.\n* Exclude only the bootstrap: `src/server.ts` calls `listen` and nothing else. Test files are excluded by default.\n* The lcov reporter writes `coverage/lcov.info`. The script sums `LH`, `LF`, `BRH` and `BRF` from it and prints both numbers with their counts.\n\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\nmkdir -p coverage\n\nstatus=0\nnode --test --experimental-test-coverage \\\n  --test-coverage-lines=80 --test-coverage-branches=70 \\\n  --test-coverage-exclude="src/server.ts" \\\n  --test-reporter=spec --test-reporter-destination=stdout \\\n  --test-reporter=lcov --test-reporter-destination=coverage/lcov.info \\\n  "test/unit/**/*.test.ts" "test/integration/**/*.test.ts" || status=$?\n\n[ -s coverage/lcov.info ] || { echo "ERROR: coverage/lcov.info missing, the test run failed" >&2; exit 1; }\nread -r lh lf bh bf < <(awk -F: \'/^LH:/{lh+=$2} /^LF:/{lf+=$2} /^BRH:/{bh+=$2} /^BRF:/{bf+=$2} END {print lh+0, lf+0, bh+0, bf+0}\' coverage/lcov.info)\n[ "$lf" -gt 0 ] || { echo "ERROR: 0 lines measured" >&2; exit 1; }\n\nline_pct=$(awk -v h="$lh" -v t="$lf" \'BEGIN { printf "%.2f", 100 * h / t }\')\nbranch_pct=$(awk -v h="$bh" -v t="$bf" \'BEGIN { printf "%.2f", (t == 0) ? 100 : 100 * h / t }\')\necho "line coverage: $line_pct% ($lh of $lf lines)"\necho "branch coverage: $branch_pct% ($bh of $bf branches)"\n\nawk -v p="$line_pct" \'BEGIN { exit !(p >= 80) }\' || { echo "ERROR: line coverage under 80%" >&2; exit 1; }\nawk -v p="$branch_pct" \'BEGIN { exit !(p >= 70) }\' || { echo "ERROR: branch coverage under 70%" >&2; exit 1; }\n[ "$status" -eq 0 ] || { echo "ERROR: node --test exited with $status" >&2; exit "$status"; }\n```\n\n## Cyclomatic complexity\n* Tool: oxlint with the `complexity` rule (added in oxlint 1.37). Its default max is 20, so set 15.\n* `.oxlintrc.json` is the gate:\n```json\n{ "rules": { "complexity": ["error", { "max": 15 }] } }\n```\n* `oxlint.report.json` sets `max` to 1 so every function with a branch is reported, and the script sorts them:\n```json\n{ "rules": { "complexity": ["error", { "max": 1 }] } }\n```\n\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\n\nreport="$(npx oxlint -c oxlint.report.json --format unix src test || true)"\necho "top 10 functions by cyclomatic complexity:"\ngrep -E \'complexity of [0-9]+\' <<<"$report" \\\n  | sed -E \'s/^([^:]+:[0-9]+):[0-9]+:.*complexity of ([0-9]+).*/\\2 \\1/\' \\\n  | sort -rn | head -10 || true\n\nnpx oxlint -c .oxlintrc.json src test || { echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }\n```\n\n## Idiomatic tests in nodejs\n* `import { test, before, after } from "node:test"` and `import assert from "node:assert/strict"`. The strict module makes `assert.equal` use `Object.is` and `assert.deepEqual` check types.\n* `assert.deepEqual` for objects and arrays, `assert.equal` for one value, `assert.rejects` and `assert.throws` with an object that names the exact error fields.\n* Always `await assert.rejects(...)` and `await t.test(...)`. A promise nobody awaits can fail after the test already passed.\n* Build the service with a factory that takes its ports (`orderService(repo, clock, ids)`). Tests pass hand written fakes from `test/fakes/`.\n* Test HTTP through the real Express app: `app.listen(0)` in `before`, `fetch` the real port, `server.close()` in `after`. No supertest needed.\n* One Postgres container per test file in `before`. Each test starts from `truncate` or its own rows, never from the rows of another test.\n* Run Testcontainers on podman: point `DOCKER_HOST` at the podman socket. If the reaper cannot start, set `TESTCONTAINERS_RYUK_DISABLED=true` and stop the container in `after`.\n* `t.mock.timers.enable({ apis: ["setTimeout"] })` only for code that schedules timers. For dates, inject a clock.\n* Wait for events with `once(emitter, "name", { signal: AbortSignal.timeout(5000) })` from `node:events`.\n* Only erasable TypeScript: no `enum`, no `namespace`, no constructor parameter properties. Set `erasableSyntaxOnly: true` in `tsconfig.json` so the compiler catches them.\n* `node --test` prints `# tests` and `# pass` at the end. The test scripts read them and fail when `tests` is 0.\n\n## Do not test in nodejs\n| Do not test | Test instead |\n|---|---|\n| Express matching a route, `express.json()` parsing a body, `res.status` setting a status | your parse step at the edge and your error middleware mapping `AppError` to a status |\n| Express 5 forwarding a rejected promise to the error middleware | that your service error comes out as the right status and body |\n| `fetch`, `AbortSignal.timeout`, `URL`, `URLSearchParams` | your `http.ts` timeout and error mapping against a local stub server |\n| `JSON.parse`, `JSON.stringify`, `structuredClone` | your `parseNewOrder` rules on bad and edge input |\n| `crypto.randomUUID` format, `node:fs/promises` reading a file | the code that uses the id or the file content |\n| the `pg` driver connecting, Postgres enforcing a constraint you did not write | your SQL and your migrations against a real Postgres |\n| `AsyncLocalStorage` keeping a value | that the correlation id from the request header reaches the log line and the outbound call |\n| `process.env` reading a variable | your `config.ts` failing fast on a missing or invalid value |\n\n## Bad vs Good\n\n### 1. Name the rule and why\nBad\n```ts\ntest("fee", () => {\n  assert.equal(lateFee(cents(10000), 3), 300);\n});\n```\nGood\n```ts\ntest("a late invoice pays 1 percent per day so the fee matches the signed contract", () => {\n  assert.deepEqual(lateFee(cents(10000), 3), cents(300));\n});\n```\n\n### 2. Fake the port, do not mock the module\nBad\n```ts\ntest("creates order", async (t) => {\n  t.mock.module("../../src/repos/orders.ts", { namedExports: { insert: async () => ({ id: "o-1" }) } });\n  const { createOrder } = await import("../../src/services/orders.ts");\n  assert.ok(await createOrder({ sku: "pen", qty: 1 }));\n});\n```\nGood\n```ts\nexport class InMemoryOrderRepo implements OrderRepo {\n  readonly rows: Order[] = [];\n  async insert(order: Order): Promise<Order> {\n    this.rows.push(order);\n    return order;\n  }\n}\n\ntest("a new order starts as pending so the warehouse waits for payment", async () => {\n  const repo = new InMemoryOrderRepo();\n  await orderService(repo, fixedClock("2026-12-01T10:00:00Z"), sequentialIds("o")).create({ sku: "pen", qty: 1 });\n  assert.deepEqual(repo.rows.map((o) => o.status), ["pending"]);\n});\n```\n\n### 3. Real Postgres with Testcontainers\nBad\n```ts\nimport { newDb } from "pg-mem";\n\nconst db = newDb();\nconst repo = pgOrderRepo(db.adapters.createPg().Pool);\n```\nGood\n```ts\nimport { PostgreSqlContainer, type StartedPostgreSqlContainer } from "@testcontainers/postgresql";\nimport pg from "pg";\n\nlet container: StartedPostgreSqlContainer;\nlet pool: pg.Pool;\n\nbefore(async () => {\n  container = await new PostgreSqlContainer("postgres:18").start();\n  pool = new pg.Pool({ connectionString: container.getConnectionUri() });\n  await migrate(pool);\n});\n\nafter(async () => {\n  await pool.end();\n  await container.stop();\n});\n\ntest("overdue lists only unpaid invoices so paid customers get no reminder", async () => {\n  await insertInvoice(pool, anInvoice().id("paid").due("2026-01-01").paid().build());\n  await insertInvoice(pool, anInvoice().id("late").due("2026-01-01").build());\n  const overdue = await pgInvoiceRepo(pool).overdue(new Date("2026-02-01T00:00:00Z"));\n  assert.deepEqual(overdue.map((i) => i.id), ["late"]);\n});\n```\n\n### 4. Inject the clock\nBad\n```ts\ntest("session expires", async () => {\n  const session = sessions.open("u-1");\n  await new Promise((r) => setTimeout(r, 1100));\n  assert.equal(sessions.isActive(session.id), false);\n});\n```\nGood\n```ts\ntest("a session idle for 30 minutes is closed so a lost laptop cannot keep acting", () => {\n  const clock = movableClock("2026-12-01T10:00:00Z");\n  const sessions = sessionStore(clock);\n  const session = sessions.open("u-1");\n  clock.advanceMinutes(30);\n  assert.equal(sessions.isActive(session.id), false);\n});\n```\n\n### 5. Assert the exact error\nBad\n```ts\ntest("missing order", async () => {\n  try {\n    await service.get("nope");\n  } catch (err) {\n    assert.ok(err);\n  }\n});\n```\nGood\n```ts\ntest("a missing order is a 404 NotFound so the API never answers 500 for a bad id", async () => {\n  await assert.rejects(service.get("nope"), { name: "NotFound", status: 404, message: "order nope not found" });\n});\n```\n\n### 6. Property-based with fast-check\nBad\n```ts\ntest("money round trip", () => {\n  assert.deepEqual(parseMoney(formatMoney(cents(1999))), cents(1999));\n});\n```\nGood\n```ts\nimport fc from "fast-check";\n\ntest("format then parse gives back any amount so prices survive the CSV export", () => {\n  fc.assert(\n    fc.property(fc.integer({ min: -100_000_000, max: 100_000_000 }), (value) => {\n      assert.deepEqual(parseMoney(formatMoney(cents(value))), cents(value));\n    }),\n  );\n});\n```\n\n### 7. Snapshot a small output you can read\nBad\n```ts\ntest("invoice", async (t) => {\n  const res = await fetch(`${baseUrl}/v1/invoices/i-1`);\n  t.assert.snapshot(await res.json());\n});\n```\nGood\n```ts\ntest("the invoice CSV keeps the column order the accounting import expects", (t) => {\n  const csv = invoiceCsv([anInvoice().id("i-1").total(cents(4500)).build()]);\n  t.assert.snapshot(csv);\n});\n```\nRun `node --test --test-update-snapshots` once, read the `.snapshot` file in the diff, then commit it.\n\n### 8. Fuzz target for a parser\nBad\n```ts\ntest("parser does not crash", () => {\n  assert.doesNotThrow(() => parseNewOrder({ sku: "pen", qty: 1 }));\n});\n```\nGood\n```ts\nimport { parseNewOrder, ValidationError } from "../src/routes/orders/parse.ts";\n\nexport function fuzz(data: Buffer): void {\n  let body: unknown;\n  try {\n    body = JSON.parse(data.toString("utf8"));\n  } catch {\n    return;\n  }\n  try {\n    const order = parseNewOrder(body);\n    if (!Number.isInteger(order.qty) || order.qty < 1) throw new Error(`invalid qty passed: ${order.qty}`);\n  } catch (error) {\n    if (!(error instanceof ValidationError)) throw error;\n  }\n}\n```\nJazzer.js does not run TypeScript, so `test-fuzz.sh` compiles first with a `fuzz/tsconfig.json` set to `"module": "commonjs"`:\n```bash\nnpx tsc -p fuzz/tsconfig.json\nnpx jazzer fuzz/dist/parse-new-order.fuzz.js fuzz/corpus/parse-new-order -- -max_total_time=60\n```\n\n### 9. Do not test Express\nBad\n```ts\ntest("express parses json", async () => {\n  const app = express().use(express.json()).post("/echo", (req, res) => res.json(req.body));\n  const server = app.listen(0);\n  const res = await fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}/echo`, { method: "POST", body: "{}" });\n  assert.equal(res.status, 200);\n});\n```\nGood\n```ts\ntest("an order with zero quantity is a 400 with the field name so the client can show it", async () => {\n  const res = await fetch(`${baseUrl}/v1/orders`, {\n    method: "POST",\n    headers: { "content-type": "application/json" },\n    body: JSON.stringify({ sku: "pen", qty: 0 }),\n  });\n  assert.equal(res.status, 400);\n  assert.deepEqual(await res.json(), { error: "qty must be at least 1", field: "qty" });\n});\n```\n\n### 10. Do not test the standard library\nBad\n```ts\ntest("url search params", () => {\n  assert.equal(new URLSearchParams({ page: "2" }).toString(), "page=2");\n});\n```\nGood\n```ts\ntest("a page past the last one is clamped so the client never gets an empty page with a next link", () => {\n  assert.deepEqual(pageOf({ page: 9, size: 20 }, 45), { page: 3, size: 20, last: true });\n});\n```\n\n### 11. Wait for the event, not the clock\nBad\n```ts\ntest("worker publishes", async () => {\n  worker.start();\n  queue.push(job);\n  await new Promise((r) => setTimeout(r, 2000));\n  assert.equal(bus.events.length, 1);\n});\n```\nGood\n```ts\nimport { once } from "node:events";\n\ntest("the worker publishes one event per job so downstream sees every order", async () => {\n  worker.start();\n  queue.push(aJob().id("j-1").build());\n  const [event] = await once(bus, "order.processed", { signal: AbortSignal.timeout(5000) });\n  assert.equal(event.jobId, "j-1");\n});\n```\n\n### 12. Test data builder\nBad\n```ts\nconst invoice = {\n  id: "i-1", customerId: "c-1", lines: [{ sku: "pen", qty: 1, price: 250 }], currency: "USD",\n  issuedAt: new Date("2026-01-01T00:00:00Z"), dueAt: new Date("2026-01-31T00:00:00Z"), paidAt: null, notes: "",\n};\n```\nGood\n```ts\nexport function anInvoice() {\n  let invoice: Invoice = { id: "i-1", customerId: "c-1", lines: [], dueAt: new Date("2026-01-31T00:00:00Z"), paidAt: null };\n  const builder = {\n    id: (id: string) => ((invoice = { ...invoice, id }), builder),\n    due: (day: string) => ((invoice = { ...invoice, dueAt: new Date(`${day}T00:00:00Z`) }), builder),\n    paid: () => ((invoice = { ...invoice, paidAt: invoice.dueAt }), builder),\n    total: (amount: Cents) => ((invoice = { ...invoice, lines: [{ sku: "item", qty: 1, price: amount }] }), builder),\n    build: (): Invoice => invoice,\n  };\n  return builder;\n}\n```\n\n### 13. Only erasable TypeScript in code the tests load\nBad\n```ts\nimport { tierDiscount } from "../../src/pricing";\n\nenum Tier {\n  Gold = "gold",\n}\n\ntest("gold discount", () => {\n  assert.equal(tierDiscount(Tier.Gold), 10);\n});\n```\nGood\n```ts\nimport { tierDiscount, TIERS } from "../../src/pricing.ts";\n\ntest("gold buyers get 10 percent off so the loyalty page promise holds", () => {\n  assert.equal(tierDiscount(TIERS.gold), 10);\n});\n```\nNode strips types and runs the file. An `enum` or an import with no `.ts` extension fails before a single test runs.\n\n### 14. Await every async assert\nBad\n```ts\ntest("rejects duplicate email", () => {\n  assert.rejects(signup.register("ana@shop.acme.io"), { name: "EmailTaken" });\n});\n```\nGood\n```ts\ntest("the same email cannot sign up twice so one person never owns two accounts", async () => {\n  await signup.register("ana@shop.acme.io");\n  await assert.rejects(signup.register(" Ana@Shop.Acme.io "), { name: "EmailTaken" });\n});\n```\nWithout `await`, the test ends before the promise settles and passes even when the rule is broken.\n',Pr='# python tests\n\n## Stack\n* uv to install and run every tool, ty for types in tests too\n* pytest 9.x\n* Hypothesis 6.x for property-based tests\n* syrupy 7.x for snapshot tests\n* testcontainers-python 4.x for Postgres\n* Atheris 3.x for fuzz tests\n* mutmut 3.x for mutation tests\n* coverage.py 7.x through pytest-cov 7.x\n* ruff C901 for cyclomatic complexity\n* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Playwright 1.x from the shared tools\n\n## Layout\n* Unit tests: `tests/unit/test_<module>.py`. Integration tests: `tests/integration/test_<module>.py`.\n* Fixtures in `tests/conftest.py`, the Postgres fixtures in `tests/integration/conftest.py` so unit runs never start a container.\n* Fakes and builders: `tests/fakes.py` and `tests/builders.py`, plain functions and classes, imported by the tests.\n* Snapshots: syrupy writes `__snapshots__/<test file>.ambr` next to the test file. Commit them.\n* Hypothesis keeps found failures in `.hypothesis/`, which is not committed. Copy each failing input into its own unit test so it runs on every build.\n* Fuzz targets: `fuzz/fuzz_<target>.py`.\n* `e2e/`, `contract/`, `stress/` and `chaos/` at the root of the app.\n* Test names are snake case sentences: `test_refund_after_thirty_days_is_refused_so_the_policy_holds`.\n\n## Test types\n| Type | Tool | Lives in | Command |\n|---|---|---|---|\n| unit | pytest 9.x | `tests/unit/` | `uv run pytest tests/unit` |\n| integration | pytest with testcontainers-python | `tests/integration/` | `uv run pytest tests/integration` |\n| e2e | Playwright 1.x (shared) against the running app | `e2e/` | `bunx playwright test e2e` |\n| contract | Schemathesis 4.x in podman against `openapi.yml`, Pact only when other teams consume the API | `contract/` | `./test-contract.sh` |\n| property-based | Hypothesis 6.x | `tests/unit/` | `uv run pytest tests/unit` |\n| snapshot | syrupy 7.x | `tests/unit/__snapshots__/` | `uv run pytest tests/unit`, rewrite with `uv run pytest --snapshot-update` |\n| css | not run by Python. Playwright `toHaveScreenshot` from the frontend stack | `e2e/visual/` | `bunx playwright test e2e/visual` |\n| fuzz | Atheris 3.x on Python 3.14 | `fuzz/` | `uv run --python 3.14 --with atheris python fuzz/fuzz_parse_order.py -max_total_time=60` |\n| stress | k6 1.x (shared) | `stress/` | `k6 run stress/orders.ts` |\n| chaos | Toxiproxy 2.x locally, Chaos Mesh 2.x on Kubernetes (shared) | `chaos/` | `./test-chaos.sh` |\n| mutation | mutmut 3.x | `[tool.mutmut]` in `pyproject.toml` | `uv run mutmut run`, then `uv run mutmut results` |\n\n* pytest exits with code 5 when it collects no tests, so an empty run fails the script on its own. Keep `set -e` in every script and never add `|| true`.\n* Atheris has no wheel for Python 3.15, so only the fuzz run uses `--python 3.14`. The wheels are Linux only on some releases: run it in Linux CI or in podman when the Mac has no wheel.\n* mutmut 3 has no score gate. `uv run mutmut results` lists the surviving mutants. Kill each one with a test or say why it cannot be killed. Check the flags with `uv run mutmut --help`.\n\npytest, mutation and type config in `pyproject.toml`. pytest 9 reads the native `[tool.pytest]` table:\n```toml\n[tool.pytest]\ntestpaths = ["tests"]\naddopts = ["-ra", "--strict-markers", "--import-mode=importlib"]\nxfail_strict = true\n\n[tool.mutmut]\nsource_paths = ["src/"]\npytest_add_cli_args_test_selection = ["tests/unit"]\n```\n\n## Coverage\n* coverage.py 7.x with `branch = true` measures lines and branches. pytest-cov runs it inside pytest.\n* `--cov-fail-under` checks one combined number, so the script reads both numbers from `coverage json` and gates each one.\n* Leave out `__main__.py` and other bootstrap in `omit`, with the reason in the commit message.\n\n```toml\n[tool.coverage.run]\nbranch = true\nsource = ["src/shop"]\nomit = ["src/shop/__main__.py"]\n```\n\ntest-coverage.sh:\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\nuv run pytest tests --cov --cov-branch --cov-report= -q\nuv run coverage json -q -o coverage.json\nread -r lc lt bc bt < <(jq -r \'.totals | "\\(.covered_lines) \\(.num_statements) \\(.covered_branches) \\(.num_branches)"\' coverage.json)\nlp="$(awk -v c="$lc" -v t="$lt" \'BEGIN { printf "%.1f", t ? 100 * c / t : 0 }\')"\nbp="$(awk -v c="$bc" -v t="$bt" \'BEGIN { printf "%.1f", t ? 100 * c / t : 0 }\')"\necho "lines: $lc of $lt covered, $lp%"\necho "branches: $bc of $bt covered, $bp%"\nawk -v p="$lp" \'BEGIN { exit !(p >= 80) }\' || { echo "ERROR: line coverage $lp% is under 80%" >&2; exit 1; }\nawk -v p="$bp" \'BEGIN { exit !(p >= 70) }\' || { echo "ERROR: branch coverage $bp% is under 70%" >&2; exit 1; }\n```\n\n## Cyclomatic complexity\n* Tool: ruff rule `C901` (McCabe). The gate is `max-complexity = 15`, checked over `src` and `tests`.\n* For the top 10, the script runs C901 once more with the limit at 0 so ruff reports every function, then sorts by the number in the message.\n\n```toml\n[tool.ruff.lint]\nextend-select = ["C901"]\n\n[tool.ruff.lint.mccabe]\nmax-complexity = 15\n```\n\ntest-complexity.sh:\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\necho "top 10 functions by cyclomatic complexity:"\nuv run ruff check src tests --select C901 --config \'lint.mccabe.max-complexity = 0\' --output-format json --exit-zero \\\n  | jq -r \'[.[] | {c: (.message | capture("\\\\((?<n>[0-9]+) >").n | tonumber), at: "\\(.filename):\\(.location.row) \\(.message)"}]\n    | sort_by(-.c) | .[:10][] | "\\(.c) \\(.at)"\'\nuv run ruff check src tests --select C901 || { echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }\necho "complexity gate passed: no function over 15"\n```\n\n## Idiomatic tests in python\n* Plain functions and plain `assert`. pytest rewrites `assert` to show both values. No `unittest.TestCase` classes.\n* Type every test and fixture: `def test_x(db: Connection) -> None`. `uv run ty check src tests` runs on every build.\n* Errors: `with pytest.raises(ZeroQuantity) as error:` with the exact class, then assert the fields of `error.value`. Use `match=` only for a message the user reads.\n* Money is `Decimal` and compared exactly. `pytest.approx` is for measured floats, never for money.\n* Ports are `typing.Protocol` classes. A fake is a small class with the same methods, no `unittest.mock`, no `mocker.patch` on modules you do not own.\n* Time: inject a `Clock` protocol or a `Callable[[], datetime]`. No `datetime.now()` below the entry point, no freezegun.\n* Fixtures for setup with a lifetime: `scope="session"` for the Postgres container, function scope for the connection, rolled back after each test.\n* `@pytest.mark.parametrize` with `ids=` that name each case as a rule.\n* Hypothesis: `@given` with strategies from `hypothesis.strategies`, and a plain unit test for every input that once failed. Do not mix `@given` with function scoped fixtures, Hypothesis reuses them across generated inputs.\n* syrupy: `assert result == snapshot`, with `exclude=props("id")` for generated values. Review `.ambr` diffs like code.\n* Async code: `asyncio.run` inside a sync test, or the async framework\'s own test client. Do not add a plugin for one test.\n\n## Do not test in python\n* `dict`, `list`, `set` ordering and methods, `str` methods, `json.dumps` and `json.loads` on plain data, `pathlib`, `datetime` arithmetic. Test your function that uses them, with your edge inputs.\n* `@dataclass` generated `__init__`, `__eq__`, `__repr__`, and that `frozen=True` raises `FrozenInstanceError`. Test the methods with logic on that class.\n* `enum.Enum` members and `StrEnum` values. Test the `match` that branches on them.\n* `typing.Protocol` and type hints. `ty check` proves them.\n* psycopg: that a connection opens, that `fetchone` returns a tuple, that the pool hands out connections. Test your SQL against real Postgres.\n* `logging` setup and `contextvars`. Test the correlation id only where it is a contract, like the outbound header.\n* Granian serving a request and ASGI plumbing. Test your handler through a real HTTP call and assert the status and body.\n\n## Bad vs Good\n\n### 1. Name the rule and the reason\nBad\n```python\ndef test_fee() -> None:\n    assert shipping_fee(Decimal("100.00")) == Decimal("0.00")\n```\nGood\n```python\ndef test_orders_of_one_hundred_dollars_ship_free_so_the_banner_promise_holds() -> None:\n    assert shipping_fee(Decimal("100.00")) == Decimal("0.00")\n```\n\n### 2. Hand written fake for a port you own\nBad\n```python\ndef test_place() -> None:\n    repo = MagicMock()\n    OrderService(repo).place(an_order())\n    repo.save.assert_called_once()\n```\nGood\n```python\nclass InMemoryOrders:\n    def __init__(self) -> None:\n        self.saved: list[Order] = []\n\n    def save(self, order: Order) -> None:\n        self.saved.append(order)\n\n\ndef test_placed_order_is_stored_as_pending_so_the_warehouse_can_pick_it() -> None:\n    orders = InMemoryOrders()\n\n    OrderService(orders).place(an_order())\n\n    assert [o.status for o in orders.saved] == [Status.PENDING]\n```\n\n### 3. Real Postgres in a container\nBad\n```python\n@pytest.fixture\ndef db() -> Iterator[Connection]:\n    with psycopg.connect("postgresql://app:app@localhost:5432/app") as conn:\n        yield conn\n```\nGood\n```python\n@pytest.fixture(scope="session")\ndef database_url() -> Iterator[str]:\n    with PostgresContainer("postgres:18", driver=None) as pg:\n        migrate(pg.get_connection_url())\n        yield pg.get_connection_url()\n\n\n@pytest.fixture\ndef db(database_url: str) -> Iterator[Connection]:\n    with psycopg.connect(database_url) as conn:\n        yield conn\n        conn.rollback()\n\n\ndef test_overdue_skips_paid_invoices_so_paid_customers_get_no_reminder(db: Connection) -> None:\n    invoices = PgInvoices(db)\n    invoices.add(an_invoice(id="paid", due=date(2026, 1, 1), paid=True))\n    invoices.add(an_invoice(id="late", due=date(2026, 1, 1)))\n\n    overdue = invoices.overdue(today=date(2026, 2, 1))\n\n    assert [i.id for i in overdue] == ["late"]\n```\n\n### 4. Inject the clock\nBad\n```python\ndef test_trial() -> None:\n    account = Account.start_trial()\n    assert account.trial_active()\n```\nGood\n```python\ndef test_trial_ends_after_fourteen_days_so_free_users_start_paying() -> None:\n    started = datetime(2026, 3, 1, 9, 0, tzinfo=UTC)\n    account = Account.start_trial(started)\n\n    assert not account.trial_active(started + timedelta(days=14))\n```\n\n### 5. Assert the exact error\nBad\n```python\ndef test_bad_quantity() -> None:\n    with pytest.raises(Exception):\n        Order.create(sku="sku-1", qty=0)\n```\nGood\n```python\ndef test_zero_quantity_is_rejected_with_its_own_error_so_the_api_answers_400_with_the_reason() -> None:\n    with pytest.raises(ZeroQuantity) as error:\n        Order.create(sku="sku-1", qty=0)\n\n    assert error.value.sku == "sku-1"\n```\n\n### 6. Property-based invariant with Hypothesis\nBad\n```python\ndef test_split() -> None:\n    assert split_bill(100, 3) == [34, 33, 33]\n```\nGood\n```python\n@given(total=st.integers(min_value=0, max_value=10_000_000), people=st.integers(min_value=1, max_value=50))\ndef test_split_bill_never_loses_a_cent_so_the_shares_always_add_up(total: int, people: int) -> None:\n    shares = split_bill(total, people)\n\n    assert (len(shares), sum(shares)) == (people, total)\n```\n\n### 7. Snapshot with stable output\nBad\n```python\ndef test_report(snapshot: SnapshotAssertion) -> None:\n    assert monthly_report(march_sales()) == snapshot\n```\nGood\n```python\ndef test_monthly_report_keeps_its_shape_so_the_finance_export_does_not_break(snapshot: SnapshotAssertion) -> None:\n    report = monthly_report(march_sales(), generated_at=datetime(2026, 4, 1, tzinfo=UTC))\n\n    assert report == snapshot(exclude=props("id"))\n```\nThe bad one stores the wall clock time and a random report id, so the snapshot changes on every run and gets approved blindly.\n\n### 8. Fuzz target that only fails on real bugs\nBad\n```python\ndef test_one_input(data: bytes) -> None:\n    try:\n        parse_order(data)\n    except Exception:\n        pass\n```\nGood\n```python\nimport sys\n\nimport atheris\n\nwith atheris.instrument_imports():\n    from shop.orders import OrderError, encode_order, parse_order\n\n\ndef parsed_orders_survive_a_round_trip(data: bytes) -> None:\n    try:\n        order = parse_order(data)\n    except OrderError:\n        return\n    assert parse_order(encode_order(order)) == order\n\n\natheris.Setup(sys.argv, parsed_orders_survive_a_round_trip)\natheris.Fuzz()\n```\nThe bad target swallows every crash, so the fuzzer can never find one. The good one accepts only the parser\'s own error and checks the round trip.\n\n### 9. Do not test the driver, test your SQL\nBad\n```python\ndef test_connection(db: Connection) -> None:\n    assert db.execute("select 1").fetchone() == (1,)\n```\nGood\n```python\ndef test_saving_the_same_order_twice_keeps_one_row_so_a_retried_request_never_double_books(db: Connection) -> None:\n    orders = PgOrders(db)\n    orders.save(an_order(id="o-1"))\n\n    orders.save(an_order(id="o-1"))\n\n    assert orders.count() == 1\n```\n\n### 10. Do not test the standard library\nBad\n```python\ndef test_money_is_frozen() -> None:\n    money = Money(Decimal("10.00"), "USD")\n    with pytest.raises(FrozenInstanceError):\n        money.amount = Decimal("5.00")\n```\nGood\n```python\ndef test_adding_two_currencies_fails_so_dollars_are_never_summed_with_euros() -> None:\n    with pytest.raises(CurrencyMismatch):\n        Money(Decimal("10.00"), "USD") + Money(Decimal("5.00"), "EUR")\n```\n\n### 11. Wait for the event, not for the clock\nBad\n```python\ndef test_worker_publishes() -> None:\n    threading.Thread(target=worker.run, daemon=True).start()\n    jobs.put(a_job())\n    time.sleep(2)\n    assert len(bus.events) == 1\n```\nGood\n```python\ndef test_worker_publishes_one_event_per_job_so_downstream_sees_every_order() -> None:\n    events: queue.Queue[Event] = queue.Queue()\n    jobs: queue.Queue[Job] = queue.Queue()\n    threading.Thread(target=Worker(jobs, events.put).run, daemon=True).start()\n\n    jobs.put(a_job(id="j-1"))\n\n    assert events.get(timeout=5).job_id == "j-1"\n```\n`get(timeout=5)` returns as soon as the event arrives and fails with `queue.Empty` after 5 seconds.\n\n### 12. Test data builder\nBad\n```python\norder = Order(\n    id="o-1", customer_id="c-1", items=(Item("a", 1, Decimal("10.00")),),\n    country="US", coupon=None, status=Status.NEW, created_at=datetime(2026, 1, 1, tzinfo=UTC),\n)\n```\nGood\n```python\nBASE_ORDER = Order(\n    id="o-1", customer_id="c-1", items=(Item("a", 1, Decimal("10.00")),),\n    country="US", coupon=None, status=Status.NEW, created_at=datetime(2026, 1, 1, tzinfo=UTC),\n)\n\n\ndef an_order(**changes: Any) -> Order:\n    return replace(BASE_ORDER, **changes)\n\n\ndef test_brazilian_orders_pay_sixty_percent_import_tax_so_customs_releases_the_parcel() -> None:\n    assert import_tax(an_order(country="BR")) == Decimal("6.00")\n```\n\n### 13. Floats and approx for money\nBad\n```python\ndef test_total() -> None:\n    assert cart_total([0.10, 0.20]) == pytest.approx(0.30)\n```\nGood\n```python\ndef test_cart_total_is_exact_to_the_cent_so_the_charge_matches_the_receipt() -> None:\n    assert cart_total([Decimal("0.10"), Decimal("0.20")]) == Decimal("0.30")\n```\n`approx` hides the rounding bug a float total has. Money is `Decimal` in the code and in the test.\n',Fr=`# rust tests

## Stack
* cargo-nextest 0.9.x as the test runner (Rust 1.100.1, edition 2024)
* proptest 1.x for property-based tests
* insta 1.x for snapshot tests
* testcontainers 0.28.x with testcontainers-modules 0.15.x for Postgres
* cargo-fuzz 0.13.x with libfuzzer-sys 0.4.x
* cargo-mutants 27.x for mutation tests
* cargo-llvm-cov 0.9.x for line and branch coverage
* arborist-cli 0.2.x for cyclomatic complexity
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x and Playwright 1.x from the shared tools

## Layout
* Unit tests: a \`#[cfg(test)] mod tests\` at the bottom of the file they test. They can see private items, but they call the public API.
* Integration tests: \`tests/<feature>.rs\`, one binary per file. Shared helpers and builders in \`tests/common/mod.rs\`.
* Builders for unit tests: \`src/test_support.rs\` declared as \`#[cfg(test)] mod test_support;\` in \`lib.rs\`.
* Property tests: inside the unit test module. Commit the \`proptest-regressions/\` folder so a found failure runs on every build.
* Snapshots: insta writes them to \`snapshots/\` next to the test file. Commit them.
* Fuzz targets: \`fuzz/fuzz_targets/<target>.rs\`, its own crate made by \`cargo fuzz init\`.
* \`e2e/\`, \`contract/\`, \`stress/\` and \`chaos/\` at the root of the app.
* Test names are snake case sentences: the rule and why, \`refund_after_thirty_days_is_refused_so_the_policy_holds\`.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | cargo-nextest | \`#[cfg(test)] mod tests\` in \`src/\` | \`cargo nextest run --release --lib --no-tests=fail\` |
| integration | cargo-nextest with testcontainers | \`tests/*.rs\` | \`cargo nextest run --release -E 'kind(test)' --no-tests=fail\` |
| e2e | Playwright 1.x (shared) against the running release binary | \`e2e/\` | \`bunx playwright test e2e\` |
| contract | Schemathesis 4.x in podman against \`openapi.yml\`, Pact only when other teams consume the API | \`contract/\` | \`./test-contract.sh\` |
| property-based | proptest 1.x | unit test modules | \`cargo nextest run --release --lib\` |
| snapshot | insta 1.x | \`snapshots/\` next to the test | \`INSTA_UPDATE=no cargo nextest run --release\`, review with \`cargo insta review\` |
| css | not run by Rust. Playwright \`toHaveScreenshot\` from the frontend stack | \`e2e/visual/\` | \`bunx playwright test e2e/visual\` |
| fuzz | cargo-fuzz 0.13.x on nightly | \`fuzz/fuzz_targets/\` | \`cargo +nightly fuzz run parse_order -- -max_total_time=60\` |
| stress | k6 1.x (shared) | \`stress/\` | \`k6 run stress/orders.ts\` |
| chaos | Toxiproxy 2.x locally, Chaos Mesh 2.x on Kubernetes (shared) | \`chaos/\` | \`./test-chaos.sh\` |
| mutation | cargo-mutants 27.x | \`.cargo/mutants.toml\` | \`cargo mutants --test-tool=nextest\` |

The contract script:
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"
podman run --rm --network host -v "$PWD/contract:/app:Z" docker.io/schemathesis/schemathesis:stable \\
  run /app/openapi.yml --url "\${BASE_URL:-http://localhost:8080}"
\`\`\`

The mutation config, so every mutant runs through nextest:
\`\`\`toml
test_tool = "nextest"
exclude_globs = ["src/main.rs"]
\`\`\`

## Coverage
* cargo-llvm-cov measures lines and branches. Branch coverage needs nightly, so only the coverage run uses \`+nightly\`. The build and the app stay on stable.
* Install once: \`rustup toolchain install nightly --component llvm-tools-preview\` and \`cargo install cargo-llvm-cov --locked\`.
* cargo-llvm-cov has \`--fail-under-lines\` but no flag for branches, so the script reads both numbers from the JSON summary.
* cargo-llvm-cov has no config file. Exclusions go in the script with \`--ignore-filename-regex\`: \`main.rs\` is bootstrap.

test-coverage.sh:
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"
report=target/coverage.json
cargo +nightly llvm-cov nextest --release --branch --no-tests=fail \\
  --ignore-filename-regex 'src/main\\.rs$' \\
  --json --summary-only --output-path "$report"
read -r lc lt lp bc bt bp < <(jq -r '.data[0].totals
  | "\\(.lines.covered) \\(.lines.count) \\(.lines.percent) \\(.branches.covered) \\(.branches.count) \\(.branches.percent)"' "$report")
echo "lines: $lc of $lt covered, $lp%"
echo "branches: $bc of $bt covered, $bp%"
awk -v p="$lp" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: line coverage $lp% is under 80%" >&2; exit 1; }
awk -v p="$bp" 'BEGIN { exit !(p >= 70) }' || { echo "ERROR: branch coverage $bp% is under 70%" >&2; exit 1; }
\`\`\`

## Cyclomatic complexity
* Tool: arborist-cli 0.2.x, binary \`arborist\`. Install with \`cargo install arborist-cli --locked\`.
* Never use \`--threshold\`: it gates cognitive complexity. Clippy \`cognitive_complexity\` is also cognitive, not cyclomatic. Read \`cyclomatic\` from the JSON.
* Scan the whole crate with \`--gitignore\` so \`src/\`, \`tests/\` and \`fuzz/\` are in and \`target/\` is out. Test code has the same gate.

test-complexity.sh:
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"
mkdir -p target
arborist . --gitignore --format json > target/complexity.json
echo "top 10 functions by cyclomatic complexity:"
jq -r '[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\\($p):\\(.start_line) \\(.name)"}]
  | sort_by(-.c) | .[:10][] | "\\(.c) \\(.at)"' target/complexity.json
jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\\($p):\\(.start_line) \\(.name) \\(.cyclomatic)"' \\
  target/complexity.json > target/over.txt
[ ! -s target/over.txt ] || { cat target/over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
echo "complexity gate passed: no function over 15"
\`\`\`

## Idiomatic tests in rust
* Run tests in release like every other script: \`cargo nextest run --release\`. Release turns off \`debug_assert!\` and integer overflow checks, so money math uses \`checked_add\` and \`checked_mul\`, and the test asserts the error the overflow returns.
* \`--no-tests=fail\` on every nextest call, so a filter that matches nothing fails the build.
* Assert with \`assert_eq!(actual, expected)\` on the whole value. Derive \`PartialEq\` and \`Debug\` on errors so \`assert_eq!(result, Err(OrderError::ZeroQuantity))\` works.
* Use \`assert!(matches!(err, Variant { .. } if ...))\` only when the variant holds a value that has no \`PartialEq\`, like \`std::io::Error\`.
* Tests that need setup can return \`Result<(), Box<dyn std::error::Error>>\` and use \`?\`. Do not use it to hide the result under test: assert that one.
* Traits at every boundary. Services are generic over the trait, so a test passes a hand written fake. No mockall.
* Async tests use \`#[tokio::test]\`. Tests with timers use \`#[tokio::test(start_paused = true)]\`, which needs the \`test-util\` feature of tokio in \`[dev-dependencies]\`.
* The clock is a \`Clock\` trait. Production uses \`SystemClock\`, tests use \`FixedClock\`. No \`Utc::now()\` below \`main\`.
* proptest: one \`proptest!\` block per invariant, \`prop_assert_eq!\` inside it, strategies as ranges or \`prop_compose!\` for domain types.
* insta needs \`features = ["json", "redactions"]\` for \`assert_json_snapshot!\` with redactions. Set \`INSTA_UPDATE=no\` in scripts so a changed snapshot fails instead of writing a \`.snap.new\` file.
* One Postgres container per test binary, shared through \`tokio::sync::OnceCell\`. Each test inserts its own rows with unique ids.
* nextest runs every test in its own process. A \`static\` set up in one test is not there in the next one, so each test builds what it needs.

## Do not test in rust
* \`Vec\`, \`HashMap\`, \`Option\`, \`Result\`, iterator adapters and \`str\` methods. Test your function that uses them with your input.
* \`#[derive(PartialEq, Clone, Debug, Default)]\` output. Test the logic that compares or copies domain values.
* serde derive round trips of plain structs. Test your serde config instead: \`rename_all\`, a custom \`deserialize_with\`, money as a string, with a golden JSON.
* \`From\` impls that only wrap an error, and \`Display\` strings nobody reads. Test the HTTP status or exit code the error maps to.
* Tokio: that \`spawn\` runs a task, that \`select!\` picks a branch, that a channel delivers. Test your worker through its inputs and outputs.
* sqlx: that \`FromRow\` maps a column or that the pool connects. Test your query against real Postgres.
* The HTTP framework (axum, actix): that a route matches or that an extractor rejects bad JSON. Test your handler through a real HTTP call and assert the status and body.
* What the compiler already proves: that a \`match\` is exhaustive, that a newtype keeps its type. Spend the test on the rule.

## Bad vs Good

### 1. Name the rule and the reason
Bad
\`\`\`rust
#[test]
fn test_fee() {
    assert_eq!(shipping_fee(Cents(10_000)), Cents(0));
}
\`\`\`
Good
\`\`\`rust
#[test]
fn orders_of_one_hundred_dollars_ship_free_so_the_banner_promise_holds() {
    assert_eq!(shipping_fee(Cents(10_000)), Cents(0));
}
\`\`\`

### 2. Hand written fake for a port you own
Bad
\`\`\`rust
#[tokio::test]
async fn place() {
    let mut repo = MockOrderRepository::new();
    repo.expect_save().times(1).returning(|_| Ok(()));
    OrderService::new(repo).place(an_order().build()).await.unwrap();
}
\`\`\`
Good
\`\`\`rust
#[derive(Default)]
struct InMemoryOrders {
    saved: std::sync::Mutex<Vec<Order>>,
}

impl OrderRepository for InMemoryOrders {
    async fn save(&self, order: &Order) -> Result<(), RepoError> {
        self.saved.lock().unwrap().push(order.clone());
        Ok(())
    }
}

#[tokio::test]
async fn placed_order_is_stored_as_pending_so_the_warehouse_can_pick_it() {
    let service = OrderService::new(InMemoryOrders::default());

    service.place(an_order().build()).await.unwrap();

    let statuses: Vec<Status> = service.repo().saved.lock().unwrap().iter().map(|o| o.status).collect();
    assert_eq!(statuses, vec![Status::Pending]);
}
\`\`\`

### 3. Real Postgres in a container
Bad
\`\`\`rust
#[tokio::test]
async fn overdue() {
    let pool = PgPool::connect("postgres://app:app@localhost:5432/app").await.unwrap();
    let found = PgInvoices::new(pool).overdue(day(2026, 2, 1)).await.unwrap();
    assert!(!found.is_empty());
}
\`\`\`
Good
\`\`\`rust
use testcontainers_modules::postgres::Postgres;
use testcontainers_modules::testcontainers::{ImageExt, runners::AsyncRunner};

#[tokio::test]
async fn overdue_skips_paid_invoices_so_paid_customers_get_no_reminder() -> Result<(), Box<dyn std::error::Error>> {
    let node = Postgres::default().with_tag("18").start().await?;
    let port = node.get_host_port_ipv4(5432).await?;
    let pool = PgPool::connect(&format!("postgres://postgres:postgres@127.0.0.1:{port}/postgres")).await?;
    sqlx::migrate!().run(&pool).await?;
    let invoices = PgInvoices::new(pool);
    invoices.insert(&an_invoice("paid").due(day(2026, 1, 1)).paid().build()).await?;
    invoices.insert(&an_invoice("late").due(day(2026, 1, 1)).build()).await?;

    let overdue = invoices.overdue(day(2026, 2, 1)).await?;

    assert_eq!(overdue.iter().map(|i| i.id.as_str()).collect::<Vec<_>>(), vec!["late"]);
    Ok(())
}
\`\`\`

### 4. Inject the clock
Bad
\`\`\`rust
#[test]
fn trial() {
    let account = Account::start_trial();
    assert!(account.trial_active());
}
\`\`\`
Good
\`\`\`rust
struct FixedClock(DateTime<Utc>);

impl Clock for FixedClock {
    fn now(&self) -> DateTime<Utc> {
        self.0
    }
}

#[test]
fn trial_ends_after_fourteen_days_so_free_users_start_paying() {
    let started = Utc.with_ymd_and_hms(2026, 3, 1, 9, 0, 0).unwrap();
    let account = Account::start_trial(&FixedClock(started));

    assert!(!account.trial_active(&FixedClock(started + TimeDelta::days(14))));
}
\`\`\`

### 5. Assert the exact error
Bad
\`\`\`rust
#[test]
fn bad_quantity() {
    assert!(Order::new("sku-1", 0).is_err());
}
\`\`\`
Good
\`\`\`rust
#[test]
fn zero_quantity_is_rejected_with_its_own_error_so_the_api_answers_400_with_the_reason() {
    assert_eq!(Order::new("sku-1", 0), Err(OrderError::ZeroQuantity { sku: "sku-1".into() }));
}
\`\`\`

### 6. Property-based invariant with proptest
Bad
\`\`\`rust
#[test]
fn split() {
    assert_eq!(split_bill(Cents(100), 3), vec![Cents(34), Cents(33), Cents(33)]);
}
\`\`\`
Good
\`\`\`rust
proptest! {
    #[test]
    fn split_bill_never_loses_a_cent_so_the_shares_always_add_up(total in 0i64..10_000_000, people in 1usize..50) {
        let shares = split_bill(Cents(total), people);

        prop_assert_eq!(shares.len(), people);
        prop_assert_eq!(shares.iter().map(|c| c.0).sum::<i64>(), total);
    }
}
\`\`\`

### 7. Snapshot with stable output
Bad
\`\`\`rust
#[test]
fn report() {
    insta::assert_debug_snapshot!(monthly_report(&march_sales()));
}
\`\`\`
Good
\`\`\`rust
#[test]
fn monthly_report_keeps_its_json_shape_so_the_finance_export_does_not_break() {
    let report = monthly_report(&march_sales());

    insta::with_settings!({ sort_maps => true }, {
        insta::assert_json_snapshot!(report, { ".id" => "[id]" });
    });
}
\`\`\`
The bad one snapshots \`Debug\` of a \`HashMap\`, whose order changes between runs, and a random report id.

### 8. Fuzz target that only fails on real bugs
Bad
\`\`\`rust
#![no_main]
use libfuzzer_sys::fuzz_target;

fuzz_target!(|data: &[u8]| {
    let order = shop::parse_order(data).unwrap();
    assert!(order.qty > 0);
});
\`\`\`
Good
\`\`\`rust
#![no_main]
use libfuzzer_sys::fuzz_target;

fuzz_target!(|data: &[u8]| {
    if let Ok(order) = shop::parse_order(data) {
        assert_eq!(shop::parse_order(&shop::encode_order(&order)), Ok(order));
    }
});
\`\`\`
The bad target panics on every invalid input, so libFuzzer reports noise. The good one accepts errors and fails only on a panic inside the parser or a round trip that changes the order.

### 9. Do not test serde, test your wire format
Bad
\`\`\`rust
#[test]
fn serde_round_trip() {
    let item = Item { sku: "a".into(), qty: 1 };
    let json = serde_json::to_string(&item).unwrap();
    assert_eq!(serde_json::from_str::<Item>(&json).unwrap(), item);
}
\`\`\`
Good
\`\`\`rust
#[test]
fn order_json_uses_camel_case_and_string_money_so_the_mobile_app_can_read_it() {
    let order = an_order().with_total("19.90").build();

    let json = serde_json::to_value(OrderResponse::from(&order)).unwrap();

    assert_eq!(json["totalAmount"], serde_json::json!("19.90"));
}
\`\`\`

### 10. Do not test the standard library
Bad
\`\`\`rust
#[test]
fn vec_sorts() {
    let mut v = vec![3, 1, 2];
    v.sort();
    assert_eq!(v, vec![1, 2, 3]);
}
\`\`\`
Good
\`\`\`rust
#[test]
fn search_lists_cheapest_first_and_breaks_ties_by_name_so_results_never_jump_around() {
    let results = search(&[product("pen", 300), product("ink", 300), product("pad", 100)]);

    assert_eq!(results.iter().map(|p| p.name.as_str()).collect::<Vec<_>>(), vec!["pad", "ink", "pen"]);
}
\`\`\`

### 11. Paused time instead of a real wait
Bad
\`\`\`rust
#[tokio::test]
async fn retries() {
    let gateway = FlakyGateway::failing_times(2);
    tokio::spawn(charge_with_retry(gateway.clone(), payment()));
    tokio::time::sleep(Duration::from_secs(5)).await;
    assert_eq!(gateway.calls(), 3);
}
\`\`\`
Good
\`\`\`rust
#[tokio::test(start_paused = true)]
async fn charge_retries_twice_with_backoff_so_a_short_gateway_blip_does_not_lose_the_sale() {
    let gateway = FlakyGateway::failing_times(2);

    let receipt = charge_with_retry(&gateway, payment()).await;

    assert_eq!(receipt.map(|r| r.attempts), Ok(3));
}
\`\`\`
With \`start_paused\` the runtime jumps over every backoff \`sleep\` when it is idle, so the test takes milliseconds and never races.

### 12. Test data builder
Bad
\`\`\`rust
let order = Order {
    id: OrderId::new("o-1"),
    customer: CustomerId::new("c-1"),
    items: vec![Item::new("a", 1, Cents(1000))],
    country: "US".into(),
    coupon: None,
    status: Status::New,
    created_at: Utc.with_ymd_and_hms(2026, 1, 1, 0, 0, 0).unwrap(),
};
\`\`\`
Good
\`\`\`rust
pub struct OrderBuilder(Order);

pub fn an_order() -> OrderBuilder {
    OrderBuilder(Order {
        id: OrderId::new("o-1"),
        customer: CustomerId::new("c-1"),
        items: vec![Item::new("a", 1, Cents(1000))],
        country: "US".into(),
        coupon: None,
        status: Status::New,
        created_at: Utc.with_ymd_and_hms(2026, 1, 1, 0, 0, 0).unwrap(),
    })
}

impl OrderBuilder {
    pub fn with_country(mut self, country: &str) -> Self {
        self.0.country = country.into();
        self
    }

    pub fn build(self) -> Order {
        self.0
    }
}

#[test]
fn brazilian_orders_pay_sixty_percent_import_tax_so_customs_releases_the_parcel() {
    assert_eq!(import_tax(&an_order().with_country("BR").build()), Cents(600));
}
\`\`\`

### 13. should_panic passes on any panic
Bad
\`\`\`rust
#[test]
#[should_panic]
fn rejects_negative() {
    Money::parse("-5.00").unwrap();
}
\`\`\`
Good
\`\`\`rust
#[test]
fn negative_amounts_are_refused_so_a_refund_can_never_be_entered_as_a_charge() {
    assert_eq!(Money::parse("-5.00"), Err(MoneyError::Negative));
}
\`\`\`
The bad test stays green when \`parse\` panics on an index out of bounds. Return a \`Result\` and assert the variant.
`,Ir='# scala tests\n\n## Stack\n* ScalaTest 3.2.20\n* scalatestplus-scalacheck 3.2.20.0 (`scalacheck-1-18`, ScalaCheck 1.18.x)\n* testcontainers-scala (on Testcontainers 2.x)\n* Golden files (no snapshot library)\n* Jazzer (standalone runner)\n* Stryker4s (sbt-stryker4s 1.x)\n* sbt-scoverage 2.x\n* lizard\n\n## Layout\n* Unit, property-based and golden tests: `src/test/scala/<package>/<Thing>Spec.scala`.\n* Integration and chaos tests: a separate sbt project, `integration/src/test/scala/<package>/<Thing>IT.scala`. Chaos tests end in `ChaosIT`. sbt deprecated the `IntegrationTest` configuration, so do not use `It/test`.\n* Golden files: `src/test/resources/golden/`.\n* Fuzz targets: `src/test/scala/<package>/fuzz/<Thing>Fuzz.scala`, corpus in `fuzz/corpus/<target>/`.\n* Test data: `src/test/scala/<package>/TestData.scala` with one default instance per case class.\n* Shared tools outside sbt: `e2e/`, `e2e/visual/`, `contract/`, `stress/`, `chaos/` at the repo root.\n\n## Test types\n| Type | Tool | Lives in | Command |\n|---|---|---|---|\n| unit | ScalaTest 3.2.20 `AnyFlatSpec` with `Matchers` | `src/test/scala`, `*Spec` | `sbt test` |\n| integration | testcontainers-scala Postgres | `integration/src/test/scala`, `*IT` | `sbt integration/test` |\n| e2e | shared: Playwright 1.x | `e2e/` | `npx playwright test e2e` |\n| contract | shared: Schemathesis 4.x in podman against `openapi.yml`, Pact only when other teams consume the API | `contract/` | `podman run --rm -v "$PWD:/work:ro" docker.io/schemathesis/schemathesis:stable run /work/openapi.yml --url http://host.containers.internal:8080 --checks all` |\n| property-based | `ScalaCheckPropertyChecks` from scalatestplus-scalacheck | `src/test/scala`, `*Spec` | `sbt test` |\n| snapshot | golden files with ScalaTest `shouldBe` | `src/test/resources/golden` | `sbt test`, refresh with `UPDATE_GOLDEN=1 sbt test` |\n| css | shared: Playwright 1.x `toHaveScreenshot` | `e2e/visual/` | `npx playwright test e2e/visual` |\n| fuzz | Jazzer standalone with a `fuzzerTestOneInput` object | `src/test/scala/<package>/fuzz`, `fuzz/corpus` | `./test-fuzz.sh` |\n| stress | shared: k6 1.x | `stress/` | `k6 run stress/orders.ts` |\n| chaos | Toxiproxy 2.x container from the Testcontainers Toxiproxy module, Chaos Mesh 2.x on Kubernetes | `*ChaosIT`, `chaos/` | `sbt "integration/testOnly *ChaosIT"` |\n| mutation | Stryker4s | `stryker4s.conf` | `sbt stryker` |\n\nTest libraries and projects in `build.sbt`. Set `tcScala` to the testcontainers-scala release built on Testcontainers 2.x, check its releases page.\n```scala\nval tcScala = "<testcontainers-scala release on Testcontainers 2.x>"\n\nlazy val core = (project in file("."))\n  .settings(\n    libraryDependencies ++= Seq(\n      "org.scalatest" %% "scalatest" % "3.2.20" % Test,\n      "org.scalatestplus" %% "scalacheck-1-18" % "3.2.20.0" % Test,\n      "com.code-intelligence" % "jazzer-api" % "0.30.0" % Test\n    )\n  )\n\nlazy val integration = (project in file("integration"))\n  .dependsOn(core % "compile->compile;test->test")\n  .settings(\n    publish / skip := true,\n    libraryDependencies ++= Seq(\n      "com.dimafeng" %% "testcontainers-scala-scalatest" % tcScala % Test,\n      "com.dimafeng" %% "testcontainers-scala-postgresql" % tcScala % Test\n    )\n  )\n```\n\n`test-fuzz.sh` runs one target for 60 seconds. A finding is a thrown exception, so the target throws when a rule breaks.\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\n\ncp="$(sbt -error Test/compile "export Test/fullClasspath" | tail -1)"\nmkdir -p fuzz/corpus/order-csv\njazzer --cp="$cp" --target_class=shop.acme.orders.fuzz.OrderCsvFuzz -max_total_time=60 fuzz/corpus/order-csv\n```\n\n`stryker4s.conf` in JSON form, which HOCON reads. The build fails when the mutation score is under 70.\n```json\n{\n  "stryker4s": {\n    "mutate": ["src/main/scala/**/*.scala"],\n    "thresholds": { "high": 80, "low": 60, "break": 70 }\n  }\n}\n```\n\n## Coverage\nsbt-scoverage 2.x. Add `addSbtPlugin("org.scoverage" % "sbt-scoverage" % "2.3.1")` to `project/plugins.sbt`, then in `build.sbt`:\n```scala\nThisBuild / coverageMinimumStmtTotal := 80\nThisBuild / coverageMinimumBranchTotal := 70\nThisBuild / coverageFailOnMinimum := true\nThisBuild / coverageExcludedPackages := "shop\\\\.acme\\\\.Main;shop\\\\.acme\\\\.generated\\\\..*"\n```\n\nScala 3 writes coverage from the compiler itself. Scoverage counts statements, so the statement rate is the line gate. Check that the branch rate looks sane on your Scala version before you trust it. `test-coverage.sh` turns the halt off, reads the root of `scoverage.xml` and gates both rates:\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\n\nsbt "set ThisBuild / coverageFailOnMinimum := false" clean coverage test integration/test coverageReport coverageAggregate\nxml="$(ls target/scala-*/scoverage-report/scoverage.xml | head -1)"\n[ -s "$xml" ] || { echo "ERROR: no scoverage report" >&2; exit 1; }\n\nattr() { grep -o "$1=\\"[0-9.]*\\"" "$xml" | head -1 | grep -oE \'[0-9.]+\'; }\n\nstatements="$(attr statement-count)"\n[ "${statements:-0}" -gt 0 ] || { echo "ERROR: 0 statements measured" >&2; exit 1; }\n\ngate() {\n  local name="$1" rate="$2" min="$3"\n  echo "$name coverage: $rate% of $statements statements, gate $min%"\n  awk -v r="$rate" -v m="$min" \'BEGIN { exit !(r >= m) }\' || { echo "ERROR: $name coverage $rate% is under $min%" >&2; exit 1; }\n}\n\ngate statement "$(attr statement-rate)" 80\ngate branch "$(attr branch-rate)" 70\n```\n\n## Cyclomatic complexity\nlizard (Python, run with `uvx`). No Rust based tool reads Scala. lizard has no config file, the flags are the config: `-l scala` for the language and `-C 15` for the gate. `uvx lizard -l scala -C 15 -w src integration` prints only the functions over the gate. The script reads the CSV (column 2 is CCN, 7 the file, 8 the function) so it can print the top 10 too.\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")"\n\nuvx lizard -l scala --csv src integration > lizard.csv\ncount="$(wc -l < lizard.csv | tr -d \' \')"\n[ "$count" -gt 0 ] || { echo "ERROR: lizard found 0 functions" >&2; exit 1; }\n\necho "top 10 of $count functions by cyclomatic complexity:"\nawk -F, \'{ print $2, $7, $8 }\' lizard.csv | sort -nr | head -10\n\nawk -F, \'$2 > 15 { print $2, $7, $8 }\' lizard.csv > over.txt\n[ ! -s over.txt ] || { cat over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }\necho "OK: no function over cyclomatic 15"\n```\n\n## Idiomatic tests in scala\n* One style per project: `AnyFlatSpec with Matchers`, `"the subject" should "follow the rule so the reason holds" in { }`.\n* Domain code returns `Either`. Assert the whole value: `shouldBe Left(AppError.NotFound("o-404"))`. Use `EitherValues` and `.left.value` only when you check one field.\n* Property tests use `ScalaCheckPropertyChecks` with explicit `Gen` ranges: `forAll(Gen.choose(1, 50)) { ... }`. `whenever` throws away inputs, and too many discards make ScalaCheck give up.\n* Futures: mix in `ScalaFutures` and call `futureValue` with a `PatienceConfig`, or use `AsyncFlatSpec`. Never `Await.result` with `Duration.Inf`.\n* Async side effects: mix in `Eventually` and wait with `eventually(timeout(5.seconds), interval(50.millis)) { }` from `SpanSugar`. No `Thread.sleep`.\n* Fakes are `final class` instances of your port `trait` with a `ListBuffer` or `Map` inside. mockito-scala is not in the stack.\n* Test data is one default instance per case class in `TestData`, changed with `copy(country = "BR")`.\n* Pass `java.time.Clock` with `using` and give the test a `Clock.fixed`.\n* `TestContainerForAll` starts one Postgres per suite. `TestContainersForEach` only when a test must start clean.\n* sbt runs suites in parallel by default. No `var` in a companion object and no shared mutable fixture between suites.\n* Compile tests with the same `-Werror` flags as main code, so a non exhaustive `match` in a test fails the build.\n\n## Do not test in scala\n* `case class` `equals`, `hashCode`, `copy`, `unapply` and `toString`. `enum` `values`, `ordinal` and `valueOf`. `opaque type` `apply` with no checks.\n* `Option`, `Either` and `Try` combinators, `for` comprehensions, collections (`sortBy`, `groupBy`, `foldLeft`), `BigDecimal` arithmetic. Test the rule that uses them.\n* `given` and `using` resolution, `extension` methods that only forward, `match` exhaustiveness (the compiler warns).\n* Netty pipelines, HikariCP pool settings, Spring injection, `java.net.http.HttpClient`. Test your handler through a real HTTP call, your SQL on real Postgres and your `AppError` to status mapping.\n* `main` and config case classes with no logic. `AppConfig.load` rejecting a missing variable is logic, test it.\n\n## Bad vs Good\n\n### 1. Name the rule and why\nBad\n```scala\n"Shipping" should "work" in {\n  shipping.fee(Money("100.00")) shouldBe Money("0.00")\n}\n```\nGood\n```scala\n"shipping" should "be free from 100 so the banner promise is kept" in {\n  shipping.fee(Money("100.00")) shouldBe Money("0.00")\n}\n```\n\n### 2. Hand written fake for the port you own\nBad\n```scala\n"checkout" should "pay" in {\n  val gateway = mock[PaymentGateway]\n  when(gateway.charge(any[Payment])).thenReturn(Right(Receipt("r-1")))\n  Checkout(gateway).pay(cart)\n  verify(gateway).charge(any[Payment])\n}\n```\nGood\n```scala\nfinal class InMemoryPaymentGateway extends PaymentGateway:\n  private val charged = ListBuffer.empty[Payment]\n  def charges: List[Payment] = charged.toList\n  def charge(payment: Payment): Either[AppError, Receipt] =\n    charged += payment\n    Right(Receipt(s"r-${charged.size}"))\n\n"checkout" should "charge the cart total once so the buyer is never billed twice" in {\n  val gateway = InMemoryPaymentGateway()\n\n  Checkout(gateway).pay(aCart.copy(total = Money("45.00")))\n\n  gateway.charges.map(_.amount) shouldBe List(Money("45.00"))\n}\n```\n\n### 3. Real Postgres with testcontainers-scala\nBad\n```scala\nval invoices = JdbcInvoiceRepository(Db.migrated("jdbc:h2:mem:test;MODE=PostgreSQL", "sa", ""))\n```\nGood\n```scala\nclass InvoiceRepositoryIT extends AnyFlatSpec with Matchers with TestContainerForAll:\n  override val containerDef: PostgreSQLContainer.Def = PostgreSQLContainer.Def(DockerImageName.parse("postgres:18"))\n\n  "findOverdue" should "skip paid invoices so paid customers get no reminder" in withContainers { pg =>\n    val invoices = JdbcInvoiceRepository(Db.migrated(pg.jdbcUrl, pg.username, pg.password))\n    invoices.save(anInvoice.copy(id = InvoiceId("paid"), paid = true))\n    invoices.save(anInvoice.copy(id = InvoiceId("late"), paid = false))\n\n    invoices.findOverdue(LocalDate.parse("2026-02-01")).map(_.map(_.id)) shouldBe Right(List(InvoiceId("late")))\n  }\n```\n\n### 4. Inject the clock\nBad\n```scala\n"a token" should "expire" in {\n  val token = tokens.issue("ana")\n  Thread.sleep(61000)\n  tokens.isExpired(token) shouldBe true\n}\n```\nGood\n```scala\n"a token" should "expire sixty seconds after issue so a stolen token stops working" in {\n  val issued = Instant.parse("2026-01-01T12:00:00Z")\n  given Clock = Clock.fixed(issued.plusSeconds(61), ZoneOffset.UTC)\n\n  Tokens().isExpired(Token("ana", issued)) shouldBe true\n}\n```\n\n### 5. Assert the exact error\nBad\n```scala\n"reserve" should "fail" in {\n  stock.reserve("pen", 11).isLeft shouldBe true\n}\n```\nGood\n```scala\n"reserving more than on hand" should "report the missing count so the UI can offer the rest" in {\n  val stock = Stock(Map(Sku("pen") -> 10))\n\n  stock.reserve(Sku("pen"), 11) shouldBe Left(AppError.InsufficientStock(Sku("pen"), missing = 1))\n}\n```\n\n### 6. Property-based test with generators, not whenever\nBad\n```scala\n"split" should "add up" in {\n  forAll { (cents: Long, people: Int) =>\n    whenever(cents >= 0 && people > 0 && people <= 50) {\n      Bill.split(cents, people).sum shouldBe cents\n    }\n  }\n}\n```\nGood\n```scala\n"splitting a bill" should "keep every cent so the shares always add up to the total" in {\n  forAll(Gen.choose(0L, 1_000_000L), Gen.choose(1, 50)) { (cents, people) =>\n    Bill.split(cents, people).sum shouldBe cents\n  }\n}\n```\n\n### 7. Golden file for a big output\nBad\n```scala\n"statement" should "render" in {\n  Statement.render(account, YearMonth.of(2026, 1)) should include("Total")\n}\n```\nGood\n```scala\nobject Golden extends Matchers:\n  private val dir = Paths.get("src/test/resources/golden")\n\n  def assertMatches(name: String, actual: String): Assertion =\n    val file = dir.resolve(name)\n    if sys.env.contains("UPDATE_GOLDEN") then Files.writeString(file, actual)\n    actual shouldBe Files.readString(file)\n\n"the monthly statement" should "keep its layout so the bank import keeps reading it" in {\n  val account = anAccount.copy(payments = List(payment("2026-01-05", "120.00"), payment("2026-01-20", "80.00")))\n  Golden.assertMatches("statement-2026-01.txt", Statement.render(account, YearMonth.of(2026, 1)))\n}\n```\n\n### 8. Fuzz target that checks something\nBad\n```scala\nobject OrderCsvFuzz:\n  def fuzzerTestOneInput(data: FuzzedDataProvider): Unit =\n    Try(OrderCsv.parse(data.consumeRemainingAsString()))\n```\nGood\n```scala\nobject OrderCsvFuzz:\n  def fuzzerTestOneInput(data: FuzzedDataProvider): Unit =\n    OrderCsv.parse(data.consumeRemainingAsString()) match\n      case Right(orders) => require(OrderCsv.parse(OrderCsv.write(orders)) == Right(orders), "round trip changed the orders")\n      case Left(error)   => require(error.line > 0, s"rejected without a line number: $error")\n```\n\n### 9. Test your mapping, not the library\nBad\n```scala\n"the pool" should "keep its size" in {\n  val ds = HikariDataSource(hikariConfig)\n  ds.getMaximumPoolSize shouldBe 10\n}\n```\nGood\n```scala\n"a missing order" should "answer 404 so clients can tell it from a server bug" in {\n  AppError.status(AppError.NotFound("o-404")) shouldBe 404\n}\n```\n\n### 10. Test your rule, not Option\nBad\n```scala\n"Option" should "fall back" in {\n  None.getOrElse("guest") shouldBe "guest"\n}\n```\nGood\n```scala\n"a visitor with no account" should "see the list price so member discounts stay for members" in {\n  Pricing.price(Sku("pen"), customer = None) shouldBe Money("12.00")\n}\n```\n\n### 11. Wait for the result, do not sleep\nBad\n```scala\n"the outbox" should "publish" in {\n  outbox.enqueue(OrderPlaced(OrderId("o-1")))\n  Thread.sleep(2000)\n  bus.events should have size 1\n}\n```\nGood\n```scala\n"the outbox" should "publish each placed order so the warehouse sees every order" in {\n  outbox.enqueue(OrderPlaced(OrderId("o-1")))\n\n  eventually(timeout(5.seconds), interval(50.millis)) {\n    bus.events shouldBe List(OrderPlaced(OrderId("o-1")))\n  }\n}\n```\n\n### 12. Test data with copy\nBad\n```scala\nval order = Order(OrderId("o-1"), CustomerId("c-1"), List(Line(Sku("book"), 1, Money("10.00"))),\n  Address("Main St", "1", "Porto Alegre", "RS", "90000-000", "BR"), Status.Pending, Instant.parse("2026-01-01T00:00:00Z"))\n```\nGood\n```scala\nobject TestData:\n  val anOrder: Order = Order(OrderId("o-1"), CustomerId("c-1"), List(Line(Sku("book"), 1, Money("10.00"))),\n    Address.in("US"), Status.Pending, Instant.parse("2026-01-01T00:00:00Z"))\n\n"orders to Brazil" should "pay import duty so the landed cost is shown before payment" in {\n  duties.of(anOrder.copy(address = Address.in("BR"))) shouldBe Money("6.00")\n}\n```\n\n### 13. Await a Future with a timeout\nBad\n```scala\n"a quote" should "convert" in {\n  Await.result(quotes.quote(Money("10.00"), "BRL"), Duration.Inf) shouldBe Money("51.00")\n}\n```\nGood\n```scala\nclass QuoteServiceSpec extends AnyFlatSpec with Matchers with ScalaFutures:\n  override implicit val patienceConfig: PatienceConfig = PatienceConfig(timeout = 2.seconds, interval = 20.millis)\n\n  "a quote" should "use the rate of the day so prices match the bank" in {\n    QuoteService(FixedRates(Rate("5.10"))).quote(Money("10.00"), "BRL").futureValue shouldBe Money("51.00")\n  }\n```\n',Lr=`# swift tests

## Stack
* Swift Testing (\`import Testing\`, Swift 6.4 toolchain)
* XCUITest (Xcode 27.x)
* swift-snapshot-testing 1.x (1.17 or newer for Swift Testing support)
* Parameterized \`@Test(arguments:)\` with a seeded generator for property tests
* libFuzzer through \`swiftc -sanitize=fuzzer\`
* Muter for mutation testing
* llvm-cov from the toolchain (\`swift test --enable-code-coverage\`)
* arborist-cli 0.2.x (binary \`arborist\`)
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x, Playwright 1.x (shared)

## Layout
* One test target per package: \`Tests/DomainTests/\` for unit, property and snapshot tests. File names end in \`Tests.swift\`.
* Integration tests get their own target: \`Tests/IntegrationTests/\` (SwiftData on a real store file, \`APIClient\` against a stub).
* Snapshots: \`__Snapshots__/<TestFile>/\` next to the test file, written by swift-snapshot-testing.
* Fakes and samples: \`Tests/TestSupport/\` as a target the test targets depend on (\`InMemoryOrderRepository\`, \`FixedTime\`, \`Order.sample(...)\`).
* XCUITest: \`ShopUITests/\` in the Xcode project. Fuzz: \`Fuzz/<Name>Fuzz.swift\`. Chaos: \`chaos/\`.
* Every script runs in release mode, as the swift stack asks. \`@testable import\` needs \`-Xswiftc -enable-testing\` in release.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | Swift Testing | \`Tests/DomainTests/\` | \`swift test -c release -Xswiftc -enable-testing --filter DomainTests\` |
| integration | Swift Testing with a SwiftData store file and an \`APIClient\` stub | \`Tests/IntegrationTests/\` | \`swift test -c release -Xswiftc -enable-testing --filter IntegrationTests\` |
| e2e | XCUITest | \`ShopUITests/\` | \`xcodebuild test -scheme ShopUITests -configuration Release -destination "platform=iOS Simulator,name=iPhone 17"\` |
| contract | Schemathesis 4.x in podman against the backend \`openapi.yml\`, run by the backend. The app decodes the response samples of \`openapi.yml\` in an integration test | \`contract/\` | \`./test-contract.sh\` |
| property-based | \`@Test(arguments:)\` fed by a seeded \`RandomNumberGenerator\` | \`Tests/DomainTests/\` | \`swift test -c release -Xswiftc -enable-testing --filter DomainTests\` |
| snapshot | swift-snapshot-testing 1.x with \`.json\` and \`.dump\` | \`__Snapshots__/\` | \`swift test -c release -Xswiftc -enable-testing --filter DomainTests\` |
| css | swift-snapshot-testing \`.image\` on the simulator for SwiftUI views in light, dark and large Dynamic Type. Web pages use Playwright | \`ShopTests/Visual/\` | \`xcodebuild test -scheme ShopTests -configuration Release -destination "platform=iOS Simulator,name=iPhone 17"\` |
| fuzz | libFuzzer with \`-sanitize=fuzzer,address\` on the Linux toolchain | \`Fuzz/\` | \`./test-fuzz.sh\` |
| stress | k6 1.x, run by the backend. The app has no stress tests | \`stress/\` | \`k6 run stress/orders.js\` |
| chaos | Toxiproxy 2.x between the \`APIClient\` and a local stub: latency and reset toxics | \`chaos/\` | \`./test-chaos.sh\` |
| mutation | Muter with \`muter.conf.yml\` | \`muter.conf.yml\` | \`muter run\` |

\`muter.conf.yml\` for a package runs the package scheme through xcodebuild:
\`\`\`yaml
executable: /usr/bin/xcodebuild
arguments:
  - test
  - -scheme
  - Shop-Package
  - -destination
  - platform=macOS
exclude:
  - Tests
  - .build
\`\`\`
I could not verify a Muter flag that fails the run under a mutation score. Read the score in the report, and check with \`muter --help\`.

## Coverage
* Tool: llvm-cov from the toolchain. \`swift test --enable-code-coverage\` writes the export JSON and \`--show-codecov-path\` prints where.
* Swift reports branch coverage as 0, so region coverage is the branch gate: lines at least 80%, regions at least 70%.
* Count only \`Sources/\`. Leave out the app entry point (\`@main\`) and generated code.
* Release builds merge some regions, so the numbers can be a little lower than a debug run. Keep the gate.

\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"

swift test -c release -Xswiftc -enable-testing --enable-code-coverage
json="$(swift test -c release -Xswiftc -enable-testing --show-codecov-path)"
[ -f "$json" ] || { echo "ERROR: $json missing" >&2; exit 1; }

read -r lh lf rh rf < <(jq -r '[.data[0].files[] | select(.filename | test("/Sources/")) | select(.filename | test("App\\\\.swift$") | not) | .summary]
  | "\\(map(.lines.covered) | add // 0) \\(map(.lines.count) | add // 0) \\(map(.regions.covered) | add // 0) \\(map(.regions.count) | add // 0)"' "$json")
[ "$lf" -gt 0 ] || { echo "ERROR: 0 lines measured" >&2; exit 1; }

line_pct=$(awk -v h="$lh" -v t="$lf" 'BEGIN { printf "%.2f", 100 * h / t }')
region_pct=$(awk -v h="$rh" -v t="$rf" 'BEGIN { printf "%.2f", (t == 0) ? 100 : 100 * h / t }')
echo "line coverage: $line_pct% ($lh of $lf lines)"
echo "branch coverage (regions): $region_pct% ($rh of $rf regions)"

awk -v p="$line_pct" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: line coverage under 80%" >&2; exit 1; }
awk -v p="$region_pct" 'BEGIN { exit !(p >= 70) }' || { echo "ERROR: region coverage under 70%" >&2; exit 1; }
\`\`\`

## Cyclomatic complexity
* Tool: arborist-cli 0.2.x. Its \`--threshold\` flag gates cognitive complexity, so the script reads the JSON and checks \`cyclomatic\`.
* Run it on \`Sources\` and \`Tests\`. \`--gitignore\` keeps \`.build\` out.

\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"

arborist . --gitignore --format json > complexity.json
echo "top 10 functions by cyclomatic complexity:"
jq -r '[.[] | .path as $p | .functions[] | {c: .cyclomatic, at: "\\($p):\\(.start_line) \\(.name)"}] | sort_by(-.c) | .[:10][] | "\\(.c) \\(.at)"' complexity.json

jq -r '.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\\($p):\\(.start_line) \\(.name) \\(.cyclomatic)"' complexity.json > over.txt
[ ! -s over.txt ] || { cat over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
\`\`\`

## Idiomatic tests in swift
* \`@Suite\` on a \`struct\`, \`@Test\` on each function, \`#expect\` for checks and \`try #require\` to unwrap. Never \`!\`, \`try!\` or \`as!\` in a test: a crash stops the whole run.
* Swift Testing makes a new suite instance for every test. Put setup in \`init\`, so no test sees another test's state.
* Tests run in parallel by default. No \`static var\`, no \`.shared\` singletons in code under test. Use \`.serialized\` only for tests that share one outside resource.
* \`@Test(arguments:)\` for tables. Use \`zip\` for input and expected pairs, never two collections that make a cross product by accident.
* \`#expect(throws: OrderError.empty) { ... }\` with an \`Equatable\` error enum checks the exact case.
* \`await confirmation(expectedCount: 1) { confirm in ... }\` for callbacks that must fire a set number of times.
* \`.timeLimit(.minutes(1))\` on async tests that wait for a stream, so a hang fails instead of blocking CI.
* \`@MainActor\` on tests of \`@MainActor\` view models. Do not hop with \`Task\` and hope.
* Fakes are \`actor\` or \`final class\` types conforming to the port protocol, kept in \`TestSupport\`.
* \`withKnownIssue\` only with an issue link and an owner, never to go green.
* XCUITest finds elements by \`accessibilityIdentifier\` and starts the app with launch arguments that load fixture data.
* \`assertSnapshot\` needs swift-snapshot-testing 1.17 or newer inside \`@Test\`. Older versions call \`XCTFail\`, which Swift Testing ignores, so the test always passes.

## Do not test in swift
| Do not test | Test instead |
|---|---|
| synthesized \`Codable\`, \`Equatable\`, \`Hashable\` | your custom \`init(from:)\` and the decoding rules you wrote |
| SwiftUI showing a \`Text\`, a \`List\` showing rows, a \`Button\` calling its action | the view model state the view renders, and the layout with image snapshots |
| \`@Observable\` tracking a change | the rule that changes the property |
| SwiftData saving an \`@Model\` property | your \`#Predicate\` and \`FetchDescriptor\` queries against a store file |
| \`URLSession\` sending a request | your \`APIClient\` request building, status mapping and decoding |
| \`JSONDecoder\` date and key strategies | your one shared \`JSONCoding\` setup with a real payload |
| \`Array.sorted\`, \`Set\`, \`Dictionary\`, \`String\` methods | the function that applies them to your data |
| \`Date.FormatStyle\` and \`Decimal.FormatStyle\` output | your money and date rules: rounding, currency, time zone |
| actor isolation and \`Sendable\` | nothing, the Swift 6 compiler checks them |

## Bad vs Good

### 1. Name the rule and why
Bad
\`\`\`swift
@Test func testFee() {
    #expect(shippingFee(for: Cents(9999)) == Cents(990))
}
\`\`\`
Good
\`\`\`swift
@Test("carts under 100 dollars pay 9.90 shipping so the free shipping banner is exact")
func shippingFeeUnderThreshold() {
    #expect(shippingFee(for: Cents(9999)) == Cents(990))
    #expect(shippingFee(for: Cents(10000)) == Cents(0))
}
\`\`\`

### 2. Hand written fake for the port
Bad
\`\`\`swift
@Test func placesOrder() async throws {
    let repository = MockOrderRepository()
    repository.stub(\\.save, returning: ())
    try await Checkout(repository: repository).place(cart)
    #expect(repository.invocations(\\.save) == 1)
}
\`\`\`
Good
\`\`\`swift
actor InMemoryOrderRepository: OrderRepository {
    private(set) var saved: [Order] = []
    func save(_ order: Order) async throws { saved.append(order) }
}

@Test("a placed order is stored as pending so the warehouse waits for payment")
func placedOrderIsPending() async throws {
    let repository = InMemoryOrderRepository()
    try await Checkout(repository: repository, time: FixedTime("2026-12-01T10:00:00Z")).place(.sample())
    #expect(await repository.saved.map(\\.status) == [.pending])
}
\`\`\`

### 3. A real store, not a mocked repository
Bad
\`\`\`swift
@Test func openOrders() throws {
    let repository = StubOrderRepository(open: [.sample(id: "o-2")])
    #expect(try repository.open().map(\\.id) == ["o-2"])
}
\`\`\`
Good
\`\`\`swift
@Test("archived orders are left out of the open list so buyers see only what is in progress")
func archivedOrdersAreHidden() throws {
    let url = URL.temporaryDirectory.appending(path: "\\(UUID().uuidString).store")
    let container = try ModelContainer(for: OrderRecord.self, configurations: ModelConfiguration(url: url))
    let repository = SwiftDataOrderRepository(context: ModelContext(container))
    try repository.save(.sample(id: "o-1", archived: true))
    try repository.save(.sample(id: "o-2"))
    #expect(try repository.open().map(\\.id) == ["o-2"])
}
\`\`\`
The stub tests itself. The store file runs your \`#Predicate\` on the same SQLite engine the app ships with.

### 4. Inject the time
Bad
\`\`\`swift
@Test func couponExpired() {
    let coupon = Coupon(code: "TEN", expiresAt: Date().addingTimeInterval(-1))
    #expect(coupon.isExpired())
}
\`\`\`
Good
\`\`\`swift
@Test("a coupon stops working after its expiry second so late buyers do not get the old price")
func couponExpiresOnTheSecond() throws {
    let expiry = try Date("2026-12-31T23:59:59Z", strategy: .iso8601)
    let coupon = Coupon(code: "TEN", expiresAt: expiry)
    #expect(coupon.isExpired(at: expiry) == false)
    #expect(coupon.isExpired(at: expiry.addingTimeInterval(1)))
}
\`\`\`

### 5. Assert the exact error
Bad
\`\`\`swift
@Test func badPort() {
    #expect(throws: (any Error).self) { try port(from: ["PORT": "99999"]) }
}
\`\`\`
Good
\`\`\`swift
@Test("a port above 65535 is invalid so the app fails at launch instead of on the first request")
func portOutOfRange() {
    #expect(throws: ConfigError.invalid("PORT")) { try port(from: ["PORT": "99999"]) }
}
\`\`\`

### 6. Property-based with a seeded generator
Bad
\`\`\`swift
@Test func split() {
    #expect(splitBill(Cents(100), people: 3) == [Cents(34), Cents(33), Cents(33)])
}
\`\`\`
Good
\`\`\`swift
struct SplitMix64: RandomNumberGenerator {
    private var state: UInt64
    init(seed: UInt64) { state = seed }
    mutating func next() -> UInt64 {
        state &+= 0x9E37_79B9_7F4A_7C15
        var z = state
        z = (z ^ (z >> 30)) &* 0xBF58_476D_1CE4_E5B9
        z = (z ^ (z >> 27)) &* 0x94D0_49BB_1331_11EB
        return z ^ (z >> 31)
    }
}

struct BillCase: Sendable {
    let total: Int
    let people: Int
}

enum BillSamples {
    static let cases: [BillCase] = {
        var rng = SplitMix64(seed: 20261201)
        return (0..<200).map { _ in
            BillCase(total: Int.random(in: 0...10_000_000, using: &rng), people: Int.random(in: 1...50, using: &rng))
        }
    }()
}

@Test("splitting a bill keeps every cent for any total and group size so the bill always adds up", arguments: BillSamples.cases)
func splitKeepsEveryCent(sample: BillCase) {
    let shares = splitBill(Cents(sample.total), people: sample.people)
    #expect(shares.count == sample.people)
    #expect(shares.map(\\.rawValue).reduce(0, +) == sample.total)
}
\`\`\`
A fixed seed gives the same 200 cases on every run, and the failing case shows its arguments in the report.

### 7. Snapshot a small payload you can read
Bad
\`\`\`swift
@Test func appState() {
    assertSnapshot(of: AppState.loadedForTests(), as: .dump)
}
\`\`\`
Good
\`\`\`swift
@Suite(.snapshots(record: .missing))
struct ReceiptPayloadTests {
    @Test("the receipt payload keeps cents as integers and dates in UTC so the printer service reads it")
    func receiptPayloadShape() {
        let order = Order.sample(items: [.sample(sku: "pen", cents: 250, qty: 2)])
        assertSnapshot(of: ReceiptPayload(order: order), as: .json)
    }
}
\`\`\`

### 8. Fuzz target for a parser
Bad
\`\`\`swift
@Test(arguments: ["", "TEN", "%%%", "SAVE-200"])
func promoCodeDoesNotCrash(raw: String) {
    _ = try? PromoCode(parsing: raw)
}
\`\`\`
Good
\`\`\`swift
@_cdecl("LLVMFuzzerTestOneInput")
public func fuzzPromoCode(_ start: UnsafeRawPointer, _ count: Int) -> CInt {
    let text = String(decoding: UnsafeRawBufferPointer(start: start, count: count), as: UTF8.self)
    if let code = try? PromoCode(parsing: text) {
        precondition((0...100).contains(code.percent), "percent out of range: \\(code.percent)")
    }
    return 0
}
\`\`\`
\`test-fuzz.sh\` builds the target with the parser sources on the Linux toolchain, where libFuzzer ships:
\`\`\`bash
podman run --rm -v "$PWD:/src" -w /src docker.io/library/swift:6.4 bash -c \\
  'swiftc -sanitize=fuzzer,address -parse-as-library -O Sources/Domain/PromoCode.swift Fuzz/PromoCodeFuzz.swift -o .build/promo-fuzz && .build/promo-fuzz Fuzz/corpus/promo -max_total_time=60'
\`\`\`

### 9. Do not test SwiftUI
Bad
\`\`\`swift
@Test @MainActor func badgeShowsText() throws {
    let badge = StatusBadge(text: "Paid")
    #expect(badge.text == "Paid")
}
\`\`\`
Good
\`\`\`swift
@Test("an order unpaid for 3 days shows an overdue warning so support calls the buyer")
@MainActor
func unpaidOrderIsOverdue() throws {
    let model = OrderStatusModel(order: .sample(unpaidSince: "2026-12-01"), time: FixedTime("2026-12-04T09:00:00Z"))
    #expect(model.banner == .overdue(days: 3))
}
\`\`\`

### 10. Do not test synthesized Codable
Bad
\`\`\`swift
@Test func orderRoundTrip() throws {
    let order = Order.sample()
    let data = try JSONEncoder().encode(order)
    #expect(try JSONDecoder().decode(Order.self, from: data) == order)
}
\`\`\`
Good
\`\`\`swift
@Test("prices with more than 2 decimals are rejected so the app never rounds money on its own")
func priceWithThreeDecimalsIsRejected() {
    let payload = Data(#"{"sku":"pen","price":"2.505"}"#.utf8)
    #expect(throws: MoneyError.tooManyDecimals("2.505")) { try JSONCoding.decoder.decode(LineItem.self, from: payload) }
}
\`\`\`

### 11. Wait for the event, not the clock
Bad
\`\`\`swift
@Test func publishesEvent() async throws {
    let bus = EventBus()
    try await OrderService(bus: bus).save(.sample())
    try await Task.sleep(for: .seconds(2))
    #expect(await bus.published.count == 1)
}
\`\`\`
Good
\`\`\`swift
@Test("saving an order publishes one event so the badge count updates", .timeLimit(.minutes(1)))
func savingPublishesEvent() async throws {
    let bus = EventBus()
    var events = bus.events.makeAsyncIterator()
    try await OrderService(bus: bus).save(.sample(id: "o-1"))
    let event = await events.next()
    #expect(event == .orderSaved(id: "o-1"))
}
\`\`\`

### 12. Test data with a sample factory
Bad
\`\`\`swift
let order = Order(
    id: OrderID(rawValue: "o-1"), buyer: Buyer(id: "u-1", email: "ana@shop.acme.io", tier: .gold),
    items: [LineItem(sku: "pen", cents: Cents(250), qty: 2)], status: .pending,
    createdAt: Date(timeIntervalSince1970: 1_764_547_200), coupon: nil, archived: false
)
\`\`\`
Good
\`\`\`swift
extension Order {
    static func sample(
        id: String = "o-1",
        items: [LineItem] = [.sample()],
        status: OrderStatus = .pending,
        archived: Bool = false
    ) -> Order {
        Order(id: OrderID(rawValue: id), buyer: .sample(), items: items, status: status,
              createdAt: Date(timeIntervalSince1970: 1_764_547_200), coupon: nil, archived: archived)
    }
}
\`\`\`

### 13. try #require, never force unwrap
Bad
\`\`\`swift
@Test func firstItem() throws {
    let cart = Cart(items: [])
    #expect(cart.items.first!.sku == "pen")
}
\`\`\`
Good
\`\`\`swift
@Test("adding a pen to an empty cart makes it the first line so the receipt starts with it")
func addedItemIsFirstLine() throws {
    let cart = Cart(items: []).adding(.sample(sku: "pen"))
    let first = try #require(cart.items.first)
    #expect(first.sku == "pen")
}
\`\`\`

### 14. No shared state between parallel tests
Bad
\`\`\`swift
@Test func addsItem() {
    CartStore.shared.add(.sample(sku: "pen"))
    #expect(CartStore.shared.items.count == 1)
}

@Test func clearsCart() {
    CartStore.shared.clear()
    #expect(CartStore.shared.items.isEmpty)
}
\`\`\`
Good
\`\`\`swift
@Suite struct CartStoreTests {
    let store = CartStore()

    @Test("clearing the cart removes every line so a new checkout starts empty")
    func clearingEmptiesTheCart() {
        store.add(.sample(sku: "pen"))
        store.clear()
        #expect(store.items.isEmpty)
    }
}
\`\`\`
Swift Testing runs these two in parallel. With a singleton, the result depends on which one runs first.
`,Rr=`# ts tests

## Stack
* Vitest 4.x with @vitest/coverage-v8 (Bun 1.5.x stays the package manager)
* Testing Library React 16.x with happy-dom
* @testing-library/user-event 14.x and @testing-library/jest-dom 6.x
* fast-check 4.x
* Vitest snapshots (toMatchInlineSnapshot, toMatchSnapshot)
* Playwright 1.x (e2e and toHaveScreenshot)
* Jazzer.js (@jazzer.js/core)
* StrykerJS 9.x with @stryker-mutator/vitest-runner
* oxlint (complexity rule, oxlint 1.37 or newer)
* Schemathesis 4.x, k6 1.x, Toxiproxy 2.x (shared)

## Layout
* Unit, property-based and snapshot tests sit next to the code: \`src/features/cart/cart.ts\` and \`src/features/cart/cart.test.ts\`. Component tests end in \`.test.tsx\`.
* Snapshot files go to \`__snapshots__/\` next to the test. Prefer inline snapshots for small outputs.
* Integration tests end in \`.it.test.ts\` or \`.it.test.tsx\` and run the real \`http.ts\` against a local stub server started with \`node:http\`.
* Test data builders live in \`src/test/builders.ts\`. Shared setup lives in \`src/test/setup.ts\`.
* e2e journeys live in \`e2e/\`, visual tests in \`e2e/visual/\`, screenshots in \`e2e/visual/__screenshots__/\`.
* Fuzz targets live in \`fuzz/\` as \`<name>.fuzz.ts\`, corpus in \`fuzz/corpus/<name>/\`.
* k6 scripts live in \`stress/\`, Toxiproxy scripts in \`chaos/\`.
* Test names are sentences: the rule, then why it matters.

## Test types
| Type | Tool | Lives in | Command |
|---|---|---|---|
| unit | Vitest 4.x, Testing Library React 16.x, happy-dom | \`src/**/*.test.ts\`, \`src/**/*.test.tsx\` | \`bunx vitest run --project unit\` |
| integration | Vitest 4.x with the real \`http.ts\` and a \`node:http\` stub server | \`src/**/*.it.test.ts\` | \`bunx vitest run --project integration\` |
| e2e | Playwright 1.x | \`e2e/\` | \`bunx playwright test e2e --grep-invert @visual\` |
| contract | Schemathesis 4.x in podman against the backend \`openapi.yml\`, run by the backend. Pact JS only when another team consumes the API | \`contract/\` | \`./test-contract.sh\` |
| property-based | fast-check 4.x inside Vitest | next to the unit tests | \`bunx vitest run --project unit\` |
| snapshot | Vitest \`toMatchInlineSnapshot\` and \`toMatchSnapshot\` | \`__snapshots__/\` next to the test | \`bunx vitest run --project unit\` |
| css | Playwright 1.x \`toHaveScreenshot\` | \`e2e/visual/\` | \`bunx playwright test e2e/visual\` |
| fuzz | Jazzer.js on a target built to CommonJS by Bun | \`fuzz/\` | \`./test-fuzz.sh\` |
| stress | k6 1.x, mostly run by the backend. The frontend only stresses its own SSR or edge routes | \`stress/\` | \`k6 run stress/checkout.js\` |
| chaos | Toxiproxy 2.x between the app and the API while Playwright runs a journey | \`chaos/\` | \`./test-chaos.sh\` |
| mutation | StrykerJS 9.x with the vitest runner | \`stryker.config.json\` | \`bunx stryker run\` |

Bun runs every command, but the tests run on Vitest. \`bun test\` has no branch coverage, so do not mix \`bun:test\` imports into the suite.

\`vitest.config.ts\` splits the projects:
\`\`\`ts
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "happy-dom",
    setupFiles: ["./src/test/setup.ts"],
    projects: [
      { extends: true, test: { name: "unit", include: ["src/**/*.test.{ts,tsx}"], exclude: ["src/**/*.it.test.{ts,tsx}"] } },
      { extends: true, test: { name: "integration", include: ["src/**/*.it.test.{ts,tsx}"] } },
    ],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.test.{ts,tsx}", "src/test/**", "src/main.tsx", "src/routeTree.gen.ts"],
      reporter: ["text", "json-summary"],
      thresholds: { lines: 80, branches: 70 },
    },
  },
});
\`\`\`

\`src/test/setup.ts\` is one line: \`import "@testing-library/jest-dom/vitest";\`

## Coverage
* Tool: \`@vitest/coverage-v8\` with the config above. \`thresholds.lines: 80\` and \`thresholds.branches: 70\` fail the run on their own.
* \`coverage.include\` is required. Without it Vitest counts only the files a test imported, and untested files never show up.
* Exclude only generated code (\`routeTree.gen.ts\`), the \`main.tsx\` bootstrap and test helpers.
* The script reads \`coverage/coverage-summary.json\` and prints both numbers with their counts.

\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"

status=0
bunx vitest run --coverage || status=$?

summary=coverage/coverage-summary.json
[ -f "$summary" ] || { echo "ERROR: $summary missing, the test run failed" >&2; exit 1; }

read -r line_pct line_hit line_all < <(jq -r '.total.lines | "\\(.pct) \\(.covered) \\(.total)"' "$summary")
read -r branch_pct branch_hit branch_all < <(jq -r '.total.branches | "\\(.pct) \\(.covered) \\(.total)"' "$summary")
echo "line coverage: $line_pct% ($line_hit of $line_all lines)"
echo "branch coverage: $branch_pct% ($branch_hit of $branch_all branches)"

[ "$line_all" -gt 0 ] || { echo "ERROR: 0 lines measured" >&2; exit 1; }
awk -v p="$line_pct" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: line coverage under 80%" >&2; exit 1; }
awk -v p="$branch_pct" 'BEGIN { exit !(p >= 70) }' || { echo "ERROR: branch coverage under 70%" >&2; exit 1; }
[ "$status" -eq 0 ] || { echo "ERROR: vitest exited with $status" >&2; exit "$status"; }
\`\`\`

## Cyclomatic complexity
* Tool: oxlint with the \`complexity\` rule (added in oxlint 1.37). Its default max is 20, so set 15.
* \`.oxlintrc.json\` is the gate:
\`\`\`json
{ "rules": { "complexity": ["error", { "max": 15 }] } }
\`\`\`
* \`oxlint.report.json\` sets \`max\` to 1 so every function with a branch is reported, and the script sorts them for the top 10:
\`\`\`json
{ "rules": { "complexity": ["error", { "max": 1 }] } }
\`\`\`
* Test files are linted too. A test over 15 is a test that needs its own test.

\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"

report="$(bunx oxlint -c oxlint.report.json --format unix src e2e || true)"
echo "top 10 functions by cyclomatic complexity:"
grep -E 'complexity of [0-9]+' <<<"$report" \\
  | sed -E 's/^([^:]+:[0-9]+):[0-9]+:.*complexity of ([0-9]+).*/\\2 \\1/' \\
  | sort -rn | head -10 || true

bunx oxlint -c .oxlintrc.json src e2e || { echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }
\`\`\`

## Idiomatic tests in ts
* Import from \`vitest\` (\`describe\`, \`test\`, \`expect\`, \`vi\`). Keep \`globals: false\` so every test file shows where its names come from.
* Query the DOM the way a user sees it: \`getByRole\`, \`getByLabelText\`, \`getByText\`. Use \`getByTestId\` only when no role or label exists.
* Drive input with \`userEvent.setup()\` and \`await\` every call. \`fireEvent\` skips focus, keyboard and pointer events.
* Wait with \`findBy*\` or \`await expect.poll\`. Never \`setTimeout\` in a test.
* Pass ports (\`OrdersApi\`, \`now\`, \`newId\`) into components and hooks through props or a provider. Tests pass a hand written fake.
* Give each test a fresh \`QueryClient\` with \`retry: false\`, so one test never reads another test's cache.
* \`vi.useFakeTimers()\` only for code that schedules timers (debounce, polling). For dates, inject \`now\`.
* \`expect(...).rejects.toMatchObject({ status: 404 })\` for async errors. Always \`await\` or \`return\` the \`expect\`.
* Property tests with \`fc.assert(fc.property(...))\`. When one fails, keep the printed seed and path and add the case as a unit test.
* Inline snapshots for outputs under 20 lines, so the reviewer reads the value in the diff.
* \`strict: true\` in test code too. No \`any\`, no \`as\` casts to build test data: write a builder.

## Do not test in ts
| Do not test | Test instead |
|---|---|
| React renders a prop, \`useState\` updates, \`useEffect\` runs | the rule the component applies, through what the user sees |
| TanStack Query caching, retries, dedupe, \`invalidateQueries\` | that your mutation invalidates the right key factory entry |
| TanStack Router matching a path, \`Route.useParams\` parsing | your loader and the redirect rules you wrote |
| TanStack Form keeping a field value | your validators and the submit mapping |
| TanStack Table sorting a column | your custom sort function and cell formatting |
| \`Array.prototype.map\`, \`filter\`, \`sort\`, \`JSON.parse\`, \`structuredClone\` | the function that uses them on your data |
| \`Intl.NumberFormat\` and \`Date\` output | your \`formatMoney\` rules: rounding, currency, negative values |
| happy-dom or Testing Library itself | nothing, they are tools |
| TypeScript types by calling code with wrong types | \`strict\` and \`tsc --noEmit\` in the build |
| a class name on an element | how the page looks, with \`toHaveScreenshot\` |

## Bad vs Good

### 1. Name the rule and why
Bad
\`\`\`ts
test("shipping", () => {
  expect(shippingFee(cents(9999))).toEqual(cents(990));
});
\`\`\`
Good
\`\`\`ts
test("carts under 100 dollars pay 9.90 shipping so the free shipping banner is exact", () => {
  expect(shippingFee(cents(9999))).toEqual(cents(990));
  expect(shippingFee(cents(10000))).toEqual(cents(0));
});
\`\`\`

### 2. Fake the port, do not vi.mock your own module
Bad
\`\`\`tsx
vi.mock("../api", () => ({ ordersApi: { list: vi.fn().mockResolvedValue([]) } }));

test("orders", async () => {
  render(<Orders />);
  expect(await screen.findByText("No orders")).toBeInTheDocument();
});
\`\`\`
Good
\`\`\`tsx
const ordersApiWith = (orders: readonly Order[]): OrdersApi => ({
  list: async () => orders,
  get: async (id) => orders.find((o) => o.id === id) ?? Promise.reject(new ApiError(404, "not found")),
});

test("a buyer with no orders sees the empty state so they know where to start", async () => {
  renderWithProviders(<Orders />, { ordersApi: ordersApiWith([]) });
  expect(await screen.findByRole("heading", { name: "No orders yet" })).toBeInTheDocument();
});
\`\`\`

### 3. Real HTTP boundary, not a mocked fetch
Bad
\`\`\`ts
test("get order", async () => {
  globalThis.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: "o-1" }) });
  expect(await ordersApi.get("o-1")).toEqual({ id: "o-1" });
});
\`\`\`
Good
\`\`\`ts
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";

let server: Server;
let baseUrl: string;

beforeAll(async () => {
  server = createServer((req, res) => {
    res.writeHead(req.url === "/orders/o-1" ? 200 : 404, { "content-type": "application/json" });
    res.end(req.url === "/orders/o-1" ? JSON.stringify({ id: "o-1", totalCents: 4500 }) : "{}");
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = \`http://127.0.0.1:\${(server.address() as AddressInfo).port}\`;
});

afterAll(() => new Promise<void>((resolve) => server.close(() => resolve())));

test("an order from the API is parsed into cents so totals never drift by float math", async () => {
  expect(await createOrdersApi(createHttp(baseUrl)).get("o-1")).toEqual({ id: "o-1", total: cents(4500) });
});
\`\`\`
Testcontainers belongs to the backend tests. The frontend owns its HTTP client and its parsers, so that is the boundary it tests for real.

### 4. Inject the clock
Bad
\`\`\`ts
test("expired", () => {
  const coupon = { code: "TEN", expiresAt: new Date(Date.now() - 1000) };
  expect(isExpired(coupon)).toBe(true);
});
\`\`\`
Good
\`\`\`ts
const at = (iso: string) => () => new Date(iso);

test("a coupon stops working at its expiry second so late buyers do not get the old price", () => {
  const coupon = aCoupon().expiringAt("2026-12-31T23:59:59Z").build();
  expect(isExpired(coupon, at("2026-12-31T23:59:59Z"))).toBe(false);
  expect(isExpired(coupon, at("2027-01-01T00:00:00Z"))).toBe(true);
});
\`\`\`

### 5. Assert the exact error
Bad
\`\`\`ts
test("missing order", async () => {
  await expect(ordersApi.get("nope")).rejects.toBeTruthy();
});
\`\`\`
Good
\`\`\`ts
test("a missing order is a 404 ApiError so the page shows not found instead of a crash", async () => {
  await expect(ordersApi.get("nope")).rejects.toMatchObject({ name: "ApiError", status: 404 });
});
\`\`\`

### 6. Property-based with fast-check
Bad
\`\`\`ts
test("split", () => {
  expect(splitBill(cents(100), 3)).toEqual([cents(34), cents(33), cents(33)]);
});
\`\`\`
Good
\`\`\`ts
import fc from "fast-check";

test("splitting a bill keeps every cent for any total and group size so the bill always adds up", () => {
  fc.assert(
    fc.property(fc.integer({ min: 0, max: 10_000_000 }), fc.integer({ min: 1, max: 50 }), (total, people) => {
      const shares = splitBill(cents(total), people);
      expect(shares).toHaveLength(people);
      expect(shares.reduce((sum, s) => sum + s.value, 0)).toBe(total);
    }),
  );
});
\`\`\`

### 7. Snapshot a small output you can read
Bad
\`\`\`tsx
test("receipt", () => {
  expect(render(<Receipt order={order} />).container.innerHTML).toMatchSnapshot();
});
\`\`\`
Good
\`\`\`ts
test("the receipt text keeps one line per item and the total last so printers stay aligned", () => {
  expect(receiptText(anOrder().withItem("pen", 250, 2).withItem("ink", 900, 1).build())).toMatchInlineSnapshot(\`
    "pen x2      5.00
    ink x1      9.00
    TOTAL      14.00"
  \`);
});
\`\`\`

### 8. Fuzz target for a parser
Bad
\`\`\`ts
test("parse coupon never throws", () => {
  for (const raw of ["", "TEN", "%%%", "0".repeat(500)]) {
    expect(() => parseCouponCode(raw)).not.toThrow();
  }
});
\`\`\`
Good
\`\`\`ts
import { parseCouponCode, CouponError } from "../src/features/coupon/parse";

export function fuzz(data: Buffer): void {
  try {
    const coupon = parseCouponCode(data.toString("utf8"));
    if (coupon.percent < 0 || coupon.percent > 100) throw new Error(\`percent out of range: \${coupon.percent}\`);
  } catch (error) {
    if (!(error instanceof CouponError)) throw error;
  }
}
\`\`\`
Jazzer.js does not run TypeScript, so \`test-fuzz.sh\` builds the target first:
\`\`\`bash
bun build fuzz/parse-coupon.fuzz.ts --target node --format cjs --outdir fuzz/dist
bunx jazzer fuzz/dist/parse-coupon.fuzz.js fuzz/corpus/parse-coupon -- -max_total_time=60
\`\`\`

### 9. Do not test React or TanStack
Bad
\`\`\`tsx
test("badge renders text", () => {
  render(<Badge text="Paid" tone="info" />);
  expect(screen.getByText("Paid")).toBeInTheDocument();
});
\`\`\`
Good
\`\`\`tsx
test("an order unpaid for 3 days shows an overdue warning so support calls the buyer", () => {
  render(<OrderStatus order={anOrder().unpaidSince("2026-12-01").build()} now={at("2026-12-04T09:00:00Z")} />);
  expect(screen.getByRole("status")).toHaveTextContent("Payment overdue");
});
\`\`\`

### 10. Do not test the standard library
Bad
\`\`\`ts
test("intl formats dollars", () => {
  expect(new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(4.5)).toBe("$4.50");
});
\`\`\`
Good
\`\`\`ts
test("refunds show as negative money with a minus sign so they are never read as a charge", () => {
  expect(formatMoney(cents(-450), "USD")).toBe("-$4.50");
});
\`\`\`

### 11. Wait for the condition, not the clock
Bad
\`\`\`tsx
test("saves", async () => {
  render(<ProfileForm api={profileApi} />);
  fireEvent.click(screen.getByText("Save"));
  await new Promise((r) => setTimeout(r, 500));
  expect(screen.getByText("Profile saved")).toBeInTheDocument();
});
\`\`\`
Good
\`\`\`tsx
test("saving the profile confirms it so the user knows the change was kept", async () => {
  const user = userEvent.setup();
  render(<ProfileForm api={inMemoryProfileApi()} />);
  await user.click(screen.getByRole("button", { name: "Save" }));
  expect(await screen.findByRole("status")).toHaveTextContent("Profile saved");
});
\`\`\`

### 12. Test data builder
Bad
\`\`\`ts
const order = {
  id: "o-1", buyer: { id: "u-1", email: "ana@shop.acme.io", tier: "gold" }, items: [{ sku: "pen", price: 250, qty: 2 }],
  status: "paid", createdAt: "2026-12-01T00:00:00Z", coupon: null, address: { country: "BR", city: "Porto Alegre" },
} as unknown as Order;
\`\`\`
Good
\`\`\`ts
export const anOrder = (overrides: Partial<Order> = {}) => {
  let order: Order = { id: "o-1", buyer: aBuyer(), items: [], status: "new", createdAt: "2026-12-01T00:00:00Z", ...overrides };
  const builder = {
    withItem: (sku: string, price: number, qty: number) => {
      order = { ...order, items: [...order.items, { sku, price: cents(price), qty }] };
      return builder;
    },
    unpaidSince: (date: string) => {
      order = { ...order, status: "unpaid", createdAt: \`\${date}T00:00:00Z\` };
      return builder;
    },
    build: (): Order => order,
  };
  return builder;
};
\`\`\`

### 13. A fresh QueryClient per test
Bad
\`\`\`tsx
const queryClient = new QueryClient();

test("orders list", async () => {
  render(<QueryClientProvider client={queryClient}><Orders /></QueryClientProvider>);
  expect(await screen.findAllByRole("row")).toHaveLength(3);
});
\`\`\`
Good
\`\`\`tsx
export function renderWithProviders(ui: ReactElement, ports: Partial<Ports> = {}) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <PortsProvider value={{ ...defaultFakePorts(), ...ports }}>{ui}</PortsProvider>
    </QueryClientProvider>,
  );
}

test("a failed orders call shows a retry button so the buyer is not stuck on a spinner", async () => {
  renderWithProviders(<Orders />, { ordersApi: failingOrdersApi(503) });
  expect(await screen.findByRole("button", { name: "Try again" })).toBeInTheDocument();
});
\`\`\`

### 14. Stable visual tests
Bad
\`\`\`ts
test("checkout looks right", async ({ page }) => {
  await page.goto("/checkout");
  await page.waitForTimeout(1000);
  expect(await page.screenshot()).toMatchSnapshot("checkout.png");
});
\`\`\`
Good
\`\`\`ts
for (const scheme of ["light", "dark"] as const) {
  test(\`checkout keeps the pay button above the fold on a phone in \${scheme} mode so buyers can pay\`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/checkout?cart=fixture-three-items");
    await expect(page).toHaveScreenshot(\`checkout-\${scheme}.png\`, {
      animations: "disabled",
      mask: [page.getByTestId("order-date")],
    });
  });
}
\`\`\`
`,zr=`# backend layer

Load this file with the stack file when the code under test is a REST API, a service with domain logic, a background worker or a CLI. The contract is \`openapi.yml\` at the root of the service, written first and linted with Redocly as stacks-skill \`layers/backend.md\` requires. These tests prove the service keeps that contract and the rules that cost money when broken.

## What to test
* Domain rules in the service layer: prices, limits, state changes, invariants such as the order total equals the sum of its items. Unit tests with hand written fakes for the ports.
* Handlers through a real HTTP call: status code, \`Location\` on \`201\`, \`application/problem+json\` on every 4xx, the field errors in the body, and the correlation id.
* Every operation in \`openapi.yml\` against the running service, error responses included.
* The rules from the backend layer: \`Idempotency-Key\` returns the first result on a retry, \`If-Match\` answers \`412\` on a stale \`ETag\`, cursor pagination never returns more than the maximum \`limit\`, and authorization is checked per resource.
* Repositories and SQL against a real Postgres in a container.
* Outbound calls: timeout, retry only on idempotent calls, circuit breaker opening, and \`503\` fast when a required dependency is down.
* Workers: one message processed once even when delivered twice, a poison message goes to the dead letter queue, graceful shutdown finishes the job in flight.
* CLIs: exit code, stdout, stderr and the files written, by running the real binary.
* Load: the latency and error rate at the expected rate, and load shedding with \`503\` and \`Retry-After\` past capacity.

## Test types for backend
| Type | Level | What to test |
|---|---|---|
| \`unit\` | core | domain rules and services with fakes for repositories, clocks and gateways |
| \`integration\` | core | handlers over real HTTP, repositories on real Postgres, the outbox, the HTTP client against a local stub |
| \`e2e\` | yes | one journey across services in containers, such as order placed then paid then shipped |
| \`contract\` | core | Schemathesis 4.x in podman against \`openapi.yml\`; Pact when other teams consume the API |
| \`property-based\` | core | invariants: totals add up, money never loses a cent, state machines never reach a forbidden state |
| \`snapshot\` | rare | a large generated document such as an invoice PDF text or a CLI help page, as a golden file |
| \`css\` | no | a backend has no styles |
| \`fuzz\` | yes | parsers and decoders of untrusted input: request bodies, headers, uploaded files, CLI arguments |
| \`stress\` | core | k6 1.x at the expected rate and past it: p95 latency, error rate, load shedding |
| \`chaos\` | yes | Toxiproxy 2.x for a slow or down Postgres or payment API; Chaos Mesh 2.x on Kubernetes |
| \`mutation\` | yes | the stack mutation tool over the domain and service packages |

## Coverage in backend
* The stack tool over handlers, services, domain and repositories. Line 80% and branch 70% are two gates.
* Leave out \`main\`, bootstrap wiring, generated API types and DTOs with no logic. Each exclusion is written in the coverage config.
* Integration tests count toward coverage. Run unit and integration in the coverage run, so repositories are not reported as untested.
* Error paths are branches. A handler with no test for its \`404\`, \`409\` and \`422\` paths fails the branch gate before it fails a user.

## Cyclomatic complexity in backend
* Target 10, the build fails above 15, for every function and method, tests included.
* python uses ruff C901, ts uses oxlint, nodejs uses oxlint, scala uses lizard, the rest use the arborist jq gate from SKILL.md.
* A handler over the gate mixes validation, rules and mapping. Split it into parse, decide and respond. A long \`switch\` on status becomes a lookup table.

## Tools
* Unit, integration, property-based, fuzz and mutation: the tools in the stack file (JUnit 6.1.x, Kotest 6.1.x, ScalaTest 3.2.20, Vitest 4.x, node:test, cargo-nextest, Go \`testing\`, pytest 9.x, CTest, GoogleTest 1.17.x, Swift Testing, \`blood test\`).
* Real dependencies: Testcontainers for the stack, with the same Postgres major version as production.
* Contract: Schemathesis 4.x in podman, reading the same \`openapi.yml\` that Redocly lints:

\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
podman run --rm --network host -v "$PWD/openapi.yml":/spec/openapi.yml:Z \\
  ghcr.io/schemathesis/schemathesis:stable \\
  run /spec/openapi.yml --url "\${API_URL:-http://localhost:8080}" --checks all
\`\`\`

Check the check names with \`st run --help\` when you pin a new 4.x release.
* Pact only when another team consumes the API and wants its own expectations checked in your build.
* Stress: k6 1.x with TypeScript scripts in \`stress/\`, against the service and its Postgres in containers.
* Chaos: Toxiproxy 2.x between the service and Postgres or a stubbed third party, Chaos Mesh 2.x for pods on Kubernetes.
* Third party APIs: a local HTTP stub server. Never the real provider.

## Do
* Test a handler with a real HTTP request to a real port, and assert the status, the content type and the body.
* Assert the Problem Details body exactly: \`type\`, \`status\` and the bad field names.
* Test each money rule with literal expected values in minor units.
* Test the outbox: one committed write gives exactly one published event, and a rolled back write gives none.
* Test that a timeout is set: a stub that never answers makes the call fail within the configured time.
* Test authorization per resource with two users: the second one gets \`404\` on the first one's order.
* Give k6 thresholds so a stress run can fail: \`http_req_failed\` and \`http_req_duration\` p95.
* Run the contract test against the service started from the same image you ship.

## Don't
* Don't call a controller method directly to test status codes. The framework mapping is part of what can break.
* Don't test that Spring injects a bean, that Express routes a path or that Jackson maps a field. Test what the client gets.
* Don't mock the repository in a repository test. Use the real Postgres.
* Don't hand write JSON checks for every endpoint when Schemathesis checks every response against the contract.
* Don't stress a shared environment or production without the owner's approval.
* Don't add \`sleep\` to wait for a worker. Wait for the event or the row with a timeout.
* Don't retry flaky integration tests. A flaky test against a container is a race in your code or your setup.

## Bad vs Good

### 1. Handlers through real HTTP
Bad
\`\`\`go
func TestCreateOrder(t *testing.T) {
	h := NewOrderHandler(nil)
	h.Create(httptest.NewRecorder(), httptest.NewRequest("POST", "/v1/orders", nil))
}
\`\`\`
Good
\`\`\`go
func TestOrderWithZeroQuantityIsRejectedWithProblemDetailsSoClientsCanShowTheBadField(t *testing.T) {
	srv := httptest.NewServer(NewRouter(NewOrderService(NewInMemoryOrders(), FixedClock("2026-01-01T00:00:00Z"))))
	t.Cleanup(srv.Close)

	res, err := http.Post(srv.URL+"/v1/orders", "application/json", strings.NewReader(\`{"sku":"book-1","qty":0}\`))
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()

	if res.StatusCode != http.StatusUnprocessableEntity {
		t.Fatalf("status = %d, want 422", res.StatusCode)
	}
	if got := res.Header.Get("Content-Type"); got != "application/problem+json" {
		t.Fatalf("content type = %q, want application/problem+json", got)
	}
}
\`\`\`

### 2. Contract test from openapi.yml
Bad
\`\`\`ts
test("get order", async () => {
  const res = await fetch("http://localhost:8080/v1/orders/42");
  expect(Object.keys(await res.json())).toContain("id");
});
\`\`\`
Good
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
./scripts/start-all.sh
podman run --rm --network host -v "$PWD/openapi.yml":/spec/openapi.yml:Z \\
  ghcr.io/schemathesis/schemathesis:stable \\
  run /spec/openapi.yml --url http://localhost:8080 --checks all
\`\`\`

### 3. Idempotency key
Bad
\`\`\`kotlin
test("create payment") {
    client.post("/v1/payments", aPayment()).status shouldBe 201
}
\`\`\`
Good
\`\`\`kotlin
test("a retried payment with the same idempotency key charges once so a network retry never bills twice") {
    val first = client.post("/v1/payments", aPayment(), idempotencyKey = "k-42")
    val retry = client.post("/v1/payments", aPayment(), idempotencyKey = "k-42")

    retry.body.id shouldBe first.body.id
    gateway.charges shouldHaveSize 1
}
\`\`\`

### 4. Authorization per resource
Bad
\`\`\`python
def test_get_order(client: TestClient) -> None:
    response = client.get("/v1/orders/o-1", headers=auth("ana"))
    assert response.status_code == 200
\`\`\`
Good
\`\`\`python
def test_another_users_order_is_not_found_so_order_ids_cannot_be_guessed(client: TestClient) -> None:
    order_id = create_order(client, owner="ana")

    response = client.get(f"/v1/orders/{order_id}", headers=auth("bob"))

    assert response.status_code == 404
    assert response.headers["content-type"] == "application/problem+json"
\`\`\`

### 5. Stress with thresholds and load shedding
Bad
\`\`\`ts
export default () => http.get("http://localhost:8080/v1/orders");
\`\`\`
Good
\`\`\`ts
import http from "k6/http";
import { check } from "k6";

export const options = {
  scenarios: {
    pastCapacity: { executor: "constant-arrival-rate", rate: 400, timeUnit: "1s", duration: "3m", preAllocatedVUs: 200 },
  },
  thresholds: {
    "http_req_duration{expected_response:true}": ["p(95)<300"],
    checks: ["rate>0.99"],
  },
};

export default () => {
  const res = http.get(\`\${__ENV.BASE_URL ?? "http://localhost:8080"}/v1/orders?limit=50\`);
  check(res, {
    "served or shed with Retry-After": (r) => r.status === 200 || (r.status === 503 && r.headers["Retry-After"] !== undefined),
  });
};
\`\`\`

### 6. Chaos with Toxiproxy
Bad
\`\`\`java
@Test
void paymentWorks() {
    assertThat(checkout.pay(anOrder().build()).status()).isEqualTo(PAID);
}
\`\`\`
Good
\`\`\`java
@Test
void slowPaymentProviderTimesOutWithin2SecondsSoCheckoutThreadsAreNeverExhausted() throws IOException {
    paymentProxy.toxics().latency("slow-provider", ToxicDirection.DOWNSTREAM, 10_000);

    var started = System.nanoTime();
    var response = api.post("/v1/orders/o-1/payments", aPaymentRequest());

    assertThat(response.statusCode()).isEqualTo(503);
    assertThat(Duration.ofNanos(System.nanoTime() - started)).isLessThan(Duration.ofSeconds(3));
}
\`\`\`

### 7. CLI through the real binary
Bad
\`\`\`rust
#[test]
fn import_runs() {
    assert!(run_import(&["orders.csv"]).is_ok());
}
\`\`\`
Good
\`\`\`rust
#[test]
fn missing_input_file_exits_with_code_2_so_scripts_can_tell_usage_errors_from_failures() {
    let out = Command::new(env!("CARGO_BIN_EXE_orders-cli"))
        .args(["import", "does-not-exist.csv"])
        .output()
        .unwrap();

    assert_eq!(out.status.code(), Some(2));
    assert_eq!(String::from_utf8_lossy(&out.stderr).trim(), "error: file not found: does-not-exist.csv");
}
\`\`\`

### 8. Property-based invariant in the domain
Bad
\`\`\`scala
"split" should "work" in {
  splitRefund(Money(1000), parts = 2) shouldBe List(Money(500), Money(500))
}
\`\`\`
Good
\`\`\`scala
"a refund split across payments" should "add up to the refund so no cent is lost or invented" in {
  forAll(Gen.choose(0L, 10_000_000L), Gen.choose(1, 20)) { (cents: Long, parts: Int) =>
    splitRefund(Money(cents), parts).map(_.cents).sum shouldBe cents
  }
}
\`\`\`
`,Br=`# data layer

Load this file with the stack file when the code under test owns data: table schemas, migrations, SQL queries and views, ETL jobs, streaming consumers and producers, data quality checks and the schemas of events other systems read. SQL has no line coverage, so every piece of SQL you wrote is proven by an integration test on a real Postgres in a container.

## What to test
* Migrations up and down: apply every migration on an empty database, roll each one back, apply it again, and keep the rows that were there.
* Expand and contract: after a migration, the queries of the release still running in production work on the new schema.
* Constraints you wrote: \`CHECK\`, \`UNIQUE\`, foreign keys and triggers reject the bad row with the exact constraint name.
* Queries: the edges of every \`WHERE\`, \`JOIN\` and \`GROUP BY\`. Day boundaries in UTC, ties in \`ORDER BY\`, \`NULL\` in outer joins, empty groups.
* Transforms: the rules of each ETL step as plain functions. Row counts and totals before and after a step.
* Idempotency: running a job twice, or reading the same event twice, gives the same rows as running it once.
* Late, duplicate and out of order events in a streaming pipeline.
* Data quality: plain SQL queries that return the rows breaking a rule. Zero rows means the data is good.
* Schema compatibility: an old consumer still reads a new event, and a new consumer still reads old events stored in the topic.
* Performance of the hot queries: \`EXPLAIN\` uses the index you added, on a table with a realistic row count.

## Test types for data
| Type | Level | What to test |
|---|---|---|
| \`unit\` | core | transform functions, mappers, deduplication and windowing rules with no database |
| \`integration\` | core | migrations up and down, queries, views, constraints and repositories on Testcontainers Postgres |
| \`e2e\` | yes | one batch from source files to the final table, or one event from the topic to the read model |
| \`contract\` | yes | event and file schemas other teams read; old readers accept new writes and new readers accept old data |
| \`property-based\` | core | no row lost or invented, totals kept, transforms idempotent, encode then decode gives the same record |
| \`snapshot\` | rare | a golden file of a generated report or an exported file layout |
| \`css\` | no | the data layer has no styles |
| \`fuzz\` | yes | parsers of CSV, JSON lines and binary records from outside |
| \`stress\` | yes | k6 1.x against the ingest API, or a batch of production size; throughput and lag stay inside the target |
| \`chaos\` | yes | Toxiproxy 2.x cuts Postgres or the broker mid batch; the job resumes with no duplicates and no gaps |
| \`mutation\` | yes | the stack mutation tool over transform and pipeline code |

## Coverage in data
* The stack tool measures pipeline and transform code: line 80%, branch 70%, two gates.
* SQL has no line coverage. Keep a list: every query, view, function, trigger, constraint and migration (up and down) you wrote has at least one integration test. A new SQL file with no test fails review.
* Leave migration files out of the code coverage numbers. Their test is the up, down, up run.
* Data quality checks run in the pipeline after each load and in the integration suite on seeded data.

## Cyclomatic complexity in data
* Target 10, the build fails above 15, over pipeline and transform code with the stack tool (ruff C901, oxlint, lizard or the arborist jq gate from SKILL.md).
* SQL is linted with sqruff (Rust). One query answers one question. A query with five \`CASE\` branches and three subqueries becomes a view or two steps.

\`\`\`toml
[sqruff]
dialect = postgres
\`\`\`

\`\`\`bash
sqruff lint migrations queries checks
\`\`\`

## Tools
* Real database: Testcontainers Postgres for the stack, with the production major version and the migrations applied by the same tool the app uses.
* Unit, property-based, fuzz and mutation: the tools in the stack file (Hypothesis 6.x, jqwik 1.10.x, Kotest property, ScalaCheck 1.18.x, fast-check 4.x, proptest 1.x, rapid 1.x, go native fuzzing, Atheris, Jazzer).
* Data quality: plain SQL files in \`checks/\`, one rule per file, each returning the rows that break it. The runner fails on the first file that returns rows:

\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
ran=0
for check in checks/*.sql; do
  bad="$(psql "$DATABASE_URL" -At -v ON_ERROR_STOP=1 -f "$check")"
  ran=$((ran + 1))
  [ -z "$bad" ] || { echo "ERROR: $check returned rows:"; echo "$bad"; exit 1; }
done
[ "$ran" -gt 0 ] || { echo "ERROR: 0 data quality checks ran" >&2; exit 1; }
echo "data quality checks passed: $ran"
\`\`\`

* SQL lint: sqruff. Stress: k6 1.x. Chaos: Toxiproxy 2.x, Chaos Mesh 2.x on Kubernetes. Contract for HTTP ingest: Schemathesis 4.x against \`openapi.yml\`.

## Do
* Run migrations in tests with the same tool and files as production. Never build the schema from ORM metadata in a test.
* Test down migrations with data in the tables, not on an empty schema.
* Write the expected rows as literals and compare whole rows, ordered.
* Put boundary rows in every query test: the first and last second of the day, the exact limit, \`NULL\`, zero and negative amounts, unicode names.
* Make each pipeline step a pure function you can unit test, and keep the reading and writing at the edges.
* Feed each consumer the same event twice and out of order in its tests.
* Keep golden files of real event payloads for each schema version and decode all of them on every build.
* Name every data quality check after the rule: \`checks/order_total_equals_sum_of_items.sql\`.

## Don't
* Don't test on SQLite or H2 when production runs Postgres.
* Don't test that Postgres enforces a \`NOT NULL\` you did not write, or that the driver maps an \`int\`.
* Don't assert \`count(*) > 0\` after a load. Assert the exact rows or the exact totals.
* Don't share one database between tests without cleaning it. Use a transaction per test or a fresh schema.
* Don't copy production data into tests. Build small named rows with factories, with no personal data.
* Don't skip the down migration because "we never roll back". The day you need it is the day it must work.
* Don't run chaos or stress against the production database or broker.

## Bad vs Good

### 1. Migrations up, down and up again
Bad
\`\`\`python
def test_migrations(pg: PostgresContainer) -> None:
    migrate(pg.get_connection_url(), to="head")
\`\`\`
Good
\`\`\`python
def test_rolling_back_0042_keeps_every_order_so_a_bad_release_can_be_undone(pg: PostgresContainer) -> None:
    url = pg.get_connection_url()
    migrate(url, to="0041")
    insert_order(url, id="o-1", total_cents=1999)

    migrate(url, to="0042")
    migrate(url, to="0041")

    assert select_orders(url) == [("o-1", 1999)]
\`\`\`

### 2. Data quality as plain SQL
Bad
\`\`\`sql
SELECT count(*) > 0 AS loaded FROM orders;
\`\`\`
Good
\`\`\`sql
SELECT o.id, o.total_cents, sum(i.price_cents * i.qty) AS items_cents
FROM orders o
JOIN order_items i ON i.order_id = o.id
WHERE o.loaded_at >= now() - interval '1 day'
GROUP BY o.id, o.total_cents
HAVING o.total_cents <> sum(i.price_cents * i.qty);
\`\`\`

### 3. Query edges on a real database
Bad
\`\`\`go
func TestDailyRevenue(t *testing.T) {
	got, _ := repo.DailyRevenue(ctx, day("2026-03-01"))
	if got == 0 {
		t.Fatal("no revenue")
	}
}
\`\`\`
Good
\`\`\`go
func TestDailyRevenueCutsTheDayAtMidnightUTCSoNoSaleIsCountedTwice(t *testing.T) {
	db := startPostgres(t)
	insertPayment(t, db, "p-1", 1000, "2026-02-28T23:59:59Z")
	insertPayment(t, db, "p-2", 2500, "2026-03-01T00:00:00Z")
	insertPayment(t, db, "p-3", 4000, "2026-03-01T23:59:59Z")

	got, err := NewRevenueRepo(db).DailyRevenue(context.Background(), day("2026-03-01"))

	if err != nil {
		t.Fatal(err)
	}
	if got != 6500 {
		t.Fatalf("revenue = %d, want 6500", got)
	}
}
\`\`\`

### 4. Property-based ETL step
Bad
\`\`\`python
def test_dedupe() -> None:
    assert len(dedupe([ROW, ROW])) == 1
\`\`\`
Good
\`\`\`python
@given(st.lists(payment_rows(), max_size=200))
def test_dedupe_keeps_one_row_per_payment_id_and_the_total_of_unique_rows(rows: list[PaymentRow]) -> None:
    unique = {row.payment_id: row for row in rows}

    result = dedupe(rows + rows)

    assert sorted(r.payment_id for r in result) == sorted(unique)
    assert sum(r.cents for r in result) == sum(r.cents for r in unique.values())
\`\`\`

### 5. Streaming consumer handles redelivery
Bad
\`\`\`kotlin
test("consumer saves order") {
    consumer.handle(orderPlaced("o-1", cents = 1999))
    orders.find("o-1") shouldNotBe null
}
\`\`\`
Good
\`\`\`kotlin
test("the same event delivered twice books revenue once so at least once delivery never doubles sales") {
    val event = orderPlaced("o-1", cents = 1999, offset = 41)

    consumer.handle(event)
    consumer.handle(event)

    revenue.totalFor(LocalDate.parse("2026-03-01")) shouldBe 1999
}
\`\`\`

### 6. Event schema compatibility
Bad
\`\`\`rust
#[test]
fn decode_event() {
    let event: OrderPlaced = serde_json::from_str(r#"{"id":"o-1","cents":1999}"#).unwrap();
    assert_eq!(event.id, "o-1");
}
\`\`\`
Good
\`\`\`rust
#[test]
fn v1_reader_decodes_every_stored_v2_event_so_old_consumers_keep_running_during_the_rollout() {
    let payload = include_str!("golden/order_placed_v2.json");

    let event: OrderPlacedV1 = serde_json::from_str(payload).unwrap();

    assert_eq!(event, OrderPlacedV1 { id: "o-1".into(), cents: 1999, currency: "USD".into() });
}
\`\`\`

### 7. Fuzz the file parser
Bad
\`\`\`go
func TestParseRow(t *testing.T) {
	if _, err := ParseRow("o-1,1999,USD"); err != nil {
		t.Fatal(err)
	}
}
\`\`\`
Good
\`\`\`go
func FuzzParseRowRoundTripsSoNoImportedAmountIsEverAltered(f *testing.F) {
	f.Add("o-1,1999,USD")
	f.Add("\\"o,2\\",0,BRL")
	f.Fuzz(func(t *testing.T, line string) {
		row, err := ParseRow(line)
		if err != nil {
			return
		}
		again, err := ParseRow(FormatRow(row))
		if err != nil || again != row {
			t.Fatalf("round trip of %q gave %+v, want %+v", line, again, row)
		}
	})
}
\`\`\`
`,Vr=`# devops layer

Load this file with the stack file when the code under test is infrastructure as code (OpenTofu or Terraform modules), a \`Containerfile\`, a \`podman-compose.yml\`, Kubernetes manifests or a Helm chart, a CI pipeline, a bash script, a deploy, a smoke test or a chaos experiment on Kubernetes. Most devops code is not in the stack language, so the tools below are shared by every stack.

## What to test
* Bash scripts: every branch of every \`if\` and \`case\`, the exit code, the message on \`stderr\`, and what the script leaves behind on disk.
* OpenTofu and Terraform modules: the plan a module produces for each set of inputs, variable validation, preconditions and postconditions.
* Policy: every rule your team wrote (no public bucket, no \`latest\` tag, resource limits on every container), with one input that passes and one that fails.
* Containerfiles: lint, the image builds, it runs as a non root user and the health check answers.
* Kubernetes manifests and Helm charts: the rendered YAML is valid for the target Kubernetes version, policy holds, and the rendered output for each values file does not change without review.
* CI pipelines: every test script runs, a failing step fails the pipeline, and no step hides an exit code.
* Deploys: a smoke test after each deploy checks the version and the health of the running service.
* Resilience: what the service does when Postgres is slow, a pod dies or the network drops packets.

## Test types for devops
| Type | Level | What to test |
|---|---|---|
| unit | yes | bats-core tests for bash functions and scripts. \`tofu test\` with \`command = plan\` and \`mock_provider\` for module logic. \`conftest verify\` for policy rules |
| integration | yes | the image builds and starts in podman, \`podman-compose\` brings the stack up and the health checks pass, \`tofu test\` with \`command = apply\` against a throwaway local or sandbox account |
| e2e | yes | a deploy to a staging namespace followed by the smoke test and the Playwright 1.x suite of the app |
| contract | no | the API contract belongs to the backend. Do not write contract tests for infrastructure |
| property-based | rare | only for a script or a generator with real logic, such as a version bump or a CIDR splitter, in the stack language |
| snapshot | yes | \`helm template\` and \`tofu plan\` output compared to a reviewed golden file per environment |
| css | no | nothing to render |
| fuzz | rare | only for a parser you wrote for a config format, in the stack language |
| stress | yes | k6 1.x against staging to prove autoscaling, connection pool sizes and limits hold at the target load |
| chaos | core | Toxiproxy 2.x in podman locally, Chaos Mesh 2.x on Kubernetes. Every experiment has a hypothesis, a k6 or smoke check that measures it and a duration |
| mutation | rare | only for scripts with real logic, by breaking a branch by hand and watching the bats test go red |

## Coverage in devops
* Bash: bats tests run under kcov for line coverage, and the gate is 80%. kcov gives no branch coverage for bash, so every \`if\` and \`case\` arm has a named bats test.
* Infrastructure has no line coverage. Every module has a \`tofu test\` file, every variable validation has an \`expect_failures\` run, and every policy rule has a passing and a failing input in \`conftest verify\`.
* \`test-coverage.sh\` for bash runs kcov over bats and reads \`coverage.json\`:
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"
rm -rf coverage
kcov --include-path=scripts coverage bats tests
read -r percent covered total < <(jq -r '"\\(.percent_covered) \\(.covered_lines) \\(.total_lines)"' coverage/bats/coverage.json)
echo "bash line coverage: $percent% ($covered/$total)"
[ "$total" -gt 0 ] || { echo "ERROR: kcov measured 0 lines" >&2; exit 1; }
awk -v p="$percent" 'BEGIN { exit !(p >= 80) }' || { echo "ERROR: bash line coverage under 80" >&2; exit 1; }
echo "bash branch coverage: not measured, every if and case arm needs a bats test"
\`\`\`

## Cyclomatic complexity in devops
* No cyclomatic tool reads bash or HCL. shellcheck and tflint run on every build instead.
* Bash functions stay under 40 lines with at most 2 levels of nesting. A script that needs more becomes a small program in the stack language with its own unit tests.
* A \`case\` with many arms is fine when each arm is one line. Long arms move into named functions.
* HCL: one module answers one concern. A \`dynamic\` block inside a \`for_each\` inside a conditional is a sign to split the module.

## Tools
* shellcheck 0.x: lint for every \`.sh\` file, \`shellcheck --severity=style scripts/*.sh\`.
* bats-core 1.x: unit tests for bash, in \`tests/*.bats\`, run with \`bats tests\`.
* kcov: line coverage for bash under bats.
* OpenTofu (\`tofu test\`) or Terraform (\`terraform test\`): \`.tftest.hcl\` files in \`tests/\` next to the module. \`mock_provider\` needs OpenTofu 1.8 or Terraform 1.7 and later.
* conftest (OPA): policies in \`policy/\`, tests in \`policy/*_test.rego\`, run with \`conftest verify --policy policy\` and \`conftest test\` on the rendered files.
* kubeconform: \`kubeconform -strict -summary -kubernetes-version 1.34.0\` on rendered manifests. Add CRD schemas with \`-schema-location\` instead of \`-ignore-missing-schemas\`.
* hadolint: lint for every \`Containerfile\`, \`hadolint Containerfile\`.
* Helm: \`helm lint\` and \`helm template\` per values file.
* k6 1.x for stress, Toxiproxy 2.x and Chaos Mesh 2.x for chaos, Playwright 1.x for e2e after a deploy.

## Do
* Give every script \`set -euo pipefail\` and test its failure paths, not only the happy path.
* Run bats tests in \`BATS_TEST_TMPDIR\` so each test owns its files.
* Put the logic of a script in functions and \`source\` the script in bats, guarded by \`[[ "\${BASH_SOURCE[0]}" == "\${0}" ]] && main "$@"\`.
* Test modules with \`command = plan\` and \`mock_provider\` first. Apply only in a throwaway account and destroy at the end.
* Render Helm and Kustomize output, then run kubeconform and conftest on the rendered YAML, not on the templates.
* Wait for health with a loop and a deadline: \`pg_isready\`, \`curl -fsS /health\`, \`kubectl rollout status --timeout=120s\`.
* Pin every image by version or digest in tests, the same as in production.
* Scope every chaos experiment to one namespace and one label selector, with a \`duration\` and a rollback.
* Run the smoke test after every deploy, and roll back when it fails.

## Don't
* Don't test that OpenTofu creates a resource, that Kubernetes restarts a pod or that podman starts a container. Test your module inputs, your probes and your scripts.
* Don't apply a module against a shared or production account from a test.
* Don't \`sleep 30\` and hope the service is up.
* Don't add \`|| true\` or \`continue-on-error: true\` to a test step to get a green pipeline.
* Don't use \`-ignore-missing-schemas\` on every run: it skips the resources it cannot read and reports them as fine.
* Don't run Chaos Mesh with \`mode: all\` across namespaces, or without a \`duration\`.
* Don't snapshot the whole cluster state. Snapshot the rendered output of one chart per values file.
* Don't call a real third party API from a smoke test. Check your own health endpoint and version.

## Bad vs Good

### 1. bats test that says the rule
Bad
\`\`\`bash
@test "test1" {
  run ./scripts/prune-backups.sh /var/backups 7
  [ "$status" -eq 0 ]
}
\`\`\`
Good
\`\`\`bash
setup() {
  backup_dir="$BATS_TEST_TMPDIR/backups"
  mkdir -p "$backup_dir"
}

@test "prune keeps the newest 7 archives so the disk never fills up" {
  touch "$backup_dir"/db-2026-01-0{1..9}.tar.gz

  run ./scripts/prune-backups.sh "$backup_dir" 7

  [ "$status" -eq 0 ]
  archives=("$backup_dir"/*.tar.gz)
  [ "\${#archives[@]}" -eq 7 ]
  [ ! -e "$backup_dir/db-2026-01-01.tar.gz" ]
}

@test "prune refuses a keep count of 0 so a typo cannot delete every backup" {
  run ./scripts/prune-backups.sh "$backup_dir" 0

  [ "$status" -eq 2 ]
  [ "$output" = "ERROR: keep must be at least 1" ]
}
\`\`\`

### 2. tofu test on the plan, with a mock provider
Bad
\`\`\`hcl
run "bucket" {
  command = apply
}
\`\`\`
Good
\`\`\`hcl
mock_provider "aws" {}

variables {
  environment = "prod"
}

run "prod_bucket_keeps_versions_so_deleted_files_can_be_restored" {
  command = plan

  assert {
    condition     = aws_s3_bucket_versioning.assets.versioning_configuration[0].status == "Enabled"
    error_message = "prod bucket must keep versions"
  }
}

run "unknown_environment_is_rejected_so_a_typo_never_creates_a_new_stack" {
  command = plan

  variables {
    environment = "prdo"
  }

  expect_failures = [var.environment]
}
\`\`\`

### 3. Validate the rendered manifests
Bad
\`\`\`bash
helm lint charts/orders
\`\`\`
Good
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
mkdir -p build
for env in staging prod; do
  helm template orders charts/orders -f "charts/orders/values-$env.yaml" > "build/orders-$env.yaml"
  kubeconform -strict -summary -kubernetes-version 1.34.0 "build/orders-$env.yaml"
  conftest test --policy policy "build/orders-$env.yaml"
done
\`\`\`

### 4. Golden file for the rendered chart
Bad
\`\`\`bash
helm template orders charts/orders > /dev/null
\`\`\`
Good
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
for env in staging prod; do
  got="$(helm template orders charts/orders -f "charts/orders/values-$env.yaml")"
  golden="tests/golden/orders-$env.yaml"
  if [ "\${UPDATE_GOLDEN:-0}" = "1" ]; then
    printf '%s\\n' "$got" > "$golden"
  else
    diff -u "$golden" <(printf '%s\\n' "$got") || { echo "ERROR: $golden changed, review and run UPDATE_GOLDEN=1" >&2; exit 1; }
  fi
done
\`\`\`

### 5. Wait for health, not a fixed time
Bad
\`\`\`bash
podman-compose up -d
sleep 30
curl http://localhost:8080/health
\`\`\`
Good
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
podman-compose up -d
trap 'podman-compose down -v' EXIT
deadline=$((SECONDS + 120))
until curl -fsS http://localhost:8080/health >/dev/null 2>&1; do
  [ "$SECONDS" -lt "$deadline" ] || { podman-compose logs; echo "ERROR: not healthy in 120s" >&2; exit 1; }
  sleep 2
done
./test-e2e.sh
\`\`\`

### 6. Smoke test after a deploy checks the version
Bad
\`\`\`bash
kubectl apply -f build/orders-prod.yaml
curl -s https://shop.acme.io/health
\`\`\`
Good
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
want="\${EXPECTED_VERSION:?set EXPECTED_VERSION}"
kubectl -n shop rollout status deployment/orders --timeout=180s
got="$(curl -fsS https://shop.acme.io/health | jq -r .version)"
[ "$got" = "$want" ] || { echo "ERROR: serving $got, want $want" >&2; kubectl -n shop rollout undo deployment/orders; exit 1; }
echo "smoke test passed: orders $got is healthy"
\`\`\`

### 7. Chaos with a scope, a duration and a check
Bad
\`\`\`yaml
apiVersion: chaos-mesh.org/v1alpha1
kind: PodChaos
metadata:
  name: kill-everything
spec:
  action: pod-kill
  mode: all
  selector:
    namespaces: [shop, payments, platform]
\`\`\`
Good
\`\`\`yaml
apiVersion: chaos-mesh.org/v1alpha1
kind: NetworkChaos
metadata:
  name: orders-db-latency
  namespace: staging
spec:
  action: delay
  mode: all
  selector:
    namespaces: [staging]
    labelSelectors:
      app: orders-db
  delay:
    latency: 500ms
    jitter: 50ms
  duration: 5m
\`\`\`
\`\`\`bash
kubectl apply -f chaos/orders-db-latency.yaml
trap 'kubectl delete -f chaos/orders-db-latency.yaml' EXIT
k6 run -e BASE_URL=https://staging.shop.acme.io stress/checkout.js
\`\`\`
The k6 script holds the hypothesis as thresholds: \`http_req_failed\` under 1% and \`p(95)\` under 800ms while Postgres is 500ms slower. Locally, Toxiproxy does the same with \`toxiproxy-cli toxic add -t latency -a latency=500 postgres\`.

### 8. A failing test fails the pipeline
Bad
\`\`\`yaml
steps:
  - run: ./test-unit.sh || true
  - run: ./test-integration.sh
    continue-on-error: true
\`\`\`
Good
\`\`\`yaml
steps:
  - run: shellcheck scripts/*.sh
  - run: ./test-unit.sh
  - run: ./test-integration.sh
  - run: ./test-coverage.sh
  - run: ./test-complexity.sh
\`\`\`
`,Hr=`# frontend layer

Load this file with the stack file when the code under test is a UI: a web app on the ts stack (React 19, TanStack Router, Query, Table and Form), or a mobile or desktop app on the swift stack (SwiftUI with Observation). It covers components, hooks, view models, client state, styles, accessibility and the user journeys through the running app.

## What to test
* The logic in the UI: formatters, validators, reducers, view models, custom hooks and the rules that decide what the user sees (empty, loading, error, partial data).
* Components through what the user sees and does: find by role, label and text, click and type, then check the visible result. Never by class name, test id first or internal state.
* Every state of a screen: loading with a skeleton, empty, one item, many items, error with a retry, and slow network.
* Forms: required fields, limits, server errors shown next to the field, and the submit button blocked while the request runs so a double click never sends twice.
* Accessibility: every control has a name and a role, the whole journey works with the keyboard only, focus moves to the dialog and back, and errors are announced.
* Looks: each page at mobile, tablet and desktop width, in light and dark theme, with hover, focus and error states. Playwright \`toHaveScreenshot\` catches what a DOM assert cannot.
* Journeys: sign in, search, add to cart, check out. Few, slow, and on the real backend in a container.
* Degradation: when a non essential API is down, the page still works and says what is missing.

## Test types for frontend
| Type | Level | What to test |
|---|---|---|
| \`unit\` | core | formatters, validators, reducers, hooks, view models, components with Testing Library |
| \`integration\` | yes | a feature with its real TanStack Query client and router, the HTTP port faked in memory |
| \`e2e\` | core | the main journeys in Playwright or XCUITest against the app and backend in containers |
| \`contract\` | yes | the client parsers accept responses from \`openapi.yml\`; Pact only when another team owns the API |
| \`property-based\` | yes | money formatting, sorting, filters and reducers for any input, with fast-check or seeded arguments |
| \`snapshot\` | yes | a small rendered output that is hard to assert by hand; read every diff |
| \`css\` | core | \`toHaveScreenshot\` per page, width, theme and state; swift-snapshot-testing images for SwiftUI |
| \`fuzz\` | rare | a client side parser of user files or deep links, with Jazzer.js or libFuzzer |
| \`stress\` | rare | a list or table with 10,000 rows stays responsive; not load on servers |
| \`chaos\` | yes | API down, slow or wrong with Playwright \`page.route\`; the page degrades and recovers |
| \`mutation\` | yes | StrykerJS or Muter over hooks, reducers and view models, not over markup |

## Coverage in frontend
* The stack tool measures components, hooks, state and view models. Line 80%, branch 70%, two gates.
* Pages and route files that only compose components are covered by e2e tests, so leave them and generated files (\`routeTree.gen.ts\`) out of unit coverage and say why in the commit.
* ts runs on Vitest 4.x with \`@vitest/coverage-v8\`. Bun stays the package manager. \`bun test --coverage\` has no branch coverage.

\`\`\`ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "happy-dom",
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/routeTree.gen.ts", "src/routes/**", "src/main.tsx"],
      thresholds: { lines: 80, branches: 70 },
    },
  },
});
\`\`\`

* swift runs \`swift test --enable-code-coverage\`. Swift reports branch coverage as 0, so region coverage at 70% is the branch gate:

\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
swift test --enable-code-coverage
report="$(swift test --show-codecov-path)"
lines="$(jq '.data[0].totals.lines.percent' "$report")"
regions="$(jq '.data[0].totals.regions.percent' "$report")"
echo "lines: $lines% regions: $regions%"
awk -v l="$lines" -v r="$regions" 'BEGIN { exit !(l >= 80 && r >= 70) }' || { echo "ERROR: coverage under gate" >&2; exit 1; }
\`\`\`

## Cyclomatic complexity in frontend
* Target 10, the build fails above 15, for components, hooks and view models.
* ts: \`bunx oxlint --deny complexity\` with \`"complexity": ["error", { "max": 15 }]\` in \`.oxlintrc.json\`.
* swift: the arborist jq gate from SKILL.md over \`Sources\`. Never \`--threshold\`, it gates cognitive complexity.
* A component over the gate is split into smaller components. A long chain of conditional JSX becomes a lookup from state to view.

## Tools
| Need | ts | swift |
|---|---|---|
| Runner and asserts | Vitest 4.x | Swift Testing |
| Components | Testing Library React 16.x with happy-dom | view models tested directly |
| Property-based | fast-check 4.x | \`@Test(arguments:)\` with a seeded generator |
| Snapshot | Vitest snapshots | swift-snapshot-testing 1.x |
| E2e and accessibility | Playwright 1.x | XCUITest |
| Css visual | Playwright 1.x \`toHaveScreenshot\` | swift-snapshot-testing 1.x images |
| Fuzz | Jazzer.js | libFuzzer with \`-sanitize=fuzzer\` |
| Mutation | StrykerJS 9.x with the vitest runner | Muter |
| Coverage | \`@vitest/coverage-v8\` | llvm-cov region coverage |
| Complexity | oxlint | arborist-cli |
| Contract | Pact consumer test when another team owns the API | Pact consumer test when another team owns the API |

Accessibility uses Playwright alone: role locators, \`toBeFocused\`, keyboard presses and \`toMatchAriaSnapshot\`. These do not check color contrast. Add an axe scanner only when the user agrees to a new library.

## Do
* Query by role and accessible name (\`getByRole("button", { name: "Pay" })\`). If you cannot find an element by role, real users of screen readers cannot find it either.
* Render a feature with a real \`QueryClient\` (\`retry: false\`) and a fake of your own HTTP port. Fake \`api.ts\`, never \`fetch\`.
* Test every screen state: loading, empty, error, partial and full.
* Fix the clock (\`page.clock.setFixedTime\`, an injected \`Clock\` in Swift), the viewport, the fonts and the locale before any screenshot.
* Give each screenshot a name with page, width, theme and state: \`cart-mobile-dark-error.png\`.
* Turn off animations in screenshots (\`animations: "disabled"\`) and mask what changes on every run, such as ads or avatars from a CDN.
* Run css tests in the Playwright container image so fonts and rendering match on every machine and in CI.
* Drive e2e journeys through the UI, and create the data they need through the API first.
* Test view models and hooks without a renderer when the rule lives there.

## Don't
* Don't test that React renders a prop, that SwiftUI shows a \`Text\`, or that TanStack Router matches a path.
* Don't mock your own hooks or child components to test a parent. Render the real tree with a faked HTTP port.
* Don't select by CSS class, DOM path or index. Classes change with every restyle.
* Don't snapshot whole pages as HTML. Nobody reads a 400 line diff, it gets approved blindly.
* Don't use \`waitForTimeout\` or \`Task.sleep\`. Use web first assertions and \`waitForExistence(timeout:)\`.
* Don't take screenshots with live data, real time or random content.
* Don't run e2e tests against a shared staging environment or production.
* Don't run mutation testing over markup and styles. It makes noise and finds nothing.

## Bad vs Good

### 1. Find elements the way users do
Bad
\`\`\`tsx
test("button", () => {
  const { container } = render(<CouponForm onApply={vi.fn()} />);
  fireEvent.click(container.querySelector(".btn-primary")!);
  expect(container.querySelector(".error")).not.toBeNull();
});
\`\`\`
Good
\`\`\`tsx
test("applying an empty coupon shows why so the buyer can fix the field", async () => {
  const user = userEvent.setup();
  render(<CouponForm onApply={() => Promise.resolve()} />);

  await user.click(screen.getByRole("button", { name: "Apply coupon" }));

  expect(screen.getByRole("alert").textContent).toBe("Enter a coupon code");
});
\`\`\`

### 2. Fake your HTTP port, not your hooks
Bad
\`\`\`tsx
vi.mock("./hooks", () => ({ useOrders: () => ({ data: [anOrder()], isError: false }) }));

test("orders page", () => {
  render(<OrdersPage />);
  expect(screen.getAllByRole("row")).toHaveLength(2);
});
\`\`\`
Good
\`\`\`tsx
function renderOrders(api: OrdersApi) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <OrdersApiContext value={api}>
        <OrdersPage />
      </OrdersApiContext>
    </QueryClientProvider>,
  );
}

test("a failed load offers a retry so the user is never stuck on a blank page", async () => {
  renderOrders({ list: () => Promise.reject(new ApiError(503, "unavailable")) });

  const retry = await screen.findByRole("button", { name: "Try again" });

  expect(retry.hasAttribute("disabled")).toBe(false);
});
\`\`\`

### 3. Css visual test
Bad
\`\`\`ts
test("cart looks ok", async ({ page }) => {
  await page.goto("/cart");
  await expect(page).toHaveScreenshot();
});
\`\`\`
Good
\`\`\`ts
test("cart on a phone in dark mode keeps the pay button above the fold so mobile buyers can check out", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.clock.setFixedTime(new Date("2026-03-01T10:00:00Z"));
  await seedCart(page, [{ sku: "book-1", qty: 2 }]);
  await page.goto("/cart");

  await expect(page).toHaveScreenshot("cart-mobile-dark.png", {
    animations: "disabled",
    mask: [page.getByTestId("recommendations")],
  });
});
\`\`\`

### 4. Accessibility with the keyboard
Bad
\`\`\`ts
test("dialog", async ({ page }) => {
  await page.goto("/account");
  await page.getByTestId("delete").click();
  await page.getByTestId("confirm").click();
});
\`\`\`
Good
\`\`\`ts
test("the delete dialog traps focus and returns it so keyboard users never lose their place", async ({ page }) => {
  await page.goto("/account");
  const trigger = page.getByRole("button", { name: "Delete account" });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog", { name: "Delete account?" });
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await expect(dialog).toMatchAriaSnapshot(\`
    - dialog "Delete account?":
      - button "Cancel"
      - button "Delete"
  \`);

  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});
\`\`\`

### 5. Property-based for UI logic
Bad
\`\`\`ts
test("format", () => {
  expect(formatMoney(1999, "USD")).toBe("$19.99");
});
\`\`\`
Good
\`\`\`ts
test("formatted prices always parse back to the same cents so the label never shows a wrong amount", () => {
  fc.assert(
    fc.property(fc.integer({ min: 0, max: 10_000_000 }), (cents) => {
      expect(parseMoney(formatMoney(cents, "USD"))).toBe(cents);
    }),
  );
});
\`\`\`

### 6. Chaos in the browser
Bad
\`\`\`ts
test("home", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Shop" })).toBeVisible();
});
\`\`\`
Good
\`\`\`ts
test("recommendations down still lets the buyer check out so a side service never blocks a sale", async ({ page }) => {
  await page.route("**/v1/recommendations**", (route) => route.fulfill({ status: 503 }));
  await page.goto("/cart");

  await expect(page.getByRole("status")).toHaveText("Recommendations are unavailable right now");
  await expect(page.getByRole("button", { name: "Check out" })).toBeEnabled();
});
\`\`\`

### 7. Swift view model, not the view
Bad
\`\`\`swift
@Test func showsTitle() {
    let view = OrdersView(model: OrdersModel(repository: InMemoryOrders()))
    #expect(view.title == "Orders")
}
\`\`\`
Good
\`\`\`swift
@MainActor
@Test func failedLoadShowsARetrySoTheUserIsNeverStuckOnABlankList() async {
    let model = OrdersModel(repository: FailingOrders(error: .unavailable))

    await model.load()

    #expect(model.state == .failed(message: "Orders are unavailable", canRetry: true))
}
\`\`\`

### 8. SwiftUI screenshot
Bad
\`\`\`swift
@Test func cardLooksRight() {
    assertSnapshot(of: OrderCard(order: .live()), as: .image)
}
\`\`\`
Good
\`\`\`swift
@MainActor
@Test(arguments: [ColorScheme.light, .dark])
func overdueCardShowsTheRedBadgeInBothThemesSoLateOrdersStandOut(scheme: ColorScheme) {
    let card = OrderCard(order: .sample(status: .overdue, total: 1999)).environment(.colorScheme, scheme)

    assertSnapshot(of: card, as: .image(layout: .device(config: .iPhone13)), named: "overdue-(scheme)")
}
\`\`\`
`,Ur=`# chaos tests

## What it is
A chaos test breaks a dependency on purpose while the system runs, then checks what the user or the caller sees. The dependency gets slow, drops connections, goes down or comes back. The test proves the timeouts, retries, circuit breakers, fallbacks and error messages you wrote.

Locally, Toxiproxy 2.x sits between your service and its dependency (Postgres, Redis, a payment API) and injects faults through its HTTP API on port 8474. In Kubernetes, Chaos Mesh 2.x kills pods, adds network delay and splits the network with a YAML file.

## When to write it
| Layer | Use | What to test |
|---|---|---|
| \`frontend\` | yes | the page when the API is slow or down: a loading state, a clear error, a retry button, no blank screen, no double submit |
| \`backend\` | yes | timeouts on every outbound call, retries with backoff only for safe calls, the circuit breaker opening and closing, the 503 with \`Retry-After\`, no lost writes when the database drops mid transaction |
| \`devops\` | core | a pod killed during traffic, a node drained, a zone cut off, readiness probes taking a pod out, a rolling deploy with one broken pod |
| \`data\` | yes | a consumer that loses the broker and resumes from the right offset, a pipeline that restarts mid batch without duplicates, a replica that lags |

## When not to write it
* The code has no timeout, retry or fallback yet. Write those first, the chaos test proves them.
* You want to check one error branch. A unit test with a fake port that returns the error is cheaper.
* The fault is in a dependency you do not run (a third party API). Put a local stub behind Toxiproxy, never break the real one.
* The target is production or a shared cluster and the owner did not approve it.

## Rules
* Write the hypothesis first: "when payments answer in 3 seconds, checkout answers 503 in under 1 second and the order stays unpaid". Then inject the fault and assert it.
* Assert what the caller sees: the status, the error body, the time to answer, the state in the database. "No exception" is not an assert.
* Every fault has a duration or is removed in the test cleanup. A toxic left behind breaks the next test.
* Test the recovery too: remove the fault and assert the service answers 200 again without a restart.
* One fault per test. Two faults at once give a failure you cannot explain.
* Wait for conditions with a timeout, never \`sleep\`. Measure time to answer with a fixed bound.
* Use these faults: \`latency\` (slow), \`timeout\` (hangs then drops), \`down\` (proxy disabled), \`reset_peer\` (connection reset), \`bandwidth\` (slow body), \`limit_data\` (cut mid response).
* Chaos Mesh experiments set \`mode: one\` or \`fixed-percent\`, a label selector, a namespace that is not production and a \`duration\`. Never \`mode: all\` in a shared namespace.
* Chaos tests live in \`chaos/\` and run in \`test-chaos.sh\`, after the integration tests and never in the unit run.

## Tools per stack
Toxiproxy 2.x for every stack locally, run in podman. Chaos Mesh 2.x for Kubernetes: \`kubectl apply -f chaos/<experiment>.yaml\`.

| Stack | Tool | Command |
|---|---|---|
| \`java\` | Toxiproxy 2.x through Testcontainers \`org.testcontainers.toxiproxy.ToxiproxyContainer\` and the toxiproxy-java client | \`mvn verify -Dit.test='*ChaosIT'\` |
| \`kotlin\` | Toxiproxy 2.x through Testcontainers \`ToxiproxyContainer\` and the toxiproxy-java client, Kotest 6.1.x | \`./gradlew test --tests '*ChaosTest'\` |
| \`scala\` | Toxiproxy 2.x in testcontainers-scala \`GenericContainer\`, toxiproxy-java client | \`sbt "testOnly *ChaosSpec"\` |
| \`ts\` | Toxiproxy 2.x in front of the API, Playwright 1.x drives the page | \`bunx playwright test chaos/\` |
| \`nodejs\` | Toxiproxy 2.x through Testcontainers for Node, HTTP API on 8474 | \`node --test chaos/\` |
| \`rust\` | Toxiproxy 2.x through the testcontainers crate, HTTP API on 8474 | \`cargo nextest run --release -E 'test(chaos)'\` |
| \`go\` | Toxiproxy 2.x through the testcontainers-go toxiproxy module and \`github.com/Shopify/toxiproxy/v2/client\` | \`go test ./chaos/...\` |
| \`python\` | Toxiproxy 2.x through testcontainers-python 4.x, HTTP API on 8474 | \`uv run pytest chaos\` |
| \`c\` | Toxiproxy 2.x in podman, \`toxiproxy-cli\` from the test | \`ctest --preset release -L chaos\` |
| \`cpp\` | Toxiproxy 2.x in podman, \`toxiproxy-cli\` from the test | \`ctest --preset release -L chaos\` |
| \`swift\` | Toxiproxy 2.x in front of the backend, XCUITest drives the app | \`xcodebuild test -scheme ShopUITests -configuration Release -only-testing:ShopUITests/ChaosTests\` |
| \`blood\` | \`std.sim\` for disk faults and \`http.Client.Stub\` for partner faults, Toxiproxy 2.x in podman for the running service | \`blood test --tag chaos\` |

## Bad vs Good

### A chaos test asserts what the caller sees
Bad
\`\`\`java
@Test
void paymentsSlow() throws Exception {
    payments.toxics().latency("slow", ToxicDirection.DOWNSTREAM, 3_000);
    Thread.sleep(5_000);
    assertThatCode(() -> api.checkout(order)).doesNotThrowAnyException();
}
\`\`\`
Good
\`\`\`java
@Test
void slowPaymentsMakeCheckoutAnswer503FastSoBuyersAreNeverLeftWaiting() throws IOException {
    payments.toxics().latency("payments-slow", ToxicDirection.DOWNSTREAM, 3_000);

    var started = Instant.now();
    var response = api.post("/v1/checkout", anOrder().build());

    assertThat(response.statusCode()).isEqualTo(503);
    assertThat(Duration.between(started, Instant.now())).isLessThan(Duration.ofSeconds(1));
    assertThat(orders.find(response.orderId()).status()).isEqualTo(OrderStatus.UNPAID);
}
\`\`\`

### Prove the recovery, not only the outage
Bad
\`\`\`go
func TestDatabaseDown(t *testing.T) {
	postgres.Disable()
	resp, _ := http.Get(baseURL + "/ready")
	if resp.StatusCode == 200 {
		t.Fatal("still ready")
	}
}
\`\`\`
Good
\`\`\`go
func TestServiceLeavesAndRejoinsTheLoadBalancerWhenPostgresDropsSoTrafficNeverHitsABrokenPod(t *testing.T) {
	if err := postgres.Disable(); err != nil {
		t.Fatal(err)
	}
	waitForStatus(t, baseURL+"/ready", http.StatusServiceUnavailable, 10*time.Second)

	if err := postgres.Enable(); err != nil {
		t.Fatal(err)
	}
	waitForStatus(t, baseURL+"/ready", http.StatusOK, 10*time.Second)
}
\`\`\`

### A mock is not a broken network
Bad
\`\`\`python
def test_rates_down(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(RatesClient, "rate", lambda *_: (_ for _ in ()).throw(TimeoutError()))
    assert quote(Money(10, "USD"), "BRL").stale
\`\`\`
Good
\`\`\`python
def test_a_hanging_rates_service_falls_back_to_the_last_rate_so_prices_still_show(toxiproxy: Toxiproxy, api: Client) -> None:
    toxiproxy.add_toxic("rates", name="rates-hang", type="timeout", attributes={"timeout": 0})

    response = api.get("/v1/quotes", params={"amount": "10.00", "from": "USD", "to": "BRL"})

    assert response.status_code == 200
    assert response.json() == {"amount": "51.00", "currency": "BRL", "stale": True}
\`\`\`

### The page tells the user, it does not go blank
Bad
\`\`\`ts
test("api down", async ({ page }) => {
  await toxiproxy.disable("api");
  await page.goto("/orders");
  await page.waitForTimeout(5000);
});
\`\`\`
Good
\`\`\`ts
test("orders page shows a retry message when the api is down so the user is never stuck on a blank page", async ({ page }) => {
  await toxiproxy.disable("api");
  await page.goto("/orders");
  await expect(page.getByRole("alert")).toHaveText("We could not load your orders. Try again.");

  await toxiproxy.enable("api");
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("table", { name: "Orders" })).toBeVisible();
});
\`\`\`

### A Chaos Mesh experiment has a blast radius and an end
Bad
\`\`\`yaml
apiVersion: chaos-mesh.org/v1alpha1
kind: PodChaos
metadata:
  name: kill-everything
  namespace: shop
spec:
  action: pod-kill
  mode: all
  selector:
    namespaces:
      - shop
\`\`\`
Good
\`\`\`yaml
apiVersion: chaos-mesh.org/v1alpha1
kind: NetworkChaos
metadata:
  name: payments-delay-checkout-stays-under-one-second
  namespace: shop-staging
spec:
  action: delay
  mode: one
  selector:
    namespaces:
      - shop-staging
    labelSelectors:
      app: payments
  delay:
    latency: "2000ms"
    jitter: "200ms"
  duration: "5m"
\`\`\`
`,Wr='# contract tests\n\n## What it is\nA contract test checks that a provider and its consumers still agree on the wire format. For an HTTP service the contract is `openapi.yml` at the root of the service. Schemathesis reads it, generates valid and invalid requests for every operation, calls the running service and fails when a response does not match the contract: wrong status, wrong content type, missing field, extra field, a 500, an invalid input that was accepted.\n\nIt answers one question: do the provider and its consumers still agree on the wire format?\n\n## When to write it\n| Layer | Use | What to test |\n|---|---|---|\n| `frontend` | yes | when another team owns the API the frontend calls: a Pact consumer test per call, with matchers for only the fields the UI reads. When your team owns both, the Schemathesis run on the backend covers it |\n| `backend` | core | every operation in `openapi.yml`, success and error responses, run by Schemathesis against the running service on every build |\n| `devops` | no | infrastructure has no wire contract. Policy and plan checks are conftest and `tofu test` |\n| `data` | yes | an event or file schema shared with another team: the producer validates every message against the shared schema, a consumer test reads a sample message stored in the repo |\n\n## When not to write it\n* The provider and the only consumer live in the same repo and ship together. The integration test of the handler is enough, and Schemathesis still runs on the API.\n* To check business rules. Schemathesis checks the shape and the status, not that the price is right. Business rules are unit tests.\n* Against a shared or production environment. Run the provider locally.\n* As a hand written test that repeats the schema field by field. It drifts from `openapi.yml` on the first change.\n\n## Rules\n* `openapi.yml` is the source of truth and is written before the handler. When the code and the contract disagree, the code is wrong.\n* Every operation lists every response it can send: the success, `400`, `401`, `404`, `409`, `422` and `500` as `application/problem+json`.\n* Schemas are strict: `required` on every field the provider always sends and `additionalProperties: false`, so a leaked column fails the run.\n* Lint `openapi.yml` with Redocly CLI before the contract run. A lint error fails the build.\n* Run Schemathesis 4.x from its container image with podman, against the service started locally with its real database. Use `--checks all`.\n* Seed the data the operations need (a known customer, a known product) before the run, so path parameters hit real rows and not only `404`.\n* Pass auth with `-H "Authorization: Bearer ..."` using a token minted for the local run. Never a real token.\n* Pact only when other teams consume the API. The consumer writes the pact with matchers for the fields it reads. The provider verifies every pact in its build.\n* Breaking changes (a removed field, a new required request field, a changed type) need a new API version. The contract run on the old version must still pass.\n* Contract tests live in `contract/` next to `openapi.yml` and run with `test-contract.sh`. Schemathesis exits with `1` when a check fails and `2` when it tested nothing, and the script fails on both.\n\n## Tools per stack\nSchemathesis is the same for every stack, the service is started the stack way first. The Pact library is for consumers in other teams only.\n\n| Stack | Tool | Command |\n|---|---|---|\n| `java` | Schemathesis 4.x in podman, Pact JVM for other team consumers | `mvn spring-boot:run`, then `./test-contract.sh` |\n| `kotlin` | Schemathesis 4.x in podman, Pact JVM for other team consumers | `./gradlew bootRun`, then `./test-contract.sh` |\n| `scala` | Schemathesis 4.x in podman, pact4s for other team consumers | `sbt run`, then `./test-contract.sh` |\n| `ts` | Pact JS (`@pact-foundation/pact`) with Vitest 4.x as the consumer | `bunx vitest run contract` |\n| `nodejs` | Schemathesis 4.x in podman, Pact JS for other team consumers | `npm start`, then `./test-contract.sh` |\n| `rust` | Schemathesis 4.x in podman, pact_consumer for other team consumers | `cargo run --release`, then `./test-contract.sh` |\n| `go` | Schemathesis 4.x in podman, pact-go v2 for other team consumers | `go run ./cmd/app`, then `./test-contract.sh` |\n| `python` | Schemathesis 4.x in podman, pact-python for other team consumers | `uv run granian --interface asgi shop.api:app`, then `./test-contract.sh` |\n| `c` | Schemathesis 4.x in podman | `./build/release/app`, then `./test-contract.sh` |\n| `cpp` | Schemathesis 4.x in podman | `./build/release/app`, then `./test-contract.sh` |\n| `swift` | the app is a consumer: Pact only when another team owns the API, check with the PactSwift README for the current version | `swift test --filter ContractTests` |\n| `blood` | Schemathesis 4.x in podman | `./bin/app`, then `./test-contract.sh` |\n\nThe shared run:\n```bash\npodman run --rm --network host -v "$PWD":/spec:Z schemathesis/schemathesis:stable \\\n  run /spec/openapi.yml --url http://localhost:8080 --checks all -n 50\n```\nPin the image to the 4.x tag the team uses instead of `stable` once it is chosen.\n\n## Bad vs Good\n\n### List every response the operation can send\nBad\n```yaml\npaths:\n  /v1/orders/{orderId}:\n    get:\n      operationId: getOrder\n      responses:\n        "200":\n          description: The order\n```\nGood\n```yaml\npaths:\n  /v1/orders/{orderId}:\n    get:\n      operationId: getOrder\n      parameters:\n        - name: orderId\n          in: path\n          required: true\n          schema: { type: string, pattern: "^ord_[a-z0-9]{12}$" }\n      responses:\n        "200":\n          description: The order\n          content:\n            application/json:\n              schema: { $ref: "#/components/schemas/Order" }\n        "400":\n          $ref: "#/components/responses/Problem"\n        "404":\n          $ref: "#/components/responses/Problem"\n```\n\n### Strict schemas, so a leaked column fails the run\nBad\n```yaml\ncomponents:\n  schemas:\n    Order:\n      type: object\n      properties:\n        id: { type: string }\n        total: { type: number }\n```\nGood\n```yaml\ncomponents:\n  schemas:\n    Order:\n      type: object\n      additionalProperties: false\n      required: [id, status, totalCents, currency]\n      properties:\n        id: { type: string }\n        status: { type: string, enum: [OPEN, PAID, SHIPPED, REFUNDED] }\n        totalCents: { type: integer, minimum: 0 }\n        currency: { type: string, pattern: "^[A-Z]{3}$" }\n```\n\n### Run the provider locally and fail on every check\nBad\n```bash\n#!/usr/bin/env bash\npodman run --rm schemathesis/schemathesis:stable \\\n  run https://staging.shop.acme.io/openapi.yml --checks not_a_server_error || true\n```\nGood\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")/.."\nnpx @redocly/cli@2.87.0 lint openapi.yml\n./scripts/seed-contract-data.sh\npodman run --rm --network host -v "$PWD":/spec:Z schemathesis/schemathesis:stable \\\n  run /spec/openapi.yml --url http://localhost:8080 --checks all \\\n  -H "Authorization: Bearer $(./scripts/local-token.sh)"\necho "contract run passed"\n```\n\n### Pact consumer: match only what the UI reads\nBad\n```ts\ntest("order", async () => {\n  await provider\n    .addInteraction()\n    .uponReceiving("get order")\n    .withRequest("GET", "/v1/orders/ord_a1b2c3d4e5f6")\n    .willRespondWith(200, (b) => b.jsonBody(fullOrderFromProductionDump))\n    .executeTest(async (server) => {\n      expect(await createOrdersClient(server.url).find("ord_a1b2c3d4e5f6")).toEqual(fullOrderFromProductionDump);\n    });\n});\n```\nGood\n```ts\nconst provider = new PactV4({ consumer: "checkout-web", provider: "orders-api" });\n\ntest("order page reads status and total so the buyer sees what they paid", async () => {\n  await provider\n    .addInteraction()\n    .given("order ord_a1b2c3d4e5f6 is paid")\n    .uponReceiving("a request for one order")\n    .withRequest("GET", "/v1/orders/ord_a1b2c3d4e5f6")\n    .willRespondWith(200, (b) =>\n      b.jsonBody({ status: like("PAID"), totalCents: integer(4500), currency: like("USD") }),\n    )\n    .executeTest(async (server) => {\n      const order = await createOrdersClient(server.url).find("ord_a1b2c3d4e5f6");\n      expect(order).toEqual({ status: "PAID", total: "$45.00" });\n    });\n});\n```\n',Gr=`# css tests

## What it is
A css test opens the real page in a real browser, puts it in a known state and compares a screenshot with a reviewed baseline image. It catches what no other test sees: a button pushed off screen at 320px, text that overflows in German, a dark theme with black text on a black card, a focus ring that disappeared.

Playwright 1.x does it for every web stack with \`expect(page).toHaveScreenshot()\`. Swift does it with swift-snapshot-testing image snapshots of SwiftUI views.

It answers one question: does the page still look right at every size, theme and state?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| \`frontend\` | core | each page and each shared component at mobile, tablet and desktop widths, light and dark, and the states that change the look: empty, loading, error, long text, focus, disabled |
| \`backend\` | no | a service has no look. If it renders HTML emails, a snapshot test of the HTML covers it |
| \`devops\` | no | nothing to render |
| \`data\` | no | dashboards are owned by the frontend that renders them |

## When not to write it
* To check text, numbers or behaviour. A screenshot diff says something moved, not what is wrong. Use Testing Library or an e2e assertion for that.
* On a page with live data you cannot fix: live prices, ads, maps from a third party. Mask the region or stub the data first.
* For every single page variant. Cover each shared component in its states once, and each page once per width and theme.
* When the baseline images are made on a different OS or browser version than CI. They will never match.

## Rules
* Render in one place: run Playwright inside the official Playwright container image with podman, with the image tag that matches the installed Playwright version. Fonts and anti aliasing differ between macOS and Linux.
* Freeze what moves: fix the clock with \`page.clock.setFixedTime\`, stub the API with fixed data, wait for fonts with \`document.fonts.ready\`. Animations are off by default in \`toHaveScreenshot\`, keep them off.
* Mask what you cannot freeze with the \`mask\` option, and say in the test name why it is masked.
* Sizes and themes are Playwright projects in \`playwright.config.ts\` (mobile 375, tablet 768, desktop 1440, light and dark), not loops in the test body.
* Screenshot a component with a locator (\`expect(locator).toHaveScreenshot()\`) when only the component matters. Smaller images, smaller diffs.
* Set a small tolerance once in the config (\`maxDiffPixelRatio: 0.01\`). Never raise it to get green.
* Name every screenshot after the state it shows: \`cart-empty.png\`, \`cart-error-dark.png\`.
* Baselines are reviewed like code. Update them only on purpose with \`--update-snapshots\` and look at every changed image in the pull request.
* Check the layout rules that must always hold with a plain assertion: no horizontal scroll at 320px, the primary button is inside the viewport, the focus ring is visible.
* css tests live in \`e2e/visual/\` and run with \`test-css.sh\`, which fails at 0 tests.

## Tools per stack
Web pages are tested with Playwright 1.x from \`e2e/visual/\` no matter what serves them. Stacks without a UI write css tests only when they render HTML pages.

| Stack | Tool | Command |
|---|---|---|
| \`java\` | Playwright 1.x, only when the service renders HTML pages | \`npx playwright test e2e/visual\` |
| \`kotlin\` | Playwright 1.x, only when the service renders HTML pages | \`npx playwright test e2e/visual\` |
| \`scala\` | Playwright 1.x, only when the service renders HTML pages | \`npx playwright test e2e/visual\` |
| \`ts\` | Playwright 1.x \`toHaveScreenshot\` | \`bunx playwright test e2e/visual\` |
| \`nodejs\` | Playwright 1.x, only when the service renders HTML pages | \`npx playwright test e2e/visual\` |
| \`rust\` | Playwright 1.x, only when the service renders HTML pages | \`npx playwright test e2e/visual\` |
| \`go\` | Playwright 1.x, only when the service renders HTML pages | \`npx playwright test e2e/visual\` |
| \`python\` | Playwright 1.x, only when the service renders HTML pages | \`npx playwright test e2e/visual\` |
| \`c\` | Playwright 1.x, only when the service renders HTML pages | \`npx playwright test e2e/visual\` |
| \`cpp\` | Playwright 1.x, only when the service renders HTML pages | \`npx playwright test e2e/visual\` |
| \`swift\` | swift-snapshot-testing 1.x \`.image\` strategy on SwiftUI views | \`swift test --filter VisualTests\` |
| \`blood\` | Playwright 1.x, only when the service renders HTML pages | \`npx playwright test e2e/visual\` |

Update baselines with \`bunx playwright test e2e/visual --update-snapshots\` inside the same container image that CI uses.

## Bad vs Good

### Freeze the clock and the data before the screenshot
Bad
\`\`\`ts
test("dashboard", async ({ page }) => {
  await page.goto("/dashboard");
  await page.waitForTimeout(2000);
  await expect(page).toHaveScreenshot({ maxDiffPixelRatio: 0.2 });
});
\`\`\`
Good
\`\`\`ts
test("dashboard keeps the revenue card above the fold so owners see sales first", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-03-01T10:00:00Z"));
  await stubApi(page, "/v1/sales/summary", salesSummary({ revenueCents: 1250000 }));

  await page.goto("/dashboard");
  await page.evaluate(() => document.fonts.ready.then(() => true));

  await expect(page).toHaveScreenshot("dashboard.png", { mask: [page.getByTestId("live-visitors")] });
});
\`\`\`

### Sizes and themes are projects, not loops
Bad
\`\`\`ts
test("all sizes", async ({ page }) => {
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/cart");
    await expect(page).toHaveScreenshot();
  }
});
\`\`\`
Good
\`\`\`ts
export default defineConfig({
  testDir: "./e2e/visual",
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01 } },
  use: { baseURL: "http://localhost:5173" },
  projects: [
    { name: "mobile-light", use: { viewport: { width: 375, height: 812 }, colorScheme: "light" } },
    { name: "tablet-light", use: { viewport: { width: 768, height: 1024 }, colorScheme: "light" } },
    { name: "desktop-light", use: { viewport: { width: 1440, height: 900 }, colorScheme: "light" } },
    { name: "desktop-dark", use: { viewport: { width: 1440, height: 900 }, colorScheme: "dark" } },
  ],
});
\`\`\`

### Screenshot the component in the state that changes its look
Bad
\`\`\`ts
test("form", async ({ page }) => {
  await page.goto("/signup");
  await expect(page).toHaveScreenshot({ fullPage: true });
});
\`\`\`
Good
\`\`\`ts
test("email field shows the error below the input so the user sees what to fix", async ({ page }) => {
  await page.goto("/signup");
  await page.getByLabel("Email").fill("ana@");
  await page.getByRole("button", { name: "Create account" }).click();

  await expect(page.getByRole("group", { name: "Email" })).toHaveScreenshot("signup-email-error.png");
});
\`\`\`

### Assert the layout rule that must always hold
Bad
\`\`\`ts
test("styles", async ({ page }) => {
  await page.goto("/product/pen");
  await expect(page.locator(".buy-btn")).toHaveCSS("background-color", "rgb(37, 99, 235)");
});
\`\`\`
Good
\`\`\`ts
test("product page never scrolls sideways at 320px so small phones can reach the buy button", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/product/pen");

  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);

  expect(scrollWidth).toBeLessThanOrEqual(320);
  await expect(page.getByRole("button", { name: "Add to cart" })).toBeInViewport();
});
\`\`\`

### SwiftUI view in dark mode and with large text
Bad
\`\`\`swift
@Test func cartView() {
    let view = CartView(cart: .random())
    assertSnapshot(of: view, as: .image)
}
\`\`\`
Good
\`\`\`swift
@MainActor
@Test func cartTotalStaysReadableInDarkModeWithLargeTextSoLowVisionBuyersCanPay() {
    let view = CartView(cart: .sample(lines: 3, totalCents: 4500))

    assertSnapshot(
        of: view,
        as: .image(
            layout: .device(config: .iPhone13),
            traits: UITraitCollection { traits in
                traits.userInterfaceStyle = .dark
                traits.preferredContentSizeCategory = .accessibilityLarge
            }
        )
    )
}
\`\`\`
`,Kr='# e2e tests\n\n## What it is\nAn end to end test drives the whole running system the way a user does: the browser or the app, the backend, the database, all started together on the developer machine or in CI. It follows one journey from the first screen to the result the user came for.\n\nIt answers one question: can a user finish this journey through the whole running system?\n\n## When to write it\n| Layer | Use | What to test |\n|---|---|---|\n| `frontend` | core | the top journeys only: sign up, log in, search, add to cart, pay, see the order. Pages that only compose components get their coverage here |\n| `backend` | yes | a business flow across several endpoints through the public API: create, pay, ship, refund, with the real database and the real queue |\n| `devops` | yes | after a deploy to a local or ephemeral environment: the service answers `/health/ready`, one smoke journey passes, the rollback script brings back the old version |\n| `data` | yes | a file or an event goes in at the source and the expected row comes out in the final table or report |\n\n## When not to write it\n* A rule, a calculation or a formatter. A unit test runs in milliseconds and points at the line.\n* A single query or a single endpoint. An integration test covers it.\n* Every edge case of a form. Test the validation rules in unit tests, keep one e2e test for the error path the user sees.\n* Visual layout at every size. That is a css test.\n* Against production or a shared environment you do not own.\n\n## Rules\n* Few e2e tests: the top journeys, one happy path each and one error path that matters for money or data.\n* Find elements the way a user does: by role, label and visible text. No CSS classes, no XPath, no `nth-child`.\n* Wait for what the user sees with web first assertions (`await expect(locator).toHaveText(...)`). Never `waitForTimeout` or `sleep`.\n* Each test creates its own user and data through the public API before it starts, with a unique id. No shared accounts, no order between tests.\n* The system runs locally with `podman compose up -d`. The script waits for `/health/ready` with a timeout before the first test.\n* Third party services are local stubs in the compose file.\n* Fix the clock with `page.clock` or a server flag when the journey shows dates.\n* No retries in the config. A flaky e2e test is a bug in the test or in the app.\n* Keep a trace on failure (`trace: "retain-on-failure"`) so a red build can be read without running it again.\n* e2e tests live in `e2e/` at the root of the app and run with `test-e2e.sh`, which fails at 0 tests.\n\n## Tools per stack\nEvery web and HTTP stack writes its e2e tests in TypeScript with Playwright 1.x in `e2e/`. Playwright drives the browser for a UI and uses its `request` fixture for an API only service. Swift uses XCUITest for the app.\n\n| Stack | Tool | Command |\n|---|---|---|\n| `java` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |\n| `kotlin` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |\n| `scala` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |\n| `ts` | Playwright 1.x, browser and `request` | `bunx playwright test` |\n| `nodejs` | Playwright 1.x `request` fixture | `npx playwright test` |\n| `rust` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |\n| `go` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |\n| `python` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |\n| `c` | Playwright 1.x `request` fixture for an HTTP service, bats-core 1.x for a CLI | `npx playwright test` in `e2e/` |\n| `cpp` | Playwright 1.x `request` fixture for an HTTP service, bats-core 1.x for a CLI | `npx playwright test` in `e2e/` |\n| `swift` | XCUITest | `xcodebuild test -scheme AppUITests -destination "platform=iOS Simulator,name=iPhone 17"` |\n| `blood` | Playwright 1.x `request` fixture against the running service | `npx playwright test` in `e2e/` |\n\nUse a simulator name that `xcrun simctl list devices` shows on the machine.\n\n## Bad vs Good\n\n### Find elements like a user, wait for what the user sees\nBad\n```ts\ntest("checkout", async ({ page }) => {\n  await page.goto("/cart");\n  await page.click("#root > div > div:nth-child(3) > button.btn-primary");\n  await page.waitForTimeout(3000);\n  expect(await page.locator(".order-id").count()).toBeGreaterThan(0);\n});\n```\nGood\n```ts\ntest("a buyer pays for the cart and sees the order number so they can track it", async ({ page }) => {\n  await page.goto("/cart");\n\n  await page.getByRole("button", { name: "Pay now" }).click();\n\n  await expect(page.getByRole("heading", { name: "Order confirmed" })).toBeVisible();\n  await expect(page.getByText(/Order number ORD-\\d{6}/)).toBeVisible();\n});\n```\n\n### Each test creates its own user through the API\nBad\n```ts\ntest("change address", async ({ page }) => {\n  await page.goto("/login");\n  await page.getByLabel("Email").fill("qa@shop.acme.io");\n  await page.getByLabel("Password").fill("Passw0rd!");\n  await page.getByRole("button", { name: "Log in" }).click();\n  await page.goto("/profile");\n});\n```\nGood\n```ts\ntest("a new address is used on the next order so goods ship where the buyer lives", async ({ page, request }) => {\n  const buyer = await createBuyer(request, { email: `buyer-${crypto.randomUUID()}@shop.acme.io` });\n  await logInAs(page, buyer);\n\n  await page.goto("/profile/address");\n  await page.getByLabel("Street").fill("Rua das Flores 10");\n  await page.getByRole("button", { name: "Save address" }).click();\n  await page.goto("/checkout");\n\n  await expect(page.getByRole("region", { name: "Ship to" })).toContainText("Rua das Flores 10");\n});\n```\n\n### Backend flow across endpoints through the public API\nBad\n```ts\ntest("refund", async ({ request }) => {\n  const res = await request.post("/v1/orders/o-1/refunds");\n  expect(res.ok()).toBeTruthy();\n});\n```\nGood\n```ts\ntest("a refund of a paid order returns the money and frees the stock so it can be sold again", async ({ request }) => {\n  const order = await (await request.post("/v1/orders", { data: { sku: "pen", qty: 2 } })).json();\n  await request.post(`/v1/orders/${order.id}/payments`, { data: { card: "4242424242424242" } });\n\n  const refund = await request.post(`/v1/orders/${order.id}/refunds`);\n\n  expect(refund.status()).toBe(201);\n  expect(await (await request.get(`/v1/orders/${order.id}`)).json()).toMatchObject({ status: "REFUNDED" });\n  expect(await (await request.get("/v1/stock/pen")).json()).toMatchObject({ available: 100 });\n});\n```\n\n### XCUITest: seed state with launch arguments, wait for the element\nBad\n```swift\nfunc testCheckout() {\n    let app = XCUIApplication()\n    app.launch()\n    app.buttons.element(boundBy: 4).tap()\n    sleep(5)\n    XCTAssertTrue(app.staticTexts.count > 0)\n}\n```\nGood\n```swift\n@MainActor\nfinal class CheckoutUITests: XCTestCase {\n    func testBuyerPaysACartSoTheOrderReachesTheWarehouse() {\n        let app = XCUIApplication()\n        app.launchArguments = ["-seedCart", "book", "-stubPayments", "approve"]\n        app.launch()\n\n        app.buttons["Checkout"].tap()\n        app.buttons["Pay"].tap()\n\n        XCTAssertTrue(app.staticTexts["Order confirmed"].waitForExistence(timeout: 5))\n    }\n}\n```\n\n### The e2e script waits for the system and counts the tests\nBad\n```bash\n#!/usr/bin/env bash\npodman compose up -d\nsleep 30\nnpx playwright test || true\n```\nGood\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\ncd "$(dirname "${BASH_SOURCE[0]}")/.."\ntrap \'podman compose down\' EXIT\npodman compose up -d\nfor _ in $(seq 1 60); do\n  curl -fsS http://localhost:8080/health/ready >/dev/null && break\n  sleep 1\ndone\ncurl -fsS http://localhost:8080/health/ready >/dev/null || { echo "ERROR: app not ready in 60s" >&2; exit 1; }\ncd e2e\nnpx playwright test --reporter=json > results.json\nran="$(jq \'.stats.expected\' results.json)"\n[ "$ran" -gt 0 ] || { echo "ERROR: 0 e2e tests ran" >&2; exit 1; }\necho "e2e tests passed: $ran"\n```\n',qr=`# fuzz tests

## What it is
A fuzz test feeds a parser or decoder millions of random and mutated byte strings, guided by code coverage, and watches for a crash, a hang, a sanitizer error or a broken assert. Every input that finds new code is saved to a corpus. Every input that fails is saved as a crash file you can replay.

A fuzz test answers one question: can any input from outside crash, hang or corrupt this code?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| \`frontend\` | rare | a hand written parser in the client: a markdown renderer, a CSV import, a query string decoder |
| \`backend\` | yes | every decoder of untrusted bytes: request body parsers, file uploads, binary protocols, custom date and money parsers, template engines, URL and header parsing you wrote |
| \`devops\` | rare | a tool you wrote that reads config or log files from users |
| \`data\` | yes | file importers (CSV, JSON lines, fixed width), schema decoders, the code that turns a raw event into a row |

## When not to write it
* The code only calls a well fuzzed library (\`JSON.parse\`, \`serde_json\`, \`encoding/json\`, Jackson). Fuzz your code around it, not the library.
* The input is trusted and comes from your own code.
* The function talks to a database, a file system or the network on every call. A fuzz target must run thousands of times per second in memory.
* You want to check a business rule over many inputs. That is a property-based test, see [property-based.md](property-based.md).

## Rules
* One fuzz target per decoder. The target takes bytes or a string and calls one public entry point.
* Catch only the errors the decoder documents (\`InvalidOrder\`, \`ParseError\`). Any other exception, panic or sanitizer report is a bug. Never catch everything.
* Add a check when you can: a round trip (\`parse(encode(x)) == x\`) or an invariant (\`qty >= 0\`) finds logic bugs, not only crashes.
* Seed the corpus with real valid inputs in \`fuzz/corpus/<target>/\`: a small order, a big order, an order with unicode. Fuzzing from nothing wastes hours.
* Build C, C++, Swift and Rust targets with AddressSanitizer and UndefinedBehaviorSanitizer. A memory bug that does not crash is still a bug.
* The harness itself must not have bugs: pass the pointer and the length, never \`strlen\` on fuzz input, never copy into a fixed buffer, free what you allocate.
* No global mutable state in the target. Each run starts from a clean state, or a crash will not replay.
* Every crash becomes a regression test: commit the crash file to the corpus, or copy it into a unit test, before you fix the bug.
* Two modes: in CI the corpus replays as a fast regression run (seconds). The long fuzz run (minutes to hours) runs nightly or before a release, with a time limit.
* \`test-fuzz.sh\` runs the regression mode on every build and fails when any corpus input fails or the corpus is empty.

## Tools per stack
| Stack | Tool | Command |
|---|---|---|
| \`java\` | Jazzer \`@FuzzTest\` on JUnit | \`JAZZER_FUZZ=1 mvn test -Dtest=OrderParserFuzzTest\` |
| \`kotlin\` | Jazzer \`@FuzzTest\` on JUnit | \`JAZZER_FUZZ=1 ./gradlew test --tests '*FuzzTest'\` |
| \`scala\` | Jazzer standalone with a \`fuzzerTestOneInput\` object | \`jazzer --cp=<test classpath> --target_class=shop.OrderParserFuzz -max_total_time=300\` |
| \`ts\` | Jazzer.js | \`bunx jazzer fuzz/parse-order -- -max_total_time=300\` |
| \`nodejs\` | Jazzer.js | \`npx jazzer fuzz/parse-order -- -max_total_time=300\` |
| \`rust\` | cargo-fuzz (libFuzzer, nightly only for the fuzz run) | \`cargo +nightly fuzz run parse_order -- -max_total_time=300\` |
| \`go\` | native fuzzing (\`func FuzzX(f *testing.F)\`) | \`go test ./internal/order -run=^$ -fuzz=^FuzzParseOrder$ -fuzztime=5m\` |
| \`python\` | Atheris | \`uv run --python 3.14 python fuzz/parse_order.py -max_total_time=300\` |
| \`c\` | libFuzzer (\`-fsanitize=fuzzer,address,undefined\`) | \`./build/fuzz/parse_order_fuzz -max_total_time=300 fuzz/corpus/parse_order\` |
| \`cpp\` | Google FuzzTest \`FUZZ_TEST\` | \`./build/fuzz/order_fuzz_test --fuzz=OrderFuzz.ParseNeverCrashes\` |
| \`swift\` | libFuzzer through \`swiftc -sanitize=fuzzer,address\` | \`./build/parse-order-fuzz -max_total_time=300 fuzz/corpus/parse_order\` |
| \`blood\` | \`blood test --fuzz\` on a test that takes \`(seed: u64, mut random: std.Tape)\` | \`blood test --fuzz 300s line_tests.blood\` |

Regression mode for CI, which replays the corpus and stops:
* Jazzer: \`mvn test\` or \`./gradlew test\` without \`JAZZER_FUZZ\` runs every \`@FuzzTest\` over its saved inputs.
* Go: \`go test ./...\` runs the \`f.Add\` seeds and every file in \`testdata/fuzz/\`.
* libFuzzer based tools (cargo-fuzz, Atheris, Jazzer.js, C, Swift): add \`-runs=0\` with the corpus folder, so each saved input runs once.
* FuzzTest: \`ctest --preset release\` runs each \`FUZZ_TEST\` for a short time as a normal test. For the time limit of a long run, check with \`--help\`.

Version notes:
* Atheris ships wheels up to Python 3.14 and does not install on 3.15. The app stays on 3.15. The fuzz run uses \`uv run --python 3.14\`.
* Jazzer \`@FuzzTest\` is a JUnit Jupiter extension. Check that the run count includes the fuzz tests on JUnit 6.1.x before you trust a green build.

## Bad vs Good

### Catching everything hides the crash
Bad
\`\`\`java
@FuzzTest
void parse(FuzzedDataProvider data) {
    try {
        OrderParser.parse(data.consumeRemainingAsString());
    } catch (Exception ignored) {
    }
}
\`\`\`
Good
\`\`\`java
@FuzzTest
void orderParserRejectsBadInputWithInvalidOrderSoTheApiAnswers400Not500(FuzzedDataProvider data) {
    try {
        OrderParser.parse(data.consumeRemainingAsString());
    } catch (InvalidOrderException expected) {
        assertThat(expected.getMessage()).isNotBlank();
    }
}
\`\`\`

### A crash only fuzz target misses the logic bug
Bad
\`\`\`go
func FuzzParseOrder(f *testing.F) {
	f.Fuzz(func(t *testing.T, data []byte) {
		_, _ = ParseOrder(data)
	})
}
\`\`\`
Good
\`\`\`go
func FuzzParsedOrderEncodesBackToTheSameOrderSoNoFieldIsLostOnTheWire(f *testing.F) {
	f.Add([]byte(\`{"sku":"pen","qty":1}\`))
	f.Add([]byte(\`{"sku":"café","qty":9999}\`))
	f.Fuzz(func(t *testing.T, data []byte) {
		order, err := ParseOrder(data)
		if err != nil {
			return
		}
		again, err := ParseOrder(order.Encode())
		if err != nil {
			t.Fatalf("encoded order %q does not parse: %v", order.Encode(), err)
		}
		if again != order {
			t.Fatalf("round trip = %+v, want %+v", again, order)
		}
	})
}
\`\`\`

### The harness must not crash before the code does
Bad
\`\`\`rust
fuzz_target!(|data: &[u8]| {
    let text = std::str::from_utf8(data).unwrap();
    let _ = Order::parse(text);
});
\`\`\`
Good
\`\`\`rust
fuzz_target!(|data: &[u8]| {
    let Ok(text) = std::str::from_utf8(data) else { return };
    if let Ok(order) = Order::parse(text) {
        assert_eq!(Order::parse(&order.to_wire()), Ok(order));
    }
});
\`\`\`

### Fuzz input has a length, not a terminator
Bad
\`\`\`c
int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
    char line[256];
    memcpy(line, data, size);
    Order *order = nullptr;
    order_parse(line, strlen(line), &order);
    return 0;
}
\`\`\`
Good
\`\`\`c
int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
    Order *order = nullptr;
    if (order_parse((const char *)data, size, &order) == ORDER_OK) {
        order_destroy(order);
    }
    return 0;
}
\`\`\`

### Only the documented error is allowed
Bad
\`\`\`python
def fuzz(data: bytes) -> None:
    try:
        parse_csv_import(data)
    except Exception:
        pass


atheris.Setup(sys.argv, fuzz)
atheris.Fuzz()
\`\`\`
Good
\`\`\`python
with atheris.instrument_imports():
    from shop.imports import CsvImportError, parse_csv_import


def csv_import_rejects_bad_files_with_csv_import_error_so_one_bad_upload_never_stops_the_worker(data: bytes) -> None:
    try:
        rows = parse_csv_import(data)
    except CsvImportError:
        return
    assert all(row.qty >= 0 for row in rows)


atheris.Setup(sys.argv, csv_import_rejects_bad_files_with_csv_import_error_so_one_bad_upload_never_stops_the_worker)
atheris.Fuzz()
\`\`\`
`,Jr=`# integration tests

## What it is
An integration test runs your code against the real thing it talks to: your Postgres in a container, your Kafka, your Redis, your HTTP handler through a real HTTP call. It checks the code you wrote at the boundary: the SQL, the migration, the serializer config, the route, the retry.

It answers one question: does my code work with the real database, queue or HTTP server it talks to?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| \`frontend\` | yes | a feature wired end to end in the browser runtime: component, TanStack Query, router and the API client against a local stub server. Never a real backend |
| \`backend\` | core | every repository query on real Postgres, every handler through a real HTTP call, transactions, locks, the error mapping to \`ProblemDetail\`, the outbound client against a local stub of the third party |
| \`devops\` | yes | a container image starts and answers \`/health/ready\`, a bash script against a temp directory, \`tofu test\` with \`command = apply\` against a local provider such as a podman registry |
| \`data\` | core | every query, view, function, constraint and migration (up and down) on real Postgres, a pipeline step from input table to output table, data quality as plain SQL asserts |

## When not to write it
* The rule has no IO. A unit test catches the bug faster.
* You would only prove the framework works: Hibernate saves an entity, Spring maps a route, Postgres enforces a \`NOT NULL\` you did not write.
* The dependency is a third party service you do not own. Fake it at the HTTP level with a local stub, or use a contract test.
* The test needs the whole system and a user journey. That is an e2e test.

## Rules
* Run the real engine in a container with the same major version as production: \`postgres:18\`, not H2 or SQLite.
* Start the container once per suite and reuse it. Each test owns its rows: unique ids per test, or a transaction rolled back at the end.
* Containers stop when the tests end: the test script that starts a container stops it in a \`trap '...' EXIT\` set right after the start, so it stops on pass, fail and Ctrl-C. Never start a test container with \`--restart always\` or \`unless-stopped\` and leave it running. After the run, \`podman ps\` shows no test container.
* Apply the real migrations before the tests. Never create the schema by hand in the test.
* Test the query result, not the SQL text. Insert the rows that make the edge, run the code, assert the exact rows that come back.
* Test the down migration too: up, down, up again on an empty database.
* Call HTTP handlers through a real socket on a random port. Assert the exact status, the exact body and the content type.
* Fake third party APIs with a local stub server. Never call them for real.
* Wait for a condition with a timeout. Never \`sleep\`.
* Integration tests live in their own folder or name pattern (\`*IT\`, \`tests/integration\`) and run with \`test-integration.sh\`, which needs podman and fails at 0 tests.
* Data quality checks are plain SQL that return the bad rows. The test fails when a check returns any row.

## Tools per stack
| Stack | Tool | Command |
|---|---|---|
| \`java\` | JUnit 6.1.x, Testcontainers 2.x, Spring Boot Test 4.2.0 | \`mvn verify\` (Failsafe runs \`*IT\`) |
| \`kotlin\` | Kotest 6.1.x, Testcontainers 2.x, Spring Boot Test 4.2.0 | \`./gradlew test --tests '*IT'\` |
| \`scala\` | ScalaTest 3.2.20 with testcontainers-scala | \`sbt "testOnly *IT"\` |
| \`ts\` | Vitest 4.x, Testing Library React 16.x, a local stub server | \`bunx vitest run tests/integration\` |
| \`nodejs\` | \`node:test\` with Testcontainers for Node | \`node --test "test/integration/**/*.test.ts"\` |
| \`rust\` | testcontainers crate with cargo-nextest | \`cargo nextest run --test integration\` |
| \`go\` | \`testing\` with testcontainers-go | \`go test -tags integration ./...\` |
| \`python\` | pytest 9.x with testcontainers-python 4.x | \`uv run pytest tests/integration\` |
| \`c\` | CTest executables with libpq against podman Postgres | \`ctest --preset release -L integration\` |
| \`cpp\` | GoogleTest 1.17.x with libpqxx against podman Postgres | \`ctest --preset release -L integration\` |
| \`swift\` | Swift Testing with a SwiftData store on disk and a local stub server | \`swift test --filter IntegrationTests\` |
| \`blood\` | \`blood test\` with \`sql.sqlite.Memory\` and \`http.Call.Loopback\` | \`blood test --tag integration\` |

For \`c\` and \`cpp\` the script starts Postgres first with \`podman run -d --rm -p 55432:5432 -e POSTGRES_PASSWORD=test postgres:18\` and waits for \`pg_isready\` before CTest runs.

## Bad vs Good

### Real Postgres, not an in-memory stand-in
Bad
\`\`\`java
@SpringBootTest
class OrderRepositoryTest {
    @MockitoBean
    JdbcClient jdbc;

    @Test
    void findsOpenOrders() {
        when(jdbc.sql(anyString())).thenThrow(new IllegalStateException());
        assertThatThrownBy(() -> repository.openOrders()).isNotNull();
    }
}
\`\`\`
Good
\`\`\`java
@DataJdbcTest
@Testcontainers
@AutoConfigureTestDatabase(replace = Replace.NONE)
class OrderRepositoryIT {
    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:18");

    @Autowired
    OrderRepository orders;

    @Test
    void openOrdersSkipCancelledOnesSoTheWarehouseNeverPicksThem() {
        orders.save(anOrder().id("o-1").status(OPEN).build());
        orders.save(anOrder().id("o-2").status(CANCELLED).build());

        assertThat(orders.openOrders()).extracting(Order::id).containsExactly("o-1");
    }
}
\`\`\`

### One container per suite, data per test
Bad
\`\`\`go
func TestFindCustomer(t *testing.T) {
	db, _ := sql.Open("pgx", "postgres://shop:shop@staging.shop.acme.io:5432/shop")
	c, _ := NewStore(db).Find(context.Background(), "ana")
	if c.Name != "ana" {
		t.Fail()
	}
}
\`\`\`
Good
\`\`\`go
func TestEmailLookupIgnoresCaseSoReturningCustomersAreFound(t *testing.T) {
	ctx := context.Background()
	store := NewStore(testDB)
	id := insertCustomer(t, testDB, "Ana@Shop.io")

	got, err := store.FindByEmail(ctx, "ana@shop.io")

	if err != nil || got.ID != id {
		t.Fatalf("FindByEmail = %v, %v, want customer %s", got, err, id)
	}
}

func TestMain(m *testing.M) {
	ctx := context.Background()
	ctr, err := postgres.Run(ctx, "postgres:18",
		postgres.WithDatabase("shop"),
		postgres.WithUsername("shop"),
		postgres.WithPassword("shop"),
		postgres.BasicWaitStrategies(),
	)
	if err != nil {
		log.Fatal(err)
	}
	dsn, err := ctr.ConnectionString(ctx, "sslmode=disable")
	if err != nil {
		log.Fatal(err)
	}
	testDB = mustMigrate(dsn)
	code := m.Run()
	_ = testcontainers.TerminateContainer(ctr)
	os.Exit(code)
}
\`\`\`

### Test the down migration
Bad
\`\`\`python
def test_migrations(db: Connection) -> None:
    upgrade(db, "head")
    assert True
\`\`\`
Good
\`\`\`python
def test_every_migration_rolls_back_cleanly_so_a_bad_deploy_can_be_undone(pg_url: str) -> None:
    upgrade(pg_url, "head")
    downgrade(pg_url, "base")
    upgrade(pg_url, "head")

    assert table_names(pg_url) == ["customers", "invoices", "orders"]
\`\`\`

### Data quality as plain SQL that returns the bad rows
Bad
\`\`\`python
def test_orders_loaded(db: Connection) -> None:
    run_daily_load(db, day=date(2026, 3, 1))
    assert db.execute("SELECT count(*) FROM orders_daily").fetchone()[0] > 0
\`\`\`
Good
\`\`\`python
ORPHAN_LINES = """
SELECT l.id FROM order_lines_daily l
LEFT JOIN orders_daily o ON o.id = l.order_id
WHERE o.id IS NULL
"""


def test_daily_load_leaves_no_orphan_lines_so_revenue_reports_add_up(db: Connection) -> None:
    seed_orders(db, day=date(2026, 3, 1), orders=2, lines_per_order=3)

    run_daily_load(db, day=date(2026, 3, 1))

    assert db.execute(ORPHAN_LINES).fetchall() == []
\`\`\`

### Call the handler through a real socket
Bad
\`\`\`ts
test("create order", async () => {
  const req = { body: { sku: "pen", qty: 1 } } as Request;
  const res = { status: mock.fn(() => res), json: mock.fn() } as unknown as Response;
  await createOrder(req, res);
  assert.equal(res.status.mock.calls.length, 1);
});
\`\`\`
Good
\`\`\`ts
let pg: StartedPostgreSqlContainer;
let server: Server;
let baseUrl: string;

before(async () => {
  pg = await new PostgreSqlContainer("postgres:18").start();
  server = createApp(await connect(pg.getConnectionUri())).listen(0);
  baseUrl = \`http://localhost:\${(server.address() as AddressInfo).port}\`;
});

after(async () => {
  server.close();
  await pg.stop();
});

test("zero quantity answers 400 problem json so the client shows the field error", async () => {
  const res = await fetch(\`\${baseUrl}/v1/orders\`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ sku: "pen", qty: 0 }),
  });

  assert.equal(res.status, 400);
  assert.equal(res.headers.get("content-type"), "application/problem+json");
  assert.deepEqual((await res.json()).errors, [{ field: "qty", message: "must be at least 1" }]);
});
\`\`\`
`,Yr='# mutation tests\n\n## What it is\nA mutation tool makes small changes to your code, one at a time: `>=` becomes `>`, `+` becomes `-`, `true` becomes `false`, a call is removed, a return value is replaced. Each changed copy is a mutant. The tool runs your tests against every mutant. A mutant that makes a test fail is killed. A mutant that leaves every test green survived, and shows a line your tests run but do not check.\n\nThe mutation score is killed mutants divided by all mutants. Coverage says a line ran. The mutation score says a test noticed when the line was wrong.\n\n## When to write it\n| Layer | Use | What to test |\n|---|---|---|\n| `frontend` | yes | reducers, hooks with logic, formatters, validation rules. Not components that only lay out other components |\n| `backend` | yes | domain rules and services: pricing, limits, state transitions, permission checks, money rounding |\n| `devops` | rare | a policy with real rules. No tool mutates bash or Rego, so flip one condition by hand and check that a bats or conftest test fails |\n| `data` | yes | transform and pipeline code: filters, joins in code, dedup, aggregation, date bucketing |\n\n## When not to write it\n* Unit tests are missing or red. Mutation testing measures tests you already have.\n* The code is generated, a DTO, a record, config wiring, logging or `main`. Exclude it in the config.\n* On every commit for the whole repository. A full run takes minutes to hours. Run it on the changed modules in the pull request and on everything nightly.\n* To chase a 100% score. Some mutants are equivalent: the change does not change behaviour. Mark them and move on.\n\n## Rules\n* Gate: mutation score at least 70% on the modules you changed. The tool fails the build under the gate. Never lower it to get green. `blood` has no tool yet, so it has no gate.\n* Read every surviving mutant. For each one, add a test that kills it, or write down why it is equivalent.\n* A test that kills a mutant asserts the exact value at the edge: the limit, the limit plus one, zero, the rounding cent.\n* Mutate production code only. Never mutate the tests, the test fixtures or generated code.\n* Run mutation tests on top of a green suite. A red suite makes every mutant look killed.\n* Timeouts count as killed: the mutant made an infinite loop and the test noticed.\n* Keep the unit suite fast. Mutation runs the suite once per mutant, so a 10 second suite and 2000 mutants is hours.\n* Use incremental mode where the tool has it (PIT history, Stryker `incremental`, cargo-mutants `--in-diff`) for pull requests.\n* Mutation testing is config only. It lives in the build config and runs in `test-mutation.sh`, which prints killed, survived and total, and fails when total is 0.\n\n## Tools per stack\n| Stack | Tool | Command |\n|---|---|---|\n| `java` | PIT 1.x with pitest-junit5-plugin 1.2.x, `mutationThreshold` 70 | `mvn test-compile org.pitest:pitest-maven:mutationCoverage` |\n| `kotlin` | PIT 1.x through the Gradle plugin `info.solidsoft.pitest`, `mutationThreshold` 70 | `./gradlew pitest` |\n| `scala` | Stryker4s with `thresholds.break = 70` in `stryker4s.conf` | `sbt stryker` |\n| `ts` | StrykerJS 9.x with `@stryker-mutator/vitest-runner` | `bunx stryker run` |\n| `nodejs` | StrykerJS 9.x with the `command` runner set to `node --test` | `npx stryker run` |\n| `rust` | cargo-mutants with nextest | `cargo mutants --test-tool=nextest` |\n| `go` | gremlins with `unleash.threshold.efficacy` in `.gremlins.yaml` | `gremlins unleash --config .gremlins.yaml` |\n| `python` | mutmut 3.x | `uv run mutmut run`, then `uv run mutmut export-cicd-stats` |\n| `c` | Mull (compiler plugin plus `mull-runner`) | build with `-fpass-plugin=<mull-ir-frontend for your LLVM>`, then `mull-runner build/release/tests/order_test` |\n| `cpp` | Mull with the GoogleTest binary | build with `-fpass-plugin=<mull-ir-frontend for your LLVM>`, then `mull-runner build/release/tests/order_test` |\n| `swift` | Muter with `muter.conf.yml` (`muter init` writes it) | `muter`, check the flags with `--help` |\n| `blood` | none reads Blood 0.0.26 | break the changed line by hand and run `blood test`, see [stacks/blood.md](../stacks/blood.md) |\n\nTool notes:\n* The Stryker `command` runner has no per test coverage, so it runs the whole `node --test` suite for every mutant. Keep `mutate` to the changed folders.\n* mutmut and Muter have no score gate of their own. `test-mutation.sh` reads their output and fails under 70.\n* gremlins: set the threshold in `.gremlins.yaml`. The `--threshold-efficacy` flag is reported to be ignored in 0.6.0. Check the gate fails once with a weak test before you trust it.\n* Mull ships one compiler plugin per LLVM version. Check that a Mull build exists for your Clang version before you pick the compiler.\n\n## Bad vs Good\n\n### A test that runs the line but does not check it\nBad\n```ts\ntest("shipping", () => {\n  expect(shipping(cents(10000))).toBeDefined();\n});\n```\nGood\n```ts\ntest("shipping is free from exactly 100 dollars so the banner promise holds at the threshold", () => {\n  expect(shipping(cents(9999))).toEqual(cents(990));\n  expect(shipping(cents(10000))).toEqual(cents(0));\n});\n```\n\n### Kill the boundary mutant with the boundary value\nBad\n```go\nfunc TestCanRefund(t *testing.T) {\n	if !CanRefund(day(1), day(5)) {\n		t.Fatal("want refundable")\n	}\n}\n```\nGood\n```go\nfunc TestRefundsCloseAfterThirtyDaysSoTheReturnPolicyIsEnforcedToTheDay(t *testing.T) {\n	tests := []struct {\n		name    string\n		elapsed int\n		want    bool\n	}{\n		{"same day", 0, true},\n		{"last refundable day", 30, true},\n		{"one day late", 31, false},\n	}\n	for _, tt := range tests {\n		t.Run(tt.name, func(t *testing.T) {\n			if got := CanRefund(day(1), day(1+tt.elapsed)); got != tt.want {\n				t.Fatalf("CanRefund after %d days = %v, want %v", tt.elapsed, got, tt.want)\n			}\n		})\n	}\n}\n```\n\n### PIT needs a target, a gate and the JUnit plugin\nBad\n```xml\n<plugin>\n    <groupId>org.pitest</groupId>\n    <artifactId>pitest-maven</artifactId>\n    <version>${pitest.version}</version>\n</plugin>\n```\nGood\n```xml\n<plugin>\n    <groupId>org.pitest</groupId>\n    <artifactId>pitest-maven</artifactId>\n    <version>${pitest.version}</version>\n    <dependencies>\n        <dependency>\n            <groupId>org.pitest</groupId>\n            <artifactId>pitest-junit5-plugin</artifactId>\n            <version>1.2.3</version>\n        </dependency>\n    </dependencies>\n    <configuration>\n        <targetClasses>\n            <param>shop.order.*</param>\n        </targetClasses>\n        <excludedClasses>\n            <param>shop.order.*Dto</param>\n        </excludedClasses>\n        <mutationThreshold>70</mutationThreshold>\n        <timestampedReports>false</timestampedReports>\n    </configuration>\n</plugin>\n```\n\n### Stryker mutates the code, never the tests, and breaks the build\nBad\n```json\n{\n  "mutate": ["src/**/*"],\n  "testRunner": "vitest"\n}\n```\nGood\n```json\n{\n  "testRunner": "vitest",\n  "mutate": ["src/**/*.ts", "src/**/*.tsx", "!src/**/*.test.ts", "!src/**/*.test.tsx", "!src/routeTree.gen.ts"],\n  "thresholds": { "high": 85, "low": 70, "break": 70 },\n  "reporters": ["clear-text", "progress", "html"]\n}\n```\n\n### The gate must be read from where the tool reads it\nBad\n```yaml\nunleash:\n  threshold-efficacy: 70\n```\nGood\n```yaml\nunleash:\n  threshold:\n    efficacy: 70\n```\n\n### A tool with no gate gets one in the script\nBad\n```bash\n#!/usr/bin/env bash\nuv run mutmut run || true\necho "mutation done"\n```\nGood\n```bash\n#!/usr/bin/env bash\nset -euo pipefail\nuv run mutmut run\nuv run mutmut export-cicd-stats\nstats=mutants/mutmut-cicd-stats.json\ntotal="$(jq \'.total\' "$stats")"\nkilled="$(jq \'.killed + .timeout\' "$stats")"\nsurvived="$(jq \'.survived\' "$stats")"\n[ "$total" -gt 0 ] || { echo "ERROR: 0 mutants were made" >&2; exit 1; }\nscore=$(( killed * 100 / total ))\necho "mutants: $total killed: $killed survived: $survived score: $score%"\n[ "$score" -ge 70 ] || { echo "ERROR: mutation score $score% is under 70%" >&2; exit 1; }\n```\n',Xr=`# property-based tests

## What it is
A property-based test states a rule that must hold for every input, then lets a generator throw hundreds of random inputs at it. When one input breaks the rule, the tool shrinks it to the smallest input that still fails and prints the seed, so you can replay it.

You write the rule once. The tool finds the edge cases you did not think of: the empty list, the negative number, the unicode string, the cent that gets lost.

## When to write it
| Layer | Use | What to test |
|---|---|---|
| \`frontend\` | yes | form parsers and formatters (\`parsePrice(formatPrice(x))\` gives back \`x\`), client side validation, state reducers that must never reach an invalid state |
| \`backend\` | core | money math that must add up, round trips (encode then decode, serialize then parse), idempotent operations, sort and merge rules, state machines that only move along allowed transitions |
| \`devops\` | rare | a config generator or a version comparator with real logic. Not plain YAML or HCL |
| \`data\` | core | transforms that must keep the row count or the totals, dedup that must be idempotent, a migration of the data shape that must round trip, partition keys that must be stable |

## When not to write it
* The rule is a lookup table with five rows. A table driven unit test is clearer.
* You can only write the property by copying the production formula. Use fixed literal values in a unit test instead.
* The property is "it does not throw". That is a fuzz test, see [fuzz.md](fuzz.md).
* The code is a framework or a language feature. Do not prove that \`sort\` sorts or that \`List.reverse\` reverses twice.
* The test needs a database or the network per case. A property runs hundreds of cases, so keep it a pure function test and put the database in an integration test.

## Rules
* Pick a property from this list: round trip, invariant (totals add up, count is kept), idempotent (doing it twice is the same as once), ordering (output is sorted, stable), equivalence (fast version equals the simple version), and allowed transitions.
* Name the test after the rule and why, the same as a unit test: \`splitting a bill never loses a cent so the shares always add up to the total\`.
* Generate only valid inputs with a generator built for the domain (\`Money\`, \`Order\`, \`Sku\`). Filtering out most random values with \`assume\` or \`filter\` makes the run slow and weak.
* Fix the seed in CI or print it on every failure. A failure must replay with the same seed on any laptop.
* When a property finds a bug, copy the shrunk input into a plain unit test first, fix the bug, then keep both tests.
* Keep the default case count (100 to 1000). Raise it in a nightly run, not in every build.
* No clock, network or shared state inside a property. Each case must run in microseconds.
* Assert exact values in the property. \`result != null\` holds for almost every bug.
* Property tests live with the unit tests and run in \`test-unit.sh\`.

## Tools per stack
| Stack | Tool | Command |
|---|---|---|
| \`java\` | jqwik 1.10.x (\`@Property\`, \`@ForAll\`) on JUnit 6.1.x | \`mvn test\` |
| \`kotlin\` | Kotest 6.1.x property testing (\`checkAll\`, \`Arb\`) | \`./gradlew test\` |
| \`scala\` | ScalaTest 3.2.20 with scalatestplus-scalacheck and ScalaCheck 1.18.x (\`forAll\`) | \`sbt test\` |
| \`ts\` | fast-check 4.x on Vitest 4.x | \`bunx vitest run\` |
| \`nodejs\` | fast-check 4.x on \`node:test\` | \`node --test\` |
| \`rust\` | proptest 1.x on cargo-nextest | \`cargo nextest run --release\` |
| \`go\` | rapid 1.x (\`rapid.Check\`) | \`go test ./... -rapid.checks=1000\` |
| \`python\` | Hypothesis 6.x on pytest 9.x | \`uv run pytest\` |
| \`c\` | a seeded random loop in a plain CTest executable | \`ctest --preset release\` |
| \`cpp\` | Google FuzzTest \`FUZZ_TEST\` with domains, run as a unit test | \`ctest --preset release\` |
| \`swift\` | Swift Testing \`@Test(arguments:)\` with a seeded generator | \`swift test -c release\` |
| \`blood\` | \`verify.property\` from Blood's own \`verify\` package | \`blood test\` |

jqwik 1.10.x does not state JUnit 6 support yet. Check that the test count from \`mvn test\` includes the jqwik properties. If the jqwik engine is not found, stop and tell the user.

Replay a failure: jqwik prints \`seed\` (use \`@Property(seed = "...")\`), Kotest prints the seed (use \`PropTestConfig(seed = ...)\`), fast-check prints \`seed\` and \`path\` (pass them to \`fc.assert\`), proptest writes \`proptest-regressions/\` (commit it), rapid prints \`-rapid.seed\`, Hypothesis keeps \`.hypothesis/\` and prints \`@reproduce_failure\`.

## Bad vs Good

### Copying the formula is not a property
Bad
\`\`\`java
@Property
void split(@ForAll @Positive long total, @ForAll @IntRange(min = 1, max = 50) int people) {
    var shares = Bill.split(total, people);
    assertThat(shares.getFirst()).isEqualTo(total / people + total % people);
}
\`\`\`
Good
\`\`\`java
@Property
void splittingABillNeverLosesACentSoTheSharesAlwaysAddUpToTheTotal(
        @ForAll @LongRange(min = 0, max = 10_000_000) long total,
        @ForAll @IntRange(min = 1, max = 50) int people) {
    var shares = Bill.split(total, people);
    assertThat(shares.stream().mapToLong(Long::longValue).sum()).isEqualTo(total);
    assertThat(shares.getFirst() - shares.getLast()).isBetween(0L, 1L);
}
\`\`\`

### A property must check the rule, not the type
Bad
\`\`\`python
@given(st.decimals(min_value=0, max_value=100_000, places=2))
def test_format_price(amount: Decimal) -> None:
    assert isinstance(format_price(amount), str)
\`\`\`
Good
\`\`\`python
@given(st.decimals(min_value=0, max_value=100_000, places=2))
def test_a_formatted_price_parses_back_to_the_same_amount_so_edited_carts_keep_their_totals(amount: Decimal) -> None:
    assert parse_price(format_price(amount)) == amount
\`\`\`

### Build valid inputs, do not throw most of them away
Bad
\`\`\`rust
proptest! {
    #[test]
    fn discount(total in any::<i64>(), percent in any::<i64>()) {
        prop_assume!(total >= 0 && (0..=100).contains(&percent));
        prop_assert!(discount(total, percent) <= total);
    }
}
\`\`\`
Good
\`\`\`rust
proptest! {
    #[test]
    fn a_discount_never_exceeds_the_total_so_no_order_is_ever_paid_out(
        total in 0i64..=10_000_000,
        percent in 0i64..=100,
    ) {
        let off = discount(total, percent);
        prop_assert!((0..=total).contains(&off), "discount({total}, {percent}) = {off}");
    }
}
\`\`\`

### A seed from the wall clock cannot be replayed
Bad
\`\`\`go
func TestMergeCart(t *testing.T) {
	r := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	for range 100 {
		lines := randomLines(r)
		if len(Merge(lines)) > len(lines) {
			t.Fatal("bad merge")
		}
	}
}
\`\`\`
Good
\`\`\`go
func TestMergingCartLinesKeepsTheTotalQuantityPerSkuSoNoItemIsDroppedAtCheckout(t *testing.T) {
	rapid.Check(t, func(t *rapid.T) {
		lines := rapid.SliceOf(lineGen()).Draw(t, "lines")

		merged := Merge(lines)

		if got, want := qtyBySku(merged), qtyBySku(lines); !maps.Equal(got, want) {
			t.Fatalf("quantities by sku = %v, want %v", got, want)
		}
	})
}
\`\`\`

### Do not test the language with random inputs
Bad
\`\`\`ts
test("sort works", () => {
  fc.assert(fc.property(fc.array(fc.integer()), (xs) => {
    const sorted = [...xs].sort((a, b) => a - b);
    expect(sorted.length).toBe(xs.length);
  }));
});
\`\`\`
Good
\`\`\`ts
test("applying a coupon twice gives the same total so a double click never stacks the discount", () => {
  fc.assert(fc.property(cartArb, couponArb, (cart, coupon) => {
    const once = applyCoupon(cart, coupon);
    expect(applyCoupon(once, coupon)).toEqual(once);
  }));
});
\`\`\`

### C has no library, so the seed is yours to print
Bad
\`\`\`c
int main(void) {
    srand((unsigned)time(nullptr));
    for (int i = 0; i < 1000; i++) {
        split_bill(rand() % 100000, (size_t)(rand() % 10) + 1, shares);
    }
    return 0;
}
\`\`\`
Good
\`\`\`c
static uint64_t next_random(uint64_t *state) {
    *state ^= *state << 13;
    *state ^= *state >> 7;
    *state ^= *state << 17;
    return *state;
}

static bool split_bill_never_loses_a_cent_so_shares_add_up_to_the_total(uint64_t *state) {
    int64_t total = (int64_t)(next_random(state) % 10000000);
    size_t people = (size_t)(next_random(state) % 50) + 1;
    int64_t shares[50] = {0};
    split_bill(total, people, shares);
    int64_t sum = 0;
    for (size_t i = 0; i < people; i++) {
        sum += shares[i];
    }
    return sum == total;
}

int main(void) {
    const char *env = getenv("PROPERTY_SEED");
    uint64_t seed = env ? strtoull(env, nullptr, 10) : 20260101;
    uint64_t state = seed;
    for (int run = 0; run < 1000; run++) {
        if (!split_bill_never_loses_a_cent_so_shares_add_up_to_the_total(&state)) {
            fprintf(stderr, "FAIL split_bill_never_loses_a_cent run %d PROPERTY_SEED=%llu\\n", run, (unsigned long long)seed);
            return 1;
        }
    }
    printf("split_bill_never_loses_a_cent passed 1000 runs PROPERTY_SEED=%llu\\n", (unsigned long long)seed);
    return 0;
}
\`\`\`
`,Zr='# snapshot tests\n\n## What it is\nA snapshot test saves a big output the first time it runs and compares every later run with the saved copy. The saved copy is a file in the repo that a person reviewed. When the output changes, the test fails and shows the diff, and a person decides if the change was meant.\n\nJava, Kotlin, Scala, Go, C and C++ use golden files: a plain file under the test resources and a small helper that compares and, when asked, rewrites it. The other stacks use their snapshot tool.\n\nIt answers one question: did this big output change when I did not mean it to?\n\n## When to write it\n| Layer | Use | What to test |\n|---|---|---|\n| `frontend` | yes | output too big to assert field by field and read by a person: a generated email HTML, a CSV export, the text of a long legal notice. Not whole pages |\n| `backend` | rare | a generated document (invoice PDF text, report CSV), an error catalog, the JSON of a public webhook payload |\n| `devops` | yes | rendered config: the Kubernetes manifests a script or a module renders, a generated `Containerfile`, the plan JSON of a tofu module |\n| `data` | rare | the output of a report query or a pipeline on a small fixed input, when the report is read as a whole |\n\n## When not to write it\n* The output is small. Assert the exact value instead, the test name then says what matters.\n* To pin a whole page or a whole component tree. Nobody reads a 400 line diff, it gets approved blindly. Use Testing Library queries for behaviour and a css test for the look.\n* The output has values that change every run (ids, timestamps, random order) and you cannot inject or redact them.\n* As a way to skip thinking about the expected value. If you cannot say why the snapshot is right, it is not a test.\n\n## Rules\n* Small and readable: one snapshot per test, under about 100 lines, in a text format (JSON with sorted keys, CSV, YAML, plain text). No binary blobs.\n* Deterministic: fix the clock, the ids and the seed, sort maps and sets, or redact the field with the tool (`insta` redactions, a syrupy matcher). A snapshot that changes every run is flaky.\n* Read the snapshot before you commit it. The first run writes it, a person checks it line by line.\n* Review every snapshot diff in the pull request like code. An update is a change in behaviour.\n* Update only on purpose, with the update command, never in CI. CI fails on a missing or changed snapshot.\n* Delete obsolete snapshots. The update commands that clean them up are in the table below.\n* The test name says what the output is for, so a reviewer knows what to look at in the diff.\n* Snapshots live with the unit tests, in a `__snapshots__`, `snapshots` or `testdata` folder, and run with `test-unit.sh`.\n\n## Tools per stack\n| Stack | Tool | Command |\n|---|---|---|\n| `java` | golden files in `src/test/resources/golden` with JUnit 6.1.x and AssertJ 3.x | `mvn test`, update with `mvn test -Dgolden.update=true` |\n| `kotlin` | golden files in `src/test/resources/golden` with Kotest 6.1.x | `./gradlew test`, update with `./gradlew test -Dgolden.update=true` |\n| `scala` | golden files in `src/test/resources/golden` with ScalaTest 3.2.20 | `sbt test`, update with `sbt -Dgolden.update=true test` |\n| `ts` | Vitest snapshots (`toMatchFileSnapshot`, `toMatchInlineSnapshot`) | `bunx vitest run`, update with `bunx vitest run -u` |\n| `nodejs` | `node:test` snapshot (`t.assert.snapshot`) | `node --test`, update with `node --test --test-update-snapshots` |\n| `rust` | insta 1.x with cargo-insta | `cargo insta test`, review with `cargo insta review` |\n| `go` | golden files in `testdata/` with an `-update` flag | `go test ./internal/report`, update with `go test ./internal/report -update` |\n| `python` | syrupy | `uv run pytest`, update with `uv run pytest --snapshot-update` |\n| `c` | golden files compared by the test executable | `ctest --preset release -L unit` |\n| `cpp` | golden files with GoogleTest 1.17.x | `ctest --preset release -L unit` |\n| `swift` | swift-snapshot-testing 1.x with `.dump` or `.json` strategies | `swift test`, record with the `.snapshots(record: .all)` trait |\n| `blood` | `assert` against a literal string in the test | `blood test` |\n\nThe Java, Kotlin and Scala `golden.update` property is read by your own golden file helper, it is not a tool flag. Gradle and a forked sbt do not pass `-D` to the test JVM on their own: forward it with `systemProperty` in the Gradle `test` task and with `Test / javaOptions` in sbt. insta needs its `json` and `redactions` features for the Rust sample below.\n\n## Bad vs Good\n\n### Snapshot the output a person reads, not the whole page\nBad\n```tsx\ntest("receipt", () => {\n  const { container } = render(<ReceiptPage orderId="ord_1" />);\n  expect(container).toMatchSnapshot();\n});\n```\nGood\n```ts\ntest("receipt email lists every line and the tax so the buyer can claim it back", async () => {\n  const html = renderReceiptEmail(anOrder().withLines(2).withTax("0.10").paidAt("2026-03-01T10:00:00Z").build());\n  await expect(html).toMatchFileSnapshot("./__snapshots__/receipt-email.html");\n});\n```\n\n### Redact the values that change every run\nBad\n```rust\n#[test]\nfn invoice() {\n    let invoice = Invoice::issue(&order(), Utc::now(), Uuid::new_v4());\n    insta::assert_json_snapshot!(invoice);\n}\n```\nGood\n```rust\n#[test]\nfn invoice_payload_keeps_the_fields_the_accounting_webhook_reads() {\n    let invoice = Invoice::issue(&order(), fixed_time("2026-03-01T10:00:00Z"), Uuid::new_v4());\n    insta::assert_json_snapshot!(invoice, { ".id" => "[invoice_id]" });\n}\n```\n\n### Fix the clock and sort the rows\nBad\n```python\ndef test_export(snapshot: SnapshotAssertion) -> None:\n    rows = {c.id: c for c in load_customers()}\n    assert export_csv(rows.values(), generated_at=datetime.now()) == snapshot\n```\nGood\n```python\ndef test_churn_export_keeps_the_column_order_the_finance_sheet_imports(snapshot: SnapshotAssertion) -> None:\n    customers = [a_customer("bob", churned="2026-02-10"), a_customer("ana", churned="2026-02-01")]\n\n    csv = export_csv(customers, generated_at=datetime(2026, 3, 1, tzinfo=UTC))\n\n    assert csv == snapshot\n```\n\n### Golden file with an explicit update flag\nBad\n```go\nfunc TestRender(t *testing.T) {\n	got := Render(deployment("shop", 3))\n	os.WriteFile("testdata/deployment.golden.yaml", got, 0o644)\n}\n```\nGood\n```go\nvar update = flag.Bool("update", false, "rewrite golden files")\n\nfunc TestRenderedDeploymentKeepsThreeReplicasAndLimitsSoTheClusterNeverOvercommits(t *testing.T) {\n	got := Render(deployment("shop", 3))\n\n	assertGolden(t, "deployment.golden.yaml", got)\n}\n\nfunc assertGolden(t *testing.T, name string, got []byte) {\n	t.Helper()\n	path := filepath.Join("testdata", name)\n	if *update {\n		if err := os.WriteFile(path, got, 0o644); err != nil {\n			t.Fatal(err)\n		}\n	}\n	want, err := os.ReadFile(path)\n	if err != nil {\n		t.Fatal(err)\n	}\n	if !bytes.Equal(got, want) {\n		t.Fatalf("rendered deployment differs from %s, run go test -update and review the diff\\n%s", path, got)\n	}\n}\n```\n\n### node:test snapshot of a stable value\nBad\n```ts\ntest("errors", (t) => {\n  t.assert.snapshot(buildErrorCatalog());\n  t.assert.snapshot(process.env);\n});\n```\nGood\n```ts\ntest("error catalog keeps every public code so client apps never get an unknown error", (t) => {\n  t.assert.snapshot(buildErrorCatalog().map(({ code, status }) => ({ code, status })));\n});\n```\n',Qr=`# stress tests

## What it is
A stress test sends real HTTP traffic at a running release build and measures latency, error rate and throughput as load grows. It answers two questions: how much load until it breaks, and how does it break?

There are four runs, all with the same script and different load shapes:
* Load: the expected peak for 5 to 10 minutes. It must pass the thresholds.
* Stress: ramp above the peak until a threshold fails. The number where it fails is the breaking point.
* Spike: jump from normal to 5 times normal in seconds, then back. The service must recover without a restart.
* Soak: normal load for 1 to 4 hours. Memory, connections and queue depth must stay flat.

## When to write it
| Layer | Use | What to test |
|---|---|---|
| \`frontend\` | rare | the API calls one page view makes at peak, the static asset server. Not the React render, that is a browser profile |
| \`backend\` | core | every endpoint on the hot path (search, cart, checkout), the worker throughput, connection pool and thread pool sizes, the 429 or 503 when overloaded |
| \`devops\` | yes | autoscaling triggers, ingress and gateway rate limits, the pod limits under load, a rolling deploy while traffic runs |
| \`data\` | yes | pipeline rows per second, consumer lag under a burst, a query under many concurrent readers, the batch window |

## When not to write it
* There is no number to compare with. Write the target first (\`p95 under 300ms at 200 requests per second\`), then the test.
* The code is a pure function. Measure it with the stack benchmark tool, not with HTTP load.
* The only target is production or a shared environment. Get a dedicated environment, or the owner's written approval and a time window.
* The app runs a debug build. The numbers mean nothing.

## Rules
* Every script has thresholds. k6 exits with code 99 when a threshold fails, and the build fails. A script without thresholds only prints numbers.
* Gate on p95 and p99 latency, the error rate (\`http_req_failed\`) and the \`checks\` rate. The average hides the slow tail.
* Check the body, not only the status: a 200 with an empty list is a failure.
* Use an open model (\`constant-arrival-rate\` or \`ramping-arrival-rate\`) for public APIs. A fixed number of VUs waits for slow answers and sends less load exactly when the server is slow, which hides the problem.
* Use varied data (many users, many SKUs) from a \`SharedArray\`. One hard coded ID tests the cache, not the service.
* Run against the release build, on a machine or namespace of its own, with the same pool sizes and limits as production. Warm up for one minute before the measured stage.
* Default \`BASE_URL\` to \`http://localhost:8080\`. The script refuses other hosts unless the run is approved.
* Watch the server while it runs: CPU, memory, GC, pool usage, queue depth. Write down what ran out first.
* Overload must fail fast and clean: 429 or 503 in milliseconds, no timeouts, no crash, no lost writes. Little's law says in flight work equals arrival rate times latency, so a slow dependency fills every pool.
* Write the result in \`performance.md\`: date, commit, load, p95, p99, error rate, the breaking point and what broke.
* \`test-stress.sh\` starts nothing it cannot stop, runs one scenario and fails when 0 requests were made.

## Tools per stack
k6 1.x for every stack. k6 runs TypeScript scripts as they are, with no build step. Scripts live in \`stress/\`.

| Stack | Tool | Command |
|---|---|---|
| \`java\` | k6 1.x | \`java -jar target/app.jar\`, then \`k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts\` |
| \`kotlin\` | k6 1.x | \`java -jar build/libs/app.jar\`, then \`k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts\` |
| \`scala\` | k6 1.x | \`./start-all.sh\` (release build), then \`k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts\` |
| \`ts\` | k6 1.x | \`bunx vite build\` and \`bunx vite preview\` for assets, the API from its own stack, then \`k6 run stress/page-load.ts\` |
| \`nodejs\` | k6 1.x | \`node dist/server.js\`, then \`k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts\` |
| \`rust\` | k6 1.x | \`cargo run --release\`, then \`k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts\` |
| \`go\` | k6 1.x | \`go build -o bin/app ./cmd/app\` and \`./bin/app\`, then \`k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts\` |
| \`python\` | k6 1.x | \`uv run granian --interface asgi shop.api:app\`, then \`k6 run -e BASE_URL=http://localhost:8000 stress/checkout.ts\` |
| \`c\` | k6 1.x | \`./build/release/app\`, then \`k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts\` |
| \`cpp\` | k6 1.x | \`./build/release/app\`, then \`k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts\` |
| \`swift\` | k6 1.x against the backend the app calls | \`swift run -c release\` for a Swift server, then \`k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts\` |
| \`blood\` | k6 1.x | \`./bin/app\`, then \`k6 run -e BASE_URL=http://localhost:8080 stress/checkout.ts\` |

## Bad vs Good

### No thresholds means it can never fail
Bad
\`\`\`ts
import http from "k6/http";

export const options = { vus: 100, duration: "5m" };

export default function () {
  http.get("http://localhost:8080/v1/products");
}
\`\`\`
Good
\`\`\`ts
import http from "k6/http";
import { check } from "k6";

const BASE_URL = __ENV.BASE_URL ?? "http://localhost:8080";

export const options = {
  scenarios: {
    product_search_at_peak: { executor: "constant-arrival-rate", rate: 200, timeUnit: "1s", duration: "5m", preAllocatedVUs: 50, maxVUs: 400 },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<300", "p(99)<800"],
    checks: ["rate>0.99"],
  },
};

export default function () {
  const res = http.get(\`\${BASE_URL}/v1/products?q=pen\`);
  check(res, { "search returns products so the page is never empty at peak": (r) => r.status === 200 && r.json("items.#") > 0 });
}
\`\`\`

### One hard coded ID tests the cache
Bad
\`\`\`ts
export default function () {
  http.get(\`\${BASE_URL}/v1/orders/o-1\`);
}
\`\`\`
Good
\`\`\`ts
import { SharedArray } from "k6/data";

const orders = new SharedArray("order ids", () => JSON.parse(open("./data/order-ids.json")));

export default function () {
  const id = orders[Math.floor(Math.random() * orders.length)];
  const res = http.get(\`\${BASE_URL}/v1/orders/\${id}\`);
  check(res, { "order lookup hits the database for any order so the cache does not hide a slow query": (r) => r.status === 200 });
}
\`\`\`

### Closed load hides a slow server
Bad
\`\`\`ts
export const options = { vus: 50, duration: "10m" };
\`\`\`
Good
\`\`\`ts
export const options = {
  scenarios: {
    checkout_open_model: { executor: "constant-arrival-rate", rate: 100, timeUnit: "1s", duration: "10m", preAllocatedVUs: 100, maxVUs: 1000 },
  },
  thresholds: { http_req_duration: ["p(95)<500"], dropped_iterations: ["count<10"] },
};
\`\`\`

### Find the breaking point and stop there
Bad
\`\`\`ts
export const options = {
  stages: [{ duration: "30s", target: 5000 }, { duration: "1h", target: 5000 }],
};
\`\`\`
Good
\`\`\`ts
export const options = {
  scenarios: {
    find_breaking_point: {
      executor: "ramping-arrival-rate",
      startRate: 50,
      timeUnit: "1s",
      preAllocatedVUs: 100,
      maxVUs: 2000,
      stages: [{ duration: "2m", target: 200 }, { duration: "5m", target: 1000 }, { duration: "5m", target: 2000 }],
    },
  },
  thresholds: {
    http_req_failed: [{ threshold: "rate<0.05", abortOnFail: true }],
    http_req_duration: [{ threshold: "p(99)<2000", abortOnFail: true }],
  },
};
\`\`\`

### The script guards the target and the request count
Bad
\`\`\`bash
#!/usr/bin/env bash
k6 run -e BASE_URL=https://shop.acme.io stress/checkout.ts || true
echo "stress done"
\`\`\`
Good
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
base_url="\${BASE_URL:-http://localhost:8080}"
case "$base_url" in
  http://localhost:*|http://127.0.0.1:*) ;;
  *) echo "ERROR: stress runs only against localhost, got $base_url" >&2; exit 1 ;;
esac
k6 run -e BASE_URL="$base_url" --summary-export stress/summary.json stress/checkout.ts
requests="$(jq '.metrics.http_reqs.count // 0' stress/summary.json)"
[ "$requests" -gt 0 ] || { echo "ERROR: 0 requests were sent" >&2; exit 1; }
echo "stress passed: $requests requests"
\`\`\`
`,$r=`# unit tests

## What it is
A unit test calls one public function, class or component with an input and checks the exact output. It runs in memory: no database, no network, no file system, no container. Ports the code owns (\`Clock\`, \`OrderRepository\`, \`PaymentGateway\`) are replaced with hand written fakes.

A unit test answers one question: does this rule give the right answer for this input?

## When to write it
| Layer | Use | What to test |
|---|---|---|
| \`frontend\` | core | formatters, validators, reducers, hooks with logic, view models, a component that branches on state (empty, loading, error, full) |
| \`backend\` | core | domain rules, pricing, money rounding, state machines, mappers with logic, error mapping from domain error to status code |
| \`devops\` | yes | bash functions with bats-core, a tofu module with \`tofu test\` and \`command = plan\`, every conftest policy rule with one passing and one failing input |
| \`data\` | core | transform functions of a pipeline, parsers of a row or an event, deduplication and late event rules, all on in memory rows |

## When not to write it
* The code only calls the database or an HTTP server. That is an integration test.
* The code has no logic: getters, setters, records, data classes, DTOs, constants, enums, generated code.
* The test would check the language or the framework: \`List.add\`, \`JSON.parse\`, a React prop shows up, Spring injects a bean.
* The only way to test it is to mock what you do not own (\`HttpClient\`, \`fetch\`, \`requests\`, the ORM). Put a port in front of it first, or write an integration test.
* A page that only composes components. An e2e test covers it.

## Rules
* Call the public API. Never reach into private fields or private methods.
* One behaviour per test. The name says the rule and why it matters.
* Arrange, act, assert, in three blocks. No \`if\` or loops in the body, except table driven tests.
* Assert the exact value: the exact amount, the exact error type, the exact message.
* Inject the clock, the ID generator and the random seed. A unit test never reads the wall clock.
* Write the expected value as a literal. Never recompute it with the production formula.
* Test the edges: empty, one, many, the limit, the limit plus one, missing, negative, unicode, time zones, money rounding.
* Fakes are small in memory classes with real behaviour. Count calls only when the call is the behaviour (one charge, one email).
* Each test builds its own data with a builder or factory. No shared mutable state between tests.
* Fast: each test under 100ms, the whole unit suite under 10 seconds.
* Unit tests live next to the code or in the stack unit folder and run with \`test-unit.sh\`. The script prints how many tests ran and fails at 0.

## Tools per stack
| Stack | Tool | Command |
|---|---|---|
| \`java\` | JUnit 6.1.x with AssertJ 3.x | \`mvn test\` |
| \`kotlin\` | Kotest 6.1.x runner and assertions | \`./gradlew test\` |
| \`scala\` | ScalaTest 3.2.20 | \`sbt test\` |
| \`ts\` | Vitest 4.x, Testing Library React 16.x with happy-dom | \`bunx vitest run\` |
| \`nodejs\` | \`node:test\` and \`node:assert\` | \`node --test\` |
| \`rust\` | \`#[test]\` with cargo-nextest | \`cargo nextest run --lib\` |
| \`go\` | \`testing\` with table tests, no assert library | \`go test ./...\` |
| \`python\` | pytest 9.x run through uv | \`uv run pytest tests/unit\` |
| \`c\` | CTest with plain test executables | \`ctest --preset release -L unit\` |
| \`cpp\` | GoogleTest 1.17.x through CTest | \`ctest --preset release -L unit\` |
| \`swift\` | Swift Testing (\`import Testing\`) | \`swift test\` |
| \`blood\` | \`blood test\` | \`blood test --skip-tag integration --skip-tag chaos\` |

Devops units use bats-core 1.x (\`bats test/unit\`) for bash and \`tofu test\` for OpenTofu modules.

## Bad vs Good

### Name the rule and test the edge
Bad
\`\`\`kotlin
class ShippingTest : FunSpec({
    test("shipping") {
        shipping(Money("50.00")) shouldBe Money("9.90")
    }
})
\`\`\`
Good
\`\`\`kotlin
class ShippingTest : FunSpec({
    context("orders from 100 dollars ship free so the banner promise is exact") {
        withData(
            nameFn = { (total, _) -> "total $total" },
            Money("0.00") to Money("0.00"),
            Money("99.99") to Money("9.90"),
            Money("100.00") to Money("0.00"),
        ) { (total, expected) ->
            shipping(total) shouldBe expected
        }
    }
})
\`\`\`

### Inject the clock
Bad
\`\`\`python
def test_trial() -> None:
    account = start_trial(user_id="u1")
    assert account.trial_ends > datetime.now()
\`\`\`
Good
\`\`\`python
def test_trial_lasts_fourteen_days_so_billing_starts_on_the_promised_date() -> None:
    clock = FixedClock(datetime(2026, 3, 1, 9, 0, tzinfo=UTC))

    account = start_trial(user_id="u1", clock=clock)

    assert account.trial_ends == datetime(2026, 3, 15, 9, 0, tzinfo=UTC)
\`\`\`

### Assert the exact error, not only that it failed
Bad
\`\`\`go
func TestTransfer(t *testing.T) {
	_, err := Transfer(Account{Balance: 100}, 500)
	if err == nil {
		t.Fatal("expected error")
	}
}
\`\`\`
Good
\`\`\`go
func TestTransferAboveTheBalanceIsRefusedSoAccountsNeverGoNegative(t *testing.T) {
	_, err := Transfer(Account{Balance: 100}, 500)

	var insufficient *InsufficientFundsError
	if !errors.As(err, &insufficient) || insufficient.Missing != 400 {
		t.Fatalf("err = %v, want InsufficientFundsError missing 400", err)
	}
}
\`\`\`

### Plain test executable in C
Bad
\`\`\`c
int main(void) {
    Money total = {0};
    cart_total(nullptr, 0, &total);
    printf("total %lld\\n", (long long)total.cents);
    return 0;
}
\`\`\`
Good
\`\`\`c
static int empty_cart_totals_zero_so_checkout_never_charges_an_empty_cart(void) {
    Money total = {.cents = -1};
    CartStatus status = cart_total(nullptr, 0, &total);
    return status == CART_OK && total.cents == 0 ? 0 : 1;
}

static int line_above_the_quantity_limit_is_rejected_so_stock_cannot_go_negative(void) {
    const Item items[] = {{.sku = "pen", .qty = 1001, .price_cents = 100}};
    Money total = {0};
    return cart_total(items, 1, &total) == CART_QTY_LIMIT ? 0 : 1;
}

int main(void) {
    int failed = empty_cart_totals_zero_so_checkout_never_charges_an_empty_cart()
               + line_above_the_quantity_limit_is_rejected_so_stock_cannot_go_negative();
    fprintf(stderr, "ran 2 tests, %d failed\\n", failed);
    return failed == 0 ? EXIT_SUCCESS : EXIT_FAILURE;
}
\`\`\`

### Unit test a bash function with bats
Bad
\`\`\`bash
@test "version" {
  run ./release.sh
  [ "$status" -eq 0 ]
}
\`\`\`
Good
\`\`\`bash
setup() {
  source "\${BATS_TEST_DIRNAME}/../../scripts/lib/version.sh"
}

@test "patch bump keeps major and minor so a fix release never breaks clients" {
  run next_version "2.7.3" "patch"
  [ "$status" -eq 0 ]
  [ "$output" = "2.7.4" ]
}

@test "unknown bump kind fails so a typo never publishes a wrong version" {
  run next_version "2.7.3" "huge"
  [ "$status" -eq 2 ]
  [ "$output" = "ERROR: bump kind must be major, minor or patch" ]
}
\`\`\`

### Test a component by what the user sees
Bad
\`\`\`tsx
test("CartBadge", () => {
  const { container } = render(<CartBadge count={3} />);
  expect(container.querySelector(".badge")?.className).toContain("badge--active");
});
\`\`\`
Good
\`\`\`tsx
test("badge caps the count at 99 plus so a big cart never breaks the header", () => {
  render(<CartBadge count={250} />);
  expect(screen.getByRole("status", { name: "Items in cart" })).toHaveTextContent("99+");
});
\`\`\`
`,ei='---\nname: tests-skill\ndescription: Test rules for every layer, test type and stack. Picks the layer (frontend, backend, devops, data), the test types (unit, integration, e2e, contract, property-based, snapshot, css, fuzz, stress, chaos, mutation) and the stack (java, scala, kotlin, ts, nodejs, rust, go, python, c, cpp, swift, blood), then writes tests that prove real logic and never test the language or the framework. Use when the user asks to write, add, plan, review or fix tests, names a test type such as "unit test", "integration test", "e2e", "contract test", "property based", "snapshot", "css test", "fuzz", "stress test", "chaos test" or "mutation test", or says "tests skill", "tests-skill" or "test skill".\nallowed-tools: [Bash, Read, Write, Edit, AskUserQuestion]\n---\n\n## How to pick\nEvery test has three coordinates. Find all three before writing a test.\n\n1. Layer: the part of the system the code under test lives in. `frontend`, `backend`, `devops` or `data`.\n2. Type: the question the test answers. `unit`, `integration`, `e2e`, `contract`, `property-based`, `snapshot`, `css`, `fuzz`, `stress`, `chaos` or `mutation`.\n3. Stack: the language and its tools. `java`, `scala`, `kotlin`, `ts`, `nodejs`, `rust`, `go`, `python`, `c`, `cpp`, `swift` or `blood`. The names and aliases are the same as in `stacks-skill`: `typescript`, `react`, `bun` mean `ts`. `node`, `express` mean `nodejs`. `golang` means `go`. `py` means `python`. `kt` means `kotlin`. `rs` means `rust`. `c++`, `cxx` mean `cpp`. `ios`, `swiftui` mean `swift`. `blood-lang`, `bloodlang` mean `blood`.\n\n* Read the stack from the build files when the project exists (`pom.xml`, `build.sbt`, `build.gradle.kts`, `package.json`, `Cargo.toml`, `go.mod`, `pyproject.toml`, `CMakeLists.txt`, `Package.swift`, `package.blood`). Ask only when the code does not tell you.\n* When the user asks for "tests" with no type, pick the types from the matrix below for the layer, cheapest first.\n* If the layer, the type or the stack is unclear, ask the user with AskUserQuestion and show the options. Never guess.\n* Use the test tools listed in the stack file. Do not add a test library outside that list unless the user asks.\n* Prefer the faster Rust based tool when one does the job: `uv` over `pip`, `ty` over `mypy`, `ruff` over `flake8` and `pylint`, `oxlint` over `ESLint`, `cargo-nextest` over the plain `cargo test` runner.\n* If a version listed in a stack file is not available, stop and tell the user, then use the latest stable version only after the user agrees.\n\n## Progressive disclosure\nRead this file first, then [principles.md](principles.md) for the bad vs good code of every principle, do and don\'t below. Then read only the layer, type and stack files that match the work. Do not load the others.\n\n### Layers\n| Layer | Load when the code under test is | File |\n|---|---|---|\n| `frontend` | a web, mobile or desktop UI, components, client state, styles | [layers/frontend.md](layers/frontend.md) |\n| `backend` | a REST API, a service, domain logic, a worker, a CLI | [layers/backend.md](layers/backend.md) |\n| `devops` | infrastructure as code, containers, pipelines, scripts, deploys, Kubernetes | [layers/devops.md](layers/devops.md) |\n| `data` | schemas, migrations, queries, ETL and streaming pipelines, data quality | [layers/data.md](layers/data.md) |\n\n### Types\n| Type | Question it answers | File |\n|---|---|---|\n| `unit` | Does this rule give the right answer for this input? | [types/unit.md](types/unit.md) |\n| `integration` | Does my code work with the real database, queue or HTTP server it talks to? | [types/integration.md](types/integration.md) |\n| `e2e` | Can a user finish this journey through the whole running system? | [types/e2e.md](types/e2e.md) |\n| `contract` | Do the provider and its consumers still agree on the wire format? | [types/contract.md](types/contract.md) |\n| `property-based` | Does this rule hold for every input, not only the ones I thought of? | [types/property-based.md](types/property-based.md) |\n| `snapshot` | Did this big output change when I did not mean it to? | [types/snapshot.md](types/snapshot.md) |\n| `css` | Does the page still look right at every size, theme and state? | [types/css.md](types/css.md) |\n| `fuzz` | Can any input crash, hang or corrupt this parser or decoder? | [types/fuzz.md](types/fuzz.md) |\n| `stress` | How much load until it breaks, and how does it break? | [types/stress.md](types/stress.md) |\n| `chaos` | What happens when a dependency is slow, down or wrong? | [types/chaos.md](types/chaos.md) |\n| `mutation` | Would my tests notice if the code was wrong? | [types/mutation.md](types/mutation.md) |\n\n### Stacks\n| Stack | File |\n|---|---|\n| `java` | [stacks/java.md](stacks/java.md) |\n| `scala` | [stacks/scala.md](stacks/scala.md) |\n| `kotlin` | [stacks/kotlin.md](stacks/kotlin.md) |\n| `ts` | [stacks/ts.md](stacks/ts.md) |\n| `nodejs` | [stacks/nodejs.md](stacks/nodejs.md) |\n| `rust` | [stacks/rust.md](stacks/rust.md) |\n| `go` | [stacks/go.md](stacks/go.md) |\n| `python` | [stacks/python.md](stacks/python.md) |\n| `c` | [stacks/c.md](stacks/c.md) |\n| `cpp` | [stacks/cpp.md](stacks/cpp.md) |\n| `swift` | [stacks/swift.md](stacks/swift.md) |\n| `blood` | [stacks/blood.md](stacks/blood.md) |\n\nEach stack file has the test tools and versions, the tool for every test type, how to run each type, what not to test in that language and bad vs good test samples. Write tests that look like the good samples.\n\n## Layer and type matrix\n`core` means every project in that layer needs it. `yes` means add it when the code has that risk. `rare` means only with a clear reason. `no` means do not write it.\n\n| Type | frontend | backend | devops | data |\n|---|---|---|---|---|\n| `unit` | core | core | yes | core |\n| `integration` | yes | core | yes | core |\n| `e2e` | core | yes | yes | yes |\n| `contract` | yes | core | no | yes |\n| `property-based` | yes | core | rare | core |\n| `snapshot` | yes | rare | yes | rare |\n| `css` | core | no | no | no |\n| `fuzz` | rare | yes | rare | yes |\n| `stress` | rare | core | yes | yes |\n| `chaos` | yes | yes | core | yes |\n| `mutation` | yes | yes | rare | yes |\n\n## Test principles\n* Test behaviour, not implementation: call the public API of the module and check what comes out. A refactor that keeps the behaviour must keep every test green.\n* A test must be able to fail: before you trust a new test, break the line it covers and watch it go red. A test that stays green when the logic is wrong is worse than no test.\n* Name the rule, not the method: the test name says what the business needs and why (`order over 100 gets free shipping so carts above the threshold never pay twice`), never `testCalculate` or `test1`.\n* One reason to fail: one behaviour per test. Several asserts are fine when they check the same outcome.\n* Arrange, act, assert: three visible blocks. No logic, loops or ifs in the test body, except table driven and property-based tests.\n* Deterministic: inject the clock, the ID generator and the random seed. No `sleep`, no wall clock, no dependence on test order, no shared mutable state between tests.\n* The cheapest test that can catch the bug: a rule goes in a unit test, a SQL query goes in an integration test against the real database, a user journey goes in an e2e test. Many unit tests, fewer integration tests, few e2e tests.\n* Real dependencies for what you own, fakes for what you do not: run your own Postgres, Kafka or Redis in a container. Fake third party APIs at the HTTP level with a local stub server.\n* Hermetic: each test creates the data it needs and leaves nothing behind. Tests run in parallel and in any order.\n* Containers stop when the tests end: the test script that starts a container stops it in a `trap \'...\' EXIT` set right after the start, so it stops on pass, fail and Ctrl-C. Never start a test container with `--restart always` or `unless-stopped` and leave it running. After the run, `podman ps` shows no test container.\n* Exact asserts: assert the exact value, the exact error type and the exact status. `isNotNull()`, `toBeTruthy()` and `assert result` prove almost nothing.\n* Small, named test data: build data with a builder or a factory function that sets only the fields that matter for the test.\n* A bug fix starts with a failing test that reproduces the bug, then the fix turns it green.\n* Flaky is broken: a test that fails sometimes is a bug. Find the cause and fix it, or delete the test. Never add retries to get green.\n* Coverage is a signal, not a goal: low coverage shows what is untested. High coverage does not show that anything is tested well. Use mutation testing for that.\n* Vacuously true is false: a run that executed 0 tests did not pass. Every test script prints how many tests ran and fails when it is 0.\n\n## Do\n* Test the edges, not only the happy path: empty, one, many, the limit, the limit plus one, null or missing, negative, unicode, time zones and money rounding.\n* Test the code you wrote at the boundary: your SQL against the real database, your HTTP handler through a real HTTP call, your serializer config with the real JSON.\n* Test that errors come out right: the error type, the status code and the message the caller sees.\n* Use hand written fakes for the ports you own (`OrderRepository`, `Clock`, `PaymentGateway`). A fake is a small class with real behaviour in memory.\n* Keep test code to the same standard as production code: typed, modular, no duplication, no comments.\n* Give each test type its own script (`test-unit.sh`, `test-integration.sh`, `test-e2e.sh`), all called by `test-all.sh`.\n* Gate line and branch coverage on every build, see Coverage below.\n* Gate cyclomatic complexity on every build, see Cyclomatic complexity below.\n* Write property-based tests for invariants: round trips, totals that must add up, orderings, idempotency.\n* Keep unit tests fast: the whole unit suite under 10 seconds, each test under 100ms, no containers and no network in a unit test.\n\n## Don\'t\n* Don\'t test the language or its standard library: no tests for `java.util`, `List.add`, Kotlin `data class` `equals`, Scala collections, JavaScript `Array.map`, `JSON.parse`, Rust `Vec` or `Option`, Go `strings` or `sort`, Python `dict` or `dataclass`, C `strlen`, C++ `std::vector`, Swift `Codable` defaults.\n* Don\'t test the framework: no tests that Hibernate saves an entity, that Spring injects a bean, that Jackson maps a field, that React renders a prop, that Express routes a path, that serde derives work, that Tokio runs a task, that SwiftUI shows a `Text`, or that Postgres enforces a `NOT NULL` you did not write.\n* Don\'t test trivial code: getters, setters, records, data classes, constructors, generated code, constants and enums with no logic.\n* Don\'t mock what you don\'t own: no mocks of `HttpClient`, `ResultSet`, `fetch`, `requests` or the ORM. Wrap it behind a port you own and fake the port, or run the real thing.\n* Don\'t mock the class under test, value objects or data. Build them for real.\n* Don\'t verify call counts on fakes unless the call itself is the behaviour (an email sent once, a payment charged once).\n* Don\'t test private methods. Test them through the public API, or move them to their own module when they deserve their own tests.\n* Don\'t use `sleep` to wait. Wait for the condition with a timeout.\n* Don\'t swap the real database for an in-memory one (H2 for Postgres, SQLite for MySQL). It tests a different SQL dialect.\n* Don\'t write a test with no assert, and don\'t catch an exception in a test to make it pass.\n* Don\'t skip or disable a test to get a green build. A skipped test needs an issue link and an owner.\n* Don\'t copy the production formula into the test to compute the expected value. Write the expected value as a literal.\n* Don\'t snapshot everything. A snapshot nobody reads gets approved blindly.\n* Don\'t call real third party services, shared environments or production from a test.\n* Don\'t run stress or chaos tests against production or a shared environment without the owner\'s approval.\n* Don\'t chase 100% coverage with tests that assert nothing.\n\n## Coverage\nEvery stack except `blood` measures line and branch coverage on every build, in every layer. Coverage shows what is untested, it does not show what is tested well.\n\n* Gate: line coverage at least 80% and branch coverage at least 70%. Below the gate the build fails, the same as a failing test.\n* Measure the code you wrote: leave out generated code, `main` and bootstrap, migrations and records or DTOs with no logic. Write each exclusion in the coverage config with the reason in the commit message.\n* Never lower the gate to get a green build. Add the missing tests, or tell the user why the code cannot be tested.\n* Line and branch are two separate gates. When a tool prints only one combined number, the coverage script reads the JSON or summary output and checks both.\n* `test-coverage.sh` runs the coverage, prints the line and branch numbers and fails under the gate.\n* Mutation score gate: at least 70% of mutants killed on the core modules, run before a release or on a schedule by `test-mutation.sh`. See [types/mutation.md](types/mutation.md).\n\n| Stack | Tool | How |\n|---|---|---|\n| `java` | JaCoCo 0.8.x | `mvn verify` with a `jacoco:check` rule: `LINE` 0.80 and `BRANCH` 0.70 |\n| `kotlin` | Kover 0.9.x | `./gradlew koverVerify` with bounds `LINE` 80 and `BRANCH` 70 |\n| `scala` | sbt-scoverage 2.x | `sbt coverage test coverageReport` with `coverageMinimumStmtTotal := 80` and `coverageMinimumBranchTotal := 70` |\n| `ts` | Vitest 4.x with `@vitest/coverage-v8` | `bunx vitest run --coverage` with thresholds `lines: 80` and `branches: 70`. Bun stays the package manager. `bun test --coverage` has no branch coverage, so ts tests run on Vitest |\n| `nodejs` | `node:test` built in coverage | `node --test --experimental-test-coverage --test-coverage-lines=80 --test-coverage-branches=70` |\n| `rust` | cargo-llvm-cov with cargo-nextest | `cargo +nightly llvm-cov nextest --branch --fail-under-lines 80 --json --summary-only`, then the script reads `branches.percent` and fails under 70. Branch coverage needs nightly, the build and the app stay on stable |\n| `go` | `go test -coverprofile` and gobco | lines from `go tool cover -func`, branches from the `gobco` summary. The script checks 80 and 70 |\n| `python` | coverage.py 7.x with pytest-cov | `uv run pytest --cov --cov-branch`, then `uv run coverage json`. The script checks lines 80 and branches 70 from the JSON |\n| `c` | gcovr 8.x | build with `--coverage`, run CTest, then `gcovr --fail-under-line 80 --fail-under-branch 70` |\n| `cpp` | gcovr 8.x | build with `--coverage`, run CTest, then `gcovr --fail-under-line 80 --fail-under-branch 70` |\n| `swift` | llvm-cov from the toolchain | `swift test --enable-code-coverage`, then `llvm-cov report`. Swift reports branch coverage as 0, so region coverage at 70% is the branch gate and lines at 80% |\n| `blood` | none in Blood 0.0.26 | no coverage gate. Tell the user, and use the three checks in [stacks/blood.md](stacks/blood.md) in its place |\n\n| Layer | What coverage means there |\n|---|---|\n| `frontend` | the stack tool over components, hooks, state and view models. Pages that only compose components are covered by e2e tests, not unit coverage |\n| `backend` | the stack tool over handlers, services, domain and repositories |\n| `data` | the stack tool over pipeline and transform code. SQL has no line coverage: every query, view, function, constraint and migration (up and down) you wrote has an integration test on the real database |\n| `devops` | bash scripts get bats tests and line coverage with kcov. No tool gives branch coverage for bash, so every `if` and `case` arm has a bats test. Infrastructure has no line coverage: every module has a `tofu test` and every policy rule has a conftest test with one passing and one failing input |\n\n## Cyclomatic complexity\nCyclomatic complexity counts the paths through a function. More paths need more tests and hide more bugs.\n\n* Target: 10 or less per function. Gate: the build fails above 15.\n* Test code has the same gate. A test with branches is a test that needs its own test.\n* Fix a function over the gate by splitting it into named steps, replacing nested `if` with early returns, or replacing a long `switch` with a lookup table. Never raise the gate and never add an ignore.\n* `test-complexity.sh` runs the tool, prints the top 10 functions by complexity and fails above the gate.\n\n| Stack | Tool | How |\n|---|---|---|\n| `python` | ruff (Rust) | `uv run ruff check --select C901` with `lint.mccabe.max-complexity = 15` |\n| `ts` | oxlint (Rust) | `bunx oxlint -c .oxlintrc.json` with `"complexity": ["error", { "max": 15 }]` in the config |\n| `nodejs` | oxlint (Rust) | `npx oxlint -c .oxlintrc.json` with `"complexity": ["error", { "max": 15 }]` in the config |\n| `java`, `kotlin`, `go`, `rust`, `c`, `cpp`, `swift` | arborist-cli 0.2.x (Rust, binary `arborist`) | the command below prints every function over the gate, and the script fails when it prints anything |\n| `blood` | `blood map --hotspots` | the script in [stacks/blood.md](stacks/blood.md) reads its JSON and fails above 15. arborist does not read Blood |\n| `scala` | lizard | `uvx lizard -C 15 -w src/main/scala`. No Rust based tool reads Scala |\n\nThe arborist gate. Its `--threshold` flag gates cognitive complexity, not cyclomatic, so read the JSON instead:\n```bash\narborist src --gitignore --format json \\\n  | jq -r \'.[] | .path as $p | .functions[] | select(.cyclomatic > 15) | "\\($p):\\(.start_line) \\(.name) \\(.cyclomatic)"\' > over.txt\n[ ! -s over.txt ] || { cat over.txt; echo "ERROR: functions over cyclomatic 15" >&2; exit 1; }\n```\n\n| Layer | What complexity means there |\n|---|---|\n| `frontend` | the stack tool over components, hooks and state. A component over the gate is split into smaller components |\n| `backend` | the stack tool over every function and method |\n| `data` | the stack tool over pipeline code. SQL is linted with sqruff (Rust), and one query answers one question |\n| `devops` | no cyclomatic tool reads bash or HCL. shellcheck and tflint run on every build, bash functions stay under 40 lines with at most 2 levels of nesting |\n\n## Where the tests live\nEach stack file gives the exact folders and commands. The shared rule:\n\n| Type | Lives in | Runs with |\n|---|---|---|\n| `unit` | next to the code or in the stack\'s unit test folder | `test-unit.sh` |\n| `integration` | its own folder or name pattern, such as `*IT`, `tests/integration` | `test-integration.sh` |\n| `e2e` | `e2e/` at the root of the app | `test-e2e.sh` |\n| `contract` | `contract/` next to `openapi.yml` | `test-contract.sh` |\n| `property-based` | with the unit tests | `test-unit.sh` |\n| `snapshot` | with the unit tests, snapshots in a `__snapshots__` or `snapshots` folder | `test-unit.sh` |\n| `css` | `e2e/visual/` | `test-css.sh` |\n| `fuzz` | `fuzz/` | `test-fuzz.sh` |\n| `stress` | `stress/` | `test-stress.sh` |\n| `chaos` | `chaos/` | `test-chaos.sh` |\n| `mutation` | config only | `test-mutation.sh` |\n\n## Done\n* The new tests fail when the logic they cover is broken. Check it by breaking the line, or by running mutation testing on the module.\n* The whole suite passes, and the output shows how many tests ran per type. 0 tests is a failure.\n* No test was skipped, disabled or retried to get green. If one was, say so.\n* Tell the user which types were added, which were left out and why.\n',ti=`# principles, dos and don'ts

Every rule from \`SKILL.md\` with the wrong test and the right test. The samples rotate across the stacks, because every rule applies to every stack.

## Principles

### P1. Test behaviour, not implementation
Bad
\`\`\`java
@Test
void placeOrder() {
    service.place(order);
    verify(repository).save(any());
    verify(pricing).total(order);
}
\`\`\`
Good
\`\`\`java
@Test
void placedOrderIsStoredWithTheDiscountedTotalSoInvoicesMatchTheCheckout() {
    var placed = service.place(anOrder().withItem("book", "50.00").withCoupon("TEN").build());
    assertThat(orders.find(placed.id()).total()).isEqualByComparingTo("45.00");
}
\`\`\`

### P2. A test must be able to fail
Bad
\`\`\`ts
test("discount", () => {
  const pricing = { discount: vi.fn().mockReturnValue(10) };
  expect(pricing.discount(100)).toBe(10);
});
\`\`\`
Good
\`\`\`ts
test("gold customers get 10 percent off so the loyalty promise holds", () => {
  expect(discount({ tier: "gold", total: 100 })).toBe(10);
});
\`\`\`

### P3. Name the rule, not the method
Bad
\`\`\`kotlin
class FeeTest : FunSpec({
    test("test1") {
        fee(Money("100.00")) shouldBe Money("0.00")
    }
})
\`\`\`
Good
\`\`\`kotlin
class FeeTest : FunSpec({
    test("orders of 100 or more ship free so big carts are never charged shipping") {
        fee(Money("100.00")) shouldBe Money("0.00")
    }
})
\`\`\`

### P4. One reason to fail
Bad
\`\`\`python
def test_user() -> None:
    user = register("ana@shop.io", "s3cret!pw")
    assert user.email == "ana@shop.io"
    assert login("ana@shop.io", "s3cret!pw").ok
    assert reset_password(user.id).sent
\`\`\`
Good
\`\`\`python
def test_registered_user_can_log_in_with_the_password_they_chose() -> None:
    register("ana@shop.io", "s3cret!pw")
    assert login("ana@shop.io", "s3cret!pw").ok


def test_password_reset_sends_one_email_so_users_can_recover_access() -> None:
    user = register("ana@shop.io", "s3cret!pw")
    assert reset_password(user.id).sent
\`\`\`

### P5. Arrange, act, assert
Bad
\`\`\`go
func TestCart(t *testing.T) {
	c := NewCart()
	if c.Add(Item{SKU: "a", Qty: 2}) != nil || c.Total() != 0 {
		for _, i := range c.Items() {
			if i.Qty > 1 {
				t.Fatal("bad")
			}
		}
	}
}
\`\`\`
Good
\`\`\`go
func TestAddingTheSameSkuTwiceMergesQuantitiesSoTheCartShowsOneLine(t *testing.T) {
	cart := NewCart()

	cart.Add(Item{SKU: "a", Qty: 2})
	cart.Add(Item{SKU: "a", Qty: 1})

	if got := cart.Items(); len(got) != 1 || got[0].Qty != 3 {
		t.Fatalf("items = %v, want one line with qty 3", got)
	}
}
\`\`\`

### P6. Deterministic: inject the clock, the IDs and the seed
Bad
\`\`\`rust
#[test]
fn token_expires() {
    let token = Token::issue(Utc::now());
    std::thread::sleep(Duration::from_secs(61));
    assert!(token.is_expired(Utc::now()));
}
\`\`\`
Good
\`\`\`rust
#[test]
fn token_expires_after_sixty_seconds_so_stolen_tokens_stop_working() {
    let issued = Utc.with_ymd_and_hms(2026, 1, 1, 12, 0, 0).unwrap();
    let token = Token::issue(issued);
    assert!(token.is_expired(issued + Duration::from_secs(61)));
}
\`\`\`

### P7. The cheapest test that can catch the bug
Bad
\`\`\`ts
test("discount math", async ({ page }) => {
  await page.goto("/cart");
  await page.getByLabel("Coupon").fill("TEN");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByTestId("total")).toHaveText("$45.00");
});
\`\`\`
Good
\`\`\`ts
test("coupon TEN takes 10 percent off the subtotal so the advertised deal is honoured", () => {
  expect(applyCoupon(cents(5000), "TEN")).toEqual(cents(4500));
});
\`\`\`

### P8. Real dependencies for what you own
Bad
\`\`\`java
@DataJdbcTest
@AutoConfigureTestDatabase(replace = Replace.ANY)
class OrderRepositoryTest {
}
\`\`\`
Good
\`\`\`java
@DataJdbcTest
@Testcontainers
@AutoConfigureTestDatabase(replace = Replace.NONE)
class OrderRepositoryIT {
    @Container
    @ServiceConnection
    static PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:18");
}
\`\`\`

### P9. Hermetic: each test owns its data
Bad
\`\`\`python
CART = Cart()


def test_add() -> None:
    CART.add("book")
    assert CART.size() == 1


def test_remove() -> None:
    CART.remove("book")
    assert CART.size() == 0
\`\`\`
Good
\`\`\`python
def test_removing_the_only_item_leaves_an_empty_cart_so_checkout_is_blocked() -> None:
    cart = Cart()
    cart.add("book")

    cart.remove("book")

    assert cart.size() == 0
\`\`\`

### P10. Exact asserts
Bad
\`\`\`scala
"withdraw" should "work" in {
  val result = account.withdraw(Money(500))
  result should not be null
  result.isLeft shouldBe true
}
\`\`\`
Good
\`\`\`scala
"withdraw" should "refuse more than the balance so accounts never go negative" in {
  val account = Account(balance = Money(100))
  account.withdraw(Money(500)) shouldBe Left(InsufficientFunds(missing = Money(400)))
}
\`\`\`

### P11. Small, named test data
Bad
\`\`\`kotlin
val order = Order(
    id = "o-1", customerId = "c-1", items = listOf(Item("a", 1, Money("10.00"))),
    address = Address("Main St", "1", "Porto Alegre", "RS", "90000-000", "BR"),
    status = Status.NEW, createdAt = Instant.parse("2026-01-01T00:00:00Z"), coupon = null,
)
\`\`\`
Good
\`\`\`kotlin
val order = anOrder().withCountry("BR").build()
\`\`\`

### P12. A bug fix starts with a failing test
Bad
\`\`\`go
func splitBill(total Cents, people int) []Cents {
	share := total / Cents(people)
	shares := make([]Cents, people)
	for i := range shares {
		shares[i] = share
	}
	shares[0] += total - share*Cents(people)
	return shares
}
\`\`\`
Good
\`\`\`go
func TestSplittingOneDollarThreeWaysKeepsEveryCentSoTheBillAlwaysAddsUp(t *testing.T) {
	shares := splitBill(100, 3)

	if sum(shares) != 100 {
		t.Fatalf("shares %v add up to %d, want 100", shares, sum(shares))
	}
}
\`\`\`

### P13. Flaky is broken
Bad
\`\`\`ts
test.describe.configure({ retries: 3 });

test("toast shows", async ({ page }) => {
  await page.getByRole("button", { name: "Save" }).click();
  await page.waitForTimeout(2000);
  expect(await page.locator(".toast").isVisible()).toBe(true);
});
\`\`\`
Good
\`\`\`ts
test("saving shows a confirmation so the user knows the change was kept", async ({ page }) => {
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("status")).toHaveText("Profile saved");
});
\`\`\`

### P14. Coverage is a signal, not a goal
Bad
\`\`\`java
@Test
void coverInvoice() {
    new InvoiceService(clock, repository).generate(anOrder().build());
}
\`\`\`
Good
\`\`\`java
@Test
void invoiceDueDateIsThirtyDaysAfterIssueSoLateFeesStartOnTheRightDay() {
    var invoice = new InvoiceService(fixedClock("2026-01-01"), repository).generate(anOrder().build());
    assertThat(invoice.dueDate()).isEqualTo(LocalDate.parse("2026-01-31"));
}
\`\`\`

### P15. Vacuously true is false
Bad
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
uv run pytest tests/unit || true
echo "all tests passed"
\`\`\`
Good
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
ran="$(uv run pytest tests/unit -q | tail -1 | grep -oE '^[0-9]+ passed' | cut -d' ' -f1)"
[ "\${ran:-0}" -gt 0 ] || { echo "ERROR: 0 unit tests ran" >&2; exit 1; }
echo "unit tests passed: $ran"
\`\`\`

## Do

### D1. Test the edges, not only the happy path
Bad
\`\`\`go
func TestShipping(t *testing.T) {
	if got := shipping(Cents(5000)); got != 990 {
		t.Fatalf("got %d", got)
	}
}
\`\`\`
Good
\`\`\`go
func TestShippingIsFreeFromOneHundredDollarsSoTheThresholdOnTheBannerIsExact(t *testing.T) {
	tests := []struct {
		name  string
		total Cents
		want  Cents
	}{
		{"empty cart", 0, 0},
		{"one cent below threshold", 9999, 990},
		{"exactly the threshold", 10000, 0},
		{"above the threshold", 10001, 0},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := shipping(tt.total); got != tt.want {
				t.Fatalf("shipping(%d) = %d, want %d", tt.total, got, tt.want)
			}
		})
	}
}
\`\`\`

### D2. Test the code you wrote at the boundary
Bad
\`\`\`python
def test_find_overdue(mocker: MockerFixture) -> None:
    mocker.patch.object(Session, "execute", return_value=[INVOICE])
    assert find_overdue(today=date(2026, 2, 1)) == [INVOICE]
\`\`\`
Good
\`\`\`python
def test_find_overdue_skips_paid_invoices_so_paid_customers_get_no_reminder(db: Connection) -> None:
    insert_invoice(db, id="paid", due=date(2026, 1, 1), paid=True)
    insert_invoice(db, id="late", due=date(2026, 1, 1), paid=False)

    assert [i.id for i in find_overdue(db, today=date(2026, 2, 1))] == ["late"]
\`\`\`

### D3. Test that errors come out right
Bad
\`\`\`rust
#[tokio::test]
async fn missing_order() {
    assert!(service.find(OrderId::new("nope")).await.is_err());
}
\`\`\`
Good
\`\`\`rust
#[tokio::test]
async fn missing_order_is_not_found_so_the_api_answers_404_not_500() {
    let err = service.find(OrderId::new("nope")).await.unwrap_err();
    assert!(matches!(err, OrderError::NotFound(id) if id.as_str() == "nope"));
}
\`\`\`

### D4. Hand written fakes for the ports you own
Bad
\`\`\`swift
@Test func sendsReceipt() async throws {
    let mailer = MockMailer()
    mailer.stub("send", returning: ())
    try await Checkout(mailer: mailer).pay(cart)
    #expect(mailer.calls("send") == 1)
}
\`\`\`
Good
\`\`\`swift
final class InMemoryMailer: Mailer {
    private(set) var sent: [Email] = []
    func send(_ email: Email) async throws { sent.append(email) }
}

@Test func paidCartSendsOneReceiptToTheBuyerSoTheyHaveProofOfPayment() async throws {
    let mailer = InMemoryMailer()
    try await Checkout(mailer: mailer).pay(.sample(buyer: "ana@shop.io"))
    #expect(mailer.sent.map(\\.to) == ["ana@shop.io"])
}
\`\`\`

### D5. Test code meets the production bar
Bad
\`\`\`ts
test("a", async () => {
  const r = await fetch("http://localhost:3000/v1/orders", { method: "POST", body: JSON.stringify({ sku: "a", qty: 1 }), headers: { "content-type": "application/json" } });
  expect(r.status).toBe(201);
});
test("b", async () => {
  const r = await fetch("http://localhost:3000/v1/orders", { method: "POST", body: JSON.stringify({ sku: "a", qty: 0 }), headers: { "content-type": "application/json" } });
  expect(r.status).toBe(400);
});
\`\`\`
Good
\`\`\`ts
const postOrder = (body: OrderRequest) => api.post("/v1/orders", body);

test("a valid order is created so the buyer gets an order id", async () => {
  expect((await postOrder({ sku: "a", qty: 1 })).status).toBe(201);
});

test("zero quantity is rejected so empty orders never reach the warehouse", async () => {
  expect((await postOrder({ sku: "a", qty: 0 })).status).toBe(400);
});
\`\`\`

### D6. One script per test type
Bad
\`\`\`bash
#!/usr/bin/env bash
mvn verify -DskipITs
\`\`\`
Good
\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "\${BASH_SOURCE[0]}")"
./test-unit.sh
./test-integration.sh
./test-contract.sh
./test-coverage.sh
./test-complexity.sh
\`\`\`

### D7. Gate line and branch coverage
Bad
\`\`\`bash
cargo llvm-cov --html
\`\`\`
Good
\`\`\`bash
cargo +nightly llvm-cov nextest --branch --fail-under-lines 80 --json --summary-only > coverage.json
branches="$(jq '.data[0].totals.branches.percent' coverage.json)"
awk -v b="$branches" 'BEGIN { exit (b >= 70) ? 0 : 1 }' || { echo "ERROR: branch coverage $branches% is under 70%" >&2; exit 1; }
\`\`\`

### D8. Gate cyclomatic complexity
Bad
\`\`\`python
def ship(order: Order) -> Status:
    if order.paid:
        if order.items:
            if order.address:
                if order.address.country in SUPPORTED:
                    if not order.hold:
                        return Status.SHIPPED
    return Status.BLOCKED
\`\`\`
Good
\`\`\`python
def ship(order: Order) -> Status:
    return Status.SHIPPED if can_ship(order) else Status.BLOCKED


def can_ship(order: Order) -> bool:
    return all([order.paid, bool(order.items), has_supported_address(order), not order.hold])
\`\`\`

### D9. Property-based tests for invariants
Bad
\`\`\`scala
"encode and decode" should "round trip" in {
  decode(encode("hello")) shouldBe "hello"
}
\`\`\`
Good
\`\`\`scala
"encode then decode" should "give back any string so no message is ever corrupted" in {
  forAll { (text: String) =>
    decode(encode(text)) shouldBe text
  }
}
\`\`\`

### D10. Keep unit tests fast
Bad
\`\`\`ts
test("total", async () => {
  const db = await startPostgres();
  const cart = await new CartService(db).create();
  expect(cart.total()).toBe(0);
});
\`\`\`
Good
\`\`\`ts
test("a new cart totals zero so checkout cannot charge an empty cart", () => {
  expect(new Cart().total()).toEqual(cents(0));
});
\`\`\`

## Don't

### N1. Don't test the language or its standard library
Bad
\`\`\`java
@Test
void listOfKeepsOrder() {
    assertThat(List.of(1, 2, 3)).containsExactly(1, 2, 3);
    assertThat(Optional.empty()).isEmpty();
}
\`\`\`
Good
\`\`\`java
@Test
void lineItemsKeepTheOrderTheBuyerAddedThemSoTheReceiptMatchesTheCart() {
    var cart = new Cart().add("pen").add("book").add("ink");
    assertThat(cart.receipt().lines()).extracting(Line::sku).containsExactly("pen", "book", "ink");
}
\`\`\`

### N2. Don't test the framework
Bad
\`\`\`java
@Test
void hibernateSavesCustomer() {
    entityManager.persist(new CustomerEntity("ana"));
    assertThat(entityManager.find(CustomerEntity.class, "ana")).isNotNull();
}
\`\`\`
Good
\`\`\`java
@Test
void customersWithNoOrdersInAYearAreInactiveSoMarketingStopsEmailingThem() {
    customers.save(aCustomer("ana").lastOrder("2025-01-01"));
    customers.save(aCustomer("bob").lastOrder("2026-11-01"));
    assertThat(customers.inactiveSince(LocalDate.parse("2025-12-01"))).extracting(Customer::name).containsExactly("ana");
}
\`\`\`

### N3. Don't test trivial code
Bad
\`\`\`kotlin
test("data class holds values") {
    val money = Money(BigDecimal("10.00"), "USD")
    money.amount shouldBe BigDecimal("10.00")
    money.currency shouldBe "USD"
}
\`\`\`
Good
\`\`\`kotlin
test("adding two currencies fails so dollars are never summed with euros") {
    shouldThrow<CurrencyMismatch> { Money("10.00", "USD") + Money("5.00", "EUR") }
}
\`\`\`

### N4. Don't mock what you don't own
Bad
\`\`\`python
def test_rate(mocker: MockerFixture) -> None:
    mocker.patch("requests.get").return_value.json.return_value = {"rate": 5.1}
    assert convert(Money(10, "USD"), "BRL") == Money(51, "BRL")
\`\`\`
Good
\`\`\`python
class FixedRates(Rates):
    def rate(self, source: str, target: str) -> Decimal:
        return Decimal("5.10")


def test_convert_uses_the_rate_of_the_day_so_prices_match_the_bank() -> None:
    assert convert(Money(10, "USD"), "BRL", FixedRates()) == Money(Decimal("51.00"), "BRL")
\`\`\`

### N5. Don't mock the class under test or values
Bad
\`\`\`java
@Test
void totalWithTax() {
    var cart = spy(new Cart());
    doReturn(new BigDecimal("100")).when(cart).subtotal();
    assertThat(cart.totalWithTax()).isEqualByComparingTo("110");
}
\`\`\`
Good
\`\`\`java
@Test
void taxIsAddedOnTopOfTheSubtotalSoTheBuyerSeesTheFinalPrice() {
    var cart = new Cart().add(item("book", "100.00"));
    assertThat(cart.totalWithTax(TaxRate.of("0.10"))).isEqualByComparingTo("110.00");
}
\`\`\`

### N6. Don't count calls unless the call is the behaviour
Bad
\`\`\`ts
test("loads user", async () => {
  await loadProfile(api, "u1");
  expect(api.get).toHaveBeenCalledTimes(1);
  expect(api.get).toHaveBeenCalledWith("/v1/users/u1");
});
\`\`\`
Good
\`\`\`ts
test("a charge is sent once even when the user double clicks pay so nobody pays twice", async () => {
  const gateway = new InMemoryGateway();
  await Promise.all([pay(gateway, order), pay(gateway, order)]);
  expect(gateway.charges).toHaveLength(1);
});
\`\`\`

### N7. Don't test private methods
Bad
\`\`\`java
@Test
void normalizeEmail() throws Exception {
    var method = Signup.class.getDeclaredMethod("normalize", String.class);
    method.setAccessible(true);
    assertThat(method.invoke(signup, " Ana@Shop.IO ")).isEqualTo("ana@shop.io");
}
\`\`\`
Good
\`\`\`java
@Test
void signupIgnoresCaseAndSpacesSoTheSameEmailCannotRegisterTwice() {
    signup.register(" Ana@Shop.IO ");
    assertThatThrownBy(() -> signup.register("ana@shop.io")).isInstanceOf(EmailTaken.class);
}
\`\`\`

### N8. Don't sleep to wait
Bad
\`\`\`go
func TestWorkerPublishes(t *testing.T) {
	go worker.Run(ctx)
	queue.Push(job)
	time.Sleep(2 * time.Second)
	if len(bus.Events()) != 1 {
		t.Fatal("no event")
	}
}
\`\`\`
Good
\`\`\`go
func TestWorkerPublishesOneEventPerJobSoDownstreamSeesEveryOrder(t *testing.T) {
	go worker.Run(ctx)
	queue.Push(job)

	select {
	case event := <-bus.Subscribe():
		if event.JobID != job.ID {
			t.Fatalf("event for %s, want %s", event.JobID, job.ID)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("no event within 5s")
	}
}
\`\`\`

### N9. Don't swap the real database for an in-memory one
Bad
\`\`\`python
@pytest.fixture
def db() -> Iterator[Connection]:
    yield sqlite3.connect(":memory:")
\`\`\`
Good
\`\`\`python
@pytest.fixture(scope="session")
def db() -> Iterator[Connection]:
    with PostgresContainer("postgres:18") as pg:
        migrate(pg.get_connection_url())
        yield connect(pg.get_connection_url())
\`\`\`

### N10. Don't write a test with no assert, and don't catch to pass
Bad
\`\`\`cpp
TEST(Parser, Parses) {
    try {
        parse("{\\"qty\\": -1}");
    } catch (...) {
    }
}
\`\`\`
Good
\`\`\`cpp
TEST(Parser, NegativeQuantityIsRejectedSoStockCanNeverGrowFromAReturn) {
    auto result = parse(R"({"qty": -1})");
    ASSERT_FALSE(result.has_value());
    EXPECT_EQ(result.error(), ParseError::NegativeQuantity);
}
\`\`\`

### N11. Don't skip a test to go green
Bad
\`\`\`rust
#[test]
#[ignore]
fn refund_after_thirty_days() {
    assert_eq!(refund(order_at(days_ago(31))), Err(RefundError::Expired));
}
\`\`\`
Good
\`\`\`rust
#[test]
fn refund_after_thirty_days_is_refused_so_the_return_policy_is_enforced() {
    let clock = FixedClock::at("2026-02-01T00:00:00Z");
    assert_eq!(refund(&order_paid_at("2026-01-01T00:00:00Z"), &clock), Err(RefundError::Expired));
}
\`\`\`

### N12. Don't copy the production formula into the test
Bad
\`\`\`python
def test_discount() -> None:
    price = Decimal("80.00")
    assert discounted(price) == price * (1 - DISCOUNT_RATE)
\`\`\`
Good
\`\`\`python
def test_members_pay_ten_percent_less_so_the_membership_is_worth_it() -> None:
    assert discounted(Decimal("80.00")) == Decimal("72.00")
\`\`\`

### N13. Don't snapshot everything
Bad
\`\`\`tsx
test("page", () => {
  expect(render(<CheckoutPage cart={cart} />).container.innerHTML).toMatchSnapshot();
});
\`\`\`
Good
\`\`\`tsx
test("checkout shows the free shipping line once the cart passes 100 dollars", () => {
  render(<CheckoutPage cart={cartOf(cents(10000))} />);
  expect(screen.getByRole("row", { name: /shipping/i }).textContent).toContain("Free");
});
\`\`\`

### N14. Don't call real third party services
Bad
\`\`\`ts
test("charges card", async () => {
  const res = await fetch("https://api.stripe.com/v1/charges", { method: "POST", headers: { authorization: \`Bearer \${process.env.STRIPE_KEY}\` } });
  assert.equal(res.status, 200);
});
\`\`\`
Good
\`\`\`ts
test("a declined card leaves the order unpaid so goods are never shipped for free", async () => {
  const stub = await startStub({ "POST /v1/charges": { status: 402, body: { error: "card_declined" } } });
  const order = await checkout(createPaymentClient(stub.url), anOrder());
  assert.equal(order.status, "unpaid");
});
\`\`\`

### N15. Don't stress or break production
Bad
\`\`\`ts
export const options = { vus: 2000, duration: "10m" };
export default () => http.get("https://shop.acme.io/v1/products");
\`\`\`
Good
\`\`\`ts
export const options = {
  stages: [{ duration: "1m", target: 200 }, { duration: "3m", target: 200 }, { duration: "1m", target: 0 }],
  thresholds: { http_req_failed: ["rate<0.01"], http_req_duration: ["p(95)<300"] },
};
export default () => http.get(\`\${__ENV.BASE_URL ?? "http://localhost:8080"}/v1/products\`);
\`\`\`

### N16. Don't chase 100% coverage
Bad
\`\`\`swift
@Test func coversModels() {
    _ = Order(id: "1", total: 10)
    _ = Customer(name: "ana")
    _ = Address(street: "Main")
}
\`\`\`
Good
\`\`\`swift
@Test func orderWithNoItemsCannotBePlacedSoTheWarehouseNeverPicksAnEmptyBox() throws {
    #expect(throws: OrderError.empty) { try Order.place(items: []) }
}
\`\`\`
`,ni=/`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;function ri(e){let t=[],n=0;for(let r of e.matchAll(ni))r.index>n&&t.push({kind:`text`,text:e.slice(n,r.index)}),r[1]===void 0?r[2]===void 0?r[3]!==void 0&&r[4]!==void 0&&t.push({kind:`link`,text:r[3],href:r[4]}):t.push({kind:`strong`,text:r[2]}):t.push({kind:`code`,text:r[1]}),n=r.index+r[0].length;return n<e.length&&t.push({kind:`text`,text:e.slice(n)}),t}function ii(e){return e.map(e=>e.text).join(``)}function ai(e){return e.toLowerCase().replace(/[`*]/g,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)}function oi(){let e=new Map;return t=>{let n=ai(t)||`section`,r=e.get(n)??0;return e.set(n,r+1),r===0?n:`${n}-${r}`}}var si=/^(#{1,6})\s+(.*)$/,ci=/^```(\S*)\s*$/,li=/^\s*(?:([*-])|(\d+)\.)\s+(.*)$/,ui=/^\s*\|.*\|\s*$/,di=/^\s*\|[\s|:-]+\|\s*$/,fi={bad:`bad`,good:`good`};function pi(e){let t=/^---\n([\s\S]*?)\n---\n?/.exec(e);if(!t||t[1]===void 0)return{frontmatter:{},body:e};let n={};for(let e of t[1].split(`
`)){let t=e.indexOf(`:`);t>0&&(n[e.slice(0,t).trim()]=e.slice(t+1).trim())}return{frontmatter:n,body:e.slice(t[0].length)}}function mi(e){return e.trim().replace(/^\||\|$/g,``).split(`|`).map(e=>ri(e.trim()))}function hi(e){return si.test(e)||ci.test(e)||li.test(e)||ui.test(e)}function gi(e){let{frontmatter:t,body:n}=pi(e.replace(/\r\n/g,`
`)),r=n.split(`
`),i=oi(),a=[],o,s=0;for(;s<r.length;){let e=r[s]??``;if(e.trim()===``){s++;continue}let t=si.exec(e);if(t?.[1]&&t[2]!==void 0){o=void 0,a.push({kind:`heading`,level:t[1].length,text:t[2].trim(),id:i(t[2])}),s++;continue}let n=ci.exec(e);if(n){let e=[];for(s++;s<r.length&&!/^```\s*$/.test(r[s]??``);)e.push(r[s++]??``);s++,a.push({kind:`code`,lang:n[1]??``,code:e.join(`
`),verdict:o});continue}if(ui.test(e)&&di.test(r[s+1]??``)){let t=mi(e),n=[];for(s+=2;s<r.length&&ui.test(r[s]??``);)n.push(mi(r[s++]??``));a.push({kind:`table`,header:t,rows:n});continue}let c=li.exec(e);if(c){let e=c[2]!==void 0,t=[];for(;s<r.length;){let n=li.exec(r[s]??``);if(!n||n[2]!==void 0!==e)break;t.push(ri(n[3]??``)),s++}a.push({kind:`list`,ordered:e,items:t});continue}let l=[];for(;s<r.length&&(r[s]??``).trim()!==``&&!hi(r[s]??``);)l.push((r[s++]??``).trim());let u=l.join(` `),d=fi[u.toLowerCase()];d?(o=d,a.push({kind:`verdict`,verdict:d})):a.push({kind:`paragraph`,inlines:ri(u)})}return{frontmatter:t,blocks:a}}function _i(e){return e.split(`/`).at(-1)?.replace(/\.md$/,``)??e}function vi(e,t){let n=e.findIndex(e=>e.kind===`heading`&&e.level===2&&e.text.toLowerCase()===t);if(n<0)return[];let r=e.findIndex((e,t)=>t>n&&e.kind===`heading`&&e.level<=2);return e.slice(n+1,r<0?void 0:r)}function yi(e,t,n){let r=gi(t),i=r.blocks.flatMap(e=>e.kind===`heading`&&e.level>=2&&e.level<=3?[{id:e.id,title:e.text,level:e.level}]:[]),a=r.blocks.find(e=>e.kind===`heading`&&e.level===1),o=vi(r.blocks,`stack`).flatMap(e=>e.kind===`list`?e.items.map(ii):[]),s=vi(r.blocks,`bad vs good`).filter(e=>e.kind===`heading`&&e.level===3).length;return{id:e,kind:n,title:a?.kind===`heading`?a.text:e,source:t,doc:r,tools:o,sections:i,samples:s,lines:t.split(`
`).length}}function bi(e,t=`stack`){return Object.entries(e).map(([e,n])=>yi(_i(e),n,t)).sort((e,t)=>e.id.localeCompare(t.id))}var xi=Object.assign({"../../../../stacks/blood.md":Dr,"../../../../stacks/c.md":Or,"../../../../stacks/cpp.md":kr,"../../../../stacks/go.md":Ar,"../../../../stacks/java.md":jr,"../../../../stacks/kotlin.md":Mr,"../../../../stacks/nodejs.md":Nr,"../../../../stacks/python.md":Pr,"../../../../stacks/rust.md":Fr,"../../../../stacks/scala.md":Ir,"../../../../stacks/swift.md":Lr,"../../../../stacks/ts.md":Rr}),Si=Object.assign({"../../../../layers/backend.md":zr,"../../../../layers/data.md":Br,"../../../../layers/devops.md":Vr,"../../../../layers/frontend.md":Hr}),Ci=Object.assign({"../../../../types/chaos.md":Ur,"../../../../types/contract.md":Wr,"../../../../types/css.md":Gr,"../../../../types/e2e.md":Kr,"../../../../types/fuzz.md":qr,"../../../../types/integration.md":Jr,"../../../../types/mutation.md":Yr,"../../../../types/property-based.md":Xr,"../../../../types/snapshot.md":Zr,"../../../../types/stress.md":Qr,"../../../../types/unit.md":$r}),wi=Object.assign({"../../../../SKILL.md":ei}),Ti=Object.assign({"../../../../principles.md":ti}),Ei=bi(xi),Di=bi(Si,`layer`),Oi=bi(Ci,`type`),ki=yi(`skill`,Object.values(wi)[0]??``,`skill`),Ai=yi(`principles`,Object.values(Ti)[0]??``,`principles`);function ji(e){return Ei.find(t=>t.id===e)}function Mi(e){return Di.find(t=>t.id===e)}function Ni(e){return Oi.find(t=>t.id===e)}export{se as A,xn as C,tt as D,ft as E,u as F,o as I,c as L,L as M,_ as N,nt as O,p as P,Sn as S,vt as T,zn as _,Ai as a,Tn as b,Oi as c,wr as d,pr as f,er as g,ar as h,Di as i,oe as j,ke as k,ii as l,or as m,ji as n,ki as o,sr as p,Ni as r,Ei as s,Mi as t,Er as u,Rn as v,St as w,Cn as x,Mn as y};
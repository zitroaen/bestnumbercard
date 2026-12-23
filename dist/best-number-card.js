const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let o=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=s.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&s.set(i,e))}return e}toString(){return this.cssText}};const n=(e,...t)=>{const s=1===e.length?e[0]:t.reduce((t,i,s)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[s+1],e[0]);return new o(s,e,i)},r=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new o("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:a,defineProperty:l,getOwnPropertyDescriptor:h,getOwnPropertyNames:c,getOwnPropertySymbols:d,getPrototypeOf:p}=Object,u=globalThis,m=u.trustedTypes,f=m?m.emptyScript:"",_=u.reactiveElementPolyfillSupport,g=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},b=(e,t)=>!a(e,t),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(e,i,t);void 0!==s&&l(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){const{get:s,set:o}=h(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:s,set(t){const n=s?.call(this);o?.call(this,t),this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const e=p(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const e=this.properties,t=[...c(e),...d(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(r(e))}else void 0!==e&&t.push(r(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(t)i.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of s){const s=document.createElement("style"),o=e.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=t.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,s=i._$Eh.get(e);if(void 0!==s&&this._$Em!==s){const e=i.getPropertyOptions(s),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=s;const n=o.fromAttribute(t,e.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(e,t,i,s=!1,o){if(void 0!==e){const n=this.constructor;if(!1===s&&(o=this[e]),i??=n.getPropertyOptions(e),!((i.hasChanged??b)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:o},n){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),!0!==o||void 0!==n)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===s&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,s=this[t];!0!==e||this._$AL.has(t)||void 0===s||this.C(t,void 0,i,s)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[g("elementProperties")]=new Map,y[g("finalized")]=new Map,_?.({ReactiveElement:y}),(u.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,$=e=>e,k=x.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:e=>e}):void 0,M="$lit$",N=`lit$${Math.random().toFixed(9).slice(2)}$`,A="?"+N,E=`<${A}>`,T=document,z=()=>T.createComment(""),H=e=>null===e||"object"!=typeof e&&"function"!=typeof e,F=Array.isArray,C="[ \t\n\f\r]",D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L=/-->/g,V=/>/g,P=RegExp(`>|${C}(?:([^\\s"'>=/]+)(${C}*=${C}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),O=/'/g,U=/"/g,R=/^(?:script|style|textarea|title)$/i,W=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),I=W(1),j=W(2),B=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),K=new WeakMap,X=T.createTreeWalker(T,129);function Z(e,t){if(!F(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(t):t}const q=(e,t)=>{const i=e.length-1,s=[];let o,n=2===t?"<svg>":3===t?"<math>":"",r=D;for(let t=0;t<i;t++){const i=e[t];let a,l,h=-1,c=0;for(;c<i.length&&(r.lastIndex=c,l=r.exec(i),null!==l);)c=r.lastIndex,r===D?"!--"===l[1]?r=L:void 0!==l[1]?r=V:void 0!==l[2]?(R.test(l[2])&&(o=RegExp("</"+l[2],"g")),r=P):void 0!==l[3]&&(r=P):r===P?">"===l[0]?(r=o??D,h=-1):void 0===l[1]?h=-2:(h=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?P:'"'===l[3]?U:O):r===U||r===O?r=P:r===L||r===V?r=D:(r=P,o=void 0);const d=r===P&&e[t+1].startsWith("/>")?" ":"";n+=r===D?i+E:h>=0?(s.push(a),i.slice(0,h)+M+i.slice(h)+N+d):i+N+(-2===h?t:d)}return[Z(e,n+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),s]};class Y{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let o=0,n=0;const r=e.length-1,a=this.parts,[l,h]=q(e,t);if(this.el=Y.createElement(l,i),X.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(s=X.nextNode())&&a.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const e of s.getAttributeNames())if(e.endsWith(M)){const t=h[n++],i=s.getAttribute(e).split(N),r=/([.?@])?(.*)/.exec(t);a.push({type:1,index:o,name:r[2],strings:i,ctor:"."===r[1]?ie:"?"===r[1]?se:"@"===r[1]?oe:te}),s.removeAttribute(e)}else e.startsWith(N)&&(a.push({type:6,index:o}),s.removeAttribute(e));if(R.test(s.tagName)){const e=s.textContent.split(N),t=e.length-1;if(t>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<t;i++)s.append(e[i],z()),X.nextNode(),a.push({type:2,index:++o});s.append(e[t],z())}}}else if(8===s.nodeType)if(s.data===A)a.push({type:2,index:o});else{let e=-1;for(;-1!==(e=s.data.indexOf(N,e+1));)a.push({type:7,index:o}),e+=N.length-1}o++}}static createElement(e,t){const i=T.createElement("template");return i.innerHTML=e,i}}function J(e,t,i=e,s){if(t===B)return t;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const n=H(t)?void 0:t._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),void 0===n?o=void 0:(o=new n(e),o._$AT(e,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(t=J(e,o._$AS(e,t.values),o,s)),t}class Q{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??T).importNode(t,!0);X.currentNode=s;let o=X.nextNode(),n=0,r=0,a=i[0];for(;void 0!==a;){if(n===a.index){let t;2===a.type?t=new ee(o,o.nextSibling,this,e):1===a.type?t=new a.ctor(o,a.name,a.strings,this,e):6===a.type&&(t=new ne(o,this,e)),this._$AV.push(t),a=i[++r]}n!==a?.index&&(o=X.nextNode(),n++)}return X.currentNode=T,s}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ee{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=J(this,e,t),H(e)?e===G||null==e||""===e?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==B&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>F(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==G&&H(this._$AH)?this._$AA.nextSibling.data=e:this.T(T.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,s="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Y.createElement(Z(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{const e=new Q(s,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=K.get(e.strings);return void 0===t&&K.set(e.strings,t=new Y(e)),t}k(e){F(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,s=0;for(const o of e)s===t.length?t.push(i=new ee(this.O(z()),this.O(z()),this,this.options)):i=t[s],i._$AI(o),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=$(e).nextSibling;$(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class te{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,o){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(e,t=this,i,s){const o=this.strings;let n=!1;if(void 0===o)e=J(this,e,t,0),n=!H(e)||e!==this._$AH&&e!==B,n&&(this._$AH=e);else{const s=e;let r,a;for(e=o[0],r=0;r<o.length-1;r++)a=J(this,s[i+r],t,r),a===B&&(a=this._$AH[r]),n||=!H(a)||a!==this._$AH[r],a===G?e=G:e!==G&&(e+=(a??"")+o[r+1]),this._$AH[r]=a}n&&!s&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ie extends te{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}}class se extends te{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==G)}}class oe extends te{constructor(e,t,i,s,o){super(e,t,i,s,o),this.type=5}_$AI(e,t=this){if((e=J(this,e,t,0)??G)===B)return;const i=this._$AH,s=e===G&&i!==G||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==G&&(i===G||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ne{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){J(this,e)}}const re=x.litHtmlPolyfillSupport;re?.(Y,ee),(x.litHtmlVersions??=[]).push("3.3.3");const ae=globalThis;class le extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const s=i?.renderBefore??t;let o=s._$litPart$;if(void 0===o){const e=i?.renderBefore??null;s._$litPart$=o=new ee(t.insertBefore(z(),e),e,void 0,i??{})}return o._$AI(e),o})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}}le._$litElement$=!0,le.finalized=!0,ae.litElementHydrateSupport?.({LitElement:le});const he=ae.litElementPolyfillSupport;he?.({LitElement:le}),(ae.litElementVersions??=[]).push("4.2.2");var ce="0.19.0";function de(e,t,i){e.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0}))}const pe=new Map;let ue;function me(e,t){let i=e.trim();const s=/^var\(\s*(--[^,)\s]+)\s*(?:,\s*([^)]+))?\)$/.exec(i);if(s){return i=(t?getComputedStyle(t).getPropertyValue(s[1]).trim():"")||s[2]?.trim()||"#000",me(i)}const o=pe.get(i);if(o)return o;let n=fe(i);return n||"undefined"==typeof document||(ue??=document.createElement("canvas").getContext("2d"),ue&&(ue.fillStyle="#000",ue.fillStyle=i,n=fe(String(ue.fillStyle)))),n??=[0,0,0,1],pe.set(i,n),n}function fe(e){let t=/^#([0-9a-f]{3,8})$/i.exec(e);if(t){let e=t[1];if(3!==e.length&&4!==e.length||(e=[...e].map(e=>e+e).join("")),6!==e.length&&8!==e.length)return null;const i=t=>parseInt(e.slice(t,t+2),16);return[i(0),i(2),i(4),8===e.length?i(6)/255:1]}if(t=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/i.exec(e),t){let e=1;return void 0!==t[4]&&(e=t[4].endsWith("%")?parseFloat(t[4])/100:parseFloat(t[4])),[+t[1],+t[2],+t[3],e]}return null}function _e([e,t,i,s]){const o=e=>Math.round(e);return s>=1?`rgb(${o(e)},${o(t)},${o(i)})`:`rgba(${o(e)},${o(t)},${o(i)},${+s.toFixed(3)})`}function ge(e){return e.filter(e=>e&&Number.isFinite(Number(e.value))&&e.color).map((e,t)=>({s:{value:Number(e.value),color:String(e.color)},i:t})).sort((e,t)=>e.s.value-t.s.value||e.i-t.i).map(e=>e.s)}function ve(e,t,i,s){const o=e.length;if(!o||!Number.isFinite(i))return s(e[0]?.color??"#000");if(i<e[0].value)return s(e[0].color);let n=0;for(;n+1<o&&e[n+1].value<=i;)n++;if("step"===t||n===o-1)return s(e[n].color);const r=e[n],a=e[n+1],l=(i-r.value)/(a.value-r.value);return function(e,t,i){return[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i,e[2]+(t[2]-e[2])*i,e[3]+(t[3]-e[3])*i]}(s(r.color),s(a.color),l)}function be(e,t,i,s,o,n){const r=s-i;if(!(e.length&&r>0)){const s=_e(ve(e,t,i,o));return[{offset:0,color:s},{offset:1,color:s}]}const a=n?.offset??(e=>(e-i)/r),l=[{offset:0,color:_e(ve(e,t,i,o))}],h=[...(n?.breaks??[]).map(e=>({v:e,stop:void 0})),...e.map(e=>({v:e.value,stop:e}))].sort((e,t)=>e.v-t.v||(e.stop?1:0)-(t.stop?1:0));let c=ve(e,t,i,o);for(const n of h){if(n.v<=i||n.v>=s)continue;const r=a(n.v);n.stop?"step"===t?(l.push({offset:r,color:_e(c)}),c=o(n.stop.color),l.push({offset:r,color:_e(c)})):l.push({offset:r,color:_e(o(n.stop.color))}):l.push({offset:r,color:_e("step"===t?c:ve(e,t,n.v,o))})}return l.push({offset:1,color:_e(ve(e,t,s,o))}),l}function we(e,t,i,s){const o=Math.min(i,s),n=Math.max(i,s);if(o===n)return!1;if("step"===t)return e.some(e=>e.value>o&&e.value<=n);for(let t=0;t+1<e.length;t++)if(e[t].value===e[t+1].value&&e[t].value>o&&e[t].value<=n)return!0;return!1}const ye={"5minute":3e5,hour:36e5,day:864e5},xe=(()=>{try{return"1"===globalThis.localStorage?.getItem("best-number-card-debug")}catch{return!1}})(),$e=(...e)=>xe&&console.info("[best-number-card]",...e);class ke{constructor(){this.statT=[],this.statV=[],this.statLo=[],this.statHi=[],this.statsEnd=NaN,this.rawT=[],this.rawV=[],this.rawFrom=NaN,this.rawUntil=NaN,this.statsLoaded=!1,this.preferRaw=!1,this.partialRaw=!1,this.rawLoaded=!1,this.version=0,this.lastUsed=0,this.subscribers=new Set,this.live=!1}stopLive(e){this.live=!1,void 0!==this.pendingFrom?this.rawUntil=this.pendingFrom:Number.isFinite(this.rawUntil)||(this.rawUntil=e),this.pendingFrom=void 0}appendRaw(e,t){const i=this.rawT.length;return i&&e<=this.rawT[i-1]?e===this.rawT[i-1]&&!Object.is(t,this.rawV[i-1])&&(this.rawV[i-1]=t,this.version++,!0):(!i||!Object.is(t,this.rawV[i-1]))&&(this.rawT.push(e),this.rawV.push(t),this.version++,!0)}thin(){const{rawT:e,rawV:t}=this,i=e.length;if(i<=2e4)return;const s=(e[i-1]-e[0])/2500;if(!(s>0))return;const o=[],n=[];for(let r=0;r<i;){const a=Math.floor((e[r]-e[0])/s);let l=-1,h=-1;const c=new Set([r]);for(;r<i&&Math.floor((e[r]-e[0])/s)===a;r++)Number.isNaN(t[r])?(c.add(r),r+1<i&&Math.floor((e[r+1]-e[0])/s)===a&&c.add(r+1)):((l<0||t[r]<t[l])&&(l=r),(h<0||t[r]>t[h])&&(h=r));c.add(r-1),l>=0&&c.add(l).add(h);for(const i of[...c].sort((e,t)=>e-t))o.push(e[i]),n.push(t[i])}this.rawT=o,this.rawV=n,this.version++}prune(e,t=e){const i=(t,i,s=e)=>{const o=Ne(t,s)-1;o>0&&(t.splice(0,o),i.splice(0,o),this.version++)},s=Ne(this.statT,e)-1;s>0&&(this.statLo.splice(0,s),this.statHi.splice(0,s)),i(this.statT,this.statV),i(this.rawT,this.rawV,this.statT.length?e:t)}series(){if(this.memo?.version===this.version)return this.memo.data;let e;if(!this.preferRaw||this.partialRaw&&this.rawLoaded&&this.rawT.length)if(this.statT.length)if(this.rawT.length){const t=Number.isFinite(this.rawFrom)?Ne(this.statT,this.rawFrom):this.statT.length,i=t?Ne(this.rawT,Number.isFinite(this.rawFrom)?this.rawFrom:this.statT[t-1]+1):0,s=this.rawV.slice(i);e={t:this.statT.slice(0,t).concat(this.rawT.slice(i)),v:this.statV.slice(0,t).concat(s),lo:this.statLo.slice(0,t).concat(s),hi:this.statHi.slice(0,t).concat(s)}}else e={t:this.statT,v:this.statV,lo:this.statLo,hi:this.statHi};else e={t:this.rawT,v:this.rawV};else e=this.rawLoaded&&this.rawT.length||!this.statT.length?{t:this.rawT,v:this.rawV}:{t:this.statT,v:this.statV,lo:this.statLo,hi:this.statHi};return this.memo={version:this.version,data:e},e}notifySubscribers(){for(const e of this.subscribers)e.notify()}}const Se=new Map;function Me(e){let t=Se.get(e);if(!t&&(t=new ke,Se.set(e,t),Se.size>60)){const e=[...Se.entries()].filter(([,e])=>e!==t&&!e.subscribers.size),i=e.sort((e,t)=>e[1].lastUsed-t[1].lastUsed)[0];i&&Se.delete(i[0])}return t.lastUsed=Date.now(),t}function Ne(e,t){let i=0,s=e.length;for(;i<s;){const o=i+s>>>1;e[o]<t?i=o+1:s=o}return i}const Ae=e=>{if("number"==typeof e)return e;if("string"!=typeof e||""===e)return NaN;const t=Number(e);return Number.isFinite(t)?t:NaN},Ee=e=>"number"==typeof e?e<1e11?1e3*e:e:Date.parse(String(e)),Te=e=>6e4*Math.floor(e/6e4),ze=e=>e.split("::")[0],He=e=>e.split("::")[1];class Fe{constructor(e,t){var i,s;this.hass=e,this.opts=t,this.stores=new Map,this.subs=[],this.timers=[],this.disposed=!1,this.changeScheduled=!1,this.wasDisconnected=!1,this.onDisconnected=()=>{this.wasDisconnected=!0;const e=Date.now();for(const t of this.stores.values())t.owner===this&&t.stopLive(e);this.subs=[]},this.onReady=()=>{this.wasDisconnected&&!this.disposed&&(this.wasDisconnected=!1,this.subscribeGrouped(this.entities.filter(e=>this.stores.get(e).owner===this&&!this.stores.get(e).live)))},this.entities=[...new Set(t.entities)],this.useStatistics=t.hoursToShow>t.statisticsThreshold,this.period=(i=t.hoursToShow,"5minute"===(s=t.statisticsPeriod)||"hour"===s||"day"===s?s:i<=72?"5minute":i<=1440?"hour":"day"),this.detail=new Set(t.detail??[]);for(const e of this.entities){const i=this.statsFor(e)?this.period:this.previewFor(e)?"detail":"raw",s=Me(`${e}|${t.hoursToShow}|${i}|${this.rawHours(e)}`);s.preferRaw="detail"===i,s.partialRaw="detail"===i&&this.rawHours(e)<t.hoursToShow,this.stores.set(e,s)}}statsFor(e){return this.useStatistics&&!He(e)&&!this.detail.has(e)}previewFor(e){return this.useStatistics&&!He(e)&&this.detail.has(e)}rawHours(e){const{hoursToShow:t,rawHours:i}=this.opts;return void 0===i||i>=t?t:Math.min(t,this.previewFor(e)?i:Math.max(i,24))}rawStart(e){return Date.now()-36e5*this.rawHours(e)}get windowStart(){return Date.now()-36e5*this.opts.hoursToShow}get loaded(){for(const[e,t]of this.stores){if(this.statsFor(e)&&!t.statsLoaded)return!1;if(!t.rawLoaded)return!1}return!0}setHass(e){this.hass=e}series(e){return this.stores.get(e)?.series()}errors(){const e=[];for(const[t,i]of this.stores)i.error&&e.push(`${t}: ${i.error}`);return e}async start(){const e=this.windowStart;for(const[t,i]of this.stores)i.subscribers.add(this),i.prune(e,this.rawStart(t));this.listenToConnection();const t=this.entities.filter(e=>{const t=this.stores.get(e);return this.previewFor(e)&&!t.statsLoaded&&!t.statsLoading&&!t.rawLoaded});if(t.length){const i=this.loadStatistics(t,e).then(()=>{for(const e of t)this.stores.get(e).notifySubscribers()});for(const e of t)this.stores.get(e).statsLoading=i}if(this.useStatistics){const t=[],i=[];for(const e of this.entities){const s=this.stores.get(e);this.statsFor(e)&&!s.statsLoaded&&(s.statsLoading?t.push(s.statsLoading):i.push(e))}if(i.length){const s=this.loadStatistics(i,e);for(const e of i)this.stores.get(e).statsLoading=s;t.push(s)}if(t.length&&(await Promise.all(t),this.disposed))return}const i=this.entities.filter(e=>{const t=this.stores.get(e);return!(t.owner&&t.owner!==this&&!t.owner.isDisposed)&&((t.owner!==this||!t.live)&&(t.owner=this,!0))});if(this.subscribeGrouped(i,e),this.timers.push(window.setInterval(()=>this.maintain(),6e5)),this.useStatistics){const e=Math.max(ye[this.period],9e5);this.timers.push(window.setInterval(()=>this.compact(),e))}this.notify()}subscribeGrouped(e,t=this.windowStart){const i=new Map;for(const s of e){const e=this.stores.get(s);let o;e.rawT.length||Number.isFinite(e.rawUntil)?o=Number.isFinite(e.rawUntil)?e.rawUntil:e.rawT[e.rawT.length-1]:(o=Te(Number.isFinite(e.statsEnd)&&!e.preferRaw?e.statsEnd:Math.max(t,this.rawStart(s))),e.rawFrom=o),o=Te(Math.max(o,t));const n=`${o}|${He(s)?"a":"s"}`,r=i.get(n)??[];r.push(s),i.set(n,r)}for(const[e,t]of i)this.subscribe(Number(e.split("|")[0]),t,e.endsWith("|a"))}subscribe(e,t,i=!1){const s={entities:t};this.subs.push(s);let o=!0;for(const i of t){const t=this.stores.get(i);t.rawUntil=NaN,t.pendingFrom=e,t.live=!0,t.rawLoaded=t.rawLoaded&&t.rawT.length>0}const n={entities:t,from:new Date(e).toISOString(),attributes:i};$e("subscribe history/stream",n);const r=()=>{if(o){o=!1;for(const e of t){const t=this.stores.get(e);t.pendingFrom=void 0,t.rawLoaded=!0,t.version++,t.notifySubscribers()}}};this.hass.connection.subscribeMessage(e=>{if(xe){const t=Object.fromEntries(Object.entries(e?.states??{}).map(([e,t])=>[e,t.length]));$e(o?"history (initial)":"history (update)",t,n)}r(),this.onStream(e,t)},i?{type:"history/stream",entity_ids:[...new Set(t.map(ze))],start_time:new Date(e).toISOString(),minimal_response:!1,no_attributes:!1,significant_changes_only:!1}:{type:"history/stream",entity_ids:t,start_time:new Date(e).toISOString(),minimal_response:!0,no_attributes:!0,significant_changes_only:!0},{resubscribe:!1}).then(e=>{for(const e of t)this.stores.get(e).error=void 0;this.disposed||!this.subs.includes(s)?e().catch(()=>{}):s.unsub=e},e=>{const i=e?.message??e?.code??String(e);console.warn("best-number-card: history subscription failed",n,e);for(const e of t){const t=this.stores.get(e);t.live=!1,t.error=String(i)}r()})}onStream(e,t){if(e?.states)for(const i of t){const t=e.states[ze(i)],s=this.stores.get(i);if(!t||!s)continue;const o=He(i);let n=!1;for(const e of t){const t=Ee(e.lu??e.lc);if(!Number.isFinite(t))continue;if(o&&!e.a)continue;const i=Ae(o?e.a[o]:e.s);n=s.appendRaw(t,i)||n}n&&(s.thin(),s.notifySubscribers())}}listenToConnection(){const e=this.hass.connection;"function"==typeof e?.addEventListener&&(this.conn=e,e.addEventListener("disconnected",this.onDisconnected),e.addEventListener("ready",this.onReady))}adopt(e){const t=this.stores.get(e);this.disposed||!t||t.owner&&!t.owner.isDisposed||(t.owner=this,this.subscribeGrouped([e]))}async fetchStatistics(e,t){return this.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(t).toISOString(),statistic_ids:e,period:this.period,types:["mean","min","max","state"]})}async loadStatistics(e,t){const i=Math.floor(t/ye[this.period])*ye[this.period];let s={};try{s=await this.fetchStatistics(e,i)??{}}catch(e){console.warn("best-number-card: statistics unavailable, using history",e)}$e("statistics",this.period,Object.fromEntries(e.map(e=>[e,s[e]?.length??0])));for(const t of e){const e=this.stores.get(t);this.applyStats(e,s[t]),e.statsLoaded=!0,e.statsLoading=void 0}}applyStats(e,t){if(!t?.length)return;const i=ye[this.period];for(const s of t){const t=Ee(s.start);if(!Number.isFinite(t)||e.statT.length&&t<=e.statT[e.statT.length-1])continue;e.statT.length&&Number.isFinite(e.statsEnd)&&t>e.statsEnd&&(e.statT.push(e.statsEnd),e.statV.push(NaN),e.statLo.push(NaN),e.statHi.push(NaN));const o=Ae(s.mean??s.state??NaN);e.statT.push(t),e.statV.push(o),e.statLo.push(null!=s.min?Ae(s.min):o),e.statHi.push(null!=s.max?Ae(s.max):o);const n=void 0!==s.end?Ee(s.end):t+i;e.statsEnd=Number.isFinite(n)?n:t+i}e.version++}async compact(){const e=this.entities.filter(e=>{const t=this.stores.get(e);return t.owner===this&&(this.statsFor(e)||t.partialRaw&&t.rawLoaded)&&Number.isFinite(t.statsEnd)});if(!e.length||"hidden"===document.visibilityState)return;const t=Math.min(...e.map(e=>this.stores.get(e).statsEnd));let i;try{i=await this.fetchStatistics(e,t)??{}}catch{return}if(!this.disposed)for(const t of e){const e=this.stores.get(t);this.applyStats(e,i[t]);const s=e.partialRaw?Math.min(e.statsEnd,Math.max(e.rawFrom,this.rawStart(t))):e.statsEnd,o=Ne(e.rawT,s)-1;o>0&&(e.rawT.splice(0,o),e.rawV.splice(0,o)),e.rawFrom=s,e.prune(this.windowStart),e.version++,e.notifySubscribers()}}maintain(){const e=this.windowStart;for(const[t,i]of this.stores)i.owner===this&&i.prune(e,this.rawStart(t))}notify(){this.changeScheduled||this.disposed||(this.changeScheduled=!0,queueMicrotask(()=>{this.changeScheduled=!1,this.disposed||this.opts.onChange()}))}dispose(){if(this.disposed)return;this.disposed=!0;for(const e of this.timers)clearInterval(e);this.timers=[],this.conn?.removeEventListener&&(this.conn.removeEventListener("disconnected",this.onDisconnected),this.conn.removeEventListener("ready",this.onReady));const e=Date.now(),t=[];for(const[i,s]of this.stores)s.subscribers.delete(this),s.owner===this&&(s.owner=void 0,s.stopLive(e),s.subscribers.size&&t.push([i,s]));for(const e of this.subs)e.unsub?.().catch(()=>{});this.subs=[],t.length&&queueMicrotask(()=>{for(const[e,i]of t)i.owner||[...i.subscribers][0]?.adopt(e)})}get isDisposed(){return this.disposed}}function Ce(e,t,i){const s=e.mean.length;return void 0!==e.dx&&void 0!==e.x0?Math.min(i,Math.max(0,e.x0+t*e.dx)):s>1?t*i/(s-1):i}function De(e,t,i,s,o){const n=(i-t)/s,r=Math.floor(t/n)*n,a=Math.max(2,Math.ceil((i-r)/n-1e-9)),l=function(e,t,i,s){const o=new Float64Array(s).fill(NaN),n=new Float64Array(s).fill(NaN),r=new Float64Array(s).fill(NaN),a=new Uint8Array(s),l=new Float64Array(s).fill(NaN),h=new Float64Array(s).fill(NaN),{t:c,v:d}=e,p=e.lo??d,u=e.hi??d,m=c.length,f=(i-t)/s;let _=Ne(c,t),g=_>0?d[_-1]:NaN,v=_>0?p[_-1]:NaN,b=_>0?u[_-1]:NaN;for(let e=0;e<s;e++){const w=t+e*f,y=e===s-1?i:w+f;let x=w,$=0,k=0,S=1/0,M=-1/0,N=0,A=0,E=1/0,T=-1/0,z=0;const H=(t,i,s,o,n)=>{if(n<=w&&e>0)return;if(!Number.isFinite(t))return void(z+=Math.max(0,n-o));i<E&&(E=i),s>T&&(T=s);const r=n-o;r>0&&($+=t*r,k+=r),t<S&&(S=t,N=o),t>M&&(M=t,A=o)};for(;_<m&&c[_]<y;)H(g,v,b,x,c[_]),g=d[_],v=p[_],b=u[_],x=Math.max(c[_],w),_++;H(g,v,b,x,y),S!==1/0&&2*z<y-w&&(o[e]=k>0?$/k:(S+M)/2,n[e]=S,r[e]=M,a[e]=N<=A?1:0,l[e]=Math.min(E,S),h[e]=Math.max(T,M))}return{start:t,end:i,mean:o,min:n,max:r,minFirst:a,bandLo:l,bandHi:h}}(e,r,r+a*n,a);return l.x0=(r+n/2-t)/(i-t)*o,l.dx=o/s,l}function Le(e,t,i,s){const o=e.mean.length,n=[];let r=[];const a=e.dx??(o>1?i/(o-1):0);for(let l=0;l<o;l++){const o=Ce(e,l,i);if(Number.isNaN(e.mean[l])){r.length&&n.push(r),r=[];continue}const h=Number.isFinite(e.bandLo[l])?e.bandLo[l]:e.min[l],c=Number.isFinite(e.bandHi[l])?e.bandHi[l]:e.max[l];if(2===t&&c-h>0){const t=a/4,n=e.minFirst[l]?h:c,d=e.minFirst[l]?c:h;r.push([Math.max(0,o-t),s(n)],[Math.min(i,o+t),s(d)])}else r.push([o,s(e.mean[l])])}return r.length&&n.push(r),n}const Ve=e=>Math.round(10*e)/10;function Pe(e,t){if(!e.length)return"";if(1===e.length)return`M${Ve(e[0][0])},${Ve(e[0][1])}h0.01`;let i=`M${Ve(e[0][0])},${Ve(e[0][1])}`;if(!t||e.length<3){for(let t=1;t<e.length;t++)i+=`L${Ve(e[t][0])},${Ve(e[t][1])}`;return i}for(let t=1;t<e.length-1;t++){const[s,o]=e[t],n=(s+e[t+1][0])/2,r=(o+e[t+1][1])/2;i+=`Q${Ve(s)},${Ve(o)} ${Ve(n)},${Ve(r)}`}const s=e[e.length-1];return i+=`L${Ve(s[0])},${Ve(s[1])}`,i}function Oe(e,t,i){const s=e.mean.length;if(!s)return NaN;const o=void 0!==e.dx&&void 0!==e.x0?(t-e.x0)/e.dx:t/i*(s-1),n=Math.min(s-1,Math.max(0,Math.round(o)));return e.mean[n]}function Ue(e){let t=1/0,i=-1/0;for(const s of e)for(let e=0;e<s.min.length;e++)s.min[e]<t&&(t=s.min[e]),s.max[e]>i&&(i=s.max[e]);return[t,i]}const Re=[1/12,1/6,.25,.5,1,2,3,6,12,24,48,72,168,336,720,2160];function We(e,t){const i=[];for(let t=0;t<e.length;t++)Number.isFinite(e[t])&&i.push(e[t]);if(!i.length)return NaN;i.sort((e,t)=>e-t);const s=Math.min(1,Math.max(0,t))*(i.length-1),o=Math.floor(s);return o+1<i.length?i[o]+(i[o+1]-i[o])*(s-o):i[o]}const Ie={"card.no_entities":"No entities configured","card.not_found":"Entity not available","card.all_hidden":"All entities hidden","card.loading":"Loading history…","card.no_data":"No data in this time range","card.min":"Minimum","card.max":"Maximum","card.avg":"Average","card.toggle_series":"Show/hide line","card.now":"now","card.since":"since","card.back_to_now":"↻ Now","editor.section.daynight":"Day & night","editor.section.events":"Events","editor.events_help":"Pins on the time axis while an entity is in a certain state – e.g. window open, fireplace burning, heating on. Works with binary sensors, switches, input booleans and any entity with discrete states.","editor.add_event":"Add event","field.event_state":"State(s) to mark","field.event_lines":"Vertical lines into the graph","field.event_line":"Vertical line","field.event_pins":"Pins with icon","helper.event_pins":"Icon at the start of each event. Off: only the bars (and lines) remain. Pins closer than about 44 px are left out.","field.event_pin":"Pin","card.log_running":"Up","card.log_none":"no restarts","card.log_crash":"crash","card.log_background":"background","card.log_reload":"reload","card.log_last":"Last","card.log_after":"after","field.wall_display":"Wall display mode","helper.wall_display":"Light mode for weak devices: no stars, no zoom and no “Load all details”, whatever is set below.","field.session_log":"Show crash log","helper.session_log":"A small line on the card: how long the page has been running on this device, and how often it crashed or reloaded in the last 24 hours. One card per dashboard is enough. Stored only on the device.","field.zoom":"Scroll and zoom","helper.zoom":"One finger (or the mouse) drags back in time, two fingers zoom (on a computer: Ctrl + mouse wheel or trackpad pinch). Press and hold for the tooltip. The “Now” button returns to the live view.","field.zoom_hours":"Scroll back up to","helper.zoom_hours":"That much history is loaded – as 5-minute statistics, so it stays light (up to 10 days). Default: 168 h = 7 days. Entities without statistics can be scrolled back at most 24 hours (or the displayed time range, if longer).","field.day_night":"Show day and night","field.stars":"Stars","field.sun_times":"Sunrise / sunset","field.night_opacity":"Strength of the night","field.twilight_opacity":"Strength of morning / evening glow","field.day_opacity":"Strength of the day tint","field.stars_brightness":"Star brightness","field.stars_twinkle":"Twinkling stars","field.stars_density":"Star density","field.night_color":"Night colour","field.dawn_color":"Morning glow","field.dusk_color":"Evening glow","field.day_color":"Day tint","field.stars_color":"Star colour","editor.section.sky":"Sky colours","editor.section.compact":"Compact mode","field.compact_icon":"Show card icon","field.compact_names":"Show names","field.compact_graph":"Graph in the background","field.compact_animation":"Animate switching","field.compact_font_size":"Font size of the values","field.compact_name_size":"Font size of the name","field.text_color":"Text colour (names)","field.unavailable_text":"Text when unavailable","card.load_error":"History could not be loaded","field.font_size":"Font size of the value","field.raw_history":"Load all details","opt.tri_inherit":"Like the card","opt.tri_on":"On","opt.tri_off":"Off","field.x_axis":"Time labels","field.band":"Min/max band","field.peak_overflow":"Peaks may rise into the header","field.peak_percentile":"Normal graph area covers (% of values)","field.peak_margin":"Space above the highest peak","field.attribute":"Attribute (instead of the state)","editor.warn_attribute":"Attributes have no long-term statistics: the history incl. attributes is loaded for the whole time range, which puts more load on the system.","editor.section.advanced":"Advanced","editor.section.alert":"Alert","editor.alert_hint":"The whole card glows while a value reaches its alert threshold. Set thresholds per entity under “Alert”.","editor.custom_color":"Custom color","editor.theme_colors":"Theme colors","editor.line_color":"Line color","editor.preset":"Apply preset…","editor.jump":"Hard jump","editor.jump_help":"Color below / above this value","editor.below":"below","editor.above":"above","editor.drag":"Drag to reorder","editor.hidden_now":"currently hidden","editor.warn_no_statistics":"This sensor has no long-term statistics (no state_class). For time ranges above the statistics threshold, the raw history is loaded instead, which puts more load on the system.","editor.warn_min_max":"Minimum must be lower than maximum.","editor.warn_hide_range":"With these values the entity is always hidden.","editor.warn_hours":"Hours to show must be greater than 0.","preset.temperature":"Room temperature","preset.outdoor":"Outdoor temperature (jump at 0)","preset.heating":"Heating (jump at 95)","preset.humidity":"Humidity","preset.co2":"CO₂","preset.battery":"Battery","field.y_axis":"Y-axis labels","field.show_thresholds":"Lines at color jumps","field.show_extrema":"Show min / avg / max","field.legend_toggle":"Tap legend to hide lines","field.remember_compact":"Remember compact mode on this device","field.alert_above":"Alert at or above","field.alert_below":"Alert at or below","field.alert_style":"Alert effect","field.alert_color":"Alert color","editor.section.general":"General","editor.section.graph":"Graph","editor.section.data":"Data loading","editor.section.entities":"Entities","editor.section.interactions":"Interactions","editor.add_entity":"Add entity","editor.remove":"Remove","editor.move_up":"Move up","editor.move_down":"Move down","editor.color_scale":"Color scale","editor.color_scale_help":"Colors blend smoothly between the stops. Use the jump button on a stop to switch abruptly at that value (separate colors below / above).","editor.color_scale_help_step":"Each color applies from its value upwards; the first color also applies below.","editor.add_stop":"Add color stop","editor.visibility":"Visibility","field.name":"Name","field.icon":"Icon","field.graph":"Graph type","field.detail":"Detail","field.hours_to_show":"Hours to show","field.height":"Graph height","field.smoothing":"Smooth line","field.value_display":"Values in header","field.legend_icon":"Marker next to values","field.end_labels":"Labels at the end of the line","field.tooltip":"Tooltip on hover","field.compact":"Start in compact mode","field.statistics_threshold":"Use long-term statistics above (hours)","field.statistics_period":"Statistics resolution","field.limits_min":"Minimum (all scales)","field.limits_max":"Maximum (all scales)","field.theme":"Theme","field.tap_action":"Tap action","field.hold_action":"Hold action","field.double_tap_action":"Double tap action","field.entity":"Entity","field.unit":"Unit","field.decimals":"Decimals","field.color":"Line color (without color scale)","field.color_scale_mode":"Color scale mode","field.scale":"Scale group","field.min":"Minimum","field.max":"Maximum","field.fill":"Fill area","field.fill_gradient":"Fill coloring (with color scale)","field.line_width":"Line width","field.show_value":"Show value","field.show_graph":"Show in graph","field.hide_below":"Hide while below","field.hide_above":"Hide while above","field.hide_unavailable":"Hide while unavailable","field.value":"Value","opt.line":"Line","opt.none":"None","opt.detail_1":"Low (smooth average)","opt.detail_2":"High (keeps every peak)","opt.primary":"First entity only (like sensor card)","opt.all":"All entities","opt.dot":"Colored dot","opt.icon":"Icon","opt.value":"Current value","opt.icon_value":"Icon and value","opt.auto":"Automatic","opt.5minute":"5 minutes","opt.hour":"Hour","opt.day":"Day","opt.gradient":"Gradient","opt.step":"Steps","opt.fill_value":"By value (horizontal color bands)","opt.hover":"On hover","opt.glow":"Pulsing glow","opt.blink":"Blinking","opt.static":"Steady glow","opt.always":"Always","opt.fill_time":"Along time (vertical color bands)","helper.value_display":"Which values appear at the top: all entities, only the first one (big, like the sensor card) or none.","helper.legend_icon":"Marker in front of each name: colour dot or the entity icon.","helper.show_extrema":"Lowest, average and highest value of the shown time range, below each value.","helper.font_size":"Empty = automatic.","helper.unavailable_text":"Shown instead of e.g. “Unavailable”. Example: –","helper.detail":"Low: one averaged point per few pixels, smooth. High: minimum and maximum per pixel, so no short peak gets lost – also from the long-term statistics (in 5-minute steps).","helper.band":"Shaded area between the lowest and highest value around each line.","helper.peak_overflow":"Single spikes may rise behind the values at the top. The scale then follows the bulk of the values instead of the highest spike, so the rest of the graph is not squashed.","helper.peak_percentile":"This share of the values counts as normal and fills the lower 60 % of the graph. Lower = more is treated as a peak.","helper.peak_margin":"Free space between the highest peak and the card's top edge.","helper.end_labels":"Shown at the right end of each line.","helper.fill_gradient":"How the area under the line is coloured with a colour scale.","helper.show_thresholds":"Dashed lines with labels where a colour scale jumps.","helper.legend_toggle":"Tap a name at the top to hide or show its line.","helper.hours_to_show":"Time range of the graph. Also e.g. 0.5 or 168.","helper.height":"Empty: the graph takes the free height of the card.","helper.limits_min":"Fixed lower end of all scales. Empty = automatic.","helper.limits_max":"Fixed upper end of all scales. Empty = automatic.","helper.statistics_threshold":"Above this time range, the pre-aggregated long-term statistics are loaded instead of every single value. This is much faster and puts less load on Home Assistant.","helper.statistics_period":"Resolution of the statistics. Automatic: 5 minutes up to 3 days, hours up to 60 days, then days.","helper.theme":"Theme for this card only.","helper.compact":"Starts as one slim row with only the values.","helper.compact_on_tap":"Tapping the card switches between compact and full view.","helper.remember_compact":"This device remembers the last view of the card.","helper.compact_graph":"Draws the graph faintly behind the row. Loads the history.","helper.day_night":"Shades night and twilight in the graph, calculated from your home location.","helper.sun_times":"Small sunrise / sunset marks with the time.","helper.raw_history":"Loads every single value for the whole time range instead of statistics. Usually not needed: with detail “High” the peaks are already drawn from the statistics. Only for peaks shorter than 5 minutes that must be exact – puts much more load on Home Assistant and the display.","helper.attribute":"Shows an attribute instead of the state, e.g. the target temperature of a thermostat.","helper.scale":"Entities with the same name share a y-axis, e.g. “temp”. Empty = shared default axis.","helper.min":"Fixed lower end of this entity's scale.","helper.max":"Fixed upper end of this entity's scale.","helper.hide_below":"The entity is hidden completely (and not loaded) while the value is below.","helper.hide_above":"The entity is hidden completely (and not loaded) while the value is above.","helper.alert_above":"The whole card glows while the value is at or above.","helper.alert_below":"The whole card glows while the value is at or below.","helper.decimals":"Empty = the entity's display precision.","helper.show_value":"Show the value at the top.","helper.show_graph":"Draw a line for this entity.","helper.event_state":"Comma-separated, e.g. on, heat. Default: on","editor.section.display":"Values & labels","editor.section.scale":"Scale & peaks","field.event_color":"Colour","field.sky_top":"Night sky at the top","helper.sky_top":"Stars only in the upper part and the night strongest there, lighter towards the bottom. Keeps the area behind the lines calm.","field.stars_style":"Bright stars","helper.stars_style":"Look of the few bright stars; the many faint ones are always small dots.","opt.stars_dot":"Dots","opt.stars_glow":"Soft glow","opt.stars_sparkle":"Sparkle","editor.section.colors":"Colours","editor.section.entity_graph":"Graph","editor.section.entity_display":"Display","field.compact_on_tap":"Switch by tapping the card","editor.entities_help":"Drag to reorder. Open an entity for colours, colour scale, visibility and alert."},je={en:Ie,de:{"card.no_entities":"Keine Entitäten konfiguriert","card.not_found":"Entität nicht verfügbar","card.all_hidden":"Alle Entitäten ausgeblendet","card.loading":"Verlauf wird geladen …","card.no_data":"Keine Daten in diesem Zeitraum","card.min":"Minimum","card.max":"Maximum","card.avg":"Durchschnitt","card.toggle_series":"Linie ein-/ausblenden","card.now":"jetzt","card.since":"seit","card.back_to_now":"↻ Jetzt","editor.section.daynight":"Tag & Nacht","editor.section.events":"Ereignisse","editor.events_help":"Pins am Zeitstrahl, solange eine Entität einen bestimmten Zustand hat – z. B. Fenster offen, Kamin brennt, Heizung an. Geht mit Binärsensoren, Schaltern, Input-Booleans und jeder Entität mit festen Zuständen.","editor.add_event":"Ereignis hinzufügen","field.event_state":"Markierte Zustände","field.event_lines":"Senkrechte Linien ins Diagramm","field.event_line":"Senkrechte Linie","field.event_pins":"Pins mit Symbol","helper.event_pins":"Symbol am Beginn jedes Ereignisses. Aus: Es bleiben nur die Balken (und Linien). Pins, die näher als etwa 44 px beieinanderliegen, werden weggelassen.","field.event_pin":"Pin","card.log_running":"Läuft","card.log_none":"keine Neustarts","card.log_crash":"Absturz","card.log_background":"Hintergrund","card.log_reload":"Neuladen","card.log_last":"Zuletzt","card.log_after":"nach","field.wall_display":"Wanddisplay-Modus","helper.wall_display":"Sparmodus für schwache Geräte: keine Sterne, kein Zoom und kein „Alle Detaildaten laden“, egal was unten eingestellt ist.","field.session_log":"Absturzprotokoll anzeigen","helper.session_log":"Eine kleine Zeile auf der Karte: wie lange die Seite auf diesem Gerät schon läuft und wie oft sie in den letzten 24 Stunden abgestürzt ist oder neu geladen wurde. Eine Karte pro Dashboard genügt. Wird nur auf dem Gerät gespeichert.","field.zoom":"Scrollen und zoomen","helper.zoom":"Mit einem Finger (oder der Maus) in die Vergangenheit ziehen, mit zwei Fingern zoomen (am Computer: Strg + Mausrad oder Trackpad-Pinch). Für den Tooltip kurz gedrückt halten. Der Knopf „Jetzt“ springt zurück zur Live-Ansicht.","field.zoom_hours":"Zurückscrollen bis","helper.zoom_hours":"So viel Verlauf wird geladen – als 5-Minuten-Statistik, damit es leicht bleibt (bis 10 Tage). Standard: 168 h = 7 Tage. Entitäten ohne Statistik lassen sich höchstens 24 Stunden zurückscrollen (oder den angezeigten Zeitraum, falls länger).","field.day_night":"Tag und Nacht anzeigen","field.stars":"Sterne","field.sun_times":"Sonnenauf-/-untergang","field.night_opacity":"Stärke der Nacht","field.twilight_opacity":"Stärke von Morgen-/Abendrot","field.day_opacity":"Stärke der Tagesfarbe","field.stars_brightness":"Helligkeit der Sterne","field.stars_twinkle":"Funkelnde Sterne","field.stars_density":"Dichte der Sterne","field.night_color":"Nachtfarbe","field.dawn_color":"Morgenrot","field.dusk_color":"Abendrot","field.day_color":"Tagesfarbe","field.stars_color":"Sternfarbe","editor.section.sky":"Himmelsfarben","editor.section.compact":"Kompaktmodus","field.compact_icon":"Kartensymbol anzeigen","field.compact_names":"Namen anzeigen","field.compact_graph":"Verlauf im Hintergrund","field.compact_animation":"Umschalten animieren","field.compact_font_size":"Schriftgröße der Werte","field.compact_name_size":"Schriftgröße des Namens","field.text_color":"Textfarbe (Namen)","field.unavailable_text":"Text bei Nichtverfügbarkeit","card.load_error":"Verlauf konnte nicht geladen werden","field.font_size":"Schriftgröße des Werts","field.raw_history":"Alle Detaildaten laden","opt.tri_inherit":"Wie Karte","opt.tri_on":"An","opt.tri_off":"Aus","field.x_axis":"Zeitachse","field.band":"Min/Max-Band","field.peak_overflow":"Spitzen dürfen in den Kopf ragen","field.peak_percentile":"Normaler Diagrammbereich umfasst (% der Werte)","field.peak_margin":"Abstand über der höchsten Spitze","field.attribute":"Attribut (statt des Zustands)","editor.warn_attribute":"Attribute haben keine Langzeitstatistik: Für den ganzen Zeitraum wird die History inklusive Attribute geladen – das belastet das System stärker.","editor.section.advanced":"Erweitert","editor.section.alert":"Alarm","editor.alert_hint":"Die ganze Karte leuchtet, solange ein Wert seinen Alarm-Schwellwert erreicht. Schwellwerte legst du pro Entität unter „Alarm“ fest.","editor.custom_color":"Eigene Farbe","editor.theme_colors":"Design-Farben","editor.line_color":"Linienfarbe","editor.preset":"Vorlage anwenden …","editor.jump":"Harter Sprung","editor.jump_help":"Farbe unter / über diesem Wert","editor.below":"unter","editor.above":"über","editor.drag":"Zum Sortieren ziehen","editor.hidden_now":"gerade ausgeblendet","editor.warn_no_statistics":"Dieser Sensor hat keine Langzeitstatistik (keine state_class). Bei Zeiträumen über der Statistik-Schwelle wird stattdessen die Roh-History geladen – das belastet das System stärker.","editor.warn_min_max":"Das Minimum muss kleiner als das Maximum sein.","editor.warn_hide_range":"Mit diesen Werten ist die Entität immer ausgeblendet.","editor.warn_hours":"Die angezeigten Stunden müssen größer als 0 sein.","preset.temperature":"Raumtemperatur","preset.outdoor":"Außentemperatur (Sprung bei 0)","preset.heating":"Heizung (Sprung bei 95)","preset.humidity":"Luftfeuchte","preset.co2":"CO₂","preset.battery":"Akku","field.y_axis":"Y-Achsen-Beschriftung","field.show_thresholds":"Linien an Farbsprüngen","field.show_extrema":"Min / Ø / Max anzeigen","field.legend_toggle":"Legende antippen blendet Linien aus","field.remember_compact":"Kompaktmodus auf diesem Gerät merken","field.alert_above":"Alarm ab (größer/gleich)","field.alert_below":"Alarm bis (kleiner/gleich)","field.alert_style":"Alarm-Effekt","field.alert_color":"Alarmfarbe","editor.section.general":"Allgemein","editor.section.graph":"Diagramm","editor.section.data":"Datenabfrage","editor.section.entities":"Entitäten","editor.section.interactions":"Interaktionen","editor.add_entity":"Entität hinzufügen","editor.remove":"Entfernen","editor.move_up":"Nach oben","editor.move_down":"Nach unten","editor.color_scale":"Farbskala","editor.color_scale_help":"Zwischen den Stufen gehen die Farben fließend ineinander über. Mit dem Sprung-Knopf an einer Stufe wechselt die Farbe bei diesem Wert hart (getrennte Farben darunter / darüber).","editor.color_scale_help_step":"Jede Farbe gilt ab ihrem Wert aufwärts; die erste Farbe gilt auch darunter.","editor.add_stop":"Farbstufe hinzufügen","editor.visibility":"Sichtbarkeit","field.name":"Name","field.icon":"Symbol","field.graph":"Diagrammtyp","field.detail":"Detailgrad","field.hours_to_show":"Angezeigte Stunden","field.height":"Diagrammhöhe","field.smoothing":"Linie glätten","field.value_display":"Werte in der Kopfzeile","field.legend_icon":"Markierung neben den Werten","field.end_labels":"Beschriftung am Linienende","field.tooltip":"Tooltip beim Überfahren","field.compact":"Im Kompaktmodus starten","field.statistics_threshold":"Langzeitstatistik verwenden ab (Stunden)","field.statistics_period":"Auflösung der Statistik","field.limits_min":"Minimum (alle Skalen)","field.limits_max":"Maximum (alle Skalen)","field.theme":"Design","field.tap_action":"Aktion beim Tippen","field.hold_action":"Aktion beim Halten","field.double_tap_action":"Aktion bei Doppeltippen","field.entity":"Entität","field.unit":"Einheit","field.decimals":"Nachkommastellen","field.color":"Linienfarbe (ohne Farbskala)","field.color_scale_mode":"Art der Farbskala","field.scale":"Skalengruppe","field.min":"Minimum","field.max":"Maximum","field.fill":"Fläche füllen","field.fill_gradient":"Färbung der Füllung (mit Farbskala)","field.line_width":"Linienstärke","field.show_value":"Wert anzeigen","field.show_graph":"Im Diagramm anzeigen","field.hide_below":"Ausblenden, solange unter","field.hide_above":"Ausblenden, solange über","field.hide_unavailable":"Ausblenden, solange nicht verfügbar","field.value":"Wert","opt.line":"Linie","opt.none":"Keine","opt.detail_1":"Niedrig (geglätteter Mittelwert)","opt.detail_2":"Hoch (alle Spitzen bleiben erhalten)","opt.primary":"Nur erste Entität (wie Sensorkarte)","opt.all":"Alle Entitäten","opt.dot":"Farbiger Punkt","opt.icon":"Symbol","opt.value":"Aktueller Wert","opt.icon_value":"Symbol und Wert","opt.auto":"Automatisch","opt.5minute":"5 Minuten","opt.hour":"Stunde","opt.day":"Tag","opt.gradient":"Verlauf","opt.step":"Stufen","opt.fill_value":"Nach Wert (horizontale Farbbänder)","opt.hover":"Beim Überfahren","opt.glow":"Pulsierendes Leuchten","opt.blink":"Blinken","opt.static":"Dauerhaftes Leuchten","opt.always":"Immer","opt.fill_time":"Entlang der Zeit (vertikale Farbbänder)","helper.value_display":"Welche Werte oben stehen: alle Entitäten, nur die erste (groß, wie bei der Sensorkarte) oder keine.","helper.legend_icon":"Markierung vor jedem Namen: Farbpunkt oder das Symbol der Entität.","helper.show_extrema":"Niedrigster, durchschnittlicher und höchster Wert im angezeigten Zeitraum, unter jedem Wert.","helper.font_size":"Leer = automatisch.","helper.unavailable_text":"Wird statt z. B. „Nicht verfügbar“ angezeigt. Beispiel: –","helper.detail":"Niedrig: ein gemittelter Punkt alle paar Pixel, glatt. Hoch: Minimum und Maximum pro Pixel, so geht keine kurze Spitze verloren – auch aus den Langzeitstatistiken (in 5-Minuten-Schritten).","helper.band":"Schattierte Fläche zwischen niedrigstem und höchstem Wert um jede Linie.","helper.peak_overflow":"Einzelne Spitzen dürfen hinter die Werte oben ragen. Die Skala richtet sich dann nach den meisten Werten statt nach der höchsten Spitze, so wird der Rest des Diagramms nicht gestaucht.","helper.peak_percentile":"Dieser Anteil der Werte gilt als normal und füllt die unteren 60 % des Diagramms. Kleiner = mehr gilt als Spitze.","helper.peak_margin":"Freier Abstand zwischen der höchsten Spitze und dem oberen Kartenrand.","helper.end_labels":"Wird am rechten Ende jeder Linie angezeigt.","helper.fill_gradient":"Wie die Fläche unter der Linie mit einer Farbskala gefärbt wird.","helper.show_thresholds":"Gestrichelte Linien mit Beschriftung, wo eine Farbskala springt.","helper.legend_toggle":"Tippe oben auf einen Namen, um seine Linie aus- oder einzublenden.","helper.hours_to_show":"Zeitraum des Diagramms. Auch z. B. 0,5 oder 168.","helper.height":"Leer: Das Diagramm nimmt die freie Höhe der Karte ein.","helper.limits_min":"Festes unteres Ende aller Skalen. Leer = automatisch.","helper.limits_max":"Festes oberes Ende aller Skalen. Leer = automatisch.","helper.statistics_threshold":"Ab diesem Zeitraum werden die vorab zusammengefassten Langzeitstatistiken statt jedes einzelnen Werts geladen. Das ist viel schneller und belastet Home Assistant weniger.","helper.statistics_period":"Auflösung der Statistiken. Automatisch: 5 Minuten bis 3 Tage, Stunden bis 60 Tage, danach Tage.","helper.theme":"Design nur für diese Karte.","helper.compact":"Startet als eine schmale Zeile nur mit den Werten.","helper.compact_on_tap":"Tippen auf die Karte wechselt zwischen kompakter und voller Ansicht.","helper.remember_compact":"Dieses Gerät merkt sich die zuletzt gewählte Ansicht.","helper.compact_graph":"Zeichnet das Diagramm blass hinter die Zeile. Lädt dafür den Verlauf.","helper.day_night":"Schattiert Nacht und Dämmerung im Diagramm, berechnet aus deinem Heimstandort.","helper.sun_times":"Kleine Markierungen für Sonnenauf- und -untergang mit Uhrzeit.","helper.raw_history":"Lädt jeden einzelnen Wert für den ganzen Zeitraum statt Statistiken. Meist unnötig: Mit Detailgrad „Hoch“ werden die Spitzen schon aus den Statistiken gezeichnet. Nur für Spitzen unter 5 Minuten, die exakt sein müssen – belastet Home Assistant und das Display deutlich stärker.","helper.attribute":"Zeigt ein Attribut statt des Zustands, z. B. die Solltemperatur eines Thermostats.","helper.scale":"Entitäten mit demselben Namen teilen sich eine Y-Achse, z. B. „temp“. Leer = gemeinsame Standardachse.","helper.min":"Festes unteres Ende der Skala dieser Entität.","helper.max":"Festes oberes Ende der Skala dieser Entität.","helper.hide_below":"Die Entität wird ganz ausgeblendet (und nicht geladen), solange der Wert darunter liegt.","helper.hide_above":"Die Entität wird ganz ausgeblendet (und nicht geladen), solange der Wert darüber liegt.","helper.alert_above":"Die ganze Karte leuchtet, solange der Wert gleich oder darüber ist.","helper.alert_below":"Die ganze Karte leuchtet, solange der Wert gleich oder darunter ist.","helper.decimals":"Leer = Anzeigegenauigkeit der Entität.","helper.show_value":"Den Wert oben anzeigen.","helper.show_graph":"Für diese Entität eine Linie zeichnen.","helper.event_state":"Mit Komma getrennt, z. B. on, heat. Standard: on","editor.section.display":"Werte & Beschriftung","editor.section.scale":"Skala & Spitzen","field.event_color":"Farbe","field.sky_top":"Nachthimmel oben","helper.sky_top":"Sterne nur im oberen Teil, dort ist die Nacht am kräftigsten und wird nach unten heller. So bleibt der Bereich hinter den Linien ruhig.","field.stars_style":"Helle Sterne","helper.stars_style":"Aussehen der wenigen hellen Sterne; die vielen schwachen sind immer kleine Punkte.","opt.stars_dot":"Punkte","opt.stars_glow":"Weicher Schein","opt.stars_sparkle":"Funkeln","editor.section.colors":"Farben","editor.section.entity_graph":"Diagramm","editor.section.entity_display":"Anzeige","field.compact_on_tap":"Durch Tippen auf die Karte umschalten","editor.entities_help":"Zum Sortieren ziehen. Öffne eine Entität für Farben, Farbskala, Sichtbarkeit und Alarm."}};function Be(e,t){const i=(e?.locale?.language??e?.language??"en").split("-")[0];return je[i]?.[t]??Ie[t]??t}const Ge=new Map;function Ke(e,t,i){if(!Number.isFinite(t))return"–";const s=function(e){const t=e?.locale?.language??e?.language??"en";switch(e?.locale?.number_format){case"comma_decimal":return"en-US";case"decimal_comma":return"de-DE";case"space_comma":return"fr-FR";case"system":return;default:return t}}(e),o="none"===e?.locale?.number_format,n=`${s}|${i}|${o}`;let r=Ge.get(n);return r||(r=new Intl.NumberFormat(s,{useGrouping:!o,...void 0!==i?{minimumFractionDigits:i,maximumFractionDigits:i}:{maximumFractionDigits:2}}),Ge.set(n,r)),r.format(t)}const Xe=new Map;function Ze(e,t,i){const s=e?.locale?.language??e?.language??"en",o=e?.locale?.time_format,n=`${s}|${o}|${i}`;let r=Xe.get(n);if(!r){const e="12"===o||"24"!==o&&void 0;r=new Intl.DateTimeFormat(s,{...i?{day:"2-digit",month:"2-digit"}:{},hour:"2-digit",minute:"2-digit",hour12:e}),Xe.set(n,r)}return r.format(t)}const qe=[{id:"temperature",stops:[{value:0,color:"#2196f3"},{value:18,color:"#4caf50"},{value:24,color:"#ff9800"},{value:30,color:"#f44336"}]},{id:"outdoor",stops:[{value:0,color:"#2196f3"},{value:0,color:"#4caf50"},{value:25,color:"#ff9800"},{value:35,color:"#f44336"}]},{id:"heating",stops:[{value:20,color:"#2196f3"},{value:95,color:"#ff9800"},{value:95,color:"#8b0000"}]},{id:"humidity",mode:"step",stops:[{value:0,color:"#ff9800"},{value:40,color:"#4caf50"},{value:60,color:"#2196f3"},{value:70,color:"#3f51b5"}]},{id:"co2",stops:[{value:400,color:"#4caf50"},{value:800,color:"#4caf50"},{value:1200,color:"#ffc107"},{value:1600,color:"#ff9800"},{value:2e3,color:"#f44336"}]},{id:"battery",stops:[{value:15,color:"#f44336"},{value:15,color:"#ff9800"},{value:40,color:"#ffc107"},{value:60,color:"#4caf50"}]}];function Ye(e,t="gradient"){if(!e?.length)return[];const i=[];if("step"===t)for(let t=1;t<e.length;t++)e[t].color!==e[t-1].color&&i.push(Number(e[t].value));else for(let t=0;t+1<e.length;t++)Number(e[t].value)===Number(e[t+1].value)&&e[t].color!==e[t+1].color&&i.push(Number(e[t].value));return[...new Set(i)]}const Je=["#44739e","#984ea3","#00d2d5","#ff7f00","#af8d00","#7f80cd","#b3e900","#c42e60","#a65628","#f781bf","#8dd3c7","#bebada"];function Qe(e){return e<=0?"var(--accent-color)":`var(--graph-color-${e+1}, ${Je[(e-1)%Je.length]})`}const et=Math.PI/180;function tt(e,t,i){const s=e/864e5+2440587.5-2451545,o=(357.529+.98560028*s)*et,n=(280.459+.98564736*s+1.915*Math.sin(o)+.02*Math.sin(2*o))*et,r=(23.439-36e-8*s)*et,a=Math.atan2(Math.cos(r)*Math.sin(n),Math.cos(n)),l=Math.asin(Math.sin(r)*Math.sin(n)),h=(15*((18.697374558+24.06570982441908*s)%24)+i)*et-a,c=t*et;return Math.asin(Math.sin(c)*Math.sin(l)+Math.cos(c)*Math.cos(l)*Math.cos(h))/et}const it=-.833,st=-12;function ot(e){if(e>=it)return 0;if(e<=st)return 1;const t=(it-e)/11.167;return t*t*(3-2*t)}function nt(e){let t=e>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)%1e6/1e6)}const rt=e=>{const t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function at(e){const t=e<=-1?rt((e-st)/11):1-rt((e+1)/9);return{night:ot(e),twilight:t,day:rt(e/8)}}const lt=e=>"number"==typeof e?e<1e11?1e3*e:e:Date.parse(String(e));class ht{constructor(e,t,i,s){this.hass=e,this.entities=t,this.hours=i,this.onChange=s,this.data=new Map,this.disposed=!1,this.scheduled=!1,this.wasDisconnected=!1,this.version=0,this.onDisconnected=()=>{this.unsub=void 0,this.wasDisconnected=!0},this.onReady=()=>{if(!this.wasDisconnected||this.disposed)return;this.wasDisconnected=!1;let e=Date.now()-36e5*this.hours;for(const t of this.data.values())t.t.length&&(e=Math.max(e,t.t[t.t.length-1]));this.subscribe(e)};for(const e of t)this.data.set(e,{t:[],s:[]})}series(e){return this.data.get(e)??{t:[],s:[]}}start(){if(!this.entities.length)return;this.subscribe(Date.now()-36e5*this.hours);const e=this.hass.connection;"function"==typeof e?.addEventListener&&(e.addEventListener("disconnected",this.onDisconnected),e.addEventListener("ready",this.onReady)),this.timer=window.setInterval(()=>this.prune(),6e5)}subscribe(e){this.hass.connection.subscribeMessage(e=>this.onMessage(e),{type:"history/stream",entity_ids:this.entities,start_time:new Date(e).toISOString(),minimal_response:!0,no_attributes:!0,significant_changes_only:!0},{resubscribe:!1}).then(e=>{this.disposed?e().catch(()=>{}):this.unsub=e},e=>console.warn("best-number-card: event history failed",e))}onMessage(e){if(!e?.states)return;let t=!1;for(const[i,s]of Object.entries(e.states)){const e=this.data.get(i);if(e)for(const i of s){const s=lt(i.lu??i.lc);if(!Number.isFinite(s))continue;const o=e.t.length;o&&s<=e.t[o-1]||(o&&e.s[o-1]===i.s||(e.t.push(s),e.s.push(i.s),t=!0))}}t&&(this.version++,this.scheduled||(this.scheduled=!0,queueMicrotask(()=>{this.scheduled=!1,this.disposed||this.onChange()})))}prune(){const e=Date.now()-36e5*this.hours;for(const t of this.data.values()){let i=0;for(;i+1<t.t.length&&t.t[i+1]<=e;)i++;i>0&&(t.t.splice(0,i),t.s.splice(0,i))}}dispose(){this.disposed=!0,clearInterval(this.timer);const e=this.hass.connection;"function"==typeof e?.removeEventListener&&(e.removeEventListener("disconnected",this.onDisconnected),e.removeEventListener("ready",this.onReady)),this.unsub?.().catch(()=>{})}}const ct="best-number-card:session",dt="best-number-card:session-log";function pt(e,t){try{const i=e.getItem(t);return i?JSON.parse(i):void 0}catch{return}}function ut(e,t,i){try{e.setItem(t,JSON.stringify(i))}catch{}}function mt(e){const t=pt(e,dt);let i=Array.isArray(t)?t:[];const s=pt(e,ct);if(s&&Number.isFinite(s.start)&&Number.isFinite(s.last)){const t=s.closed?"reload":s.hidden?"background":"crash";i=[{start:s.start,last:s.last,end:t},...i].slice(0,50),ut(e,dt,i)}return i}let ft;function _t(){if(ft)return ft;let e;try{e=window.localStorage,e.getItem(ct)}catch{return ft={start:Date.now(),log:[]}}const t=Math.round(performance.timeOrigin||Date.now());ft={start:t,log:mt(e)};let i=!1;const s=()=>ut(e,ct,{start:t,last:Date.now(),hidden:"hidden"===document.visibilityState,closed:i});return s(),window.setInterval(s,3e4),document.addEventListener("visibilitychange",s),window.addEventListener("pagehide",()=>{i=!0,s()}),window.addEventListener("pageshow",()=>{i=!1,s()}),ft}const gt="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",vt="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",bt={number:{mode:"box",step:"any"}},wt=[["red","#f44336"],["pink","#e91e63"],["purple","#926bc7"],["deep-purple","#6e41ab"],["indigo","#3f51b5"],["blue","#2196f3"],["light-blue","#03a9f4"],["cyan","#00bcd4"],["teal","#009688"],["green","#4caf50"],["light-green","#8bc34a"],["lime","#cddc39"],["yellow","#ffeb3b"],["amber","#ffc107"],["orange","#ff9800"],["deep-orange","#ff6f22"],["brown","#795548"],["grey","#9e9e9e"],["blue-grey","#607d8b"],["black","#000000"]],yt=e=>null!=e&&""!==e;function xt(e,t,i="opt."){return{select:{mode:"dropdown",options:t.map(t=>({value:String(t),label:Be(e,`${i}${t}`)}))}}}function $t(e){const t={};for(const[i,s]of Object.entries(e))null!=s&&""!==s&&(t[i]=s);return t}class kt extends le{constructor(){super(...arguments),this._expanded=-1,this._picker=null,this._resolve=e=>me(e,this),this._l=e=>Be(this.hass,e),this._computeLabel=e=>this._l(`field.${e.name}`),this._computeHelper=e=>{const t=`helper.${e.name}`,i=this._l(t);return i===t?void 0:i}}setConfig(e){const t=(e.entities??[]).map(e=>"string"==typeof e?{entity:e}:e);this._config={...e,entities:t}}connectedCallback(){super.connectedCallback();const e=e=>customElements.get(e)?.getConfigElement?.();customElements.get("ha-form")||e("hui-button-card"),customElements.get("ha-entity-picker")||e("hui-entities-card")}_emit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}get _hours(){return Number(this._config?.hours_to_show??24)}get _usesStatistics(){return this._hours>Number(this._config?.statistics_threshold??6)}_defaults(){const e=!!this.hass?.themes?.darkMode;return{graph:"line",detail:1,hours_to_show:24,smoothing:!0,tooltip:!0,compact:!1,remember_compact:!0,statistics_threshold:6,statistics_period:"auto",end_labels:"none",legend_icon:"dot",fill_gradient:"value",y_axis:"hover",x_axis:"hover",band:!1,peak_overflow:!1,peak_percentile:95,wall_display:!1,session_log:!1,zoom:!1,zoom_hours:168,show_thresholds:!1,show_extrema:!1,legend_toggle:!0,compact_icon:!1,compact_names:!1,compact_graph:!1,compact_animation:!0,day_night:!1,stars:!0,sun_times:!0,sky_top:!0,stars_style:"glow",night_opacity:e?55:13,twilight_opacity:e?30:20,day_opacity:e?8:6,stars_brightness:80,stars_twinkle:50,stars_density:100,peak_margin:12,value_display:1===this._config.entities.length?"primary":"all"}}_sections(){const e=this.hass,t=this._config,i=this._cardData(),s="none"!==i.graph,o=t.entities.some(e=>e.color_scale?.length),n=t.entities.length>1,r="toggle-compact"===t.tap_action?.action,a=e=>({type:"grid",name:"",schema:e}),l=(e,t)=>({number:{mode:"box",min:e,max:t,step:1,unit_of_measurement:"px"}}),h=(e,t,i=1)=>({number:{mode:"slider",min:e,max:t,step:i,unit_of_measurement:"%"}});return{general:[a([{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]),{name:"value_display",selector:xt(e,["all","primary","none"])},..."all"===i.value_display||n?[{name:"legend_icon",selector:xt(e,["dot","icon","none"])}]:[],a([{name:"font_size",selector:l(8,96)},{name:"unavailable_text",selector:{text:{}}}]),...s?[{name:"show_extrema",selector:{boolean:{}}}]:[],{name:"wall_display",selector:{boolean:{}}},{name:"session_log",selector:{boolean:{}}}],graph:[a([{name:"graph",selector:xt(e,["line","none"])},...s?[{name:"hours_to_show",selector:{number:{mode:"box",min:.1,step:"any",unit_of_measurement:"h"}}}]:[]]),...s?[{name:"detail",selector:xt(e,["1","2"],"opt.detail_")},a([{name:"y_axis",selector:xt(e,["hover","always","none"])},{name:"x_axis",selector:xt(e,["hover","always","none"])}]),{name:"end_labels",selector:xt(e,["none","value","icon","icon_value"])},{name:"zoom",selector:{boolean:{}}},...t.zoom?[{name:"zoom_hours",selector:{number:{mode:"box",min:1,max:2160,step:1,unit_of_measurement:"h"}}}]:[],a([{name:"smoothing",selector:{boolean:{}}},{name:"band",selector:{boolean:{}}},{name:"tooltip",selector:{boolean:{}}},...n?[{name:"legend_toggle",selector:{boolean:{}}}]:[]]),...o?[{name:"fill_gradient",selector:xt(e,["value","time"],"opt.fill_")},{name:"show_thresholds",selector:{boolean:{}}}]:[],{type:"expandable",flatten:!0,title:this._l("editor.section.scale"),expanded:!!t.peak_overflow||yt(t.limits?.min)||yt(t.limits?.max)||yt(t.height),schema:[{name:"peak_overflow",selector:{boolean:{}}},...t.peak_overflow?[{name:"peak_percentile",selector:h(80,100)},{name:"peak_margin",selector:l(0,200)}]:[],a([{name:"limits_min",selector:bt},{name:"limits_max",selector:bt}]),{name:"height",selector:{number:{mode:"box",min:20,step:1,unit_of_measurement:"px"}}}]}]:[]],daynight:[{name:"day_night",selector:{boolean:{}}},...t.day_night?[a([{name:"stars",selector:{boolean:{}}},{name:"sun_times",selector:{boolean:{}}}]),{name:"sky_top",selector:{boolean:{}}},...!1!==t.stars?[{name:"stars_style",selector:xt(e,["dot","glow","sparkle"],"opt.stars_")}]:[],{name:"night_opacity",selector:h(5,90)},{name:"twilight_opacity",selector:h(0,80)},...t.day_color?[{name:"day_opacity",selector:h(0,50)}]:[],...!1!==t.stars?[{name:"stars_brightness",selector:h(10,100)},{name:"stars_twinkle",selector:h(0,100)},{name:"stars_density",selector:h(10,300,5)}]:[]]:[]],compact:[{name:"compact",selector:{boolean:{}}},{name:"compact_on_tap",selector:{boolean:{}}},...t.compact||r?[...r?[{name:"compact_animation",selector:{boolean:{}}}]:[],{name:"remember_compact",selector:{boolean:{}}},a([{name:"compact_icon",selector:{boolean:{}}},{name:"compact_names",selector:{boolean:{}}}]),...s?[{name:"compact_graph",selector:{boolean:{}}}]:[],a([{name:"compact_font_size",selector:l(8,72)},{name:"compact_name_size",selector:l(8,72)}])]:[]],interactions:[...r?[]:[{name:"tap_action",selector:{ui_action:{}}}],{name:"hold_action",selector:{ui_action:{}}},{name:"double_tap_action",selector:{ui_action:{}}}],advanced:[...s?[{name:"statistics_threshold",selector:{number:{mode:"box",min:0,step:"any",unit_of_measurement:"h"}}},...this._usesStatistics?[{name:"statistics_period",selector:xt(e,["auto","5minute","hour","day"])}]:[]]:[],{name:"theme",selector:{theme:{}}}]}}_section(e,t,i,s=G,o=!1){return I`<ha-expansion-panel outlined .header=${t} .expanded=${o} class="section">
      <ha-icon slot="leading-icon" .icon=${e}></ha-icon>
      <div class="section-body">
        ${i.length?I`<ha-form
              .hass=${this.hass}
              .data=${this._cardData()}
              .schema=${i}
              .computeLabel=${this._computeLabel}
              .computeHelper=${this._computeHelper}
              @value-changed=${this._cardChanged}
            ></ha-form>`:G}
        ${s}
      </div>
    </ha-expansion-panel>`}_cardData(){const e=this._config;return{...this._defaults(),...e,detail:String(e.detail??1),limits_min:e.limits?.min,limits_max:e.limits?.max,compact_on_tap:"toggle-compact"===e.tap_action?.action}}_cardChanged(e){e.stopPropagation();const{limits_min:t,limits_max:i,compact_on_tap:s,entities:o,...n}=e.detail.value,r={...n,entities:this._config.entities},a=$t({min:t,max:i});Object.keys(a).length?r.limits=a:delete r.limits,s?r.tap_action={action:"toggle-compact"}:"toggle-compact"===r.tap_action?.action&&delete r.tap_action,void 0!==r.detail&&(r.detail=Number(r.detail));for(const[e,t]of Object.entries(this._defaults()))r[e]!==t||e in this._config||delete r[e];this._emit($t(r))}_cardWarnings(){const e=this._config,t=[];return!yt(e.hours_to_show)||Number(e.hours_to_show)>0||t.push(this._l("editor.warn_hours")),yt(e.limits?.min)&&yt(e.limits?.max)&&Number(e.limits.min)>=Number(e.limits.max)&&t.push(this._l("editor.warn_min_max")),t}_entitySchema(e){const t=this.hass,i=e=>({type:"grid",name:"",schema:e}),s=!!e.color_scale?.length,o="none"!==this._config.graph,n=o&&!1!==e.show_graph,r=xt(t,["inherit","on","off"],"opt.tri_");return[{name:"entity",selector:{entity:{}}},i([{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]),{type:"expandable",flatten:!0,title:this._l("editor.section.entity_display"),expanded:!1===e.show_value||yt(e.font_size)||yt(e.unit)||yt(e.decimals)||!!e.attribute,schema:[i([{name:"show_value",selector:{boolean:{}}},...o?[{name:"show_extrema",selector:r}]:[]]),i([{name:"font_size",selector:{number:{mode:"box",min:8,max:96,step:1,unit_of_measurement:"px"}}},{name:"decimals",selector:{number:{mode:"box",min:0,max:6,step:1}}},{name:"unit",selector:{text:{}}},{name:"unavailable_text",selector:{text:{}}}]),{name:"attribute",selector:{attribute:{entity_id:e.entity}}}]},...o?[{type:"expandable",flatten:!0,title:this._l("editor.section.entity_graph"),expanded:!1===e.show_graph||!!e.raw_history,schema:[{name:"show_graph",selector:{boolean:{}}},...n?[...e.attribute?[]:[{name:"raw_history",selector:{boolean:{}}}],i([{name:"band",selector:r},{name:"peak_overflow",selector:r},{name:"line_width",selector:{number:{mode:"box",min:.5,max:12,step:.5,unit_of_measurement:"px"}}},{name:"fill",selector:{boolean:{}}}]),...s&&!1!==e.fill?[{name:"fill_gradient",selector:xt(t,["value","time"],"opt.fill_")}]:[],{name:"scale",selector:{text:{}}},i([{name:"min",selector:bt},{name:"max",selector:bt}])]:[]]}]:[]]}_entityRulesSchema(e){const t=e=>({type:"grid",name:"",schema:e});return[{type:"expandable",flatten:!0,title:this._l("editor.visibility"),expanded:yt(e.hide_below)||yt(e.hide_above)||!!e.hide_unavailable,schema:[t([{name:"hide_below",selector:bt},{name:"hide_above",selector:bt}]),{name:"hide_unavailable",selector:{boolean:{}}}]},{type:"expandable",flatten:!0,title:this._l("editor.section.alert"),expanded:yt(e.alert_above)||yt(e.alert_below),schema:[t([{name:"alert_above",selector:bt},{name:"alert_below",selector:bt}])]}]}_entityWarnings(e){const t=[];yt(e.min)&&yt(e.max)&&Number(e.min)>=Number(e.max)&&t.push(this._l("editor.warn_min_max")),yt(e.hide_below)&&yt(e.hide_above)&&Number(e.hide_below)>=Number(e.hide_above)&&t.push(this._l("editor.warn_hide_range"));const i=this.hass?.states[e.entity],s=this._usesStatistics&&"none"!==this._config.graph&&!1!==e.show_graph;return i&&s&&e.attribute?t.push(this._l("editor.warn_attribute")):i&&s&&e.entity.startsWith("sensor.")&&!i.attributes.state_class&&t.push(this._l("editor.warn_no_statistics")),t}_updateEntity(e,t){const i=[...this._config.entities];null===t?i.splice(e,1):i[e]=$t(t),this._expanded>=i.length&&(this._expanded=-1),this._emit({...this._config,entities:i})}_move(e,t){const i=[...this._config.entities];if(t<0||t>=i.length||e===t)return;const s=this._expanded>=0?i[this._expanded]:void 0,[o]=i.splice(e,1);i.splice(t,0,o),this._expanded=s?i.indexOf(s):-1,this._emit({...this._config,entities:i})}_addEntity(e){e.stopPropagation();const t=e.detail.value?.entity;if(!t)return;const i=[...this._config.entities,{entity:t}];this._expanded=i.length-1,this._emit({...this._config,entities:i}),e.target.data={}}_dragStart(e,t){if(0!==e.button)return;e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId);const i=[...this.renderRoot.querySelectorAll(".entity-row")];this._drag={from:t,to:t,startY:e.clientY,dy:0,rects:i.map(e=>e.getBoundingClientRect())}}_dragMove(e){const t=this._drag;if(!t)return;const i=e.clientY-t.startY,s=t.rects[t.from],o=s.top+s.height/2+i,n=t.rects.filter((e,i)=>i!==t.from&&e.top+e.height/2<o).length;this._drag={...t,dy:i,to:n}}_dragEnd(){const e=this._drag;this._drag=void 0,e&&e.from!==e.to&&this._move(e.from,e.to)}_dragKey(e,t){let i;if("ArrowUp"===e.key)i=t-1;else{if("ArrowDown"!==e.key)return;i=t+1}e.preventDefault(),this._move(t,i),this.updateComplete.then(()=>{const e=this.renderRoot.querySelectorAll(".handle");e[Math.max(0,Math.min(e.length-1,i))]?.focus()})}_rowStyle(e){const t=this._drag;if(!t)return"";if(e===t.from)return`transform:translateY(${t.dy}px);z-index:2;position:relative;transition:none`;const i=t.rects[t.from].height+8;return t.from<t.to&&e>t.from&&e<=t.to?`transform:translateY(${-i}px)`:t.to<t.from&&e>=t.to&&e<t.from?`transform:translateY(${i}px)`:""}_setScale(e,t,i){const s={...this._config.entities[e]};t.length?s.color_scale=t:delete s.color_scale,null===i||"gradient"===i?delete s.color_scale_mode:i&&(s.color_scale_mode=i),this._updateEntity(e,s)}_applyPreset(e,t){const i=qe.find(e=>e.id===t);i&&this._setScale(e,i.stops.map(e=>({...e})),i.mode??null)}_renderPreview(e,t,i=!1){const s=ge(e);if(!s.length)return G;const o=s[0].value,n=s[s.length-1].value,r=.12*(n-o)||5,a=o-r,l=n+r,h=`linear-gradient(to right, ${be(s,t,a,l,this._resolve).map(e=>`${e.color} ${(100*e.offset).toFixed(2)}%`).join(", ")})`;if(i)return I`<span class="mini-scale" style="background:${h}"></span>`;const c=[...new Set(s.map(e=>e.value))];return I`<div class="preview">
      <div class="preview-bar" style="background:${h}"></div>
      <div class="preview-ticks">
        ${c.map(e=>I`<span style="left:${((e-a)/(l-a)*100).toFixed(2)}%">${Ke(this.hass,e)}</span>`)}
      </div>
    </div>`}_renderColorField(e,t,i,s,o=""){const n=this._picker===e,r=e=>{this._picker=null,i(e)};return I`<div class="cf ${n?"open":""}">
      <div class="cf-row">
        <button
          class="cf-swatch"
          type="button"
          style="background:${t||o||"transparent"}"
          aria-label=${s}
          aria-expanded=${n?"true":"false"}
          title=${s}
          @click=${()=>this._picker=n?null:e}
        ></button>
        <input
          class="text"
          type="text"
          aria-label=${s}
          placeholder=${o}
          .value=${t??""}
          @change=${e=>r(e.target.value.trim()||void 0)}
        />
      </div>
      ${n?I`<div class="cf-pop" @keydown=${e=>"Escape"===e.key&&(this._picker=null)}>
            <div class="cf-label">${this._l("editor.theme_colors")}</div>
            <div class="cf-grid">
              ${wt.map(([e,i])=>{const s=`var(--${e}-color, ${i})`;return I`<button
                  type="button"
                  class="cf-chip ${t===s?"sel":""}"
                  style="background:${s}"
                  title=${e}
                  aria-label=${e}
                  @click=${()=>r(s)}
                ></button>`})}
            </div>
            <label class="cf-custom">
              <input
                type="color"
                .value=${Nt(t||o||"#ff0000",this)}
                @change=${e=>r(e.target.value)}
              />
              ${this._l("editor.custom_color")}
            </label>
          </div>`:G}
    </div>`}_renderStops(e,t){const i=t.color_scale??[],s=t.color_scale_mode??"gradient",o=function(e){const t=[];for(let i=0;i<e.length;i++){const s=e[i],o=e[i+1];o&&Number(o.value)===Number(s.value)?(t.push({value:Number(s.value),below:s.color,color:o.color}),i++):t.push({value:Number(s.value),color:s.color})}return t}(i),n=t=>this._setScale(e,function(e){return e.flatMap(e=>void 0!==e.below?[{value:e.value,color:e.below},{value:e.value,color:e.color}]:[{value:e.value,color:e.color}])}(t)),r=(e,t)=>n(o.map((i,s)=>s===e?{...i,...t}:i)),a=e=>{const t=o[e];if(void 0!==t.below){const{below:i,...s}=t;n(o.map((t,i)=>i===e?s:t))}else{const s=1e-9*Math.max(1,Math.abs(t.value)),o=_e(ve(ge(i),"gradient",t.value-s,this._resolve));r(e,{below:Nt(o,this)})}};return I`<div class="stops">
      <div class="stops-head">
        <span class="stops-title">${this._l("editor.color_scale")}</span>
        ${i.length?I`<select
              class="native"
              aria-label=${this._l("field.color_scale_mode")}
              @change=${t=>this._setScale(e,i,t.target.value)}
            >
              <option value="gradient" ?selected=${"gradient"===s}>${this._l("opt.gradient")}</option>
              <option value="step" ?selected=${"step"===s}>${this._l("opt.step")}</option>
            </select>`:G}
        <select
          class="native"
          aria-label=${this._l("editor.preset")}
          @change=${t=>{const i=t.target;this._applyPreset(e,i.value),i.value=""}}
        >
          <option value="" selected>${this._l("editor.preset")}</option>
          ${qe.map(e=>I`<option value=${e.id}>${this._l(`preset.${e.id}`)}</option>`)}
        </select>
      </div>
      ${this._renderPreview(i,s)}
      ${o.map((t,i)=>I`<div class="stop">
          <input
            class="num"
            type="number"
            step="any"
            aria-label=${this._l("field.value")}
            .value=${String(t.value)}
            @change=${e=>{const t=parseFloat(e.target.value);Number.isFinite(t)&&r(i,{value:t})}}
          />
          <div class="stop-colors">
            ${void 0!==t.below?I`${this._renderColorField(`s${e}-${i}-b`,t.below,e=>r(i,{below:e??t.below}),this._l("editor.below"))}
                  <span class="arrow">→</span>`:G}
            ${this._renderColorField(`s${e}-${i}`,t.color,e=>r(i,{color:e??t.color}),this._l("editor.above"))}
          </div>
          ${"gradient"===s?I`<ha-icon-button
                class="jump ${void 0!==t.below?"on":""}"
                .label=${`${this._l("editor.jump")} – ${this._l("editor.jump_help")}`}
                title=${`${this._l("editor.jump")} – ${this._l("editor.jump_help")}`}
                .path=${"M3,17H9V7H15V17H21V19H13V9H11V19H3V17Z"}
                @click=${()=>a(i)}
              ></ha-icon-button>`:G}
          <ha-icon-button
            .label=${this._l("editor.remove")}
            .path=${gt}
            @click=${()=>n(o.filter((e,t)=>t!==i))}
          ></ha-icon-button>
        </div>`)}
      <button
        class="text-button"
        @click=${()=>{const e=o[o.length-1];n([...o,{value:e?e.value+10:0,color:e?.color??"#ff0000"}])}}
      >
        + ${this._l("editor.add_stop")}
      </button>
      ${i.length?I`<div class="help">${this._l("step"===s?"editor.color_scale_help_step":"editor.color_scale_help")}</div>`:G}
    </div>`}_rawValue(e){const t=this.hass?.states[e.entity];if(!t)return;if(!e.attribute)return t.state;const i=t.attributes[e.attribute];return null==i?"":String(i)}_isHiddenNow(e){const t=this._rawValue(e),i=t?Number(t):NaN,s=Number.isFinite(i);return!(!e.hide_unavailable||s)||(!!(s&&yt(e.hide_below)&&i<Number(e.hide_below))||!!(s&&yt(e.hide_above)&&i>Number(e.hide_above)))}_renderEntity(e,t){const i=this.hass?.states[e.entity],s=(e.name||i?.attributes.friendly_name||e.entity)+(e.attribute&&!e.name?` · ${e.attribute}`:""),o=e.unit??(e.attribute?"":i?.attributes.unit_of_measurement??""),n=this._rawValue(e)??"",r=""!==n&&Number.isFinite(Number(n))?Ke(this.hass,Number(n)):n,a=this._entityWarnings(e),l=this._isHiddenNow(e);return I`<div class="entity-row ${this._drag?.from===t?"dragging":""}" style=${this._rowStyle(t)}>
      <div
        class="handle"
        tabindex="0"
        role="button"
        aria-label=${this._l("editor.drag")}
        title=${this._l("editor.drag")}
        @pointerdown=${e=>this._dragStart(e,t)}
        @pointermove=${e=>this._dragMove(e)}
        @pointerup=${()=>this._dragEnd()}
        @pointercancel=${()=>this._dragEnd()}
        @keydown=${e=>this._dragKey(e,t)}
      >
        <svg viewBox="0 0 24 24"><path d=${"M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z"}></path></svg>
      </div>
      <ha-expansion-panel
        outlined
        .expanded=${this._expanded===t}
        @expanded-changed=${e=>{e.detail.expanded?this._expanded=t:this._expanded===t&&(this._expanded=-1)}}
      >
        <div slot="header" class="panel-header">
          <ha-state-icon .hass=${this.hass} .stateObj=${i} .icon=${e.icon}></ha-state-icon>
          <span class="panel-title">${s}</span>
          ${l?I`<span class="badge">${this._l("editor.hidden_now")}</span>`:G}
          ${a.length?I`<span class="badge warn-badge">⚠</span>`:G}
          <span class="panel-value">${r} ${o}</span>
          ${e.color_scale?.length?this._renderPreview(e.color_scale,e.color_scale_mode??"gradient",!0):I`<span class="swatch" style="background:${e.color??Qe(t)}"></span>`}
        </div>
        <div class="panel-body">
          ${a.map(e=>I`<div class="warning">⚠ ${e}</div>`)}
          ${this._entityForm(e,t,this._entitySchema(e))}
          <div class="sub-title">${this._l("editor.section.colors")}</div>
          ${e.color_scale?.length?G:I`<div class="field-row">
                <span class="field-label">${this._l("editor.line_color")}</span>
                ${this._renderColorField(`l${t}`,e.color,i=>this._updateEntity(t,{...e,color:i}),this._l("editor.line_color"),Qe(t))}
              </div>`}
          ${this._renderStops(t,e)}
          ${this._entityForm(e,t,this._entityRulesSchema(e))}
          <div class="panel-actions">
            <button class="text-button danger" @click=${()=>this._updateEntity(t,null)}>${this._l("editor.remove")}</button>
          </div>
        </div>
      </ha-expansion-panel>
    </div>`}_entityForm(e,t,i){return I`<ha-form
            .hass=${this.hass}
            .data=${{show_value:!0,show_graph:!0,...e,band:St(e.band),show_extrema:St(e.show_extrema),peak_overflow:St(e.peak_overflow)}}
            .schema=${i}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            @value-changed=${i=>{i.stopPropagation();const s={...i.detail.value,band:Mt(i.detail.value.band),show_extrema:Mt(i.detail.value.show_extrema),peak_overflow:Mt(i.detail.value.peak_overflow)};!0===s.show_value&&void 0===e.show_value&&delete s.show_value,!0===s.show_graph&&void 0===e.show_graph&&delete s.show_graph,s.color_scale=e.color_scale,s.color_scale_mode=e.color_scale_mode,this._updateEntity(t,s)}}
          ></ha-form>`}_renderSkyColors(){const e=this._config,t=(t,i)=>I`<div class="field-row">
      <span class="field-label">${this._l(`field.${t}`)}</span>
      ${this._renderColorField(t,e[t],i=>this._emit($t({...e,[t]:i})),this._l(`field.${t}`),i)}
    </div>`;return I`<div class="sub-title">${this._l("editor.section.sky")}</div>
      ${t("night_color",this.hass?.themes?.darkMode?"#03061a":"#2b3d80")} ${t("dawn_color","#ff8a3d")} ${t("dusk_color","#d9467a")}
      ${t("day_color","")}
      ${!1!==e.stars?t("stars_color",this.hass?.themes?.darkMode?"#ffffff":"#26367a"):G}`}_renderAlertSection(){const e=this._config,t=e.entities.some(e=>yt(e.alert_above)||yt(e.alert_below)),i=t=>this._emit($t({...e,...t}));return I`<div class="help">${this._l("editor.alert_hint")}</div>
      ${t?I`<ha-form
              .hass=${this.hass}
              .data=${{alert_style:e.alert_style??"glow"}}
              .schema=${[{name:"alert_style",selector:xt(this.hass,["glow","blink","static"])}]}
              .computeLabel=${this._computeLabel}
              @value-changed=${e=>{e.stopPropagation();const t=e.detail.value.alert_style;i({alert_style:"glow"===t?void 0:t})}}
            ></ha-form>
            <div class="field-row">
              <span class="field-label">${this._l("field.alert_color")}</span>
              ${this._renderColorField("alert",e.alert_color,e=>i({alert_color:e}),this._l("field.alert_color"),"var(--error-color, #db4437)")}
            </div>`:G}`}render(){if(!this.hass||!this._config)return G;const e=this._config,t=this._cardWarnings(),i=this._sections(),s="none"!==e.graph,o=this._l;return I`
      ${t.map(e=>I`<div class="warning">⚠ ${e}</div>`)}
      <div class="section-title">${o("editor.section.entities")}</div>
      <div class="help">${o("editor.entities_help")}</div>
      <div class="entities ${this._drag?"is-dragging":""}">
        ${e.entities.map((e,t)=>this._renderEntity(e,t))}
      </div>
      <div class="add">
        <svg viewBox="0 0 24 24"><path d=${vt}></path></svg>
        <ha-form
          .hass=${this.hass}
          .data=${{}}
          .schema=${[{name:"entity",selector:{entity:{}}}]}
          .computeLabel=${()=>o("editor.add_entity")}
          @value-changed=${this._addEntity}
        ></ha-form>
      </div>
      <div class="sections">
        ${this._section("mdi:card-text-outline",o("editor.section.general"),i.general,this._renderTextColor(),!0)}
        ${this._section("mdi:chart-line",o("editor.section.graph"),i.graph)}
        ${s?this._section("mdi:map-marker-outline",o("editor.section.events"),[],this._renderEvents()):G}
        ${s?this._section("mdi:weather-night",o("editor.section.daynight"),i.daynight,e.day_night?this._renderSkyColors():G):G}
        ${this._section("mdi:arrow-collapse-vertical",o("editor.section.compact"),i.compact)}
        ${this._section("mdi:alert-circle-outline",o("editor.section.alert"),[],this._renderAlertSection())}
        ${this._section("mdi:gesture-tap",o("editor.section.interactions"),i.interactions)}
        ${this._section("mdi:cog-outline",o("editor.section.advanced"),i.advanced)}
      </div>
    `}_renderTextColor(){return I`<div class="field-row">
      <span class="field-label">${this._l("field.text_color")}</span>
      ${this._renderColorField("text-color",this._config.text_color??this._config.compact_text_color,e=>{const{compact_text_color:t,...i}=this._config;this._emit($t({...i,text_color:e}))},this._l("field.text_color"),"var(--secondary-text-color)")}
    </div>`}_setEvents(e){const t={...this._config,events:e};e.length||delete t.events,this._emit(t)}_renderEvents(){const e=this._config.events??[],t=(t,i)=>{const s=[...e];null===i?s.splice(t,1):s[t]=$t({...s[t],...i}),this._setEvents(s)};return I`<div class="help">${this._l("editor.events_help")}</div>
      ${e.length?I`<ha-form
            .hass=${this.hass}
            .data=${{event_pins:!1!==this._config.event_pins,event_lines:!1!==this._config.event_lines}}
            .schema=${[{type:"grid",name:"",schema:[{name:"event_pins",selector:{boolean:{}}},{name:"event_lines",selector:{boolean:{}}}]}]}
            .computeLabel=${this._computeLabel}
            .computeHelper=${this._computeHelper}
            @value-changed=${e=>{e.stopPropagation();const t={...this._config,event_pins:e.detail.value.event_pins,event_lines:e.detail.value.event_lines};!1!==t.event_pins&&delete t.event_pins,!1!==t.event_lines&&delete t.event_lines,this._emit(t)}}
          ></ha-form>`:G}
      <div class="events">
        ${e.map((e,i)=>I`<div class="event-row">
            <ha-form
              .hass=${this.hass}
              .data=${{...e,state:Array.isArray(e.state)?e.state.join(", "):e.state,event_line:St(e.line),event_pin:St(e.pin)}}
              .schema=${[{name:"entity",selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"event_state",selector:{text:{}}},{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}},{name:"event_pin",selector:xt(this.hass,["inherit","on","off"],"opt.tri_")},{name:"event_line",selector:xt(this.hass,["inherit","on","off"],"opt.tri_")}]}]}
              .computeLabel=${e=>"event_state"===e.name?this._l("field.event_state"):"event_line"===e.name||"event_pin"===e.name?this._l(`field.${e.name}`):this._computeLabel(e)}
              .computeHelper=${e=>this._computeHelper(e)}
              @value-changed=${e=>{e.stopPropagation();const s=e.detail.value,o=s.event_state??s.state,n="string"==typeof o?o.split(",").map(e=>e.trim()).filter(Boolean):o;t(i,{entity:s.entity,name:s.name,icon:s.icon,line:Mt(s.event_line),pin:Mt(s.event_pin),state:n&&n.length?1===n.length?n[0]:n:void 0})}}
            ></ha-form>
            <div class="field-row">
              <span class="field-label">${this._l("field.event_color")}</span>
              ${this._renderColorField(`ev${i}`,e.color,e=>t(i,{color:e}),this._l("field.event_color"))}
              <ha-icon-button .label=${this._l("editor.remove")} .path=${gt} @click=${()=>t(i,null)}></ha-icon-button>
            </div>
          </div>`)}
      </div>
      <div class="add">
        <svg viewBox="0 0 24 24"><path d=${vt}></path></svg>
        <ha-form
          .hass=${this.hass}
          .data=${{}}
          .schema=${[{name:"entity",selector:{entity:{}}}]}
          .computeLabel=${()=>this._l("editor.add_event")}
          @value-changed=${t=>{t.stopPropagation();const i=t.detail.value?.entity;i&&(this._setEvents([...e,{entity:i}]),t.target.data={})}}
        ></ha-form>
      </div>`}}kt.properties={hass:{attribute:!1},_config:{state:!0},_expanded:{state:!0},_drag:{state:!0},_picker:{state:!0}},kt.styles=n`
    :host {
      display: block;
    }
    .sections {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 24px;
    }
    .section ha-icon[slot="leading-icon"] {
      color: var(--secondary-text-color);
    }
    .section-body {
      padding: 0 0 8px;
    }
    .sub-title {
      margin: 16px 0 4px;
      font-weight: 500;
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .section-title {
      margin: 24px 0 8px;
      font-weight: 500;
      font-size: 16px;
    }
    .entities {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .entity-row {
      display: flex;
      align-items: flex-start;
      gap: 4px;
      transition: transform 0.15s ease;
    }
    .entities.is-dragging .entity-row {
      user-select: none;
    }
    .entity-row.dragging ha-expansion-panel {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      background: var(--card-background-color);
      border-radius: 12px;
    }
    .entity-row ha-expansion-panel {
      flex: 1;
      min-width: 0;
    }
    .handle {
      flex: none;
      width: 32px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: grab;
      touch-action: none;
      color: var(--secondary-text-color);
      border-radius: 8px;
    }
    .handle:active {
      cursor: grabbing;
    }
    .handle:focus-visible {
      outline: 2px solid var(--primary-color);
    }
    .handle svg,
    .add svg {
      width: 22px;
      height: 22px;
      fill: currentColor;
    }
    .events {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .event-row {
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 12px;
      padding: 8px 12px;
    }
    .add {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 12px;
      color: var(--secondary-text-color);
    }
    .add svg {
      width: 32px;
      flex: none;
    }
    .add ha-form {
      flex: 1;
    }
    .panel-header {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      width: 100%;
      --mdc-icon-size: 20px;
    }
    .panel-header ha-state-icon {
      color: var(--state-icon-color, var(--secondary-text-color));
      flex: none;
    }
    .panel-title {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .panel-value {
      margin-left: auto;
      color: var(--secondary-text-color);
      white-space: nowrap;
      font-size: 14px;
    }
    .badge {
      flex: none;
      font-size: 11px;
      line-height: 16px;
      padding: 1px 6px;
      border-radius: 8px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.06));
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    .warn-badge {
      color: var(--warning-color, #ff9800);
    }
    .swatch {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      flex: none;
    }
    .mini-scale {
      width: 40px;
      height: 8px;
      border-radius: 4px;
      flex: none;
    }
    .panel-body {
      padding: 0 4px 12px;
    }
    .panel-actions {
      display: flex;
      justify-content: flex-end;
      margin-top: 8px;
    }
    .warning {
      margin: 8px 0;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 13px;
      line-height: 18px;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--warning-color, #ff9800) 15%, transparent);
      border-left: 3px solid var(--warning-color, #ff9800);
    }
    .stops {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color);
    }
    .stops-head {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 8px;
    }
    .stops-title {
      font-weight: 500;
      margin-right: auto;
    }
    .preview {
      margin: 4px 0 12px;
    }
    .preview-bar {
      height: 14px;
      border-radius: 7px;
    }
    .preview-ticks {
      position: relative;
      height: 16px;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .preview-ticks span {
      position: absolute;
      top: 2px;
      transform: translateX(-50%);
      white-space: nowrap;
    }
    .preview-ticks span::before {
      content: "";
      position: absolute;
      left: 50%;
      top: -6px;
      height: 5px;
      border-left: 1px solid var(--secondary-text-color);
    }
    .help {
      color: var(--secondary-text-color);
      font-size: 12px;
      margin-top: 4px;
    }
    .stop {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      margin-bottom: 6px;
      flex-wrap: wrap;
    }
    .stop-colors {
      display: flex;
      align-items: center;
      gap: 4px;
      flex: 1;
      min-width: 160px;
    }
    .arrow {
      color: var(--secondary-text-color);
    }
    input.num,
    input.text,
    select.native {
      height: 36px;
      box-sizing: border-box;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      padding: 0 8px;
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 14px;
    }
    input.num {
      width: 84px;
    }
    .cf {
      display: flex;
      flex-direction: column;
      gap: 6px;
      flex: 1;
      min-width: 0;
    }
    .cf-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .cf-row input.text {
      flex: 1;
      min-width: 60px;
      width: 0;
    }
    .cf-swatch {
      flex: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 2px solid var(--card-background-color, #fff);
      box-shadow: 0 0 0 1px var(--divider-color, #ccc);
      cursor: pointer;
      padding: 0;
    }
    .cf.open .cf-swatch {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    .cf-pop {
      padding: 10px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 10px;
      background: var(--card-background-color, #fff);
    }
    .cf-label {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-bottom: 6px;
    }
    .cf-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(26px, 1fr));
      gap: 6px;
    }
    .cf-chip {
      aspect-ratio: 1;
      border-radius: 50%;
      border: 2px solid var(--card-background-color, #fff);
      box-shadow: 0 0 0 1px var(--divider-color, #ccc);
      cursor: pointer;
      padding: 0;
    }
    .cf-chip.sel {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    .cf-custom {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 10px;
      font-size: 14px;
      cursor: pointer;
    }
    .cf-custom input[type="color"] {
      width: 32px;
      height: 32px;
      border: none;
      padding: 0;
      background: none;
      cursor: pointer;
    }
    .field-row {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-top: 8px;
    }
    .field-label {
      flex: none;
      width: 120px;
      line-height: 36px;
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .color-input {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex: 1;
      min-width: 0;
    }
    .color-input input.text {
      flex: 1;
      min-width: 60px;
      width: 0;
    }
    .color-input input[type="color"] {
      width: 32px;
      height: 32px;
      border: none;
      padding: 0;
      background: none;
      cursor: pointer;
      flex: none;
    }
    ha-icon-button.jump {
      color: var(--secondary-text-color);
      opacity: 0.6;
    }
    ha-icon-button.jump.on {
      color: var(--primary-color);
      opacity: 1;
    }
    .text-button {
      background: none;
      border: none;
      color: var(--primary-color);
      font: inherit;
      font-weight: 500;
      cursor: pointer;
      padding: 8px 4px;
    }
    .text-button.danger {
      color: var(--error-color, #db4437);
    }
  `;const St=e=>void 0===e?"inherit":e?"on":"off",Mt=e=>"on"===e||"off"!==e&&void 0;function Nt(e,t){if(/^#[0-9a-f]{6}$/i.test(e))return e;const[i,s,o]=me(e,t),n=e=>Math.round(e).toString(16).padStart(2,"0");return`#${n(i)}${n(s)}${n(o)}`}customElements.get("best-number-card-editor")||customElements.define("best-number-card-editor",kt);const At=ce,Et=24,Tt="line",zt=6,Ht=!0,Ft="none",Ct="dot",Dt="hover",Lt="hover",Vt=95,Pt=12,Ot=["#f2a53a","#5fb0ff","#5fd17a","#c084fc","#f87171","#2dd4bf"],Ut=new Map;function Rt(e,t,i,s){const o=t.y*i;if(e.globalAlpha=Math.min(1,t.o*s),e.fillStyle=t.color,e.beginPath(),t.sparkle){const i=3.2*t.r;e.moveTo(t.x-i,o),e.quadraticCurveTo(t.x,o,t.x,o-i),e.quadraticCurveTo(t.x,o,t.x+i,o),e.quadraticCurveTo(t.x,o,t.x,o+i),e.quadraticCurveTo(t.x,o,t.x-i,o)}else e.arc(t.x,o,t.r,0,2*Math.PI);e.fill()}let Wt=0;const It=e=>null!=e&&""!==e;function jt(e){let t=5381;for(let i=0;i<e.length;i++)t=(t<<5)+t+e.charCodeAt(i)|0;return(t>>>0).toString(36)}class Bt extends le{constructor(){super(...arguments),this._compact=!1,this._width=0,this._graphH=0,this._room=0,this._view=null,this._pointers=new Map,this._hoverX=null,this._tick=0,this._off=new Set,this._uid="bnc"+ ++Wt,this._cfgVersion=0,this._dsKey="",this._fastUntil=0,this._tickDue=0,this._lastTick=0,this._held=!1,this._suppressClick=!1,this._onScreen=!0,this._evKey="",this._animating=!1,this._storageKey="",this._lastValues=0,this._colorCache=new Map,this._resolve=e=>{let t=this._colorCache.get(e);return t||(t=me(e,this),this._colorCache.set(e,t)),t},this._themeVars=[],this._resetView=e=>{e.stopPropagation(),this._view=null,this._tick++},this._onVisibility=()=>{"visible"===document.visibilityState&&this._ds&&this._scheduleTick()},this._onPointerDown=e=>{this._held=!1,this._pointers.size>1||(this._down={x:e.clientX,y:e.clientY},this._config?.hold_action&&"none"!==this._config.hold_action.action&&(this._zoomOn&&this._graphEl&&e.composedPath().includes(this._graphEl)||(clearTimeout(this._holdTimer),this._holdTimer=window.setTimeout(()=>{this._held=!0,this._doAction("hold",e)},500))))},this._onPointerUp=()=>clearTimeout(this._holdTimer),this._onKeyDown=e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._doAction("tap",e))},this._onClick=e=>{if(clearTimeout(this._holdTimer),this._gesture&&"pending"!==this._gesture.kind)return;if(this._suppressClick)return void(this._suppressClick=!1);if(this._held)return void(this._held=!1);if(this._down&&Math.hypot(e.clientX-this._down.x,e.clientY-this._down.y)>10)return;const t=this._fromEvent(e,"toggle");if(t&&!1!==this._config?.legend_toggle)return void this._toggleSeries(t);const i=this._config?.double_tap_action;if(i&&"none"!==i.action)return this._clickTimer?(clearTimeout(this._clickTimer),this._clickTimer=void 0,void this._doAction("double_tap",e)):void(this._clickTimer=window.setTimeout(()=>{this._clickTimer=void 0,this._doAction("tap",e)},250));this._doAction("tap",e)},this._onGraphDown=e=>{this._zoomOn?this._zoomDown(e):"mouse"!==e.pointerType&&(this._scrub={x:e.clientX,y:e.clientY,active:!1})},this._onMove=e=>{if(this._zoomOn&&this._zoomMove(e))return;if(!1===this._config?.tooltip)return;if("mouse"===e.pointerType)return void this._setHoverFromEvent(e);if(this._zoomOn)return;const t=this._scrub;if(t){if(!t.active){const i=Math.abs(e.clientX-t.x),s=Math.abs(e.clientY-t.y);if(i<8||i<s)return;t.active=!0,clearTimeout(this._holdTimer),clearTimeout(this._hideTimer)}this._setHoverFromEvent(e)}},this._onGraphUp=e=>{this._zoomOn?this._zoomUp(e):"mouse"!==e.pointerType&&(this._scrub?.active&&(this._suppressNextClick(),clearTimeout(this._hideTimer),this._hideTimer=window.setTimeout(()=>this._hoverX=null,2e3)),this._scrub=void 0)},this._onLeave=e=>{"mouse"!==e.pointerType||this._gesture||(this._hoverX=null)},this._onWheel=e=>{if(!this._zoomOn||!this._model)return;const{start:t,end:i}=this._range(),s=i-t,o=this._model.plotW;if(e.ctrlKey){e.preventDefault();const i=Math.min(o,Math.max(0,this._graphX(e.clientX))),n=t+i/o*s,r=s*Math.exp(.01*e.deltaY);this._setView(n-i/o*r,r)}else Math.abs(e.deltaX)>Math.abs(e.deltaY)&&(e.preventDefault(),this._setView(t+e.deltaX/o*s,s))}}static getConfigElement(){return document.createElement("best-number-card-editor")}static getStubConfig(e){return{entities:Object.keys(e.states).filter(t=>Zt(e,t)).slice(0,2).map(e=>({entity:e}))}}setConfig(e){if(!e)throw new Error("Invalid configuration");const t=(Array.isArray(e.entities)?e.entities:e.entity?[e.entity]:[]).map(e=>"string"==typeof e?{entity:e}:{...e}).filter(e=>e&&"string"==typeof e.entity);if(!t.length)throw new Error("Please define at least one entity");for(const e of t)e.color_scale&&(e.color_scale=ge(e.color_scale));const i=this._config;if(this._cfgVersion++,this._config={...e,entities:t},e.wall_display){this._config.stars=!1,this._config.zoom=!1;for(const e of t)e.raw_history=!1}if(e.session_log&&_t(),this._storageKey=`best-number-card:compact:${jt(JSON.stringify([e.name,t.map(e=>e.entity)]))}`,(!i||i.compact!==e.compact)&&(this._compact=!!e.compact,!1!==e.remember_compact)){const t=function(e){try{const t=window.localStorage?.getItem(e);return t?JSON.parse(t):void 0}catch{return}}(this._storageKey);t&&t.d===!!e.compact&&(this._compact=!!t.v)}}getCardSize(){return this._compact?1:3}getGridOptions(){return{columns:6,min_columns:3,min_rows:1}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),this._syncDataSource(),this._heldHass&&this._showHeldValues()}_showHeldValues(){this._valueTimer=void 0;const e=this._heldHass;this._heldHass=void 0,this._lastValues=0,this.requestUpdate("hass",e)}disconnectedCallback(){super.disconnectedCallback(),this._stopTwinkle(),void 0!==this._viewFrame&&cancelAnimationFrame(this._viewFrame),this._viewFrame=void 0,clearTimeout(this._gesture?.timer),this._gesture=void 0,this._pointers.clear(),this._io?.disconnect(),this._io=void 0,document.removeEventListener("visibilitychange",this._onVisibility),this._disposeDataSource(),this._ro?.disconnect(),this._ro=void 0,this._graphEl=void 0,clearTimeout(this._hideTimer),clearTimeout(this._holdTimer),clearTimeout(this._clickTimer),this._clickTimer=void 0,clearTimeout(this._valueTimer),this._valueTimer=void 0}shouldUpdate(e){if(!this._config)return!1;if(e.size>1||!e.has("hass"))return!0;const t=e.get("hass");if(!t||!this.hass)return!0;if(t.themes!==this.hass.themes||t.locale!==this.hass.locale||t.language!==this.hass.language)return!0;if(!this._config.entities.some(e=>t.states[e.entity]!==this.hass.states[e.entity]))return!1;const i=this._lastValues+1e3-Date.now();return i>0&&i<=1e3?(this._heldHass??=t,this._valueTimer??=window.setTimeout(()=>this._showHeldValues(),i),!1):(this._lastValues=Date.now(),!0)}willUpdate(e){(e.has("hass")||e.has("_config")||e.has("_compact"))&&(this._syncDataSource(),this._syncEvents());const t=e.get("hass");(e.has("_config")||!t||t.themes!==this.hass?.themes)&&(this._applyTheme(),this._colorCache.clear(),this._model=void 0)}updated(e){this._updateAlert(),this._syncStars(),(e.has("_config")||e.has("_compact"))&&this._measureRoom();const t=this.renderRoot.querySelector(".graph");t!==this._graphEl&&(this._ro?.disconnect(),this._graphEl=t??void 0,t&&(this._ro??=new ResizeObserver(e=>{const t=Math.round(e[0].contentRect.width),i=Math.round(e[0].contentRect.height);t&&t!==this._width&&(this._width=t),i&&i!==this._graphH&&!this._animating&&(this._graphH=i),this._measureRoom()}),this._ro.observe(t)))}_syncStars(){const e=this.renderRoot.querySelector(".daynight");e!==this._skyEl&&(this._skyRo?.disconnect(),this._skyEl=e??void 0,e&&"function"==typeof ResizeObserver&&(this._skyRo??=new ResizeObserver(()=>this._drawStars()),this._skyRo.observe(e))),this._drawStars();const t=this._sky,i=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;if(!t?.twinkling.length||!e||i)return clearInterval(this._twinkleTimer),void(this._twinkleTimer=void 0);this._io||"function"!=typeof IntersectionObserver||(this._io=new IntersectionObserver(e=>this._onScreen=e[e.length-1].isIntersecting),this._io.observe(this)),this._twinkleTimer??=window.setInterval(()=>{if(!this._onScreen||"hidden"===document.visibilityState)return;const e=this._sky?.twinkling;if(!e?.length)return;const t=Math.max(1,Math.round(.05*e.length));for(let i=0;i<t;i++)e[Math.floor(Math.random()*e.length)].f=.55+.45*Math.random();this._drawTwinkle()},500)}_stopTwinkle(){clearInterval(this._twinkleTimer),this._twinkleTimer=void 0,this._skyRo?.disconnect(),this._skyRo=void 0,this._skyEl=void 0,this._skyDrawn=void 0}_drawStars(){const e=this._sky,t=this._skyEl,i=t?.querySelector("canvas.stars");if(!e||!t||!i)return void(this._skyDrawn=void 0);const s=e.width,o=t.clientHeight;if(!s||!o)return;const n=Math.min(window.devicePixelRatio||1,2),r=this._skyDrawn;if(r&&r.sky===e&&r.w===s&&r.h===o&&r.dpr===n)return;this._skyDrawn={sky:e,w:s,h:o,dpr:n};const a=t.querySelector("canvas.stars.tw");for(const e of[i,a]){if(!e)continue;const t=Math.round(s*n),i=Math.round(o*n);e.width!==t&&(e.width=t),e.height!==i&&(e.height=i)}const l=i.getContext("2d");if(!l)return;l.setTransform(n,0,0,n,0,0),l.clearRect(0,0,s,o);const h=function([e,t,i,s]){const o=`${e},${t},${i},${s}`;let n=Ut.get(o);if(n)return n;n=document.createElement("canvas"),n.width=n.height=64;const r=n.getContext("2d");if(r){const o=r.createRadialGradient(32,32,0,32,32,32),n=o=>_e([e,t,i,s*o]);o.addColorStop(0,n(.8)),o.addColorStop(.3,n(.25)),o.addColorStop(1,n(0)),r.fillStyle=o,r.fillRect(0,0,64,64)}return Ut.set(o,n),n}(e.glowColor);for(const t of e.stars){if(t.glow<=0)continue;const e=4.5*t.r;l.globalAlpha=t.glow,l.drawImage(h,t.x-e,t.y*o-e,2*e,2*e)}for(const t of e.stars)t.tw||Rt(l,t,o,1);l.globalAlpha=1,this._drawTwinkle()}_drawTwinkle(){const e=this._sky,t=this._skyDrawn,i=this._skyEl?.querySelector("canvas.stars.tw");if(!e||!t||t.sky!==e||!i)return;const s=i.getContext("2d");if(s){s.setTransform(t.dpr,0,0,t.dpr,0,0),s.clearRect(0,0,t.w,t.h);for(const i of e.twinkling)Rt(s,i,t.h,i.f);s.globalAlpha=1}}_measureRoom(){const e=this._graphEl,t=this.renderRoot.querySelector("ha-card"),i=!!this._config?.peak_overflow||!!this._config?.entities.some(e=>e.peak_overflow);if(!i||!e||!t||e.classList.contains("bg"))return void(this._room&&(this._room=0));const s=Math.max(0,Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top));Math.abs(s-this._room)>1&&(this._room=s)}_visible(){return this._config.entities.filter(e=>!this._isHidden(e))}_isHidden(e){const t=this._current(e),i=Number.isFinite(t);return!(!e.hide_unavailable||i)||(!!(i&&It(e.hide_below)&&t<Number(e.hide_below))||!!(i&&It(e.hide_above)&&t>Number(e.hide_above)))}get _hours(){const e=Number(this._config?.hours_to_show??Et);return e>0?e:Et}get _loadHours(){if(!this._config?.zoom)return this._hours;const e=Number(this._config.zoom_hours);return Math.max(this._hours,e>0?e:168)}get _zoomOn(){return!!this._config?.zoom&&!this._compact&&"none"!==(this._config.graph??Tt)}_range(e=Date.now()){const t=this._view;if(!t||!this._zoomOn)return{start:e-36e5*this._hours,end:e};const i=t.live?e:t.end;return{start:i-t.span,end:i}}_setView(e,t){const i=Date.now(),s=36e5*this._loadHours;t=Math.min(s,Math.max(6e5,t));const o=(e=Math.max(i-s,Math.min(e,i-t)))+t,n=i-o<.01*t,r=n&&Math.abs(t-36e5*this._hours)<1e3?null:{span:t,end:o,live:n};this._view=r,void 0===this._viewFrame&&(this._viewFrame=requestAnimationFrame(()=>{this._viewFrame=void 0,this._tick++}))}_graphEntities(){return this._visible().filter(e=>!1!==e.show_graph)}_syncDataSource(){const e=this._config;if(!e||!this.hass||!this.isConnected)return;const t=!(this._compact&&!e.compact_graph||"none"===(e.graph??Tt)),i=t?[...new Set(this._graphEntities().map(e=>this._sid(e)))]:[],s=Number(e.statistics_threshold??zt),o=t?this._graphEntities().filter(e=>e.raw_history).map(e=>this._sid(e)):[],n=e.zoom&&(!e.statistics_period||"auto"===e.statistics_period)&&this._loadHours<=240?"5minute":e.statistics_period,r=i.length?JSON.stringify([i,o,this._loadHours,this._hours,s,n??"auto"]):"";if(r===this._dsKey)return void this._ds?.setHass(this.hass);if(this._disposeDataSource(),this._dsKey=r,!r)return;this._ds=new Fe(this.hass,{entities:i,hoursToShow:this._loadHours,rawHours:this._hours,statisticsThreshold:s,statisticsPeriod:n,detail:o,onChange:()=>this._scheduleTick()}),this._fastUntil=Date.now()+5e3,this._ds.start().catch(e=>console.warn("best-number-card:",e));const a=36e5*this._hours/Math.max(this._width||400,100);this._ticker=window.setInterval(()=>this._scheduleTick(),Math.min(Math.max(2*a,5e3),3e5))}_eventConfigs(){return(this._config?.events??[]).filter(e=>e&&"string"==typeof e.entity&&e.entity)}_syncEvents(){const e=this._config;if(!e||!this.hass||!this.isConnected)return;const t=!this._compact&&"none"!==(e.graph??Tt)?[...new Set(this._eventConfigs().map(e=>e.entity))]:[],i=t.length?JSON.stringify([t,this._loadHours]):"";i!==this._evKey&&(this._ev?.dispose(),this._ev=void 0,this._evKey=i,i&&(this._ev=new ht(this.hass,t,this._loadHours,()=>this._scheduleTick()),this._ev.start(),this._fastUntil=Date.now()+5e3))}_disposeDataSource(){this._ev?.dispose(),this._ev=void 0,this._evKey="",this._ds?.dispose(),this._ds=void 0,this._dsKey="",clearInterval(this._ticker),clearTimeout(this._tickTimer),this._tickTimer=void 0}_scheduleTick(){if("hidden"===document.visibilityState)return;const e=Date.now(),t=36e5*this._hours/Math.max(this._width||400,100),i=e<this._fastUntil?100:Math.min(Math.max(t,1e3),3e4),s=Math.max(e,this._lastTick+i);if(void 0!==this._tickTimer){if(s>=this._tickDue)return;clearTimeout(this._tickTimer)}this._tickDue=s,this._tickTimer=window.setTimeout(()=>{this._tickTimer=void 0,this._lastTick=Date.now(),this._tick++},s-e)}_state(e){return this.hass?.states[e.entity]}_sid(e){return t=e.entity,(i=e.attribute)?`${t}::${i}`:t;var t,i}_raw(e){const t=this._state(e);if(!t)return;if(!e.attribute)return t.state;const i=t.attributes[e.attribute];return null==i?"":String(i)}_name(e){if(e.name)return e.name;const t=this._state(e),i=t?.attributes.friendly_name??e.entity;if(!e.attribute)return i;return`${i} · ${(t?this.hass?.formatEntityAttributeName?.(t,e.attribute):void 0)??e.attribute}`}_unit(e){return void 0!==e.unit?e.unit:e.attribute?/temp/i.test(e.attribute)?this.hass?.config?.unit_system?.temperature??"":"":this._state(e)?.attributes.unit_of_measurement??""}_decimals(e,t){if(It(e.decimals))return Number(e.decimals);const i=e.attribute?void 0:this.hass?.entities?.[e.entity]?.display_precision;if("number"==typeof i)return i;if(void 0!==t){const e=/\.(\d+)$/.exec(t);return e?Math.min(e[1].length,4):0}}_formatState(e){const t=this._state(e),i=e.unavailable_text??this._config?.unavailable_text;if(!t)return i??Be(this.hass,"card.not_found");const s=this._raw(e)??"",o=Number(s);return""!==s&&Number.isFinite(o)?Ke(this.hass,o,this._decimals(e,s)):void 0!==i?i:e.attribute?s||"–":this.hass?.formatEntityState?.(t)??t.state}_valueUnit(e){return Number.isFinite(this._current(e))?this._unit(e):""}_formatValue(e,t){const i=this._decimals(e,this._raw(e));return Ke(this.hass,t,void 0===i?1:i)}_baseColor(e){return e.color?e.color:Qe(this._config.entities.indexOf(e))}_colorFor(e,t){return e.color_scale?.length&&Number.isFinite(t)?_e(ve(e.color_scale,e.color_scale_mode??"gradient",t,this._resolve)):this._baseColor(e)}_current(e){const t=this._raw(e);return void 0!==t&&""!==t?Number(t):NaN}_applyTheme(){for(const e of this._themeVars)this.style.removeProperty(e);this._themeVars=[];const e=this.hass?.themes,t=this._config?.theme?e?.themes?.[this._config.theme]:void 0;if(!t)return;const i=t.modes?.[e?.darkMode?"dark":"light"]??{};for(const[e,s]of Object.entries({...t,...i})){if("string"!=typeof s)continue;const t=`--${e}`;this.style.setProperty(t,s),this._themeVars.push(t)}}_alertActive(){return this._config.entities.some(e=>{const t=this._current(e);return!!Number.isFinite(t)&&(It(e.alert_above)&&t>=Number(e.alert_above)||It(e.alert_below)&&t<=Number(e.alert_below))})}_updateAlert(){const e=!!this._config&&this._alertActive();this.toggleAttribute("alert",e),e&&(this.setAttribute("alert-style",this._config.alert_style??"glow"),this._config.alert_color?this.style.setProperty("--bnc-alert-color",this._config.alert_color):this.style.removeProperty("--bnc-alert-color"))}_bandOn(e){return e.band??this._config?.band??!1}_setCompact(e){const t=this.renderRoot.querySelector("ha-card"),i=!1!==this._config?.compact_animation&&!!t&&"function"==typeof t.animate&&!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,s=i?t.getBoundingClientRect().height:0;this._compact=e,this._hoverX=null,!1!==this._config?.remember_compact&&function(e,t){try{window.localStorage?.setItem(e,JSON.stringify(t))}catch{}}(this._storageKey,{v:e,d:!!this._config?.compact}),i&&this.updateComplete.then(()=>this._animateHeight(t,s))}async _animateHeight(e,t){const i=e.getBoundingClientRect().height,s=this.renderRoot.querySelector(".graph"),o=s?Math.round(s.getBoundingClientRect().height):0;if(o&&o!==this._graphH&&(this._graphH=o,await this.updateComplete),Math.abs(i-t)<2)return;this._animating=!0;const n=e.animate([{height:`${t}px`},{height:`${i}px`}],{duration:280,easing:"cubic-bezier(0.2, 0, 0, 1)"}),r=()=>{this._animating=!1;const e=this.renderRoot.querySelector(".graph"),t=e?Math.round(e.getBoundingClientRect().height):0;t&&t!==this._graphH&&(this._graphH=t),this._measureRoom()};n.onfinish=r,n.oncancel=r}_toggleSeries(e){const t=new Set(this._off);t.has(e)?t.delete(e):t.add(e),this._off=t}_baseGraphHeight(){const e=Number(this._config?.height);return e>0?e:Math.round(Math.min(Math.max((this._width||400)/5,56),140))}_graphHeight(){return Number(this._config?.height)>0?Number(this._config.height):this._graphH>0?this._graphH:this._baseGraphHeight()}_labelMargin(e){const t=this._config?.end_labels??Ft;if("none"===t||this._compact)return 0;let i=0;for(const s of e){let e=8;if("icon"!==t&&"icon_value"!==t||(e+=20),"value"===t||"icon_value"===t){e+=7*`${this._formatState(s)} ${this._valueUnit(s)}`.length+4}i=Math.max(i,e)}return i}_buildModel(){const e=this._config;if(!this._ds||!this._width)return;const t=this._graphEntities(),i=this._graphHeight(),s=Math.max(20,this._width-this._labelMargin(t.filter(e=>!this._off.has(this._sid(e))))),o=2===Number(e.detail)?2:1,n=JSON.stringify([this._tick,this._cfgVersion,this._dsKey,this._width,i,this._room,s,o,[...this._off],this._ds.loaded,this._compact,this._ev?.version??-1,this._view]);if(this._model?.key===n)return this._model;const r=Date.now(),{start:a,end:l}=this._range(r),h=Math.max(2,Math.round(s/(2===o?2:8))),c=t.filter(e=>!this._off.has(this._sid(e))),d=c.length>1,p=e=>e.raw_history?Math.max(2,Math.round(s/2)):h,u=e=>e.raw_history?2:o,m=t.map(e=>({e:e,b:De(this._ds.series(this._sid(e))??{t:[],v:[]},a,l,p(e),s)})),f=new Map,_=this._compact?0:this._room;for(const{e:t,b:i}of m){const s=t.scale||"default",o=f.get(s)??{lo:1/0,hi:-1/0,peaks:[]},n=this._off.has(this._sid(t));if(!n||!f.has(s)){const[s,r]=this._bandOn(t)||2===u(t)?Kt(i):Ue([i]);if(!n&&(o.lo=Math.min(o.lo,s),o.hi=Math.max(o.hi,r),o.first??=t,_>0&&(t.peak_overflow??e.peak_overflow)))for(let e=0;e<i.mean.length;e++)o.peaks.push(i.mean[e])}f.set(s,o)}for(const[i,s]of f){const o=t.filter(e=>(e.scale||"default")===i),n=o.map(e=>e.min).filter(It).map(Number),r=o.map(e=>e.max).filter(It).map(Number),a=n.length?Math.min(...n):e.limits?.min,l=r.length?Math.max(...r):e.limits?.max;if(It(a)&&(s.lo=Number(a)),It(l))s.hi=Number(l);else if(s.peaks.length&&Number.isFinite(s.lo)){const t=Math.min(100,Math.max(50,Number(e.peak_percentile)||Vt))/100,i=s.lo+(We(s.peaks,t)-s.lo)/.6;i>s.lo&&s.hi-i>.1*(s.hi-s.lo)&&(s.peak=s.hi,s.hi=i)}Number.isFinite(s.lo)&&Number.isFinite(s.hi)||(s.lo=0,s.hi=1),s.hi<=s.lo&&(s.hi=s.lo+1,s.lo-=1)}const g=e=>(e-a)/(l-a)*s,v=[];this._ev&&!this._compact&&this._eventConfigs().forEach((e,t)=>{const i=void 0===e.state?["on"]:Array.isArray(e.state)?e.state.map(String):[String(e.state)];for(const o of function(e,t,i,s){const o=new Set(t.map(e=>e.toLowerCase())),n=[];let r=null;for(let t=0;t<e.t.length;t++){const i=o.has(String(e.s[t]).toLowerCase());i&&null===r?r=e.t[t]:i||null===r||(n.push({from:r,to:e.t[t],open:!1}),r=null)}return null!==r&&n.push({from:r,to:s,open:!0}),n.filter(e=>e.to>i&&e.from<s)}(this._ev.series(e.entity),i,a,l))v.push({cfg:e,...o,x1:Math.max(0,g(o.from)),x2:Math.min(s,g(o.to)),color:e.color||Ot[t%Ot.length],pin:o.from>=a,showPin:!1,lane:t})});let b=-1/0;for(const t of[...v].sort((e,t)=>e.x1-t.x1))!t.pin||!1===(t.cfg.pin??e.event_pins)||t.x1-b<44||(t.showPin=!0,b=t.x1);let w=!1,y=!1;const x=m.map(({e:t,b:o},n)=>{const{lo:r,hi:a}=f.get(t.scale||"default"),l=Number(t.line_width)>0?Number(t.line_width):d?3:4,h=this._compact?8:2,c=l/2+h,p=i-l/2-h-(v.length?24:0),m=f.get(t.scale||"default").peak,g=Math.max(0,It(e.peak_margin)?Number(e.peak_margin)||0:Pt),b=function(e,t,i,s,o){const n=(s-i)/(t-e),r=(e,t,i)=>Object.assign(e,{topValue:t,maxValue:i});if(!(o&&o.max>t&&o.room>0))return r(i=>s-(Math.min(Math.max(i,e),t)-e)*n,t,t);const a=i-o.room;if(n*(o.max-t)<=o.room){const t=(s-a)/(o.max-e);return r(i=>s-(Math.min(Math.max(i,e),o.max)-e)*t,e+(s-i)/t,o.max)}const l=o.room/(o.max-t);return r(r=>{const a=Math.min(Math.max(r,e),o.max);return a<=t?s-(a-e)*n:i-(a-t)*l},t,o.max)}(r,a,c,p,void 0!==m?{max:m,room:Math.max(0,_+c-g)}:void 0);void 0!==m&&(y=!0);let x=0,$=0;for(const e of o.mean)Number.isFinite(e)&&(x+=e,$++);const[k,S]=Kt(o);$&&(w=!0);const M={cfg:t,index:n,buckets:o,segs:Le(o,u(t),s,b),lo:r,hi:a,y:b,color:this._baseColor(t),lineWidth:l,fill:t.fill??!d,off:this._off.has(this._sid(t)),ext:{min:k,max:S,avg:$?x/$:NaN},band:this._bandOn(t),smooth:(e.smoothing??Ht)&&1===u(t)};if(t.color_scale?.length){M.gradId=`${this._uid}-g${n}`;const i=t.color_scale_mode??"gradient",s=b.maxValue,l=b(r),h=l-b(s);M.grad=be(t.color_scale,i,r,s,this._resolve,s>a&&h>0?{offset:e=>(l-b(e))/h,breaks:[a]}:void 0),M.fill&&"time"===(t.fill_gradient??e.fill_gradient)&&(M.fillGradId=`${this._uid}-f${n}`,M.fillGrad=function(e,t,i,s){const o=i.length,n=i=>_e(ve(e,t,i,s)),r=[];let a=NaN,l=0;for(let s=0;s<o;s++){const h=i[s];if(!Number.isFinite(h))continue;const c=o>1?s/(o-1):0;if(Number.isFinite(a)&&we(e,t,a,h)){const e=(l+c)/2;r.push({offset:e,color:n(a)},{offset:e,color:n(h)})}r.push({offset:c,color:n(h)}),a=h,l=c}if(!r.length){const e=n(NaN);return[{offset:0,color:e},{offset:1,color:e}]}return r.filter((e,t)=>0===t||t===r.length-1||e.color!==r[t-1].color||e.color!==r[t+1].color)}(t.color_scale,i,o.mean,this._resolve))}return M}),$=[];for(const e of f.values()){if(!e.first)continue;const t=x.find(t=>t.cfg===e.first)?.y.topValue??e.hi;$.push({lo:e.lo,hi:t,entity:e.first,colored:Xt(f)>1})}const k=[];if(e.show_thresholds&&!this._compact){const e=new Set;for(const t of x)if(!t.off)for(const i of Ye(t.cfg.color_scale,t.cfg.color_scale_mode)){if(i<=t.lo||i>=t.y.maxValue||t.y(i)<0)continue;const s=Math.round(t.y(i));e.has(s)||(e.add(s),k.push({y:s,value:i,entity:t.cfg,color:this._colorFor(t.cfg,i)}))}}const S=this._compact?[]:function(e,t,i,s){const o=(t-e)/36e5,n=Math.max(1,Math.floor(s/90)),r=Re.find(e=>e>=o/n)??o,a=36e5*r,l=[],h=Math.floor((i-e)/a+1e-9),c=Math.max(0,Math.ceil((i-t)/a-1e-9));for(let o=h;o>=c;o--){const n=(i-o*a-e)/(t-e)*s;n>s+.5||(0===o&&Math.abs(n-s)<.5?l.push({x:s,hours:0}):n>=70&&l.push({x:Math.round(n),hours:+(o*r).toFixed(4)}))}return l}(a,l,r,s);return this._model={key:n,width:this._width,plotW:s,height:i,start:a,end:l,series:x,axes:$,thresholds:k,hasData:w,ticks:S,events:v,room:y?_:0},this._model}_fromEvent(e,t){for(const i of e.composedPath()){const e=i?.dataset?.[t];if(e)return e}}_doAction(e,t){const i=this._config,s=i[`${e}_action`]??("tap"===e?{action:"more-info"}:void 0);if(!s||!this.hass)return;if("toggle-compact"===s.action)return void this._setCompact(!this._compact);let o=this._visible()[0]?.entity??i.entities[0].entity;"more-info"!==s.action||s.entity||(o=this._fromEvent(t,"entity")??o),function(e,t,i,s){if(!i||"none"===i.action)return!0;const o=i;if(o.confirmation){const e="object"==typeof o.confirmation&&o.confirmation.text?o.confirmation.text:"Are you sure?";if(!window.confirm(e))return!0}switch(i.action){case"more-info":{const t=o.entity??s;return t&&de(e,"hass-more-info",{entityId:t}),!0}case"toggle":return s&&t.callService("homeassistant","toggle",{entity_id:s}),!0;case"navigate":return o.navigation_path&&(history.pushState(null,"",o.navigation_path),de(window,"location-changed",{replace:!1})),!0;case"url":return o.url_path&&window.open(o.url_path,!1===o.new_tab?"_self":"_blank"),!0;case"perform-action":case"call-service":{const e=o.perform_action??o.service;if(!e)return!0;const[i,s]=e.split(".",2);return t.callService(i,s,o.data??o.service_data,o.target),!0}case"fire-dom-event":return de(e,"ll-custom",o),!0;default:;}}(this,this.hass,s,o)}_setHoverFromEvent(e){if(!this._model)return;const t=e.currentTarget??this._graphEl;if(!t)return;const i=e.clientX-t.getBoundingClientRect().left;this._hoverX=i>=0&&i<=this._model.plotW?i:null}_suppressNextClick(){this._suppressClick=!0,setTimeout(()=>this._suppressClick=!1,400)}_graphX(e){const t=this._graphEl?.getBoundingClientRect();return t?e-t.left:0}_zoomDown(e){if("mouse"===e.pointerType&&0!==e.button)return;try{e.currentTarget.setPointerCapture?.(e.pointerId)}catch{}this._pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});const{start:t,end:i}=this._range();if(clearTimeout(this._gesture?.timer),2===this._pointers.size){const[e,s]=[...this._pointers.values()];return this._gesture={kind:"pinch",x0:0,y0:0,start0:t,span0:i-t,dist0:Math.max(10,Math.abs(e.x-s.x)),mid0:this._graphX((e.x+s.x)/2)},clearTimeout(this._holdTimer),void(this._hoverX=null)}if(this._pointers.size>2)return;const s={kind:"pending",x0:e.clientX,y0:e.clientY,start0:t,span0:i-t};"mouse"!==e.pointerType&&!1!==this._config?.tooltip&&(s.timer=window.setTimeout(()=>{this._gesture===s&&"pending"===s.kind&&(s.kind="scrub",clearTimeout(this._holdTimer),clearTimeout(this._hideTimer),this._setHoverFromEvent(e))},350)),this._gesture=s}_zoomMove(e){if(!this._pointers.has(e.pointerId))return!1;this._pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});const t=this._gesture,i=this._model?.plotW;if(!t||!i)return!1;if("pinch"===t.kind){const[e,s]=[...this._pointers.values()];if(!s)return!0;const o=Math.max(10,Math.abs(e.x-s.x)),n=this._graphX((e.x+s.x)/2),r=t.span0*t.dist0/o,a=t.start0+t.mid0/i*t.span0;return this._setView(a-n/i*r,r),!0}const s=e.clientX-t.x0,o=e.clientY-t.y0;if("pending"===t.kind){if(Math.abs(s)<6||Math.abs(s)<Math.abs(o))return"mouse"!==e.pointerType;t.kind="pan",clearTimeout(t.timer),clearTimeout(this._holdTimer),this._hoverX=null}return"pan"===t.kind?(this._setView(t.start0-s/i*t.span0,t.span0),!0):"scrub"===t.kind&&(this._setHoverFromEvent(e),!0)}_zoomUp(e){this._pointers.delete(e.pointerId);const t=this._gesture;t&&(clearTimeout(t.timer),"pending"!==t.kind&&this._suppressNextClick(),"scrub"===t.kind&&(clearTimeout(this._hideTimer),this._hideTimer=window.setTimeout(()=>this._hoverX=null,2e3)),this._pointers.size?t.kind="done":this._gesture=void 0)}render(){const e=this._config;if(!e||!this.hass)return G;const t=this._visible(),i="none"!==(e.graph??Tt),s=!this._compact&&i,o=this._compact&&i&&!!e.compact_graph,n=s||o?this._buildModel():void 0,r=e.text_color??e.compact_text_color;return I`
      <ha-card
        class=${this._compact?"compact":s&&n?.room?"peaks":""}
        style=${r?`--bnc-cnc:${r}`:""}
        @pointerdown=${this._onPointerDown}
        @pointerup=${this._onPointerUp}
        @pointercancel=${this._onPointerUp}
        @click=${this._onClick}
        @keydown=${this._onKeyDown}
        tabindex="0"
        role="button"
        aria-label=${e.name??this._name(t[0]??e.entities[0])}
      >
        ${n&&t.length&&e.day_night?this._renderDayNight(n):G}
        ${o&&t.length?I`<div class="graph bg" aria-hidden="true">${n?this._renderSvg(n,!this._ds?.loaded):G}</div>`:G}
        ${this._compact?this._renderCompact(t):this._renderHeader(t,n)}
        ${e.session_log?this._renderSessionLog():G}
        ${s&&t.length?this._renderGraph(n):G}
      </ha-card>
    `}_renderSessionLog(){const{start:e,log:t}=_t(),i=e=>Be(this.hass,e),s=Date.now(),o=e=>{const t=Math.max(0,Math.round(e/6e4));return t<60?`${t} min`:`${Math.floor(t/60)} h ${t%60} min`},n=function(e,t){const i={crash:0,background:0,reload:0};for(const s of e)s.last>=t&&s.end in i&&i[s.end]++;return i}(t,s-864e5),r=["crash","background","reload"].filter(e=>n[e]),a=r.length?r.map(e=>`${n[e]}× ${i(`card.log_${e}`)}`).join(", "):i("card.log_none"),l=t[0];return I`<div class="session-log">
      <div>${i("card.log_running")} ${o(s-e)} · 24 h: ${a}</div>
      ${l?I`<div>
            ${i("card.log_last")}: ${i(`card.log_${l.end}`)} ${Ze(this.hass,l.last,s-l.last>864e5)}
            ${i("card.log_after")} ${o(l.last-l.start)}
          </div>`:G}
    </div>`}_renderIcon(e,t){const i=e?this._state(e):void 0;return I`<ha-state-icon .hass=${this.hass} .stateObj=${i} .icon=${t??e?.icon}></ha-state-icon>`}_renderMarker(e){const t=this._config.legend_icon??Ct;if("none"===t)return G;const i=this._colorFor(e,this._current(e));return"icon"===t?I`<span class="marker icon" style="color:${i}">${this._renderIcon(e)}</span>`:I`<span class="marker dot" style="background:${i}"></span>`}_sizeStyle(e){const t=Number(e?.font_size??this._config.font_size);return t>0?`--bnc-fs:${t}px`:""}_valueStyle(e){return e.color_scale?.length?`color:${this._colorFor(e,this._current(e))}`:""}_renderExtrema(e,t){if(!(e.show_extrema??this._config.show_extrema)||!t)return G;const i=t.series.find(t=>t.cfg===e);if(!i||!Number.isFinite(i.ext.min))return G;const s=e=>Be(this.hass,e);return I`<div class="extrema">
      <span title=${s("card.min")}>↓ ${this._formatValue(e,i.ext.min)}</span>
      <span title=${s("card.avg")}>Ø ${this._formatValue(e,i.ext.avg)}</span>
      <span title=${s("card.max")}>↑ ${this._formatValue(e,i.ext.max)}</span>
    </div>`}_renderHeader(e,t){const i=this._config,s=1===i.entities.length,o=e[0]??i.entities[0],n=i.value_display??(s?"primary":"all"),r=i.name??(s||"primary"===n?this._name(o):void 0),a=i.icon??(s||"primary"===n?void 0:null),l=void 0===r&&null!==a&&"all"===n,h=(void 0!==r||null!==a)&&!l,c=h?I`<div class="header ${"all"!==n||s?"":"tight"}">
          <div class="name">${r??""}</div>
          ${null!==a?I`<div class="icon">${this._renderIcon(o,a)}</div>`:G}
        </div>`:G;if(!e.length)return I`${c}<div class="info empty">${Be(this.hass,"card.all_hidden")}</div>`;if("none"===n)return I`${c}`;if("primary"===n)return I`${c}
        <div class="info fade" data-entity=${o.entity} style=${this._sizeStyle(o)}>
          <span class="value" style=${this._valueStyle(o)}>${this._formatState(o)}</span>
          <span class="measurement">${this._valueUnit(o)}</span>
          ${this._renderExtrema(o,t)}
        </div>`;const d=e.filter(e=>!1!==e.show_value),p=d.length>1,u=p&&!1!==i.legend_toggle&&"none"!==i.graph;return I`${c}
      <div class="values fade ${p?"multi":""} ${h?"":"noheader"}">
        ${d.map(e=>{const i=this._off.has(this._sid(e));return I`<div class="item ${i?"off":""}" data-entity=${e.entity} style=${this._sizeStyle(e)}>
            ${p?I`<div
                  class="item-name ${u?"toggle":""}"
                  data-toggle=${u?this._sid(e):""}
                  title=${u?Be(this.hass,"card.toggle_series"):""}
                >
                  ${this._renderMarker(e)}<span>${this._name(e)}</span>
                </div>`:G}
            <div class="item-value">
              <span class="value" style=${this._valueStyle(e)}>${this._formatState(e)}</span>
              <span class="measurement">${this._valueUnit(e)}</span>
            </div>
            ${this._renderExtrema(e,t)}
          </div>`})}
        ${l?I`<div class="icon corner-icon">${this._renderIcon(o,a??void 0)}</div>`:G}
      </div>`}_renderCompact(e){const t=this._config,i=e.filter(e=>!1!==e.show_value),s=e[0]??t.entities[0],o=[Number(t.compact_font_size??t.font_size)>0?`--bnc-cfs:${Number(t.compact_font_size??t.font_size)}px`:"",Number(t.compact_name_size)>0?`--bnc-cns:${Number(t.compact_name_size)}px`:""].filter(Boolean).join(";"),n=t.compact_graph&&"none"!==t.graph;return I`<div class="compact-row fade ${n?"over-graph":""} ${n&&t.day_night?"soft-halo":""}" style=${o}>
      ${t.compact_icon?I`<span class="icon compact-icon">${this._renderIcon(s,t.icon)}</span>`:G}
      ${t.name?I`<span class="compact-name">${t.name}</span>`:G}
      <div class="compact-values">
        ${i.length?i.map(e=>I`<span
                class="compact-item"
                data-entity=${e.entity}
                title=${this._name(e)}
                style=${Number(e.font_size)>0?`--bnc-cfs:${Number(e.font_size)}px`:""}
              >
                ${i.length>1||"icon"===t.legend_icon?this._renderMarker(e):G}
                <span class="compact-text">
                  ${t.compact_names?I`<span class="compact-label">${this._name(e)}</span>`:G}
                  <span class="vm">
                    <span class="value" style=${this._valueStyle(e)}>${this._formatState(e)}</span>
                    <span class="measurement">${this._valueUnit(e)}</span>
                  </span>
                </span>
              </span>`):I`<span class="empty">${Be(this.hass,"card.all_hidden")}</span>`}
      </div>
    </div>`}_renderGraph(e){const t=this._graphHeight(),i=!this._ds?.loaded,s=this._config.y_axis??Dt,o=this._config.x_axis??Lt,n=this._zoomOn&&!!this._view;return I`<div
      class="graph fade ${null!==this._hoverX?"active":""} ${"always"===o||n?"xa-always":""} ${this._zoomOn?"zoom":""}"
      style=${Number(this._config.height)>0?`height:${t}px;flex:none`:`flex:1 1 ${this._baseGraphHeight()}px;min-height:${Math.min(40,this._baseGraphHeight())}px`}
      @pointerdown=${this._onGraphDown}
      @pointermove=${this._onMove}
      @pointerup=${this._onGraphUp}
      @pointercancel=${this._onGraphUp}
      @pointerleave=${this._onLeave}
      @wheel=${this._onWheel}
    >
      ${e?I`${this._renderSvg(e,i)}
          ${this._view&&!this._view.live&&this._zoomOn?G:this._renderEndLabels(e)}
          ${i?I`<span class="sr-only" role="status">${Be(this.hass,"card.loading")}</span>`:G}
          ${e.hasData||i?G:I`<div class="nodata">
                ${this._ds?.errors().length?I`${Be(this.hass,"card.load_error")}<small>${this._ds.errors().join(" · ")}</small>`:Be(this.hass,"card.no_data")}
              </div>`}
          ${"none"!==s&&e.hasData?this._renderAxes(e,s):G}
          ${"none"!==o&&e.hasData?this._renderTimeAxis(e,n?"always":o):G}
          ${e.hasData?this._renderSunTimes(e):G} ${this._renderEventPins(e)}
          ${this._renderTooltip(e)}
          ${n?I`<button
                class="now-btn"
                style="right:${e.width-e.plotW+6}px"
                @pointerdown=${e=>e.stopPropagation()}
                @click=${this._resetView}
              >
                ${Be(this.hass,"card.back_to_now")}
              </button>`:G}`:G}
    </div>`}_renderAxes(e,t){const i=(e,t)=>`${this._formatValue(e,t)} ${this._unit(e)}`.trim();return I`<div class="axes ${"hover"===t?"hover":""}" style=${e.events.length?"bottom:24px":""}>
      ${e.axes.map(e=>{const t=t=>e.colored?`color:${this._colorFor(e.entity,t)}`:"";return I`<div class="axis">
          <span style=${t(e.hi)}>${i(e.entity,e.hi)}</span><span style=${t(e.lo)}>${i(e.entity,e.lo)}</span>
        </div>`})}
    </div>`}_isDark(){return!!this.hass?.themes?.darkMode}_renderDayNight(e){const t=Number(this.hass?.config?.latitude),i=Number(this.hass?.config?.longitude);if(!Number.isFinite(t)||!Number.isFinite(i))return G;const s=this._config,o=this._isDark(),n=!1!==s.stars,r=e.end-e.start,a=r/Math.max(1,e.plotW),l=JSON.stringify([e.width,e.plotW,Math.round(r/1e3),Math.floor(e.start/a),o,t,i,n,s.night_color,s.night_opacity,s.dawn_color,s.dusk_color,s.day_color,s.twilight_opacity,s.day_opacity,s.stars_brightness,s.stars_twinkle,s.stars_density,s.stars_color,s.stars_style,s.sky_top]);if(this._dnCache?.key===l)return this._dnCache.tpl;const h=(e,t)=>It(e)&&Number.isFinite(Number(e))?Math.max(0,Number(e))/100:t,c=s.night_color||(o?"#03061a":"#2b3d80"),d=h(s.night_opacity,o?.55:.13),p=s.dawn_color||"#ff8a3d",u=s.dusk_color||"#d9467a",m=h(s.twilight_opacity,o?.3:.2),f=s.day_color||"",_=h(s.day_opacity,o?.08:.06),g=Math.max(2,Math.round(e.plotW/4)),v=[];for(let s=0;s<=g;s++){const o=e.start+s/g*(e.end-e.start),n=tt(o,t,i),r=at(n);v.push({o:s/g,n:r.night,tw:r.twilight,d:r.day,rising:tt(o+6e5,t,i)>n})}const b=`${this._uid}-dn`,w=(t,i)=>{const s=(n=(e,t)=>e[1]===t[1]&&e[2]===t[2],(o=i).filter((e,t)=>0===t||t===o.length-1||!n(e,o[t-1])||!n(e,o[t+1])));var o,n;return s.some(([,,e])=>e>.001)?{def:j`<linearGradient id=${`${b}-${t}`} gradientUnits="userSpaceOnUse" x1="0" x2=${e.plotW} y1="0" y2="0">
          ${s.map(([e,t,i])=>j`<stop offset=${e} stop-color=${t} stop-opacity=${i.toFixed(3)}></stop>`)}</linearGradient>`,rect:j`<rect width=${e.width} height="100%" fill=${`url(#${b}-${t})`}></rect>`}:{def:G,rect:G}},y=w("n",v.map(e=>[e.o,c,e.n*d])),x=w("t",v.map(e=>[e.o,e.rising?p:u,e.tw*m])),$=f?w("d",v.map(e=>[e.o,f,e.d*_])):{def:G,rect:G};if(y.rect===G&&x.rect===G&&$.rect===G)return this._dnCache={key:l,tpl:I``},this._sky=void 0,this._dnCache.tpl;const k=!1!==s.sky_top,S=k?j`<linearGradient id=${`${b}-v`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stop-color="#fff"></stop><stop offset="1" stop-color="#fff" stop-opacity="0.5"></stop>
          </linearGradient>
          <mask id=${`${b}-vm`}><rect width=${e.width} height="100%" fill=${`url(#${b}-v)`}></rect></mask>`:G,M=k&&y.rect!==G?j`<g mask=${`url(#${b}-vm)`}>${y.rect}</g>`:y.rect;let N,A=G;const E=h(s.stars_brightness,.8),T=h(s.stars_twinkle,.5),z=h(s.stars_density,1),H=s.stars_style??"glow";if(n&&y.rect!==G&&E>0&&z>0){const t=s.stars_color?[s.stars_color]:o?["#ffffff","#ffffff","#ffffff","#d6e4ff","#fff0d4"]:["#26367a","#26367a","#3b4f9e","#45376f"],i=[],n=t=>v[Math.min(g,Math.max(0,Math.round(t/e.plotW*g)))].n,a=36e5,l=Math.min(120,a/r*e.plotW*(k?.24:.28)*z),h=parseInt(jt(this._uid),36),c=e.start+r*e.width/e.plotW;for(let s=Math.floor(e.start/a);s<=Math.floor(c/a);s++){const c=nt((h^Math.imul(s,2654435761))>>>0),d=Math.floor(l)+(c()<l%1?1:0);for(let l=0;l<d;l++){const l=((s+c())*a-e.start)/r*e.plotW,h=Math.pow(c(),3.2),d=k?.72*Math.pow(c(),1.5):Math.pow(c(),1.4),p=c(),u=c();if(l<-2||l>e.width+2)continue;const m=k?d<.2?1:Math.max(0,1-(d-.2)/.52):1-.6*d,f=n(l);if(f*m<.02)continue;const _=(o?.35:.5)+1.7*h,g=Math.min(1,(.3+.7*h)*E*m*f*(o?1:.9)),v=_e(this._resolve(t[Math.floor(p*t.length)])),b=u<T*(.3+h);i.push({x:l,y:d,r:_,o:g,color:v,tw:b,f:1,glow:"dot"!==H&&h>.5?.7*g:0,sparkle:"sparkle"===H&&h>.62})}}i.length&&(N={width:e.width,glowColor:this._resolve(t[0]),stars:i,twinkling:i.filter(e=>e.tw)},A=I`<canvas class="stars" style=${`width:${e.width}px`}></canvas>${N.twinkling.length?I`<canvas class="stars tw" style=${`width:${e.width}px`}></canvas>`:G}`)}const F=I`<div class="daynight" aria-hidden="true">
      <svg width=${e.width} height="100%">
        <defs>${$.def} ${x.def} ${y.def} ${S}</defs>
        ${$.rect} ${x.rect} ${M}
      </svg>
      ${A}
    </div>`;return this._dnCache={key:l,tpl:F},this._sky=N,F}_renderSunTimes(e){const t=[e,this.hass?.locale,this.hass?.language,this.hass?.config];return Gt(this._sunCache?.key,t)||(this._sunCache={key:t,tpl:I`${this._sunTimes(e)}`}),this._sunCache.tpl}_sunTimes(e){const t=this._config;if(!t.day_night||!1===t.sun_times)return G;const i=Number(this.hass?.config?.latitude),s=Number(this.hass?.config?.longitude);if(!Number.isFinite(i)||!Number.isFinite(s))return G;const o=t=>(t-e.start)/(e.end-e.start)*e.plotW;return I`${function(e,t,i,s){const o=6e5,n=[];let r=e,a=tt(r,i,s)-it;for(let l=e+o;l<=t+o;l+=o){const e=Math.min(l,t),o=tt(e,i,s)-it;if(a<0!=o<0){let t=r,l=e,h=a;for(let e=0;e<6;e++){const e=(t+l)/2,o=tt(e,i,s)-it;h<0==o<0?(t=e,h=o):l=e}n.push({t:Math.round((t+l)/2),type:o>0?"rise":"set"})}if(r=e,a=o,e>=t)break}return n}(e.start,e.end,i,s).filter(t=>o(t.t)>18&&o(t.t)<e.plotW-18).map(e=>I`<div class="sun-mark ${e.type}" style="left:${o(e.t)}px">
          <ha-icon .icon=${"rise"===e.type?"mdi:weather-sunset-up":"mdi:weather-sunset-down"}></ha-icon>
          <span>${Ze(this.hass,e.t,!1)}</span>
        </div>`)}`}_eventName(e){return e.name??this.hass?.states[e.entity]?.attributes.friendly_name??e.entity}_eventTimeText(e){const t=this._loadHours>24,i=Ze(this.hass,e.from,t);return e.open?`${Be(this.hass,"card.since")} ${i}`:`${i}–${Ze(this.hass,e.to,!1)}`}_renderEventShapes(e){if(!e.events.length)return G;const t=e.height-12,i=Math.min(4,Math.max(...e.events.map(e=>e.lane))+1),s=i>2?3:4,o=t-(i*s+2*(i-1))/2;return j`${e.events.map(e=>{const n=o+e.lane%i*(s+2);return j`
        ${e.pin&&!1!==(e.cfg.line??this._config.event_lines)?j`<line class="ev-guide" x1=${e.x1} x2=${e.x1} y1="0" y2=${t-10} style="stroke:${e.color}"></line>`:G}
        ${e.x2-e.x1>1?j`<rect class="ev-bar" x=${e.x1} y=${n} width=${e.x2-e.x1} height=${s} rx=${s/2} style="fill:${e.color}"></rect>`:G}`})}`}_renderEventPins(e){if(!e.events.length)return G;const t=e.events.filter(e=>e.showPin);return I`${t.map(e=>{const t=this.hass?.states[e.cfg.entity];return I`<div
        class="ev-pin"
        data-entity=${e.cfg.entity}
        title=${`${this._eventName(e.cfg)} · ${this._eventTimeText(e)}`}
        style="left:${e.x1}px;bottom:${12}px;--c:${e.color}"
      >
        <ha-state-icon .hass=${this.hass} .stateObj=${t} .icon=${e.cfg.icon}></ha-state-icon>
      </div>`})}`}_renderTimeAxis(e,t){const i=e=>Be(this.hass,e);return I`<div class="xaxis ${"hover"===t?"hover":""}" style=${e.events.length?"bottom:25px":""}>
      ${e.ticks.map(e=>I`<span class=${0===e.hours?"now":""} style="left:${e.x}px">${(e=>0===e?i("card.now"):e<1?`−${Math.round(60*e)} min`:e<48?`−${+e.toFixed(1)} h`:`−${+(e/24).toFixed(1)} d`)(e.hours)}</span>`)}
    </div>`}_renderSvg(e,t=!1){const i=[e,t,this._hoverX,this.hass?.locale,this.hass?.language];return Gt(this._svgCache?.key,i)||(this._svgCache={key:i,tpl:this._svg(e,t)}),this._svgCache.tpl}_svg(e,t){const i=this._hoverX,s=e.series.filter(e=>!e.off),o=t=>e.height-t.lineWidth/2-2,n=t=>e.hasData?t.segs.map(e=>Pe(e,t.smooth)):[`M0,${o(t)}L${e.plotW},${o(t)}`],r=Math.max(60,.35*e.plotW);return I`<svg width=${e.width} height=${e.height} viewBox="0 0 ${e.width} ${e.height}">
      <defs>
        ${t?j`<linearGradient id=${`${this._uid}-glow`} x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stop-color="#fff" stop-opacity="0"></stop>
                <stop offset="0.5" stop-color="#fff" stop-opacity="0.9"></stop>
                <stop offset="1" stop-color="#fff" stop-opacity="0"></stop>
              </linearGradient>
              <mask id=${`${this._uid}-glowmask`}>
                ${s.map(e=>n(e).map(t=>j`<path d=${t} fill="none" stroke="#fff" stroke-width=${e.lineWidth+3} stroke-linecap="round"></path>`))}
              </mask>`:G}
        ${s.map(e=>e.gradId?j`<linearGradient id=${e.gradId} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${e.y(e.lo)} y2=${e.y(e.y.maxValue)}>
                ${e.grad.map(e=>j`<stop offset=${e.offset} stop-color=${e.color}></stop>`)}
              </linearGradient>`:G)}
        ${s.map(t=>t.fillGradId?j`<linearGradient id=${t.fillGradId} gradientUnits="userSpaceOnUse"
                x1=${t.buckets.x0??0} x2=${(t.buckets.x0??0)+(t.buckets.dx??0)*(t.buckets.mean.length-1)||e.plotW} y1="0" y2="0">
                ${t.fillGrad.map(e=>j`<stop offset=${e.offset} stop-color=${e.color}></stop>`)}
              </linearGradient>`:G)}
        ${e.room?j`<linearGradient id=${`${this._uid}-pkg`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${-e.room} y2="0">
                <stop offset="0" stop-color="#fff" stop-opacity="0.6"></stop>
                <stop offset="1" stop-color="#fff" stop-opacity="1"></stop>
              </linearGradient>
              <mask id=${`${this._uid}-pk`} maskUnits="userSpaceOnUse" x="0" y=${-e.room} width=${e.width} height=${e.height+e.room}>
                <rect x="0" y=${-e.room} width=${e.width} height=${e.height+e.room} fill=${`url(#${this._uid}-pkg)`}></rect>
              </mask>`:G}
      </defs>
      ${e.thresholds.map(t=>j`<line class="threshold" x1="0" x2=${e.plotW} y1=${t.y} y2=${t.y} style="stroke:${t.color}"></line>`)}
      ${e.ticks.map(t=>0===t.hours?G:j`<line class="tick" x1=${t.x} x2=${t.x} y1="0" y2=${e.height}></line>`)}
      ${this._renderEventShapes(e)}
      <g mask=${e.room?`url(#${this._uid}-pk)`:G}>
      ${s.map(t=>{const i=t.gradId?`url(#${t.gradId})`:t.color,s=t.fillGradId?`url(#${t.fillGradId})`:i;return j`<g>
          ${t.band?j`<path class="band" d=${function(e,t,i){const s=e.mean.length;let o="",n=[];const r=()=>{if(n.length>1){const s=n.map(s=>`${Ve(Ce(e,s,t))},${Ve(i(e.bandHi[s]))}`),r=n.map(s=>`${Ve(Ce(e,s,t))},${Ve(i(e.bandLo[s]))}`).reverse();o+=`M${s.join("L")}L${r.join("L")}Z`}n=[]};for(let t=0;t<s;t++)Number.isFinite(e.bandLo[t])&&Number.isFinite(e.bandHi[t])?n.push(t):r();return r(),o}(t.buckets,e.plotW,t.y)} style="fill:${i}"></path>`:G}
          ${t.fill?t.segs.map(i=>j`<path class="fill" d=${function(e,t,i){return e.length<2?"":`${Pe(e,t)}L${Ve(e[e.length-1][0])},${i}L${Ve(e[0][0])},${i}Z`}(i,t.smooth,e.height)} style="fill:${s}"></path>`):G}
          ${t.segs.map(e=>j`<path class="line" d=${Pe(e,t.smooth)} style="stroke:${i};stroke-width:${t.lineWidth}px"></path>`)}
        </g>`})}
      </g>
      ${!e.hasData&&t?s.map(e=>j`<path class="line placeholder" d=${n(e)[0]} style="stroke:${e.color};stroke-width:${e.lineWidth}px"></path>`):G}
      ${t?j`<g mask=${`url(#${this._uid}-glowmask)`}>
            <rect class="glow" x=${-r} y="0" width=${r} height=${e.height} fill=${`url(#${this._uid}-glow)`}
              style=${`--sweep:${e.plotW+r}px`}></rect>
          </g>`:G}
      ${null!==i?j`<line class="cursor" x1=${i} x2=${i} y1="0" y2=${e.height}></line>
          ${s.map(t=>{const s=Oe(t.buckets,i,e.plotW);return Number.isFinite(s)?j`<circle class="dot" cx=${i} cy=${t.y(s)} r="4" style="fill:${this._colorFor(t.cfg,s)}"></circle>`:G})}`:G}
    </svg>
    ${e.thresholds.map(t=>I`<div class="threshold-label" style="top:${t.y}px;right:${e.width-e.plotW+4}px;color:${t.color}">
        ${this._formatValue(t.entity,t.value)}
      </div>`)}`}_renderEndLabels(e){const t=this._config.end_labels??Ft;if("none"===t)return G;const i=e.series.filter(e=>!e.off).map(t=>{const i=this._current(t.cfg),s=function(e){for(let t=e.length-1;t>=0;t--)if(Number.isFinite(e[t]))return e[t];return NaN}(t.buckets.mean),o=t.y(Number.isFinite(i)?i:s);return{s:t,v:i,y:Number.isFinite(o)?o:e.height/2}}).sort((e,t)=>e.y-t.y);for(let e=1;e<i.length;e++)i[e].y=Math.max(i[e].y,i[e-1].y+18);const s=i.length?i[i.length-1].y-(e.height-9-12):0;if(s>0)for(const e of i)e.y-=s;for(const e of i)e.y=Math.max(e.y,9);return I`${i.map(({s:i,v:s,y:o})=>{const n=this._colorFor(i.cfg,s);return I`<div class="end-label" data-entity=${i.cfg.entity} style="left:${e.plotW+4}px;top:${o}px;color:${n}">
        ${"icon"===t||"icon_value"===t?this._renderIcon(i.cfg):G}
        ${"value"===t||"icon_value"===t?I`<span>${this._formatState(i.cfg)}<small>${this._valueUnit(i.cfg)?` ${this._valueUnit(i.cfg)}`:""}</small></span>`:G}
      </div>`})}`}_renderTooltip(e){const t=this._hoverX;if(null===t)return G;const i=e.start+t/e.plotW*(e.end-e.start),s=e.series.filter(e=>!e.off).map(i=>({s:i,v:Oe(i.buckets,t,e.plotW)})),o=t>e.width/2;return I`<div class="tooltip" style="${o?`right:${e.width-t+10}px`:`left:${t+10}px`}">
      <div class="tt-time">${Ze(this.hass,i,this._loadHours>24)}</div>
      ${s.map(({s:e,v:t})=>I`<div class="tt-row">
          <span class="marker dot" style="background:${this._colorFor(e.cfg,t)}"></span>
          ${s.length>1?I`<span class="tt-name">${this._name(e.cfg)}</span>`:G}
          <span class="tt-value">${Number.isFinite(t)?this._formatValue(e.cfg,t):"–"} ${this._unit(e.cfg)}</span>
        </div>`)}
      ${e.events.filter(e=>i>=e.from&&i<=e.to).map(e=>I`<div class="tt-row tt-event">
            <span class="marker dot" style="background:${e.color}"></span>
            <span class="tt-name">${this._eventName(e.cfg)}</span>
            <span class="tt-value">${this._eventTimeText(e)}</span>
          </div>`)}
    </div>`}}Bt.properties={hass:{attribute:!1},_config:{state:!0},_compact:{state:!0},_width:{state:!0},_graphH:{state:!0},_room:{state:!0},_view:{state:!0},_hoverX:{state:!0},_tick:{state:!0},_off:{state:!0}},Bt.styles=n`
    :host {
      display: block;
      position: relative;
    }
    :host([alert])::after {
      --c: var(--bnc-alert-color, var(--error-color, #db4437));
      content: "";
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow:
        0 0 0 2px var(--c),
        0 0 18px 4px color-mix(in srgb, var(--c) 55%, transparent),
        inset 0 0 28px color-mix(in srgb, var(--c) 28%, transparent);
      /* a few steps per second instead of 60 frames: costs (almost) nothing on wall tablets */
      animation: bnc-glow 2.4s steps(12) infinite;
    }
    :host([alert-style="blink"])::after {
      animation: bnc-blink 1s steps(1, end) infinite;
    }
    :host([alert-style="static"])::after {
      animation: none;
    }
    @keyframes bnc-glow {
      0%,
      100% {
        opacity: 0.3;
      }
      50% {
        opacity: 1;
      }
    }
    @keyframes bnc-blink {
      50% {
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      :host([alert])::after {
        animation: none;
      }
    }
    ha-card {
      height: 100%;
      position: relative;
      isolation: isolate; /* the day/night layer sits behind the content but above the card background */
      overflow: hidden;
      display: flex;
      flex-direction: column;
      cursor: pointer;
      outline: none;
      box-sizing: border-box;
    }
    ha-card:focus-visible {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    .fade {
      animation: bnc-in 0.2s ease-out;
    }
    @keyframes bnc-in {
      from {
        opacity: 0;
        transform: translateY(3px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .fade {
        animation: none;
      }
    }
    .header {
      display: flex;
      padding: 8px 16px 0;
      justify-content: space-between;
    }
    /* peak_overflow: the peaks rise behind the header – keep the text on top and readable */
    .peaks .header,
    .peaks .values,
    .peaks .info {
      position: relative;
      z-index: 1;
      pointer-events: none;
      text-shadow:
        0 0 4px var(--ha-card-background, var(--card-background-color, #fff)),
        0 0 8px var(--ha-card-background, var(--card-background-color, #fff));
    }
    .peaks .header > *,
    .peaks .values > *,
    .peaks .info > * {
      pointer-events: auto;
    }
    .header.tight {
      padding-top: 6px;
    }
    .header.tight .name,
    .header.tight .icon {
      line-height: 34px;
    }
    .name {
      color: var(--bnc-cnc, var(--secondary-text-color));
      line-height: 40px;
      font-weight: 500;
      font-size: 16px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .icon {
      color: var(--state-icon-color, var(--paper-item-icon-color));
      line-height: 40px;
    }
    .info {
      padding: 0 16px 16px;
      margin-top: -4px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      line-height: max(28px, calc(var(--bnc-fs, 28px) * 1.1));
    }
    .info.empty {
      color: var(--secondary-text-color);
      padding-top: 12px;
    }
    .value {
      font-size: var(--bnc-fs, 28px);
      margin-right: 4px;
      margin-inline-end: 4px;
    }
    .measurement {
      font-size: calc(var(--bnc-fs, 28px) * 0.64);
      color: var(--secondary-text-color);
    }
    .extrema {
      display: flex;
      gap: 10px;
      font-size: 12px;
      line-height: 16px;
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    .values {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 20px;
      padding: 0 16px 16px;
      margin-top: -4px;
    }
    .values.noheader {
      padding-top: 12px;
      margin-top: 0;
    }
    .corner-icon {
      margin-left: auto;
      align-self: flex-start;
      line-height: 24px;
    }
    .values.multi .value {
      font-size: var(--bnc-fs, 24px);
    }
    .values.multi .measurement {
      font-size: calc(var(--bnc-fs, 24px) * 0.62);
    }
    .item {
      min-width: 0;
      transition: opacity 0.2s;
    }
    .item.off {
      opacity: 0.45;
    }
    .item.off .item-name span {
      text-decoration: line-through;
    }
    .item-value {
      line-height: max(28px, calc(var(--bnc-fs, 24px) * 1.15));
      white-space: nowrap;
    }
    .item-name {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      line-height: 16px;
      color: var(--bnc-cnc, var(--secondary-text-color));
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .item-name.toggle {
      border-radius: 4px;
    }
    @media (hover: hover) {
      .item-name.toggle:hover {
        color: var(--primary-text-color);
      }
    }
    .marker.dot {
      display: inline-block;
      flex: none;
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }
    .marker.icon {
      --mdc-icon-size: 18px;
      display: inline-flex;
      align-items: center;
      line-height: 0;
    }
    .marker.icon ha-state-icon {
      display: flex;
    }
    .graph {
      position: relative;
      width: 100%;
      touch-action: pan-y;
    }
    /* zoom: the page may still scroll vertically, everything else belongs to the graph */
    .graph.zoom {
      cursor: grab;
      user-select: none;
      -webkit-user-select: none;
    }
    .now-btn {
      position: absolute;
      top: 4px;
      z-index: 3;
      font: inherit;
      font-size: 12px;
      line-height: 20px;
      padding: 0 10px;
      border: 0;
      border-radius: 10px;
      color: var(--text-primary-color, #fff);
      background: var(--primary-color, #03a9f4);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      cursor: pointer;
    }
    /* the svg must not influence the layout – its size follows the measured area */
    .graph svg {
      position: absolute;
      left: 0;
      top: 0;
    }
    svg {
      display: block;
      overflow: visible;
    }
    .line {
      fill: none;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .fill {
      opacity: 0.15;
      stroke: none;
    }
    .band {
      opacity: 0.16;
      stroke: none;
    }
    .tick {
      stroke: var(--divider-color, rgba(0, 0, 0, 0.12));
      stroke-width: 1;
      opacity: 0;
      transition: opacity 0.2s;
    }
    .graph:hover .tick,
    .graph.active .tick,
    .graph.xa-always .tick {
      opacity: 1;
    }
    .xaxis {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 1px;
      height: 12px;
      pointer-events: none;
      transition: opacity 0.2s;
      font-size: 10px;
      line-height: 12px;
      color: var(--secondary-text-color);
    }
    .xaxis.hover {
      opacity: 0;
    }
    .graph:hover .xaxis.hover,
    .graph.active .xaxis.hover {
      opacity: 1;
    }
    .xaxis span {
      position: absolute;
      bottom: 0;
      transform: translateX(-50%);
      white-space: nowrap;
      padding: 0 2px;
      border-radius: 3px;
      background: color-mix(in srgb, var(--card-background-color, #fff) 75%, transparent);
    }
    .xaxis span.now {
      transform: translateX(-100%);
    }
    .threshold {
      stroke-width: 1;
      stroke-dasharray: 4 4;
      opacity: 0.7;
    }
    .threshold-label {
      position: absolute;
      transform: translateY(-100%);
      font-size: 10px;
      line-height: 12px;
      padding-bottom: 1px;
      pointer-events: none;
      opacity: 0.9;
    }
    .cursor {
      stroke: var(--secondary-text-color);
      stroke-width: 1;
      stroke-dasharray: 3 3;
      opacity: 0.7;
    }
    .dot {
      stroke: var(--card-background-color, #fff);
      stroke-width: 2;
    }
    .axes {
      position: absolute;
      inset: 0 auto 0 0;
      display: flex;
      gap: 6px;
      padding: 2px 6px;
      pointer-events: none;
      transition: opacity 0.2s;
    }
    .axes.hover {
      opacity: 0;
    }
    .graph:hover .axes.hover,
    .graph.active .axes.hover {
      opacity: 1;
    }
    .axis {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      font-size: 10px;
      line-height: 12px;
      color: var(--secondary-text-color);
    }
    .axis span {
      background: color-mix(in srgb, var(--card-background-color, #fff) 75%, transparent);
      border-radius: 3px;
      padding: 0 2px;
    }
    .end-label {
      position: absolute;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      gap: 2px;
      font-size: 13px;
      font-weight: 500;
      line-height: 16px;
      white-space: nowrap;
      pointer-events: auto;
      --mdc-icon-size: 18px;
    }
    .end-label small {
      font-size: 11px;
      opacity: 0.8;
    }
    .placeholder {
      opacity: 0.35;
    }
    .glow {
      animation: bnc-sweep 1.6s ease-in-out infinite;
    }
    @keyframes bnc-sweep {
      from {
        transform: translateX(0);
      }
      to {
        transform: translateX(var(--sweep));
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .glow {
        animation: none;
        opacity: 0;
      }
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }
    .nodata {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      text-align: center;
      padding: 0 16px;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .tooltip {
      position: absolute;
      top: 4px;
      z-index: 1;
      pointer-events: none;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-radius: 8px;
      padding: 6px 8px;
      font-size: 12px;
      line-height: 18px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
      white-space: nowrap;
    }
    .tt-time {
      color: var(--secondary-text-color);
    }
    .tt-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .tt-value {
      margin-left: auto;
      font-weight: 500;
    }
    .ev-guide {
      stroke-width: 1;
      stroke-dasharray: 2 3;
      opacity: 0.45;
    }
    .ev-bar {
      opacity: 0.75;
    }
    .ev-pin {
      position: absolute;
      transform: translate(-50%, 50%);
      width: 17px;
      height: 17px;
      box-sizing: border-box;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--c);
      background: color-mix(in srgb, var(--c) 18%, var(--card-background-color, #fff));
      border: 1px solid color-mix(in srgb, var(--c) 70%, transparent);
      --mdc-icon-size: 11px;
      pointer-events: auto;
      z-index: 1;
    }
    .ev-pin ha-state-icon {
      display: flex;
    }
    .tt-event .tt-value {
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .daynight {
      position: absolute;
      inset: 0;
      z-index: -1;
      pointer-events: none;
    }
    .daynight svg,
    .daynight canvas {
      position: absolute;
      left: 0;
      top: 0;
    }
    .daynight canvas {
      height: 100%;
    }
    .sun-mark {
      position: absolute;
      top: 2px;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 9.5px;
      line-height: 11px;
      pointer-events: none;
      --mdc-icon-size: 15px;
      opacity: 0.85;
    }
    .sun-mark.rise {
      color: #e0a43a;
    }
    .sun-mark.set {
      color: #9aa6e6;
    }
    .session-log {
      position: relative;
      z-index: 1;
      flex: none;
      padding: 0 16px 4px;
      font-size: 10px;
      line-height: 13px;
      color: var(--secondary-text-color);
    }
    .session-log div {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .graph.bg {
      position: absolute;
      inset: 0;
      pointer-events: none;
      opacity: 0.28;
      overflow: hidden;
      border-radius: inherit;
    }
    .compact-icon {
      flex: none;
      line-height: 0;
    }
    /* text above the background graph: a soft halo in the card colour keeps it readable */
    .compact-row.over-graph {
      --bnc-halo: var(--ha-card-background, var(--card-background-color, #fff));
      text-shadow:
        0 0 2px var(--bnc-halo),
        0 0 4px var(--bnc-halo),
        0 0 8px var(--bnc-halo),
        0 0 12px var(--bnc-halo);
    }
    /* above the night shading a strong halo would show as light boxes */
    .compact-row.over-graph.soft-halo {
      text-shadow: 0 0 3px var(--bnc-halo);
    }
    .compact-row.over-graph ha-state-icon,
    .compact-row.over-graph .marker.dot {
      filter: drop-shadow(0 0 3px var(--bnc-halo)) drop-shadow(0 0 6px var(--bnc-halo));
    }
    .compact-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .compact-label {
      color: var(--bnc-cnc, var(--secondary-text-color));
      font-size: max(11px, calc(var(--bnc-cfs, 20px) * 0.55));
      line-height: 1.2;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 12em;
    }
    .compact-row {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 16px;
      min-height: 40px;
      box-sizing: border-box;
    }
    .compact-name {
      min-width: 3em;
      color: var(--bnc-cnc, var(--secondary-text-color));
      font-size: var(--bnc-cns, inherit);
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 0 1 auto;
    }
    .compact-values {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 16px;
      margin-left: auto;
      justify-content: flex-end;
    }
    .compact-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }
    .compact-item .vm {
      display: inline-flex;
      align-items: baseline;
      gap: 3px;
      line-height: max(24px, calc(var(--bnc-cfs, 20px) * 1.2));
    }
    .compact-item .value {
      font-size: var(--bnc-cfs, 20px);
      margin: 0;
    }
    .compact-item .measurement {
      font-size: calc(var(--bnc-cfs, 20px) * 0.7);
    }
    .empty {
      color: var(--secondary-text-color);
    }
  `;const Gt=(e,t)=>!!e&&e.length===t.length&&e.every((e,i)=>e===t[i]);function Kt(e){let t=1/0,i=-1/0;for(let s=0;s<e.bandLo.length;s++)e.bandLo[s]<t&&(t=e.bandLo[s]),e.bandHi[s]>i&&(i=e.bandHi[s]);return[t,i]}function Xt(e){let t=0;for(const i of e.values())i.first&&t++;return t}function Zt(e,t){const i=t.split(".")[0];if(!["sensor","number","input_number"].includes(i))return!1;const s=e.states[t];if(!s)return!1;const o=s.attributes;return!("sensor"===i&&!o.unit_of_measurement&&!o.state_class)&&("unavailable"===s.state||"unknown"===s.state||Number.isFinite(Number(s.state)))}customElements.get("best-number-card")||(customElements.define("best-number-card",Bt),console.info(`%c BEST-NUMBER-CARD %c v${At} `,"color:#fff;background:#03a9f4;font-weight:700","color:#03a9f4")),window.customCards=window.customCards||[],window.customCards.some(e=>"best-number-card"===e.type)||window.customCards.push({type:"best-number-card",name:"Best Number Card",description:"Sensor card for multiple entities with color scales and efficient history loading.",preview:!0,documentationURL:"https://github.com/zitroaen/bestnumbercard",getEntitySuggestion:(e,t)=>Zt(e,t)?{config:{type:"custom:best-number-card",entities:[{entity:t}]}}:null});export{Bt as BestNumberCard,At as VERSION,Zt as isNumericSensor};

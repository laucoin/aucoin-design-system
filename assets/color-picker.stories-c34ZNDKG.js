import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-B37ALzl1.js";import{c as i,h as a,i as o,t as s}from"./lit-C-yi4tJF.js";import{f as c,g as l,h as u,i as d,m as ee,r as te,s as f,u as p}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{i as ne,t as re}from"./chunk.GLCHG5AS-VWccPeY9.js";import{n as m}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as ie}from"./event-options-D0Ng_XU4.js";import{r as h,t as ae}from"./if-defined-BWhk_Lh8.js";import{n as oe}from"./default-options-CATmW9KE.js";import{t as se}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{i as ce,n as g,r as le,t as ue}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{i as de,n as fe,r as pe,t as me}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as he,t as ge}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as _e,r as ve}from"./chunk.UTUZX7MH-Bg8jB29A.js";import{n as _,t as ye}from"./class-map-BAdROByN.js";import{n as be,t as xe}from"./chunk.F5GCMWEA-1DvTrqZt.js";import{n as Se,t as Ce}from"./chunk.7MDK5UKJ-BMo8FmPA.js";import{n as we,t as v}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as y}from"./chunk.F25QOBDY-Bvk7PCEz.js";import{n as b}from"./chunk.JATN5J6W-CVtbcoWb.js";import{r as x,t as Te}from"./style-map-XFYZL9IW.js";import{n as Ee,t as De}from"./chunk.GWSUX3V5-vJHu_zbp.js";import{n as S,t as Oe}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{a as ke,i as Ae,n as je,t as Me}from"./form-field-BCBEnTOd.js";import{n as Ne,t as C}from"./chunk.HEEBTYY6-HEEfd5iY.js";import{i as Pe,n as w,r as Fe,t as Ie}from"./chunk.3H2FQERJ-Dhy4jYP-.js";import{n as T,r as E}from"./chunk.LLYR675Q-BV47NJ4u.js";import{n as Le,r as Re}from"./chunk.NEAHAQTP-CIOqvsJK.js";import{l as ze,n as Be}from"./chunk.VPYLFBIX-CK_LKjnW.js";var D;function O(){return(O=e((()=>{s(),D=a`
  :host {
    --grid-width: 17em;
    --grid-height: 12em;
    --grid-handle-size: 1.25em;
    --slider-height: 1em;
    --slider-handle-size: calc(var(--slider-height) + 0.25em);
  }

  .color-picker {
    background-color: var(--wa-color-surface-raised);
    border-radius: var(--wa-border-radius-m);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    border-color: var(--wa-color-surface-border);
    box-shadow: var(--wa-shadow-m);
    color: var(--color);
    font: inherit;
    font-size: inherit;
    user-select: none;
    width: var(--grid-width);
    -webkit-user-select: none;
  }

  .grid {
    position: relative;
    height: var(--grid-height);
    background-image:
      linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%),
      linear-gradient(to right, #fff 0%, rgba(255, 255, 255, 0) 100%);
    border-top-left-radius: calc(var(--wa-border-radius-m) - var(--wa-border-width-s));
    border-top-right-radius: calc(var(--wa-border-radius-m) - var(--wa-border-width-s));
    cursor: crosshair;
    forced-color-adjust: none;
  }

  .grid-handle {
    position: absolute;
    width: var(--grid-handle-size);
    height: var(--grid-handle-size);
    border-radius: var(--wa-border-radius-circle);
    box-shadow: 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);
    border: solid 0.125rem white;
    margin-top: calc(var(--grid-handle-size) / -2);
    margin-left: calc(var(--grid-handle-size) / -2);
    transition: scale var(--wa-transition-normal) var(--wa-transition-easing);
  }

  .grid-handle-dragging {
    cursor: none;
    scale: 1.5;
  }

  .grid-handle:focus-visible {
    outline: var(--wa-focus-ring);
  }

  .controls {
    padding: 0.75em;
    display: flex;
    align-items: center;
  }

  .sliders {
    flex: 1 1 auto;
  }

  .slider {
    position: relative;
    height: var(--slider-height);
    border-radius: var(--wa-border-radius-s);
    box-shadow: inset 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);
    forced-color-adjust: none;
  }

  .slider:not(:last-of-type) {
    margin-bottom: 0.75em;
  }

  .slider-handle {
    position: absolute;
    top: calc(50% - var(--slider-handle-size) / 2);
    width: var(--slider-handle-size);
    height: var(--slider-handle-size);
    border-radius: var(--wa-border-radius-circle);
    border: solid 0.125rem white;
    box-shadow: 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);
    margin-left: calc(var(--slider-handle-size) / -2);
  }

  .slider-handle:focus-visible {
    outline: var(--wa-focus-ring);
  }

  .hue {
    background-image: linear-gradient(
      to right,
      rgb(255, 0, 0) 0%,
      rgb(255, 255, 0) 17%,
      rgb(0, 255, 0) 33%,
      rgb(0, 255, 255) 50%,
      rgb(0, 0, 255) 67%,
      rgb(255, 0, 255) 83%,
      rgb(255, 0, 0) 100%
    );
  }

  .alpha .alpha-gradient {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
  }

  .preview {
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 3em;
    height: 3em;
    border: none;
    border-radius: var(--wa-border-radius-circle);
    background: none;
    font-size: inherit;
    margin-inline-start: 0.75em;
    cursor: copy;
    forced-color-adjust: none;
  }

  .preview:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    box-shadow: inset 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);

    /* We use a custom property in lieu of currentColor because of https://bugs.webkit.org/show_bug.cgi?id=216780 */
    background-color: var(--preview-color);
  }

  .preview:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  .preview-color {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: solid 0.0625rem rgba(0, 0, 0, 0.125);
  }

  .preview-color-copied {
    animation: pulse 850ms;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--wa-color-brand-fill-loud);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }

  .user-input {
    display: flex;
    align-items: center;
    padding: 0 0.75em 0.75em 0.75em;
  }

  .user-input wa-input {
    min-width: 0; /* fix input width in Safari */
    flex: 1 1 auto;

    &::part(form-control-label) {
      /* Visually hidden */
      position: absolute !important;
      width: 1px !important;
      height: 1px !important;
      clip: rect(0 0 0 0) !important;
      clip-path: inset(50%) !important;
      border: none !important;
      overflow: hidden !important;
      white-space: nowrap !important;
      padding: 0 !important;
    }
  }

  .user-input wa-button-group {
    margin-inline-start: 0.75em;

    &::part(button-group) {
      flex-wrap: nowrap;
    }
  }

  .user-input wa-button:first-of-type {
    min-width: 3em;
    max-width: 3em;
  }

  .swatches {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(1.5em, 100%), 1fr));
    grid-gap: 0.5em;
    justify-items: center;
    border-block-start: var(--wa-form-control-border-style) var(--wa-form-control-border-width)
      var(--wa-color-surface-border);
    padding: 0.5em;
    forced-color-adjust: none;
  }

  .swatch {
    position: relative;
    aspect-ratio: 1 / 1;
    width: 100%;
    border-radius: var(--wa-border-radius-s);
  }

  .swatch .swatch-color {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: solid 0.0625rem rgba(0, 0, 0, 0.125);
    border-radius: inherit;
    cursor: pointer;
  }

  .swatch:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  .transparent-bg {
    background-image:
      linear-gradient(45deg, var(--wa-color-neutral-fill-normal) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, var(--wa-color-neutral-fill-normal) 75%),
      linear-gradient(45deg, transparent 75%, var(--wa-color-neutral-fill-normal) 75%),
      linear-gradient(45deg, var(--wa-color-neutral-fill-normal) 25%, transparent 25%);
    background-size: 0.5rem 0.5rem;
    background-position:
      0 0,
      0 0,
      -0.25rem -0.25rem,
      0.25rem 0.25rem;
  }

  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    .grid,
    .grid-handle,
    .slider,
    .slider-handle,
    .preview,
    .swatch,
    .swatch-color {
      pointer-events: none;
    }
  }

  /*
   * Color dropdown
   */

  .color-dropdown {
    display: contents;
  }

  .color-dropdown::part(panel) {
    max-height: none;
    background-color: var(--wa-color-surface-raised);
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    overflow: visible;
  }

  .trigger {
    display: block;
    position: relative;
    background-color: transparent;
    border: none;
    cursor: pointer;
    font-size: inherit;
    forced-color-adjust: none;
    width: var(--wa-form-control-height);
    height: var(--wa-form-control-height);
    border-radius: var(--wa-form-control-border-radius);
  }

  .trigger:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    background-color: currentColor;
    box-shadow:
      inset 0 0 0 var(--wa-form-control-border-width) var(--wa-form-control-border-color),
      inset 0 0 0 calc(var(--wa-form-control-border-width) * 3) var(--wa-color-surface-default);
  }

  .trigger-empty:before {
    background-color: transparent;
  }

  .trigger:focus-visible {
    outline: none;
  }

  .trigger:focus-visible:not(.trigger:disabled) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  :host([disabled]) :is(.label, .trigger) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .form-control.form-control-has-label .label {
    cursor: pointer;
    display: inline-block;
  }
`})))()}function k(e,t){Ve(e)&&(e=`100%`);let n=He(e);return e=t===360?e:Math.min(t,Math.max(0,parseFloat(e))),n&&(e=parseInt(String(e*t),10)/100),Math.abs(e-t)<1e-6?1:e=t===360?(e<0?e%t+t:e%t)/parseFloat(String(t)):e%t/parseFloat(String(t))}function A(e){return Math.min(1,Math.max(0,e))}function Ve(e){return typeof e==`string`&&e.indexOf(`.`)!==-1&&parseFloat(e)===1}function He(e){return typeof e==`string`&&e.indexOf(`%`)!==-1}function j(e){return e=parseFloat(e),(isNaN(e)||e<0||e>1)&&(e=1),e}function M(e){return Number(e)<=1?`${Number(e)*100}%`:e}function N(e){return e.length===1?`0`+e:String(e)}function Ue(e,t,n){return{r:k(e,255)*255,g:k(t,255)*255,b:k(n,255)*255}}function P(e,t,n){e=k(e,255),t=k(t,255),n=k(n,255);let r=Math.max(e,t,n),i=Math.min(e,t,n),a=0,o=0,s=(r+i)/2;if(r===i)o=0,a=0;else{let c=r-i;switch(o=s>.5?c/(2-r-i):c/(r+i),r){case e:a=(t-n)/c+(t<n?6:0);break;case t:a=(n-e)/c+2;break;case n:a=(e-t)/c+4}a/=6}return{h:a,s:o,l:s}}function F(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*(6*n):n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function We(e,t,n){let r,i,a;if(e=k(e,360),t=k(t,100),n=k(n,100),t===0)i=n,a=n,r=n;else{let o=n<.5?n*(1+t):n+t-n*t,s=2*n-o;r=F(s,o,e+1/3),i=F(s,o,e),a=F(s,o,e-1/3)}return{r:r*255,g:i*255,b:a*255}}function I(e,t,n){e=k(e,255),t=k(t,255),n=k(n,255);let r=Math.max(e,t,n),i=Math.min(e,t,n),a=0,o=r,s=r-i,c=r===0?0:s/r;if(r===i)a=0;else{switch(r){case e:a=(t-n)/s+(t<n?6:0);break;case t:a=(n-e)/s+2;break;case n:a=(e-t)/s+4}a/=6}return{h:a,s:c,v:o}}function Ge(e,t,n){e=k(e,360)*6,t=k(t,100),n=k(n,100);let r=Math.floor(e),i=e-r,a=n*(1-t),o=n*(1-i*t),s=n*(1-(1-i)*t),c=r%6,l=[n,o,a,a,s,n][c],u=[s,n,n,o,a,a][c],d=[a,a,s,n,n,o][c];return{r:l*255,g:u*255,b:d*255}}function L(e,t,n,r){let i=[N(Math.round(e).toString(16)),N(Math.round(t).toString(16)),N(Math.round(n).toString(16))];return r&&i[0].startsWith(i[0].charAt(1))&&i[1].startsWith(i[1].charAt(1))&&i[2].startsWith(i[2].charAt(1))?i[0].charAt(0)+i[1].charAt(0)+i[2].charAt(0):i.join(``)}function Ke(e,t,n,r,i){let a=[N(Math.round(e).toString(16)),N(Math.round(t).toString(16)),N(Math.round(n).toString(16)),N(Je(r))];return i&&a[0].startsWith(a[0].charAt(1))&&a[1].startsWith(a[1].charAt(1))&&a[2].startsWith(a[2].charAt(1))&&a[3].startsWith(a[3].charAt(1))?a[0].charAt(0)+a[1].charAt(0)+a[2].charAt(0)+a[3].charAt(0):a.join(``)}function qe(e,t,n,r){let i=e/100,a=t/100,o=n/100,s=r/100;return{r:255*(1-i)*(1-s),g:255*(1-a)*(1-s),b:255*(1-o)*(1-s)}}function R(e,t,n){let r=1-e/255,i=1-t/255,a=1-n/255,o=Math.min(r,i,a);return o===1?(r=0,i=0,a=0):(r=(r-o)/(1-o)*100,i=(i-o)/(1-o)*100,a=(a-o)/(1-o)*100),o*=100,{c:Math.round(r),m:Math.round(i),y:Math.round(a),k:Math.round(o)}}function Je(e){return Math.round(parseFloat(e)*255).toString(16)}function z(e){return B(e)/255}function B(e){return parseInt(e,16)}function Ye(e){return{r:e>>16,g:(e&65280)>>8,b:e&255}}function V(){return(V=e((()=>{})))()}var H;function U(){return(U=e((()=>{H={aliceblue:`#f0f8ff`,antiquewhite:`#faebd7`,aqua:`#00ffff`,aquamarine:`#7fffd4`,azure:`#f0ffff`,beige:`#f5f5dc`,bisque:`#ffe4c4`,black:`#000000`,blanchedalmond:`#ffebcd`,blue:`#0000ff`,blueviolet:`#8a2be2`,brown:`#a52a2a`,burlywood:`#deb887`,cadetblue:`#5f9ea0`,chartreuse:`#7fff00`,chocolate:`#d2691e`,coral:`#ff7f50`,cornflowerblue:`#6495ed`,cornsilk:`#fff8dc`,crimson:`#dc143c`,cyan:`#00ffff`,darkblue:`#00008b`,darkcyan:`#008b8b`,darkgoldenrod:`#b8860b`,darkgray:`#a9a9a9`,darkgreen:`#006400`,darkgrey:`#a9a9a9`,darkkhaki:`#bdb76b`,darkmagenta:`#8b008b`,darkolivegreen:`#556b2f`,darkorange:`#ff8c00`,darkorchid:`#9932cc`,darkred:`#8b0000`,darksalmon:`#e9967a`,darkseagreen:`#8fbc8f`,darkslateblue:`#483d8b`,darkslategray:`#2f4f4f`,darkslategrey:`#2f4f4f`,darkturquoise:`#00ced1`,darkviolet:`#9400d3`,deeppink:`#ff1493`,deepskyblue:`#00bfff`,dimgray:`#696969`,dimgrey:`#696969`,dodgerblue:`#1e90ff`,firebrick:`#b22222`,floralwhite:`#fffaf0`,forestgreen:`#228b22`,fuchsia:`#ff00ff`,gainsboro:`#dcdcdc`,ghostwhite:`#f8f8ff`,goldenrod:`#daa520`,gold:`#ffd700`,gray:`#808080`,green:`#008000`,greenyellow:`#adff2f`,grey:`#808080`,honeydew:`#f0fff0`,hotpink:`#ff69b4`,indianred:`#cd5c5c`,indigo:`#4b0082`,ivory:`#fffff0`,khaki:`#f0e68c`,lavenderblush:`#fff0f5`,lavender:`#e6e6fa`,lawngreen:`#7cfc00`,lemonchiffon:`#fffacd`,lightblue:`#add8e6`,lightcoral:`#f08080`,lightcyan:`#e0ffff`,lightgoldenrodyellow:`#fafad2`,lightgray:`#d3d3d3`,lightgreen:`#90ee90`,lightgrey:`#d3d3d3`,lightpink:`#ffb6c1`,lightsalmon:`#ffa07a`,lightseagreen:`#20b2aa`,lightskyblue:`#87cefa`,lightslategray:`#778899`,lightslategrey:`#778899`,lightsteelblue:`#b0c4de`,lightyellow:`#ffffe0`,lime:`#00ff00`,limegreen:`#32cd32`,linen:`#faf0e6`,magenta:`#ff00ff`,maroon:`#800000`,mediumaquamarine:`#66cdaa`,mediumblue:`#0000cd`,mediumorchid:`#ba55d3`,mediumpurple:`#9370db`,mediumseagreen:`#3cb371`,mediumslateblue:`#7b68ee`,mediumspringgreen:`#00fa9a`,mediumturquoise:`#48d1cc`,mediumvioletred:`#c71585`,midnightblue:`#191970`,mintcream:`#f5fffa`,mistyrose:`#ffe4e1`,moccasin:`#ffe4b5`,navajowhite:`#ffdead`,navy:`#000080`,oldlace:`#fdf5e6`,olive:`#808000`,olivedrab:`#6b8e23`,orange:`#ffa500`,orangered:`#ff4500`,orchid:`#da70d6`,palegoldenrod:`#eee8aa`,palegreen:`#98fb98`,paleturquoise:`#afeeee`,palevioletred:`#db7093`,papayawhip:`#ffefd5`,peachpuff:`#ffdab9`,peru:`#cd853f`,pink:`#ffc0cb`,plum:`#dda0dd`,powderblue:`#b0e0e6`,purple:`#800080`,rebeccapurple:`#663399`,red:`#ff0000`,rosybrown:`#bc8f8f`,royalblue:`#4169e1`,saddlebrown:`#8b4513`,salmon:`#fa8072`,sandybrown:`#f4a460`,seagreen:`#2e8b57`,seashell:`#fff5ee`,sienna:`#a0522d`,silver:`#c0c0c0`,skyblue:`#87ceeb`,slateblue:`#6a5acd`,slategray:`#708090`,slategrey:`#708090`,snow:`#fffafa`,springgreen:`#00ff7f`,steelblue:`#4682b4`,tan:`#d2b48c`,teal:`#008080`,thistle:`#d8bfd8`,tomato:`#ff6347`,turquoise:`#40e0d0`,violet:`#ee82ee`,wheat:`#f5deb3`,white:`#ffffff`,whitesmoke:`#f5f5f5`,yellow:`#ffff00`,yellowgreen:`#9acd32`}})))()}function Xe(e){let t={r:0,g:0,b:0},n=1,r=null,i=null,a=null,o=!1,s=!1;return typeof e==`string`&&(e=Ze(e)),typeof e==`object`&&(W(e.r)&&W(e.g)&&W(e.b)?(t=Ue(e.r,e.g,e.b),o=!0,s=String(e.r).substr(-1)===`%`?`prgb`:`rgb`):W(e.h)&&W(e.s)&&W(e.v)?(r=M(e.s),i=M(e.v),t=Ge(e.h,r,i),o=!0,s=`hsv`):W(e.h)&&W(e.s)&&W(e.l)?(r=M(e.s),a=M(e.l),t=We(e.h,r,a),o=!0,s=`hsl`):W(e.c)&&W(e.m)&&W(e.y)&&W(e.k)&&(t=qe(e.c,e.m,e.y,e.k),o=!0,s=`cmyk`),Object.prototype.hasOwnProperty.call(e,`a`)&&(n=e.a)),n=j(n),{ok:o,format:e.format||s,r:Math.min(255,Math.max(t.r,0)),g:Math.min(255,Math.max(t.g,0)),b:Math.min(255,Math.max(t.b,0)),a:n}}function Ze(e){if(e=e.trim().toLowerCase(),e.length===0)return!1;let t=!1;if(H[e])e=H[e],t=!0;else if(e===`transparent`)return{r:0,g:0,b:0,a:0,format:`name`};let n=J.rgb.exec(e);return n?{r:n[1],g:n[2],b:n[3]}:(n=J.rgba.exec(e))?{r:n[1],g:n[2],b:n[3],a:n[4]}:(n=J.hsl.exec(e))?{h:n[1],s:n[2],l:n[3]}:(n=J.hsla.exec(e))?{h:n[1],s:n[2],l:n[3],a:n[4]}:(n=J.hsv.exec(e))?{h:n[1],s:n[2],v:n[3]}:(n=J.hsva.exec(e))?{h:n[1],s:n[2],v:n[3],a:n[4]}:(n=J.cmyk.exec(e))?{c:n[1],m:n[2],y:n[3],k:n[4]}:(n=J.hex8.exec(e))?{r:B(n[1]),g:B(n[2]),b:B(n[3]),a:z(n[4]),format:t?`name`:`hex8`}:(n=J.hex6.exec(e))?{r:B(n[1]),g:B(n[2]),b:B(n[3]),format:t?`name`:`hex`}:(n=J.hex4.exec(e))?{r:B(n[1]+n[1]),g:B(n[2]+n[2]),b:B(n[3]+n[3]),a:z(n[4]+n[4]),format:t?`name`:`hex8`}:(n=J.hex3.exec(e))?{r:B(n[1]+n[1]),g:B(n[2]+n[2]),b:B(n[3]+n[3]),format:t?`name`:`hex`}:!1}function W(e){return typeof e==`number`?!Number.isNaN(e):J.CSS_UNIT.test(e)}var G,K,q,J;function Qe(){return(Qe=e((()=>{V(),U(),G=`(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)`,K=`[\\s|\\(]+(`+G+`)[,|\\s]+(`+G+`)[,|\\s]+(`+G+`)\\s*\\)?`,q=`[\\s|\\(]+(`+G+`)[,|\\s]+(`+G+`)[,|\\s]+(`+G+`)[,|\\s]+(`+G+`)\\s*\\)?`,J={CSS_UNIT:new RegExp(G),rgb:RegExp(`rgb`+K),rgba:RegExp(`rgba`+q),hsl:RegExp(`hsl`+K),hsla:RegExp(`hsla`+q),hsv:RegExp(`hsv`+K),hsva:RegExp(`hsva`+q),cmyk:RegExp(`cmyk`+q),hex3:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex6:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,hex4:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex8:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/}})))()}var Y;function $e(){return($e=e((()=>{V(),U(),Qe(),Y=class e{constructor(t=``,n={}){if(t instanceof e)return t;typeof t==`number`&&(t=Ye(t)),this.originalInput=t;let r=Xe(t);this.originalInput=t,this.r=r.r,this.g=r.g,this.b=r.b,this.a=r.a,this.roundA=Math.round(100*this.a)/100,this.format=n.format??r.format,this.gradientType=n.gradientType,this.r<1&&(this.r=Math.round(this.r)),this.g<1&&(this.g=Math.round(this.g)),this.b<1&&(this.b=Math.round(this.b)),this.isValid=r.ok}isDark(){return this.getBrightness()<128}isLight(){return!this.isDark()}getBrightness(){let e=this.toRgb();return(e.r*299+e.g*587+e.b*114)/1e3}getLuminance(){let e=this.toRgb(),t,n,r,i=e.r/255,a=e.g/255,o=e.b/255;return t=i<=.03928?i/12.92:((i+.055)/1.055)**2.4,n=a<=.03928?a/12.92:((a+.055)/1.055)**2.4,r=o<=.03928?o/12.92:((o+.055)/1.055)**2.4,.2126*t+.7152*n+.0722*r}getAlpha(){return this.a}setAlpha(e){return this.a=j(e),this.roundA=Math.round(100*this.a)/100,this}isMonochrome(){let{s:e}=this.toHsl();return e===0}toHsv(){let e=I(this.r,this.g,this.b);return{h:e.h*360,s:e.s,v:e.v,a:this.a}}toHsvString(){let e=I(this.r,this.g,this.b),t=Math.round(e.h*360),n=Math.round(e.s*100),r=Math.round(e.v*100);return this.a===1?`hsv(${t}, ${n}%, ${r}%)`:`hsva(${t}, ${n}%, ${r}%, ${this.roundA})`}toHsl(){let e=P(this.r,this.g,this.b);return{h:e.h*360,s:e.s,l:e.l,a:this.a}}toHslString(){let e=P(this.r,this.g,this.b),t=Math.round(e.h*360),n=Math.round(e.s*100),r=Math.round(e.l*100);return this.a===1?`hsl(${t}, ${n}%, ${r}%)`:`hsla(${t}, ${n}%, ${r}%, ${this.roundA})`}toHex(e=!1){return L(this.r,this.g,this.b,e)}toHexString(e=!1){return`#`+this.toHex(e)}toHex8(e=!1){return Ke(this.r,this.g,this.b,this.a,e)}toHex8String(e=!1){return`#`+this.toHex8(e)}toHexShortString(e=!1){return this.a===1?this.toHexString(e):this.toHex8String(e)}toRgb(){return{r:Math.round(this.r),g:Math.round(this.g),b:Math.round(this.b),a:this.a}}toRgbString(){let e=Math.round(this.r),t=Math.round(this.g),n=Math.round(this.b);return this.a===1?`rgb(${e}, ${t}, ${n})`:`rgba(${e}, ${t}, ${n}, ${this.roundA})`}toPercentageRgb(){let e=e=>`${Math.round(k(e,255)*100)}%`;return{r:e(this.r),g:e(this.g),b:e(this.b),a:this.a}}toPercentageRgbString(){let e=e=>Math.round(k(e,255)*100);return this.a===1?`rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)`:`rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`}toCmyk(){return{...R(this.r,this.g,this.b)}}toCmykString(){let{c:e,m:t,y:n,k:r}=R(this.r,this.g,this.b);return`cmyk(${e}, ${t}, ${n}, ${r})`}toName(){if(this.a===0)return`transparent`;if(this.a<1)return!1;let e=`#`+L(this.r,this.g,this.b,!1);for(let[t,n]of Object.entries(H))if(e===n)return t;return!1}toString(e){let t=!!e;e??=this.format;let n=!1,r=this.a<1&&this.a>=0;return!t&&r&&(e.startsWith(`hex`)||e===`name`)?e===`name`&&this.a===0?this.toName():this.toRgbString():(e===`rgb`&&(n=this.toRgbString()),e===`prgb`&&(n=this.toPercentageRgbString()),(e===`hex`||e===`hex6`)&&(n=this.toHexString()),e===`hex3`&&(n=this.toHexString(!0)),e===`hex4`&&(n=this.toHex8String(!0)),e===`hex8`&&(n=this.toHex8String()),e===`name`&&(n=this.toName()),e===`hsl`&&(n=this.toHslString()),e===`hsv`&&(n=this.toHsvString()),e===`cmyk`&&(n=this.toCmykString()),n||this.toHexString())}toNumber(){return(Math.round(this.r)<<16)+(Math.round(this.g)<<8)+Math.round(this.b)}clone(){return new e(this.toString())}lighten(t=10){let n=this.toHsl();return n.l+=t/100,n.l=A(n.l),new e(n)}brighten(t=10){let n=this.toRgb();return n.r=Math.max(0,Math.min(255,n.r-Math.round(255*-(t/100)))),n.g=Math.max(0,Math.min(255,n.g-Math.round(255*-(t/100)))),n.b=Math.max(0,Math.min(255,n.b-Math.round(255*-(t/100)))),new e(n)}darken(t=10){let n=this.toHsl();return n.l-=t/100,n.l=A(n.l),new e(n)}tint(e=10){return this.mix(`white`,e)}shade(e=10){return this.mix(`black`,e)}desaturate(t=10){let n=this.toHsl();return n.s-=t/100,n.s=A(n.s),new e(n)}saturate(t=10){let n=this.toHsl();return n.s+=t/100,n.s=A(n.s),new e(n)}greyscale(){return this.desaturate(100)}spin(t){let n=this.toHsl(),r=(n.h+t)%360;return n.h=r<0?360+r:r,new e(n)}mix(t,n=50){let r=this.toRgb(),i=new e(t).toRgb(),a=n/100,o={r:(i.r-r.r)*a+r.r,g:(i.g-r.g)*a+r.g,b:(i.b-r.b)*a+r.b,a:(i.a-r.a)*a+r.a};return new e(o)}analogous(t=6,n=30){let r=this.toHsl(),i=360/n,a=[this];for(r.h=(r.h-(i*t>>1)+720)%360;--t;)r.h=(r.h+i)%360,a.push(new e(r));return a}complement(){let t=this.toHsl();return t.h=(t.h+180)%360,new e(t)}monochromatic(t=6){let n=this.toHsv(),{h:r}=n,{s:i}=n,{v:a}=n,o=[],s=1/t;for(;t--;)o.push(new e({h:r,s:i,v:a})),a=(a+s)%1;return o}splitcomplement(){let t=this.toHsl(),{h:n}=t;return[this,new e({h:(n+72)%360,s:t.s,l:t.l}),new e({h:(n+216)%360,s:t.s,l:t.l})]}onBackground(t){let n=this.toRgb(),r=new e(t).toRgb(),i=n.a+r.a*(1-n.a);return new e({r:(n.r*n.a+r.r*r.a*(1-n.a))/i,g:(n.g*n.a+r.g*r.a*(1-n.a))/i,b:(n.b*n.a+r.b*r.a*(1-n.a))/i,a:i})}triad(){return this.polyad(3)}tetrad(){return this.polyad(4)}polyad(t){let n=this.toHsl(),{h:r}=n,i=[this],a=360/t;for(let o=1;o<t;o++)i.push(new e({h:(r+o*a)%360,s:n.s,l:n.l}));return i}equals(t){let n=new e(t);return this.format===`cmyk`||n.format===`cmyk`?this.toCmykString()===n.toCmykString():this.toRgbString()===n.toRgbString()}}})))()}var X;function et(){return(et=e((()=>{C(),Ie(),O(),E(),we(),Ee(),S(),g(),ce(),pe(),he(),me(),n(),l(),$e(),s(),d(),ye(),ae(),Te(),X=class extends ue{constructor(){super(),this.hasSlotController=new ge(this,`hint`,`label`),this.isSafeValue=!1,this.localize=new t(this),this.hasFocus=!1,this.isDraggingGridHandle=!1,this.inputValue=``,this.hue=0,this.isEmpty=!0,this.saturation=100,this.brightness=100,this.alpha=100,this._value=null,this.defaultValue=this.getAttribute(`value`)||null,this.withLabel=!1,this.withHint=!1,this.hasEyeDropper=!1,this.label=``,this.hint=``,this.format=`hex`,this.size=`m`,this.placement=`bottom-start`,this.withoutFormatToggle=!1,this.name=null,this.disabled=!1,this.open=!1,this.opacity=!1,this.uppercase=!1,this.swatches=``,this.required=!1,this.handleFocusIn=()=>{this.hasFocus=!0},this.handleFocusOut=()=>{this.hasFocus=!1},this.reportValidityAfterShow=()=>{this.removeEventListener(`invalid`,this.emitInvalid),this.reportValidity(),this.addEventListener(`invalid`,this.emitInvalid)},this.handleKeyDown=e=>{this.open&&e.key===`Escape`&&w(this)&&(e.stopPropagation(),this.hide(),this.focus())},this.handleDocumentKeyDown=e=>{e.key===`Escape`&&this.open&&w(this)?(e.stopPropagation(),this.focus(),this.hide()):e.key===`Tab`&&setTimeout(()=>{let e=this.getRootNode()instanceof ShadowRoot?document.activeElement?.shadowRoot?.activeElement:document.activeElement;this&&e?.closest(this.tagName.toLowerCase())===this||this.hide()})},this.handleDocumentMouseDown=e=>{let t=e.composedPath().some(e=>e instanceof Element&&(e.closest(`.color-picker`)||e===this.trigger));this&&!t&&this.hide()},this.addEventListener(`focusin`,this.handleFocusIn),this.addEventListener(`focusout`,this.handleFocusOut),this.opacity=this.hasAttribute(`opacity`),this.uppercase=this.hasAttribute(`uppercase`);let e=this.getAttribute(`format`);(e===`rgb`||e===`hsl`||e===`hsv`)&&(this.format=e),this.handleValueChange(``,this.value||``)}static get validators(){let e=[De()];return[...super.validators,...e]}get validationTarget(){return this.popup?.active?this.input:this.trigger}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}handleSizeChange(){de(this.localName,this.size)}updateFormValue(e){e==null?this.setValue(``,null):super.updateFormValue(e)}handleCopy(){this.input.select(),document.execCommand(`copy`),this.previewButton.focus(),this.previewButton.classList.add(`preview-color-copied`),this.previewButton.addEventListener(`animationend`,()=>{this.previewButton.classList.remove(`preview-color-copied`)})}handleFormatToggle(){let e=[`hex`,`rgb`,`hsl`,`hsv`],t=(e.indexOf(this.format)+1)%e.length;this.format=e[t],this.setColor(this.value||``),this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}handleAlphaDrag(e){let t=this.shadowRoot.querySelector(`.slider.alpha`),n=t.querySelector(`.slider-handle`),{width:r}=t.getBoundingClientRect(),i=this.value,a=this.value;n.focus(),e.preventDefault(),T(t,{onMove:e=>{this.disabled||(this.alpha=v(e/r*100,0,100),this.syncValues(),this.value!==a&&(a=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})))},onStop:()=>{!this.disabled&&this.value!==i&&(i=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}))},initialEvent:e})}handleHueDrag(e){let t=this.shadowRoot.querySelector(`.slider.hue`),n=t.querySelector(`.slider-handle`),{width:r}=t.getBoundingClientRect(),i=this.value,a=this.value;n.focus(),e.preventDefault(),T(t,{onMove:e=>{this.disabled||(this.hue=v(e/r*360,0,360),this.syncValues(),this.value!==a&&(a=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})))},onStop:()=>{!this.disabled&&this.value!==i&&(i=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}))},initialEvent:e})}handleGridDrag(e){let t=this.shadowRoot.querySelector(`.grid`),n=t.querySelector(`.grid-handle`),{width:r,height:i}=t.getBoundingClientRect(),a=this.value,o=this.value;n.focus(),e.preventDefault(),this.isDraggingGridHandle=!0,T(t,{onMove:(e,t)=>{this.disabled||(this.saturation=v(e/r*100,0,100),this.brightness=v(100-t/i*100,0,100),this.syncValues(),this.value!==o&&(o=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})))},onStop:()=>{this.isDraggingGridHandle=!1,!this.disabled&&this.value!==a&&(a=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}))},initialEvent:e})}handleAlphaKeyDown(e){let t=e.shiftKey?10:1,n=this.value;e.key===`ArrowLeft`&&(e.preventDefault(),this.alpha=v(this.alpha-t,0,100),this.syncValues()),e.key===`ArrowRight`&&(e.preventDefault(),this.alpha=v(this.alpha+t,0,100),this.syncValues()),e.key===`Home`&&(e.preventDefault(),this.alpha=0,this.syncValues()),e.key===`End`&&(e.preventDefault(),this.alpha=100,this.syncValues()),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleHueKeyDown(e){let t=e.shiftKey?10:1,n=this.value;e.key===`ArrowLeft`&&(e.preventDefault(),this.hue=v(this.hue-t,0,360),this.syncValues()),e.key===`ArrowRight`&&(e.preventDefault(),this.hue=v(this.hue+t,0,360),this.syncValues()),e.key===`Home`&&(e.preventDefault(),this.hue=0,this.syncValues()),e.key===`End`&&(e.preventDefault(),this.hue=360,this.syncValues()),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleGridKeyDown(e){let t=e.shiftKey?10:1,n=this.value;e.key===`ArrowLeft`&&(e.preventDefault(),this.saturation=v(this.saturation-t,0,100),this.syncValues()),e.key===`ArrowRight`&&(e.preventDefault(),this.saturation=v(this.saturation+t,0,100),this.syncValues()),e.key===`ArrowUp`&&(e.preventDefault(),this.brightness=v(this.brightness+t,0,100),this.syncValues()),e.key===`ArrowDown`&&(e.preventDefault(),this.brightness=v(this.brightness-t,0,100),this.syncValues()),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleInputChange(e){let t=e.target,n=this.value;e.stopPropagation(),this.input.value?(this.setColor(t.value),t.value=this.value||``):this.value=``,this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleInputInput(e){this.updateValidity(),e.stopPropagation()}handleInputKeyDown(e){if(e.key===`Enter`){let e=this.value;this.input.value?(this.setColor(this.input.value),this.input.value=this.value,this.value!==e&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),setTimeout(()=>this.input.select())):this.hue=0}}handleTouchMove(e){e.preventDefault()}parseColor(e){if(!e||e.trim()===``)return null;let t=new Y(e);if(!t.isValid)return null;let n=t.toHsl(),r=t.toRgb(),i=t.toHsv();if(!r||r.r==null||r.g==null||r.b==null)return null;let a={h:n.h||0,s:(n.s||0)*100,l:(n.l||0)*100,a:n.a||0},o=t.toHexString(),s=t.toHex8String(),c={h:i.h||0,s:(i.s||0)*100,v:(i.v||0)*100,a:i.a||0};return{hsl:{h:a.h,s:a.s,l:a.l,string:this.setLetterCase(`hsl(${Math.round(a.h)}, ${Math.round(a.s)}%, ${Math.round(a.l)}%)`)},hsla:{h:a.h,s:a.s,l:a.l,a:a.a,string:this.setLetterCase(`hsla(${Math.round(a.h)}, ${Math.round(a.s)}%, ${Math.round(a.l)}%, ${a.a.toFixed(2).toString()})`)},hsv:{h:c.h,s:c.s,v:c.v,string:this.setLetterCase(`hsv(${Math.round(c.h)}, ${Math.round(c.s)}%, ${Math.round(c.v)}%)`)},hsva:{h:c.h,s:c.s,v:c.v,a:c.a,string:this.setLetterCase(`hsva(${Math.round(c.h)}, ${Math.round(c.s)}%, ${Math.round(c.v)}%, ${c.a.toFixed(2).toString()})`)},rgb:{r:r.r,g:r.g,b:r.b,string:this.setLetterCase(`rgb(${Math.round(r.r)}, ${Math.round(r.g)}, ${Math.round(r.b)})`)},rgba:{r:r.r,g:r.g,b:r.b,a:r.a||0,string:this.setLetterCase(`rgba(${Math.round(r.r)}, ${Math.round(r.g)}, ${Math.round(r.b)}, ${(r.a||0).toFixed(2).toString()})`)},hex:this.setLetterCase(o),hexa:this.setLetterCase(s)}}setColor(e){let t=this.parseColor(e);return t!==null&&(this.hue=t.hsva.h,this.saturation=t.hsva.s,this.brightness=t.hsva.v,this.alpha=this.opacity?t.hsva.a*100:100,this.syncValues(),!0)}setLetterCase(e){return typeof e==`string`?this.uppercase?e.toUpperCase():e.toLowerCase():``}async syncValues(){let e=this.parseColor(`hsva(${this.hue}, ${this.saturation}%, ${this.brightness}%, ${this.alpha/100})`);e!==null&&(this.inputValue=this.format===`hsl`?this.opacity?e.hsla.string:e.hsl.string:this.format===`rgb`?this.opacity?e.rgba.string:e.rgb.string:this.format===`hsv`?this.opacity?e.hsva.string:e.hsv.string:this.opacity?e.hexa:e.hex,this.isSafeValue=!0,this.value=this.inputValue,await this.updateComplete,this.isSafeValue=!1)}handleAfterHide(){this.previewButton.classList.remove(`preview-color-copied`),this.updateValidity()}handleAfterShow(){this.updateValidity()}handleEyeDropper(){this.hasEyeDropper&&new EyeDropper().open().then(e=>{if(this.disabled)return;let t=this.value;this.setColor(e.sRGBHex),this.value!==t&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}).catch(()=>{})}selectSwatch(e){let t=this.value;this.disabled||(this.setColor(e),this.value!==t&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}))}getHexString(e,t,n,r=100){let i=new Y(`hsva(${e}, ${t}%, ${n}%, ${r/100})`);return i.isValid?i.toHex8String():``}stopNestedEventPropagation(e){e.stopImmediatePropagation()}handleFormatChange(){this.syncValues()}handleOpacityChange(){this.alpha=100}willUpdate(e){(e.has(`value`)||e.has(`defaultValue`))&&this.handleValueChange(e.get(`value`)||``,this.value||``),!this.hasUpdated&&this.open&&this.disabled&&(this.open=!1),super.willUpdate(e)}handleValueChange(e,t){if(this.isEmpty=!t,t||(this.hue=0,this.saturation=0,this.brightness=100,this.alpha=100),!this.isSafeValue){let n=this.parseColor(t);n===null?this.inputValue=e??``:(this.inputValue=this.value||``,this.hue=n.hsva.h,this.saturation=n.hsva.s,this.brightness=n.hsva.v,this.alpha=this.opacity?n.hsva.a*100:100,this.syncValues())}this.requestUpdate()}focus(e){this.trigger.focus(e)}blur(){let e=this.trigger;this.hasFocus&&(e.focus({preventScroll:!0}),e.blur()),this.popup?.active&&this.hide()}getFormattedValue(e=`hex`){let t=this.parseColor(`hsva(${this.hue}, ${this.saturation}%, ${this.brightness}%, ${this.alpha/100})`);if(t===null)return``;switch(e){case`hex`:return t.hex;case`hexa`:return t.hexa;case`rgb`:return t.rgb.string;case`rgba`:return t.rgba.string;case`hsl`:return t.hsl.string;case`hsla`:return t.hsla.string;case`hsv`:return t.hsv.string;case`hsva`:return t.hsva.string;default:return``}}reportValidity(){return!this.validity.valid&&!this.open?(this.addEventListener(`wa-after-show`,this.reportValidityAfterShow,{once:!0}),this.show(),this.disabled||this.dispatchEvent(new le),!1):super.reportValidity()}formResetCallback(){this.value=this.defaultValue,super.formResetCallback()}firstUpdated(e){super.firstUpdated(e),this.hasEyeDropper=`EyeDropper`in window,this.open&&this.handleOpenChange()}handleTriggerClick(){this.open?this.hide():(this.show(),this.focus())}async handleTriggerKeyDown(e){[` `,`Enter`].includes(e.key)&&(e.preventDefault(),this.handleTriggerClick())}handleTriggerKeyUp(e){e.key===` `&&e.preventDefault()}updateAccessibleTrigger(){let e=this.trigger;e&&(e.setAttribute(`aria-haspopup`,`true`),e.setAttribute(`aria-expanded`,this.open?`true`:`false`))}async show(){if(!(this.open||this.disabled))return this.open=!0,y(this,`wa-after-show`)}async hide(){if(this.open)return this.open=!1,y(this,`wa-after-hide`)}addOpenListeners(){this.wrapper.addEventListener(`keydown`,this.handleKeyDown),document.addEventListener(`keydown`,this.handleDocumentKeyDown),document.addEventListener(`mousedown`,this.handleDocumentMouseDown),Fe(this)}removeOpenListeners(){this.wrapper&&this.wrapper.removeEventListener(`keydown`,this.handleKeyDown),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`mousedown`,this.handleDocumentMouseDown),Pe(this)}async handleOpenChange(){this.open&&this.disabled?this.open=!1:(this.updateAccessibleTrigger(),this.open?(this.dispatchEvent(new CustomEvent(`wa-show`)),this.addOpenListeners(),await this.updateComplete,this.wrapper.hidden=!1,this.popup.active=!0,await b(this.popup.popup,`show-with-scale`),this.dispatchEvent(new CustomEvent(`wa-after-show`))):(this.dispatchEvent(new CustomEvent(`wa-hide`)),this.removeOpenListeners(),await b(this.popup.popup,`hide-with-scale`),this.wrapper.hidden=!0,this.popup.active=!1,this.dispatchEvent(new CustomEvent(`wa-after-hide`))))}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}render(){let e=this.isEmpty,t=this.hasSlotController.test(`label`,`withLabel`),n=this.hasSlotController.test(`hint`,`withHint`),r=this.label?!0:!!t,a=this.hint?!0:!!n,o=this.saturation,s=100-this.brightness,c=Array.isArray(this.swatches)?this.swatches.map(e=>typeof e==`string`?{color:e,label:e}:e):this.swatches.split(`;`).filter(e=>e.trim()!==``).map(e=>({color:e.trim(),label:e.trim()})),l=i`
      <div
        part="base color-picker"
        class=${_({"color-picker":!0})}
        aria-disabled=${this.disabled?`true`:`false`}
        ?inert=${this.disabled}
        tabindex="-1"
      >
        <div
          part="grid"
          class="grid"
          style=${x({backgroundColor:this.getHexString(this.hue,100,100)})}
          @pointerdown=${this.handleGridDrag}
          @touchmove=${this.handleTouchMove}
        >
          <span
            part="grid-handle"
            class=${_({"grid-handle":!0,"grid-handle-dragging":this.isDraggingGridHandle})}
            style=${x({top:`${s}%`,left:`${o}%`,backgroundColor:this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
            role="application"
            aria-label="HSV"
            tabindex=${h(this.disabled?void 0:`0`)}
            @keydown=${this.handleGridKeyDown}
          ></span>
        </div>

        <div class="controls">
          <div class="sliders">
            <div
              part="slider hue-slider"
              class="hue slider"
              @pointerdown=${this.handleHueDrag}
              @touchmove=${this.handleTouchMove}
            >
              <span
                part="slider-handle hue-slider-handle"
                class="slider-handle"
                style=${x({left:`${this.hue===0?0:100/(360/this.hue)}%`,backgroundColor:this.getHexString(this.hue,100,100)})}
                role="slider"
                aria-label="hue"
                aria-orientation="horizontal"
                aria-valuemin="0"
                aria-valuemax="360"
                aria-valuenow=${`${Math.round(this.hue)}`}
                tabindex=${h(this.disabled?void 0:`0`)}
                @keydown=${this.handleHueKeyDown}
              ></span>
            </div>

            ${this.opacity?i`
                  <div
                    part="slider opacity-slider"
                    class="alpha slider transparent-bg"
                    @pointerdown="${this.handleAlphaDrag}"
                    @touchmove=${this.handleTouchMove}
                  >
                    <div
                      class="alpha-gradient"
                      style=${x({backgroundImage:`linear-gradient(
                          to right,
                          ${this.getHexString(this.hue,this.saturation,this.brightness,0)} 0%,
                          ${this.getHexString(this.hue,this.saturation,this.brightness,100)} 100%
                        )`})}
                    ></div>
                    <span
                      part="slider-handle opacity-slider-handle"
                      class="slider-handle"
                      style=${x({left:`${this.alpha}%`,backgroundColor:this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
                      role="slider"
                      aria-label="alpha"
                      aria-orientation="horizontal"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow=${Math.round(this.alpha)}
                      tabindex=${h(this.disabled?void 0:`0`)}
                      @keydown=${this.handleAlphaKeyDown}
                    ></span>
                  </div>
                `:``}
          </div>

          <button
            type="button"
            part="preview"
            class="preview transparent-bg"
            aria-label=${this.localize.term(`copy`)}
            style=${x({"--preview-color":this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
            @click=${this.handleCopy}
          ></button>
        </div>

        <div class="user-input" aria-live="polite">
          <wa-input
            part="input"
            type="text"
            name=${this.name}
            size="s"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            .value=${e?``:this.inputValue}
            value=${e?``:this.inputValue}
            ?required=${this.required}
            ?disabled=${this.disabled}
            label=${this.localize.term(`currentValue`)}
            @keydown=${this.handleInputKeyDown}
            @change=${this.handleInputChange}
            @input=${this.handleInputInput}
            @blur=${this.stopNestedEventPropagation}
            @focus=${this.stopNestedEventPropagation}
          ></wa-input>

          <wa-button-group>
            ${this.withoutFormatToggle?``:i`
                  <wa-button
                    part="format-button"
                    size="s"
                    appearance="outlined"
                    aria-label=${this.localize.term(`toggleColorFormat`)}
                    exportparts="
                      base:format-button__base,
                      button:format-button__button,
                      start:format-button__start,
                      label:format-button__label,
                      end:format-button__end,
                      caret:format-button__caret
                    "
                    @click=${this.handleFormatToggle}
                    @blur=${this.stopNestedEventPropagation}
                    @focus=${this.stopNestedEventPropagation}
                  >
                    ${this.setLetterCase(this.format)}
                  </wa-button>
                `}
            ${this.hasEyeDropper?i`
                  <wa-button
                    part="eyedropper-button"
                    size="s"
                    appearance="outlined"
                    exportparts="
                      base:eyedropper-button__base,
                      button:eyedropper-button__button,
                      start:eyedropper-button__start,
                      label:eyedropper-button__label,
                      end:eyedropper-button__end,
                      caret:eyedropper-button__caret
                    "
                    @click=${this.handleEyeDropper}
                    @blur=${this.stopNestedEventPropagation}
                    @focus=${this.stopNestedEventPropagation}
                  >
                    <wa-icon
                      library="system"
                      name="eyedropper"
                      variant="solid"
                      label=${this.localize.term(`selectAColorFromTheScreen`)}
                    ></wa-icon>
                  </wa-button>
                `:``}
          </wa-button-group>
        </div>

        ${c.length>0?i`
              <div part="swatches" class="swatches">
                ${c.map(e=>{let t=this.parseColor(e.color);return t?i`
                    <div
                      part="swatch"
                      class="swatch transparent-bg"
                      tabindex=${h(this.disabled?void 0:`0`)}
                      role="button"
                      aria-label=${e.label}
                      @click=${()=>this.selectSwatch(e.color)}
                      @keydown=${t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),this.selectSwatch(e.color))}}
                    >
                      <div class="swatch-color" style=${x({backgroundColor:t.hexa})}></div>
                    </div>
                  `:``})}
              </div>
            `:``}
      </div>
    `;return i`
      <div
        class=${_({container:!0,"form-control":!0,"form-control-has-label":r})}
        part="trigger-container form-control"
      >
        <div
          part="form-control-label"
          class=${_({label:!0,"has-label":r})}
          id="form-control-label"
        >
          <slot name="label">${this.label}</slot>
        </div>

        <button
          id="trigger"
          part="trigger form-control-input"
          class=${_({trigger:!0,"trigger-empty":e,"transparent-bg":!0,"form-control-input":!0})}
          style=${x({color:this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
          type="button"
          aria-labelledby="form-control-label"
          aria-describedby="hint"
          .disabled=${this.disabled}
          @click=${this.handleTriggerClick}
          @keydown=${this.handleTriggerKeyDown}
          @keyup=${this.handleTriggerKeyUp}
        ></button>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${_({"has-slotted":a})}
          >${this.hint}</slot
        >
      </div>

      <wa-popup
        class="color-popup"
        anchor="trigger"
        placement=${this.placement}
        distance="0"
        skidding="0"
        flip
        flip-fallback-strategy="best-fit"
        shift
        shift-padding="10"
        aria-disabled=${this.disabled?`true`:`false`}
        @wa-after-show=${this.handleAfterShow}
        @wa-after-hide=${this.handleAfterHide}
      >
        ${l}
      </wa-popup>
    `}},X.css=[Ne,fe,Oe,D],X.shadowRootOptions={...ue.shadowRootOptions,delegatesFocus:!0},u([f(`[part~="color-picker"]`)],X.prototype,`wrapper`,2),u([f(`[part~="color-picker"]`)],X.prototype,`base`,2),u([f(`[part~="input"]`)],X.prototype,`input`,2),u([f(`[part~="form-control-label"]`)],X.prototype,`triggerLabel`,2),u([f(`[part~="form-control-input"]`)],X.prototype,`triggerButton`,2),u([f(`.color-popup`)],X.prototype,`popup`,2),u([f(`[part~="preview"]`)],X.prototype,`previewButton`,2),u([f(`[part~="trigger"]`)],X.prototype,`trigger`,2),u([p()],X.prototype,`hasFocus`,2),u([p()],X.prototype,`isDraggingGridHandle`,2),u([p()],X.prototype,`inputValue`,2),u([p()],X.prototype,`hue`,2),u([p()],X.prototype,`isEmpty`,2),u([p()],X.prototype,`saturation`,2),u([p()],X.prototype,`brightness`,2),u([p()],X.prototype,`alpha`,2),u([p()],X.prototype,`value`,1),u([c({attribute:`value`,reflect:!0})],X.prototype,`defaultValue`,2),u([c({attribute:`with-label`,reflect:!0,type:Boolean})],X.prototype,`withLabel`,2),u([c({attribute:`with-hint`,reflect:!0,type:Boolean})],X.prototype,`withHint`,2),u([p()],X.prototype,`hasEyeDropper`,2),u([c()],X.prototype,`label`,2),u([c({attribute:`hint`})],X.prototype,`hint`,2),u([c()],X.prototype,`format`,2),u([c({reflect:!0})],X.prototype,`size`,2),u([m(`size`)],X.prototype,`handleSizeChange`,1),u([c({reflect:!0})],X.prototype,`placement`,2),u([c({attribute:`without-format-toggle`,type:Boolean})],X.prototype,`withoutFormatToggle`,2),u([c({reflect:!0})],X.prototype,`name`,2),u([c({type:Boolean})],X.prototype,`disabled`,2),u([c({type:Boolean,reflect:!0})],X.prototype,`open`,2),u([c({type:Boolean})],X.prototype,`opacity`,2),u([c({type:Boolean})],X.prototype,`uppercase`,2),u([c()],X.prototype,`swatches`,2),u([c({type:Boolean,reflect:!0})],X.prototype,`required`,2),u([ie({passive:!1})],X.prototype,`handleTouchMove`,1),u([m(`format`,{waitUntilFirstUpdate:!0})],X.prototype,`handleFormatChange`,1),u([m(`opacity`,{waitUntilFirstUpdate:!0})],X.prototype,`handleOpacityChange`,1),u([m(`value`)],X.prototype,`handleValueChange`,1),u([m(`open`,{waitUntilFirstUpdate:!0})],X.prototype,`handleOpenChange`,1),u([m(`disabled`,{waitUntilFirstUpdate:!0})],X.prototype,`handleDisabledChange`,1),X=u([ee(`wa-color-picker`)],X),X.disableWarning?.(`change-in-update`)})))()}function tt(){return(tt=e((()=>{et(),Le(),Re(),Be(),ze(),C(),O(),E(),S(),Ce(),Se(),_e(),xe(),be(),g(),me(),se(),ve(),re(),ne(),n(),r(),te()})))()}var Z,nt,rt,it;function at(){return(at=e((()=>{tt(),s(),je(),ke(),Z=[`hex`,`rgb`,`hsl`],nt=class extends X{reportValidity(){return this.updateValidity(),this.internals.reportValidity()}},rt=Me(nt),it=class extends rt{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0},format:{reflect:!0},opacity:{type:Boolean,reflect:!0},open:{type:Boolean,reflect:!0},withoutFormatToggle:{type:Boolean,attribute:`without-format-toggle`,reflect:!0},swatches:{attribute:!1}};static css=[...X.css,Ae,a`
			:host {
				--grid-width: min(17em, 100vw - 2 * var(--wa-space-m));
				--grid-handle-size: max(var(--wa-space-l), 1.25em);
				--slider-handle-size: max(var(--wa-space-l), 1.25em);

				display: grid;
				grid-template-columns: auto minmax(0, 1fr);
				justify-items: start;
			}

			[part~="form-control-label"],
			[part~="hint"],
			ads-field-error {
				grid-column: 1 / -1;
			}

			.trigger,
			#shown-value {
				grid-row: 2;
			}

			.trigger {
				grid-column: 1;
			}

			#shown-value {
				grid-column: 2;
				align-self: center;
				margin-inline-start: var(--wa-space-xs);
				color: var(--wa-form-control-value-color);
				overflow-wrap: anywhere;
			}

			.swatches {
				grid-template-columns: repeat(auto-fill, minmax(var(--wa-space-l), 1fr));
			}

			.swatch {
				border-radius: var(--ads-border-radius-inner);
			}

			.swatch[aria-pressed="true"] {
				outline: var(--wa-border-style) var(--wa-border-width-m) var(--wa-color-text-normal);
				outline-offset: var(--wa-border-width-s);
			}

			.swatch:focus-visible {
				outline: var(--wa-focus-ring);
				outline-offset: var(--wa-focus-ring-offset);
			}

			:host([readonly]) .trigger {
				--wa-form-control-border-color: var(--wa-color-text-quiet);

				cursor: default;
			}

			:host(:is(:state(user-invalid), [error]:not([error=""]))) .trigger {
				--wa-form-control-border-color: var(--wa-color-danger-fill-loud);
				--wa-form-control-border-width: var(--wa-border-width-m);
			}

			:host(:disabled),
			:host(:disabled) :is([part~="form-control-label"], .trigger) {
				opacity: 1;
			}

			:host(:disabled) .trigger {
				--wa-form-control-border-color: var(--ads-disabled-border);
			}

			:host(:disabled) #shown-value {
				color: var(--ads-disabled-content);
			}

			/* Les couleurs y sont gardées : le cadre doit suivre celles du système */
			@media (forced-colors: active) {
				.trigger {
					--wa-form-control-border-color: CanvasText;
				}

				:host(:disabled) .trigger {
					--wa-form-control-border-color: GrayText;
				}
			}
		`];constructor(){super(),this.readonly=!1,this.swatches=[],this.addEventListener(`wa-show`,this.relayPanelEvent),this.addEventListener(`wa-hide`,this.relayPanelEvent),this.withoutLabel=!1,oe(this)}willUpdate(e){Array.isArray(this.swatches)||(this.swatches=[]),this.readonly&&(this.open=!1),this.dropInvalidColors(),super.willUpdate(e)}dropInvalidColors(){this.isColorOrEmpty(this.defaultValue)||(this.defaultValue=null),this.isColorOrEmpty(this.value)||(this.value=null)}isColorOrEmpty(e){return!e||typeof e==`string`&&this.parseColor(e)!==null}render(){let{localize:e}=this;return i`${super.render()}<span id="shown-value" lang=${e.lang()}
				>${this.isEmpty?e.adsTerm(`noColor`):this.value}</span
			><span id="required" lang=${e.lang()} hidden>${this.required?e.adsTerm(`required`):``}</span>`}updated(e){super.updated(e),this.trigger.setAttribute(`aria-describedby`,`required shown-value hint error`),this.trigger.setAttribute(`aria-disabled`,String(this.readonly)),this.namePanel(),this.markCurrentSwatch()}namePanel(){let{localize:e}=this;this.describePart(`.color-picker`,{lang:e.lang()}),this.describePart(`.grid-handle`,{role:`slider`,"aria-label":e.adsTerm(`colorShade`),"aria-valuenow":String(Math.round(this.saturation)),"aria-valuetext":e.adsTerm(`colorShadeValue`,Math.round(this.saturation),Math.round(this.brightness))}),this.describePart(`.hue .slider-handle`,{"aria-label":e.adsTerm(`colorHue`),"aria-valuetext":`${String(Math.round(this.hue))}°`}),this.describePart(`.alpha .slider-handle`,{"aria-label":e.adsTerm(`colorOpacity`),"aria-valuetext":(t=>e.number(t/100,{style:`percent`}))(this.alpha)}),this.nameFormatButton()}async nameFormatButton(){let e=this.shadowRoot?.querySelector(`[part~="format-button"]`);await e?.updateComplete;let t=`${this.format}, ${this.localize.term(`toggleColorFormat`)}`;e?.shadowRoot?.querySelector(`button`)?.setAttribute(`aria-label`,t)}describePart(e,t){let n=this.shadowRoot?.querySelector(e);for(let[e,r]of Object.entries(t))n?.setAttribute(e,r)}markCurrentSwatch(){let e=this.parseColor(this.value??``)?.hexa,t=this.swatches.map(e=>this.parseColor(typeof e==`string`?e:e.color)?.hexa).filter(Boolean);for(let[n,r]of(this.shadowRoot?.querySelectorAll(`.swatch`)??[]).entries())r.setAttribute(`aria-pressed`,String(t[n]===e))}get describedControl(){return this.trigger}updateValidity(){this.readonly&&!this.customError?this.setValidity({}):super.updateValidity()}async handleOpenChange(){this.open&&this.readonly?this.open=!1:await super.handleOpenChange()}async show(){this.readonly||await super.show()}handleFormatChange(){this.isEmpty||(super.handleFormatChange(),this.updateFormValue(this.value))}handleFormatToggle(){this.format=Z[(Z.indexOf(this.format)+1)%Z.length]??`hex`,this.emitFormatChange()}async emitFormatChange(){if(await this.updateComplete,!this.isEmpty)for(let e of[`input`,`change`])this.dispatchEvent(new Event(e,{bubbles:!0,composed:!0}))}relayPanelEvent=e=>{e.target===this&&(e.stopImmediatePropagation(),this.dispatchEvent(new CustomEvent(e.type.replace(`wa-`,`ads-`))))}},customElements.define(`ads-color-picker`,it)})))()}var ot,Q,st;function $(){return($=e((()=>{s(),at(),ot={title:`Composants/ads-color-picker`,component:`ads-color-picker`,args:{label:`Couleur de l'étiquette`,hint:`Visible dans la liste des chantiers`,error:``,name:`couleur`,value:`#0f6466`,required:!1,disabled:!1,readonly:!1,size:`medium`,withoutLabel:!1,lang:``,format:`hex`,opacity:!1,open:!1,withoutFormatToggle:!1,swatches:[{color:`#0f6466`,label:`Pétrole`},{color:`#b4532a`,label:`Terre cuite`},{color:`#3d4a9e`,label:`Indigo`}],labelSlot:``,hintSlot:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`select`,options:[`small`,`medium`,`large`]},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]},format:{control:`select`,options:[`hex`,`rgb`,`hsl`]},opacity:{control:`boolean`},open:{control:`boolean`},withoutFormatToggle:{control:`boolean`},swatches:{control:`object`},labelSlot:{control:`text`,description:`Slot label`,table:{category:`slots`}},hintSlot:{control:`text`,description:`Slot hint`,table:{category:`slots`}}},render:e=>i`<ads-color-picker
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??o}
			value=${e.value??``}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
			format=${e.format}
			?opacity=${e.opacity}
			?open=${e.open}
			?without-format-toggle=${e.withoutFormatToggle}
			.swatches=${e.swatches}
			>${e.labelSlot?i`<span slot="label">${e.labelSlot}</span>`:o}${e.hintSlot?i`<span slot="hint">${e.hintSlot}</span>`:o}</ads-color-picker
		>`},Q={},st=[`Playground`],Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{}`,...Q.parameters?.docs?.source}}}})))()}$();export{Q as Playground,st as __namedExportsOrder,ot as default};
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-CZwPT0Ol.js";import{c as r,d as i,h as a,i as o,n as s,t as c}from"./lit-C-yi4tJF.js";import{r as l,t as u}from"./if-defined-BWhk_Lh8.js";var d,f;function p(){return(p=e((()=>{c(),d=a`
	@media (prefers-reduced-motion: no-preference) {
		#hermes-body {
			transform-box: fill-box;
			transform-origin: center bottom;
			animation: character-bob calc(var(--motion-duration-character-hermes) / 2) var(--motion-easing-gesture) infinite;
		}

		#hermes-wing {
			transform-box: fill-box;
			transform-origin: right center;
			animation: character-flap calc(var(--motion-duration-character-hermes) / 8) var(--motion-easing-gesture) infinite
				alternate;
		}

		#hermes-brow {
			transform-box: fill-box;
			transform-origin: center;
			animation: character-brow var(--motion-duration-character-hermes) var(--motion-easing-gesture) infinite;
		}

		#hermes-eye-right {
			transform-box: fill-box;
			transform-origin: center;
			animation: character-wink var(--motion-duration-character-hermes) var(--motion-easing-gesture) infinite;
		}

		#athena-body {
			transform-box: fill-box;
			transform-origin: center bottom;
			animation: character-hop var(--motion-duration-character-athena) var(--motion-easing-gesture) infinite;
		}

		#athena-sparkles path {
			transform-box: fill-box;
			transform-origin: center;
			animation: character-spark var(--motion-duration-character-athena) var(--motion-easing-gesture) infinite backwards;
		}

		#athena-sparkles path:nth-child(2) {
			animation-delay: calc(var(--motion-duration-character-athena) / 3);
		}

		#athena-sparkles path:nth-child(3) {
			animation-delay: calc(var(--motion-duration-character-athena) * 2 / 3);
		}

		#nemesis-body {
			transform-box: fill-box;
			transform-origin: center;
			animation: character-approach var(--motion-duration-character-nemesis) var(--motion-easing-gesture) infinite;
		}

		#nemesis-steam path {
			animation: character-steam calc(var(--motion-duration-character-nemesis) / 3) var(--motion-easing-standard)
				infinite backwards;
		}

		#nemesis-steam path:nth-child(2) {
			animation-delay: calc(var(--motion-duration-character-nemesis) / 6);
		}

		#hephaestus-body {
			transform-box: fill-box;
			transform-origin: center bottom;
			animation: character-lecture var(--motion-duration-character-hephaestus) var(--motion-easing-gesture) infinite;
		}

		#hephaestus-glasses {
			animation: character-glasses var(--motion-duration-character-hephaestus) var(--motion-easing-gesture) infinite;
		}

		#hephaestus-finger {
			transform-box: fill-box;
			transform-origin: center bottom;
			animation: character-wag var(--motion-duration-character-hephaestus) var(--motion-easing-gesture) infinite;
		}

		#hephaestus-bang {
			transform-box: fill-box;
			transform-origin: center bottom;
			animation: character-spark var(--motion-duration-character-hephaestus) var(--motion-easing-gesture) infinite;
		}
	}

	@keyframes character-bob {
		0%,
		100% {
			transform: translateY(0) rotate(0);
		}
		50% {
			transform: translateY(-7px) rotate(-3deg);
		}
	}

	@keyframes character-flap {
		from {
			transform: rotate(-12deg);
		}
		to {
			transform: rotate(14deg);
		}
	}

	@keyframes character-brow {
		0%,
		60%,
		100% {
			transform: translateY(0) rotate(0);
		}
		70%,
		85% {
			transform: translateY(-5px) rotate(-10deg);
		}
	}

	@keyframes character-wink {
		0%,
		88%,
		100% {
			transform: scaleY(1);
		}
		93% {
			transform: scaleY(0.1);
		}
	}

	@keyframes character-hop {
		0%,
		100% {
			transform: translateY(0) scale(1, 1);
		}
		25% {
			transform: translateY(2px) scale(1.06, 0.94);
		}
		50% {
			transform: translateY(-16px) scale(0.96, 1.05);
		}
		75% {
			transform: translateY(0) scale(1.04, 0.96);
		}
	}

	@keyframes character-spark {
		0%,
		100% {
			opacity: 0;
			transform: scale(0.3) rotate(0);
		}
		50% {
			opacity: 1;
			transform: scale(1) rotate(45deg);
		}
	}

	@keyframes character-approach {
		0%,
		20%,
		100% {
			transform: scale(1) translateY(0) rotate(0);
		}
		40%,
		62%,
		78% {
			transform: scale(1.22) translateY(6px) rotate(0);
		}
		66% {
			transform: scale(1.22) translateY(6px) rotate(-4deg);
		}
		70% {
			transform: scale(1.22) translateY(6px) rotate(4deg);
		}
		74% {
			transform: scale(1.22) translateY(6px) rotate(-3deg);
		}
	}

	@keyframes character-steam {
		0% {
			opacity: 0;
			transform: translateY(4px);
		}
		40% {
			opacity: 1;
		}
		100% {
			opacity: 0;
			transform: translateY(-14px);
		}
	}

	@keyframes character-lecture {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-3px);
		}
	}

	@keyframes character-glasses {
		0%,
		30%,
		46%,
		100% {
			transform: translateY(0);
		}
		38% {
			transform: translateY(-4px);
		}
	}

	@keyframes character-wag {
		0%,
		50%,
		82%,
		100% {
			transform: rotate(0);
		}
		58% {
			transform: rotate(-14deg);
		}
		66% {
			transform: rotate(12deg);
		}
		74% {
			transform: rotate(-10deg);
		}
	}
`,f={athena:i`
	<g id="athena-sparkles" fill="#C2255C">
		<path d="M18 30 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" />
		<path d="M98 18 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" />
		<path d="M102 70 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" />
	</g>
	<g id="athena-body">
		<rect x="28" y="30" width="64" height="64" rx="10" fill="light-dark(#14202B, #E8EEF4)" />
		<path
			d="M40 56 Q46 48 52 56"
			fill="none"
			stroke="light-dark(#FFFFFF, #0D1620)"
			stroke-width="3.5"
			stroke-linecap="round"
		/>
		<path
			d="M68 56 Q74 48 80 56"
			fill="none"
			stroke="light-dark(#FFFFFF, #0D1620)"
			stroke-width="3.5"
			stroke-linecap="round"
		/>
		<path d="M46 70 Q60 84 74 70" fill="light-dark(#FFFFFF, #0D1620)" />
		<circle cx="38" cy="66" r="4" fill="#C2255C" />
		<circle cx="82" cy="66" r="4" fill="#C2255C" />
	</g>
`,hephaestus:i`
	<path
		id="hephaestus-bang"
		d="M100 18v14M100 38v3"
		stroke="#C2255C"
		stroke-width="5"
		stroke-linecap="round"
	/>
	<g id="hephaestus-body">
		<rect x="34" y="22" width="52" height="78" rx="10" fill="light-dark(#14202B, #E8EEF4)" />
		<g id="hephaestus-glasses">
			<circle
				cx="48"
				cy="48"
				r="9"
				fill="light-dark(#14202B, #E8EEF4)"
				stroke="light-dark(#FFFFFF, #0D1620)"
				stroke-width="3"
			/>
			<circle
				cx="72"
				cy="48"
				r="9"
				fill="light-dark(#14202B, #E8EEF4)"
				stroke="light-dark(#FFFFFF, #0D1620)"
				stroke-width="3"
			/>
			<path d="M57 48h6" stroke="light-dark(#FFFFFF, #0D1620)" stroke-width="3" />
			<circle cx="49" cy="49" r="3" fill="light-dark(#FFFFFF, #0D1620)" />
			<circle cx="73" cy="49" r="3" fill="light-dark(#FFFFFF, #0D1620)" />
		</g>
		<path
			d="M42 36 L54 34 M66 34 L78 36"
			stroke="light-dark(#FFFFFF, #0D1620)"
			stroke-width="3"
			stroke-linecap="round"
		/>
		<path
			d="M50 72 Q60 76 70 68"
			fill="none"
			stroke="light-dark(#FFFFFF, #0D1620)"
			stroke-width="3.5"
			stroke-linecap="round"
		/>
		<g id="hephaestus-finger">
			<rect x="88" y="50" width="8" height="26" rx="4" fill="light-dark(#14202B, #E8EEF4)" />
			<circle cx="92" cy="46" r="5" fill="#C2255C" />
		</g>
	</g>
`,hermes:i`
	<g id="hermes-body">
		<path
			id="hermes-wing"
			d="M30 34 L10 24 L14 32 L6 34 L14 38 L8 44 L30 42 Z"
			fill="#C2255C"
		/>
		<path
			d="M30 16 H62 V66 H104 V98 H30 Z"
			fill="light-dark(#14202B, #E8EEF4)"
			stroke="light-dark(#14202B, #E8EEF4)"
			stroke-width="4"
			stroke-linejoin="round"
		/>
		<circle cx="40" cy="38" r="6" fill="light-dark(#FFFFFF, #0D1620)" />
		<circle cx="41" cy="39" r="2.6" fill="light-dark(#14202B, #E8EEF4)" />
		<g id="hermes-eye-right">
			<circle cx="54" cy="38" r="6" fill="light-dark(#FFFFFF, #0D1620)" />
			<circle cx="55" cy="39" r="2.6" fill="light-dark(#14202B, #E8EEF4)" />
		</g>
		<path
			id="hermes-brow"
			d="M49 27 L60 25"
			stroke="light-dark(#FFFFFF, #0D1620)"
			stroke-width="3"
			stroke-linecap="round"
		/>
		<path d="M36 28 L45 29" stroke="light-dark(#FFFFFF, #0D1620)" stroke-width="3" stroke-linecap="round" />
		<path
			d="M38 52 Q48 56 58 49"
			fill="none"
			stroke="light-dark(#FFFFFF, #0D1620)"
			stroke-width="3"
			stroke-linecap="round"
		/>
		<circle cx="72" cy="56" r="6" fill="#C2255C" />
	</g>
`,nemesis:i`
	<g id="nemesis-steam" fill="none" stroke="#7B8794" stroke-width="3" stroke-linecap="round">
		<path d="M24 46 q-6 -4 -4 -12" />
		<path d="M96 46 q6 -4 4 -12" />
	</g>
	<g id="nemesis-body">
		<polygon
			points="60,28 96,64 60,100 24,64"
			fill="light-dark(#14202B, #E8EEF4)"
			stroke="light-dark(#14202B, #E8EEF4)"
			stroke-width="10"
			stroke-linejoin="round"
		/>
		<path d="M42 50 L56 58" stroke="light-dark(#FFFFFF, #0D1620)" stroke-width="4" stroke-linecap="round" />
		<path d="M78 50 L64 58" stroke="light-dark(#FFFFFF, #0D1620)" stroke-width="4" stroke-linecap="round" />
		<ellipse cx="50" cy="64" rx="6" ry="3.4" fill="light-dark(#FFFFFF, #0D1620)" />
		<ellipse cx="70" cy="64" rx="6" ry="3.4" fill="light-dark(#FFFFFF, #0D1620)" />
		<circle cx="51" cy="64" r="2.6" fill="#C2255C" />
		<circle cx="69" cy="64" r="2.6" fill="#C2255C" />
		<path
			d="M50 80 L53 78 H67 L70 80"
			fill="none"
			stroke="light-dark(#FFFFFF, #0D1620)"
			stroke-width="3.5"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</g>
`}})))()}var m;function h(){return(h=e((()=>{c(),n(),p(),m=class extends s{static properties={name:{reflect:!0},label:{reflect:!0},lang:{reflect:!0}};static styles=[d,a`
			:host {
				display: inline-block;
				inline-size: var(--ads-character-size, calc(2 * var(--wa-space-3xl)));
				max-inline-size: 100%;
				vertical-align: middle;
			}

			:host([hidden]) {
				display: none;
			}

			/* Un geste peut sortir un peu du cadre */
			svg {
				display: block;
				overflow: visible;
			}
		`];localize=new t(this);render(){if(!Object.hasOwn(f,this.name)){let e=Object.keys(f).join(`, `);return console.warn(`ads-character : « ${this.name} » est inconnu. Noms possibles : ${e}.`,this),o}let e=this.label??this.localize.adsTerm(this.name),t=e===``;return r`<svg
			viewBox="0 0 120 120"
			role=${t?o:`img`}
			aria-label=${t?o:e}
			aria-hidden=${t?`true`:o}
			lang=${this.label===e?o:this.localize.lang()}
		>
			${f[this.name]}
		</svg>`}},customElements.define(`ads-character`,m)})))()}var g,_,v;function y(){return(y=e((()=>{c(),u(),h(),g={title:`Composants/ads-character`,component:`ads-character`,args:{name:`hermes`,lang:``,size:`96px`},argTypes:{name:{control:`inline-radio`,options:[`athena`,`hephaestus`,`hermes`,`nemesis`]},label:{control:`text`},lang:{control:`select`,options:[``,`fr`,`en`]},size:{control:`text`,name:`--ads-character-size`,table:{category:`css custom properties`}}},render:({name:e,label:t,lang:n,size:i})=>r`<ads-character
			name=${e}
			label=${l(t)}
			lang=${n}
			style="--ads-character-size: ${i}"
		></ads-character>`},_={},v=[`Playground`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Playground,v as __namedExportsOrder,g as default};
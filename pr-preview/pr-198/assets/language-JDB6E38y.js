import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,N as n,c as r,o as i,x as a}from"./blocks-C5bxF2Ay.js";import{t as o}from"./copy-button-BgnOiGcW.js";function s(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...n(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(i,{title:`Documentation/Langue`}),`
`,(0,l.jsx)(t.h1,{id:`langue`,children:`Langue`}),`
`,(0,l.jsx)(t.p,{children:`Les libellés internes des composants (fermer, copier, page précédente…) existent en français et en anglais. Le français
est la langue par défaut.`}),`
`,(0,l.jsx)(t.h2,{id:`choisir-la-langue`,children:`Choisir la langue`}),`
`,(0,l.jsxs)(t.p,{children:[`Un `,(0,l.jsx)(t.code,{children:`ads-*`}),` prend, dans l'ordre :`]}),`
`,(0,l.jsxs)(t.ol,{children:[`
`,(0,l.jsxs)(t.li,{children:[`son propre attribut `,(0,l.jsx)(t.code,{children:`lang`}),` ;`]}),`
`,(0,l.jsxs)(t.li,{children:[`sinon l'attribut `,(0,l.jsx)(t.code,{children:`lang`}),` de `,(0,l.jsx)(t.code,{children:`<html>`}),` ;`]}),`
`,(0,l.jsx)(t.li,{children:`sinon le français, jamais la langue du navigateur.`}),`
`]}),`
`,(0,l.jsxs)(t.p,{children:[`Changer `,(0,l.jsx)(t.code,{children:`<html lang>`}),` sans recharger la page change aussitôt tous les libellés. La barre d'outils de ce Storybook fait
la même chose avec « Langue ».`]}),`
`,(0,l.jsxs)(`div`,{className:`sb-unstyled docs-example`,children:[(0,l.jsx)(`ads-copy-button`,{value:`Aucoin`}),(0,l.jsx)(t.p,{children:`Le bouton de copie dit « Copier » ou « Copy » selon la langue, au survol ou au focus.`})]}),`
`,(0,l.jsx)(t.pre,{children:(0,l.jsx)(t.code,{className:`language-html`,children:`<html lang="en">
	…
	<ads-example lang="fr"></ads-example>
</html>
`})}),`
`,(0,l.jsxs)(t.p,{children:[`Un élément Web Awesome utilisé seul, hors d'un `,(0,l.jsx)(t.code,{children:`ads-*`}),`, garde le comportement de Web Awesome : sans `,(0,l.jsx)(t.code,{children:`lang`}),` sur la page,
il prend la langue du navigateur, puis l'anglais. Mettre `,(0,l.jsx)(t.code,{children:`lang`}),` sur `,(0,l.jsx)(t.code,{children:`<html>`}),` évite cet écart.`]}),`
`,(0,l.jsx)(t.h2,{id:`remplacer-un-terme`,children:`Remplacer un terme`}),`
`,(0,l.jsxs)(t.p,{children:[(0,l.jsx)(t.code,{children:`registerTranslation`}),` complète la traduction d'une langue déjà là, terme par terme :`]}),`
`,(0,l.jsx)(t.pre,{children:(0,l.jsx)(t.code,{className:`language-js`,children:`import { registerTranslation } from "@laucoin/aucoin-design-system/i18n";

registerTranslation({ $code: "fr", $name: "Français", $dir: "ltr", close: "Fermer la fenêtre" });
`})}),`
`,(0,l.jsxs)(t.p,{children:[`Le nom de chaque terme vient du type `,(0,l.jsx)(t.code,{children:`AdsTranslation`}),`, que l'éditeur propose. L'import depuis le package arrive avec son
point d'entrée (#16).`]}),`
`,(0,l.jsx)(t.h2,{id:`ajouter-une-langue`,children:`Ajouter une langue`}),`
`,(0,l.jsxs)(t.p,{children:[`Une page dans une langue sans traduction, `,(0,l.jsx)(t.code,{children:`lang="de"`}),` par exemple, affiche les libellés en français. Pour l'allemand,
enregistrer une traduction `,(0,l.jsx)(t.code,{children:`de`}),` avec les termes du type `,(0,l.jsx)(t.code,{children:`AdsTranslation`}),` :`]}),`
`,(0,l.jsx)(t.pre,{children:(0,l.jsx)(t.code,{className:`language-ts`,children:`import { registerTranslation, type AdsTranslation } from "@laucoin/aucoin-design-system/i18n";

const german: Partial<AdsTranslation> = { close: "Schließen", copy: "Kopieren" };

registerTranslation({ $code: "de", $name: "Deutsch", $dir: "ltr", ...german });
`})}),`
`,(0,l.jsxs)(t.p,{children:[`Un terme absent de la première traduction enregistrée pour une langue s'affiche en français, jamais par son nom brut,
dans les `,(0,l.jsx)(t.code,{children:`ads-*`}),` comme dans les éléments Web Awesome. Un lecteur d'écran le lit alors avec la voix de la page : préférer
une traduction complète. Web Awesome en fournit une pour ses termes, à passer par `,(0,l.jsx)(t.code,{children:`registerTranslation`}),` pour que les
remplacements suivants la gardent :`]}),`
`,(0,l.jsx)(t.pre,{children:(0,l.jsx)(t.code,{className:`language-ts`,children:`import german from "@awesome.me/webawesome/dist/translations/de.js";
import { registerTranslation } from "@laucoin/aucoin-design-system/i18n";

registerTranslation(german);
`})}),`
`,(0,l.jsxs)(t.p,{children:[`Une variante régionale, `,(0,l.jsx)(t.code,{children:`en-GB`}),` par exemple, prend ses termes absents de sa langue, `,(0,l.jsx)(t.code,{children:`en`}),`.`]})]})}function c(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,l.jsx)(t,{...e,children:(0,l.jsx)(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=a(),t(),r(),o()})))()}u();export{c as default};
import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,r as a}from"./home-KUOOIh82.js";import{n as o,r as s}from"./typography-BAMc8MQX.js";import{r as c,t as l}from"./storyFrame-ZOgQAPjx.js";import{n as u,r as d}from"./coverPalette-7mHXZyzP.js";import{d as f,f as p,l as m,n as h,t as g,u as _}from"./useHomeDeck-Bn7KVtss.js";var v=t({Building:()=>D,Default:()=>C,EmptySlots:()=>E,NoFollows:()=>T,Playoff:()=>w,__namedExportsOrder:()=>O,default:()=>S});function y({cards:e,startIndex:t,slots:n}){let[r,i]=(0,b.useState)(t),[a,s]=(0,b.useState)(``),[c]=(0,b.useState)(d),l=_(e.map(e=>e.kind===`media`?e.paletteSource??e.cover:``)),u=(0,b.useMemo)(()=>e.map(e=>e.kind===`media`?l[e.paletteSource??e.cover]??c:c),[e,l,c]),{attachDeck:p,handlePointerDown:m,handlePointerMove:g,handleRelease:v,handleWheel:y,handleClick:S,handleKeyDown:C}=h({count:e.length+(n?.length??0),startIndex:t,barrier:t,resetKey:e,palettes:u,onIndexChange:i,onOpen:t=>s(e[t].title)});return(0,x.jsxs)(`div`,{className:`flex flex-col gap-4 overflow-hidden pt-8`,children:[(0,x.jsx)(f,{cards:e,slots:n,episodeIndex:{},deckRef:p,onPointerDown:m,onPointerMove:g,onPointerUp:v,onPointerCancel:v,onWheel:y,onClick:S,onKeyDown:C}),(0,x.jsx)(o,{variant:`small`,className:`text-center`,children:`Card ${r+1} of ${e.length+(n?.length??0)}${a?` · opened ${a}`:``}`})]})}var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{b=n(),p(),u(),a(),m(),g(),s(),l(),x=r(),S={title:`Project/Deck (custom)`,component:y,decorators:[c]},C={args:{cards:i.default.deck,startIndex:i.default.startIndex}},w={args:{cards:i.playoff.deck,startIndex:i.playoff.startIndex}},T={args:{cards:i.empty.deck,startIndex:i.empty.startIndex}},E={args:{cards:[],slots:[`slot-0`,`slot-1`,`slot-2`,`slot-3`,`slot-4`],startIndex:2}},D={args:{cards:i.default.deck.slice(1,3),slots:[`slot-0`,`slot-1`],startIndex:1}},O=[`Default`,`Playoff`,`NoFollows`,`EmptySlots`,`Building`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    cards: homeMocks.default.deck,
    startIndex: homeMocks.default.startIndex
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    cards: homeMocks.playoff.deck,
    startIndex: homeMocks.playoff.startIndex
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    cards: homeMocks.empty.deck,
    startIndex: homeMocks.empty.startIndex
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    cards: [],
    slots: ["slot-0", "slot-1", "slot-2", "slot-3", "slot-4"],
    startIndex: 2
  }
}`,...E.parameters?.docs?.source},description:{story:`Onboarding's first frame: only empty dashed slots (PD-30).`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    cards: homeMocks.default.deck.slice(1, 3),
    slots: ["slot-0", "slot-1"],
    startIndex: 1
  }
}`,...D.parameters?.docs?.source},description:{story:`Onboarding while picking teams: Wave first, picks, then a slot to fill.`,...D.parameters?.docs?.description}}}})))()}export{k as n,v as t};
import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{N as r,g as i,m as a}from"./catalog-DvcrCtue.js";import{r as o,t as s}from"./storyFrame-ZOgQAPjx.js";import{n as c,t as l}from"./HostCard-DGW7yRk-.js";var u=t({CompactRow:()=>h,LargeRow:()=>m,__namedExportsOrder:()=>g,default:()=>p}),d,f,p,m,h,g;function _(){return(_=e((()=>{c(),i(),s(),d=n(),f=a.slice(0,3).map(r),p={title:`Project/HostCard`,component:l,decorators:[o]},m={args:f[0],render:()=>(0,d.jsx)(`div`,{className:`grid grid-cols-3 gap-2.5`,children:f.map(e=>(0,d.jsx)(l,{...e,size:`large`},e.id))})},h={args:f[0],render:()=>(0,d.jsx)(`div`,{className:`flex gap-3`,children:f.map(e=>(0,d.jsx)(l,{...e,size:`compact`},e.id))})},g=[`LargeRow`,`CompactRow`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: hostCards[0],
  render: () => <div className="grid grid-cols-3 gap-2.5">
      {hostCards.map(host => <HostCard key={host.id} {...host} size="large" />)}
    </div>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: hostCards[0],
  render: () => <div className="flex gap-3">
      {hostCards.map(host => <HostCard key={host.id} {...host} size="compact" />)}
    </div>
}`,...h.parameters?.docs?.source}}}})))()}export{_ as n,u as t};
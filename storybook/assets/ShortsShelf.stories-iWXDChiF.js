import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{T as n,g as r}from"./catalog-DvcrCtue.js";import{r as i,t as a}from"./storyFrame-ZOgQAPjx.js";import{n as o,t as s}from"./ShortsShelf-Cbu0ZEyF.js";var c=t({Default:()=>d,Empty:()=>p,Single:()=>f,__namedExportsOrder:()=>m,default:()=>u}),l,u,d,f,p,m;function h(){return(h=e((()=>{o(),r(),a(),l=n.map(({id:e,title:t,poster:n,isNew:r})=>({id:e,title:t,poster:n,isNew:r})),u={title:`Project/ShortsShelf`,component:s,decorators:[i]},d={args:{shorts:l,seeAllTo:`/shorts`}},f={args:{shorts:l.slice(0,1),seeAllTo:`/shorts`}},p={args:{shorts:[]}},m=[`Default`,`Single`,`Empty`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    shorts: shelfItems,
    seeAllTo: "/shorts"
  }
}`,...d.parameters?.docs?.source},description:{story:`Team page shelf: "New" dots on the first three, See all → /shorts.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    shorts: shelfItems.slice(0, 1),
    seeAllTo: "/shorts"
  }
}`,...f.parameters?.docs?.source},description:{story:`Show page shelf with a single short.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    shorts: []
  }
}`,...p.parameters?.docs?.source},description:{story:`No shorts in the last 7 days: the shelf renders nothing.`,...p.parameters?.docs?.description}}}})))()}export{h as n,c as t};
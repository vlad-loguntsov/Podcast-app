import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{E as n,g as r,k as i,m as a}from"./catalog-DvcrCtue.js";import{n as o,t as s}from"./UnfollowSheet-CJKZa1fg.js";import{r as c,t as l}from"./storyFrame-ZOgQAPjx.js";var u=t({Host:()=>m,NoArtwork:()=>h,Show:()=>p,Team:()=>f,__namedExportsOrder:()=>g,default:()=>d}),d,f,p,m,h,g;function _(){return(_=e((()=>{r(),o(),l(),d={title:`Project/UnfollowSheet`,component:s,decorators:[c],args:{open:!0,onOpenChange:()=>{},onUnfollow:()=>console.log(`unfollow`)}},f={args:{name:`Harbor City Hawks`,kind:`team`,artwork:i(`hawks`)?.logo,monogram:`H`}},p={args:{name:`Hawks Daily`,kind:`show`,artwork:n(`hawks-daily`)?.cover,monogram:`H`}},m={args:{name:`Elena Brooks`,kind:`host`,artwork:a[0].photo,monogram:`E`}},h={args:{name:`Lakeview Bears`,kind:`team`,monogram:`B`}},g=[`Team`,`Show`,`Host`,`NoArtwork`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Harbor City Hawks",
    kind: "team",
    artwork: teamById("hawks")?.logo,
    monogram: "H"
  }
}`,...f.parameters?.docs?.source},description:{story:`From a team page or a team row: round crest, full name.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Hawks Daily",
    kind: "show",
    artwork: showById("hawks-daily")?.cover,
    monogram: "H"
  }
}`,...p.parameters?.docs?.source},description:{story:`From a show page, the player or a show tile: square cover.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Elena Brooks",
    kind: "host",
    artwork: hosts[0].photo,
    monogram: "E"
  }
}`,...m.parameters?.docs?.source},description:{story:`A host: round photo.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Lakeview Bears",
    kind: "team",
    monogram: "B"
  }
}`,...h.parameters?.docs?.source},description:{story:`No artwork: the monogram stands in, in the same shape.`,...h.parameters?.docs?.description}}}})))()}export{_ as n,u as t};
import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{r,t as i}from"./button-B-ScH0-9.js";import{E as a,g as o,k as s}from"./catalog-DvcrCtue.js";import{n as c,t as l}from"./X.es-KS23E8sc.js";import{r as u,t as d}from"./storyFrame-ZOgQAPjx.js";import{n as f,t as p}from"./link-BW0nDwWH.js";import{n as m,t as h}from"./EntityThumb-BJEUqFVh.js";import{n as g,t as _}from"./FollowButton-CZg4rnBG.js";import{n as v,t as y}from"./ListRow-rq8Dbhit.js";var b=t({Default:()=>T,Recent:()=>D,WithFollow:()=>E,__namedExportsOrder:()=>O,default:()=>w}),x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{c(),f(),r(),m(),g(),v(),o(),d(),x=n(),S=s(`hawks`),C=a(`hawks-film-room`),w={title:`Project/ListRow`,component:y,decorators:[u],args:{title:C.title,meta:`Show · Hawks`,media:(0,x.jsx)(h,{kind:`show`,src:C.cover}),target:(0,x.jsx)(p,{to:`/`,"aria-label":C.title,className:`absolute inset-0`})}},T={},E={args:{title:S.name,meta:`Coastal Pro League`,media:(0,x.jsx)(h,{kind:`team`,src:S.logo}),action:(0,x.jsx)(_,{variant:`icon`,following:!1,name:S.name,onFollow:()=>{},onUnfollowRequest:()=>{}})}},D={args:{title:`Mateo Torres`,titleTone:`utility`,meta:`Host · Hawks Daily`,media:(0,x.jsx)(h,{kind:`host`,monogram:`MT`}),action:(0,x.jsx)(i,{variant:`plain`,size:`icon`,"aria-label":`Remove`,children:(0,x.jsx)(l,{weight:`bold`})})}},O=[`Default`,`WithFollow`,`Recent`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source},description:{story:`Search result: the whole row opens the page; press it for the highlight.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    title: hawks.name,
    meta: "Coastal Pro League",
    media: <EntityThumb kind="team" src={hawks.logo} />,
    action: <FollowButton variant="icon" following={false} name={hawks.name} onFollow={() => {}} onUnfollowRequest={() => {}} />
  }
}`,...E.parameters?.docs?.source},description:{story:`Tile page row: Follow at the right end does not light the row.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Mateo Torres",
    titleTone: "utility",
    meta: "Host · Hawks Daily",
    media: <EntityThumb kind="host" monogram="MT" />,
    action: <Button variant="plain" size="icon" aria-label="Remove">
        <XIcon weight="bold" />
      </Button>
  }
}`,...D.parameters?.docs?.source},description:{story:`Recent search: utility title, ✕ removes it.`,...D.parameters?.docs?.description}}}})))()}export{k as n,b as t};
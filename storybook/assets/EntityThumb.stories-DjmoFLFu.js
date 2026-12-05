import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{E as r,g as i,k as a}from"./catalog-DvcrCtue.js";import{n as o,t as s}from"./Shield.es-BK-qFRCb.js";import{n as c,t as l}from"./Trophy.es-BArcmjw4.js";import{r as u,t as d}from"./storyFrame-ZOgQAPjx.js";import{n as f,t as p}from"./EntityThumb-BJEUqFVh.js";var m=t({Monogram:()=>x,OverImagery:()=>w,ShapesAndSizes:()=>C,Show:()=>b,Team:()=>y,Topic:()=>S,__namedExportsOrder:()=>T,default:()=>v}),h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{s(),l(),f(),i(),d(),h=n(),g=a(`hawks`),_=r(`hawks-film-room`),v={title:`Project/EntityThumb`,component:p,decorators:[u],args:{kind:`team`,src:g.logo,monogram:`H`,size:`md`}},y={},b={args:{kind:`show`,src:_.cover}},x={args:{src:void 0,monogram:`HC`}},S={args:{kind:`topic`,src:void 0,icon:c,size:`sm`}},C={render:()=>(0,h.jsx)(`div`,{className:`flex flex-col gap-4`,children:[`tag`,`chip`,`xs`,`sm`,`md`,`lg`,`xl`].map(e=>(0,h.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,h.jsx)(p,{kind:`team`,src:g.logo,size:e}),(0,h.jsx)(p,{kind:`show`,src:_.cover,size:e}),(0,h.jsx)(p,{kind:`host`,monogram:`MT`,size:e}),(0,h.jsx)(p,{kind:`topic`,icon:c,size:e})]},e))})},w={render:()=>(0,h.jsxs)(`div`,{className:`relative flex h-32 items-center gap-3 overflow-hidden rounded-xl bg-chart-3 p-4`,children:[(0,h.jsx)(p,{kind:`team`,src:g.logo,size:`sm`,surface:`imagery`}),(0,h.jsx)(p,{kind:`team`,icon:o,size:`sm`,surface:`imagery`}),(0,h.jsx)(p,{kind:`team`,icon:o,size:`xs`,surface:`imagery`})]})},T=[`Team`,`Show`,`Monogram`,`Topic`,`ShapesAndSizes`,`OverImagery`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    kind: "show",
    src: filmRoom.cover
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    src: undefined,
    monogram: "HC"
  }
}`,...x.parameters?.docs?.source},description:{story:`No picture: the monogram on the one avatar fill (fill-soft).`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    kind: "topic",
    src: undefined,
    icon: TrophyIcon,
    size: "sm"
  }
}`,...S.parameters?.docs?.source},description:{story:`A topic is an icon tile: 7px square in a row.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4">
      {(["tag", "chip", "xs", "sm", "md", "lg", "xl"] as const).map(size => <div key={size} className="flex items-center gap-3">
          <EntityThumb kind="team" src={hawks.logo} size={size} />
          <EntityThumb kind="show" src={filmRoom.cover} size={size} />
          <EntityThumb kind="host" monogram="MT" size={size} />
          <EntityThumb kind="topic" icon={TrophyIcon} size={size} />
        </div>)}
    </div>
}`,...C.parameters?.docs?.source},description:{story:`D10: the kind decides the shape, at every size.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <div className="relative flex h-32 items-center gap-3 overflow-hidden rounded-xl bg-chart-3 p-4">
      <EntityThumb kind="team" src={hawks.logo} size="sm" surface="imagery" />
      <EntityThumb kind="team" icon={ShieldIcon} size="sm" surface="imagery" />
      <EntityThumb kind="team" icon={ShieldIcon} size="xs" surface="imagery" />
    </div>
}`,...w.parameters?.docs?.source},description:{story:`Over imagery: dark glass and the hairline (the news cover crest).`,...w.parameters?.docs?.description}}}})))()}export{E as n,m as t};
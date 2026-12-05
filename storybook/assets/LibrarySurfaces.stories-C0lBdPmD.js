import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,r as i,t as a}from"./toggle-group-bVmyO214.js";import{r as o,t as s}from"./button-B-ScH0-9.js";import{c,t as l}from"./card-DaDCuDad.js";import{n as u,t as d}from"./Play.es-BjiOYdKL.js";import{r as f,t as p}from"./storyFrame-ZOgQAPjx.js";import{n as m,t as h}from"./RowTitle-B-CohfXG.js";import{n as g,t as _}from"./Caption-D-yDspe_.js";import{c as v,n as y,o as b,r as x,t as S}from"./item-B8yUazVl.js";var C=t({OverVideo:()=>O,PressableCards:()=>E,Rows:()=>D,__namedExportsOrder:()=>k,default:()=>T}),w,T,E,D,O,k;function A(){return(A=e((()=>{u(),o(),c(),v(),i(),g(),m(),p(),w=n(),T={title:`Project/Library cards and rows`,decorators:[f]},E={render:()=>(0,w.jsxs)(`div`,{className:`flex flex-col gap-3 rounded-xl bg-chart-3 p-4`,children:[[`soft`,`glass`,`glass-dark`,`float`,`artwork`,`none`].map(e=>(0,w.jsxs)(l,{variant:`pressable`,fill:e,className:`p-3.5`,children:[(0,w.jsx)(s,{variant:`plain`,size:`overlay`,"aria-label":e}),(0,w.jsx)(h,{children:e})]},e)),(0,w.jsx)(l,{variant:`panel`,fill:`glass-dark`,className:`p-3.5`,children:(0,w.jsx)(h,{children:`panel`})})]})},D={render:()=>(0,w.jsxs)(`div`,{className:`flex flex-col gap-5`,children:[(0,w.jsx)(`div`,{children:[`Feed row`,`The last one has no divider`].map(e=>(0,w.jsxs)(S,{variant:`feed`,children:[(0,w.jsx)(b,{variant:`tile`,className:`size-10`,children:(0,w.jsx)(d,{weight:`fill`})}),(0,w.jsx)(x,{children:(0,w.jsx)(h,{children:e})}),(0,w.jsx)(y,{children:(0,w.jsx)(_,{children:`12 min`})})]},e))}),(0,w.jsx)(`div`,{children:[`current`,`upcoming`,`history`].map(e=>(0,w.jsx)(S,{variant:`queue`,"data-kind":e,children:(0,w.jsx)(h,{children:e})},e))})]})},O={render:()=>(0,w.jsx)(`div`,{className:`rounded-xl bg-chart-5 p-4`,children:(0,w.jsx)(a,{type:`single`,variant:`glass-dark`,defaultValue:`1`,"aria-label":`Playback speed`,children:[`0.8`,`1`,`1.2`,`1.5`,`2`].map(e=>(0,w.jsxs)(r,{value:e,children:[e,`×`]},e))})})},k=[`PressableCards`,`Rows`,`OverVideo`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-3 rounded-xl bg-chart-3 p-4">
      {(["soft", "glass", "glass-dark", "float", "artwork", "none"] as const).map(fill => <Card key={fill} variant="pressable" fill={fill} className="p-3.5">
          <Button variant="plain" size="overlay" aria-label={fill} />
          <RowTitle>{fill}</RowTitle>
        </Card>)}
      <Card variant="panel" fill="glass-dark" className="p-3.5">
        <RowTitle>panel</RowTitle>
      </Card>
    </div>
}`,...E.parameters?.docs?.source},description:{story:"Card `pressable`: press one. `panel` looks the same and has no press.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-5">
      <div>
        {["Feed row", "The last one has no divider"].map(label => <Item key={label} variant="feed">
            <ItemMedia variant="tile" className="size-10">
              <PlayIcon weight="fill" />
            </ItemMedia>
            <ItemContent>
              <RowTitle>{label}</RowTitle>
            </ItemContent>
            <ItemActions>
              <Caption>12 min</Caption>
            </ItemActions>
          </Item>)}
      </div>
      <div>
        {["current", "upcoming", "history"].map(kind => <Item key={kind} variant="queue" data-kind={kind}>
            <RowTitle>{kind}</RowTitle>
          </Item>)}
      </div>
    </div>
}`,...D.parameters?.docs?.source},description:{story:"Item `feed` (episode and news rows) and `queue` (current, next, played).",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <div className="rounded-xl bg-chart-5 p-4">
      <ToggleGroup type="single" variant="glass-dark" defaultValue="1" aria-label="Playback speed">
        {["0.8", "1", "1.2", "1.5", "2"].map(speed => <ToggleGroupItem key={speed} value={speed}>
            {speed}×
          </ToggleGroupItem>)}
      </ToggleGroup>
    </div>
}`,...O.parameters?.docs?.source},description:{story:"ToggleGroup `glass-dark`: the speeds over full-screen video.",...O.parameters?.docs?.description}}}})))()}export{A as n,C as t};
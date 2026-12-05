import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{E as i,g as a}from"./catalog-DvcrCtue.js";import{n as o,t as s}from"./StreakChip-DzqFQBhl.js";import{n as c,t as l}from"./StreakSheet-DAqmbMZa.js";import{r as u,t as d}from"./storyFrame-ZOgQAPjx.js";var f=t({Active:()=>w,Broken:()=>O,NewStreak:()=>D,NumberOnly:()=>k,RestDayUsed:()=>E,TodayNotDone:()=>T,__namedExportsOrder:()=>A,default:()=>C});function p({days:e,streak:t}){let[n,r]=(0,m.useState)(!0);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(s,{days:e,onClick:()=>r(!0)}),(0,h.jsx)(l,{open:n,onOpenChange:r,days:e,streak:t,onPlayToday:()=>r(!1)})]})}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{m=n(),a(),o(),c(),d(),h=r(),g=[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],_=(...e)=>g.map((t,n)=>({id:t,label:t[0],name:`${t}, ${e[n]??`upcoming`}`,state:e[n]??`upcoming`})),v={title:`Injury report and the Sunday outlook`,meta:`Bears Today · 18 min`,artwork:i(`bears-today`)?.cover??``},y=`Best streak: 21 days`,b={label:`1 rest day left this week`,used:!1},x={label:`Rest day used this week`,used:!0},S={active:{status:`active`,title:`13-day streak`,message:`Today counts. See you tomorrow.`,week:_(`done`,`done`,`done`,`today-done`),milestone:{label:`Next milestone: 14 days`,caption:`1 to go`,value:93},restDay:b,best:y,todayEpisode:v},pending:{status:`pending`,title:`12-day streak`,message:`Finish an episode today to make it 13.`,week:_(`done`,`done`,`done`,`today`),milestone:{label:`Next milestone: 14 days`,caption:`2 to go`,value:86},restDay:b,best:y,todayEpisode:v},restDay:{status:`pending`,title:`12-day streak`,message:`Wednesday was your rest day. Finish an episode today to make it 13.`,week:_(`done`,`done`,`rest`,`today`),milestone:{label:`Next milestone: 14 days`,caption:`2 to go`,value:86},restDay:x,best:y,todayEpisode:v},new:{status:`new`,title:`1-day streak`,message:`Day one. Come back tomorrow for day two.`,week:_(`done`,`rest`,`missed`,`today-done`),milestone:{label:`Next milestone: 3 days`,caption:`2 to go`,value:33},restDay:x,best:y,todayEpisode:v},broken:{status:`broken`,title:`Start a new streak`,message:`Your 12-day streak ended yesterday: the rest day was already used. One episode today starts a new one.`,week:_(`done`,`rest`,`missed`,`today`),milestone:{label:`Next milestone: 3 days`,caption:`3 to go`,value:0},restDay:x,best:y,todayEpisode:v}},C={title:`Project/StreakSheet`,component:l,decorators:[u]},w={args:{open:!0,onOpenChange:()=>{},days:13,streak:S.active},render:()=>(0,h.jsx)(p,{days:13,streak:S.active})},T={args:{open:!0,onOpenChange:()=>{},days:12,streak:S.pending},render:()=>(0,h.jsx)(p,{days:12,streak:S.pending})},E={args:{open:!0,onOpenChange:()=>{},days:12,streak:S.restDay},render:()=>(0,h.jsx)(p,{days:12,streak:S.restDay})},D={args:{open:!0,onOpenChange:()=>{},days:1,streak:S.new},render:()=>(0,h.jsx)(p,{days:1,streak:S.new})},O={args:{open:!0,onOpenChange:()=>{},days:0,streak:S.broken},render:()=>(0,h.jsx)(p,{days:0,streak:S.broken})},k={args:{open:!0,onOpenChange:()=>{},days:12},render:()=>(0,h.jsx)(p,{days:12})},A=[`Active`,`TodayNotDone`,`RestDayUsed`,`NewStreak`,`Broken`,`NumberOnly`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: () => {},
    days: 13,
    streak: states.active
  },
  render: () => <Demo days={13} streak={states.active} />
}`,...w.parameters?.docs?.source},description:{story:`Today already counts: no action, just "Got it".`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: () => {},
    days: 12,
    streak: states.pending
  },
  render: () => <Demo days={12} streak={states.pending} />
}`,...T.parameters?.docs?.source},description:{story:`Today does not count yet: one gentle action, play today's episode.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: () => {},
    days: 12,
    streak: states.restDay
  },
  render: () => <Demo days={12} streak={states.restDay} />
}`,...E.parameters?.docs?.source},description:{story:`Wednesday was missed: the week's rest day (shield) kept the streak.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: () => {},
    days: 1,
    streak: states.new
  },
  render: () => <Demo days={1} streak={states.new} />
}`,...D.parameters?.docs?.source},description:{story:`A new streak: day one.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: () => {},
    days: 0,
    streak: states.broken
  },
  render: () => <Demo days={0} streak={states.broken} />
}`,...O.parameters?.docs?.source},description:{story:`The last streak ended: grey flame, an invitation to start again.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: () => {},
    days: 12
  },
  render: () => <Demo days={12} />
}`,...k.parameters?.docs?.source},description:{story:`A screen that passes only the number (Browse, Library, Settings today).`,...k.parameters?.docs?.description}}}})))()}export{j as n,f as t};
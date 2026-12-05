import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,i as r,r as i,t as a}from"./avatar-BKbSJASS.js";import{n as o,t as s}from"./progress-DqlSCl4n.js";import{n as c,r as l,t as u}from"./typography-BAMc8MQX.js";var d,f,p;function m(){return(m=e((()=>{d=[`-translate-x-[58px] translate-y-[10px] -rotate-[13deg]`,`z-10`,`translate-x-[58px] translate-y-[10px] rotate-[13deg]`],f=[`size-[60px] left-[80px] top-[38px] z-10`,`size-[50px] left-[12px] top-[50px]`,`size-[52px] left-[154px] top-[46px]`,`size-[40px] left-[58px] top-0`,`size-[34px] left-[6px] top-[6px]`,`size-[30px] left-[152px] top-[2px]`,`size-[32px] left-[126px] top-[108px]`,`size-[26px] left-[44px] top-[112px]`],p=[`bg-chart-5`,`bg-chart-4`,`bg-chart-3`,`bg-chart-1`]})))()}function h({card:e}){return(0,g.jsxs)(`div`,{className:`absolute inset-2.5 flex flex-col items-center justify-center rounded-sm bg-radial-[70%_55%_at_50%_40%] from-foreground/7 to-transparent px-[18px] text-center [filter:var(--dim,none)]`,children:[e.fan&&(0,g.jsx)(`div`,{className:`relative h-[118px] w-[200px]`,children:e.fan.map((e,t)=>(0,g.jsxs)(`div`,{className:`absolute top-1.5 left-1/2 -ml-12 size-24 overflow-hidden rounded-lg shadow-thumb ring-1 ring-hairline ${d[t]}`,children:[(0,g.jsx)(`img`,{src:e.image,alt:``,draggable:!1,className:`size-full object-cover`}),(0,g.jsx)(s,{value:e.progress,"aria-label":`Listening progress`,variant:`imagery`,size:`sm`,className:`absolute inset-x-2 bottom-2 w-auto`})]},e.image))}),e.scatter&&(0,g.jsx)(`div`,{className:`relative h-[140px] w-[220px]`,children:e.scatter.map(e=>(0,g.jsxs)(a,{variant:`raised`,className:`absolute ${f[e.slot]}`,children:[e.logo&&(0,g.jsx)(r,{src:e.logo,alt:``}),(0,g.jsx)(i,{className:`text-foreground ${p[e.slot%4]}`,children:e.monogram})]},e.monogram))}),(0,g.jsx)(u,{level:3,as:`div`,className:`mt-4`,children:e.title}),(0,g.jsx)(c,{variant:`small`,className:`mt-1`,children:e.subtitle})]})}var g;function _(){return(_=e((()=>{n(),o(),m(),l(),g=t(),h.__docgenInfo={description:`Content of a system deck card (hi-fi .fn-body): no cover and no outline, a
centred piece of art, the title and a subtitle. Continue listening shows a
fan of the three latest unfinished episodes with their progress; Find more
teams shows a scatter of club logos (monograms for clubs without one).`,methods:[],displayName:`DeckSystemCard`,props:{card:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  kind: "system";
  id: string;
  title: string;
  subtitle: string;
  /** Label of the Play pill, e.g. "View all". */
  actionLabel: string;
  actionIcon: Icon;
  /** Where the Play pill goes. */
  to: string;
  fan?: DeckFanItem[];
  scatter?: DeckScatterItem[];
}`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"system"`,required:!0}},{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`subtitle`,value:{name:`string`,required:!0}},{key:`actionLabel`,value:{name:`string`,required:!0},description:`Label of the Play pill, e.g. "View all".`},{key:`actionIcon`,value:{name:`Icon`,required:!0}},{key:`to`,value:{name:`string`,required:!0},description:`Where the Play pill goes.`},{key:`fan`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ image: string; progress: number }`,signature:{properties:[{key:`image`,value:{name:`string`,required:!0}},{key:`progress`,value:{name:`number`,required:!0}}]}}],raw:`DeckFanItem[]`,required:!1}},{key:`scatter`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** 0–7: fixed spot in the scatter (deckArt.ts). */
  slot: number;
  logo?: string;
  monogram: string;
}`,signature:{properties:[{key:`slot`,value:{name:`number`,required:!0},description:`0–7: fixed spot in the scatter (deckArt.ts).`},{key:`logo`,value:{name:`string`,required:!1}},{key:`monogram`,value:{name:`string`,required:!0}}]}}],raw:`DeckScatterItem[]`,required:!1}}]}},description:``}}}})))()}export{_ as n,h as t};
import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{r as n,t as r}from"./button-B-ScH0-9.js";import{c as i,t as a}from"./card-DaDCuDad.js";import{n as o,t as s}from"./DotsThree.es-C5Q_zwP5.js";import{n as c,t as l}from"./NewsCover-Dxj2nW0O.js";import{r as u,t as d}from"./typography-BAMc8MQX.js";import{n as f,t as p}from"./link-BW0nDwWH.js";import{n as m,t as h}from"./MetaLine-BdIbgj-A.js";function g({id:e,headline:t,tag:n,time:i,image:s,cover:c,longPress:u,onMore:f}){return(0,_.jsx)(a,{asChild:!0,variant:`pressable`,className:`h-full touch-manipulation select-none [-webkit-touch-callout:none]`,children:(0,_.jsxs)(`article`,{...u,children:[(0,_.jsx)(p,{to:`/news/${e}`,"aria-label":t,draggable:!1,className:`absolute inset-0 [-webkit-touch-callout:none]`}),s?(0,_.jsx)(`img`,{src:s,alt:``,draggable:!1,className:`pointer-events-none aspect-video w-full object-cover`}):(0,_.jsx)(l,{tag:n,...c}),f&&(0,_.jsx)(r,{variant:`plain`,size:`icon`,"aria-label":`News actions`,onClick:f,className:`absolute top-1 right-1 z-10 size-10 p-0 text-foreground`,children:(0,_.jsx)(`span`,{className:`grid size-8 place-items-center rounded-full glass-dark`,children:(0,_.jsx)(o,{weight:`bold`,className:`size-[18px]`})})}),(0,_.jsxs)(`div`,{className:`pointer-events-none flex flex-1 flex-col px-3.5 pt-3 pb-3.5`,children:[(0,_.jsx)(d,{level:3,as:`h3`,className:`line-clamp-3 text-content-foreground`,children:t}),(0,_.jsx)(h,{tag:n,source:`News`,time:i,className:`mt-auto pt-1.5`})]})]})})}var _;function v(){return(v=e((()=>{s(),f(),n(),i(),c(),m(),u(),_=t(),g.__docgenInfo={description:`News card (PD-21, hi-fi .ncard): 16:9 image, headline, meta line = team
tag + "News" + time at the right end. A story without a photo gets a
generated cover (NewsCover: team colour, crest, category glyph). Fills the
height its parent gives it (cards in a slider line up), with the meta line
at the bottom. Opens /news/:id; shrinks slightly while pressed.
PO 2026-12-03: ⋯ sits in the picture's top-right corner on a glass circle
(32px, 40px tap area) and opens the news actions sheet; a long press on the
card (\`longPress\`) opens the same sheet. Without \`onMore\` there is no ⋯.`,methods:[],displayName:`NewsCard`,props:{id:{required:!0,tsType:{name:`string`},description:``},headline:{required:!0,tsType:{name:`string`},description:``},tag:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  name: string;
  logo?: string;
  icon?: Icon;
  teamId?: string;
}`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`logo`,value:{name:`string`,required:!1}},{key:`icon`,value:{name:`Icon`,required:!1}},{key:`teamId`,value:{name:`string`,required:!1}}]}},description:``},time:{required:!0,tsType:{name:`string`},description:`Right end of the meta line, e.g. "1h ago" or "Yesterday".`},image:{required:!1,tsType:{name:`string`},description:``},cover:{required:!1,tsType:{name:`Omit`,elements:[{name:`signature`,type:`object`,raw:`{
  /** The team (or league) the story is about: crest and name. */
  tag: TeamTagData;
  /** Team colour as a chart token; the same team always gets the same tone. */
  tone?: NewsCoverTone;
  /** Category glyph (trade, injury, game recap…); defaults to news. */
  icon?: Icon;
  /**
   * "card" (default): the full cover. "thumb": a small 16:9 picture for a
   * sheet header (48px high): wash, line pattern and the crest only.
   */
  size?: "card" | "thumb";
}`,signature:{properties:[{key:`tag`,value:{name:`signature`,type:`object`,raw:`{
  name: string;
  logo?: string;
  icon?: Icon;
  teamId?: string;
}`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`logo`,value:{name:`string`,required:!1}},{key:`icon`,value:{name:`Icon`,required:!1}},{key:`teamId`,value:{name:`string`,required:!1}}]},required:!0},description:`The team (or league) the story is about: crest and name.`},{key:`tone`,value:{name:`union`,raw:`1 | 2 | 3 | 4 | 5`,elements:[{name:`literal`,value:`1`},{name:`literal`,value:`2`},{name:`literal`,value:`3`},{name:`literal`,value:`4`},{name:`literal`,value:`5`}],required:!1},description:`Team colour as a chart token; the same team always gets the same tone.`},{key:`icon`,value:{name:`Icon`,required:!1},description:`Category glyph (trade, injury, game recap…); defaults to news.`},{key:`size`,value:{name:`union`,raw:`"card" | "thumb"`,elements:[{name:`literal`,value:`"card"`},{name:`literal`,value:`"thumb"`}],required:!1},description:`"card" (default): the full cover. "thumb": a small 16:9 picture for a
sheet header (48px high): wash, line pattern and the crest only.`}]}},{name:`literal`,value:`"tag"`}],raw:`Omit<NewsCoverData, "tag">`},description:`The generated cover a card shows when there is no image (team colour,
crest, category glyph). Without it an image-less card uses tone 1 and
the news glyph.`},longPress:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  onPointerDown: (event: PointerEvent<HTMLElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLElement>) => void;
  onPointerLeave: (event: PointerEvent<HTMLElement>) => void;
  onPointerCancel: (event: PointerEvent<HTMLElement>) => void;
  onClickCapture: (event: MouseEvent<HTMLElement>) => void;
  onContextMenu: (event: MouseEvent<HTMLElement>) => void;
}`,signature:{properties:[{key:`onPointerDown`,value:{name:`signature`,type:`function`,raw:`(event: PointerEvent<HTMLElement>) => void`,signature:{arguments:[{type:{name:`PointerEvent`,elements:[{name:`HTMLElement`}],raw:`PointerEvent<HTMLElement>`},name:`event`}],return:{name:`void`}},required:!0}},{key:`onPointerMove`,value:{name:`signature`,type:`function`,raw:`(event: PointerEvent<HTMLElement>) => void`,signature:{arguments:[{type:{name:`PointerEvent`,elements:[{name:`HTMLElement`}],raw:`PointerEvent<HTMLElement>`},name:`event`}],return:{name:`void`}},required:!0}},{key:`onPointerUp`,value:{name:`signature`,type:`function`,raw:`(event: PointerEvent<HTMLElement>) => void`,signature:{arguments:[{type:{name:`PointerEvent`,elements:[{name:`HTMLElement`}],raw:`PointerEvent<HTMLElement>`},name:`event`}],return:{name:`void`}},required:!0}},{key:`onPointerLeave`,value:{name:`signature`,type:`function`,raw:`(event: PointerEvent<HTMLElement>) => void`,signature:{arguments:[{type:{name:`PointerEvent`,elements:[{name:`HTMLElement`}],raw:`PointerEvent<HTMLElement>`},name:`event`}],return:{name:`void`}},required:!0}},{key:`onPointerCancel`,value:{name:`signature`,type:`function`,raw:`(event: PointerEvent<HTMLElement>) => void`,signature:{arguments:[{type:{name:`PointerEvent`,elements:[{name:`HTMLElement`}],raw:`PointerEvent<HTMLElement>`},name:`event`}],return:{name:`void`}},required:!0}},{key:`onClickCapture`,value:{name:`signature`,type:`function`,raw:`(event: MouseEvent<HTMLElement>) => void`,signature:{arguments:[{type:{name:`MouseEvent`,elements:[{name:`HTMLElement`}],raw:`MouseEvent<HTMLElement>`},name:`event`}],return:{name:`void`}},required:!0}},{key:`onContextMenu`,value:{name:`signature`,type:`function`,raw:`(event: MouseEvent<HTMLElement>) => void`,signature:{arguments:[{type:{name:`MouseEvent`,elements:[{name:`HTMLElement`}],raw:`MouseEvent<HTMLElement>`},name:`event`}],return:{name:`void`}},required:!0}}]}},description:"Long press handlers (`longPressHandlers(onMore)` from longPress.ts): a\nlong press opens the news actions sheet, the same as ⋯."},onMore:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Opens the news actions sheet; the parent owns it. Without it, no ⋯.`}}}})))()}export{v as n,g as t};
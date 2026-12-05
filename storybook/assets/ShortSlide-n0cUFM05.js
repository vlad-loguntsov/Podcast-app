import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{a as r,i,r as a,t as o}from"./avatar-BKbSJASS.js";import{n as s,t as c}from"./progress-DqlSCl4n.js";import{r as l,t as u}from"./button-B-ScH0-9.js";import{c as d,t as f}from"./card-DaDCuDad.js";import{n as p,t as m}from"./ArrowDown.es-BSasBiAC.js";import{n as h,t as g}from"./CaretRight.es-BOx6UpZQ.js";import{n as _,t as v}from"./Check.es-D9j6b1fI.js";import{n as y,t as b}from"./Play.es-BjiOYdKL.js";import{n as x,t as S}from"./Plus.es-BJ2ZUBRP.js";import{n as C,r as w,t as T}from"./typography-BAMc8MQX.js";import{n as E,t as D}from"./link-BW0nDwWH.js";import{n as O,t as k}from"./RowTitle-B-CohfXG.js";import{c as A,o as j,r as M,t as N}from"./item-B8yUazVl.js";import{n as P,t as F}from"./TeamTag-CFrgqUCX.js";function I({following:e,name:t,onFollow:n,onUnfollowRequest:r}){return e?(0,L.jsx)(u,{variant:`soft`,size:`icon-lg`,"aria-label":`Following ${t}. Unfollow`,onClick:r,className:`size-10 text-muted-foreground`,children:(0,L.jsx)(_,{weight:`bold`})}):(0,L.jsx)(u,{variant:`soft`,size:`icon-lg`,"aria-label":`Follow ${t}`,onClick:n,className:`size-10`,children:(0,L.jsx)(S,{weight:`bold`})})}var L;function R(){return(R=e((()=>{v(),x(),l(),L=n(),I.__docgenInfo={description:`Follow on the Shorts island, styled like the app's tags (PO wave 3): a
round soft-fill button (white 7%, the TeamTag fill) with the TeamTag press
(scale 95%). "+" in full white while not following; a quieter "✓" in the
muted text colour once followed. Tapping ✓ asks to unfollow (the parent
opens the Unfollow sheet). The shared FollowButton keeps its solid white
"+" for the content pages.`,methods:[],displayName:`ShortFollowButton`,props:{following:{required:!0,tsType:{name:`boolean`},description:``},name:{required:!0,tsType:{name:`string`},description:`For the accessible label ("Follow Hawks Daily").`},onFollow:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onUnfollowRequest:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}function z({short:e,progress:t,onFollow:n,onUnfollowRequest:r}){let{source:s,funnel:l}=e;return(0,B.jsxs)(f,{variant:`panel`,fill:`glass-dark`,className:`p-3 pt-3.5`,children:[(0,B.jsx)(c,{value:t,"aria-label":`Watched`,size:`edge`,className:`pointer-events-none absolute inset-x-3 top-0 w-auto`}),(0,B.jsxs)(`div`,{className:`flex items-baseline gap-3 px-1`,children:[(0,B.jsx)(k,{tone:`focus`,className:`min-w-0 flex-1 truncate`,children:e.title}),(0,B.jsx)(C,{as:`span`,variant:`small`,className:`shrink-0 text-muted-foreground`,children:e.date})]}),(0,B.jsxs)(`div`,{className:`mt-2.5 flex items-center gap-2.5`,children:[(0,B.jsx)(N,{asChild:!0,variant:`tile`,className:`min-w-0 flex-1 gap-2.5 border-0 p-1`,children:(0,B.jsxs)(D,{to:s.to,children:[(0,B.jsx)(j,{children:(0,B.jsxs)(o,{className:`size-9 after:hidden`,children:[(0,B.jsx)(i,{src:s.avatar,alt:``,className:`object-cover`}),(0,B.jsx)(a,{children:s.monogram})]})}),(0,B.jsxs)(M,{className:`min-w-0`,children:[(0,B.jsx)(k,{as:`span`,className:`block truncate`,children:s.name}),!s.tag&&s.subtitle&&(0,B.jsx)(C,{as:`span`,variant:`small`,className:`block truncate`,children:s.subtitle})]})]})}),s.tag&&(0,B.jsx)(F,{...s.tag}),(0,B.jsx)(I,{following:s.following,name:s.name,onFollow:n,onUnfollowRequest:r})]}),(0,B.jsx)(f,{asChild:!0,size:`sm`,variant:`pressable`,className:`mt-2 min-h-12 flex-row items-center gap-3 px-3 py-1.5`,children:(0,B.jsxs)(D,{to:l.to,children:[l.kind===`episode`?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`span`,{className:`min-w-0 flex-1`,children:[(0,B.jsx)(C,{as:`span`,variant:`small`,className:`block text-subtle-foreground`,children:`From the episode`}),(0,B.jsx)(k,{as:`span`,tone:`utility`,className:`block truncate`,children:l.title})]}),(0,B.jsx)(C,{as:`span`,variant:`small`,className:`shrink-0`,children:l.time})]}):(0,B.jsx)(k,{as:`span`,tone:`utility`,className:`min-w-0 flex-1 truncate`,children:l.label}),(0,B.jsx)(g,{weight:`bold`,className:`size-4 shrink-0 text-subtle-foreground`})]})})]})}var B;function V(){return(V=e((()=>{h(),E(),r(),d(),A(),s(),P(),w(),R(),O(),B=n(),z.__docgenInfo={description:`Info island at the bottom of a short (PD-18): borderless dark glass
(chrome at 40% + backdrop blur, 17px corners) over the video's fade, so the
picture reads through its top half. Thin watched line at the top edge.
Title and date, the source with Follow, and the funnel row to the episode
or page. Follow and the funnel row use the tag look: soft white-7% fill and
the tag press (scale 95%).`,methods:[],displayName:`ShortIsland`,props:{short:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  date: string;
  video: string;
  poster: string;
  source: ShortSource;
  funnel: ShortFunnel;
  /** The video can't play (error state). */
  failed: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`date`,value:{name:`string`,required:!0}},{key:`video`,value:{name:`string`,required:!0}},{key:`poster`,value:{name:`string`,required:!0}},{key:`source`,value:{name:`signature`,type:`object`,raw:`{
  kind: "show" | "team";
  id: string;
  name: string;
  avatar?: string;
  /** Monogram when there is no avatar image. */
  monogram: string;
  /** Source page: /shows/:id or /teams/:id. */
  to: string;
  /** Team tag under a show's name; teams show their league instead. */
  tag?: TeamTagData;
  /** Line under a team's name, e.g. the league. */
  subtitle?: string;
  following: boolean;
}`,signature:{properties:[{key:`kind`,value:{name:`union`,raw:`"show" | "team"`,elements:[{name:`literal`,value:`"show"`},{name:`literal`,value:`"team"`}],required:!0}},{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`avatar`,value:{name:`string`,required:!1}},{key:`monogram`,value:{name:`string`,required:!0},description:`Monogram when there is no avatar image.`},{key:`to`,value:{name:`string`,required:!0},description:`Source page: /shows/:id or /teams/:id.`},{key:`tag`,value:{name:`TeamTagData`,required:!1},description:`Team tag under a show's name; teams show their league instead.`},{key:`subtitle`,value:{name:`string`,required:!1},description:`Line under a team's name, e.g. the league.`},{key:`following`,value:{name:`boolean`,required:!0}}]},required:!0}},{key:`funnel`,value:{name:`union`,raw:`| { kind: "episode"; title: string; time: string; to: string }
| { kind: "show" | "team"; label: string; to: string }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: "episode"; title: string; time: string; to: string }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"episode"`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`time`,value:{name:`string`,required:!0}},{key:`to`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: "show" | "team"; label: string; to: string }`,signature:{properties:[{key:`kind`,value:{name:`union`,raw:`"show" | "team"`,elements:[{name:`literal`,value:`"show"`},{name:`literal`,value:`"team"`}],required:!0}},{key:`label`,value:{name:`string`,required:!0}},{key:`to`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`failed`,value:{name:`boolean`,required:!0},description:`The video can't play (error state).`}]}},description:``},progress:{required:!0,tsType:{name:`number`},description:`Watched part of the video, 0–100.`},onFollow:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onUnfollowRequest:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}function H({source:e,active:t,paused:n,muted:r,onFollow:i,onUnfollowRequest:a}){let o=(0,U.useRef)(null),[s,c]=(0,U.useState)(0);return(0,U.useEffect)(()=>{let e=o.current;e&&(e.muted=r)},[r]),(0,U.useEffect)(()=>{let e=o.current;e&&(t&&!n?e.play().catch(()=>{}):(e.pause(),t||(e.currentTime=0)))},[t,n]),{videoRef:o,progress:t?s:0,handleTimeUpdate:()=>{let e=o.current;e&&e.duration&&c(e.currentTime/e.duration*100)},handleFollow:()=>i(e),handleUnfollowRequest:()=>a(e)}}var U;function W(){return(W=e((()=>{U=t()})))()}function G({short:e,active:t,muted:n,paused:r,flashKey:i,onTogglePause:a,onFollow:o,onUnfollowRequest:s,onNext:c}){let{videoRef:l,progress:d,handleTimeUpdate:f,handleFollow:m,handleUnfollowRequest:h}=H({source:e.source,active:t,paused:r,muted:n,onFollow:o,onUnfollowRequest:s});return(0,K.jsxs)(`section`,{"aria-label":e.title,className:`relative flex h-full w-full shrink-0 snap-start snap-always flex-col overflow-hidden bg-background`,children:[(0,K.jsx)(`div`,{className:`relative min-h-0 flex-1`,children:e.failed?(0,K.jsxs)(`div`,{className:`absolute inset-0 flex flex-col items-center justify-center gap-2 px-8 text-center`,children:[(0,K.jsx)(T,{level:3,as:`h2`,children:`This short can't play`}),(0,K.jsx)(C,{variant:`muted`,children:`Check your connection, or watch the next one.`}),(0,K.jsxs)(u,{variant:`secondary`,size:`lg`,className:`mt-3 h-11 px-5`,onClick:c,children:[(0,K.jsx)(p,{weight:`bold`,"data-icon":`inline-start`}),`Next`]})]}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`video`,{ref:l,src:e.video,poster:e.poster,muted:!0,playsInline:!0,loop:!0,preload:t?`auto`:`metadata`,onTimeUpdate:f,className:`absolute inset-0 size-full object-cover`}),(0,K.jsx)(`div`,{className:`pointer-events-none absolute inset-x-0 -bottom-px h-40 edge-fade edge-fade-b`}),(0,K.jsxs)(u,{variant:`link`,"aria-label":r?`Play`:`Pause`,onClick:a,size:`overlay`,children:[t&&r&&(0,K.jsx)(`span`,{className:`grid size-18 animate-in place-items-center glass rounded-full text-foreground duration-200 fade-in zoom-in-75`,children:(0,K.jsx)(b,{weight:`fill`,className:`size-8!`})}),t&&!r&&i>0&&(0,K.jsx)(`span`,{className:`grid size-18 animate-out place-items-center glass rounded-full text-foreground duration-700 fill-mode-forwards fade-out zoom-out-110`,children:(0,K.jsx)(b,{weight:`fill`,className:`size-8!`})},i)]})]})}),(0,K.jsx)(`div`,{className:`relative -mt-20 shrink-0 px-4 pb-[calc(var(--safe-bottom)+var(--tabbar-h)+0.5rem)]`,children:(0,K.jsx)(z,{short:e,progress:d,onFollow:m,onUnfollowRequest:h})})]})}var K;function q(){return(q=e((()=>{m(),y(),l(),w(),V(),W(),K=n(),G.__docgenInfo={description:`One short, full height (one per screen, CSS scroll snap). The video fills
the space above the island and runs 80px under its glass (about its top
half), fading into the dark background there, so the glass has picture to
show while the lower rows sit on near-solid dark. Below that, only dark. Tap
the video to pause or play. A failed video shows "This short can't play"
with Next.`,methods:[],displayName:`ShortSlide`,props:{short:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  date: string;
  video: string;
  poster: string;
  source: ShortSource;
  funnel: ShortFunnel;
  /** The video can't play (error state). */
  failed: boolean;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`date`,value:{name:`string`,required:!0}},{key:`video`,value:{name:`string`,required:!0}},{key:`poster`,value:{name:`string`,required:!0}},{key:`source`,value:{name:`signature`,type:`object`,raw:`{
  kind: "show" | "team";
  id: string;
  name: string;
  avatar?: string;
  /** Monogram when there is no avatar image. */
  monogram: string;
  /** Source page: /shows/:id or /teams/:id. */
  to: string;
  /** Team tag under a show's name; teams show their league instead. */
  tag?: TeamTagData;
  /** Line under a team's name, e.g. the league. */
  subtitle?: string;
  following: boolean;
}`,signature:{properties:[{key:`kind`,value:{name:`union`,raw:`"show" | "team"`,elements:[{name:`literal`,value:`"show"`},{name:`literal`,value:`"team"`}],required:!0}},{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`avatar`,value:{name:`string`,required:!1}},{key:`monogram`,value:{name:`string`,required:!0},description:`Monogram when there is no avatar image.`},{key:`to`,value:{name:`string`,required:!0},description:`Source page: /shows/:id or /teams/:id.`},{key:`tag`,value:{name:`TeamTagData`,required:!1},description:`Team tag under a show's name; teams show their league instead.`},{key:`subtitle`,value:{name:`string`,required:!1},description:`Line under a team's name, e.g. the league.`},{key:`following`,value:{name:`boolean`,required:!0}}]},required:!0}},{key:`funnel`,value:{name:`union`,raw:`| { kind: "episode"; title: string; time: string; to: string }
| { kind: "show" | "team"; label: string; to: string }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: "episode"; title: string; time: string; to: string }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"episode"`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`time`,value:{name:`string`,required:!0}},{key:`to`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: "show" | "team"; label: string; to: string }`,signature:{properties:[{key:`kind`,value:{name:`union`,raw:`"show" | "team"`,elements:[{name:`literal`,value:`"show"`},{name:`literal`,value:`"team"`}],required:!0}},{key:`label`,value:{name:`string`,required:!0}},{key:`to`,value:{name:`string`,required:!0}}]}}],required:!0}},{key:`failed`,value:{name:`boolean`,required:!0},description:`The video can't play (error state).`}]}},description:``},active:{required:!0,tsType:{name:`boolean`},description:`The slide fills the viewer now: only this one plays.`},muted:{required:!0,tsType:{name:`boolean`},description:``},paused:{required:!0,tsType:{name:`boolean`},description:``},flashKey:{required:!0,tsType:{name:`number`},description:`Bumps when playback resumes: the Play mark flashes once.`},onTogglePause:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onFollow:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(source: ShortSource) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  kind: "show" | "team";
  id: string;
  name: string;
  avatar?: string;
  /** Monogram when there is no avatar image. */
  monogram: string;
  /** Source page: /shows/:id or /teams/:id. */
  to: string;
  /** Team tag under a show's name; teams show their league instead. */
  tag?: TeamTagData;
  /** Line under a team's name, e.g. the league. */
  subtitle?: string;
  following: boolean;
}`,signature:{properties:[{key:`kind`,value:{name:`union`,raw:`"show" | "team"`,elements:[{name:`literal`,value:`"show"`},{name:`literal`,value:`"team"`}],required:!0}},{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`avatar`,value:{name:`string`,required:!1}},{key:`monogram`,value:{name:`string`,required:!0},description:`Monogram when there is no avatar image.`},{key:`to`,value:{name:`string`,required:!0},description:`Source page: /shows/:id or /teams/:id.`},{key:`tag`,value:{name:`TeamTagData`,required:!1},description:`Team tag under a show's name; teams show their league instead.`},{key:`subtitle`,value:{name:`string`,required:!1},description:`Line under a team's name, e.g. the league.`},{key:`following`,value:{name:`boolean`,required:!0}}]}},name:`source`}],return:{name:`void`}}},description:``},onUnfollowRequest:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(source: ShortSource) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{
  kind: "show" | "team";
  id: string;
  name: string;
  avatar?: string;
  /** Monogram when there is no avatar image. */
  monogram: string;
  /** Source page: /shows/:id or /teams/:id. */
  to: string;
  /** Team tag under a show's name; teams show their league instead. */
  tag?: TeamTagData;
  /** Line under a team's name, e.g. the league. */
  subtitle?: string;
  following: boolean;
}`,signature:{properties:[{key:`kind`,value:{name:`union`,raw:`"show" | "team"`,elements:[{name:`literal`,value:`"show"`},{name:`literal`,value:`"team"`}],required:!0}},{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`avatar`,value:{name:`string`,required:!1}},{key:`monogram`,value:{name:`string`,required:!0},description:`Monogram when there is no avatar image.`},{key:`to`,value:{name:`string`,required:!0},description:`Source page: /shows/:id or /teams/:id.`},{key:`tag`,value:{name:`TeamTagData`,required:!1},description:`Team tag under a show's name; teams show their league instead.`},{key:`subtitle`,value:{name:`string`,required:!1},description:`Line under a team's name, e.g. the league.`},{key:`following`,value:{name:`boolean`,required:!0}}]}},name:`source`}],return:{name:`void`}}},description:``},onNext:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}export{R as i,q as n,I as r,G as t};
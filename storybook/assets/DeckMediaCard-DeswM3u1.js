import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,i as r,r as i,t as a}from"./avatar-BKbSJASS.js";import{n as o,t as s}from"./progress-DqlSCl4n.js";import{n as c,t as l}from"./badge-HdpaM1ml.js";import{n as u,r as d,t as f}from"./typography-BAMc8MQX.js";import{n as p,t as m}from"./MetaTime-DOMdbNxI.js";import{n as h,t as g}from"./Caption-D-yDspe_.js";function _({card:e,episodeIndex:t,live:n,swapping:o}){return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(`div`,{className:`relative aspect-square w-full overflow-hidden rounded-sm bg-muted [filter:var(--dim,none)]`,children:[(0,v.jsx)(`img`,{src:e.cover,alt:``,draggable:!1,className:`size-full object-cover object-[center_30%]`}),e.episodes.length>1&&(0,v.jsx)(`div`,{className:`absolute inset-x-2.5 top-2.5 flex gap-1 opacity-(--ctr)`,children:e.episodes.map((e,n)=>(0,v.jsx)(`span`,{"data-on":n===t,className:`h-[3px] flex-1 rounded-full bg-foreground/30 transition-colors duration-200 data-[on=true]:bg-foreground`},e.id))})]}),(0,v.jsxs)(`div`,{className:`px-2 pt-3 opacity-(--ctr)`,children:[(0,v.jsx)(`div`,{className:`flex h-[22px] gap-1.5`,children:e.tags.map(e=>e.kind===`new`?(0,v.jsx)(l,{className:`h-[22px] px-[9px] py-0`,children:(0,v.jsx)(g,{children:e.label})},e.label):(0,v.jsxs)(l,{variant:`glass`,className:`h-[22px] gap-[5px] py-0 pr-[9px] pl-[3px]`,children:[e.kind===`team`?(0,v.jsxs)(a,{className:`size-4 after:hidden`,children:[(0,v.jsx)(r,{src:e.logo,alt:``}),(0,v.jsx)(i,{})]}):(0,v.jsx)(`span`,{className:`grid size-4 place-items-center`,children:(0,v.jsx)(e.icon,{weight:`fill`,className:`size-[13px]!`})}),(0,v.jsx)(g,{children:e.label})]},e.label))}),(0,v.jsxs)(`div`,{"data-swapping":o,className:`transition-opacity duration-150 data-[swapping=true]:opacity-0`,children:[(0,v.jsx)(f,{level:3,as:`div`,className:`mt-1 truncate`,children:n?e.episodes[t].title:e.title}),n?(0,v.jsxs)(`div`,{className:`mt-0.5 flex h-[18px] items-center gap-2.5 text-muted-foreground`,children:[(0,v.jsx)(s,{value:n.progress,"aria-label":`Listening progress`,variant:`imagery`,className:`flex-1`}),(0,v.jsx)(m,{className:`shrink-0`,children:n.timeLeft})]}):e.resume?(0,v.jsxs)(u,{as:`div`,variant:`small`,className:`mt-0.5 flex gap-2.5`,children:[(0,v.jsx)(m,{className:`min-w-0 flex-1 truncate tone-focus`,children:e.resume.label}),(0,v.jsx)(m,{className:`shrink-0`,children:e.resume.time})]}):(0,v.jsxs)(u,{as:`div`,variant:`small`,className:`mt-0.5 flex gap-2.5`,children:[(0,v.jsx)(`span`,{className:`min-w-0 flex-1 truncate`,children:e.episodes[t].title}),(0,v.jsx)(m,{className:`shrink-0`,children:e.episodes[t].duration})]})]})]})]})}var v;function y(){return(y=e((()=>{n(),c(),o(),d(),h(),p(),v=t(),_.__docgenInfo={description:`Content of a media deck card (hi-fi .card): square cover with story-style
segments (one per episode), a tag row (topic/team tag, then "N new"), the
title and a footer with the episode and its time at the right end. While
the card is playing, the episode becomes the title and a listening bar with
the time left replaces the footer. A card started earlier and not playing
now (\`card.resume\`) says where it goes on: "Resume · 3 of 4". Text and segments fade with --ctr (the
deck sets it: 1 at the centre, 0 at the sides); the cover darkens with --dim.`,methods:[],displayName:`DeckMediaCard`,props:{card:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  kind: "media";
  id: string;
  /** wave = Your wave (Tune slot), mix = a team/topic mix (Save slot). */
  role: "wave" | "mix";
  title: string;
  cover: string;
  /** Image the colours are taken from, when not the cover (playoff skin). */
  paletteSource?: string;
  tags: DeckTag[];
  episodes: DeckEpisode[];
  /**
   * Started earlier and not playing now (the wave resumes during the day):
   * the footer shows where it goes on instead of the episode and its length.
   */
  resume?: {
    /** "Resume · 3 of 4" */
    label: string;
    /** "31 min left" */
    time: string;
  };
}`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"media"`,required:!0}},{key:`id`,value:{name:`string`,required:!0}},{key:`role`,value:{name:`union`,raw:`"wave" | "mix"`,elements:[{name:`literal`,value:`"wave"`},{name:`literal`,value:`"mix"`}],required:!0},description:`wave = Your wave (Tune slot), mix = a team/topic mix (Save slot).`},{key:`title`,value:{name:`string`,required:!0}},{key:`cover`,value:{name:`string`,required:!0}},{key:`paletteSource`,value:{name:`string`,required:!1},description:`Image the colours are taken from, when not the cover (playoff skin).`},{key:`tags`,value:{name:`Array`,elements:[{name:`union`,raw:`| { kind: "topic"; label: string; icon: Icon }
| { kind: "team"; label: string; logo: string }
| { kind: "new"; label: string }`,elements:[{name:`signature`,type:`object`,raw:`{ kind: "topic"; label: string; icon: Icon }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"topic"`,required:!0}},{key:`label`,value:{name:`string`,required:!0}},{key:`icon`,value:{name:`Icon`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: "team"; label: string; logo: string }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"team"`,required:!0}},{key:`label`,value:{name:`string`,required:!0}},{key:`logo`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ kind: "new"; label: string }`,signature:{properties:[{key:`kind`,value:{name:`literal`,value:`"new"`,required:!0}},{key:`label`,value:{name:`string`,required:!0}}]}}]}],raw:`DeckTag[]`,required:!0}},{key:`episodes`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  title: string;
  showId: string;
  showName: string;
  /** "24 min" */
  duration: string;
  durationSeconds: number;
  audio: string;
  artwork: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`showId`,value:{name:`string`,required:!0}},{key:`showName`,value:{name:`string`,required:!0}},{key:`duration`,value:{name:`string`,required:!0},description:`"24 min"`},{key:`durationSeconds`,value:{name:`number`,required:!0}},{key:`audio`,value:{name:`string`,required:!0}},{key:`artwork`,value:{name:`string`,required:!0}}]}}],raw:`DeckEpisode[]`,required:!0}},{key:`resume`,value:{name:`signature`,type:`object`,raw:`{
  /** "Resume · 3 of 4" */
  label: string;
  /** "31 min left" */
  time: string;
}`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0},description:`"Resume · 3 of 4"`},{key:`time`,value:{name:`string`,required:!0},description:`"31 min left"`}]},required:!1},description:`Started earlier and not playing now (the wave resumes during the day):
the footer shows where it goes on instead of the episode and its length.`}]}},description:``},episodeIndex:{required:!0,tsType:{name:`number`},description:`Episode shown in the footer and lit in the segments.`},live:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ progress: number; timeLeft: string }`,signature:{properties:[{key:`progress`,value:{name:`number`,required:!0}},{key:`timeLeft`,value:{name:`string`,required:!0}}]}},description:`Set while this card is playing: the episode becomes the title.`},swapping:{required:!1,tsType:{name:`boolean`},description:`Fades the text out while the episode changes.`}}}})))()}export{y as n,_ as t};
import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{n,r,t as i}from"./typography-BAMc8MQX.js";import{n as a,t as o}from"./EntityThumb-BJEUqFVh.js";function s({children:e,thumb:t,label:r,align:a=`start`}){return(0,c.jsxs)(`div`,{"data-slot":`top-bar-title`,"data-align":a,className:`flex min-w-0 flex-1 items-center gap-2.5 data-[align=center]:justify-center data-[align=center]:text-center`,children:[t&&(0,c.jsx)(o,{...t,size:`xs`}),(0,c.jsxs)(`div`,{className:`min-w-0`,children:[r&&(0,c.jsx)(n,{as:`div`,variant:`small`,className:`text-subtle-foreground`,children:r}),(0,c.jsx)(i,{level:4,as:`div`,className:`truncate`,children:e})]})]})}var c;function l(){return(l=e((()=>{a(),r(),c=t(),s.__docgenInfo={description:`Compact top-bar title (D11): the one style for the title in a top bar
once the hero has scrolled away (Team, Show, Host, News) and in the
player's bar. Heading 4 on one line, the object's picture beside it at
28px (EntityThumb, so the shape follows the kind), an optional small
label above ("Playing from").`,methods:[],displayName:`TopBarTitle`,props:{children:{required:!0,tsType:{name:`ReactNode`},description:`One line, truncated.`},thumb:{required:!1,tsType:{name:`Omit`,elements:[{name:`signature`,type:`object`,raw:`{
  kind: EntityKind;
  /** Logo, cover or photo. Without it the fallback shows. */
  src?: string;
  /** Initials shown without a picture (sizes sm and up). */
  monogram?: string;
  /** Glyph shown without a picture: a topic's icon, a crest placeholder. */
  icon?: Icon;
  size?: EntityThumbSize;
  /**
   * \`page\` (default): soft fill on the page, a card or a sheet. \`imagery\`:
   * dark glass with a hairline, for a crest over a cover or a photo.
   */
  surface?: "page" | "imagery";
  /** Layout only (position, margin, transitions of opacity in a picker). */
  className?: string;
}`,signature:{properties:[{key:`kind`,value:{name:`union`,raw:`| "team"
| "league"
| "host"
| "person"
| "city"
| "show"
| "episode"
| "topic"`,elements:[{name:`literal`,value:`"team"`},{name:`literal`,value:`"league"`},{name:`literal`,value:`"host"`},{name:`literal`,value:`"person"`},{name:`literal`,value:`"city"`},{name:`literal`,value:`"show"`},{name:`literal`,value:`"episode"`},{name:`literal`,value:`"topic"`}],required:!0}},{key:`src`,value:{name:`string`,required:!1},description:`Logo, cover or photo. Without it the fallback shows.`},{key:`monogram`,value:{name:`string`,required:!1},description:`Initials shown without a picture (sizes sm and up).`},{key:`icon`,value:{name:`Icon`,required:!1},description:`Glyph shown without a picture: a topic's icon, a crest placeholder.`},{key:`size`,value:{name:`union`,raw:`"tag" | "chip" | "xs" | "sm" | "md" | "lg" | "xl"`,elements:[{name:`literal`,value:`"tag"`},{name:`literal`,value:`"chip"`},{name:`literal`,value:`"xs"`},{name:`literal`,value:`"sm"`},{name:`literal`,value:`"md"`},{name:`literal`,value:`"lg"`},{name:`literal`,value:`"xl"`}],required:!1}},{key:`surface`,value:{name:`union`,raw:`"page" | "imagery"`,elements:[{name:`literal`,value:`"page"`},{name:`literal`,value:`"imagery"`}],required:!1},description:"`page` (default): soft fill on the page, a card or a sheet. `imagery`:\ndark glass with a hairline, for a crest over a cover or a photo."},{key:`className`,value:{name:`string`,required:!1},description:`Layout only (position, margin, transitions of opacity in a picker).`}]}},{name:`union`,raw:`"size" | "surface" | "className"`,elements:[{name:`literal`,value:`"size"`},{name:`literal`,value:`"surface"`},{name:`literal`,value:`"className"`}]}],raw:`Omit<EntityThumbProps, "size" | "surface" | "className">`},description:`The object's picture beside the title, always 28px (D10 shape).`},label:{required:!1,tsType:{name:`string`},description:`A small line above the title ("Playing from").`},align:{required:!1,tsType:{name:`union`,raw:`"start" | "center"`,elements:[{name:`literal`,value:`"start"`},{name:`literal`,value:`"center"`}]},description:"`center` for a bar with controls on both sides (the player).",defaultValue:{value:`"start"`,computed:!1}}}}})))()}export{l as n,s as t};
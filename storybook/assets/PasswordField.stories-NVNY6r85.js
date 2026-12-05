import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{i as n,n as r,r as i,t as a}from"./passwordStrength-4L_mcxyL.js";import{r as o,t as s}from"./storyFrame-ZOgQAPjx.js";var c=t({Error:()=>d,Plain:()=>u,StrengthEmpty:()=>f,StrengthFair:()=>p,StrengthStrong:()=>m,__namedExportsOrder:()=>h,default:()=>l}),l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),r(),s(),l={title:`Project/PasswordField`,component:i,decorators:[o],args:{id:`password`,label:`Password`,value:``,visible:!1,autoComplete:`current-password`,onChange:e=>console.log(`change`,e.target.value),onToggleVisible:()=>console.log(`toggle visibility`)}},u={args:{value:`secret-pass`}},d={args:{value:`secret-pass`,error:`That’s not your current password. Try again.`}},f={args:{label:`New password`,autoComplete:`new-password`,strength:a(``)}},p={args:{label:`New password`,autoComplete:`new-password`,value:`Stadium`,visible:!0,strength:a(`Stadium`)}},m={args:{label:`New password`,autoComplete:`new-password`,value:`Stadium2026!`,visible:!0,strength:a(`Stadium2026!`)}},h=[`Plain`,`Error`,`StrengthEmpty`,`StrengthFair`,`StrengthStrong`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    value: "secret-pass"
  }
}`,...u.parameters?.docs?.source},description:{story:`Sign in, current password: no meter.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    value: "secret-pass",
    error: "That’s not your current password. Try again."
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: "New password",
    autoComplete: "new-password",
    strength: getPasswordStrength("")
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: "New password",
    autoComplete: "new-password",
    value: "Stadium",
    visible: true,
    strength: getPasswordStrength("Stadium")
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "New password",
    autoComplete: "new-password",
    value: "Stadium2026!",
    visible: true,
    strength: getPasswordStrength("Stadium2026!")
  }
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,c as t};
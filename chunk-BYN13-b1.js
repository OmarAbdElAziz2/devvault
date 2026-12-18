import{u as B,d as A,b as O,r as i,j as s,S as u,k as R,i as F,B as L,I as f,n as M}from"./app-DupknNsf.js";import{P as o,L as l}from"./chunk-B8fg2UEv.js";function G(){const{lang:h}=B(),y=A(),{s:d,saveDesignSystem:v,removeDesignSystem:N}=O(),[a,g]=i.useState({primary:"#7C3AED",secondary:"#0EA5E9",accent:"#22D3EE",bg:"#0A0616",surface:"#120D22",text:"#F4F0FF",muted:"#B4ADD0",border:"#2A2140"}),[t,S]=i.useState(14),[r,$]=i.useState(16),[x,z]=i.useState(1.25),[m,k]=i.useState(4),[j,C]=i.useState("css"),p=i.useMemo(()=>{const e=[];let n=r;for(const c of["xs","sm","base","lg","xl","2xl","3xl"])c==="base"?e.push({name:c,size:r}):["xs","sm"].includes(c)?(n=n/x,e.unshift({name:c,size:Math.round(n*10)/10})):(n=n*x,e.push({name:c,size:Math.round(n*10)/10}));return e},[r,x]),w=`:root {
${Object.entries(a).map(([e,n])=>`  --color-${e}: ${n};`).join(`
`)}

${p.map(e=>`  --text-${e.name}: ${e.size}px;`).join(`
`)}

${[1,2,3,4,6,8,12,16].map(e=>`  --space-${e}: ${e*m}px;`).join(`
`)}

  --radius: ${t}px;
  --radius-sm: ${Math.round(t/2)}px;
  --radius-lg: ${t*2}px;
}`,D=`// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
${Object.entries(a).map(([e,n])=>`        ${e}: '${n}',`).join(`
`)}
      },
      borderRadius: { DEFAULT: '${t}px', sm: '${Math.round(t/2)}px', lg: '${t*2}px' },
      fontSize: {
${p.map(e=>`        ${e.name}: '${e.size}px',`).join(`
`)}
      },
      spacing: {
${[1,2,3,4,6,8,12,16].map(e=>`        ${e}: '${e*m}px',`).join(`
`)}
      },
    },
  },
};`,E=JSON.stringify({color:a,radius:{base:t,sm:t/2,lg:t*2},fontSize:Object.fromEntries(p.map(e=>[e.name,`${e.size}px`])),spacing:Object.fromEntries([1,2,3,4,6,8,12,16].map(e=>[e,`${e*m}px`]))},null,2),b=j==="css"?w:j==="tailwind"?D:E,T=e=>s.jsxs("div",{children:[s.jsx(l,{children:e}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("input",{type:"color",value:a[e],onChange:n=>g({...a,[e]:n.target.value}),className:"w-9 h-9 rounded-lg bg-transparent border border-[color:var(--line)]"}),s.jsx("input",{value:a[e],onChange:n=>g({...a,[e]:n.target.value}),className:"input font-mono !text-[11.5px] !py-1.5"})]})]},e);return s.jsx("div",{className:"space-y-3",children:s.jsxs("div",{className:"grid grid-cols-1 xl:grid-cols-[340px_1fr] gap-4 items-start",children:[s.jsxs("div",{className:"space-y-3",children:[s.jsx(o,{children:s.jsx("div",{className:"grid grid-cols-2 gap-2.5",children:Object.keys(a).map(T)})}),s.jsx(o,{children:s.jsxs("div",{className:"space-y-3",children:[s.jsxs("div",{children:[s.jsx(l,{children:"Base radius"}),s.jsx(u,{value:t,min:0,max:28,onChange:S,suffix:"px"})]}),s.jsxs("div",{children:[s.jsx(l,{children:"Base font size"}),s.jsx(u,{value:r,min:12,max:20,onChange:$,suffix:"px"})]}),s.jsxs("div",{children:[s.jsx(l,{children:"Type scale"}),s.jsx(u,{value:x,min:1.1,max:1.5,step:.05,onChange:z})]}),s.jsxs("div",{children:[s.jsx(l,{children:"Spacing unit"}),s.jsx(u,{value:m,min:2,max:8,onChange:k,suffix:"px"})]})]})})]}),s.jsxs("div",{className:"space-y-3",children:[s.jsxs(o,{children:[s.jsx("span",{className:"label block mb-2",children:"Live preview"}),s.jsxs("div",{className:"rounded-xl p-5 border",style:{background:a.bg,borderColor:a.border,color:a.text,fontFamily:"inherit"},children:[s.jsxs("div",{className:"flex items-center gap-2 mb-4",children:[s.jsx("span",{className:"w-7 h-7 rounded-lg",style:{background:`linear-gradient(135deg, ${a.primary}, ${a.accent})`}}),s.jsx("span",{className:"text-[13px] font-semibold",children:"Your product"}),s.jsx("span",{className:"ms-auto text-[10px] px-2 py-1 rounded-full",style:{background:a.surface,color:a.muted},children:"v1.0"})]}),s.jsx("h3",{style:{fontSize:p.find(e=>e.name==="2xl")?.size,fontWeight:700,letterSpacing:"-0.02em",margin:0},children:"Design tokens, generated."}),s.jsx("p",{style:{color:a.muted,fontSize:r,marginTop:8},children:"Body copy at the base size, using the muted colour from your palette."}),s.jsxs("div",{className:"flex gap-2 mt-4",children:[s.jsx("button",{className:"px-3 h-9 text-[12px] font-semibold text-white",style:{background:a.primary,borderRadius:t},children:"Primary"}),s.jsx("button",{className:"px-3 h-9 text-[12px] font-semibold",style:{background:a.surface,color:a.text,borderRadius:t,border:`1px solid ${a.border}`},children:"Secondary"}),s.jsx("button",{className:"px-3 h-9 text-[12px] font-semibold",style:{background:"transparent",color:a.accent,borderRadius:t},children:"Ghost"})]}),s.jsx("div",{className:"mt-4 p-3 text-[11.5px]",style:{background:a.surface,border:`1px solid ${a.border}`,borderRadius:t,color:a.muted},children:"A card surface, with the border and radius from the system."}),s.jsx("div",{className:"flex gap-1.5 mt-3",children:[a.primary,a.secondary,a.accent,a.surface,a.muted].map(e=>s.jsx("span",{className:"h-6 flex-1 rounded",style:{background:e}},e))})]})]}),s.jsxs(o,{children:[s.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-2",children:[s.jsx(R,{value:j,onChange:C,tabs:[{id:"css",label:"CSS variables"},{id:"tailwind",label:"Tailwind"},{id:"tokens",label:"Tokens JSON"}]}),s.jsxs("div",{className:"ms-auto flex gap-1.5",children:[s.jsx(F,{text:b}),s.jsxs(L,{size:"sm",onClick:()=>{v(`System ${d.designSystems.length+1}`,{...a,radius:String(t),base:String(r)}),y(h==="en"?"Design system saved locally":"تم حفظ النظام محليًا")},children:[s.jsx(f,{name:"Plus",size:12})," ",h==="en"?"Save":"حفظ"]})]})]}),s.jsx("pre",{className:"code max-h-[260px]",children:b})]}),d.designSystems.length>0&&s.jsxs(o,{children:[s.jsxs(l,{children:["Saved systems (",M(d.designSystems.length),")"]}),s.jsx("div",{className:"space-y-1.5",children:d.designSystems.map(e=>s.jsxs("div",{className:"flex items-center gap-2 text-[12px]",children:[s.jsx("div",{className:"flex gap-1",children:["primary","secondary","accent","bg"].map(n=>s.jsx("span",{className:"w-4 h-4 rounded",style:{background:e.tokens[n]}},n))}),s.jsx("span",{className:"flex-1",children:e.name}),s.jsx("button",{className:"btn btn-ghost btn-sm",onClick:()=>g(e.tokens),children:h==="en"?"Load":"تحميل"}),s.jsx("button",{className:"btn btn-ghost btn-sm",onClick:()=>N(e.id),children:s.jsx(f,{name:"Trash2",size:11})})]},e.id))})]})]})]})})}export{G as DesignSystemGen};

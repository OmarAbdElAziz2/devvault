import{j as e,R as b,u as U,d as G,r as w,n as E,I,i as $,k as _,B as Q}from"./app-B215T2Do.js";const X="inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0A0616] disabled:opacity-45 disabled:pointer-events-none select-none",Y={primary:"bg-violet-600 text-white hover:bg-violet-500 active:bg-violet-700 shadow-sm",secondary:"bg-violet-50 text-violet-700 hover:bg-violet-100 active:bg-violet-200 dark:bg-violet-500/15 dark:text-violet-200 dark:hover:bg-violet-500/25",outline:"border border-slate-300 text-slate-700 hover:bg-slate-50 active:bg-slate-100 dark:border-white/20 dark:text-slate-100 dark:hover:bg-white/5",ghost:"text-slate-600 hover:bg-slate-100 active:bg-slate-200 dark:text-slate-300 dark:hover:bg-white/5",danger:"bg-rose-600 text-white hover:bg-rose-500 active:bg-rose-700"},Z={sm:"h-8 px-3 text-[12px]",md:"h-10 px-4 text-[13px]",lg:"h-12 px-6 text-[14px]"};function h({variant:t="primary",size:a="md",loading:l=!1,disabled:r=!1,full:i=!1,icon:o,children:n,onClick:d}){return e.jsxs("button",{type:"button",onClick:d,disabled:r||l,"aria-busy":l,className:`${X} ${Y[t]} ${Z[a]} ${i?"w-full":""}`,children:[l?e.jsxs("svg",{className:"animate-spin",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9",stroke:"currentColor",strokeOpacity:"0.25",strokeWidth:"3"}),e.jsx("path",{d:"M21 12a9 9 0 0 0-9-9",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round"})]}):o,n]})}function ee(){return e.jsxs("div",{className:"space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx(h,{children:"Primary"}),e.jsx(h,{variant:"secondary",children:"Secondary"}),e.jsx(h,{variant:"outline",children:"Outline"}),e.jsx(h,{variant:"ghost",children:"Ghost"}),e.jsx(h,{variant:"danger",children:"Delete"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx(h,{size:"sm",children:"Small"}),e.jsx(h,{size:"md",children:"Medium"}),e.jsx(h,{size:"lg",children:"Large"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[e.jsx(h,{loading:!0,children:"Loading"}),e.jsx(h,{disabled:!0,children:"Disabled"}),e.jsx(h,{variant:"outline",icon:e.jsx("span",{"aria-hidden":"true",children:"＋"}),children:"With icon"})]}),e.jsx("div",{className:"max-w-xs",children:e.jsx(h,{full:!0,children:"Full width"})})]})}const te=`import React from 'react';

type Props = {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  full?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
};

const base =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ' +
  'focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0A0616] ' +
  'disabled:opacity-45 disabled:pointer-events-none select-none';

const variants = {
  primary: 'bg-violet-600 text-white hover:bg-violet-500 active:bg-violet-700 shadow-sm',
  secondary: 'bg-violet-50 text-violet-700 hover:bg-violet-100 active:bg-violet-200 dark:bg-violet-500/15 dark:text-violet-200 dark:hover:bg-violet-500/25',
  outline: 'border border-slate-300 text-slate-700 hover:bg-slate-50 active:bg-slate-100 dark:border-white/20 dark:text-slate-100 dark:hover:bg-white/5',
  ghost: 'text-slate-600 hover:bg-slate-100 active:bg-slate-200 dark:text-slate-300 dark:hover:bg-white/5',
  danger: 'bg-rose-600 text-white hover:bg-rose-500 active:bg-rose-700',
};

const sizes = {
  sm: 'h-8 px-3 text-[12px]',
  md: 'h-10 px-4 text-[13px]',
  lg: 'h-12 px-6 text-[14px]',
};

export default function Button({ variant = 'primary', size = 'md', loading = false, disabled = false, full = false, icon, children, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      className={\`\${base} \${variants[variant]} \${sizes[size]} \${full ? 'w-full' : ''}\`}
    >
      {loading ? (
        <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      ) : icon}
      {children}
    </button>
  );
}

export function Demo() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Delete</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <Button loading>Loading</Button>
        <Button disabled>Disabled</Button>
        <Button variant="outline" icon={<span aria-hidden="true">＋</span>}>With icon</Button>
      </div>
      <div className="max-w-xs"><Button full>Full width</Button></div>
    </div>
  );
}
`,ae={neutral:"bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200",violet:"bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-200",success:"bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200",warning:"bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200",danger:"bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200",info:"bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-200"},se={neutral:"bg-slate-500",violet:"bg-violet-500",success:"bg-emerald-500",warning:"bg-amber-500",danger:"bg-rose-500",info:"bg-sky-500"};function g({tone:t="neutral",size:a="md",dot:l=!1,children:r}){return e.jsxs("span",{className:`inline-flex items-center gap-1.5 rounded-full font-semibold ${ae[t]} ${a==="sm"?"h-5 px-2 text-[10px]":"h-6 px-2.5 text-[11px]"}`,children:[l&&e.jsx("span",{className:`h-1.5 w-1.5 rounded-full ${se[t]}`,"aria-hidden":"true"}),r]})}function re(){return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx(g,{children:"Neutral"}),e.jsx(g,{tone:"violet",children:"Violet"}),e.jsx(g,{tone:"success",children:"Shipped"}),e.jsx(g,{tone:"warning",children:"Review"}),e.jsx(g,{tone:"danger",children:"Failed"}),e.jsx(g,{tone:"info",children:"Info"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx(g,{size:"sm",tone:"success",dot:!0,children:"Live"}),e.jsx(g,{size:"sm",tone:"warning",dot:!0,children:"Pending"}),e.jsx(g,{size:"sm",tone:"danger",dot:!0,children:"Offline"}),e.jsx(g,{size:"sm",tone:"neutral",children:"v1.0.3"})]})]})}const le=`import React from 'react';

type Props = {
  tone?: 'neutral' | 'violet' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md';
  dot?: boolean;
  children: React.ReactNode;
};

const tones = {
  neutral: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200',
  violet: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-200',
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200',
  warning: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200',
  danger: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200',
  info: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-200',
};

const dots = {
  neutral: 'bg-slate-500', violet: 'bg-violet-500', success: 'bg-emerald-500',
  warning: 'bg-amber-500', danger: 'bg-rose-500', info: 'bg-sky-500',
};

export default function Badge({ tone = 'neutral', size = 'md', dot = false, children }: Props) {
  return (
    <span className={\`inline-flex items-center gap-1.5 rounded-full font-semibold \${tones[tone]} \${size === 'sm' ? 'h-5 px-2 text-[10px]' : 'h-6 px-2.5 text-[11px]'}\`}>
      {dot && <span className={\`h-1.5 w-1.5 rounded-full \${dots[tone]}\`} aria-hidden="true" />}
      {children}
    </span>
  );
}

export function Demo() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Badge>Neutral</Badge>
        <Badge tone="violet">Violet</Badge>
        <Badge tone="success">Shipped</Badge>
        <Badge tone="warning">Review</Badge>
        <Badge tone="danger">Failed</Badge>
        <Badge tone="info">Info</Badge>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge size="sm" tone="success" dot>Live</Badge>
        <Badge size="sm" tone="warning" dot>Pending</Badge>
        <Badge size="sm" tone="danger" dot>Offline</Badge>
        <Badge size="sm" tone="neutral">v1.0.3</Badge>
      </div>
    </div>
  );
}
`,ie={sm:"h-8 text-[12px]",md:"h-10 text-[13px]",lg:"h-12 text-[14px]"};function f({label:t,placeholder:a,value:l,onChange:r,size:i="md",error:o,hint:n,disabled:d,required:p,type:x="text",icon:m}){const c=b.useId();return e.jsxs("div",{className:"w-full",children:[t&&e.jsxs("label",{htmlFor:c,className:"mb-1.5 block text-[12px] font-semibold text-slate-700 dark:text-slate-200",children:[t,p&&e.jsx("span",{className:"ms-0.5 text-rose-500",children:"*"})]}),e.jsxs("div",{className:"relative",children:[m&&e.jsx("span",{className:"pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400",children:m}),e.jsx("input",{id:c,type:x,value:l,disabled:d,placeholder:a,onChange:u=>r?.(u.target.value),"aria-invalid":!!o,"aria-describedby":o||n?`${c}-msg`:void 0,className:`w-full rounded-xl border bg-white text-slate-900 placeholder:text-slate-400 transition
            dark:bg-[#0D0919] dark:text-slate-100 dark:placeholder:text-slate-500
            focus:outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500
            disabled:opacity-50 disabled:cursor-not-allowed
            ${m?"ps-9":"ps-3"} pe-3 ${ie[i]}
            ${o?"border-rose-500 dark:border-rose-500":"border-slate-300 dark:border-white/15"}`})]}),(o||n)&&e.jsx("p",{id:`${c}-msg`,className:`mt-1.5 text-[11.5px] ${o?"text-rose-600 dark:text-rose-400":"text-slate-500 dark:text-slate-400"}`,children:o||n})]})}function oe(){const[t,a]=b.useState("");return e.jsxs("div",{className:"grid max-w-md gap-4",children:[e.jsx(f,{label:"Email",placeholder:"you@example.com",value:t,onChange:a,required:!0,hint:"We never send mail from this demo."}),e.jsx(f,{label:"With error",placeholder:"devvault",error:"That username is taken."}),e.jsx(f,{label:"Disabled",placeholder:"Read only",disabled:!0}),e.jsx(f,{label:"Search",placeholder:"Search icons…",icon:e.jsx("span",{"aria-hidden":"true",children:"⌕"})}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx(f,{size:"sm",placeholder:"Small"}),e.jsx(f,{size:"lg",placeholder:"Large"})]})]})}const ne=`import React from 'react';

type Props = {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (v: string) => void;
  size?: 'sm' | 'md' | 'lg';
  error?: string;
  hint?: string;
  disabled?: boolean;
  required?: boolean;
  type?: string;
  icon?: React.ReactNode;
};

const sizes = { sm: 'h-8 text-[12px]', md: 'h-10 text-[13px]', lg: 'h-12 text-[14px]' };

export default function Input({ label, placeholder, value, onChange, size = 'md', error, hint, disabled, required, type = 'text', icon }: Props) {
  const id = React.useId();
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[12px] font-semibold text-slate-700 dark:text-slate-200">
          {label}{required && <span className="ms-0.5 text-rose-500">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>}
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error || hint ? \`\${id}-msg\` : undefined}
          className={\`w-full rounded-xl border bg-white text-slate-900 placeholder:text-slate-400 transition
            dark:bg-[#0D0919] dark:text-slate-100 dark:placeholder:text-slate-500
            focus:outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500
            disabled:opacity-50 disabled:cursor-not-allowed
            \${icon ? 'ps-9' : 'ps-3'} pe-3 \${sizes[size]}
            \${error ? 'border-rose-500 dark:border-rose-500' : 'border-slate-300 dark:border-white/15'}\`}
        />
      </div>
      {(error || hint) && (
        <p id={\`\${id}-msg\`} className={\`mt-1.5 text-[11.5px] \${error ? 'text-rose-600 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'}\`}>
          {error || hint}
        </p>
      )}
    </div>
  );
}

export function Demo() {
  const [v, setV] = React.useState('');
  return (
    <div className="grid max-w-md gap-4">
      <Input label="Email" placeholder="you@example.com" value={v} onChange={setV} required hint="We never send mail from this demo." />
      <Input label="With error" placeholder="devvault" error="That username is taken." />
      <Input label="Disabled" placeholder="Read only" disabled />
      <Input label="Search" placeholder="Search icons…" icon={<span aria-hidden="true">⌕</span>} />
      <div className="flex gap-3">
        <Input size="sm" placeholder="Small" />
        <Input size="lg" placeholder="Large" />
      </div>
    </div>
  );
}
`,de={sm:"h-8 text-[12px]",md:"h-10 text-[13px]",lg:"h-12 text-[14px]"};function D({label:t,options:a,value:l,onChange:r,size:i="md",disabled:o,error:n}){const d=b.useId();return e.jsxs("div",{className:"w-full",children:[t&&e.jsx("label",{htmlFor:d,className:"mb-1.5 block text-[12px] font-semibold text-slate-700 dark:text-slate-200",children:t}),e.jsxs("div",{className:"relative",children:[e.jsx("select",{id:d,value:l,disabled:o,onChange:p=>r?.(p.target.value),className:`w-full appearance-none rounded-xl border bg-white pe-9 ps-3 text-slate-900 transition
            dark:bg-[#0D0919] dark:text-slate-100
            focus:outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500
            disabled:opacity-50 disabled:cursor-not-allowed
            ${de[i]} ${n?"border-rose-500":"border-slate-300 dark:border-white/15"}`,children:a.map(p=>e.jsx("option",{value:p.value,children:p.label},p.value))}),e.jsx("span",{className:"pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-slate-400","aria-hidden":"true",children:"▾"})]}),n&&e.jsx("p",{className:"mt-1.5 text-[11.5px] text-rose-600 dark:text-rose-400",children:n})]})}function ce(){const[t,a]=b.useState("react");return e.jsxs("div",{className:"grid max-w-sm gap-4",children:[e.jsx(D,{label:"Framework",value:t,onChange:a,options:[{value:"react",label:"React"},{value:"vue",label:"Vue"},{value:"svelte",label:"Svelte"},{value:"solid",label:"Solid"}]}),e.jsx(D,{label:"Disabled",disabled:!0,value:"next",options:[{value:"next",label:"Next.js"}]}),e.jsx(D,{label:"With error",error:"Pick a valid region.",value:"eu",options:[{value:"eu",label:"Europe"}]}),e.jsx(D,{size:"sm",value:"1",options:[{value:"1",label:"Small size"}]})]})}const pe=`import React from 'react';

type Option = { value: string; label: string };
type Props = {
  label?: string;
  options: Option[];
  value?: string;
  onChange?: (v: string) => void;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  error?: string;
};

const sizes = { sm: 'h-8 text-[12px]', md: 'h-10 text-[13px]', lg: 'h-12 text-[14px]' };

export default function Select({ label, options, value, onChange, size = 'md', disabled, error }: Props) {
  const id = React.useId();
  return (
    <div className="w-full">
      {label && <label htmlFor={id} className="mb-1.5 block text-[12px] font-semibold text-slate-700 dark:text-slate-200">{label}</label>}
      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.value)}
          className={\`w-full appearance-none rounded-xl border bg-white pe-9 ps-3 text-slate-900 transition
            dark:bg-[#0D0919] dark:text-slate-100
            focus:outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500
            disabled:opacity-50 disabled:cursor-not-allowed
            \${sizes[size]} \${error ? 'border-rose-500' : 'border-slate-300 dark:border-white/15'}\`}
        >
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">▾</span>
      </div>
      {error && <p className="mt-1.5 text-[11.5px] text-rose-600 dark:text-rose-400">{error}</p>}
    </div>
  );
}

export function Demo() {
  const [v, setV] = React.useState('react');
  return (
    <div className="grid max-w-sm gap-4">
      <Select label="Framework" value={v} onChange={setV} options={[
        { value: 'react', label: 'React' }, { value: 'vue', label: 'Vue' }, { value: 'svelte', label: 'Svelte' }, { value: 'solid', label: 'Solid' },
      ]} />
      <Select label="Disabled" disabled value="next" options={[{ value: 'next', label: 'Next.js' }]} />
      <Select label="With error" error="Pick a valid region." value="eu" options={[{ value: 'eu', label: 'Europe' }]} />
      <Select size="sm" value="1" options={[{ value: '1', label: 'Small size' }]} />
    </div>
  );
}
`;function N({checked:t=!1,onChange:a,label:l,description:r,disabled:i,size:o="md"}){const n=b.useId(),d=o==="sm"?"w-8 h-[18px]":"w-11 h-6",p=o==="sm"?"w-3.5 h-3.5":"w-5 h-5";return e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("button",{id:n,type:"button",role:"switch","aria-checked":t,"aria-labelledby":l?`${n}-l`:void 0,disabled:i,onClick:()=>a?.(!t),className:`relative shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0A0616] disabled:opacity-45 disabled:cursor-not-allowed ${d} ${t?"bg-violet-600":"bg-slate-300 dark:bg-white/15"}`,children:e.jsx("span",{className:`absolute top-1/2 -translate-y-1/2 rounded-full bg-white shadow transition-all ${p} ${t?"start-[calc(100%-2px)] -translate-x-full rtl:translate-x-full":"start-0.5"}`})}),(l||r)&&e.jsxs("span",{className:"min-w-0",children:[l&&e.jsx("label",{id:`${n}-l`,htmlFor:n,className:"block cursor-pointer text-[13px] font-medium text-slate-800 dark:text-slate-100",children:l}),r&&e.jsx("span",{className:"block text-[11.5px] text-slate-500 dark:text-slate-400",children:r})]})]})}function xe(){const[t,a]=b.useState(!0),[l,r]=b.useState(!1),[i,o]=b.useState(!1);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(N,{checked:t,onChange:a,label:"Run locally",description:"Files never leave this device."}),e.jsx(N,{checked:l,onChange:r,label:"Email notifications"}),e.jsx(N,{checked:i,onChange:o,size:"sm",label:"Small switch"}),e.jsx(N,{checked:!0,disabled:!0,label:"Disabled on"}),e.jsx(N,{checked:!1,disabled:!0,label:"Disabled off"})]})}const me=`import React from 'react';

type Props = {
  checked?: boolean;
  onChange?: (v: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
};

export default function Switch({ checked = false, onChange, label, description, disabled, size = 'md' }: Props) {
  const id = React.useId();
  const w = size === 'sm' ? 'w-8 h-[18px]' : 'w-11 h-6';
  const k = size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5';
  return (
    <div className="flex items-start gap-3">
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={label ? \`\${id}-l\` : undefined}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={\`relative shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0A0616] disabled:opacity-45 disabled:cursor-not-allowed \${w} \${checked ? 'bg-violet-600' : 'bg-slate-300 dark:bg-white/15'}\`}
      >
        <span className={\`absolute top-1/2 -translate-y-1/2 rounded-full bg-white shadow transition-all \${k} \${checked ? 'start-[calc(100%-2px)] -translate-x-full rtl:translate-x-full' : 'start-0.5'}\`} />
      </button>
      {(label || description) && (
        <span className="min-w-0">
          {label && <label id={\`\${id}-l\`} htmlFor={id} className="block cursor-pointer text-[13px] font-medium text-slate-800 dark:text-slate-100">{label}</label>}
          {description && <span className="block text-[11.5px] text-slate-500 dark:text-slate-400">{description}</span>}
        </span>
      )}
    </div>
  );
}

export function Demo() {
  const [a, setA] = React.useState(true);
  const [b, setB] = React.useState(false);
  const [c, setC] = React.useState(false);
  return (
    <div className="space-y-4">
      <Switch checked={a} onChange={setA} label="Run locally" description="Files never leave this device." />
      <Switch checked={b} onChange={setB} label="Email notifications" />
      <Switch checked={c} onChange={setC} size="sm" label="Small switch" />
      <Switch checked disabled label="Disabled on" />
      <Switch checked={false} disabled label="Disabled off" />
    </div>
  );
}
`,be={info:"border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-100",success:"border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100",warning:"border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100",danger:"border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100"},ue={info:"i",success:"✓",warning:"!",danger:"×"};function R({tone:t="info",title:a,children:l,dismissible:r=!1,action:i}){const[o,n]=b.useState(!0);return o?e.jsxs("div",{role:"alert",className:`flex items-start gap-3 rounded-xl border p-3.5 ${be[t]}`,children:[e.jsx("span",{className:"mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-current/15 text-[11px] font-bold","aria-hidden":"true",children:ue[t]}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("p",{className:"text-[13px] font-semibold",children:a}),l&&e.jsx("div",{className:"mt-0.5 text-[12px] opacity-85",children:l}),i&&e.jsx("div",{className:"mt-2",children:i})]}),r&&e.jsx("button",{type:"button",onClick:()=>n(!1),"aria-label":"Dismiss",className:"shrink-0 rounded-md p-1 opacity-60 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current",children:"×"})]}):null}function he(){return e.jsxs("div",{className:"space-y-3",children:[e.jsx(R,{tone:"info",title:"Everything runs locally",dismissible:!0,children:"No file you open here is uploaded anywhere."}),e.jsx(R,{tone:"success",title:"Build finished in 7.2s",children:"3 files changed, 0 errors."}),e.jsx(R,{tone:"warning",title:"Model download required",action:e.jsx("button",{className:"rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white",children:"Download 42 MB"}),children:"The background remover needs a one-time model download."}),e.jsx(R,{tone:"danger",title:"That file could not be read",dismissible:!0,children:"It may be encrypted or not a valid PDF."})]})}const ge=`import React from 'react';

type Props = {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title: string;
  children?: React.ReactNode;
  dismissible?: boolean;
  action?: React.ReactNode;
};

const styles = {
  info: 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-100',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100',
  warning: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100',
  danger: 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100',
};

const icons = { info: 'i', success: '✓', warning: '!', danger: '×' };

export default function Alert({ tone = 'info', title, children, dismissible = false, action }: Props) {
  const [open, setOpen] = React.useState(true);
  if (!open) return null;
  return (
    <div role="alert" className={\`flex items-start gap-3 rounded-xl border p-3.5 \${styles[tone]}\`}>
      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-current/15 text-[11px] font-bold" aria-hidden="true">{icons[tone]}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold">{title}</p>
        {children && <div className="mt-0.5 text-[12px] opacity-85">{children}</div>}
        {action && <div className="mt-2">{action}</div>}
      </div>
      {dismissible && (
        <button type="button" onClick={() => setOpen(false)} aria-label="Dismiss" className="shrink-0 rounded-md p-1 opacity-60 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current">
          ×
        </button>
      )}
    </div>
  );
}

export function Demo() {
  return (
    <div className="space-y-3">
      <Alert tone="info" title="Everything runs locally" dismissible>No file you open here is uploaded anywhere.</Alert>
      <Alert tone="success" title="Build finished in 7.2s">3 files changed, 0 errors.</Alert>
      <Alert tone="warning" title="Model download required" action={<button className="rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white">Download 42 MB</button>}>
        The background remover needs a one-time model download.
      </Alert>
      <Alert tone="danger" title="That file could not be read" dismissible>It may be encrypted or not a valid PDF.</Alert>
    </div>
  );
}
`;function B({title:t,description:a,media:l,footer:r,interactive:i=!1,children:o}){return e.jsxs("div",{className:`overflow-hidden rounded-2xl border border-slate-200 bg-white transition dark:border-white/10 dark:bg-[#100B1E] ${i?"hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg focus-within:ring-2 focus-within:ring-violet-500 dark:hover:border-violet-500/40":""}`,children:[l&&e.jsx("div",{className:"aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-white/5",children:l}),e.jsxs("div",{className:"p-4",children:[t&&e.jsx("h3",{className:"text-[14px] font-semibold text-slate-900 dark:text-slate-50",children:t}),a&&e.jsx("p",{className:"mt-1 text-[12.5px] leading-relaxed text-slate-600 dark:text-slate-300",children:a}),o]}),r&&e.jsx("div",{className:"border-t border-slate-200 px-4 py-3 dark:border-white/10",children:r})]})}function ve(){return e.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[e.jsx(B,{title:"JSON Formatter",description:"Format, validate and minify with exact error positions.",footer:e.jsxs("div",{className:"flex items-center justify-between text-[11.5px]",children:[e.jsx("span",{className:"text-slate-500 dark:text-slate-400",children:"Developer tools"}),e.jsx("a",{href:"#/tool/json-formatter",className:"font-semibold text-violet-600 hover:underline dark:text-violet-300",children:"Open →"})]})}),e.jsx(B,{interactive:!0,title:"Image Compressor",description:"JPEG, WebP and PNG with a real before/after size.",media:e.jsx("div",{className:"grid h-full place-items-center bg-gradient-to-br from-violet-500/30 to-cyan-400/20 text-[11px] font-semibold text-violet-700 dark:text-violet-200",children:"preview area"}),footer:e.jsxs("div",{className:"flex gap-2",children:[e.jsx("span",{className:"rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200",children:"local"}),e.jsx("span",{className:"rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300",children:"batch"})]})}),e.jsx("div",{className:"sm:col-span-2",children:e.jsxs(B,{title:"With body content",children:[e.jsx("p",{className:"mt-2 text-[12.5px] text-slate-600 dark:text-slate-300",children:"Cards can hold arbitrary children when the built-in slots are not enough."}),e.jsxs("div",{className:"mt-3 flex gap-2",children:[e.jsx("button",{className:"rounded-lg bg-violet-600 px-3 py-1.5 text-[12px] font-semibold text-white",children:"Save"}),e.jsx("button",{className:"rounded-lg border border-slate-300 px-3 py-1.5 text-[12px] font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200",children:"Cancel"})]})]})})]})}const fe=`import React from 'react';

type Props = {
  title?: string;
  description?: string;
  media?: React.ReactNode;
  footer?: React.ReactNode;
  interactive?: boolean;
  children?: React.ReactNode;
};

export default function Card({ title, description, media, footer, interactive = false, children }: Props) {
  return (
    <div className={\`overflow-hidden rounded-2xl border border-slate-200 bg-white transition dark:border-white/10 dark:bg-[#100B1E] \${interactive ? 'hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg focus-within:ring-2 focus-within:ring-violet-500 dark:hover:border-violet-500/40' : ''}\`}>
      {media && <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-white/5">{media}</div>}
      <div className="p-4">
        {title && <h3 className="text-[14px] font-semibold text-slate-900 dark:text-slate-50">{title}</h3>}
        {description && <p className="mt-1 text-[12.5px] leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>}
        {children}
      </div>
      {footer && <div className="border-t border-slate-200 px-4 py-3 dark:border-white/10">{footer}</div>}
    </div>
  );
}

export function Demo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card title="JSON Formatter" description="Format, validate and minify with exact error positions."
        footer={<div className="flex items-center justify-between text-[11.5px]"><span className="text-slate-500 dark:text-slate-400">Developer tools</span><a href="#/tool/json-formatter" className="font-semibold text-violet-600 hover:underline dark:text-violet-300">Open →</a></div>} />
      <Card interactive title="Image Compressor" description="JPEG, WebP and PNG with a real before/after size."
        media={<div className="grid h-full place-items-center bg-gradient-to-br from-violet-500/30 to-cyan-400/20 text-[11px] font-semibold text-violet-700 dark:text-violet-200">preview area</div>}
        footer={<div className="flex gap-2"><span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200">local</span><span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">batch</span></div>} />
      <div className="sm:col-span-2">
        <Card title="With body content">
          <p className="mt-2 text-[12.5px] text-slate-600 dark:text-slate-300">Cards can hold arbitrary children when the built-in slots are not enough.</p>
          <div className="mt-3 flex gap-2"><button className="rounded-lg bg-violet-600 px-3 py-1.5 text-[12px] font-semibold text-white">Save</button><button className="rounded-lg border border-slate-300 px-3 py-1.5 text-[12px] font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200">Cancel</button></div>
        </Card>
      </div>
    </div>
  );
}
`;function A({label:t,value:a,delta:l,hint:r,spark:i}){const o=l?.direction==="up",n=i?Math.max(...i):1;return e.jsxs("div",{className:"rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#100B1E]",children:[e.jsx("p",{className:"text-[11.5px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400",children:t}),e.jsxs("div",{className:"mt-1.5 flex items-end gap-2",children:[e.jsx("span",{className:"text-[26px] font-bold leading-none tracking-tight text-slate-900 dark:text-white",children:a}),l&&e.jsxs("span",{className:`mb-0.5 inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold ${o?"bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300":"bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"}`,children:[o?"↑":"↓"," ",l.value]})]}),r&&e.jsx("p",{className:"mt-1 text-[11px] text-slate-500 dark:text-slate-400",children:r}),i&&e.jsx("div",{className:"mt-3 flex h-8 items-end gap-0.5","aria-hidden":"true",children:i.map((d,p)=>e.jsx("span",{className:"flex-1 rounded-sm bg-violet-500/70 dark:bg-violet-400/70",style:{height:`${Math.max(8,d/n*100)}%`}},p))})]})}function ke(){return e.jsxs("div",{className:"grid gap-3 sm:grid-cols-3",children:[e.jsx(A,{label:"Tools run",value:"12,480",delta:{value:"8.1%",direction:"up"},hint:"Last 30 days",spark:[4,8,6,12,9,15,18,14,20]}),e.jsx(A,{label:"Bundle size",value:"407 KB",delta:{value:"12%",direction:"down"},hint:"Gzipped, single file",spark:[18,16,17,12,10,11,9]}),e.jsx(A,{label:"Icons indexed",value:"47,618",hint:"9 open-licensed sets"})]})}const we=`import React from 'react';

type Props = {
  label: string;
  value: string;
  delta?: { value: string; direction: 'up' | 'down' };
  hint?: string;
  spark?: number[];
};

export default function Stat({ label, value, delta, hint, spark }: Props) {
  const up = delta?.direction === 'up';
  const max = spark ? Math.max(...spark) : 1;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#100B1E]">
      <p className="text-[11.5px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
      <div className="mt-1.5 flex items-end gap-2">
        <span className="text-[26px] font-bold leading-none tracking-tight text-slate-900 dark:text-white">{value}</span>
        {delta && (
          <span className={\`mb-0.5 inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold \${up ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'}\`}>
            {up ? '↑' : '↓'} {delta.value}
          </span>
        )}
      </div>
      {hint && <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{hint}</p>}
      {spark && (
        <div className="mt-3 flex h-8 items-end gap-0.5" aria-hidden="true">
          {spark.map((n, i) => (
            <span key={i} className="flex-1 rounded-sm bg-violet-500/70 dark:bg-violet-400/70" style={{ height: \`\${Math.max(8, (n / max) * 100)}%\` }} />
          ))}
        </div>
      )}
    </div>
  );
}

export function Demo() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Stat label="Tools run" value="12,480" delta={{ value: '8.1%', direction: 'up' }} hint="Last 30 days" spark={[4, 8, 6, 12, 9, 15, 18, 14, 20]} />
      <Stat label="Bundle size" value="407 KB" delta={{ value: '12%', direction: 'down' }} hint="Gzipped, single file" spark={[18, 16, 17, 12, 10, 11, 9]} />
      <Stat label="Icons indexed" value="47,618" hint="9 open-licensed sets" />
    </div>
  );
}
`,L={xs:"h-6 w-6 text-[9px]",sm:"h-8 w-8 text-[11px]",md:"h-10 w-10 text-[13px]",lg:"h-14 w-14 text-[16px]"},Ne={online:"bg-emerald-500",away:"bg-amber-500",offline:"bg-slate-400"};function y({name:t,src:a,size:l="md",status:r,ring:i=!1}){const o=t.split(" ").filter(Boolean).slice(0,2).map(n=>n[0]).join("").toUpperCase();return e.jsxs("span",{className:"relative inline-flex shrink-0",children:[a?e.jsx("img",{src:a,alt:t,className:`${L[l]} rounded-full object-cover ${i?"ring-2 ring-violet-500 ring-offset-2 ring-offset-white dark:ring-offset-[#0A0616]":""}`}):e.jsx("span",{"aria-label":t,className:`${L[l]} grid place-items-center rounded-full font-bold text-white ${i?"ring-2 ring-violet-500 ring-offset-2 ring-offset-white dark:ring-offset-[#0A0616]":""}`,style:{background:"linear-gradient(140deg,#8B5CF6,#0E7490)"},children:o}),r&&e.jsx("span",{className:`absolute bottom-0 end-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#0A0616] ${Ne[r]}`,"aria-label":r})]})}function ye(){return e.jsxs("div",{className:"space-y-5",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(y,{name:"Omar Abdelaziz",size:"xs"}),e.jsx(y,{name:"Omar Abdelaziz",size:"sm",status:"online"}),e.jsx(y,{name:"Omar Abdelaziz",status:"away"}),e.jsx(y,{name:"Layla Hassan",size:"lg",status:"online",ring:!0})]}),e.jsxs("div",{className:"flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-white/10",children:[e.jsx(y,{name:"Omar Abdelaziz"}),e.jsxs("div",{className:"min-w-0",children:[e.jsx("p",{className:"text-[13px] font-semibold text-slate-900 dark:text-white",children:"Omar Abdelaziz"}),e.jsx("p",{className:"text-[11.5px] text-slate-500 dark:text-slate-400",children:"Developer · Cairo"})]})]})]})}const je=`import React from 'react';

type Props = {
  name: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  status?: 'online' | 'away' | 'offline';
  ring?: boolean;
};

const sizes = { xs: 'h-6 w-6 text-[9px]', sm: 'h-8 w-8 text-[11px]', md: 'h-10 w-10 text-[13px]', lg: 'h-14 w-14 text-[16px]' };
const dots = { online: 'bg-emerald-500', away: 'bg-amber-500', offline: 'bg-slate-400' };

export default function Avatar({ name, src, size = 'md', status, ring = false }: Props) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  return (
    <span className="relative inline-flex shrink-0">
      {src ? (
        <img src={src} alt={name} className={\`\${sizes[size]} rounded-full object-cover \${ring ? 'ring-2 ring-violet-500 ring-offset-2 ring-offset-white dark:ring-offset-[#0A0616]' : ''}\`} />
      ) : (
        <span aria-label={name} className={\`\${sizes[size]} grid place-items-center rounded-full font-bold text-white \${ring ? 'ring-2 ring-violet-500 ring-offset-2 ring-offset-white dark:ring-offset-[#0A0616]' : ''}\`} style={{ background: 'linear-gradient(140deg,#8B5CF6,#0E7490)' }}>
          {initials}
        </span>
      )}
      {status && <span className={\`absolute bottom-0 end-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#0A0616] \${dots[status]}\`} aria-label={status} />}
    </span>
  );
}

export function Demo() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Avatar name="Omar Abdelaziz" size="xs" />
        <Avatar name="Omar Abdelaziz" size="sm" status="online" />
        <Avatar name="Omar Abdelaziz" status="away" />
        <Avatar name="Layla Hassan" size="lg" status="online" ring />
      </div>
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-white/10">
        <Avatar name="Omar Abdelaziz" />
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-slate-900 dark:text-white">Omar Abdelaziz</p>
          <p className="text-[11.5px] text-slate-500 dark:text-slate-400">Developer · Cairo</p>
        </div>
      </div>
    </div>
  );
}
`;function F({tabs:t,value:a,onChange:l,variant:r="underline"}){const[i,o]=b.useState(t[0]?.id),n=a??i,d=x=>{o(x),l?.(x)},p=x=>{const m=t.findIndex(c=>c.id===n);x.key==="ArrowRight"&&(x.preventDefault(),d(t[(m+1)%t.length].id)),x.key==="ArrowLeft"&&(x.preventDefault(),d(t[(m-1+t.length)%t.length].id))};return e.jsx("div",{role:"tablist","aria-label":"Sections",onKeyDown:p,className:r==="pill"?"inline-flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-white/5":"flex gap-1 border-b border-slate-200 dark:border-white/10",children:t.map(x=>{const m=x.id===n;return e.jsxs("button",{role:"tab","aria-selected":m,tabIndex:m?0:-1,onClick:()=>d(x.id),className:`inline-flex items-center gap-1.5 text-[12.5px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500
              ${r==="pill"?`rounded-lg px-3 py-1.5 ${m?"bg-white text-slate-900 shadow-sm dark:bg-white/15 dark:text-white":"text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`:`-mb-px border-b-2 px-3 py-2 ${m?"border-violet-600 text-violet-700 dark:border-violet-400 dark:text-violet-300":"border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"}`}`,children:[x.label,typeof x.count=="number"&&e.jsx("span",{className:"rounded-full bg-slate-200 px-1.5 text-[10px] font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200",children:x.count})]},x.id)})})}function Se(){const[t,a]=b.useState("all");return e.jsxs("div",{className:"space-y-5",children:[e.jsx(F,{value:t,onChange:a,tabs:[{id:"all",label:"All tools",count:87},{id:"json",label:"JSON"},{id:"pdf",label:"PDF"},{id:"css",label:"CSS"}]}),e.jsxs("p",{className:"text-[12.5px] text-slate-600 dark:text-slate-300",children:["Selected: ",e.jsx("span",{className:"font-semibold",children:t})]}),e.jsx(F,{variant:"pill",tabs:[{id:"a",label:"Preview"},{id:"b",label:"Code"},{id:"c",label:"Props"}]})]})}const Ce=`import React from 'react';

type Tab = { id: string; label: string; count?: number };
type Props = {
  tabs: Tab[];
  value?: string;
  onChange?: (id: string) => void;
  variant?: 'underline' | 'pill';
};

export default function Tabs({ tabs, value, onChange, variant = 'underline' }: Props) {
  const [internal, setInternal] = React.useState(tabs[0]?.id);
  const active = value ?? internal;
  const set = (id: string) => { setInternal(id); onChange?.(id); };
  const onKey = (e: React.KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === active);
    if (e.key === 'ArrowRight') { e.preventDefault(); set(tabs[(i + 1) % tabs.length].id); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); set(tabs[(i - 1 + tabs.length) % tabs.length].id); }
  };
  return (
    <div role="tablist" aria-label="Sections" onKeyDown={onKey}
      className={variant === 'pill' ? 'inline-flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-white/5' : 'flex gap-1 border-b border-slate-200 dark:border-white/10'}>
      {tabs.map((t) => {
        const on = t.id === active;
        return (
          <button key={t.id} role="tab" aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => set(t.id)}
            className={\`inline-flex items-center gap-1.5 text-[12.5px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500
              \${variant === 'pill'
                ? \`rounded-lg px-3 py-1.5 \${on ? 'bg-white text-slate-900 shadow-sm dark:bg-white/15 dark:text-white' : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}\`
                : \`-mb-px border-b-2 px-3 py-2 \${on ? 'border-violet-600 text-violet-700 dark:border-violet-400 dark:text-violet-300' : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'}\`}\`}>
            {t.label}
            {typeof t.count === 'number' && <span className="rounded-full bg-slate-200 px-1.5 text-[10px] font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">{t.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function Demo() {
  const [v, setV] = React.useState('all');
  return (
    <div className="space-y-5">
      <Tabs value={v} onChange={setV} tabs={[{ id: 'all', label: 'All tools', count: 87 }, { id: 'json', label: 'JSON' }, { id: 'pdf', label: 'PDF' }, { id: 'css', label: 'CSS' }]} />
      <p className="text-[12.5px] text-slate-600 dark:text-slate-300">Selected: <span className="font-semibold">{v}</span></p>
      <Tabs variant="pill" tabs={[{ id: 'a', label: 'Preview' }, { id: 'b', label: 'Code' }, { id: 'c', label: 'Props' }]} />
    </div>
  );
}
`,$e={paid:"bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",pending:"bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",failed:"bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"};function O({rows:t,selectable:a=!1,onSelectionChange:l,empty:r=!1}){const[i,o]=b.useState([]),n=p=>{const x=i.includes(p)?i.filter(m=>m!==p):[...i,p];o(x),l?.(x)},d=i.length===t.length&&t.length>0;return r?e.jsxs("div",{className:"rounded-xl border border-slate-200 p-8 text-center dark:border-white/10",children:[e.jsx("p",{className:"text-[13px] font-semibold text-slate-800 dark:text-slate-100",children:"No orders yet"}),e.jsx("p",{className:"mt-1 text-[12px] text-slate-500 dark:text-slate-400",children:"When someone checks out, the order appears here."})]}):e.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10",children:e.jsxs("table",{className:"w-full text-start text-[12.5px]",children:[e.jsx("thead",{className:"bg-slate-50 text-slate-500 dark:bg-white/5 dark:text-slate-400",children:e.jsxs("tr",{children:[a&&e.jsx("th",{className:"w-10 px-3 py-2",children:e.jsx("input",{type:"checkbox","aria-label":"Select all",checked:d,onChange:()=>o(d?[]:t.map(p=>p.id)),className:"h-3.5 w-3.5 rounded border-slate-300 accent-violet-600"})}),e.jsx("th",{className:"px-3 py-2 text-start font-semibold",children:"Customer"}),e.jsx("th",{className:"px-3 py-2 text-start font-semibold",children:"Status"}),e.jsx("th",{className:"px-3 py-2 text-end font-semibold",children:"Total"})]})}),e.jsx("tbody",{children:t.map(p=>e.jsxs("tr",{className:"border-t border-slate-200 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5",children:[a&&e.jsx("td",{className:"px-3 py-2",children:e.jsx("input",{type:"checkbox","aria-label":`Select ${p.name}`,checked:i.includes(p.id),onChange:()=>n(p.id),className:"h-3.5 w-3.5 rounded border-slate-300 accent-violet-600"})}),e.jsx("td",{className:"px-3 py-2 font-medium text-slate-900 dark:text-slate-100",children:p.name}),e.jsx("td",{className:"px-3 py-2",children:e.jsx("span",{className:`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${$e[p.status]}`,children:p.status})}),e.jsx("td",{className:"px-3 py-2 text-end font-mono text-slate-700 dark:text-slate-300",children:p.total})]},p.id))})]})})}function De(){const t=[{id:1,name:"Layla Hassan",status:"paid",total:"$248.00"},{id:2,name:"Youssef Ibrahim",status:"pending",total:"$96.50"},{id:3,name:"Nour Salem",status:"failed",total:"$32.00"}];return e.jsxs("div",{className:"space-y-4",children:[e.jsx(O,{rows:t,selectable:!0}),e.jsx(O,{rows:[],empty:!0})]})}const Re=`import React from 'react';

type Row = { id: number; name: string; status: 'paid' | 'pending' | 'failed'; total: string };
type Props = {
  rows: Row[];
  selectable?: boolean;
  onSelectionChange?: (ids: number[]) => void;
  empty?: boolean;
};

const tone = {
  paid: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  failed: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
};

export default function Table({ rows, selectable = false, onSelectionChange, empty = false }: Props) {
  const [sel, setSel] = React.useState<number[]>([]);
  const toggle = (id: number) => {
    const next = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id];
    setSel(next); onSelectionChange?.(next);
  };
  const all = sel.length === rows.length && rows.length > 0;
  if (empty) {
    return (
      <div className="rounded-xl border border-slate-200 p-8 text-center dark:border-white/10">
        <p className="text-[13px] font-semibold text-slate-800 dark:text-slate-100">No orders yet</p>
        <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">When someone checks out, the order appears here.</p>
      </div>
    );
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
      <table className="w-full text-start text-[12.5px]">
        <thead className="bg-slate-50 text-slate-500 dark:bg-white/5 dark:text-slate-400">
          <tr>
            {selectable && <th className="w-10 px-3 py-2"><input type="checkbox" aria-label="Select all" checked={all} onChange={() => setSel(all ? [] : rows.map((r) => r.id))} className="h-3.5 w-3.5 rounded border-slate-300 accent-violet-600" /></th>}
            <th className="px-3 py-2 text-start font-semibold">Customer</th>
            <th className="px-3 py-2 text-start font-semibold">Status</th>
            <th className="px-3 py-2 text-end font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-slate-200 transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">
              {selectable && <td className="px-3 py-2"><input type="checkbox" aria-label={\`Select \${r.name}\`} checked={sel.includes(r.id)} onChange={() => toggle(r.id)} className="h-3.5 w-3.5 rounded border-slate-300 accent-violet-600" /></td>}
              <td className="px-3 py-2 font-medium text-slate-900 dark:text-slate-100">{r.name}</td>
              <td className="px-3 py-2"><span className={\`rounded-full px-2 py-0.5 text-[10.5px] font-semibold \${tone[r.status]}\`}>{r.status}</span></td>
              <td className="px-3 py-2 text-end font-mono text-slate-700 dark:text-slate-300">{r.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Demo() {
  const rows = [
    { id: 1, name: 'Layla Hassan', status: 'paid' as const, total: '$248.00' },
    { id: 2, name: 'Youssef Ibrahim', status: 'pending' as const, total: '$96.50' },
    { id: 3, name: 'Nour Salem', status: 'failed' as const, total: '$32.00' },
  ];
  return (
    <div className="space-y-4">
      <Table rows={rows} selectable />
      <Table rows={[]} empty />
    </div>
  );
}
`;function ze({open:t,onClose:a,title:l,description:r,children:i,footer:o}){const n=b.useRef(null);return b.useEffect(()=>{if(!t)return;const d=p=>{p.key==="Escape"&&a()};return document.addEventListener("keydown",d),n.current?.focus(),()=>document.removeEventListener("keydown",d)},[t,a]),t?e.jsxs("div",{className:"fixed inset-0 z-50 grid place-items-center p-4",role:"dialog","aria-modal":"true","aria-labelledby":"modal-title",children:[e.jsx("div",{className:"absolute inset-0 bg-slate-900/50 backdrop-blur-sm",onClick:a}),e.jsxs("div",{ref:n,tabIndex:-1,className:"relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl outline-none dark:border-white/10 dark:bg-[#100B1E]",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("h2",{id:"modal-title",className:"text-[15px] font-semibold text-slate-900 dark:text-white",children:l}),r&&e.jsx("p",{className:"mt-1 text-[12.5px] text-slate-600 dark:text-slate-300",children:r})]}),e.jsx("button",{onClick:a,"aria-label":"Close dialog",className:"rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-white/10 dark:hover:text-white",children:"×"})]}),i&&e.jsx("div",{className:"mt-4",children:i}),o&&e.jsx("div",{className:"mt-5 flex justify-end gap-2",children:o})]})]}):null}function Pe(){const[t,a]=b.useState(!1);return e.jsxs("div",{children:[e.jsx("button",{onClick:()=>a(!0),className:"rounded-xl bg-violet-600 px-4 py-2 text-[13px] font-semibold text-white hover:bg-violet-500",children:"Open dialog"}),e.jsx(ze,{open:t,onClose:()=>a(!1),title:"Delete this snippet?",description:"It is removed from this device only. There is no server copy to restore.",footer:e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>a(!1),className:"rounded-lg border border-slate-300 px-3 py-1.5 text-[12px] font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200",children:"Cancel"}),e.jsx("button",{onClick:()=>a(!1),className:"rounded-lg bg-rose-600 px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-rose-500",children:"Delete"})]}),children:e.jsx("p",{className:"text-[12.5px] text-slate-600 dark:text-slate-300",children:"Press Escape or click outside to close. Focus moves into the dialog and returns to the trigger on close."})})]})}const Be=`import React from 'react';

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
};

export default function Modal({ open, onClose, title, description, children, footer }: Props) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    ref.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div ref={ref} tabIndex={-1} className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl outline-none dark:border-white/10 dark:bg-[#100B1E]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="modal-title" className="text-[15px] font-semibold text-slate-900 dark:text-white">{title}</h2>
            {description && <p className="mt-1 text-[12.5px] text-slate-600 dark:text-slate-300">{description}</p>}
          </div>
          <button onClick={onClose} aria-label="Close dialog" className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-white/10 dark:hover:text-white">×</button>
        </div>
        {children && <div className="mt-4">{children}</div>}
        {footer && <div className="mt-5 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

export function Demo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <button onClick={() => setOpen(true)} className="rounded-xl bg-violet-600 px-4 py-2 text-[13px] font-semibold text-white hover:bg-violet-500">Open dialog</button>
      <Modal open={open} onClose={() => setOpen(false)} title="Delete this snippet?"
        description="It is removed from this device only. There is no server copy to restore."
        footer={<>
          <button onClick={() => setOpen(false)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-[12px] font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200">Cancel</button>
          <button onClick={() => setOpen(false)} className="rounded-lg bg-rose-600 px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-rose-500">Delete</button>
        </>}>
        <p className="text-[12.5px] text-slate-600 dark:text-slate-300">Press Escape or click outside to close. Focus moves into the dialog and returns to the trigger on close.</p>
      </Modal>
    </div>
  );
}
`;function j({w:t="100%",h:a=10}){return e.jsx("div",{className:"animate-pulse rounded-md bg-slate-200 dark:bg-white/10",style:{width:t,height:a}})}function S({variant:t="text",lines:a=3}){return t==="avatar"?e.jsx("div",{className:"h-10 w-10 animate-pulse rounded-full bg-slate-200 dark:bg-white/10"}):t==="card"?e.jsxs("div",{className:"rounded-2xl border border-slate-200 p-4 dark:border-white/10",children:[e.jsx("div",{className:"mb-3 h-28 animate-pulse rounded-xl bg-slate-200 dark:bg-white/10"}),e.jsx(j,{w:"60%",h:12}),e.jsxs("div",{className:"mt-2 space-y-1.5",children:[e.jsx(j,{}),e.jsx(j,{w:"80%"})]})]}):t==="table"?e.jsx("div",{className:"space-y-2",children:Array.from({length:a}).map((l,r)=>e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"h-8 w-8 animate-pulse rounded-full bg-slate-200 dark:bg-white/10"}),e.jsx(j,{w:`${90-r*8}%`})]},r))}):e.jsx("div",{className:"space-y-2",children:Array.from({length:a}).map((l,r)=>e.jsx(j,{w:r===a-1?"55%":"100%"},r))})}function Ae(){return e.jsxs("div",{className:"grid gap-5 sm:grid-cols-2",children:[e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400",children:"Text"}),e.jsx(S,{lines:4})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400",children:"Table"}),e.jsx(S,{variant:"table",lines:3})]}),e.jsxs("div",{children:[e.jsx("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400",children:"Card"}),e.jsx(S,{variant:"card"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(S,{variant:"avatar"}),e.jsx("div",{className:"flex-1",children:e.jsx(S,{lines:2})})]})]})}const Te=`import React from 'react';

type Props = { variant?: 'text' | 'card' | 'table' | 'avatar'; lines?: number };

function Bar({ w = '100%', h = 10 }: { w?: string; h?: number }) {
  return <div className="animate-pulse rounded-md bg-slate-200 dark:bg-white/10" style={{ width: w, height: h }} />;
}

export default function Skeleton({ variant = 'text', lines = 3 }: Props) {
  if (variant === 'avatar') return <div className="h-10 w-10 animate-pulse rounded-full bg-slate-200 dark:bg-white/10" />;
  if (variant === 'card') {
    return (
      <div className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
        <div className="mb-3 h-28 animate-pulse rounded-xl bg-slate-200 dark:bg-white/10" />
        <Bar w="60%" h={12} />
        <div className="mt-2 space-y-1.5"><Bar /><Bar w="80%" /></div>
      </div>
    );
  }
  if (variant === 'table') {
    return (
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-8 w-8 animate-pulse rounded-full bg-slate-200 dark:bg-white/10" />
            <Bar w={\`\${90 - i * 8}%\`} />
          </div>
        ))}
      </div>
    );
  }
  return <div className="space-y-2">{Array.from({ length: lines }).map((_, i) => <Bar key={i} w={i === lines - 1 ? '55%' : '100%'} />)}</div>;
}

export function Demo() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div><p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Text</p><Skeleton lines={4} /></div>
      <div><p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Table</p><Skeleton variant="table" lines={3} /></div>
      <div><p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Card</p><Skeleton variant="card" /></div>
      <div className="flex items-center gap-3"><Skeleton variant="avatar" /><div className="flex-1"><Skeleton lines={2} /></div></div>
    </div>
  );
}
`;function M({page:t,total:a,onChange:l,siblings:r=1}){const i=d=>{d>=1&&d<=a&&l?.(d)},o=[];for(let d=1;d<=a;d++)d===1||d===a||d>=t-r&&d<=t+r?o.push(d):o[o.length-1]!=="…"&&o.push("…");const n="grid h-8 min-w-8 place-items-center rounded-lg px-2 text-[12.5px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:opacity-40 disabled:pointer-events-none";return e.jsxs("nav",{"aria-label":"Pagination",className:"flex items-center gap-1",children:[e.jsx("button",{onClick:()=>i(t-1),disabled:t===1,className:`${n} border border-slate-300 text-slate-600 hover:bg-slate-50 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/5`,"aria-label":"Previous page",children:"‹"}),o.map((d,p)=>d==="…"?e.jsx("span",{className:"px-1 text-slate-400",children:"…"},`e${p}`):e.jsx("button",{onClick:()=>i(d),"aria-current":d===t?"page":void 0,className:`${n} ${d===t?"bg-violet-600 text-white":"text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"}`,children:d},d)),e.jsx("button",{onClick:()=>i(t+1),disabled:t===a,className:`${n} border border-slate-300 text-slate-600 hover:bg-slate-50 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/5`,"aria-label":"Next page",children:"›"})]})}function Ee(){const[t,a]=b.useState(4);return e.jsxs("div",{className:"space-y-4",children:[e.jsx(M,{page:t,total:12,onChange:a}),e.jsxs("p",{className:"text-[12px] text-slate-500 dark:text-slate-400",children:["Page ",t," of 12 — arrow keys and Enter work on the focused button."]}),e.jsx(M,{page:1,total:3})]})}const Ie=`import React from 'react';

type Props = { page: number; total: number; onChange?: (p: number) => void; siblings?: number };

export default function Pagination({ page, total, onChange, siblings = 1 }: Props) {
  const set = (p: number) => { if (p >= 1 && p <= total) onChange?.(p); };
  const nums: (number | '…')[] = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= page - siblings && i <= page + siblings)) nums.push(i);
    else if (nums[nums.length - 1] !== '…') nums.push('…');
  }
  const btn = 'grid h-8 min-w-8 place-items-center rounded-lg px-2 text-[12.5px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:opacity-40 disabled:pointer-events-none';
  return (
    <nav aria-label="Pagination" className="flex items-center gap-1">
      <button onClick={() => set(page - 1)} disabled={page === 1} className={\`\${btn} border border-slate-300 text-slate-600 hover:bg-slate-50 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/5\`} aria-label="Previous page">‹</button>
      {nums.map((n, i) => n === '…'
        ? <span key={\`e\${i}\`} className="px-1 text-slate-400">…</span>
        : <button key={n} onClick={() => set(n)} aria-current={n === page ? 'page' : undefined}
            className={\`\${btn} \${n === page ? 'bg-violet-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'}\`}>{n}</button>)}
      <button onClick={() => set(page + 1)} disabled={page === total} className={\`\${btn} border border-slate-300 text-slate-600 hover:bg-slate-50 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/5\`} aria-label="Next page">›</button>
    </nav>
  );
}

export function Demo() {
  const [p, setP] = React.useState(4);
  return (
    <div className="space-y-4">
      <Pagination page={p} total={12} onChange={setP} />
      <p className="text-[12px] text-slate-500 dark:text-slate-400">Page {p} of 12 — arrow keys and Enter work on the focused button.</p>
      <Pagination page={1} total={3} />
    </div>
  );
}
`;function W({title:t,description:a,action:l,icon:r,compact:i=!1}){return e.jsxs("div",{className:`grid place-items-center rounded-2xl border border-dashed border-slate-300 text-center dark:border-white/15 ${i?"p-6":"p-10"}`,children:[e.jsx("div",{className:"mb-3 grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-[16px] text-violet-600 dark:bg-violet-500/15 dark:text-violet-300","aria-hidden":"true",children:r??"◇"}),e.jsx("p",{className:"text-[13.5px] font-semibold text-slate-900 dark:text-white",children:t}),a&&e.jsx("p",{className:"mt-1 max-w-sm text-[12px] leading-relaxed text-slate-500 dark:text-slate-400",children:a}),l&&e.jsx("div",{className:"mt-4",children:l})]})}function Le(){return e.jsxs("div",{className:"space-y-4",children:[e.jsx(W,{title:"No snippets yet",description:"Save the code you keep re-typing. It stays on this device.",action:e.jsx("button",{className:"rounded-xl bg-violet-600 px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-violet-500",children:"New snippet"})}),e.jsx(W,{compact:!0,title:"No results",description:"Try a shorter search."})]})}const Fe=`import React from 'react';

type Props = { title: string; description?: string; action?: React.ReactNode; icon?: React.ReactNode; compact?: boolean };

export default function EmptyState({ title, description, action, icon, compact = false }: Props) {
  return (
    <div className={\`grid place-items-center rounded-2xl border border-dashed border-slate-300 text-center dark:border-white/15 \${compact ? 'p-6' : 'p-10'}\`}>
      <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-[16px] text-violet-600 dark:bg-violet-500/15 dark:text-violet-300" aria-hidden="true">{icon ?? '◇'}</div>
      <p className="text-[13.5px] font-semibold text-slate-900 dark:text-white">{title}</p>
      {description && <p className="mt-1 max-w-sm text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Demo() {
  return (
    <div className="space-y-4">
      <EmptyState title="No snippets yet" description="Save the code you keep re-typing. It stays on this device."
        action={<button className="rounded-xl bg-violet-600 px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-violet-500">New snippet</button>} />
      <EmptyState compact title="No results" description="Try a shorter search." />
    </div>
  );
}
`;function Oe({items:t,placeholder:a="Search or jump to…",onSelect:l,emptyText:r="No results"}){const[i,o]=b.useState(""),[n,d]=b.useState(0),p=b.useRef(null),x=b.useMemo(()=>{const c=i.trim().toLowerCase();return c?t.filter(u=>`${u.label} ${u.group??""}`.toLowerCase().includes(c)):t},[i,t]);b.useEffect(()=>{p.current?.focus()},[]),b.useEffect(()=>{n>=x.length&&d(0)},[x.length,n]);const m=c=>{c.key==="ArrowDown"&&(c.preventDefault(),d(u=>Math.min(u+1,x.length-1))),c.key==="ArrowUp"&&(c.preventDefault(),d(u=>Math.max(u-1,0))),c.key==="Enter"&&x[n]&&l?.(x[n].id)};return e.jsxs("div",{className:"w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#100B1E]",children:[e.jsxs("div",{className:"flex items-center gap-2 border-b border-slate-200 px-3 dark:border-white/10",children:[e.jsx("span",{"aria-hidden":"true",className:"text-slate-400",children:"⌕"}),e.jsx("input",{ref:p,value:i,onChange:c=>o(c.target.value),onKeyDown:m,placeholder:a,"aria-label":"Command palette search",className:"h-11 flex-1 bg-transparent text-[13px] text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"}),e.jsx("kbd",{className:"rounded border border-slate-200 px-1.5 py-0.5 text-[10px] text-slate-500 dark:border-white/15 dark:text-slate-400",children:"esc"})]}),e.jsxs("ul",{role:"listbox",className:"max-h-64 overflow-y-auto p-1.5",children:[x.length===0&&e.jsx("li",{className:"px-3 py-6 text-center text-[12px] text-slate-500 dark:text-slate-400",children:r}),x.map((c,u)=>e.jsx("li",{role:"option","aria-selected":u===n,children:e.jsxs("button",{type:"button",onMouseEnter:()=>d(u),onClick:()=>l?.(c.id),className:`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-start text-[12.5px] transition ${u===n?"bg-violet-50 text-violet-800 dark:bg-violet-500/20 dark:text-violet-100":"text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5"}`,children:[e.jsx("span",{"aria-hidden":"true",className:"w-4 text-center opacity-70",children:c.icon??"•"}),e.jsx("span",{className:"flex-1 truncate",children:c.label}),c.group&&e.jsx("span",{className:"text-[10.5px] text-slate-400",children:c.group}),c.hint&&e.jsx("kbd",{className:"rounded border border-slate-200 px-1 text-[9.5px] text-slate-400 dark:border-white/15",children:c.hint})]})},c.id))]}),e.jsxs("div",{className:"flex items-center gap-3 border-t border-slate-200 px-3 py-2 text-[10.5px] text-slate-500 dark:border-white/10 dark:text-slate-400",children:[e.jsx("span",{children:"↑↓ navigate"}),e.jsx("span",{children:"↵ open"}),e.jsxs("span",{className:"ms-auto",children:[x.length," results"]})]})]})}function Me(){const[t,a]=b.useState("");return e.jsxs("div",{className:"space-y-3",children:[e.jsx(Oe,{items:[{id:"json",label:"JSON Formatter",group:"Tools",icon:"{}"},{id:"pdf",label:"PDF Merge",group:"Tools",icon:"⌸"},{id:"icons",label:"Icons library",group:"Library",icon:"✦"},{id:"components",label:"React components",group:"Library",icon:"◧"},{id:"settings",label:"Settings",group:"App",icon:"⚙",hint:"⌘,"}],onSelect:a}),e.jsxs("p",{className:"text-[12px] text-slate-600 dark:text-slate-300",children:["Selected: ",e.jsx("span",{className:"font-semibold",children:t||"—"})]})]})}const We=`import React from 'react';

type Item = { id: string; label: string; group?: string; hint?: string; icon?: string };
type Props = { items: Item[]; placeholder?: string; onSelect?: (id: string) => void; emptyText?: string };

export default function CommandPalette({ items, placeholder = 'Search or jump to…', onSelect, emptyText = 'No results' }: Props) {
  const [q, setQ] = React.useState('');
  const [active, setActive] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const filtered = React.useMemo(() => {
    const n = q.trim().toLowerCase();
    return n ? items.filter((i) => \`\${i.label} \${i.group ?? ''}\`.toLowerCase().includes(n)) : items;
  }, [q, items]);

  React.useEffect(() => { inputRef.current?.focus(); }, []);
  React.useEffect(() => { if (active >= filtered.length) setActive(0); }, [filtered.length, active]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === 'Enter' && filtered[active]) onSelect?.(filtered[active].id);
  };

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#100B1E]">
      <div className="flex items-center gap-2 border-b border-slate-200 px-3 dark:border-white/10">
        <span aria-hidden="true" className="text-slate-400">⌕</span>
        <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
          placeholder={placeholder} aria-label="Command palette search"
          className="h-11 flex-1 bg-transparent text-[13px] text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500" />
        <kbd className="rounded border border-slate-200 px-1.5 py-0.5 text-[10px] text-slate-500 dark:border-white/15 dark:text-slate-400">esc</kbd>
      </div>
      <ul role="listbox" className="max-h-64 overflow-y-auto p-1.5">
        {filtered.length === 0 && <li className="px-3 py-6 text-center text-[12px] text-slate-500 dark:text-slate-400">{emptyText}</li>}
        {filtered.map((it, i) => (
          <li key={it.id} role="option" aria-selected={i === active}>
            <button type="button" onMouseEnter={() => setActive(i)} onClick={() => onSelect?.(it.id)}
              className={\`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-start text-[12.5px] transition \${i === active ? 'bg-violet-50 text-violet-800 dark:bg-violet-500/20 dark:text-violet-100' : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5'}\`}>
              <span aria-hidden="true" className="w-4 text-center opacity-70">{it.icon ?? '•'}</span>
              <span className="flex-1 truncate">{it.label}</span>
              {it.group && <span className="text-[10.5px] text-slate-400">{it.group}</span>}
              {it.hint && <kbd className="rounded border border-slate-200 px-1 text-[9.5px] text-slate-400 dark:border-white/15">{it.hint}</kbd>}
            </button>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3 border-t border-slate-200 px-3 py-2 text-[10.5px] text-slate-500 dark:border-white/10 dark:text-slate-400">
        <span>↑↓ navigate</span><span>↵ open</span><span className="ms-auto">{filtered.length} results</span>
      </div>
    </div>
  );
}

export function Demo() {
  const [picked, setPicked] = React.useState('');
  return (
    <div className="space-y-3">
      <CommandPalette
        items={[
          { id: 'json', label: 'JSON Formatter', group: 'Tools', icon: '{}' },
          { id: 'pdf', label: 'PDF Merge', group: 'Tools', icon: '⌸' },
          { id: 'icons', label: 'Icons library', group: 'Library', icon: '✦' },
          { id: 'components', label: 'React components', group: 'Library', icon: '◧' },
          { id: 'settings', label: 'Settings', group: 'App', icon: '⚙', hint: '⌘,' },
        ]}
        onSelect={setPicked}
      />
      <p className="text-[12px] text-slate-600 dark:text-slate-300">Selected: <span className="font-semibold">{picked || '—'}</span></p>
    </div>
  );
}
`;function V({steps:t,current:a,onStepClick:l,vertical:r=!1}){return e.jsx("ol",{className:`flex ${r?"flex-col gap-4":"items-center gap-2"}`,"aria-label":"Progress",children:t.map((i,o)=>{const n=o<a,d=o===a;return e.jsxs("li",{className:`flex items-center gap-2 ${r?"":"flex-1"}`,children:[e.jsxs("button",{type:"button",onClick:()=>l?.(o),disabled:!l,"aria-current":d?"step":void 0,className:"flex items-center gap-2 rounded-lg text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-default",children:[e.jsx("span",{className:`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold transition
                ${n?"bg-violet-600 text-white":d?"border-2 border-violet-600 bg-white text-violet-700 dark:bg-transparent dark:text-violet-300":"border border-slate-300 text-slate-400 dark:border-white/15 dark:text-slate-500"}`,children:n?"✓":o+1}),e.jsx("span",{className:`whitespace-nowrap text-[12.5px] font-medium ${d?"text-slate-900 dark:text-white":n?"text-slate-700 dark:text-slate-200":"text-slate-400 dark:text-slate-500"}`,children:i})]}),o<t.length-1&&e.jsx("span",{"aria-hidden":"true",className:`${r?"ms-3.5 h-4 w-px":"mx-1 h-px flex-1"} ${n?"bg-violet-600":"bg-slate-200 dark:bg-white/10"}`})]},i)})})}function Ve(){const[t,a]=b.useState(1);return e.jsxs("div",{className:"space-y-6",children:[e.jsx(V,{steps:["Details","Payment","Review","Done"],current:t,onStepClick:a}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>a(Math.max(0,t-1)),className:"rounded-lg border border-slate-300 px-3 py-1.5 text-[12px] font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200",children:"Back"}),e.jsx("button",{onClick:()=>a(Math.min(3,t+1)),className:"rounded-lg bg-violet-600 px-3 py-1.5 text-[12px] font-semibold text-white",children:"Next"})]}),e.jsx(V,{vertical:!0,steps:["Connect repo","Choose branch","Deploy"],current:1})]})}const Ke=`import React from 'react';

type Props = { steps: string[]; current: number; onStepClick?: (i: number) => void; vertical?: boolean };

export default function Stepper({ steps, current, onStepClick, vertical = false }: Props) {
  return (
    <ol className={\`flex \${vertical ? 'flex-col gap-4' : 'items-center gap-2'}\`} aria-label="Progress">
      {steps.map((s, i) => {
        const done = i < current;
        const now = i === current;
        return (
          <li key={s} className={\`flex items-center gap-2 \${vertical ? '' : 'flex-1'}\`}>
            <button type="button" onClick={() => onStepClick?.(i)} disabled={!onStepClick}
              aria-current={now ? 'step' : undefined}
              className="flex items-center gap-2 rounded-lg text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:cursor-default">
              <span className={\`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold transition
                \${done ? 'bg-violet-600 text-white' : now ? 'border-2 border-violet-600 bg-white text-violet-700 dark:bg-transparent dark:text-violet-300' : 'border border-slate-300 text-slate-400 dark:border-white/15 dark:text-slate-500'}\`}>
                {done ? '✓' : i + 1}
              </span>
              <span className={\`whitespace-nowrap text-[12.5px] font-medium \${now ? 'text-slate-900 dark:text-white' : done ? 'text-slate-700 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500'}\`}>{s}</span>
            </button>
            {i < steps.length - 1 && <span aria-hidden="true" className={\`\${vertical ? 'ms-3.5 h-4 w-px' : 'mx-1 h-px flex-1'} \${done ? 'bg-violet-600' : 'bg-slate-200 dark:bg-white/10'}\`} />}
          </li>
        );
      })}
    </ol>
  );
}

export function Demo() {
  const [step, setStep] = React.useState(1);
  return (
    <div className="space-y-6">
      <Stepper steps={['Details', 'Payment', 'Review', 'Done']} current={step} onStepClick={setStep} />
      <div className="flex gap-2">
        <button onClick={() => setStep(Math.max(0, step - 1))} className="rounded-lg border border-slate-300 px-3 py-1.5 text-[12px] font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200">Back</button>
        <button onClick={() => setStep(Math.min(3, step + 1))} className="rounded-lg bg-violet-600 px-3 py-1.5 text-[12px] font-semibold text-white">Next</button>
      </div>
      <Stepper vertical steps={['Connect repo', 'Choose branch', 'Deploy']} current={1} />
    </div>
  );
}
`;function qe({title:t,nav:a,children:l,user:r="Omar Abdelaziz"}){const[i,o]=b.useState(!1);return e.jsxs("div",{className:"flex min-h-[320px] overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10",children:[e.jsxs("aside",{className:`${i?"block":"hidden"} w-44 shrink-0 border-e border-slate-200 bg-slate-50 p-3 sm:block dark:border-white/10 dark:bg-white/5`,children:[e.jsx("p",{className:"mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400",children:"Workspace"}),e.jsx("nav",{className:"space-y-0.5",children:a.map(n=>e.jsx("a",{href:"#/components",className:`block rounded-lg px-2.5 py-1.5 text-[12px] font-medium transition ${n.active?"bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-100":"text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"}`,children:n.label},n.label))}),e.jsxs("div",{className:"mt-4 flex items-center gap-2 border-t border-slate-200 pt-3 dark:border-white/10",children:[e.jsx("span",{className:"grid h-7 w-7 place-items-center rounded-full text-[10px] font-bold text-white",style:{background:"linear-gradient(140deg,#8B5CF6,#0E7490)"},children:"OA"}),e.jsx("span",{className:"truncate text-[11.5px] font-medium text-slate-700 dark:text-slate-200",children:r})]})]}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsxs("header",{className:"flex h-11 items-center gap-2 border-b border-slate-200 px-3 dark:border-white/10",children:[e.jsx("button",{onClick:()=>o(n=>!n),className:"rounded-md px-1.5 text-slate-500 sm:hidden","aria-label":"Toggle navigation",children:"☰"}),e.jsx("p",{className:"text-[13px] font-semibold text-slate-900 dark:text-white",children:t}),e.jsx("span",{className:"ms-auto rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",children:"live"})]}),e.jsx("div",{className:"p-4",children:l})]})]})}function He(){return e.jsxs(qe,{title:"Overview",nav:[{label:"Overview",active:!0},{label:"Tools"},{label:"Snippets"},{label:"Settings"}],children:[e.jsx("div",{className:"grid gap-3 sm:grid-cols-3",children:[["Tools run","12,480"],["Snippets","38"],["Icons","47,618"]].map(([t,a])=>e.jsxs("div",{className:"rounded-xl border border-slate-200 p-3 dark:border-white/10",children:[e.jsx("p",{className:"text-[10.5px] uppercase tracking-wide text-slate-400",children:t}),e.jsx("p",{className:"text-[18px] font-bold text-slate-900 dark:text-white",children:a})]},t))}),e.jsx("p",{className:"mt-3 text-[12px] text-slate-500 dark:text-slate-400",children:"Content area. The sidebar collapses below 640px."})]})}const Je=`import React from 'react';

type Props = { title: string; nav: { label: string; active?: boolean }[]; children?: React.ReactNode; user?: string };

export default function DashboardShell({ title, nav, children, user = 'Omar Abdelaziz' }: Props) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="flex min-h-[320px] overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
      <aside className={\`\${open ? 'block' : 'hidden'} w-44 shrink-0 border-e border-slate-200 bg-slate-50 p-3 sm:block dark:border-white/10 dark:bg-white/5\`}>
        <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">Workspace</p>
        <nav className="space-y-0.5">
          {nav.map((n) => (
            <a key={n.label} href="#/components" className={\`block rounded-lg px-2.5 py-1.5 text-[12px] font-medium transition \${n.active ? 'bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-100' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'}\`}>{n.label}</a>
          ))}
        </nav>
        <div className="mt-4 flex items-center gap-2 border-t border-slate-200 pt-3 dark:border-white/10">
          <span className="grid h-7 w-7 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: 'linear-gradient(140deg,#8B5CF6,#0E7490)' }}>OA</span>
          <span className="truncate text-[11.5px] font-medium text-slate-700 dark:text-slate-200">{user}</span>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-11 items-center gap-2 border-b border-slate-200 px-3 dark:border-white/10">
          <button onClick={() => setOpen((o) => !o)} className="rounded-md px-1.5 text-slate-500 sm:hidden" aria-label="Toggle navigation">☰</button>
          <p className="text-[13px] font-semibold text-slate-900 dark:text-white">{title}</p>
          <span className="ms-auto rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">live</span>
        </header>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

export function Demo() {
  return (
    <DashboardShell title="Overview" nav={[{ label: 'Overview', active: true }, { label: 'Tools' }, { label: 'Snippets' }, { label: 'Settings' }]}>
      <div className="grid gap-3 sm:grid-cols-3">
        {[['Tools run', '12,480'], ['Snippets', '38'], ['Icons', '47,618']].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
            <p className="text-[10.5px] uppercase tracking-wide text-slate-400">{k}</p>
            <p className="text-[18px] font-bold text-slate-900 dark:text-white">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[12px] text-slate-500 dark:text-slate-400">Content area. The sidebar collapses below 640px.</p>
    </DashboardShell>
  );
}
`;function K({mode:t="signin",onSubmit:a,error:l}){const[r,i]=b.useState(""),[o,n]=b.useState(""),[d,p]=b.useState(""),[x,m]=b.useState(!1),[c,u]=b.useState(!1),[C,z]=b.useState(""),J=async v=>{if(v.preventDefault(),z(""),!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o)){z("Enter a valid email address.");return}if(d.length<8){z("Password must be at least 8 characters.");return}m(!0),await a?.({email:o,password:d,name:r}),m(!1)},P="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[13px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/50 dark:border-white/15 dark:bg-[#0D0919] dark:text-white";return e.jsxs("form",{onSubmit:J,className:"mx-auto w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#100B1E]",noValidate:!0,children:[e.jsx("h2",{className:"text-[16px] font-bold text-slate-900 dark:text-white",children:t==="signin"?"Sign in":"Create an account"}),e.jsx("p",{className:"mt-1 text-[12px] text-slate-500 dark:text-slate-400",children:t==="signin"?"Welcome back. Your data stays on this device.":"No email is sent. This demo stores nothing."}),(l||C)&&e.jsx("div",{role:"alert",className:"mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[11.5px] text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200",children:C||l}),e.jsxs("div",{className:"mt-4 space-y-3",children:[t==="signup"&&e.jsxs("label",{className:"block",children:[e.jsx("span",{className:"mb-1 block text-[11.5px] font-semibold text-slate-700 dark:text-slate-200",children:"Name"}),e.jsx("input",{className:P,value:r,onChange:v=>i(v.target.value),placeholder:"Omar Abdelaziz",autoComplete:"name"})]}),e.jsxs("label",{className:"block",children:[e.jsx("span",{className:"mb-1 block text-[11.5px] font-semibold text-slate-700 dark:text-slate-200",children:"Email"}),e.jsx("input",{className:P,type:"email",value:o,onChange:v=>n(v.target.value),placeholder:"you@example.com",autoComplete:"email"})]}),e.jsxs("label",{className:"block",children:[e.jsxs("span",{className:"mb-1 flex items-center justify-between text-[11.5px] font-semibold text-slate-700 dark:text-slate-200",children:["Password",e.jsx("button",{type:"button",onClick:()=>u(v=>!v),className:"text-[10.5px] font-medium text-violet-600 hover:underline dark:text-violet-300",children:c?"Hide":"Show"})]}),e.jsx("input",{className:P,type:c?"text":"password",value:d,onChange:v=>p(v.target.value),placeholder:"At least 8 characters",autoComplete:t==="signin"?"current-password":"new-password"})]})]}),e.jsxs("button",{type:"submit",disabled:x,className:"mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-[13px] font-semibold text-white transition hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:opacity-60 dark:focus-visible:ring-offset-[#100B1E]",children:[x&&e.jsx("span",{className:"h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white","aria-hidden":"true"}),x?"Working…":t==="signin"?"Sign in":"Create account"]}),e.jsx("p",{className:"mt-3 text-center text-[11px] text-slate-500 dark:text-slate-400",children:"Local profile only — there is no server to send credentials to."})]})}function Ue(){return e.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[e.jsx(K,{mode:"signin",onSubmit:()=>new Promise(t=>setTimeout(t,900))}),e.jsx(K,{mode:"signup",error:"That email is already registered."})]})}const Ge=`import React from 'react';

type Props = { mode?: 'signin' | 'signup'; onSubmit?: (data: { email: string; password: string; name?: string }) => Promise<void> | void; error?: string };

export default function AuthForm({ mode = 'signin', onSubmit, error }: Props) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [show, setShow] = React.useState(false);
  const [localError, setLocalError] = React.useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)) { setLocalError('Enter a valid email address.'); return; }
    if (password.length < 8) { setLocalError('Password must be at least 8 characters.'); return; }
    setLoading(true);
    await onSubmit?.({ email, password, name });
    setLoading(false);
  };

  const field = 'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[13px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/50 dark:border-white/15 dark:bg-[#0D0919] dark:text-white';

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#100B1E]" noValidate>
      <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">{mode === 'signin' ? 'Sign in' : 'Create an account'}</h2>
      <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">{mode === 'signin' ? 'Welcome back. Your data stays on this device.' : 'No email is sent. This demo stores nothing.'}</p>

      {(error || localError) && (
        <div role="alert" className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[11.5px] text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">{localError || error}</div>
      )}

      <div className="mt-4 space-y-3">
        {mode === 'signup' && (
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-slate-700 dark:text-slate-200">Name</span>
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Omar Abdelaziz" autoComplete="name" />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block text-[11.5px] font-semibold text-slate-700 dark:text-slate-200">Email</span>
          <input className={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
        </label>
        <label className="block">
          <span className="mb-1 flex items-center justify-between text-[11.5px] font-semibold text-slate-700 dark:text-slate-200">
            Password
            <button type="button" onClick={() => setShow((s) => !s)} className="text-[10.5px] font-medium text-violet-600 hover:underline dark:text-violet-300">{show ? 'Hide' : 'Show'}</button>
          </span>
          <input className={field} type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} />
        </label>
      </div>

      <button type="submit" disabled={loading}
        className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-[13px] font-semibold text-white transition hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:opacity-60 dark:focus-visible:ring-offset-[#100B1E]">
        {loading && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
        {loading ? 'Working…' : mode === 'signin' ? 'Sign in' : 'Create account'}
      </button>
      <p className="mt-3 text-center text-[11px] text-slate-500 dark:text-slate-400">Local profile only — there is no server to send credentials to.</p>
    </form>
  );
}

export function Demo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <AuthForm mode="signin" onSubmit={() => new Promise((r) => setTimeout(r, 900))} />
      <AuthForm mode="signup" error="That email is already registered." />
    </div>
  );
}
`,_e={success:"border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100",error:"border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100",info:"border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-100",warning:"border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100"},Qe={success:"✓",error:"×",info:"i",warning:"!"};function T({tone:t="success",title:a,description:l,action:r,onClose:i}){return e.jsxs("div",{role:"status","aria-live":"polite",className:`flex w-full max-w-sm items-start gap-2.5 rounded-xl border p-3 shadow-lg ${_e[t]}`,children:[e.jsx("span",{"aria-hidden":"true",className:"mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-current/15 text-[10px] font-bold",children:Qe[t]}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("p",{className:"text-[12.5px] font-semibold",children:a}),l&&e.jsx("p",{className:"mt-0.5 text-[11.5px] opacity-80",children:l}),r&&e.jsx("button",{onClick:r.onClick,className:"mt-1.5 text-[11.5px] font-semibold underline underline-offset-2",children:r.label})]}),i&&e.jsx("button",{onClick:i,"aria-label":"Dismiss",className:"shrink-0 rounded p-0.5 opacity-60 hover:opacity-100",children:"×"})]})}function Xe(){const[t,a]=b.useState([]),l=r=>a(i=>[...i,{id:Date.now()+Math.random(),tone:r}]);return e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-2",children:["success","error","info","warning"].map(r=>e.jsx("button",{onClick:()=>l(r),className:"rounded-lg border border-slate-300 px-2.5 py-1 text-[11.5px] font-semibold capitalize text-slate-700 dark:border-white/15 dark:text-slate-200",children:r},r))}),e.jsxs("div",{className:"space-y-2",children:[e.jsx(T,{tone:"success",title:"Snippet saved",description:"It stays on this device.",onClose:()=>{}}),e.jsx(T,{tone:"error",title:"Could not read that PDF",description:"The file may be encrypted.",action:{label:"Try another file",onClick:()=>{}},onClose:()=>{}}),t.map(r=>e.jsx(T,{tone:r.tone,title:`A ${r.tone} notification`,onClose:()=>a(i=>i.filter(o=>o.id!==r.id))},r.id))]})]})}const Ye=`import React from 'react';

type Tone = 'success' | 'error' | 'info' | 'warning';
type Props = { tone?: Tone; title: string; description?: string; action?: { label: string; onClick: () => void }; onClose?: () => void };

const styles: Record<Tone, string> = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100',
  error: 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100',
  info: 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-100',
  warning: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100',
};
const glyph: Record<Tone, string> = { success: '✓', error: '×', info: 'i', warning: '!' };

export default function Toast({ tone = 'success', title, description, action, onClose }: Props) {
  return (
    <div role="status" aria-live="polite" className={\`flex w-full max-w-sm items-start gap-2.5 rounded-xl border p-3 shadow-lg \${styles[tone]}\`}>
      <span aria-hidden="true" className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-current/15 text-[10px] font-bold">{glyph[tone]}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-semibold">{title}</p>
        {description && <p className="mt-0.5 text-[11.5px] opacity-80">{description}</p>}
        {action && <button onClick={action.onClick} className="mt-1.5 text-[11.5px] font-semibold underline underline-offset-2">{action.label}</button>}
      </div>
      {onClose && <button onClick={onClose} aria-label="Dismiss" className="shrink-0 rounded p-0.5 opacity-60 hover:opacity-100">×</button>}
    </div>
  );
}

export function Demo() {
  const [items, setItems] = React.useState<{ id: number; tone: Tone }[]>([]);
  const push = (tone: Tone) => setItems((p) => [...p, { id: Date.now() + Math.random(), tone }]);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['success', 'error', 'info', 'warning'] as Tone[]).map((t) => (
          <button key={t} onClick={() => push(t)} className="rounded-lg border border-slate-300 px-2.5 py-1 text-[11.5px] font-semibold capitalize text-slate-700 dark:border-white/15 dark:text-slate-200">{t}</button>
        ))}
      </div>
      <div className="space-y-2">
        <Toast tone="success" title="Snippet saved" description="It stays on this device." onClose={() => {}} />
        <Toast tone="error" title="Could not read that PDF" description="The file may be encrypted." action={{ label: 'Try another file', onClick: () => {} }} onClose={() => {}} />
        {items.map((i) => <Toast key={i.id} tone={i.tone} title={\`A \${i.tone} notification\`} onClose={() => setItems((p) => p.filter((x) => x.id !== i.id))} />)}
      </div>
    </div>
  );
}
`,Ze={default:"bg-slate-300 dark:bg-white/25",success:"bg-emerald-500",warning:"bg-amber-500",danger:"bg-rose-500"};function et({items:t}){return e.jsx("ol",{className:"relative space-y-4 border-s border-slate-200 ps-5 dark:border-white/10",children:t.map((a,l)=>e.jsxs("li",{className:"relative",children:[e.jsx("span",{"aria-hidden":"true",className:`absolute -start-[25px] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-white dark:ring-[#100B1E] ${Ze[a.tone??"default"]}`}),e.jsxs("div",{className:"flex flex-wrap items-baseline gap-2",children:[e.jsx("p",{className:"text-[12.5px] font-semibold text-slate-900 dark:text-white",children:a.title}),e.jsx("time",{className:"text-[10.5px] font-mono text-slate-400",children:a.time})]}),a.body&&e.jsx("p",{className:"mt-0.5 text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-300",children:a.body})]},l))})}function tt(){return e.jsx(et,{items:[{title:"Deployed v1.0",time:"today 14:20",body:"87 tools and the component library shipped to the live URL.",tone:"success"},{title:"Component library rebuilt",time:"today 13:05",body:"15 components replaced the link directory."},{title:"Arabic pass fixed",time:"yesterday",body:"Breadcrumb showed the English tool name in RTL.",tone:"warning"},{title:"Build failed",time:"2 days ago",body:"Missing export in the icon map.",tone:"danger"}]})}const at=`import React from 'react';

type Item = { title: string; time: string; body?: string; tone?: 'default' | 'success' | 'warning' | 'danger' };
type Props = { items: Item[] };

const dot = { default: 'bg-slate-300 dark:bg-white/25', success: 'bg-emerald-500', warning: 'bg-amber-500', danger: 'bg-rose-500' };

export default function Timeline({ items }: Props) {
  return (
    <ol className="relative space-y-4 border-s border-slate-200 ps-5 dark:border-white/10">
      {items.map((it, i) => (
        <li key={i} className="relative">
          <span aria-hidden="true" className={\`absolute -start-[25px] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-white dark:ring-[#100B1E] \${dot[it.tone ?? 'default']}\`} />
          <div className="flex flex-wrap items-baseline gap-2">
            <p className="text-[12.5px] font-semibold text-slate-900 dark:text-white">{it.title}</p>
            <time className="text-[10.5px] font-mono text-slate-400">{it.time}</time>
          </div>
          {it.body && <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-300">{it.body}</p>}
        </li>
      ))}
    </ol>
  );
}

export function Demo() {
  return (
    <Timeline items={[
      { title: 'Deployed v1.0', time: 'today 14:20', body: '87 tools and the component library shipped to the live URL.', tone: 'success' },
      { title: 'Component library rebuilt', time: 'today 13:05', body: '15 components replaced the link directory.' },
      { title: 'Arabic pass fixed', time: 'yesterday', body: 'Breadcrumb showed the English tool name in RTL.', tone: 'warning' },
      { title: 'Build failed', time: '2 days ago', body: 'Missing export in the icon map.', tone: 'danger' },
    ]} />
  );
}
`,s=(t,a,l,r)=>({name:t,type:a,desc:l,def:r}),k=[{id:"button",name:"Button",category:"Actions",desc:"Five variants, three sizes, loading and disabled states, icon slot, full width.",src:te,Demo:ee,props:[s("variant","'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'","Visual style","'primary'"),s("size","'sm' | 'md' | 'lg'","Control height","'md'"),s("loading","boolean","Shows a spinner and sets aria-busy","false"),s("disabled","boolean","Blocks interaction","false"),s("full","boolean","Stretch to container width","false"),s("icon","ReactNode","Leading icon")],states:["default","hover","focus-visible","active","disabled","loading"]},{id:"badge",name:"Badge",category:"Data display",desc:"Six tones, two sizes, optional status dot.",src:le,Demo:re,props:[s("tone","'neutral' | 'violet' | 'success' | 'warning' | 'danger' | 'info'","Colour family","'neutral'"),s("size","'sm' | 'md'","Height and text size","'md'"),s("dot","boolean","Leading status dot","false")],states:["six tones","two sizes","with dot"]},{id:"input",name:"Text input",category:"Forms",desc:"Label, hint, error, icon slot, three sizes, disabled, required marker.",src:ne,Demo:oe,props:[s("label","string","Field label, wired with htmlFor"),s("error","string","Error message, sets aria-invalid"),s("hint","string","Helper text under the field"),s("size","'sm' | 'md' | 'lg'","Height","'md'"),s("disabled","boolean","Blocks input","false"),s("required","boolean","Adds the required marker")],states:["default","focus","error","disabled","with icon"]},{id:"select",name:"Select",category:"Forms",desc:"Native select with a custom chevron, error state and sizes.",src:pe,Demo:ce,props:[s("options","{ value: string; label: string }[]","Choices","—"),s("value","string","Controlled value"),s("onChange","(v: string) => void","Change handler"),s("error","string","Error message"),s("disabled","boolean","Blocks interaction","false")],states:["default","focus","error","disabled"]},{id:"switch",name:"Switch",category:"Forms",desc:'Accessible toggle with role="switch", label, description and sizes.',src:me,Demo:xe,props:[s("checked","boolean","On state","false"),s("onChange","(v: boolean) => void","Toggle handler"),s("label","string","Visible label, linked by id"),s("description","string","Secondary line"),s("size","'sm' | 'md'","Track size","'md'")],states:["off","on","focus-visible","disabled"]},{id:"alert",name:"Alert",category:"Feedback",desc:"Four tones, optional dismiss, optional action slot.",src:ge,Demo:he,props:[s("tone","'info' | 'success' | 'warning' | 'danger'","Semantic colour","'info'"),s("title","string","Headline","—"),s("dismissible","boolean","Shows a close button","false"),s("action","ReactNode","Inline action under the text")],states:["four tones","dismissible","with action"]},{id:"card",name:"Card",category:"Layout",desc:"Media, title, description, footer slots, optional hover lift.",src:fe,Demo:ve,props:[s("title","string","Heading"),s("description","string","Body copy"),s("media","ReactNode","Top media area"),s("footer","ReactNode","Bottom bar"),s("interactive","boolean","Hover lift and focus ring","false")],states:["default","interactive","with media"]},{id:"stat",name:"Stat",category:"Data display",desc:"Metric with delta chip, hint and an optional sparkline.",src:we,Demo:ke,props:[s("label","string","Metric name"),s("value","string","Formatted number"),s("delta",'{ value: string; direction: "up" | "down" }',"Change chip"),s("spark","number[]","Sparkline values")],states:["plain","with delta","with sparkline"]},{id:"avatar",name:"Avatar",category:"Data display",desc:"Initials fallback, four sizes, status dot, optional ring.",src:je,Demo:ye,props:[s("name","string","Used for initials and alt text"),s("src","string","Image URL"),s("size","'xs' | 'sm' | 'md' | 'lg'","Diameter","'md'"),s("status","'online' | 'away' | 'offline'","Status dot"),s("ring","boolean","Accent ring","false")],states:["initials","image","with status","ring"]},{id:"tabs",name:"Tabs",category:"Navigation",desc:"Underline and pill variants, counts, arrow-key navigation.",src:Ce,Demo:Se,props:[s("tabs","{ id: string; label: string; count?: number }[]","Tab definitions"),s("value","string","Controlled value"),s("variant","'underline' | 'pill'","Visual style","'underline'")],states:["underline","pill","focus","keyboard"]},{id:"table",name:"Data table",category:"Data display",desc:"Header, hover rows, status chips, selection and an empty state.",src:Re,Demo:De,props:[s("rows","Row[]","Data"),s("selectable","boolean","Row checkboxes","false"),s("empty","boolean","Renders the empty state","false"),s("onSelectionChange","(ids: number[]) => void","Selection callback")],states:["default","hover","selected","empty"]},{id:"modal",name:"Modal",category:"Overlays",desc:"Focus handling, Escape to close, backdrop click, footer slot.",src:Be,Demo:Pe,props:[s("open","boolean","Visibility","false"),s("onClose","() => void","Close handler"),s("title","string","Dialog title"),s("footer","ReactNode","Action row")],states:["open","closed","escape","backdrop"]},{id:"skeleton",name:"Skeleton",category:"Feedback",desc:"Text, table, card and avatar loading placeholders.",src:Te,Demo:Ae,props:[s("variant","'text' | 'card' | 'table' | 'avatar'","Shape","'text'"),s("lines","number","Line count","3")],states:["text","table","card","avatar"]},{id:"pagination",name:"Pagination",category:"Navigation",desc:"Windowed page numbers, previous/next, current page marked.",src:Ie,Demo:Ee,props:[s("page","number","Current page"),s("total","number","Page count"),s("onChange","(p: number) => void","Page change"),s("siblings","number","Pages either side of current","1")],states:["first page","middle","last page","disabled arrows"]},{id:"empty-state",name:"Empty state",category:"Feedback",desc:"Icon, title, explanation and one clear action.",src:Fe,Demo:Le,props:[s("title","string","Headline"),s("description","string","Explanation"),s("action","ReactNode","Primary action"),s("compact","boolean","Tighter padding","false")],states:["default","compact"]},{id:"command-palette",name:"Command palette",category:"Navigation",desc:"Search field, filtered list, arrow-key selection, groups and an empty state.",src:We,Demo:Me,props:[s("items","{ id: string; label: string; group?: string; hint?: string; icon?: string }[]","Searchable entries","—"),s("onSelect","(id: string) => void","Fired on click or Enter"),s("placeholder","string","Input placeholder","'Search or jump to…'"),s("emptyText","string","Shown when nothing matches","'No results'")],states:["empty query","filtered","keyboard selection","no results"]},{id:"stepper",name:"Stepper",category:"Navigation",desc:"Horizontal and vertical progress with complete, current and upcoming states.",src:Ke,Demo:Ve,props:[s("steps","string[]","Step labels","—"),s("current","number","Active index","—"),s("onStepClick","(i: number) => void","Makes steps clickable"),s("vertical","boolean","Vertical layout","false")],states:["complete","current","upcoming","vertical","clickable"]},{id:"dashboard-shell",name:"Dashboard shell",category:"Layout",desc:"Sidebar, top bar, content area and a user row, collapsing on small screens.",src:Je,Demo:He,props:[s("title","string","Page title in the top bar"),s("nav","{ label: string; active?: boolean }[]","Sidebar links"),s("user","string","Name in the sidebar footer","'Omar Abdelaziz'")],states:["desktop","mobile collapsed","active link"]},{id:"auth-form",name:"Auth form",category:"Auth",desc:"Sign in and sign up with inline validation, loading, error banner and password reveal.",src:Ge,Demo:Ue,props:[s("mode","'signin' | 'signup'","Which fields to show","'signin'"),s("onSubmit","(data) => Promise<void> | void","Receives email, password, name"),s("error","string","Server-side error to display")],states:["default","validation error","loading","password shown","signup"]},{id:"toast",name:"Toast",category:"Feedback",desc:"Four tones, description, inline action and dismiss.",src:Ye,Demo:Xe,props:[s("tone","'success' | 'error' | 'info' | 'warning'","Semantic colour","'success'"),s("title","string","Headline","—"),s("description","string","Second line"),s("action","{ label: string; onClick: () => void }","Inline action"),s("onClose","() => void","Shows a dismiss button")],states:["four tones","with action","dismissible"]},{id:"timeline",name:"Timeline",category:"Data display",desc:"Event list on a vertical rail with tones and timestamps.",src:at,Demo:tt,props:[s("items",'{ title: string; time: string; body?: string; tone?: "default" | "success" | "warning" | "danger" }[]',"Events","—")],states:["default","success","warning","danger"]}],st=Array.from(new Set(k.map(t=>t.category)));function rt(t){let a=t;return a=a.replace(/^import React from 'react';\n/,""),a=a.replace(/type Props = \{[\s\S]*?\};\n\n?/,""),a=a.replace(/\}\s*:\s*Props\)/g,"})"),a=a.replace(/\(\{\s*([^}]*)\}\s*:\s*Props\)/g,"({ $1 })"),a=a.replace(/: React\.ReactNode/g,"").replace(/: React\.ReactNode\[\]/g,""),a=a.replace(/export function Demo\(\)[\s\S]*$/,""),a.trim()}function lt(){const t=b.useRef(null),[a,l]=b.useState(!1);return b.useEffect(()=>{const r=t.current;if(!r||a)return;const i=new IntersectionObserver(o=>{o[0].isIntersecting&&(l(!0),i.disconnect())},{rootMargin:"400px"});return i.observe(r),()=>i.disconnect()},[a]),[t,a]}const q={Actions:["Actions","إجراءات"],"Data display":["Data display","عرض البيانات"],Forms:["Forms","نماذج"],Feedback:["Feedback","تنبيهات"],Layout:["Layout","تخطيط"],Navigation:["Navigation","تنقل"],Overlays:["Overlays","طبقات"],Auth:["Auth","تسجيل الدخول"]},H=(t,a)=>q[t]?q[t][a==="en"?0:1]:t;function nt(){const{lang:t}=U(),a=G(),[l,r]=w.useState(""),[i,o]=w.useState("All"),[n,d]=w.useState("dark"),[p,x]=w.useState({}),m=w.useMemo(()=>k.filter(c=>{if(i!=="All"&&c.category!==i)return!1;const u=l.trim().toLowerCase();return!u||`${c.name} ${c.category} ${c.desc} ${c.states.join(" ")}`.toLowerCase().includes(u)}),[l,i]);return e.jsxs("div",{className:"space-y-5",children:[e.jsxs("div",{className:"panel p-5",children:[e.jsxs("div",{className:"flex flex-wrap items-start gap-3",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("h1",{className:"text-[20px] font-bold tracking-[-0.02em]",children:t==="en"?"React components":"مكوّنات React"}),e.jsx("p",{className:"text-[12px] text-[color:var(--mid)] mt-1 max-w-[620px]",children:t==="en"?`${E(k.length)} components, written for this app. Each one is rendered live below with its real source: React + Tailwind, no dependencies, no build step to try. Copy the file and it runs.`:`${E(k.length)} مكوّنًا مكتوبة لهذا التطبيق. كل واحد معروض حيًا مع كوده الحقيقي: React و Tailwind بلا تبعيات.`})]}),e.jsx("div",{className:"ms-auto flex items-center gap-2",children:e.jsxs("button",{onClick:()=>d(n==="dark"?"light":"dark"),className:"btn btn-sm","aria-label":"Toggle preview theme",children:[e.jsx(I,{name:n==="dark"?"Sun":"Moon",size:12})," ",n==="dark"?t==="en"?"Light preview":"معاينة فاتحة":t==="en"?"Dark preview":"معاينة داكنة"]})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 mt-4",children:[e.jsxs("div",{className:"relative",children:[e.jsx(I,{name:"SearchCheck",size:14,className:"absolute start-3 top-1/2 -translate-y-1/2 text-[color:var(--low)]"}),e.jsx("input",{value:l,onChange:c=>r(c.target.value),placeholder:t==="en"?"Search components, states…":"ابحث في المكوّنات…",className:"input !ps-8 !w-[240px] !h-9"})]}),["All",...st].map(c=>e.jsxs("button",{onClick:()=>o(c),className:`chip ${i===c?"chip-active":""}`,children:[c==="All"?t==="en"?"All":"الكل":H(c,t)," ",e.jsx("span",{className:"opacity-60 font-mono",children:c==="All"?k.length:k.filter(u=>u.category===c).length})]},c))]})]}),m.length===0&&e.jsx("p",{className:"text-center text-[12px] text-[color:var(--low)] py-8",children:t==="en"?"No component matches that search.":"لا مكوّن يطابق البحث."}),m.map(c=>{const u=p[c.id]||"preview",C=rt(c.src);return e.jsx(it,{c,active:u,jsx:C,theme:n,lang:t,tab:p,setTab:x,toast:a},c.id)})]})}function it({c:t,active:a,jsx:l,theme:r,lang:i,tab:o,setTab:n,toast:d}){const[p,x]=lt();return e.jsxs("section",{ref:p,className:"panel overflow-hidden",children:[e.jsxs("header",{className:"flex flex-wrap items-center gap-2 px-4 py-3 border-b border-[color:var(--line)]",children:[e.jsx("h2",{className:"text-[14px] font-semibold",children:t.name}),e.jsx("span",{className:"chip !h-[20px] !text-[9.5px] !px-2",children:H(t.category,i)}),e.jsx("div",{className:"flex flex-wrap gap-1 ms-1",children:t.states.map(m=>e.jsx("span",{className:"text-[9.5px] text-[color:var(--low)] font-mono border border-[color:var(--line)] rounded px-1.5 py-0.5",children:m},m))}),e.jsxs("div",{className:"ms-auto flex items-center gap-1.5",children:[e.jsx($,{text:t.src,label:"Copy TSX"}),e.jsx($,{text:`import ${t.name.replace(/\s+/g,"")} from './${t.id}';`,label:"Import"})]})]}),e.jsxs("div",{className:"px-4 pt-3",children:[e.jsx("p",{className:"text-[12px] text-[color:var(--mid)]",children:t.desc}),e.jsx("div",{className:"mt-3",children:e.jsx(_,{value:a,onChange:m=>n({...o,[t.id]:m}),tabs:[{id:"preview",label:i==="en"?"Live preview":"معاينة حية"},{id:"code",label:"TSX"},{id:"jsx",label:"JSX"},{id:"props",label:"Props"}]})})]}),a==="preview"&&e.jsxs("div",{className:"p-4",children:[e.jsx("div",{"data-theme":r,dir:i==="ar"?"rtl":"ltr",className:`rounded-xl border p-5 ${r==="dark"?"border-white/10 bg-[#0A0616]":"border-slate-200 bg-white"}`,children:x?e.jsx(t.Demo,{}):e.jsx("div",{className:"h-24 animate-pulse rounded-lg bg-black/5 dark:bg-white/5","aria-hidden":"true"})}),e.jsx("p",{className:"mt-2 text-[10.5px] text-[color:var(--low)]",children:i==="en"?"Interactive: hover, focus with Tab, click. Switches with the site language for RTL.":"تفاعلية: مرّر وتركيز بـ Tab واضغط. تتبع لغة الموقع للاتجاه."})]}),a==="code"&&e.jsxs("div",{className:"p-4",children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsxs("span",{className:"label",children:[t.id,".tsx · ",E(t.src.length)," chars · MIT"]}),e.jsxs("div",{className:"flex gap-1.5",children:[e.jsx($,{text:t.src}),e.jsx(Q,{size:"sm",onClick:()=>{const m=document.createElement("a");m.href=URL.createObjectURL(new Blob([t.src],{type:"text/plain"})),m.download=`${t.id}.tsx`,m.click(),d("Downloaded")},children:e.jsx(I,{name:"Download",size:12})})]})]}),e.jsx("pre",{className:"code max-h-[420px]",children:t.src}),e.jsx("p",{className:"text-[10.5px] text-[color:var(--low)] mt-2",children:"Dependencies: none beyond React. Tailwind classes only, with dark: variants driven by a data-theme attribute."})]}),a==="jsx"&&e.jsxs("div",{className:"p-4",children:[e.jsxs("div",{className:"flex items-center justify-between mb-2",children:[e.jsxs("span",{className:"label",children:[t.id,".jsx · types stripped"]}),e.jsx($,{text:l})]}),e.jsx("pre",{className:"code max-h-[420px]",children:l}),e.jsx("p",{className:"text-[10.5px] text-[color:var(--low)] mt-2",children:"Same component without TypeScript annotations, for plain JSX projects."})]}),a==="props"&&e.jsxs("div",{className:"p-4 overflow-x-auto",children:[e.jsxs("table",{className:"w-full text-[11.5px]",children:[e.jsx("thead",{className:"text-[color:var(--low)]",children:e.jsxs("tr",{children:[e.jsx("th",{className:"text-start p-2 font-semibold",children:"Prop"}),e.jsx("th",{className:"text-start p-2 font-semibold",children:"Type"}),e.jsx("th",{className:"text-start p-2 font-semibold",children:"Default"}),e.jsx("th",{className:"text-start p-2 font-semibold",children:"Description"})]})}),e.jsx("tbody",{children:t.props.map(m=>e.jsxs("tr",{className:"border-t border-[color:var(--line)]",children:[e.jsx("td",{className:"p-2 font-mono text-[#C4B5FD]",children:m.name}),e.jsx("td",{className:"p-2 font-mono text-[color:var(--mid)]",children:m.type}),e.jsx("td",{className:"p-2 font-mono text-[color:var(--low)]",children:m.def??"—"}),e.jsx("td",{className:"p-2 text-[color:var(--mid)]",children:m.desc})]},m.name))})]}),e.jsx("p",{className:"text-[10.5px] text-[color:var(--low)] mt-2",children:"License: MIT, written for DevVault. No attribution required."})]})]})}export{nt as ComponentsPage};

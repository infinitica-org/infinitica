"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Cube } from "./art";

const links = [["/research","Research"],["/engineering","Engineering"],["/about","About"]];

export function Brand(){
  return <a className="brand" href="/#home" aria-label="Infinitica home"><Cube/></a>;
}

export default function Header({partner=false}:{partner?:boolean}){
  const path=usePathname();
  const [open,setOpen]=useState(false);
  return <header onKeyDown={e=>{if(e.key==="Escape") setOpen(false)}}>
    <div className="shell bar" onClick={e=>{if((e.target as Element).closest("a"))setOpen(false)}}>
      <Brand/>
      <nav id="navigation" className={open?"open":""}>
        {links.map(([href,label])=><a key={href} href={href} aria-current={path===href?"page":undefined}>{label}</a>)}
      </nav>
      <a className="button dark small" href={partner ? "#enquiry" : "/contact"}>Partner with us <span>↗</span></a>
      <button aria-controls="navigation" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>{open?"×":"☰"}</button>
    </div>
  </header>;
}

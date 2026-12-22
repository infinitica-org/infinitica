"use client";

import { useState } from "react";
import { Cube } from "./art";

export function Brand(){
  return <a className="brand" href="/#home" aria-label="Infinitica home"><Cube/></a>;
}

export default function Header({partner=false}:{partner?:boolean}){
  const [open,setOpen]=useState(false);
  return <header onKeyDown={e=>{if(e.key==="Escape") setOpen(false)}}>
    <div className="shell bar" onClick={e=>{if((e.target as Element).closest("a"))setOpen(false)}}>
      <Brand/>
      <nav id="navigation" className={open?"open":""}>
        <a href="/#research">Research</a>
        <a href="/#engineering">Engineering</a>
        <a href="/#about">About</a>
      </nav>
      <a className="button dark small" href={partner ? "#enquiry" : "/contact"}>Partner with us <span>↗</span></a>
      <button aria-controls="navigation" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>{open?"×":"☰"}</button>
    </div>
  </header>;
}

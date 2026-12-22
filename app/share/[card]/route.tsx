import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return [{card:"company"}, {card:"partner"}];
}

export async function GET(_: Request, {params}: {params: Promise<{card:string}>}) {
  const partner = (await params).card === "partner";
  const font = (style: string) => readFile(join(process.cwd(), "node_modules/@fontsource/instrument-serif/files", "instrument-serif-latin-400-"+style+".woff"));
  const [normal,italic] = await Promise.all([font("normal"),font("italic")]);
  return new ImageResponse(
    <div style={{display:"flex",width:"100%",height:"100%",flexDirection:"column",alignItems:"center",justifyContent:"center",color:"#1b1c2a",backgroundImage:"linear-gradient(180deg,#dae6ff,#c3cefa 26%,#e3dffa 48%,#ffcfaf 78%,#fff9ed)"}}>
      <svg width="62" height="72" viewBox="0 0 64 74" fill="none" stroke="#1b1c2a" strokeWidth="1.6">
        <path d="M32 2 62 19.5V54.5L32 72 2 54.5V19.5Z M32 2V21L18.5 29V45L2 54.5M32 21 45.5 29V45L62 54.5M2 19.5 32 37 62 19.5M32 37V72M18.5 45 32 53 45.5 45"/>
        <path d="M18.5 29 32 37V53L18.5 45Z" fill="#1b1c2a"/>
      </svg>
      <div style={{fontSize:26,letterSpacing:6,marginTop:18,marginBottom:36}}>INFINITICA</div>
      <div style={{fontFamily:"Instrument",fontSize:110,lineHeight:1}}>{partner?"Let’s advance intelligence":"Engineering the future"}</div>
      <div style={{fontFamily:"Instrument",fontStyle:"italic",fontSize:110,lineHeight:1}}>{partner?"together.":"of intelligence."}</div>
      <div style={{fontSize:28,marginTop:40}}>{partner?"Partner with Infinitica":"AI Engineering & Research"}</div>
    </div>,
    {width:1200,height:630,fonts:[
      {name:"Instrument",data:normal,style:"normal"},
      {name:"Instrument",data:italic,style:"italic"},
    ]},
  );
}

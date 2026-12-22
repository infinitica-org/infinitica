export function Cube() {
  return <svg aria-hidden="true" viewBox="0 0 64 74" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round">
    <path d="M32 2 62 19.5V54.5L32 72 2 54.5V19.5Z"/>
    <path d="M32 2V21L18.5 29V45L2 54.5M32 21 45.5 29V45L62 54.5M2 19.5 32 37 62 19.5M32 37V72M18.5 45 32 53 45.5 45"/>
    <path d="M18.5 29 32 37V53L18.5 45Z" fill="currentColor"/>
  </svg>;
}

// Interpolate cubic contours between each pair of ridgelines.
const ridges = [
  [0,100, 220,32, 350,450, 755,400, 1120,355, 1240,44, 1440,110],
  [0,315, 320,420, 360,205, 755,410, 1080,575, 1150,200, 1440,235],
  [0,388, 260,146, 520,594, 755,488, 990,382, 1220,226, 1440,425],
  [0,540, 270,590, 490,530, 755,565, 1000,600, 1230,600, 1440,540],
];

export function Landscape() {
  return <svg className="landscape" aria-hidden="true" viewBox="0 0 1440 600" preserveAspectRatio="none">
    <defs>
      <linearGradient id="ink">
        <stop stopColor="#625aab"/><stop offset=".27" stopColor="#b67786"/>
        <stop offset=".5" stopColor="#e58154"/><stop offset=".74" stopColor="#9777ae"/>
        <stop offset="1" stopColor="#505fb8"/>
      </linearGradient>
    </defs>
    {ridges.slice(0,-1).map((ridge,k)=>
      <g key={k} fill="none" stroke="url(#ink)" strokeWidth=".85" opacity=".61">
        {Array.from({length:45},(_,i)=>{
          const t=i/45;
          const points=ridge.map((v,j)=>Math.round(v+(ridges[k+1][j]-v)*t));
          return <path key={i} d={`M0 ${points[1]}C${points.slice(2).join(" ")}`}/>;
        })}
      </g>)}
  </svg>;
}

export function Figure({index}:{index:number}) {
  return <svg aria-hidden="true" viewBox="-150 -105 300 210" className="figure">
    <g fill="none" stroke="currentColor" strokeWidth=".75">
      {Array.from({length:32},(_,i)=>{
        const angle = i * 180 / 32;
        switch(index%3){
          case 0: return <ellipse key={i} rx="87" ry="36" transform={`rotate(${angle})`}/>;
          case 1: return <path key={i} transform={`translate(0 ${i*3-46})`} d="M-86 0 0 -45 86 0 0 45Z"/>;
          default: return <rect key={i} x="-65" y="-65" width="130" height="130" rx="19" transform={`rotate(${angle/2}) scale(${1-i*.023})`}/>;
        }
      })}
    </g>
  </svg>;
}

export function Stack() {
  return <svg aria-hidden="true" className="stack" viewBox="0 0 400 330" stroke="currentColor" strokeWidth=".9">
    {["#d9c5fa","#ffc29d","#ffe3bd","#bdcafa"].reverse().map((fill,i)=>
      <g key={fill} transform={`translate(200 ${246-i*54})`}>
        <path d="M-165 0 0 82 165 0 0-82Z" fill={fill} fillOpacity=".82"/>
        {Array.from({length:7},(_,j)=>{
          const t=(j+1)/8;
          return <path key={j} fill="none" opacity=".4" d={`M${-165+165*t} ${82*t} ${165*t} ${-82+82*t}`}/>;
        })}
      </g>)}
  </svg>;
}

export type Section = "research" | "engineering" | "about";

export function Emblem({section}: {section:Section}) {
  return <svg viewBox="-48 -48 96 96" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
    {section === "research" ? <g className="orbits">
      {Array.from({length:6},(_,i)=><ellipse key={i} rx="43" ry="15" transform={`rotate(${30*i})`}/>)}
      <circle r="5" fill="currentColor"/><circle cx="43" r="3" fill="currentColor"/>
    </g> : section === "engineering" ? [-1.5,-.5,.5,1.5].map((offset,i)=>
      <g key={i} transform={`translate(0 ${offset*13})`}>
        <path className="plate" style={{animationDelay:`${i*.12}s`}} fill={i===1?"currentColor":"#ffe7d7"} d="M-37 0 0 -19 37 0 0 19Z"/>
      </g>) : [1,.71,.42].map((scale,i)=>
      <g key={i} transform={`scale(${scale})`}>
        <path className="rings" style={{animationDelay:`${i*.35}s`}} strokeWidth={1.45/scale} d="M0 -44 38 -22V22L0 44 -38 22V-22Z M0 0 38 -22M0 0 -38 -22M0 0V44"/>
      </g>)}
  </svg>;
}

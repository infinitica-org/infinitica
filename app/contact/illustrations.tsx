export function Convergence(){
  return <svg aria-hidden="true" className="converge" viewBox="0 0 180 80" fill="none" stroke="currentColor" strokeWidth="1.4">
    <g className="left-half"><path d="M90 4 59 22v36l31 18M59 22l31 18v36M59 58l17-10V32l14-8V4"/>
      <path d="M76 32l14 8v16l-14-8z" fill="currentColor"/></g>
    <g className="right-half"><path d="M90 4l31 18v36L90 76M121 22 90 40M121 58l-17-10V32L90 24M104 48l-14 8"/></g>
  </svg>
}

export function Skyline({index}:{index:number}){
  const campus=index===2;
  const towers=index===1;
  return <svg viewBox="0 0 340 160" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
    <circle cx={towers?86:246} cy="54" r="27" fill="#fff6df" stroke="none"/>
    {Array.from({length:8},(_,i)=><path key={i} opacity=".38" d={`M0 ${76+i*6} Q52 ${32+i*7} 108 ${82+i*4} T242 ${80+i*5} T340 ${67+i*7}`}/>)}
    <path d="M12 137H328M66 142H264"/>
    {towers ? [0,1,2].map((n)=>{
      const x=83+n*53,y=[75,25,55][n];
      return <g key={x} transform={`translate(${x} ${y})`}>
        <path fill="#fff7ec" d={`M0 ${137-y}V8L36 0l17 8V${137-y}Z`}/>
        <path d={`M36 0V${137-y}`}/>
        {Array.from({length:Math.floor((128-y)/7)},(_,j)=><path key={j} d={`M0 ${15+j*7}l36 -7 17 7`}/>)}
      </g>
    }) : <g fill="#fff7ef">
      <path d="M51 137V88H289V137ZM44 88l24-17h204l24 17Z"/>
      {Array.from({length:11},(_,j)=><path key={j} transform={`translate(${64+j*20} 0)`} d="M0 137V106a6 6 0 0 1 12 0v31Z"/>)}
      <path d="M137 137V68H203V137ZM127 68l43-27 43 27ZM152 137V98a18 18 0 0 1 36 0v39Z"/>
      {campus ? <circle cx="170" cy="57" r="6"/> : <path d="M158 48V35a12 12 0 0 1 24 0v13l-12-7ZM170 23V13"/>}
      <path d="M132 72H208M140 77H200M162 137V102H178V137M170 102V137"/>
    </g>}
    {[34,306].map(x=><g key={x} transform={`translate(${x} 0)`}>
      <ellipse cy="105" rx="11" ry="23" fill="#fff9ed"/><path d="M0 97V137M0 112l-6-7M0 119l6-7"/>
    </g>)}
  </svg>
}

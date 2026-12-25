'use client';
import {useState} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';
import {useApp} from './context';
import s from './home-profit-style.module.css';
import mm from '../../public/data/market-momentum.json';
/* Market Momentum — right dark card. Solid blue line = Google Trends search interest per automation service (weekly, 12 months);
   dotted amber line = the top-10% level of the last 12 months (90th percentile). Three slides: CRM automation · AI agents · workflow automation.
   Line + gradient area + horizontal gridlines follow the shadcncraft hero-time-series-1 block. */
function MomentumChart({topic,ko}:{topic:any;ko:boolean}){
 const pts:any[]=topic.weeks||[];
 const W=340,H=118,L=5,R=5,T=10,B=20;
 const nx=(i:number)=>L+(i/Math.max(1,pts.length-1))*(W-L-R);
 const ny=(v:number)=>T+(1-Math.max(0,Math.min(100,v))/100)*(H-T-B);
 let d='M '+nx(0).toFixed(1)+' '+ny(pts[0]?.v||0).toFixed(1);
 for(let i=1;i<pts.length;i++){const x0=nx(i-1),y0=ny(pts[i-1].v),x1=nx(i),y1=ny(pts[i].v),cx=(x0+x1)/2; d+=' C '+cx.toFixed(1)+' '+y0.toFixed(1)+', '+cx.toFixed(1)+' '+y1.toFixed(1)+', '+x1.toFixed(1)+' '+y1.toFixed(1);}
 const area=d+' L '+nx(pts.length-1).toFixed(1)+' '+(H-B)+' L '+nx(0).toFixed(1)+' '+(H-B)+' Z';
 const gid='mm-grad-'+topic.id;
 const thrY=ny(topic.threshold);
 const ticks=pts.length>4?[0,Math.round((pts.length-1)/4),Math.round((pts.length-1)/2),Math.round((pts.length-1)*3/4),pts.length-1]:[0,pts.length-1];
 const mon=(ds:string)=>new Intl.DateTimeFormat(ko?'ko-KR':'en-US',{month:'short',timeZone:'UTC'}).format(new Date(ds+'T00:00:00Z'));
 const lastP=pts[pts.length-1];
 return <div style={{flex:'1 1 auto',minHeight:0,display:'flex',alignItems:'stretch'}}>
  <svg viewBox={'0 0 '+W+' '+H} style={{width:'100%',height:'auto',display:'block'}} role="img" aria-label={ko?topic.ko+' 최근 12개월 검색 관심도 추이와 상위 10% 기준선':topic.en+' search interest over the last 12 months with the top-10% line'}>
   <defs><linearGradient id={gid} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#4c91ff" stopOpacity=".34"/><stop offset="100%" stopColor="#4c91ff" stopOpacity="0"/></linearGradient></defs>
   {[25,50,75,100].map(v=><line key={v} x1={L} x2={W-R} y1={ny(v)} y2={ny(v)} stroke="#2b2b2b" strokeWidth="1"/>)}
   <line x1={L} x2={W-R} y1={H-B} y2={H-B} stroke="#333" strokeWidth="1"/>
   <line x1={L} x2={W-R} y1={thrY} y2={thrY} stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="4 4"/>
   <text x={W-R-2} y={thrY-4} textAnchor="end" style={{fontSize:9.5,fill:'#fbbf24'}}>{'Top 10% · '+topic.threshold}</text>
   <path d={area} fill={'url(#'+gid+')'}/>
   <path d={d} fill="none" stroke="#4c91ff" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/>
   {lastP&&<circle cx={nx(pts.length-1)} cy={ny(lastP.v)} r="2.6" fill="#4c91ff"/>}
   {ticks.map(i=><text key={i} x={nx(i)} y={H-5} textAnchor={i===0?'start':i===pts.length-1?'end':'middle'} style={{fontSize:9.5,fill:'#8a8a8a'}}>{pts[i]?mon(pts[i].d):''}</text>)}
  </svg>
 </div>;
}
export function PmMarketMomentum(){
 const {lang}=useApp(); const ko=lang==='ko', t=(en:string,kr:string)=>ko?kr:en;
 const [i,setI]=useState(0);
 const topics:any[]=(mm as any).topics||[];
 const topic=topics[i];
 const up=Number(topic.change4w)>=0;
 return <section className={s.pattern+' '+s.kpiGoal} data-growth-pattern data-pm-market-momentum aria-label={t('Market Momentum','마켓 모멘텀')}>
  <div className={s.patternHead}>
   <span className={s.kpiTitleGroup}><h2>Market Momentum</h2><a className={s.kpiSourceTiny} href={(mm as any).sourceUrl} target="_blank" rel="noreferrer" title={t('Source: Google Trends (worldwide, weekly, 12 months)','출처: Google Trends (전 세계, 주간, 12개월)')}>Google Trends</a></span>
   <div>
    <button aria-label={t('Previous topic','이전 주제')} onClick={()=>setI(v=>(v+topics.length-1)%topics.length)}><ChevronLeft size={14}/></button>
    <span>{i+1} / {topics.length}</span>
    <button aria-label={t('Next topic','다음 주제')} onClick={()=>setI(v=>(v+1)%topics.length)}><ChevronRight size={14}/></button>
   </div>
  </div>
  <div style={{display:'flex',alignItems:'baseline',gap:8}}>
   <div className={s.kpiValue} aria-live="polite">{topic.last}</div>
   <span style={{fontSize:12,fontWeight:600,color:up?'#4ade80':'#f87171'}}>{up?'+':''}{topic.change4w}%</span>
   <span style={{fontSize:11,color:'#8f8f8f'}}>{t('vs prior 4 weeks','직전 4주 대비')}</span>
  </div>
  <div style={{fontSize:12,lineHeight:'16px',color:'#9a9a9a',marginTop:-2}}>{ko?topic.ko:topic.en} · {t('search interest, last 12 months','최근 12개월 검색 관심도')}</div>
  <MomentumChart topic={topic} ko={ko}/>
  <div style={{display:'flex',gap:12,alignItems:'center',fontSize:10.5,color:'#9a9a9a',whiteSpace:'nowrap'}}>
   <span style={{display:'inline-flex',alignItems:'center',gap:5}}><i style={{width:14,borderTop:'2px solid #4c91ff'}}/>{t('Search interest','검색 관심도')}</span>
   <span style={{display:'inline-flex',alignItems:'center',gap:5}}><i style={{width:14,borderTop:'2px dashed #fbbf24'}}/>{t('Top-10% line (12m)','최근 12개월 상위 10% 기준선')}</span>
  </div>
 </section>;
}

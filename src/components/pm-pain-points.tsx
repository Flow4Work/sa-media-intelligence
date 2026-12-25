'use client';
import {useApp} from './context';
import s from './home-profit-style.module.css';
import pp from '../../public/data/automation-pain-points.json';
/* Automation-platform pain points: topic counts from low-star Trustpilot reviews of Zapier, Make, n8n, IFTTT and Pabbly. Same card CSS as the Overview cards. */
export function PmPainPoints(){
 const {lang}=useApp(); const ko=lang==='ko', t=(en:string,kr:string)=>ko?kr:en;
 const d:any=pp;
 return <section className={s.card} data-pm-pain-points style={{minHeight:320}}>
  <div className={s.head}><h2>{t('Platform pain points','플랫폼 불만 지점')}</h2><div className={s.summaryMeta}><a className={s.summarySource} href={d.sourceUrl} target="_blank" rel="noreferrer" title={t(d.source,'자동화 플랫폼 저평점 리뷰')}>Trustpilot</a><a className={s.period} href={d.sourceUrl} target="_blank" rel="noreferrer">{t('2026.12 · '+d.total+' low-star reviews','2026.12 · 저평점 리뷰 '+d.total+'건')}</a></div></div>
  <div className={s.channelHero}><strong>{d.topics[0].share.toFixed(1)}%</strong><span>{t(d.topics[0].en,d.topics[0].ko)} · {d.topics[0].count}</span></div>
  <div className={s.channelList} style={{display:'grid',gridTemplateColumns:'minmax(88px,max-content) minmax(0,1fr) 44px',gap:'3px 10px'}}>
   {d.topics.map((row:any)=><div className={s.channelRow} key={row.id} style={{display:'grid',gridTemplateColumns:'subgrid',gridColumn:'1 / -1'}}><span>{t(row.en,row.ko)}</span><div className={s.channelTrack} aria-hidden="true"><i style={{width:Math.min(100,row.share*2)+'%'}}/></div><strong>{row.count}</strong></div>)}
  </div>
  <div style={{display:'flex',flexDirection:'column',gap:8,marginTop:6}}>
   {d.quotes.slice(0,3).map((q:any,i:number)=><div key={i} style={{borderTop:'1px solid var(--db-border)',paddingTop:8}}>
     <div style={{fontSize:11,color:'var(--db-muted)'}}>{q.company} · {q.rating}★ · {q.date}</div>
     <p style={{margin:'2px 0 0',fontSize:12,lineHeight:'17px'}}>{ko?q.ko:q.en}</p>
   </div>)}
  </div>
  <div className={s.channelTotal}><span>{t('Platforms reviewed','리뷰 수집 플랫폼')}</span><strong>{Object.keys(d.companies).length}</strong></div>
 </section>;
}

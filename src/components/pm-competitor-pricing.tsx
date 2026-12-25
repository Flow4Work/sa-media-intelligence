'use client';
import {useApp} from './context';
import s from './home-profit-style.module.css';
import cp from '../../public/data/competitor-pricing.json';
/* Competitor automation agencies and their published pricing (from the company-research file). Same card shell as the Overview cards. */
export function PmCompetitorPricing(){
 const {lang}=useApp(); const ko=lang==='ko', t=(en:string,kr:string)=>ko?kr:en;
 const items:any[]=(cp as any).items||[];
 const priced=items.filter((c:any)=>c.price).length;
 return <section className={s.card} data-pm-competitor-pricing style={{minHeight:320}}>
  <div className={s.head}><h2>{t('Competitor pricing','경쟁사 요금')}</h2><div className={s.summaryMeta}><a className={s.summarySource} href="https://www.samedia.io/services/ai-development-automation" target="_blank" rel="noreferrer">{t('Pricing pages','요금 페이지')}</a><a className={s.period} target="_blank" rel="noreferrer">{t('2026.12 · '+priced+' of '+items.length+' publish prices','2026.12 · '+items.length+'곳 중 '+priced+'곳 공개')}</a></div></div>
  <div className={s.channelHero}><strong>{priced}/{items.length}</strong><span>{t('agencies with public pricing','곳이 요금을 공개')}</span></div>
  <ul style={{listStyle:'none',margin:0,padding:0,display:'flex',flexDirection:'column',gap:7}}>
   {items.slice(0,7).map((c:any)=><li key={c.name} style={{borderTop:'1px solid var(--db-border)',paddingTop:6}}>
     <div style={{display:'flex',justifyContent:'space-between',gap:8,alignItems:'baseline'}}><a href={c.url} target="_blank" rel="noreferrer" style={{fontSize:12.5,fontWeight:600,color:'inherit',textDecoration:'none'}}>{c.name}</a><span style={{fontSize:10.5,color:'var(--db-muted)'}}>{c.domain}</span></div>
     <div style={{fontSize:11.5,lineHeight:'15px',color:'var(--db-muted)'}}>{c.price||t('No public pricing','가격 비공개')}</div>
   </li>)}
  </ul>
 </section>;
}

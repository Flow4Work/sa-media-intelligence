'use client';
import {useApp} from './context';
import s from './home-profit-style.module.css';
import data from '../../public/data/industry-demand.json';
/* Automation demand by industry — U.S. Census Bureau BTOS: share of U.S. businesses using AI (SI) in any business function in the last two weeks, by sector.
   Same rows/bars card design as the Acquisition mix card. */
export function PmIndustryDemand(){
 const {lang}=useApp(); const ko=lang==='ko', t=(en:string,kr:string)=>ko?kr:en;
 const d:any=data; const rows:any[]=d.industries;
 const top=rows[0];
 return <section className={s.card} data-acquisition-mix data-industry-radar>
  <div className={s.head}><h2>{t('Automation demand by industry','산업별 자동화 수요')}</h2><div className={s.summaryMeta}><a className={s.summarySource} href={d.sourceUrl} target="_blank" rel="noreferrer" title={t(d.definition,d.definitionKo)}>U.S. Census Bureau</a><a className={s.period} href={d.sourceUrl} target="_blank" rel="noreferrer" title={t(d.periodNote,'BTOS 2026년 11월 16–29일 조사, 12월 17일 발표')}>{d.period}</a></div></div>
  <div className={s.channelHero}><strong>{top.value.toFixed(1)}%</strong><span>{t(top.en,top.ko)}</span></div>
  <div className={s.channelList}>
   {rows.map((row:any)=><div className={s.channelRow} key={row.id}><span title={t(row.note,row.noteKo)}>{t(row.en,row.ko)}</span><div className={s.channelTrack} aria-hidden="true"><i style={{width:Math.min(100,row.value)+'%'}}/></div><strong>{row.value.toFixed(1)}%</strong></div>)}
  </div>
 </section>;
}

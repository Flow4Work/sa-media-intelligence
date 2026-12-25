'use client';
import {useApp} from './context';
import shared from './home-dashboard.module.css';
import s from './home-profit-style.module.css';
import {PmEmergingDemand} from './pm-emerging-demand';
import {PmIndustryDemand} from './pm-industry-demand';
import {PmProductBenchmark} from './pm-product-benchmark';
import {HomeGrowthChat} from './home-growth-chat';
import {HomeReviewList} from './reviews';
import {HomeCompetitorBenchmark} from './home-competitor-benchmark';
/* PM-mode Overview: Emerging Automation Demand · Automation demand by industry (U.S. Census BTOS) · Product Benchmark (matrix card, 6127 design) ·
   Customer Pain Points (review-list design) · Competitor traffic (Vaneform) · AI Agent. */
export function PmHome(){
 const {lang}=useApp(); const ko=lang==='ko', t=(en:string,kr:string)=>ko?kr:en;
 return <div className={shared.home+' '+s.home} data-overview-shell data-pm-overview>
 <header className={s.heading}><h1>{t('Product Overview','제품 개요')}</h1></header>
 <div className={s.top} data-overview-grid>
  <PmEmergingDemand/>
  <PmIndustryDemand/>
  <PmProductBenchmark/>
 </div>
 <div className={s.bottom}><HomeReviewList/><section className={s.roadmapSlot}><HomeCompetitorBenchmark ko={ko}/></section><HomeGrowthChat/></div>
 </div>;
}

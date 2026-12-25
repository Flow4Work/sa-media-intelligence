'use client';
import {useEffect,useMemo,useState} from 'react';
import {useRouter} from 'next/navigation';
import {ExternalLink,Search} from 'lucide-react';
import {useApp} from './context';
import {Choice,Overlay,PageHead,Pager,TabLinks} from './ui';
import styles from './scout.module.css';
import casesData from '../../public/data/automation-scout.json';
import flowsData from '../../public/data/workflow-library.json';

type CaseStudy={id:string;company:string;companyKo:string;logo:string;industry:string;industryKo:string;country:string;process:string;processKo:string;platform:string;tech:string[];outcomes:string[];outcomesKo:string[];year:number;sourceName:string;sourceUrl:string};
type FlowEntry={id:string;name:string;nameKo:string;platform:string;platformLogo:string;industry:string;industryKo:string;systems:string[];useCase:string;useCaseKo:string;url:string};
const caseItems=(casesData as {items:CaseStudy[]}).items||[];
const flowItems=(flowsData as {items:FlowEntry[]}).items||[];
const clip=()=>({display:'block',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'} as const);

/* Real company / platform logo tile, falls back to initials when the image is missing. */
function Logo({src,name,large=false}:{src?:string;name:string;large?:boolean}){
 const [bad,setBad]=useState(false);
 const initials=name.replace(/[^A-Za-z0-9가-힣 ]/g,'').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
 return <span className={styles.logo+(large?' '+styles.logoLg:'')} aria-hidden="true">{src&&!bad?<img src={src} alt="" loading="lazy" onError={()=>setBad(true)}/>:<span className={styles.logoFallback}>{initials}</span>}</span>;
}

/* Automation Scout (PM mode): published automation-adoption cases from real companies — process automated, tech stack, measured results.
   Workflow Library: public workflow templates by industry — integrated systems and how each build works.
   Same page shell, toolbar, table and pager classes as the previous Project Scout. */
export function ProjectScout({tab}:{tab?:string}){
 const router=useRouter();
 useEffect(()=>{if(tab==='discover'||tab==='shortlist')router.replace('/project-scout');},[tab,router]);
 return tab==='workflows'?<WorkflowLibrary/>:<AutomationScout/>;
}

function AutomationScout(){
 const {lang}=useApp(); const ko=lang==='ko', tr=(en:string,k:string)=>ko?k:en;
 const [query,setQuery]=useState(''),[platform,setPlatform]=useState('all'),[country,setCountry]=useState('all'),[industry,setIndustry]=useState('all');
 const [page,setPage]=useState(0),[detail,setDetail]=useState<CaseStudy|null>(null);
 const pageSize=10;
 const platforms=useMemo(()=>[...new Set(caseItems.map(c=>c.platform))].sort(),[]);
 const countries=useMemo(()=>[...new Set(caseItems.map(c=>c.country))].sort(),[]);
 const industries=useMemo(()=>[...new Set(caseItems.map(c=>c.industry))],[]);
 const industryKo=(v:string)=>caseItems.find(c=>c.industry===v)?.industryKo||v;
 const rows=caseItems.filter(c=>(platform==='all'||c.platform===platform)&&(country==='all'||c.country===country)&&(industry==='all'||c.industry===industry)&&[c.company,c.companyKo,c.process,c.processKo,c.platform,c.tech.join(' ')].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  .sort((a,b)=>b.year-a.year||a.company.localeCompare(b.company));
 const pg=Math.min(page,Math.max(0,Math.ceil(rows.length/pageSize)-1));
 const visible=rows.slice(pg*pageSize,(pg+1)*pageSize);
 const filter=(setter:(v:string)=>void)=>(v:string)=>{setter(v);setPage(0)};
 return <div className="kol-agent">
  <PageHead title={tr('Automation Scout','자동화 스카우트')} subtitle={tr('How real companies adopted automation — the process, the tech stack and the measured results.','실제 기업의 자동화 도입 사례 — 자동화한 업무, 사용한 기술, 측정된 개선 성과.')}/>
  <TabLinks items={[{href:'/project-scout',label:tr('Automation Scout','자동화 스카우트'),active:true},{href:'/project-scout/workflows',label:tr('Workflow Library','워크플로 라이브러리'),active:false}]}/>
  <div className="kol-toolbar"><label className="search-input"><Search size={16}/><input aria-label={tr('Search','검색')} placeholder={tr('Company, process or technology','기업·프로세스·기술 검색')} value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}}/></label>
  <Choice label={tr('Platform','플랫폼')} value={platform} onChange={filter(setPlatform)} options={[{value:'all',label:tr('All platforms','전체 플랫폼')},...platforms.map(p=>({value:p,label:p}))]}/>
  <Choice label={tr('Country','국가')} value={country} onChange={filter(setCountry)} options={[{value:'all',label:tr('All countries','전체 국가')},...countries.map(c=>({value:c,label:c}))]}/>
  <Choice label={tr('Industry','산업')} value={industry} onChange={filter(setIndustry)} options={[{value:'all',label:tr('All industries','전체 산업')},...industries.map(c=>({value:c,label:ko?industryKo(c):c}))]}/>
  </div>
  <div className="table-frame" style={{flex:'1 1 0',minHeight:0}}><div className="table-scroll" style={{flex:'1 1 0',minHeight:0,overflowY:'auto',overflowX:'auto'}}><table className="kol-table kol-v2-table"><thead><tr>
   <th style={{width:'27%'}}>{tr('Company','기업')}</th>
   <th style={{width:'12%'}}>{tr('Industry','산업')}</th>
   <th style={{width:'11%'}}>{tr('Country','국가')}</th>
   <th style={{width:'21%'}}>{tr('Automated process','자동화 영역')}</th>
   <th style={{width:'14%'}}>{tr('Tech stack','사용 기술')}</th>
   <th style={{width:'15%'}} className="numeric">{tr('Measured result','개선 성과')}</th>
  </tr></thead><tbody>{visible.map(c=>{const name=ko?c.companyKo:c.company;const outcome=(ko?c.outcomesKo:c.outcomes)[0]||'';return <tr key={c.id} className="action-row" onClick={()=>setDetail(c)}>
   <td><button className="cell-button" onClick={ev=>{ev.stopPropagation();setDetail(c)}}><span className="identity"><Logo src={c.logo} name={c.company}/><span><strong title={name}>{name}</strong><small>{c.platform} · {c.year}</small></span></span></button></td>
   <td className="kol-category-cell" title={ko?industryKo(c.industry):c.industry}><span className="kol-category">{ko?industryKo(c.industry):c.industry}</span></td>
   <td>{c.country}</td>
   <td title={ko?c.processKo:c.process}><span style={clip()}>{ko?c.processKo:c.process}</span></td>
   <td title={c.tech.join(', ')}><span style={{display:'flex',gap:4,overflow:'hidden',whiteSpace:'nowrap'}}>{c.tech.slice(0,2).map(s=><span key={s} className="kol-category" style={{whiteSpace:'nowrap',flex:'none'}}>{s}</span>)}{c.tech.length>2?<span className="kol-category" style={{whiteSpace:'nowrap',flex:'none'}}>+{c.tech.length-2}</span>:null}</span></td>
   <td className="numeric" title={(ko?c.outcomesKo:c.outcomes).join(' · ')}><strong>{outcome}</strong></td>
  </tr>})}</tbody></table></div>{!rows.length&&<div className="kol-no-results">{tr('No matching cases','조건에 맞는 사례가 없습니다.')}</div>}<Pager lang={lang} start={rows.length?pg*pageSize+1:0} end={Math.min(rows.length,(pg+1)*pageSize)} total={rows.length} onPrev={()=>setPage(Math.max(0,pg-1))} onNext={()=>setPage(pg+1)}/></div>
  {detail&&<Overlay title={tr('Automation case study','자동화 도입 사례')} close={()=>setDetail(null)} lang={lang} compact>
   {(()=>{const name=ko?detail.companyKo:detail.company;const outcomes=ko?detail.outcomesKo:detail.outcomes;return <article className={styles.card}>
    <div className={styles.hero}>
     <Logo src={detail.logo} name={detail.company} large/>
     <div className={styles.heroText}><h3 className={styles.title}>{name}</h3><div className={styles.meta}><span>{ko?industryKo(detail.industry):detail.industry}</span><span className={styles.dot} aria-hidden="true"/><span>{detail.country}</span><span className={styles.dot} aria-hidden="true"/><span>{detail.year}</span></div></div>
    </div>
    <div className={styles.highlight}>
     <span className={styles.eyebrow}>{tr('Measured result','개선 성과')} · {detail.platform}</span>
     <span className={styles.highlightValue}>{outcomes[0]}</span>
    </div>
    <section className={styles.section}><h4 className={styles.sectionTitle}>{tr('What they automated','자동화한 업무')}</h4><p className={styles.body}>{ko?detail.processKo:detail.process}</p></section>
    {outcomes.length>1&&<section className={styles.section}><h4 className={styles.sectionTitle}>{tr('More results','추가 성과')}</h4><ul className={styles.list}>{outcomes.slice(1).map(o=><li key={o}>{o}</li>)}</ul></section>}
    <section className={styles.section}><h4 className={styles.sectionTitle}>{tr('Tech stack','사용 기술')}</h4><div className={styles.chips}>{detail.tech.map(s=><span key={s} className={styles.chip}>{s}</span>)}</div></section>
    <div className={styles.footer}><a className="button secondary" href={detail.sourceUrl} target="_blank" rel="noreferrer">{tr('Open case study','사례 원문 열기')}<ExternalLink size={15}/></a></div>
   </article>;})()}
  </Overlay>}
 </div>;
}

function WorkflowLibrary(){
 const {lang}=useApp(); const ko=lang==='ko', tr=(en:string,k:string)=>ko?k:en;
 const [query,setQuery]=useState(''),[platform,setPlatform]=useState('all'),[industry,setIndustry]=useState('all');
 const [page,setPage]=useState(0),[detail,setDetail]=useState<FlowEntry|null>(null);
 const pageSize=10;
 const platforms=useMemo(()=>[...new Set(flowItems.map(w=>w.platform))].sort(),[]);
 const industries=useMemo(()=>[...new Set(flowItems.map(w=>w.industry))],[]);
 const industryKo=(v:string)=>flowItems.find(w=>w.industry===v)?.industryKo||v;
 const rows=flowItems.filter(w=>(platform==='all'||w.platform===platform)&&(industry==='all'||w.industry===industry)&&[w.name,w.nameKo,w.useCase,w.useCaseKo,w.platform,w.systems.join(' ')].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  .sort((a,b)=>a.industry.localeCompare(b.industry)||a.platform.localeCompare(b.platform)||a.name.localeCompare(b.name));
 const pg=Math.min(page,Math.max(0,Math.ceil(rows.length/pageSize)-1));
 const visible=rows.slice(pg*pageSize,(pg+1)*pageSize);
 const filter=(setter:(v:string)=>void)=>(v:string)=>{setter(v);setPage(0)};
 return <div className="kol-agent">
  <PageHead title={tr('Workflow Library','워크플로 라이브러리')} subtitle={tr('Public workflow templates by industry — integrated systems and how each build works.','산업별 공개 워크플로 — 연동 시스템과 구현 방식.')}/>
  <TabLinks items={[{href:'/project-scout',label:tr('Automation Scout','자동화 스카우트'),active:false},{href:'/project-scout/workflows',label:tr('Workflow Library','워크플로 라이브러리'),active:true}]}/>
  <div className="kol-toolbar"><label className="search-input"><Search size={16}/><input aria-label={tr('Search','검색')} placeholder={tr('Workflow, app or platform','워크플로·앱·플랫폼 검색')} value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}}/></label>
  <Choice label={tr('Platform','플랫폼')} value={platform} onChange={filter(setPlatform)} options={[{value:'all',label:tr('All platforms','전체 플랫폼')},...platforms.map(p=>({value:p,label:p}))]}/>
  <Choice label={tr('Industry','산업')} value={industry} onChange={filter(setIndustry)} options={[{value:'all',label:tr('All industries','전체 산업')},...industries.map(c=>({value:c,label:ko?industryKo(c):c}))]}/>
  </div>
  <div className="table-frame" style={{flex:'1 1 0',minHeight:0}}><div className="table-scroll" style={{flex:'1 1 0',minHeight:0,overflowY:'auto',overflowX:'auto'}}><table className="kol-table kol-v2-table"><thead><tr>
   <th style={{width:'32%'}}>{tr('Workflow','워크플로')}</th>
   <th style={{width:'12%'}}>{tr('Industry','산업')}</th>
   <th style={{width:'24%'}}>{tr('Integrated systems','연동 시스템')}</th>
   <th style={{width:'24%'}}>{tr('Implementation','구현 사례')}</th>
   <th style={{width:'8%'}} className="numeric">{tr('Template','템플릿')}</th>
  </tr></thead><tbody>{visible.map(w=>{const name=ko?w.nameKo:w.name;return <tr key={w.id} className="action-row" onClick={()=>setDetail(w)}>
   <td><button className="cell-button" onClick={ev=>{ev.stopPropagation();setDetail(w)}}><span className="identity"><Logo src={w.platformLogo} name={w.platform}/><span><strong title={name}>{name}</strong><small>{w.platform}</small></span></span></button></td>
   <td className="kol-category-cell" title={ko?industryKo(w.industry):w.industry}><span className="kol-category">{ko?industryKo(w.industry):w.industry}</span></td>
   <td title={w.systems.join(', ')}><span style={{display:'flex',gap:4,overflow:'hidden',whiteSpace:'nowrap'}}>{w.systems.slice(0,3).map(s=><span key={s} className="kol-category" style={{whiteSpace:'nowrap',flex:'none'}}>{s}</span>)}{w.systems.length>3?<span className="kol-category" style={{whiteSpace:'nowrap',flex:'none'}}>+{w.systems.length-3}</span>:null}</span></td>
   <td title={ko?w.useCaseKo:w.useCase}><span style={clip()}>{ko?w.useCaseKo:w.useCase}</span></td>
   <td className="numeric"><a href={w.url} target="_blank" rel="noreferrer" aria-label={tr('Open template','템플릿 열기')} onClick={ev=>ev.stopPropagation()} style={{display:'inline-flex',alignItems:'center'}}><ExternalLink size={15}/></a></td>
  </tr>})}</tbody></table></div>{!rows.length&&<div className="kol-no-results">{tr('No matching workflows','조건에 맞는 워크플로가 없습니다.')}</div>}<Pager lang={lang} start={rows.length?pg*pageSize+1:0} end={Math.min(rows.length,(pg+1)*pageSize)} total={rows.length} onPrev={()=>setPage(Math.max(0,pg-1))} onNext={()=>setPage(pg+1)}/></div>
  {detail&&<Overlay title={tr('Workflow template','워크플로 템플릿')} close={()=>setDetail(null)} lang={lang} compact>
   <article className={styles.card}>
    <div className={styles.hero}>
     <Logo src={detail.platformLogo} name={detail.platform} large/>
     <div className={styles.heroText}><h3 className={styles.title}>{ko?detail.nameKo:detail.name}</h3><div className={styles.meta}><span>{detail.platform}</span><span className={styles.dot} aria-hidden="true"/><span>{ko?industryKo(detail.industry):detail.industry}</span></div></div>
    </div>
    <section className={styles.section}><h4 className={styles.sectionTitle}>{tr('How it works','구현 방식')}</h4><p className={styles.body}>{ko?detail.useCaseKo:detail.useCase}</p></section>
    <section className={styles.section}><h4 className={styles.sectionTitle}>{tr('Integrated systems','연동 시스템')}</h4><div className={styles.chips}>{detail.systems.map(s=><span key={s} className={styles.chip}>{s}</span>)}</div></section>
    <div className={styles.footer}><a className="button secondary" href={detail.url} target="_blank" rel="noreferrer">{tr('Open template','템플릿 열기')}<ExternalLink size={15}/></a></div>
   </article>
  </Overlay>}
 </div>;
}

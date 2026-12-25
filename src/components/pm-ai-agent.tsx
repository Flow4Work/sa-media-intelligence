'use client';
import {useApp} from './context';
import s from './home-growth-chat.module.css';
import data from '../../public/data/ai-agent-insight.json';
/* AI Agent — bottom-right card in the chat-panel design: one insight from the checked sources plus two suggested actions. */
export function PmAiAgent(){
 const {lang,copy}=useApp(); const ko=lang==='ko', t=(en:string,kr:string)=>ko?kr:en;
 const d:any=data;
 return <section className={s.panel} data-pm-ai-agent aria-label="AI Agent">
  <header className={s.header}><img className={s.avatar} src="/brand/agent-mochi.webp" alt=""/><div className={s.identity}><h2>{t('AI Agent','AI 에이전트')}</h2></div></header>
  <div className={s.thread} role="log" aria-live="polite" aria-label={t('Insight and suggested actions','인사이트와 실행 제안')}>
   <div className={s.agent+' '+s.greeting}><div>{t(d.insightEn,d.insightKo)}</div>
    <div className={s.choices} role="group" aria-label={t('Suggested actions','실행 제안')}>
     {d.suggestions.map((v:any)=><button key={v.id} type="button" onClick={()=>void copy(v.id+'. '+(ko?v.titleKo:v.titleEn)+' — '+(ko?v.bodyKo:v.bodyEn))}>
      <span className={s.choiceLetter}>{v.id}</span>
      <span className={s.choiceCopy}>{ko?v.titleKo:v.titleEn}<small>{ko?v.bodyKo:v.bodyEn}</small></span>
     </button>)}
    </div>
   </div>
  </div>
 </section>;
}

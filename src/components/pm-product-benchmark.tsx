'use client';

import { useId } from 'react';
import { useApp } from './context';
import overview from './home-profit-style.module.css';
import styles from './pm-product-benchmark.module.css';
import snapshot from '../../public/data/product-benchmark.json';

type BenchmarkStatus = 'yes' | 'partial' | 'no';

const marks: Record<BenchmarkStatus, { symbol: string; en: string; ko: string }> = {
 yes: { symbol: '✓', en: 'Supported', ko: '지원' },
 partial: { symbol: '◐', en: 'Partial', ko: '일부 지원' },
 no: { symbol: '–', en: 'Unavailable', ko: '미지원' },
};

const status = (value: string): BenchmarkStatus => (value === 'yes' || value === 'partial' ? value : 'no');

/* Same benchmark matrix as the endurace.pro (6127) Overview card, in SA Media's light card style.
   Rows are the capabilities named in the SA Media Automation Engineer posting; cells carry the evidence in their tooltip. */
export function PmProductBenchmark() {
 const { lang } = useApp();
 const ko = lang === 'ko';
 const titleId = useId();
 const { columns, rows, checkedAt } = snapshot;
 const period = checkedAt.slice(0, 7).replace('-', '.');

 return (
  <section className={`${overview.card} ${styles.card}`} data-pm-product-benchmark data-pm-benchmark aria-labelledby={titleId}>
   <header className={overview.head}>
    <h2 id={titleId}>{ko ? '제품 벤치마크' : 'Product Benchmark'}</h2>
    <div className={overview.summaryMeta}>
     <span className={overview.summarySource} title={ko ? snapshot.sourceKo : snapshot.source}>{ko ? '각 사 서비스·가격 페이지' : 'Vendor sites'}</span>
     <span className={overview.period} title={ko ? snapshot.basisKo : snapshot.basis}>{period}</span>
    </div>
   </header>
   <div className={styles.benchmark}>
    <table className={styles.table} aria-labelledby={titleId}>
     <colgroup>
      <col />
      {columns.map(column => <col key={column.id} />)}
     </colgroup>
     <thead>
      <tr>
       <th scope="col" className={styles.feature}><span className="sr-only">{ko ? '기능' : 'Feature'}</span></th>
       {columns.map(column => (
        <th scope="col" key={column.id} data-own={column.id === 'ours' || undefined}>
         <a href={column.url} target="_blank" rel="noreferrer" title={column.name + ' · ' + (ko ? '원문 페이지' : 'source page')}>{column.name}</a>
        </th>
       ))}
      </tr>
     </thead>
     <tbody>
      {rows.map(row => (
       <tr key={row.id}>
        <th scope="row" className={styles.feature}>{ko ? row.labelKo : row.label}</th>
        {columns.map((column, index) => {
         const cell = (row.cells as Record<string, { v: string; note: string; noteKo: string }>)[column.id];
         if (!cell) return <td key={column.id} data-own={column.id === 'ours' || undefined}>—</td>;
         const state = status(cell.v);
         const mark = marks[state];
         return (
          <td key={column.id} data-own={column.id === 'ours' || undefined} title={ko ? cell.noteKo : cell.note}>
           <span className={styles.mark} data-status={state} aria-hidden="true">{mark.symbol}</span>
           <span className="sr-only">{ko ? mark.ko : mark.en}</span>
          </td>
         );
        })}
       </tr>
      ))}
     </tbody>
    </table>
    <ul className={styles.legend}>
     {Object.entries(marks).map(([key, mark]) => (
      <li key={key}>
       <span className={styles.mark} data-status={key} aria-hidden="true">{mark.symbol}</span>
       {ko ? mark.ko : mark.en}
      </li>
     ))}
    </ul>
   </div>
  </section>
 );
}

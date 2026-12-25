'use client';

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { GitBranch } from 'lucide-react';
import type { FlowEdgeTone, FlowNodeType, FlowNodeView, FlowSide, UiLang, UserFlowView } from '@/lib/pm-workspace';

type Point = [number, number];
type NodeShape = 'rect' | 'diamond' | 'circle';
type Bounds = { x: number; y: number; w: number; h: number; shape: NodeShape };
type DiagramBounds = { width: number; height: number; nodes: Record<string, Bounds> };

const verticalInset = 59;

const centerX = (node: FlowNodeView) => node.x + node.w / 2;
const centerY = (node: FlowNodeView) => node.y + node.h / 2;
const nodeShapes: Record<FlowNodeType, NodeShape> = {
  page: 'rect',
  action: 'rect',
  logic: 'diamond',
  automation: 'circle',
  external: 'rect',
};
const silhouettes = {
  diamond: '50,0 100,50 50,100 0,50',
};

function anchor(node: Bounds, side: FlowSide): Point {
  if (side === 'l') return [node.x, node.y + node.h / 2];
  if (side === 'r') return [node.x + node.w, node.y + node.h / 2];
  if (side === 't') return [node.x + node.w / 2, node.y];
  return [node.x + node.w / 2, node.y + node.h];
}

function defaultSides(from: Bounds, to: Bounds): [FlowSide, FlowSide] {
  const dx = to.x + to.w / 2 - (from.x + from.w / 2);
  const dy = to.y + to.h / 2 - (from.y + from.h / 2);
  if (Math.abs(dy) > Math.abs(dx) * 1.15) return dy > 0 ? ['b', 't'] : ['t', 'b'];
  return dx >= 0 ? ['r', 'l'] : ['l', 'r'];
}

function route(start: Point, end: Point, fromSide: FlowSide, toSide: FlowSide, via?: Point[]): Point[] {
  if (via?.length) return [start, ...via, end];
  if (Math.abs(start[0] - end[0]) < .5 || Math.abs(start[1] - end[1]) < .5) return [start, end];

  const fromHorizontal = fromSide === 'l' || fromSide === 'r';
  const toHorizontal = toSide === 'l' || toSide === 'r';
  if (fromHorizontal !== toHorizontal) {
    return [start, fromHorizontal ? [end[0], start[1]] : [start[0], end[1]], end];
  }
  if (fromHorizontal) {
    const midX = (start[0] + end[0]) / 2;
    return [start, [midX, start[1]], [midX, end[1]], end];
  }
  const midY = (start[1] + end[1]) / 2;
  return [start, [start[0], midY], [end[0], midY], end];
}

function roundedPath(points: Point[]) {
  let path = 'M ' + points[0].join(' ');
  for (let index = 1; index < points.length - 1; index++) {
    const [ax, ay] = points[index - 1];
    const [x, y] = points[index];
    const [bx, by] = points[index + 1];
    const before = Math.hypot(x - ax, y - ay);
    const after = Math.hypot(bx - x, by - y);
    const radius = Math.min(8, before / 2, after / 2);
    path += ' L ' + (x - (x - ax) * radius / before) + ' ' + (y - (y - ay) * radius / before);
    path += ' Q ' + x + ' ' + y + ' ' + (x + (bx - x) * radius / after) + ' ' + (y + (by - y) * radius / after);
  }
  return path + ' L ' + points[points.length - 1].join(' ');
}

function edgeCaption(points: Point[]) {
  const [from, to] = points;
  if (Math.abs(from[1] - to[1]) < .5) {
    return { x: (from[0] + to[0]) / 2, y: from[1] - 10, anchor: 'middle' as const };
  }
  return { x: (from[0] + to[0]) / 2 + 9, y: (from[1] + to[1]) / 2, anchor: 'start' as const };
}

function useDiagramBounds(flow: UserFlowView, active: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState<DiagramBounds>();
  useLayoutEffect(() => {
    const stage = ref.current;
    if (!stage || !active) return;
    const cards = [...stage.querySelectorAll<HTMLElement>('[data-flow-node]')];
    const measure = () => {
      const base = stage.getBoundingClientRect();
      if (!base.width || !base.height) return;
      const nodes = Object.fromEntries(cards.map(card => {
        const rect = card.getBoundingClientRect();
        const node = flow.nodes.find(node => node.id === card.dataset.flowNode);
        return [card.dataset.flowNode!, {
          x: rect.left - base.left, y: rect.top - base.top, w: rect.width, h: rect.height,
          shape: node ? nodeShapes[node.type] : 'rect',
        }];
      }));
      setBounds({ width: base.width, height: base.height, nodes });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    cards.forEach(card => observer.observe(card));
    measure();
    return () => observer.disconnect();
  }, [flow, active]);
  return { ref, bounds };
}

export function IncrementalFlow({ flow, lang, active }: { flow: UserFlowView; lang: UiLang; active: boolean }) {
  const t = (en: string, ko: string) => lang === 'ko' ? ko : en;
  const { ref, bounds } = useDiagramBounds(flow, active);

  const left = Math.min(...flow.nodes.map(centerX));
  const top = Math.min(...flow.nodes.map(centerY));
  const spanX = Math.max(...flow.nodes.map(centerX)) - left || 1;
  const spanY = Math.max(...flow.nodes.map(centerY)) - top || 1;
  const laneX = (x: number) => Math.max(.018, Math.min(.982, .25 + (x - left) / spanX * .5));
  const stageY = (y: number) => (y - top) / spanY;

  const edges = bounds ? flow.edges.flatMap(edge => {
    const from = bounds.nodes[edge.from];
    const to = bounds.nodes[edge.to];
    if (!from || !to) return [];
    const [defaultFrom, defaultTo] = defaultSides(from, to);
    const fromSide = edge.fs ?? defaultFrom;
    const toSide = edge.ts ?? defaultTo;
    const via = edge.via?.map(([x, y]): Point => [
      bounds.width * laneX(x),
      verticalInset + (bounds.height - verticalInset * 2) * stageY(y),
    ]);
    const points = route(anchor(from, fromSide), anchor(to, toSide), fromSide, toSide, via)
      .filter(([x, y], index, all) => index === 0 || Math.hypot(x - all[index - 1][0], y - all[index - 1][1]) >= .5);
    if (points.length < 2) return [];
    const end = points[points.length - 1];
    const beforeEnd = points[points.length - 2];
    return [{
      key: edge.from + '>' + edge.to,
      tone: edge.tone ?? 'flow',
      points,
      end,
      angle: Math.atan2(end[1] - beforeEnd[1], end[0] - beforeEnd[0]) * 180 / Math.PI,
      label: edge.label ?? (edge.mark && (edge.mark === 'yes' ? t('Yes', '예') : t('No', '아니오'))),
    }];
  }) : [];

  const shapes: [FlowNodeType, string][] = [
    ['page', t('Page', '화면')],
    ['action', t('Action', '사용자 동작')],
    ['logic', t('Decision', '조건 분기')],
    ['automation', t('Automation', '자동 처리')],
    ['external', t('Integration', '외부 연동')],
  ];
  const lines: [FlowEdgeTone, string][] = [
    ['flow', t('Progress', '진행')],
    ['fail', t('Alternate path', '대체 경로')],
    ['sync', t('Automatic', '자동 연결')],
  ];

  return (
    <div className="eb-if ui-acrc" data-wide="">
      <figure className="eb-if__figure" aria-label={t('User flow diagram', '사용자 흐름도')}>
        <div className="eb-if__stage" ref={ref} style={{ '--flow-y-inset': verticalInset + 'px' } as CSSProperties}>
          <svg className="eb-if__diagram" aria-hidden="true" focusable="false">
            {edges.map(edge => {
              const caption = edge.label ? edgeCaption(edge.points) : null;
              return (
                <g key={edge.key} className="eb-if__edge" data-tone={edge.tone}>
                  <path className="eb-if__path" d={roundedPath(edge.points)} />
                  <circle className="eb-if__port" cx={edge.points[0][0]} cy={edge.points[0][1]} r="2.5" />
                  <path className="eb-if__arrow" d="M -6 -3.25 L 0 0 L -6 3.25 Z"
                    transform={`translate(${edge.end.join(' ')}) rotate(${edge.angle})`} />
                  {caption && (
                    <text className="eb-if__edge-label" x={caption.x} y={caption.y}
                      textAnchor={caption.anchor} dominantBaseline="central">{edge.label}</text>
                  )}
                </g>
              );
            })}
          </svg>
          {flow.nodes.map(node => {
            const shape = nodeShapes[node.type];
            return (
              <article key={node.id} className="ui-acrc__node eb-if__node" data-type={node.type}
                data-shape={shape} data-flow-node={node.id}
                style={{ '--flow-x': laneX(centerX(node)) * 100 + '%', '--flow-y': stageY(centerY(node)) } as CSSProperties}>
                {shape === 'rect' ? (
                  <>
                    <div className="ui-acrc__top">
                      <span className="ui-acrc__name">{node.label}</span>
                    </div>
                    {node.note && <p className="ui-acrc__act">{node.note}</p>}
                  </>
                ) : (
                  <>
                    <svg className="eb-if__silhouette" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      {shape === 'circle' ? <circle cx="50" cy="50" r="50" /> : <polygon points={silhouettes[shape]} />}
                    </svg>
                    <div className="eb-if__shape-copy">
                      <span className="ui-acrc__name">{node.label}</span>
                      {node.note && <p className="ui-acrc__act">{node.note}</p>}
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
        <figcaption className="eb-if__key" aria-label={t('Diagram key', '흐름도 범례')}>
          <ul>
            {shapes.filter(([type]) => flow.nodes.some(node => node.type === type)).map(([type, label]) => {
              const shape = nodeShapes[type];
              return <li key={type}>
                <span className="eb-if__key-icon" data-type={type} data-shape={shape}>
                  {shape === 'rect' ? <span className="eb-if__key-box" aria-hidden="true" /> : (
                    <svg width={shape === 'circle' ? 13 : 14} height="13" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      {shape === 'circle' ? <circle cx="50" cy="50" r="50" /> : <polygon points={silhouettes[shape]} />}
                    </svg>
                  )}
                </span>{label}
              </li>;
            })}
          </ul>
          <ul>
            {lines.filter(([tone]) => flow.edges.some(edge => (edge.tone ?? 'flow') === tone)).map(([tone, label]) => (
              <li key={tone}><i className="eb-if__swatch" data-tone={tone} aria-hidden="true" />{label}</li>
            ))}
          </ul>
        </figcaption>
      </figure>
      <section className="eb-if__guide" aria-label={t('How the flow works', '흐름 설명')}>
        <h3 className="eb-bartitle"><GitBranch size={14} aria-hidden="true" />{t('How the flow works', '흐름 설명')}</h3>
        {flow.outcome && <p className="eb-if__outcome">{flow.outcome}</p>}
        {flow.steps?.length ? (
          <ol className="eb-if__steps" role="list">
            {flow.steps.map((step, index) => (
              <li key={step.title} className="ui-acrc__node">
                <div className="ui-acrc__top">
                  <span className="ui-acrc__avatar eb-if__step-number" aria-hidden="true">{index + 1}</span>
                  <strong className="ui-acrc__name">{step.title}</strong>
                </div>
                <p className="ui-acrc__act">{step.description}</p>
              </li>
            ))}
          </ol>
        ) : null}
      </section>
    </div>
  );
}

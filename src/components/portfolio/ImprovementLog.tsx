'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';
import Reveal from './Reveal';
import { PlusIcon } from './icons';
import { ImprovementCat, improvementCats, improvements } from './data/profile';
import styles from './portfolio.module.scss';

type Filter = 'all' | ImprovementCat;

const PAGE = 8;
const catLabel = Object.fromEntries(improvementCats.map((c) => [c.id, c.label])) as Record<ImprovementCat, string>;

/** 작은 개선 로그 — 카테고리 필터 + 더 보기 */
export default function ImprovementLog() {
	const [filter, setFilter] = useState<Filter>('all');
	const [expanded, setExpanded] = useState(false);
	const reduce = useReducedMotion();

	const list = useMemo(() => (filter === 'all' ? improvements : improvements.filter((i) => i.cat === filter)), [filter]);
	const shown = expanded ? list : list.slice(0, PAGE);
	const tabs: { id: Filter; label: string; count: number }[] = [
		{ id: 'all', label: '전체', count: improvements.length },
		...improvementCats.map((c) => ({ ...c, count: improvements.filter((i) => i.cat === c.id).length })),
	];

	return (
		<div className={styles.log}>
			<Reveal className={styles.logHead}>
				<h3>작은 개선 로그</h3>
				<p>커밋 기록에서 고른, 사용자는 모르고 지나가지만 서비스 품질을 만든 작업들</p>
			</Reveal>

			<div className={styles.logFilters} role="group" aria-label="개선 유형 필터">
				{tabs.map((t) => (
					<button
						key={t.id}
						type="button"
						aria-pressed={filter === t.id}
						className={filter === t.id ? styles.logFilterOn : undefined}
						onClick={() => {
							setFilter(t.id);
							setExpanded(false);
						}}
					>
						{t.label} <span>{t.count}</span>
					</button>
				))}
			</div>

			<ul className={styles.logList}>
				<AnimatePresence initial={false} mode="popLayout">
					{shown.map((item) => (
						<motion.li
							key={item.text}
							layout={!reduce}
							initial={reduce ? false : { opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, transition: { duration: 0.12 } }}
							transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
							className={styles.logItem}
						>
							<span className={styles.logDate}>{item.date}</span>
							<span className={styles.logMeta}>
								<b>{item.service}</b>
								<em>{catLabel[item.cat]}</em>
							</span>
							<p>{item.text}</p>
						</motion.li>
					))}
				</AnimatePresence>
			</ul>

			{list.length > PAGE && (
				<button type="button" className={styles.logMore} aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
					{expanded ? '접기' : `${list.length - PAGE}개 더 보기`}
					<span className={expanded ? styles.logMoreOpen : undefined}>
						<PlusIcon />
					</span>
				</button>
			)}
		</div>
	);
}

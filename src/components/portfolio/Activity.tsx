'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';
import { CountUp } from './interactive';
import { activity } from './data/profile';
import styles from './portfolio.module.scss';

/*
	커밋 활동 차트
	- 월별 누적 막대 (서비스별 3계열, 고정 색 순서), 2px 간격, 상단만 둥글게
	- hover / focus 시 월별 상세 툴팁, 표 형태는 스크린리더용으로 함께 제공
*/

const { months, series, themes, note } = activity;
const totals = months.map((_, i) => series.reduce((sum, s) => sum + s.values[i], 0));
const grandTotal = totals.reduce((a, b) => a + b, 0);
const max = Math.max(...totals);
const scaleMax = Math.ceil(max / 50) * 50;
const ticks = Array.from({ length: Math.floor(scaleMax / 100) + 1 }, (_, i) => i * 100);
const peak = totals.indexOf(max);
const themeMax = Math.max(...themes.map((t) => t.count));

export default function Activity() {
	const ref = useRef<HTMLDivElement>(null);
	const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
	const reduce = useReducedMotion();
	const [active, setActive] = useState<number | null>(null);
	const shown = active ?? peak;

	return (
		<div className={styles.activity}>
			<div className={styles.activityHead}>
				<div>
					<p className={styles.activityEyebrow}>Commit Log</p>
					<h3 className={styles.activityTitle}>
						지니웍스에서의 1년, <br className={styles.brMobile} />
						<em>
							<CountUp value={grandTotal} />
						</em>
						개의 커밋
					</h3>
					<p className={styles.activityNote}>{note}</p>
				</div>
				<ul className={styles.legend} aria-label="범례">
					{series.map((s, i) => (
						<li key={s.id}>
							<i className={styles[`series${i + 1}`]} aria-hidden="true" />
							{s.label}
						</li>
					))}
				</ul>
			</div>

			<div className={styles.activityBody}>
				<div className={styles.chart} ref={ref} onPointerLeave={() => setActive(null)}>
					<div className={styles.chartReadout} aria-hidden="true">
						<b>20{months[shown]}</b>
						{series.map((s, i) => (
							<span key={s.id}>
								<i className={styles[`series${i + 1}`]} />
								{s.label} <strong>{s.values[shown]}</strong>
							</span>
						))}
						<span className={styles.readoutTotal}>
							합계 <strong>{totals[shown]}</strong>
							{active === null && <em>최다 커밋 월</em>}
						</span>
					</div>

					<div className={styles.plot}>
						{ticks.map((t) => (
							<div key={t} className={styles.gridLine} style={{ bottom: `${(t / scaleMax) * 100}%` }}>
								<span>{t}</span>
							</div>
						))}
						<div className={styles.columns}>
							{months.map((m, i) => (
								<button
									key={m}
									type="button"
									className={`${styles.column} ${shown === i ? styles.columnOn : ''}`}
									onPointerEnter={() => setActive(i)}
									onFocus={() => setActive(i)}
									onBlur={() => setActive(null)}
									aria-label={`20${m} 커밋 ${totals[i]}개: ${series.map((s) => `${s.label} ${s.values[i]}`).join(', ')}`}
								>
									<motion.span
										className={styles.stack}
										style={{ height: `${(totals[i] / scaleMax) * 100}%` }}
										initial={reduce ? false : { scaleY: 0 }}
										animate={inView || reduce ? { scaleY: 1 } : { scaleY: 0 }}
										transition={{ duration: 0.8, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
									>
										{series
											.map((s, si) => ({ s, si }))
											.filter(({ s }) => s.values[i] > 0)
											.reverse()
											.map(({ s, si }) => (
												<span
													key={s.id}
													className={`${styles.segment} ${styles[`series${si + 1}`]}`}
													style={{ flexGrow: s.values[i] }}
												/>
											))}
									</motion.span>
									<span className={styles.monthLabel}>{m.split('.')[1]}</span>
								</button>
							))}
						</div>
					</div>
					<div className={styles.yearRow} aria-hidden="true">
						<span>2025</span>
						<span>2026</span>
					</div>
				</div>

				<div className={styles.themes}>
					<p className={styles.themesTitle}>커밋 메시지로 본 주요 작업</p>
					<ol>
						{themes.map((t, i) => (
							<li key={t.label}>
								<span className={styles.themeLabel}>{t.label}</span>
								<span className={styles.themeTrack} aria-hidden="true">
									<motion.span
										className={styles.themeBar}
										initial={reduce ? false : { scaleX: 0 }}
										whileInView={{ scaleX: 1 }}
										viewport={{ once: true }}
										transition={{ duration: 0.7, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
										style={{ width: `${(t.count / themeMax) * 100}%` }}
									/>
								</span>
								<span className={styles.themeCount}>{t.count}</span>
							</li>
						))}
					</ol>
				</div>
			</div>

			<table className={styles.srOnly}>
				<caption>월별 커밋 수</caption>
				<thead>
					<tr>
						<th scope="col">월</th>
						{series.map((s) => (
							<th scope="col" key={s.id}>
								{s.label}
							</th>
						))}
						<th scope="col">합계</th>
					</tr>
				</thead>
				<tbody>
					{months.map((m, i) => (
						<tr key={m}>
							<th scope="row">20{m}</th>
							{series.map((s) => (
								<td key={s.id}>{s.values[i]}</td>
							))}
							<td>{totals[i]}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

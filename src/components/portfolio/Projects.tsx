'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { forwardRef, useEffect, useMemo, useState } from 'react';
import ProjectCover from './Covers';
import Reveal from './Reveal';
import ImprovementLog from './ImprovementLog';
import { spotlight } from './interactive';
import { ArrowUpRight, PlusIcon, SparkIcon } from './icons';
import { otherProjects, Project, ProjectGroup, projectGroups, projects } from './data/profile';
import { SectionHead, Tags } from './ui';
import styles from './portfolio.module.scss';

type Filter = 'all' | ProjectGroup;

export const SHOW_PROJECT_EVENT = 'portfolio:show-project';

/** 다른 섹션에서 특정 프로젝트 카드로 이동시킬 때 사용 */
export function showProject(id: string) {
	window.dispatchEvent(new CustomEvent(SHOW_PROJECT_EVENT, { detail: id }));
}

type CardProps = { p: Project; open: boolean; onToggle: () => void };

// AnimatePresence mode="popLayout"이 퇴장 카드를 즉시 레이아웃에서 빼려면 ref 전달이 필요
const ProjectCard = forwardRef<HTMLLIElement, CardProps>(function ProjectCard({ p, open, onToggle }, ref) {
	const detailId = `${p.id}-detail`;

	return (
		<motion.li
			ref={ref}
			layout
			id={p.id}
			initial={{ opacity: 0, y: 24 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
			transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
			className={`${styles.card} ${p.featured ? styles.cardFeatured : ''}`}
			onPointerMove={spotlight}
		>
			<div
				className={styles.cardCover}
				style={{ '--c1': p.tone[0], '--c2': p.tone[1] } as React.CSSProperties}
			>
				<ProjectCover cover={p.cover} title={p.title} />
				{p.note && <span className={styles.cardNote}>{p.note}</span>}
			</div>

			<div className={styles.cardBody}>
				<p className={styles.projectMeta}>
					<span>{p.category}</span>
					{p.company} · {p.period}
				</p>
				<h3>{p.title}</h3>
				<p className={styles.projectSummary}>{p.summary}</p>
				{p.outcome && (
					<p className={styles.outcome}>
						<SparkIcon />
						{p.outcome}
					</p>
				)}
				<Tags items={p.stack} />

				<AnimatePresence initial={false}>
					{open && (
						<motion.div
							id={detailId}
							key="detail"
							initial={{ height: 0, opacity: 0 }}
							animate={{ height: 'auto', opacity: 1 }}
							exit={{ height: 0, opacity: 0 }}
							transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
							className={styles.cardDetail}
						>
							<ul className={styles.bullets}>
								{p.highlights.map((h) => (
									<li key={h}>{h}</li>
								))}
							</ul>
						</motion.div>
					)}
				</AnimatePresence>

				<div className={styles.cardFoot}>
					<button
						type="button"
						className={`${styles.moreBtn} ${open ? styles.moreOpen : ''}`}
						onClick={onToggle}
						aria-expanded={open}
						aria-controls={detailId}
					>
						<PlusIcon size={14} />
						{open ? '접기' : `작업 내용 ${p.highlights.length}개`}
					</button>
					<div className={styles.projectLinks}>
						{p.links.map((link) => (
							<a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
								{link.label} <ArrowUpRight size={14} />
							</a>
						))}
					</div>
				</div>
			</div>
		</motion.li>
	);
});

export default function Projects() {
	const [filter, setFilter] = useState<Filter>('all');
	const [openIds, setOpenIds] = useState<string[]>([]);

	const counts = useMemo(() => {
		const c: Record<string, number> = { all: projects.length };
		projects.forEach((p) => (c[p.group] = (c[p.group] ?? 0) + 1));
		return c;
	}, []);

	const visible = filter === 'all' ? projects : projects.filter((p) => p.group === filter);

	const toggle = (id: string) =>
		setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

	useEffect(() => {
		const onShow = (e: Event) => {
			const id = (e as CustomEvent<string>).detail;
			setFilter('all');
			setOpenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
			requestAnimationFrame(() =>
				setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
			);
		};
		window.addEventListener(SHOW_PROJECT_EVENT, onShow);
		return () => window.removeEventListener(SHOW_PROJECT_EVENT, onShow);
	}, []);

	return (
		<section id="projects" className={styles.section}>
			<div className={styles.container}>
				<div className={styles.projectsHead}>
					<SectionHead index="03" label="Projects" title="대표 프로젝트" />
					<Reveal>
						<div className={styles.filters} role="tablist" aria-label="프로젝트 분류">
							{projectGroups.map((g) => (
								<button
									key={g.id}
									type="button"
									role="tab"
									aria-selected={filter === g.id}
									className={filter === g.id ? styles.filterOn : undefined}
									onClick={() => setFilter(g.id)}
								>
									{filter === g.id && (
										<motion.span layoutId="filterPill" className={styles.filterPill} transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
									)}
									<span className={styles.filterLabel}>
										{g.label}
										<small>{counts[g.id] ?? 0}</small>
									</span>
								</button>
							))}
						</div>
					</Reveal>
				</div>

				<ul className={styles.cardGrid}>
					<AnimatePresence mode="popLayout" initial={false}>
							{visible.map((p) => (
								<ProjectCard key={p.id} p={p} open={openIds.includes(p.id)} onToggle={() => toggle(p.id)} />
							))}
					</AnimatePresence>
				</ul>

				<Reveal className={styles.otherHead}>
					<h3>그 밖의 프로젝트</h3>
				</Reveal>
				<ul className={styles.otherList}>
					{otherProjects.map((p) => (
						<Reveal as="li" key={p.title} className={styles.otherItem}>
							<span className={styles.otherYear}>{p.year}</span>
							<div>
								<h4>
									{p.title} <small>{p.client}</small>
								</h4>
								<p>{p.desc}</p>
							</div>
							<Tags items={p.stack} />
						</Reveal>
					))}
				</ul>

				<ImprovementLog />
			</div>
		</section>
	);
}

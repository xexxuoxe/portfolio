'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PointerEvent, useEffect, useState } from 'react';
import Reveal from './Reveal';
import Activity from './Activity';
import { CountUp, Marquee, spotlight } from './interactive';
import { showProject } from './Projects';
import { ArrowDown, ArrowUpRight, GithubIcon } from './icons';
import { CopyEmail, SectionHead, Tags } from './ui';
import { experiences, profile, projects, skills, stats, strengths } from './data/profile';
import styles from './portfolio.module.scss';

/* ---------- Hero ---------- */

function RotatingWord({ words }: { words: string[] }) {
	const [index, setIndex] = useState(0);
	const reduce = useReducedMotion();

	useEffect(() => {
		if (reduce) return;
		const t = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
		return () => clearInterval(t);
	}, [reduce, words.length]);

	return (
		<span className={styles.rotator}>
			{/* 스크린리더에는 전체 문구를 한 번에 전달 */}
			<span className={styles.srOnly}>{words.join(', ')}</span>
			<AnimatePresence mode="wait" initial={false}>
				<motion.span
					key={words[index]}
					aria-hidden="true"
					className={styles.accent}
					initial={{ y: '70%', opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					exit={{ y: '-70%', opacity: 0 }}
					transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
				>
					{words[index]}
				</motion.span>
			</AnimatePresence>
		</span>
	);
}

export function Hero() {
	const onMove = (e: PointerEvent<HTMLElement>) => {
		const rect = e.currentTarget.getBoundingClientRect();
		e.currentTarget.style.setProperty('--gx', `${e.clientX - rect.left}px`);
		e.currentTarget.style.setProperty('--gy', `${e.clientY - rect.top}px`);
	};

	return (
		<section id="top" className={styles.hero} onPointerMove={onMove}>
			<div className={styles.heroGlow} aria-hidden="true" />
			<div className={styles.heroGrid} aria-hidden="true" />
			<div className={styles.container}>
				<p className={`${styles.status} ${styles.heroIn}`}>
					<i aria-hidden="true" />
					<span>
						현재 <b>{profile.current}</b>에서 일하고 있어요
					</span>
				</p>
				<h1 className={`${styles.heroTitle} ${styles.heroIn}`} style={{ animationDelay: '0.08s' }}>
					<span>{profile.headlineTop}</span>
					<RotatingWord words={profile.headlineRotate} />
					<span>{profile.headlineBottom}</span>
				</h1>
				<div className={styles.heroIn} style={{ animationDelay: '0.16s' }}>
					<p className={styles.heroMeta}>
						{profile.role} <span aria-hidden="true">·</span> {profile.name}
					</p>
					<p className={styles.heroDesc}>{profile.summary}</p>
				</div>
				<div className={`${styles.heroActions} ${styles.heroIn}`} style={{ animationDelay: '0.24s' }}>
					<a href="#projects" className={`${styles.btn} ${styles.btnPrimary}`}>
						대표 프로젝트 보기 <ArrowDown />
					</a>
					<CopyEmail />
					<a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={styles.iconBtn} aria-label="GitHub">
						<GithubIcon />
					</a>
				</div>
				<dl className={`${styles.stats} ${styles.heroIn}`} style={{ animationDelay: '0.32s' }}>
					{stats.map((s) => (
						<div key={s.label}>
							<dt>{s.label}</dt>
							<dd>
								<CountUp value={s.value} suffix={s.suffix} />
							</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}

export function StackMarquee({ items }: { items: string[] }) {
	return (
		<div className={styles.stackBand}>
			<Marquee items={items} />
		</div>
	);
}

/* ---------- About ---------- */

export function About() {
	return (
		<section id="about" className={styles.section}>
			<div className={styles.container}>
				<SectionHead index="01" label="About" title="이렇게 일합니다" />
				<ul className={styles.strengths}>
					{strengths.map((item, i) => (
						<Reveal as="li" key={item.no} delay={i * 0.06} className={styles.strength}>
							<div className={styles.spot} onPointerMove={spotlight}>
								<span className={styles.strengthNo}>{item.no}</span>
								<h3>{item.title}</h3>
								<p>{item.desc}</p>
							</div>
						</Reveal>
					))}
				</ul>
			</div>
		</section>
	);
}

/* ---------- Experience ---------- */

export function ExperienceSection() {
	return (
		<section id="experience" className={`${styles.section} ${styles.sectionMuted}`}>
			<div className={styles.container}>
				<SectionHead index="02" label="Experience" title="경력" />
				<ol className={styles.timeline}>
					{experiences.map((exp, i) => {
						const related = projects.filter((p) => p.group === exp.group);
						return (
							<Reveal as="li" key={exp.company} delay={i * 0.08} className={styles.timelineItem}>
								<div className={styles.timelineMeta}>
									<span className={styles.period}>{exp.period}</span>
									{exp.current && <span className={styles.nowBadge}>재직 중</span>}
								</div>
								<div className={styles.timelineBody}>
									<h3>{exp.company}</h3>
									<p className={styles.timelineRole}>{exp.role}</p>
									<p className={styles.timelineSummary}>{exp.summary}</p>
									<ul className={styles.bullets}>
										{exp.achievements.map((a) => (
											<li key={a}>{a}</li>
										))}
									</ul>
									<Tags items={exp.stack} />
									{related.length > 0 && (
										<div className={styles.related}>
											<span>관련 프로젝트</span>
											{related.map((p) => (
												<button key={p.id} type="button" onClick={() => showProject(p.id)}>
													{p.title}
													<ArrowDown size={13} />
												</button>
											))}
										</div>
									)}
								</div>
							</Reveal>
						);
					})}
				</ol>
				<Reveal>
					<Activity />
				</Reveal>
			</div>
		</section>
	);
}

/* ---------- Skills ---------- */

export function Skills() {
	return (
		<section id="skills" className={`${styles.section} ${styles.sectionMuted}`}>
			<div className={styles.container}>
				<SectionHead index="04" label="Skills" title="사용하는 기술" />
				<dl className={styles.skills}>
					{skills.map((s, i) => (
						<Reveal key={s.group} delay={i * 0.04} className={styles.skillRow}>
							<dt>{s.group}</dt>
							<dd>
								<Tags items={s.items} />
							</dd>
						</Reveal>
					))}
				</dl>
			</div>
		</section>
	);
}

/* ---------- Contact ---------- */

export function Contact() {
	return (
		<section id="contact" className={styles.contact}>
			<Marquee items={["LET'S WORK TOGETHER", '함께 만들어요']} variant="outline" />
			<div className={styles.container}>
				<Reveal>
					<p className={styles.eyebrowDark}>
						<span>06</span>Contact
					</p>
					<h2 className={styles.contactTitle}>
						함께 만들 서비스가 있다면,
						<br />
						편하게 연락 주세요.
					</h2>
				</Reveal>
				<Reveal delay={0.1}>
					<a href={`mailto:${profile.email}`} className={styles.contactMail}>
						{profile.email} <ArrowUpRight size={28} />
					</a>
					<div className={styles.contactActions}>
						<CopyEmail variant="dark" />
						<a href={`tel:${profile.phone}`} className={`${styles.btn} ${styles.btnGhostDark}`}>
							{profile.phone}
						</a>
					</div>
				</Reveal>
				<footer className={styles.footer}>
					<span>© {new Date().getFullYear()} {profile.nameEn}</span>
					<div>
						<a href={profile.links.github} target="_blank" rel="noopener noreferrer">
							GitHub
						</a>
						<a href={profile.links.blog} target="_blank" rel="noopener noreferrer">
							Blog
						</a>
					</div>
				</footer>
			</div>
		</section>
	);
}

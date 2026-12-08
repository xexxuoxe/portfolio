'use client';

import { useState } from 'react';
import Reveal from './Reveal';
import { CheckIcon, CopyIcon } from './icons';
import { profile } from './data/profile';
import styles from './portfolio.module.scss';

export function SectionHead({ index, label, title, desc }: { index: string; label: string; title: string; desc?: string }) {
	return (
		<Reveal className={styles.sectionHead}>
			<p className={styles.eyebrow}>
				<span>{index}</span>
				{label}
			</p>
			<h2 className={styles.sectionTitle}>{title}</h2>
			{desc && <p className={styles.sectionDesc}>{desc}</p>}
		</Reveal>
	);
}

export function Tags({ items }: { items: string[] }) {
	return (
		<ul className={styles.tags}>
			{items.map((item) => (
				<li key={item}>{item}</li>
			))}
		</ul>
	);
}

export function CopyEmail({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
	const [copied, setCopied] = useState(false);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(profile.email);
			setCopied(true);
			setTimeout(() => setCopied(false), 1800);
		} catch {
			window.location.href = `mailto:${profile.email}`;
		}
	};

	return (
		<button
			type="button"
			onClick={copy}
			className={`${styles.btn} ${variant === 'dark' ? styles.btnGhostDark : styles.btnGhost}`}
			aria-live="polite"
		>
			{copied ? <CheckIcon /> : <CopyIcon />}
			{copied ? '복사됐어요' : '이메일 복사'}
		</button>
	);
}

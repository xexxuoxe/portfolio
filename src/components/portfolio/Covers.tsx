'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { Cover } from './data/profile';
import styles from './portfolio.module.scss';

function Phone({ src, alt }: { src: string; alt: string }) {
	return (
		<div className={styles.phone}>
			<div className={styles.phoneScreen}>
				<Image src={src} alt={alt} fill sizes="240px" />
			</div>
		</div>
	);
}

function Browser({ src, alt }: { src: string; alt: string }) {
	return (
		<div className={styles.browser}>
			<div className={styles.browserBar}>
				<i />
				<i />
				<i />
			</div>
			<div className={styles.browserScreen}>
				<Image src={src} alt={alt} fill sizes="(max-width: 860px) 90vw, 520px" />
			</div>
		</div>
	);
}

/** 같은 코드베이스, 다른 shopId — 제휴몰 화면을 전환해보는 데모. 직접 누르기 전까지는 자동으로 순환 */
function ShopSwitch({ screens, title }: { screens: { label: string; src: string }[]; title: string }) {
	const [active, setActive] = useState(0);
	const [auto, setAuto] = useState(true);
	const reduce = useReducedMotion();

	useEffect(() => {
		if (!auto || reduce) return;
		const t = setInterval(() => setActive((i) => (i + 1) % screens.length), 2400);
		return () => clearInterval(t);
	}, [auto, reduce, screens.length]);

	return (
		<div className={styles.switchCover}>
			<div className={styles.phone}>
				<div className={styles.phoneScreen}>
					<AnimatePresence initial={false}>
						<motion.div
							key={screens[active].label}
							className={styles.switchLayer}
							initial={{ opacity: 0, scale: 1.04 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.45 }}
						>
							<Image src={screens[active].src} alt={`${title} — ${screens[active].label} 화면`} fill sizes="240px" />
						</motion.div>
					</AnimatePresence>
				</div>
			</div>
			<div className={styles.switchPanel} role="group" aria-label="shopId 전환">
				<code>shopId</code>
				{screens.map((s, i) => (
					<button
						key={s.label}
						type="button"
						onClick={() => {
							setAuto(false);
							setActive(i);
						}}
						className={i === active ? styles.switchOn : undefined}
						aria-pressed={i === active}
					>
						{i === active && (
							<motion.span layoutId="shopPill" className={styles.switchPill} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
						)}
						<span className={styles.switchLabel}>{s.label}</span>
					</button>
				))}
			</div>
		</div>
	);
}

function DashboardMock() {
	const bars = [42, 58, 50, 72, 64, 86, 78];
	return (
		<div className={`${styles.browser} ${styles.dash}`}>
			<div className={styles.browserBar}>
				<i />
				<i />
				<i />
			</div>
			<div className={styles.dashBody}>
				<div className={styles.dashKpis}>
					{['MAU', 'DAU', '주문'].map((k) => (
						<div key={k}>
							<span>{k}</span>
							<i />
						</div>
					))}
				</div>
				<div className={styles.dashChart}>
					{bars.map((h, i) => (
						<span key={i} style={{ '--h': `${h}%`, '--d': `${i * 60}ms` } as React.CSSProperties} />
					))}
				</div>
			</div>
		</div>
	);
}

export default function ProjectCover({ cover, title }: { cover: Cover; title: string }) {
	switch (cover.type) {
		case 'phone':
			return <Phone src={cover.src} alt={`${title} 화면`} />;
		case 'browser':
			return <Browser src={cover.src} alt={`${title} 화면`} />;
		case 'switch':
			return <ShopSwitch screens={cover.screens} title={title} />;
		case 'dashboard':
			return <DashboardMock />;
	}
}

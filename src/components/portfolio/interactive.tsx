'use client';

import { animate, motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { PointerEvent, useEffect, useRef, useState } from 'react';
import { ArrowUp } from './icons';
import styles from './portfolio.module.scss';

/** 포인터 위치를 --mx/--my CSS 변수로 전달 — 카드 스포트라이트 효과용 */
export function spotlight(e: PointerEvent<HTMLElement>) {
	const el = e.currentTarget;
	const rect = el.getBoundingClientRect();
	el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
	el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function ScrollProgress() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
	return <motion.div className={styles.progress} style={{ scaleX }} aria-hidden="true" />;
}

export function BackToTop() {
	const [show, setShow] = useState(false);

	useEffect(() => {
		const onScroll = () => setShow(window.scrollY > window.innerHeight);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<button
			type="button"
			className={`${styles.toTop} ${show ? styles.toTopShow : ''}`}
			onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
			aria-label="맨 위로"
			tabIndex={show ? 0 : -1}
		>
			<ArrowUp />
		</button>
	);
}

export function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
	const ref = useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true });
	const reduce = useReducedMotion();
	const [display, setDisplay] = useState(reduce ? value : 0);

	useEffect(() => {
		if (!inView || reduce) return;
		const controls = animate(0, value, {
			duration: 1.4,
			ease: [0.22, 1, 0.36, 1],
			onUpdate: (v) => setDisplay(Math.round(v)),
		});
		return () => controls.stop();
	}, [inView, value, reduce]);

	return (
		<span ref={ref}>
			{display.toLocaleString('ko-KR')}
			{suffix}
		</span>
	);
}

export function Marquee({ items, variant = 'light' }: { items: string[]; variant?: 'light' | 'outline' }) {
	// 끊김 없는 루프를 위해 동일 목록을 두 번 렌더 (두 번째는 스크린리더에서 숨김)
	return (
		<div className={`${styles.marquee} ${variant === 'outline' ? styles.marqueeOutline : ''}`}>
			<div className={styles.marqueeTrack}>
				{[0, 1].map((n) => (
					<ul key={n} aria-hidden={n === 1 ? 'true' : undefined}>
						{items.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				))}
			</div>
		</div>
	);
}

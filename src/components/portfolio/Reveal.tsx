'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

type Props = {
	children: ReactNode;
	delay?: number;
	className?: string;
	as?: 'div' | 'li';
};

/** 스크롤 진입 시 살짝 떠오르는 등장 효과. 모션 최소화 설정을 존중합니다. */
export default function Reveal({ children, delay = 0, className, as = 'div' }: Props) {
	const reduce = useReducedMotion();
	const Tag = as === 'li' ? motion.li : motion.div;

	return (
		<Tag
			className={className}
			initial={reduce ? false : { opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '0px 0px -10% 0px' }}
			transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
		>
			{children}
		</Tag>
	);
}

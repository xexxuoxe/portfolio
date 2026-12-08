'use client';

import Link from 'next/link';
import { navItems, profile } from './data/profile';
import { useActiveSection, useScrolled } from './hooks/useActiveSection';
import styles from './portfolio.module.scss';

const sectionIds = navItems.map((item) => item.id);

export default function Header() {
	const active = useActiveSection(sectionIds);
	const scrolled = useScrolled();

	return (
		<header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
			<div className={styles.headerInner}>
				<Link href="/#top" className={styles.logo} aria-label="맨 위로">
					{profile.nameEn.split(' ')[0]}
					<span>.</span>
				</Link>
				<nav aria-label="섹션 이동">
					<ul className={styles.nav}>
						{navItems.map((item) => (
							<li key={item.id}>
								<Link
									href={`/#${item.id}`}
									className={active === item.id ? styles.navActive : undefined}
									aria-current={active === item.id ? 'true' : undefined}
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
				<a href={`mailto:${profile.email}`} className={styles.headerCta}>
					연락하기
				</a>
			</div>
		</header>
	);
}

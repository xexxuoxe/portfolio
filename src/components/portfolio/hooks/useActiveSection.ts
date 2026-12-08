import { useEffect, useState } from 'react';

/** 화면 중앙 띠에 걸린 섹션 id를 반환 — 섹션 높이와 무관하게 동작 */
export function useActiveSection(ids: string[]) {
	const [active, setActive] = useState('');

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) setActive(entry.target.id);
				});
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);

		ids.forEach((id) => {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		});

		return () => observer.disconnect();
	}, [ids]);

	return active;
}

export function useScrolled(offset = 8) {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > offset);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, [offset]);

	return scrolled;
}

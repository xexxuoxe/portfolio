'use client';

import PostWritePage from '@components/main/post/write/postWrite.component';
import PostItem from '@components/main/post/list/components/postItem';
import Header from './Header';
import Projects from './Projects';
import { SectionHead } from './ui';
import { BackToTop, ScrollProgress } from './interactive';
import { About, Contact, ExperienceSection, Hero, Skills, StackMarquee } from './sections';
import { marquee } from './data/profile';
import styles from './portfolio.module.scss';

/*
	One-page 흐름
	Hero(누구인지·현재 소속·핵심 지표) → Stack → About(일하는 방식) → Experience(경력)
	→ Projects(증거) → Skills → Guestbook(소통) → Contact(전환)
*/
export default function Portfolio() {
	return (
		<div className={styles.page}>
			<a href="#about" className={styles.skip}>
				본문으로 건너뛰기
			</a>
			<ScrollProgress />
			<Header />
			<main>
				<Hero />
				<StackMarquee items={marquee} />
				<About />
				<ExperienceSection />
				<Projects />
				<Skills />
				<section id="guestbook" className={styles.section}>
					<div className={styles.container}>
						<SectionHead
							index="05"
							label="Guestbook"
							title="한 줄 남겨주세요"
							desc="포트폴리오에 대한 의견, 응원, 무엇이든 좋아요. GitHub 로그인 후 작성할 수 있어요."
						/>
						<div className={styles.guestbook}>
							<div className={styles.guestbookWrite}>
								<PostWritePage />
							</div>
							<div className={styles.guestbookList}>
								<PostItem />
							</div>
						</div>
					</div>
				</section>
			</main>
			<Contact />
			<BackToTop />
		</div>
	);
}

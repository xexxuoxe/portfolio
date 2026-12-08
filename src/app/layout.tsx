import type { Metadata, Viewport } from 'next';
import Providers from './providers';
import './globals.scss';

export const metadata: Metadata = {
	title: '이은서 | Frontend Developer',
	description:
		'기획부터 배포까지, 사용자가 가장 먼저 보는 화면을 책임지는 프론트엔드 개발자 이은서의 포트폴리오입니다.',
	openGraph: {
		title: '이은서 | Frontend Developer',
		description: '기획부터 배포까지, 사용자가 가장 먼저 보는 화면을 책임지는 프론트엔드 개발자',
		type: 'website',
		locale: 'ko_KR',
	},
};

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: '#ffffff',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="ko">
			<body>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}

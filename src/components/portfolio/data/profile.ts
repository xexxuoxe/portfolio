/*
	포트폴리오 콘텐츠 단일 소스
	- 내용 수정은 이 파일만 고치면 페이지 전체에 반영됩니다.
*/

export const profile = {
	name: '이은서',
	nameEn: 'Eunseo Lee',
	role: 'Frontend Developer',
	headlineTop: '기획부터 운영까지,',
	headlineRotate: ['앱 속 커머스를', '멀티 제휴몰을', '어드민 대시보드를', '첫 화면을'],
	headlineBottom: '책임지는 개발자',
	summary:
		'삼성월렛 선물하기, 딜라이브몰 같은 커머스 서비스를 Next.js · TypeScript로 만들고 운영합니다. WebView·앱 연동부터 모노레포 멀티 몰 구조까지, 사용자가 끊김 없이 탐색하는 흐름을 고민합니다.',
	current: '지니웍스 플랫폼개발팀',
	email: 'dlwltn1283@naver.com',
	phone: '010-7512-1283',
	links: {
		github: 'https://github.com/xexxuoxe',
		blog: 'https://xexxuoxe.tistory.com/',
	},
};

export const stats = [
	{ value: 1500, suffix: '+', label: '지난 1년간 직접 작성한 커밋' },
	{ value: 5, suffix: '', label: '지니웍스에서 맡은 서비스' },
	{ value: 4, suffix: '+', label: '하나의 코드베이스로 운영하는 제휴몰' },
];

/*
	커밋 활동 — 회사 레포 5개의 git log 에서 본인 커밋만 집계 (merge 커밋 제외)
	swallet-user-front / mallpie-user-front / mallpie-*-admin-front
*/
export const activity = {
	months: ['25.12', '26.01', '26.02', '26.03', '26.04', '26.05', '26.06', '26.07', '26.08', '26.09', '26.10', '26.11', '26.12'],
	series: [
		{ id: 'wallet', label: '삼성월렛 선물하기', values: [7, 27, 22, 67, 74, 77, 107, 133, 93, 53, 95, 82, 16] },
		{ id: 'mallpie', label: '몰파이 · 제휴몰', values: [0, 24, 66, 88, 61, 24, 0, 51, 44, 53, 126, 36, 8] },
		{ id: 'admin', label: '어드민 · 파트너센터', values: [21, 24, 0, 2, 6, 7, 6, 12, 12, 3, 5, 12, 1] },
	],
	// 커밋 메시지 키워드로 본 주요 작업 (본인 커밋 기준)
	themes: [
		{ count: 119, label: '딜라이브몰 신규 구축' },
		{ count: 89, label: '수요오픈런 주간 이벤트 운영' },
		{ count: 38, label: '쿠폰함 · 쿠폰 이벤트' },
		{ count: 35, label: 'WebView 뒤로가기' },
		{ count: 28, label: 'AI 추천 · 개인화' },
		{ count: 28, label: '비회원 주문 플로우' },
		{ count: 25, label: '컬쳐랜드 제휴몰' },
		{ count: 24, label: '혜택 알림' },
	],
	note: '2025.12 — 2026.12 · 회사 레포 5개 · merge 커밋 제외',
};

export const marquee = [
	'Next.js', 'React', 'TypeScript', 'TanStack Query', 'Zustand', 'Chakra UI',
	'Turborepo', 'pnpm workspace', 'WebView Bridge', 'React Hook Form', 'Zod', 'MUI', 'Redux Toolkit',
	'ApexCharts', 'Vite', 'SCSS', 'Figma',
];

export const strengths = [
	{
		no: '01',
		title: '앱 속 웹을 앱처럼',
		desc: 'WebView 환경에서 네이티브 브릿지·앱 스킴 연동, 스크롤·백키 상태 보존, iOS 키보드 이슈까지 챙겨 끊김 없는 탐색 흐름을 만듭니다.',
	},
	{
		no: '02',
		title: '하나의 코드베이스, 여러 서비스',
		desc: 'Turborepo 모노레포에서 shopId 분기와 공통 브릿지 레이어로, 새 제휴몰을 빠르게 붙일 수 있는 구조를 설계합니다.',
	},
	{
		no: '03',
		title: '운영까지 생각하는 개발',
		desc: 'JSON 설정 기반 이벤트 자동 전환, 혜택 계산 로직 공용 유틸화처럼 배포 없이도 운영할 수 있는 구조를 지향합니다.',
	},
	{
		no: '04',
		title: '협업과 AI 활용',
		desc: '기획·디자인 의도와 개발 제약을 함께 이해해 조율하고, Cursor·Claude 등 AI 도구로 반복 작업을 줄여 핵심 문제에 집중합니다.',
	},
];

export type Experience = {
	company: string;
	group?: ProjectGroup;
	period: string;
	role: string;
	current?: boolean;
	summary: string;
	achievements: string[];
	stack: string[];
};

export const experiences: Experience[] = [
	{
		company: '지니웍스 (Geniworks)',
		group: 'geniworks',
		period: '2025.12 — 현재',
		role: '플랫폼개발팀 · 프론트엔드 개발 (주임)',
		current: true,
		summary: '커머스 플랫폼 몰파이 기반 서비스와 삼성월렛 선물하기의 프론트엔드를 개발·운영합니다.',
		achievements: [
			'삼성월렛 선물하기 WebView 커머스 개발·운영, 주요 기능 개발과 주간 프로모션 운영 담당',
			'딜라이브몰 신규 구축을 프론트엔드 주도로 진행해 약 2개월 만에 오픈',
			'Turborepo 모노레포에서 하나의 코드베이스로 여러 제휴몰 운영',
			'CPS몰 리뉴얼, 파트너센터·통합 어드민 통계 대시보드 개발',
		],
		stack: ['Next.js', 'React', 'TypeScript', 'TanStack Query', 'Zustand', 'Chakra UI', 'Turborepo', 'pnpm workspace', 'MUI', 'Redux Toolkit'],
	},
	{
		company: '시원스쿨 (에스제이더블유인터내셔널)',
		group: 'siwon',
		period: '2024',
		role: 'Frontend Developer',
		summary: '교육 서비스의 수강신청·강좌 탐색 화면을 Next.js 기반으로 개발했습니다.',
		achievements: [
			'시원스쿨 LAB 모바일 수강신청·교재/MP3 페이지를 7일 만에 구축',
			'일본어 맞춤강좌찾기 — Zustand 기반 실시간 필터링 추천 페이지 개발',
		],
		stack: ['Next.js', 'TypeScript', 'Zustand', 'SCSS'],
	},
];

export type ProjectGroup = 'geniworks' | 'siwon' | 'personal';

export type Cover =
	| { type: 'phone'; src: string }
	| { type: 'browser'; src: string }
	| { type: 'switch'; screens: { label: string; src: string }[] }
	| { type: 'dashboard' };

export type Project = {
	id: string;
	group: ProjectGroup;
	featured?: boolean;
	title: string;
	category: string;
	period: string;
	company: string;
	summary: string;
	outcome?: string;
	highlights: string[];
	stack: string[];
	cover: Cover;
	tone: [string, string];
	links: { label: string; href: string }[];
	note?: string;
};

export const projectGroups: { id: 'all' | ProjectGroup; label: string }[] = [
	{ id: 'all', label: '전체' },
	{ id: 'geniworks', label: '지니웍스' },
	{ id: 'siwon', label: '시원스쿨' },
	{ id: 'personal', label: '개인' },
];

export const projects: Project[] = [
	{
		id: 'samsung-wallet',
		group: 'geniworks',
		featured: true,
		title: '삼성월렛 선물하기',
		category: 'WebView Commerce',
		period: '2025.12 — 현재',
		company: '지니웍스',
		summary: 'Samsung Wallet 앱 안에서 동작하는 WebView 기반 모바일 커머스를 개발·운영합니다.',
		outcome: 'WebView 환경의 탐색 흐름 안정화, 이벤트 운영 효율화',
		highlights: [
			'홈 AI 추천상품 영역 신규 개발, 네이티브 브릿지로 개인화 설정 연동',
			'혜택 알림 기능 개발 (알림 등록/해제, 주차별 알림 일정, 앱 연동)',
			'상품 API 호출 최적화·캐싱, 하단 탭 전환 성능 개선',
			'WebView 뒤로가기·스크롤 상태 보존으로 앱 같은 탐색 흐름 구현',
			'상품상세 최대혜택가 영역 개발, 혜택 계산 로직 공용화',
			'이벤트 기간별 자동 전환 구조로 배포 없는 운영 구현',
			'주소 자동완성, 키보드 가림 해결 등 모바일 입력 UX 개선',
		],
		stack: ['Next.js', 'TypeScript', 'Chakra UI', 'TanStack Query', 'Zustand', 'React Hook Form', 'Zod', 'WebView Bridge'],
		cover: { type: 'phone', src: '/images/geni_wallet.jpg' },
		tone: ['#e9eeff', '#c9d4ff'],
		links: [],
		note: '앱 내에서만 접속 가능',
	},
	{
		id: 'dlivemall',
		group: 'geniworks',
		title: '딜라이브몰 신규 구축',
		category: 'Commerce · New Build',
		period: '2026.09 — 2026.11',
		company: '지니웍스',
		summary: '케이블TV 사업자 딜라이브의 커머스몰을 몰파이 모노레포 위에 새로 구축했습니다.',
		outcome: '프론트엔드 개발 주도로 운영 도메인 오픈 완료',
		highlights: [
			'회원가입·로그인·계정 찾기·TV 가입자 인증 등 회원 체계 전반 개발',
			'본인인증 기반 비회원 주문·주문조회 플로우 구현',
			'포인트 결제, 교환권 포인트 전액 결제 구현',
			'로그인 실패 잠금, 세션 타임아웃, 토큰 갱신 등 보안 요건 대응',
			'TV 앱 연동 결제, 앱 푸시·뒤로가기 등 네이티브 앱 연동',
		],
		stack: ['Next.js', 'TypeScript', 'TanStack Query', 'Turborepo'],
		cover: { type: 'phone', src: '/images/geni_dlive.jpg' },
		tone: ['#e3f7fa', '#b9ebf2'],
		links: [{ label: 'Live', href: 'https://dlivemall.co.kr/v1' }],
	},
	{
		id: 'mallpie-multi',
		group: 'geniworks',
		title: '몰파이 멀티 제휴몰 운영',
		category: 'Monorepo · Multi-tenant',
		period: '2026.01 — 현재',
		company: '지니웍스',
		summary: 'Turborepo 모노레포에서 shopId 분기로 여러 제휴사 전용 몰을 하나의 코드베이스로 운영합니다.',
		outcome: '하나의 코드베이스로 신규 제휴몰을 빠르게 추가할 수 있는 구조 확보',
		highlights: [
			'모두의딜, 돈버는통화, 컬쳐랜드 등 제휴몰별 인증·결제·화면 분기 구현',
			'제휴 앱 진입 시 자동 로그인과 세션 재인증 연동',
			'제휴 앱별로 흩어진 앱 연동 코드를 공통 브릿지 레이어로 통합',
			'공통 컴포넌트화로 신규 몰 추가 비용 축소',
		],
		stack: ['Turborepo', 'pnpm workspace', 'Next.js', 'TypeScript'],
		cover: {
			type: 'switch',
			screens: [
				{ label: 'modudeal', src: '/images/geni_modudeal.jpg' },
				{ label: 'dlivemall', src: '/images/geni_dlive.jpg' },
				{ label: 'nate', src: '/images/geni_nate.jpg' },
				{ label: 'hanapay', src: '/images/geni_hanapay.jpg' },
			],
		},
		tone: ['#fff0ec', '#ffd3c7'],
		links: [],
	},
	{
		id: 'cps-mall',
		group: 'geniworks',
		title: '몰파이 CPS몰 리뉴얼',
		category: 'Renewal',
		period: '2026.01 — 2026.04',
		company: '지니웍스',
		summary: '비회원 CPS몰의 레이아웃을 독립 구현하고 홈·장바구니·주문 UI를 전면 개편했습니다.',
		outcome: 'CPS몰 홈 전면 리뉴얼로 탐색 동선 개선',
		highlights: [
			'레이아웃 독립 구현으로 다른 몰과 분리된 UI 확장성 확보',
			'홈 데이터 캐싱, S3 기반 카테고리 데이터 연동',
			'추천상품 SDK 연동',
			'장바구니·주문 UI 전면 개편, 최저가 비교 뱃지',
		],
		stack: ['Next.js', 'TypeScript', 'TanStack Query'],
		cover: { type: 'phone', src: '/images/geni_cps.jpg' },
		tone: ['#f1ecff', '#dcd2ff'],
		links: [{ label: 'Live', href: 'https://modudeal.kr/v1' }],
	},
	{
		id: 'partner-admin',
		group: 'geniworks',
		title: '파트너센터 · 통합 어드민',
		category: 'Admin · Dashboard',
		period: '2025.12 — 현재',
		company: '지니웍스',
		summary: '제휴 파트너용 통계 대시보드와, 몰파이 전체를 운영하는 통합 어드민 기능을 개발했습니다.',
		highlights: [
			'MAU·DAU 서비스 지표, 주문·판매 통계 대시보드 (ApexCharts)',
			'화면과 데이터가 일치하는 엑셀 다운로드 구현',
			'로그인 인증번호, 세션 타임아웃, 중복 로그인 차단 등 보안 강화',
			'통합 어드민 공동구매·특가 프로모션·진열 관리 기능 개발',
		],
		stack: ['React', 'TypeScript', 'Vite', 'MUI', 'Redux Toolkit', 'ApexCharts', 'Turborepo'],
		cover: { type: 'dashboard' },
		tone: ['#eef0f4', '#d9dde6'],
		links: [],
	},
	{
		id: 'threed',
		group: 'personal',
		title: 'Threed — 기술 블로그 플랫폼',
		category: 'Side Project',
		period: '2025.05 · 1개월',
		company: '개인 프로젝트',
		summary: '기업 기술 블로그를 한곳에서 모아보는 플랫폼을 기획부터 배포까지 혼자 만들었습니다.',
		highlights: [
			'로그인 상태에 따라 콘텐츠를 동적으로 렌더링해 개인화된 경험 제공',
			'AI 도구를 활용해 기획·설계·디자인·개발·배포 전 과정을 1인 수행',
			'모듈화된 API 계층과 아키텍처 중심 폴더 구조로 확장성 확보',
		],
		stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'SCSS'],
		cover: { type: 'browser', src: '/images/threed_img01.png' },
		tone: ['#efedff', '#d6d1ff'],
		links: [
			{ label: 'Live', href: 'https://threedblog.netlify.app/' },
			{ label: 'GitHub', href: 'https://github.com/xexxuoxe/Threed' },
			{
				label: 'Figma',
				href: 'https://www.figma.com/design/l7CHtob6upjCQOw8ZMc04K/%EA%B8%B0%EC%88%A0%EB%B8%94%EB%A1%9C%EA%B7%B8?node-id=0-1&t=xJ3r1tKJd7qE0Jlz-1',
			},
		],
	},
	{
		id: 'siwon-lab',
		group: 'siwon',
		title: '시원스쿨 LAB 모바일 구축',
		category: 'Mobile Web',
		period: '2024 · 7일',
		company: '시원스쿨',
		summary: '수강신청·교재/MP3 페이지를 모바일 최적화 구조로 짧은 기간 안에 구축했습니다.',
		highlights: [
			'과목별 API를 유동적으로 바인딩해 단일 코드베이스로 여러 과목 대응',
			'강의·교재 상세 페이지 동적 렌더링 및 UI/UX 개선',
			'SCSS 모듈과 공통 컴포넌트 단위 구조로 스타일 일관성 확보',
		],
		stack: ['Next.js', 'TypeScript', 'SCSS'],
		cover: { type: 'phone', src: '/images/lab_img01.png' },
		tone: ['#eaf0ff', '#cdd9ff'],
		links: [{ label: 'Live', href: 'https://lab.siwonschool.com/m/?s=products' }],
	},
	{
		id: 'siwon-japan',
		group: 'siwon',
		title: '시원스쿨 일본어 맞춤강좌찾기',
		category: 'Web',
		period: '2024 · 14일',
		company: '시원스쿨',
		summary: '난이도·상품 조건을 조합해 내게 맞는 강좌를 바로 찾는 추천 페이지입니다.',
		highlights: [
			'API 데이터 구조에 맞춘 상태 초기화와 조건별 실시간 필터링',
			'Zustand로 컴포넌트 간 상태 공유와 데이터 흐름 단순화',
			'선택한 필터를 UI 문구에 즉시 반영해 현재 상태를 명확히 인지',
		],
		stack: ['Next.js', 'TypeScript', 'Zustand', 'SCSS'],
		cover: { type: 'browser', src: '/images/japan_img02.png' },
		tone: ['#ffeeee', '#ffd4d4'],
		links: [{ label: 'Live', href: 'https://japan.siwonschool.com/?s=products&cate=3' }],
	},
];

/*
	그 밖의 프로젝트 — 대표 카드와 겹치지 않는 굵직한 작업
*/
export const otherProjects = [
	{
		title: 'nginx 403 보안 차단 적용 · 전 서버 점검',
		year: '2026.12',
		client: '지니웍스 · 전 서비스',
		desc: '.env·.git 같은 민감 경로를 403으로 차단하고, 전체 운영 서버 22대·도메인 27개를 직접 점검해 누락된 서버를 찾아 보완',
		stack: ['nginx', 'AWS EC2', 'Claude Code'],
	},
	{
		title: '주소검색 API 이중화',
		year: '2026.01',
		client: '지니웍스 · 삼성월렛 / 몰파이',
		desc: '주소 API 장애 시에도 배송지 입력이 막히지 않도록 주소검색을 이중화해 삼성월렛·몰파이에 적용',
		stack: ['Next.js', 'TypeScript'],
	},
	{
		title: '교환권(바우처) 판매 기능',
		year: '2026.08 — 2026.10',
		client: '지니웍스 · 몰파이',
		desc: '배송상품 중심이던 몰에 교환권 판매 추가 — 장바구니·결제·주문취소·주문상세 흐름 구현',
		stack: ['Next.js', 'TanStack Query', 'Turborepo'],
	},
];

/*
	작은 개선 로그 — 회사 git 히스토리(본인 커밋)에서 고른 작은 작업들
*/
export type ImprovementCat = 'ux' | 'webview' | 'perf' | 'stable' | 'logic';

export const improvementCats: { id: ImprovementCat; label: string }[] = [
	{ id: 'ux', label: 'UX 디테일' },
	{ id: 'webview', label: 'WebView · 앱' },
	{ id: 'perf', label: '성능' },
	{ id: 'stable', label: '안정성 · 보안' },
	{ id: 'logic', label: '커머스 로직' },
];

export const improvements: { date: string; service: string; cat: ImprovementCat; text: string }[] = [
	{ date: '2026.12', service: '삼성월렛', cat: 'stable', text: '결제 로그에 남던 민감 정보 마스킹 처리' },
	{ date: '2026.11', service: '삼성월렛', cat: 'webview', text: '연쇄 뒤로가기·필터 초기화 문제 해결' },
	{ date: '2026.11', service: '삼성월렛', cat: 'ux', text: '공용 툴팁 컴포넌트 분리' },
	{ date: '2026.11', service: '삼성월렛', cat: 'webview', text: 'One UI 신규 버전 하단 메뉴 대응' },
	{ date: '2026.11', service: '삼성월렛', cat: 'logic', text: '포인트 충전 후 결제 페이지에 금액이 갱신되지 않던 문제 수정' },
	{ date: '2026.11', service: '몰파이', cat: 'stable', text: '임직원몰 로그인이 풀리던 문제 해결' },
	{ date: '2026.10', service: '몰파이', cat: 'stable', text: '비회원 상태에서 로그인이 의도치 않게 풀리던 문제 해결' },
	{ date: '2026.10', service: '몰파이', cat: 'ux', text: '인증 버튼 중복 클릭 방지' },
	{ date: '2026.10', service: '삼성월렛', cat: 'perf', text: 'AI 추천 응답 캐싱으로 홈 로딩 개선' },
	{ date: '2026.10', service: '삼성월렛', cat: 'webview', text: '뒤로가기 시 앱이 종료되던 현상 수정' },
	{ date: '2026.09', service: '몰파이', cat: 'stable', text: '제휴몰 세션 만료 처리 공통화' },
	{ date: '2026.09', service: '삼성월렛', cat: 'webview', text: '푸시 알림으로 진입한 화면의 뒤로가기 흐름 정리' },
	{ date: '2026.08', service: '삼성월렛', cat: 'ux', text: '상품 상세 다녀올 때 스크롤 위치·필터 유지' },
	{ date: '2026.08', service: '삼성월렛', cat: 'logic', text: '쿠폰 재선택 시 결제 금액이 어긋나던 문제 수정' },
	{ date: '2026.08', service: '삼성월렛', cat: 'webview', text: '알림 권한 안내, 기기 설정과 서버 알림 상태 동기화' },
	{ date: '2026.07', service: '삼성월렛', cat: 'stable', text: '선물 받는 사람이 잘못 지정되던 경합 버그 해결' },
	{ date: '2026.07', service: '삼성월렛', cat: 'perf', text: '홈 지연 로딩으로 첫 화면 렌더링 개선' },
	{ date: '2026.07', service: '삼성월렛', cat: 'ux', text: '공유 링크 미리보기 개선, 비회원 공유 진입 지원' },
	{ date: '2026.07', service: '삼성월렛', cat: 'logic', text: '옵션 품절 상태 표시 개선' },
	{ date: '2026.06', service: '삼성월렛', cat: 'ux', text: '다크모드 전반 대응' },
	{ date: '2026.05', service: '삼성월렛', cat: 'perf', text: '이벤트 탭 불필요한 API 호출 축소' },
	{ date: '2026.05', service: '삼성월렛', cat: 'ux', text: '주소 입력 자동완성 적용' },
	{ date: '2026.04', service: '삼성월렛', cat: 'perf', text: '폰트 깜빡임 개선, 하단 탭 반응 속도 개선' },
	{ date: '2026.04', service: '삼성월렛', cat: 'webview', text: '키보드가 입력창을 가리던 현상 수정' },
];

export const skills = [
	{ group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'JavaScript'] },
	{ group: 'State · Data', items: ['TanStack Query', 'Zustand', 'Redux Toolkit', 'React Hook Form', 'Zod'] },
	{ group: 'UI · Styling', items: ['Chakra UI', 'MUI', 'SCSS', 'Tailwind CSS', 'Framer Motion', 'ApexCharts'] },
	{ group: 'Architecture', items: ['Turborepo', 'pnpm workspace', 'Vite', 'WebView · Native Bridge'] },
	{ group: 'Backend · Infra', items: ['Node.js', 'Express', 'Vercel', 'Netlify', 'Git / GitHub'] },
	{ group: 'Design', items: ['Figma', 'Zeplin', 'Photoshop'] },
	{ group: 'AI Workflow', items: ['Cursor', 'Claude', 'ChatGPT'] },
];

export const navItems = [
	{ id: 'about', label: 'About' },
	{ id: 'experience', label: 'Experience' },
	{ id: 'projects', label: 'Projects' },
	{ id: 'skills', label: 'Skills' },
	{ id: 'guestbook', label: 'Guestbook' },
	{ id: 'contact', label: 'Contact' },
];

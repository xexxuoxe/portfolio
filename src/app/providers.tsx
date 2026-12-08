'use client';

import { Suspense } from 'react';
import { SessionProvider } from 'next-auth/react';
import Loading from './loading';
import ErrorWrapper from '@lib/error/errorWrapper.boundary';
import { AlertProvider } from '@lib/alert/alert.context';
import { LoadingProvider } from '@lib/loading/loading.context';
import { ResponsiveProvider } from '@lib/context/responsive.context';

export default function Providers({ children }: { children: React.ReactNode }) {
	return (
		<ErrorWrapper>
			<AlertProvider>
				<LoadingProvider>
					<Suspense fallback={<Loading />}>
						<ResponsiveProvider>
							<SessionProvider>{children}</SessionProvider>
						</ResponsiveProvider>
					</Suspense>
				</LoadingProvider>
			</AlertProvider>
		</ErrorWrapper>
	);
}

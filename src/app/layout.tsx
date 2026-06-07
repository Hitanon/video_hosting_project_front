import type { Metadata } from 'next'
import { Noto_Sans } from 'next/font/google'

import { Layout } from '@/components/layout/layout'

import './globals.scss'

const notoSans = Noto_Sans({
	variable: '--font-noto-sans',
	subsets: ['latin']
})

export const metadata: Metadata = {
	title: 'RED Video',
	description: 'Best App for Watching Videos'
}

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			lang='en'
			className={`${notoSans.variable} h-full antialiased`}
		>
			<body className='min-h-full flex flex-col'>
				<Layout>{children}</Layout>
			</body>
		</html>
	)
}

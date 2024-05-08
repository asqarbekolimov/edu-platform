import Footer from './_components/footer'
import Navbar from './_components/navbar'
import { ChildProps } from '@/types'

function Layout({ children }: ChildProps) {
	return (
		<div>
			<Navbar />
			<main>{children}</main>
			<Footer />
		</div>
	)
}

export default Layout

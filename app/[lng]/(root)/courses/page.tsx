import TopBar from '@/components/shared/top-bar'
import React from 'react'
import AllCourses from './_components/all-courses'

function Layout() {
	return (
		<>
			<TopBar label='allCourses' description='allCourseDescription' />
			<AllCourses />
		</>
	)
}

export default Layout

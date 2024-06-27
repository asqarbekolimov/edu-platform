import TopBar from '@/components/shared/top-bar'
import React from 'react'
import AllCourses from './_components/all-courses'
import { getAllCourses } from '@/actions/course.action'
import { SearchParamsProps } from '@/app.types'

async function Layout({ searchParams }: SearchParamsProps) {
	const resultJSON = await getAllCourses({
		page: searchParams.page ? +searchParams.page : 1,
		filter: searchParams.filter,
		searchQuery: searchParams.q,
	})

	const result = JSON.parse(JSON.stringify(resultJSON))
	return (
		<>
			<TopBar label='allCourses' description='allCourseDescription' />
			<AllCourses result={result} />
		</>
	)
}

export default Layout

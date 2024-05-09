import { ReactNode } from 'react'

export interface ChildProps {
	children: ReactNode
}

export interface LngParams {
	params: { lng: string }
}

export interface ICourse {
	title: string
	previewImage: string
	level: string
	author: {
		image: string
		name: string
	}
	oldPrice: number
	currentPrice: number
}

export interface ICategory {
	label: string
	icon: string
}

export interface IInstructor {
	name: string
	image: string
	job: string
}

export interface IArchivedBlog {
	year: string
	blogs: IBlog[]
}

export interface IAuthor {
	name: string
	id: string
	bio: string
	avatar: {
		url: string
	}
	blogs: IBlog[]
}

export interface ICategoryAndTags {
	name: string
	slug: string
}

export interface IBlog {
	title: string
	description: string
	category: ICategoryAndTags
	tag: ICategoryAndTags
	author: IAuthor
	image: {
		url: string
	}
	createdAt: string
	content: {
		html: string
	}
	slug: string
}

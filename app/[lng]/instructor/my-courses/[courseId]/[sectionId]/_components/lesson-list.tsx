import { deleteLesson } from '@/actions/lesson.action'
import { ILesson } from '@/app.types'
import { Draggable } from '@hello-pangea/dnd'
import { Grip, Pencil, Trash2 } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { toast } from 'sonner'

interface Props {
	lesson: ILesson
	index: number
	onStartEdit: () => void
}

function LessonList({ index, lesson, onStartEdit }: Props) {
	const pathname = usePathname()

	const onDelte = () => {
		const isConfirmed = confirm('Are you sure you want to delete this lesson?')
		if (isConfirmed) {
			const promise = deleteLesson(lesson._id, pathname)

			toast.promise(promise, {
				loading: 'Deleting lesson...',
				success: 'Lesson deleted successfully!',
				error: 'Failed to delete lesson!',
			})
		}
	}
	return (
		<Draggable draggableId={lesson._id} index={index}>
			{provided => (
				<div
					className='mb-4 flex items-center gap-x-2 rounded-md border bg-secondary text-sm'
					ref={provided.innerRef}
					{...provided.draggableProps}
				>
					<div
						className='rounded-l-md border-r border-r-background bg-background/50 px-2 py-3 transition hover:bg-background/80'
						{...provided.dragHandleProps}
					>
						<Grip />
					</div>
					<span>{lesson.title}</span>
					<div className='ml-auto flex items-center gap-x-2 pr-2'>
						<Pencil
							className='size-4 cursor-pointer transition hover:opacity-75'
							onClick={onStartEdit}
						/>
						<Trash2
							className='size-4 cursor-pointer transition hover:opacity-75'
							onClick={onDelte}
						/>
					</div>
				</div>
			)}
		</Draggable>
	)
}

export default LessonList

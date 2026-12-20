// import { queryClient } from '../../main'
// import { useQuery } from '@tanstack/react-query'
// import { NotesListView } from './NotesListView'
// import { Loader } from '../Loader'
// import { fetchNoteList } from '../../api/Notes'
// import { fetchUserNotes } from '../../api/User'

// export const FetchNotesListView = ({ userId }) => {
//   console.log('FetchNotesListView userId', userId)

//   const notesListQuery = useQuery({
//     queryFn: () => fetchUserNotes(userId),
//     queryKey: ['notes'],
//     retry: false,
//   })

//   console.log('notesListQuery.data', notesListQuery.data)

//   switch (notesListQuery.status) {
//     case 'pending':
//       return <Loader />
//     case 'success':
//       return <NotesListView notes={notesListQuery.data.list} />
//     case 'error':
//       return (
//         <div>
//           <span>Произошла ошибка</span>
//           <button onClick={() => notesListQuery.refetch()}>
//             Повторить запрос
//           </button>
//         </div>
//       )
//   }
// }

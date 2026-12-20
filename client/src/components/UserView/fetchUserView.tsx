// import { useQuery } from '@tanstack/react-query'
// import { FC } from 'react'
// import { fetchUser } from '../../api/User'
// // import { queryClient } from '@tanstack/react-query'
// import { Loader } from '../Loader'
// import { UserView } from './UserView'

// interface FetchUserViewProps {
//   userId: string
// }

// export const FetchUserView: FC<FetchUserViewProps> = ({ userId }) => {
//   console.log('FetchUserView userId', userId)

//   const userQuery = useQuery({
//     queryFn: () => fetchUser(userId), // функция, которая делает запрос
//     queryKey: ['users', userId], // уникальный ключ для кеширования
//   })

//   console.log('FetchUserView userQueryUser', userQuery)

//   switch (userQuery.status) {
//     case 'pending':
//       return <Loader />
//     case 'success':
//       return <UserView user={userQuery.data} />
//     case 'error':
//       return (
//         <div>
//           <p>Ошибка загрузки данных</p>
//           <button onClick={() => userQuery.refetch()}>Повторить запрос</button>
//         </div>
//       )
//   }
// }

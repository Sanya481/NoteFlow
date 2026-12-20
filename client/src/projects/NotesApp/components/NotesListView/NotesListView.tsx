import type { Note } from '@api/Notes';
import { deleteNote, fetchUserNotes } from '@api/User';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Loader } from '@/components/Loader';
import useToast from '@/hooks/useToast';
import { NoteView } from '../NoteView';
import Pagination from '../Pagination/Pagination';
import styles from './styles.module.scss';

export const NotesListView = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [deletingNoteId, setDeletingNoteId] = useState<string | null>(null);
  const [explodingNoteId, setExplodingNoteId] = useState<string | null>(null);

  const { addToast } = useToast();

  const notesListQuery = useQuery({
    queryFn: () => fetchUserNotes(currentPage), // Передаём текущую страницу
    queryKey: ['notes', currentPage], // Ключ зависит от страницы
    retry: false,
  });

  const queryClient = useQueryClient();

  // console.log('NotesListView.data', notesListQuery.data);

  const handleDelete = (id: string) => {
    // console.log('DeleteNote', id);
    // 🎬 Начинаем анимацию дрожания
    setDeletingNoteId(id); // ← Запоминаем какую заметку удаляем
    // 🚀 Запускаем мутацию
    deleteNoteMutation.mutate(id);

    // ⏰ Планируем анимацию "лопания"
    setTimeout(() => {
      setExplodingNoteId(id);
    }, 1700);
  };

  const deleteNoteMutation = useMutation({
    mutationFn: (id: string) => deleteNote(id), // 🛠️ Функция для выполнения
    onSuccess: () => {
      // console.log('deleteNoteData', data);
      addToast({ message: 'Заметка удалена', type: 'success' });

      // 🔄 Инвалидируем кэш
      queryClient.invalidateQueries({ queryKey: ['notes', currentPage] });
    },
    onError: () => {
      // console.log(error);
      addToast({ message: 'Не удалось удалить заметку', type: 'error' });

      // ❌ Сбрасываем состояния анимации при ошибке
      setDeletingNoteId(null);
      setExplodingNoteId(null);
    },
    onSettled: () => {
      // ✅ Вызывается ВСЕГДА когда запрос завершился
      // Через 2.3 секунды (время всей анимации) сбрасываем состояния
      setTimeout(() => {
        setDeletingNoteId(null);
        setExplodingNoteId(null);
      }, 2300); // 1500ms дрожание + 800ms лопание
    },
  });

  switch (notesListQuery.status) {
    case 'pending':
      return <Loader />;
    case 'success':
      return (
        <>
          <ul className={styles.noteListView}>
            {notesListQuery.data?.list.map((note: Note) => (
              <li
                key={note.id}
                className={
                  explodingNoteId === note.id
                    ? styles.noteExplode
                    : deletingNoteId === note.id
                      ? styles.notePanic
                      : ''
                }
              >
                <NoteView
                  note={note}
                  onDelete={() => handleDelete(note.id)}
                  isDeleting={
                    deletingNoteId === note.id || explodingNoteId === note.id
                  }
                />
              </li>
            ))}
          </ul>

          <Pagination
            pageCount={notesListQuery.data.pageCount}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </>
      );
    case 'error':
      return (
        <div>
          <span>Произошла ошибка</span>
          <button type="button" onClick={() => notesListQuery.refetch()}>
            Повторить запрос
          </button>
        </div>
      );
  }
};

import { CalendarIcon } from '@icons/CalendarIcon';
import { TrashIcon } from '@icons/TrashIcon';
import type { FC } from 'react';
// import { EditIcon } from '@icons/EditIcon'
import './styles.module.scss';
import type { Note } from '@api/Notes';
import { Loader } from '@/components/Loader';

const formatDate = (timestamp: number): string => {
  // (число миллисекунд с 1970)
  // console.log('timestamp заметки', timestamp)
  const date = new Date(timestamp);
  // console.log('date создания заметки', date)

  // undefined = автоматически брать локаль браузера
  return date.toLocaleString(undefined, {
    day: '2-digit', // День: 05 (всегда две цифры)
    month: 'short', // Месяц: дек. (сокращённое название)
    year: 'numeric', // Год: 2024 (полный год)
    hour: '2-digit', // Часы: 09 (часы с ведущим нулём)
    minute: '2-digit', // Минуты: 30 (минуты с ведущим нулём)
  });
};

interface NoteViewProps {
  note: Note;
  isDeleting?: boolean;
  // onEdit?: () => void
  onDelete?: () => void;
  onPin?: () => void;
}

export const NoteView: FC<NoteViewProps> = (props) => {
  const { note, isDeleting, onDelete } = props;

  return (
    <div className="note-view">
      <div className="note-view__head">
        <div className="note-view__meta">
          <p className="note-view__datetime">
            <CalendarIcon size={14} />
            {formatDate(note.createdAt)}
          </p>

          <div className="note-view__actions">
            {/* <button
              onClick={(e) => {
                e.stopPropagation()
                onEdit?.()
              }}
              aria-label="Редактировать заметку"
              disabled={isDeleting}
            >
              <EditIcon className="icon edit-icon" aria-hidden="true" />
            </button> */}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation(); // ⛔ Останавливаем всплытие события
                onDelete?.(); // 🎯 Вызываем переданный колбэк
              }}
              aria-label="Удалить заметку"
              disabled={isDeleting}
            >
              {isDeleting ? (
                <Loader />
              ) : (
                <TrashIcon className="icon trash-icon" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <h3 className="note-view__title">{note.title}</h3>
      </div>

      <p className="note-view__text">{note.text}</p>
    </div>
  );
};

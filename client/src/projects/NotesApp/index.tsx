import { useState } from 'react';
import ModalWrapper from '@/components/Modal/Modal';
import AddNoteBtn from './components/AddNoteBtn/AddNoteBtn';
import { NoteForm } from './components/NoteForm';
import { NotesListView } from './components/NotesListView';
import SearchField from './components/SearchField/SearchField';
import styles from './styles.module.scss';

const NotesApp = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  return (
    <div className={styles.notesApp}>
      <div className={styles.header}>
        <SearchField />
        <AddNoteBtn onOpen={openModal} />
      </div>

      <div className={styles.content}>
        <NotesListView />
      </div>

      <ModalWrapper isOpen={isModalOpen} onClose={closeModal}>
        <NoteForm />
      </ModalWrapper>
    </div>
  );
};

export default NotesApp;

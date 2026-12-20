import type { NoteFormData, ServerErrorNoteForm } from '@api/Types';
import { createNote } from '@api/User';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import useToast from '@/hooks/useToast';
import { Button } from '@/projects/NotesApp/components/Button';
import { FormField } from '../FormField';
import styles from './styles.module.scss';

const validationRules = {
  title: {
    required: 'Название обязательно ',
    minLength: { value: 3, message: 'Минимум 3 символа' },
    maxLength: { value: 100, message: 'Максимум 100 символов' },
  },
  text: {
    required: 'Текст обязателен ',
    minLength: { value: 10, message: 'Минимум 10 символов' },
    maxLength: { value: 5000, message: 'Максимум 5000 символов' },
  },
};

export const NoteForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm<NoteFormData>({
    mode: 'onSubmit', // или можно 'onChange', 'onBlur' - валидация при каждом изменении поля
    shouldUnregister: false,
  });

  const { addToast } = useToast();

  const queryClient = useQueryClient();

  const createNoteMutation = useMutation({
    mutationFn: ({ title, text }: NoteFormData) => createNote(title, text),
    onSuccess() {
      addToast({ message: 'Заметка создана', type: 'success' });
      queryClient.invalidateQueries({ queryKey: ['notes'] }); //Инвалидируем кеш заметок
      setTimeout(() => reset(), 0); // Очищаем форму после успешного сохранения
    },
    onError: (error: ServerErrorNoteForm) => {
      // console.log('createNoteMutation', error.error)
      if (error?.errors) {
        error.errors.forEach((err) => {
          if (!errors[err.field]?.message) {
            // Проверяем, что ошибка новая
            setError(err.field, { message: err.message });
          }
        });
      } else if (!errors.root?.serverError) {
        setError('root.serverError', {
          message: error.message || 'Произошла ошибка',
        });
      }
    },
  });

  const onSubmit = (formData: NoteFormData) => {
    createNoteMutation.mutate(formData);
  };

  // console.log('errors', errors) // Логирование ошибок

  const handleAutoResize = (evt: React.FormEvent<HTMLTextAreaElement>) => {
    const target = evt.target as HTMLTextAreaElement;
    target.style.height = 'auto'; // Сброс высоты
    target.style.height = `${target.scrollHeight}px`; // Подгон под содержимое
  };

  // useEffect(() => {
  //   if (Object.keys(errors).length > 0) {
  //     const timer = setTimeout(() => clearErrors(), 3000)
  //     return () => clearTimeout(timer)
  //   }
  // }, [clearErrors, errors])

  return (
    <form className={styles.noteForm} onSubmit={handleSubmit(onSubmit)}>
      <FormField
        label="Заголовок"
        htmlFor="note-title"
        errorMessage={errors.title?.message}
      >
        <input
          id="note-title"
          type="text"
          {...register('title', validationRules.title)}
        />
      </FormField>

      <FormField
        label="Текст"
        htmlFor="note-text"
        errorMessage={errors.text?.message}
      >
        <textarea
          id="note-text"
          {...register('text', validationRules.text)}
          onInput={handleAutoResize}
        />
      </FormField>

      <Button type="submit" isLoading={createNoteMutation.isPending}>
        Сохранить
      </Button>

      {errors.root?.serverError && (
        <div
          className="server-error"
          style={{ color: 'red', marginBottom: '1rem' }}
        >
          {errors.root.serverError.message}
        </div>
      )}
    </form>
  );
};

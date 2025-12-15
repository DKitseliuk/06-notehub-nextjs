// app/notes/Notes.client.tsx

'use client';

import css from './NotesPage.module.css';
import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import toast, { Toaster } from 'react-hot-toast';
import { fetchNotes } from '@/lib/api';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import NoteList from '@/components/NoteList/NoteList';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';
import { useRouter, useSearchParams } from 'next/navigation';

type NotesClientProps = {
  readonly page: number;
  readonly query: string;
};

const NotesClient = ({ page, query }: NotesClientProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function openModal(): void {
    setIsModalOpen(true);
  }

  function closeModal(): void {
    setIsModalOpen(false);
  }

  const { data, isSuccess } = useQuery({
    queryKey: ['notes', page, query],
    queryFn: () => fetchNotes(page, query),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });

  useEffect(() => {
    if (isSuccess && data && data.notes.length === 0) {
      toast.error('No notes found for your request.');
    }
  }, [isSuccess, data]);

  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChangeQuery = useDebouncedCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set('query', event.target.value.trim());
      params.set('page', '1');
      router.push(`?${params.toString()}`);
    },
    1000
  );

  const notes = data?.notes || [];
  const totalPages = data?.totalPages || 0;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={handleChangeQuery} />
        {totalPages > 1 && <Pagination page={page} totalPages={totalPages} />}
        <button className={css.button} onClick={openModal}>
          Create note +
        </button>
      </header>
      {notes.length > 0 && <NoteList notes={notes} />}
      {isModalOpen && (
        <Modal onClose={closeModal}>
          <NoteForm onCloseModal={closeModal} />
        </Modal>
      )}
      <Toaster />
    </div>
  );
};

export default NotesClient;

// app/components/Pagination/Pagination.tsx

'use client';

import css from './Pagination.module.css';
import ReactPaginate from 'react-paginate';
import { useRouter, useSearchParams } from 'next/navigation';

interface PaginationProps {
  readonly page: number;
  readonly totalPages: number;
}

function Pagination({ page, totalPages }: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const onSetPage = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(newPage));

    router.push(`?${params.toString()}`);
  };

  return (
    <ReactPaginate
      pageCount={totalPages}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      onPageChange={({ selected }) => onSetPage(selected + 1)}
      forcePage={page - 1}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
}

export default Pagination;

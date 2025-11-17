import * as React from 'react';
import TablePagination from '@mui/material/TablePagination';

interface TablePaginationProps {
  rowsPerPage: number,
  handleChangeRowsPerPage: ( event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

export default function TablePaginationComponent({ rowsPerPage, handleChangeRowsPerPage }: TablePaginationProps) {
  return (
    <TablePagination
      component="div"
      count={100}
      page={1}
      onPageChange={() => {}}
      rowsPerPage={rowsPerPage}
      onRowsPerPageChange={handleChangeRowsPerPage}
      rowsPerPageOptions={[1,3,5]}
    />
  );
}

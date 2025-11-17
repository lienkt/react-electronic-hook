import React from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useTable } from '../hooks/useTable';
import TablePaginationComponent from './Pagination';
import SimpleTable from './SimpleTable';

const headers = [
  { title: 'Title' },
  { title: 'Body' }
]

function Post() {
  const { rowsPerPage, dataSource, handleChangeRowsPerPage } = useTable({
    source: 'posts'
  });

  return (
    <div>
      <SimpleTable 
        headers={headers}
        dataSource={dataSource}
        renderBody={(row) => {
          return (
            <TableRow
              key={row.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.title}
              </TableCell>
              <TableCell>{row.body}</TableCell>
            </TableRow>
          )
        }}
      />

      <TablePaginationComponent 
        rowsPerPage={rowsPerPage}
        handleChangeRowsPerPage={handleChangeRowsPerPage}
      />
    </div>
  )
}

export default Post
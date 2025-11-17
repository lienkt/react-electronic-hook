import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TablePaginationComponent from './Pagination';

import { useTable } from '../hooks/useTable';
import SimpleTable from './SimpleTable';

interface ITodo {
  id: number
  title: string
  completed: boolean
}

const headers = [
  { title: 'Title' },
  { title: 'Completed' }
]

function Todo() {
  const { rowsPerPage, dataSource, handleChangeRowsPerPage } = useTable<ITodo>({
    source: 'todos'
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
              <TableCell>{row.completed ? 'Done' : 'New'}</TableCell>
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

export default Todo
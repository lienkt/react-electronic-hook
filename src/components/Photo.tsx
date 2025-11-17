import TableRow from '@mui/material/TableRow';
import { useTable } from '../hooks/useTable';
import TablePaginationComponent from './Pagination';
import SimpleTable from './SimpleTable';
import TableCell from '@mui/material/TableCell';

const headers = [
  { title: 'Avatar' },
  { title: 'Title' }
]

function Photo() {
  const { rowsPerPage, dataSource, handleChangeRowsPerPage } = useTable({
    source: 'photos'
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
                <img src={row.thumbnailUrl} alt="Avatar" />
              </TableCell>
              <TableCell>{row.title}</TableCell>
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

export default Photo
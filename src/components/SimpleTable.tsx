import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

interface Header {
  title: string
}

interface SimpleTableProps {
  dataSource: any[]
  headers: Header[],
  renderBody: (item: any) => React.ReactNode
}

export default function SimpleTable({ dataSource, headers, renderBody }: SimpleTableProps) {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            {headers.map(cell => (
              <TableCell key={cell.title}>{cell.title}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {dataSource.map(renderBody)}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

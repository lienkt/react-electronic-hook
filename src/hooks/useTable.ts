import React from "react";

interface TableHookProps {
  source: string
}

export function useTable<T = any>({
  source
}: TableHookProps) {
  const [dataSource, setDataSource] = React.useState<T[]>([]);
  const [rowsPerPage, setRowsPerPage] = React.useState(3);
  
  React.useEffect(() => {
    async function fetchData() {
      try {
        const data = await fetch(`https://jsonplaceholder.typicode.com/${source}?_page=1&_limit=${rowsPerPage}`);
        const json = await data.json();
        setDataSource(json);
      } catch (e) {
        alert('Can not call api')
      }
    }
    fetchData();
  }, [rowsPerPage])

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  return {
    rowsPerPage,
    dataSource,
    handleChangeRowsPerPage
  }
}
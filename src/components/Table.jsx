export default function Table({ headers = [], data = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm text-left border rounded-lg overflow-hidden">
        <thead className="bg-emerald-600 text-white">
          <tr>
            {headers.map((h, index) => (
              <th key={index} className="p-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200 bg-white">
          {data.length === 0 ? (
            <tr>
              <td colSpan={headers.length} className="p-4 text-center text-gray-500">
                Nenhum dado encontrado
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-50">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="p-2">
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

"use client"

type Props = {
    columns: string[]
    data: any[]
}

export function DataTable({ columns, data }: Props) {
    return (
        <table className="w-full border">
            <thead className="bg-gray-100">
                <tr>
                    {columns.map((c) => (
                        <th key={c} className="p-2 text-left border">
                            {c}
                        </th>
                    ))}
                </tr>
            </thead>

            <tbody>
                {data.map((row, i) => (
                    <tr key={i}>
                        {Object.values(row).map((v: any, j) => (
                            <td key={j} className="p-2 border">
                                {v}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
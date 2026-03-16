import { db } from "@/lib/db"
import ExcelJS from "exceljs"

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)

    const min = searchParams.get("min") ?? "0"
    const max = searchParams.get("max") ?? "999999999"

    const result = await db.query(
        `
    SELECT spending_date, value
    FROM spendings
    WHERE
      spending_date BETWEEN '2020-01-01' AND '2025-12-31'
      AND value BETWEEN $1 AND $2
    ORDER BY spending_date ASC
    `,
        [min, max]
    )

    const workbook = new ExcelJS.Workbook()
    const sheet = workbook.addWorksheet("Spending Report")

    sheet.columns = [
        { header: "Tanggal", key: "spending_date", width: 20 },
        { header: "Nilai Pengeluaran", key: "value", width: 20 }
    ]

    result.rows.forEach((row) => {
        sheet.addRow(row)
    })

    const buffer = await workbook.xlsx.writeBuffer()

    return new Response(buffer, {
        headers: {
            "Content-Type":
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "Content-Disposition": "attachment; filename=spending-report.xlsx"
        }
    })
}
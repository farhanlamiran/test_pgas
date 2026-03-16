import { db } from "@/lib/db"
import { PDFDocument, StandardFonts } from "pdf-lib"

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

    const pdfDoc = await PDFDocument.create()
    const page = pdfDoc.addPage([600, 800])

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica)

    let y = 750

    page.drawText("Spending Report", {
        x: 50,
        y,
        size: 20,
        font
    })

    y -= 40

    result.rows.forEach((row: any) => {
        const line = `${row.spending_date} - ${row.value}`

        page.drawText(line, {
            x: 50,
            y,
            size: 12,
            font
        })

        y -= 20
    })

    const pdfBytes = await pdfDoc.save()

    return new Response(pdfBytes, {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": "attachment; filename=spending-report.pdf"
        }
    })
}
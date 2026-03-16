import { db } from "@/lib/db"

export async function GET(req: Request) {

    const { searchParams } = new URL(req.url)

    const min = searchParams.get("min") || "0"
    const max = searchParams.get("max") || "999999999"

    const result = await db.query(
        `
    SELECT spending_date, value
    FROM spendings
    WHERE
      spending_date >= '2020-01-01'
      AND value BETWEEN $1 AND $2
    ORDER BY spending_date
    `,
        [min, max]
    )

    const rows = result.rows

    const formatDate = (date: string) =>
        new Intl.DateTimeFormat("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }).format(new Date(date))

    const formatCurrency = (value: number) =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0
        }).format(value)

    const tableRows = rows
        .map((r, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${formatDate(r.spending_date)}</td>
        <td>${formatCurrency(r.value)}</td>
      </tr>
    `)
        .join("")

    const html = `
   <html>
  <head>
    <meta charset="UTF-8" />
    <title>Spending Report</title>
    <style>
      body {
        font-family: Arial;
        padding: 40px;
      }
      h1 {
        text-align: center;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 20px;
      }
      th, td {
        border: 1px solid #ccc;
        padding: 8px;
      }
      th {
        background: #f5f5f5;
      }
    </style>
  </head>
      <body>
        <h1>Spending Report</h1>

        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Date</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>

        <script>
          window.print()
        </script>

      </body>
    </html>
  `

    return new Response(html, {
        headers: {
            "Content-Type": "text/html"
        }
    })
}
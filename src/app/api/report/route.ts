import { db } from "@/lib/db"

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)

    const min = searchParams.get("min") ?? "0"
    const max = searchParams.get("max") ?? "999999999"

    const result = await db.query(
        `
    SELECT
      spending_date,
      value
    FROM spendings
    WHERE
      spending_date BETWEEN '2020-01-01' AND '2025-12-31'
      AND value BETWEEN $1 AND $2
    ORDER BY spending_date ASC
    `,
        [min, max]
    )

    return Response.json(result.rows)
}
import { db } from "@/lib/db"

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const keyword = searchParams.get("q")

    const result = await db.query(
        `
    SELECT
      e.employee_name,
      d.department_name,
      s.spending_date,
      s.value
    FROM spendings s
    JOIN employees e
      ON e.employee_id = s.employee_id
    JOIN departments d
      ON d.department_id = e.department_id
    WHERE
      e.employee_name ILIKE $1
      OR d.department_name ILIKE $1
    ORDER BY s.value ASC
    `,
        [`%${keyword}%`]
    )

    return Response.json(result.rows)
}
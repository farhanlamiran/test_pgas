import { db } from "@/lib/db"

export async function GET() {
    const result = await db.query(`
    SELECT
      s.spending_id,
      s.spending_date,
      s.value,
      e.employee_name,
      d.department_name
    FROM spendings s
    JOIN employees e
      ON e.employee_id = s.employee_id
    JOIN departments d
      ON d.department_id = e.department_id
    ORDER BY s.value ASC
  `)

    return Response.json(result.rows)
}

export async function POST(req: Request) {
    const body = await req.json()

    const result = await db.query(
        `
    INSERT INTO spendings (employee_id, spending_date, value)
    VALUES ($1, $2, $3)
    RETURNING *
    `,
        [body.employee_id, body.spending_date, body.value]
    )

    return Response.json(result.rows[0])
}
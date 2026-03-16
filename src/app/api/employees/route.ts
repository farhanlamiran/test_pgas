import { db } from "@/lib/db"

export async function GET() {
    const result = await db.query(`
    SELECT 
      e.employee_id,
      e.employee_name,
      e.department_id,
      d.department_name
    FROM employees e
    JOIN departments d
      ON d.department_id = e.department_id
    ORDER BY e.employee_id ASC
  `)

    return Response.json(result.rows)
}

export async function POST(req: Request) {
    const body = await req.json()

    const result = await db.query(
        `
    INSERT INTO employees (employee_name, department_id)
    VALUES ($1, $2)
    RETURNING *
    `,
        [body.employee_name, body.department_id]
    )

    return Response.json(result.rows[0])
}
import { db } from "@/lib/db"

export async function GET() {
    const result = await db.query(`
    SELECT * FROM departments
    ORDER BY department_id ASC
  `)

    return Response.json(result.rows)
}

export async function POST(req: Request) {
    const body = await req.json()

    const result = await db.query(
        `
    INSERT INTO departments (department_name)
    VALUES ($1)
    RETURNING *
    `,
        [body.department_name]
    )

    return Response.json(result.rows[0])
}
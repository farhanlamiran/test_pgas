import { db } from "@/lib/db"

export async function PUT(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params
    const body = await req.json()

    const result = await db.query(
        `
    UPDATE employees
    SET employee_name = $1,
        department_id = $2
    WHERE employee_id = $3
    RETURNING *
    `,
        [body.employee_name, body.department_id, id]
    )

    return Response.json(result.rows[0])
}

export async function DELETE(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params

    try {
        await db.query(
            `
      DELETE FROM employees
      WHERE employee_id = $1
      `,
            [id]
        )

        return Response.json({ success: true })
    } catch (error: any) {
        if (error.code === "23503") {
            return Response.json(
                {
                    message:
                        "Employee tidak bisa dihapus karena masih memiliki data spendings."
                },
                { status: 400 }
            )
        }

        throw error
    }
}
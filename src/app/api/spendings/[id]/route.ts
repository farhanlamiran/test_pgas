import { db } from "@/lib/db"

export async function PUT(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params
    const body = await req.json()

    const result = await db.query(
        `
    UPDATE spendings
    SET employee_id = $1,
        spending_date = $2,
        value = $3
    WHERE spending_id = $4
    RETURNING *
    `,
        [body.employee_id, body.spending_date, body.value, id]
    )

    return Response.json(result.rows[0])
}

export async function DELETE(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params

    await db.query(
        `
    DELETE FROM spendings
    WHERE spending_id = $1
    `,
        [id]
    )

    return Response.json({ success: true })
}
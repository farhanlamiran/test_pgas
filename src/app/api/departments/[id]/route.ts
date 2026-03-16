import { db } from "@/lib/db"

export async function PUT(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    const { id } = await context.params
    const body = await req.json()

    const result = await db.query(
        `
    UPDATE departments
    SET department_name = $1
    WHERE department_id = $2
    RETURNING *
    `,
        [body.department_name, id]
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
   DELETE FROM departments
   WHERE department_id = $1
   `,
            [id]
        )

        return Response.json({
            message: "Department berhasil dihapus"
        })

    } catch (err: any) {

        // FK constraint error
        if (err.code === "23503") {

            return Response.json(
                {
                    message: "Department tidak bisa dihapus karena masih memiliki employee"
                },
                { status: 400 }
            )

        }

        return Response.json(
            { message: "Internal server error" },
            { status: 500 }
        )

    }

}
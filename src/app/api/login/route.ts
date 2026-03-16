import { db } from "@/lib/db"
import { cookies } from "next/headers"

export async function POST(req: Request) {
    const body = await req.json()

    const result = await db.query(
        `
    SELECT * FROM users
    WHERE username = $1 AND password = $2
    `,
        [body.username, body.password]
    )

    if (result.rows.length === 0) {
        return Response.json(
            { message: "Username atau password salah" },
            { status: 401 }
        )
    }

    const user = result.rows[0]

    const cookieStore = await cookies()
    cookieStore.set("role", user.role)

    return Response.json({
        success: true,
        role: user.role
    })
}
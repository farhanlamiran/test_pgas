import { db } from "@/lib/db"

export async function GET() {
    const result = await db.query("SELECT * FROM employees")

    return Response.json(result.rows)
}
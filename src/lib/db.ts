import { Pool } from "pg"

export const db = new Pool({
    connectionString: "postgresql://postgres:postgres@localhost:5432/pgas_test"
})
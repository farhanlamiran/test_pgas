"use client"

import { useEffect, useState } from "react"
import { DataTable } from "@/components/data-table"
import { FormDialog } from "@/components/form-dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from "@/components/ui/alert-dialog"
import { Search } from "lucide-react"
import { toast } from "sonner"

export default function DepartmentsPage() {

    const [data, setData] = useState<any[]>([])

    const [name, setName] = useState("")
    const [editId, setEditId] = useState<number | null>(null)

    const [openForm, setOpenForm] = useState(false)

    const [role, setRole] = useState("user")

    const [error, setError] = useState("")

    // ======================
    // Load Departments
    // ======================

    async function load() {

        const res = await fetch("/api/departments")
        const json = await res.json()

        setData(json)

    }

    // ======================
    // Save Department
    // ======================

    async function saveDepartment() {

        if (!name) {
            setError("Department name tidak boleh kosong")
            return false
        }

        let res

        if (editId) {

            res = await fetch(`/api/departments/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    department_name: name
                })
            })

        } else {

            res = await fetch("/api/departments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    department_name: name
                })
            })

        }

        const data = await res.json().catch(() => ({}))

        if (!res.ok) {
            toast.error(data.message)
            return false
        }

        toast.success(
            editId
                ? "Department berhasil diupdate"
                : "Department berhasil dibuat"
        )

        setName("")
        setEditId(null)
        setError("")

        load()

        return true
    }

    // ======================
    // Delete Department
    // ======================

    async function handleDelete(id: number) {

        if (role !== "admin") {
            toast.error("Akses ditolak: Hanya Admin yang dapat melakukan aksi ini.")
            return
        }

        const res = await fetch(`/api/departments/${id}`, {
            method: "DELETE"
        })

        const data = await res.json().catch(() => ({}))

        if (!res.ok) {
            toast.error(data.message || "Gagal menghapus department")
            return
        }

        toast.success(data.message || "Department berhasil dihapus")

        load()

    }

    // ======================
    // Edit
    // ======================

    function handleEdit(d: any) {

        if (role !== "admin") {

            toast.error(
                "Akses ditolak: Hanya Admin yang dapat melakukan aksi ini."
            )

            return
        }

        setEditId(d.department_id)
        setName(d.department_name)

        setOpenForm(true)

    }

    // ======================
    // Role
    // ======================

    useEffect(() => {

        if (document.cookie.includes("admin")) {
            setRole("admin")
        }

    }, [])

    // ======================
    // Initial load
    // ======================

    useEffect(() => {
        load()
    }, [])

    return (

        <div>

            <h1 className="text-2xl font-bold mb-6">
                Departments
            </h1>


            {/* SEARCH */}

            <div className="flex items-center gap-4 mb-4">

                <div className="relative w-80">

                    <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        size={18}
                    />

                    <Input
                        placeholder="Search department"
                        className="pl-9"
                        onChange={async (e) => {

                            const value = e.target.value

                            if (!value) {
                                load()
                                return
                            }

                            const res = await fetch(`/api/departments`)
                            const json = await res.json()

                            const filtered = json.filter((d: any) =>
                                d.department_name
                                    .toLowerCase()
                                    .includes(value.toLowerCase())
                            )

                            setData(filtered)

                        }}
                    />

                </div>

                <Button
                    onClick={() => {

                        setEditId(null)
                        setName("")
                        setOpenForm(true)

                    }}
                >
                    Add Department
                </Button>

            </div>

            {/* FORM */}

            <FormDialog
                title={editId ? "Edit Department" : "Add Department"}
                open={openForm}
                setOpen={setOpenForm}
            >
                {(close) => (

                    <div className="space-y-4">

                        <Input
                            placeholder="Department Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        {error && (
                            <p className="text-red-500 text-sm">
                                {error}
                            </p>
                        )}

                        <Button
                            onClick={async () => {

                                const success = await saveDepartment()

                                if (success) {
                                    close()
                                }

                            }}
                        >
                            Save
                        </Button>

                    </div>

                )}
            </FormDialog>

            {/* TABLE */}

            <div className="mt-6">

                <DataTable
                    columns={["No", "Department", "Action"]}
                    data={data.map((d: any, i) => ({

                        no: i + 1,
                        department: d.department_name,

                        action: (
                            <div className="flex gap-2">

                                <Button
                                    size="sm"
                                    onClick={() => handleEdit(d)}
                                >
                                    Edit
                                </Button>

                                <AlertDialog>

                                    <AlertDialogTrigger asChild>

                                        <Button
                                            size="sm"
                                            variant="destructive"
                                        >
                                            Delete
                                        </Button>

                                    </AlertDialogTrigger>

                                    <AlertDialogContent>

                                        <AlertDialogHeader>

                                            <AlertDialogTitle>
                                                Delete Department
                                            </AlertDialogTitle>

                                            <AlertDialogDescription>
                                                Apakah kamu yakin ingin menghapus department ini?
                                            </AlertDialogDescription>

                                        </AlertDialogHeader>

                                        <AlertDialogFooter>

                                            <AlertDialogCancel>
                                                Cancel
                                            </AlertDialogCancel>

                                            <AlertDialogAction
                                                onClick={() => handleDelete(d.department_id)}
                                            >
                                                Delete
                                            </AlertDialogAction>

                                        </AlertDialogFooter>

                                    </AlertDialogContent>

                                </AlertDialog>

                            </div>
                        )

                    }))}
                />

            </div>

        </div>

    )

}
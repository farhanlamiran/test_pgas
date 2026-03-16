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

export default function EmployeesPage() {

    const [data, setData] = useState<any[]>([])
    const [departments, setDepartments] = useState<any[]>([])

    const [name, setName] = useState("")
    const [departmentId, setDepartmentId] = useState("")

    const [openForm, setOpenForm] = useState(false)

    const [editId, setEditId] = useState<number | null>(null)

    const [role, setRole] = useState("user")

    const [errors, setErrors] = useState({
        name: "",
        department: ""
    })

    // ======================
    // Load Employees
    // ======================

    async function load() {

        const res = await fetch("/api/employees")
        const json = await res.json()

        setData(json)

    }

    async function loadDepartments() {

        const res = await fetch("/api/departments")
        const json = await res.json()

        setDepartments(json)

    }

    // ======================
    // Create / Update Employee
    // ======================

    async function saveEmployee() {

        let hasError = false

        const newErrors = {
            name: "",
            department: ""
        }

        if (!name) {
            newErrors.name = "Employee name tidak boleh kosong"
            hasError = true
        }

        if (!departmentId) {
            newErrors.department = "Department harus dipilih"
            hasError = true
        }

        setErrors(newErrors)

        if (hasError) return false

        let res

        if (editId) {

            res = await fetch(`/api/employees/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    employee_name: name,
                    department_id: departmentId
                })
            })

        } else {

            res = await fetch("/api/employees", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    employee_name: name,
                    department_id: departmentId
                })
            })

        }

        const data = await res.json().catch(() => ({}))

        if (!res.ok) {
            toast.error(data.message || "Gagal menyimpan employee")
            return false
        }

        toast.success(
            editId
                ? "Employee berhasil diupdate"
                : "Employee berhasil dibuat"
        )

        setName("")
        setDepartmentId("")
        setEditId(null)

        setErrors({
            name: "",
            department: ""
        })

        load()

        return true
    }

    // ======================
    // Delete Employee
    // ======================

    async function handleDelete(id: number) {

        if (role !== "admin") {
            toast.error("Akses ditolak: Hanya Admin yang dapat melakukan aksi ini.")
            return
        }

        const res = await fetch(`/api/employees/${id}`, {
            method: "DELETE"
        })

        const data = await res.json().catch(() => ({}))

        if (!res.ok) {
            toast.error(data.message || "Gagal menghapus employee")
            return
        }

        toast.success(data.message || "Employee berhasil dihapus")

        load()

    }

    // ======================
    // Edit Employee
    // ======================

    function handleEdit(e: any) {

        if (role !== "admin") {
            toast.error("Akses ditolak: Hanya Admin yang dapat melakukan aksi ini.")
            return
        }

        setEditId(e.employee_id)
        setName(e.employee_name)
        setDepartmentId(e.department_id)

        setOpenForm(true)

    }

    // ======================
    // Load role from cookie
    // ======================

    useEffect(() => {

        if (document.cookie.includes("admin")) {
            setRole("admin")
        }

    }, [])

    // ======================
    // Initial Load
    // ======================

    useEffect(() => {
        load()
        loadDepartments()
    }, [])

    // ======================
    // Render
    // ======================

    return (

        <div>

            <h1 className="text-2xl font-bold mb-6">
                Employees
            </h1>

            {/* SEARCH */}

            <div className="flex items-center gap-4 mb-4">

                <div className="relative w-80">

                    <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        size={18}
                    />

                    <Input
                        placeholder="Search employee or department"
                        className="pl-9"
                        onChange={async (e) => {

                            const value = e.target.value

                            if (!value) {
                                load()
                                return
                            }

                            const res = await fetch(`/api/search?q=${value}`)
                            const json = await res.json()

                            setData(json)

                        }}
                    />

                </div>

                <Button
                    onClick={() => {

                        setEditId(null)
                        setName("")
                        setDepartmentId("")
                        setOpenForm(true)

                    }}
                >
                    Add Employee
                </Button>

            </div>

            {/* FORM */}

            <FormDialog
                title={editId ? "Edit Employee" : "Add Employee"}
                open={openForm}
                setOpen={setOpenForm}
            >
                {(close) => (
                    <div className="space-y-4">

                        <Input
                            placeholder="Employee Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        {errors.name && (
                            <p className="text-red-500 text-sm">
                                {errors.name}
                            </p>
                        )}

                        <select
                            className="border p-2 w-full"
                            value={departmentId}
                            onChange={(e) => setDepartmentId(e.target.value)}
                        >

                            <option value="">Select Department</option>

                            {departments.map((d: any) => (
                                <option
                                    key={d.department_id}
                                    value={d.department_id}
                                >
                                    {d.department_name}
                                </option>
                            ))}

                        </select>

                        {errors.department && (
                            <p className="text-red-500 text-sm">
                                {errors.department}
                            </p>
                        )}

                        <Button
                            onClick={async () => {

                                const success = await saveEmployee()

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
                    columns={["No", "Employee", "Department", "Action"]}
                    data={data.map((e: any, i) => ({
                        no: i + 1,
                        employee: e.employee_name,
                        department: e.department_name,

                        action: (
                            <div className="flex gap-2">

                                <Button
                                    size="sm"
                                    onClick={() => handleEdit(e)}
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
                                                Delete Employee
                                            </AlertDialogTitle>

                                            <AlertDialogDescription>
                                                Apakah kamu yakin ingin menghapus employee ini?
                                            </AlertDialogDescription>

                                        </AlertDialogHeader>

                                        <AlertDialogFooter>

                                            <AlertDialogCancel>
                                                Cancel
                                            </AlertDialogCancel>

                                            <AlertDialogAction
                                                onClick={() => handleDelete(e.employee_id)}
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
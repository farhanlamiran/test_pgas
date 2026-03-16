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

import { toast } from "sonner"

export default function SpendingsPage() {

    const [data, setData] = useState<any[]>([])
    const [employees, setEmployees] = useState<any[]>([])

    const [employeeId, setEmployeeId] = useState("")
    const [employeeName, setEmployeeName] = useState("")

    const [date, setDate] = useState("")
    const [value, setValue] = useState("")

    const [openForm, setOpenForm] = useState(false)
    const [editId, setEditId] = useState<number | null>(null)

    const [role, setRole] = useState("user")

    const [errors, setErrors] = useState({
        employee: "",
        date: "",
        value: ""
    })

    // ======================
    // Helpers
    // ======================

    function formatDate(date: string) {
        return new Intl.DateTimeFormat("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }).format(new Date(date))
    }

    function formatCurrency(value: number) {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0
        }).format(value)
    }

    // ======================
    // Load data
    // ======================

    async function load() {

        const res = await fetch("/api/spendings")
        const json = await res.json()

        setData(json)

    }

    async function loadEmployees() {

        const res = await fetch("/api/employees")
        const json = await res.json()

        setEmployees(json)

    }

    // ======================
    // Save spending
    // ======================

    async function saveSpending() {

        let hasError = false

        const newErrors = {
            employee: "",
            date: "",
            value: ""
        }

        if (!employeeId) {
            newErrors.employee = "Employee harus dipilih"
            hasError = true
        }

        if (!date) {
            newErrors.date = "Tanggal harus diisi"
            hasError = true
        }

        if (!value) {
            newErrors.value = "Value harus diisi"
            hasError = true
        }

        setErrors(newErrors)

        if (hasError) return false

        let res

        if (editId) {

            res = await fetch(`/api/spendings/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    employee_id: employeeId,
                    spending_date: date,
                    value: value
                })
            })

        } else {

            res = await fetch("/api/spendings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    employee_id: employeeId,
                    spending_date: date,
                    value: value
                })
            })

        }

        const data = await res.json().catch(() => ({}))

        if (!res.ok) {
            toast.error(data.message || "Gagal menyimpan spending")
            return false
        }

        toast.success(
            editId
                ? "Spending berhasil diupdate"
                : "Spending berhasil dibuat"
        )

        setEmployeeId("")
        setEmployeeName("")
        setDate("")
        setValue("")
        setEditId(null)

        load()

        return true
    }

    // ======================
    // Delete
    // ======================

    async function handleDelete(id: number) {

        if (role !== "admin") {
            toast.error("Akses ditolak: Hanya Admin yang dapat melakukan aksi ini.")
            return
        }

        const res = await fetch(`/api/spendings/${id}`, {
            method: "DELETE"
        })

        const data = await res.json().catch(() => ({}))

        if (!res.ok) {
            toast.error(data.message || "Gagal menghapus spending")
            return
        }

        toast.success("Spending berhasil dihapus")

        load()

    }

    // ======================
    // Edit
    // ======================

    function handleEdit(s: any) {

        if (role !== "admin") {
            toast.error("Akses ditolak: Hanya Admin yang dapat melakukan aksi ini.")
            return
        }

        setEditId(s.spending_id)

        setEmployeeId(String(s.employee_id))
        setEmployeeName(s.employee_name)

        setDate(
            new Date(s.spending_date)
                .toISOString()
                .split("T")[0]
        )

        setValue(String(s.value))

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
        loadEmployees()
    }, [])

    return (

        <div>

            <h1 className="text-2xl font-bold mb-6">
                Spendings
            </h1>

            <Button
                className="mb-4"
                onClick={() => {
                    setEditId(null)
                    setEmployeeId("")
                    setEmployeeName("")
                    setDate("")
                    setValue("")
                    setOpenForm(true)
                }}
            >
                Add Spending
            </Button>

            {/* FORM */}

            <FormDialog
                title={editId ? "Edit Spending" : "Add Spending"}
                open={openForm}
                setOpen={setOpenForm}
            >
                {(close) => (

                    <div className="space-y-4">

                        {/* Employee */}

                        {editId ? (

                            <Input
                                value={employeeName}
                                disabled
                                className="bg-gray-100"
                            />

                        ) : (

                            <select
                                className="border p-2 w-full"
                                value={employeeId}
                                onChange={(e) => setEmployeeId(e.target.value)}
                            >

                                <option value="">Select Employee</option>

                                {employees.map((e: any) => (
                                    <option
                                        key={e.employee_id}
                                        value={String(e.employee_id)}
                                    >
                                        {e.employee_name}
                                    </option>
                                ))}

                            </select>

                        )}

                        {errors.employee && (
                            <p className="text-red-500 text-sm">
                                {errors.employee}
                            </p>
                        )}

                        {/* Date */}

                        <Input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />

                        {errors.date && (
                            <p className="text-red-500 text-sm">
                                {errors.date}
                            </p>
                        )}

                        {/* Value */}

                        <Input
                            placeholder="Value"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                        />

                        {errors.value && (
                            <p className="text-red-500 text-sm">
                                {errors.value}
                            </p>
                        )}

                        <Button
                            onClick={async () => {

                                const success = await saveSpending()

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
                    columns={[
                        "No",
                        "Employee",
                        "Department",
                        "Date",
                        "Value",
                        "Action"
                    ]}
                    data={data.map((s: any, i) => ({

                        no: i + 1,
                        employee: s.employee_name,
                        department: s.department_name,
                        date: formatDate(s.spending_date),
                        value: formatCurrency(s.value),

                        action: (
                            <div className="flex gap-2">

                                <Button
                                    size="sm"
                                    onClick={() => handleEdit(s)}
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
                                                Delete Spending
                                            </AlertDialogTitle>

                                            <AlertDialogDescription>
                                                Apakah kamu yakin ingin menghapus spending ini?
                                            </AlertDialogDescription>

                                        </AlertDialogHeader>

                                        <AlertDialogFooter>

                                            <AlertDialogCancel>
                                                Cancel
                                            </AlertDialogCancel>

                                            <AlertDialogAction
                                                onClick={() => handleDelete(s.spending_id)}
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
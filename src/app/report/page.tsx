"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/data-table"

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

export default function ReportPage() {

    const [data, setData] = useState<any[]>([])

    const [min, setMin] = useState("")
    const [max, setMax] = useState("")

    async function load() {

        const params = new URLSearchParams()

        if (min) params.append("min", min)
        if (max) params.append("max", max)

        const res = await fetch(`/api/report?${params}`)
        const json = await res.json()

        setData(json)

    }

    useEffect(() => {
        load()
    }, [])

    return (

        <div>

            <h1 className="text-2xl font-bold mb-6">
                Spending Report
            </h1>

            {/* FILTER */}

            <div className="flex gap-4 mb-6">

                <Input
                    placeholder="Min Value"
                    type="number"
                    value={min}
                    onChange={(e) => setMin(e.target.value)}
                />

                <Input
                    placeholder="Max Value"
                    type="number"
                    value={max}
                    onChange={(e) => setMax(e.target.value)}
                />

                <Button
                    onClick={load}
                >
                    Filter
                </Button>

            </div>

            {/* TABLE */}

            <DataTable
                columns={[
                    "No",
                    "Date",
                    "Value"
                ]}
                data={data.map((r: any, i) => ({

                    no: i + 1,

                    date: formatDate(r.spending_date),

                    value: formatCurrency(r.value)

                }))}
            />

            {/* EXPORT */}

            <div className="flex gap-4 mt-6">

                <Button
                    onClick={() => {
                        const params = new URLSearchParams()

                        if (min) params.append("min", min)
                        if (max) params.append("max", max)

                        window.open(`/api/report/excel?${params}`)
                    }}
                >
                    Export Excel
                </Button>

                <Button
                    onClick={() => {
                        const params = new URLSearchParams()

                        if (min) params.append("min", min)
                        if (max) params.append("max", max)

                        window.open(`/api/report/pdf?${params}`)
                    }}
                >
                    Export PDF
                </Button>

            </div>

        </div>

    )
}
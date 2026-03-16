"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
    return (
        <div className="p-10 grid gap-6 md:grid-cols-3">

            <Link href="/departments">
                <Card className="cursor-pointer hover:shadow-lg transition">
                    <CardHeader>
                        <CardTitle>Departments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        Manage departments
                    </CardContent>
                </Card>
            </Link>

            <Link href="/employees">
                <Card className="cursor-pointer hover:shadow-lg transition">
                    <CardHeader>
                        <CardTitle>Employees</CardTitle>
                    </CardHeader>
                    <CardContent>
                        Manage employees
                    </CardContent>
                </Card>
            </Link>

            <Link href="/spendings">
                <Card className="cursor-pointer hover:shadow-lg transition">
                    <CardHeader>
                        <CardTitle>Spendings</CardTitle>
                    </CardHeader>
                    <CardContent>
                        Manage spendings
                    </CardContent>
                </Card>
            </Link>

        </div>
    )
}
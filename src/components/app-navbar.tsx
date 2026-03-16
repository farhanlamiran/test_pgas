"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function AppNavbar() {

    const router = useRouter()

    function handleLogout() {

        // hapus cookie role
        document.cookie = "role=; Max-Age=0; path=/"

        // redirect ke login
        router.push("/login")

    }

    return (

        <div className="border-b bg-white">

            <div className="max-w-6xl mx-auto flex items-center gap-4 p-4">

                <Link href="/dashboard" className="font-bold text-lg">
                    PGAS Test
                </Link>

                <Link href="/departments">Departments</Link>
                <Link href="/employees">Employees</Link>
                <Link href="/spendings">Spendings</Link>
                <Link href="/report">Report</Link>

                <div className="ml-auto">

                    <Button
                        variant="outline"
                        onClick={handleLogout}
                    >
                        Logout
                    </Button>

                </div>

            </div>

        </div>

    )

}
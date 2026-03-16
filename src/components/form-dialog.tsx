"use client"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog"

type Props = {
    title: string
    open: boolean
    setOpen: (v: boolean) => void
    children: (close: () => void) => React.ReactNode
}

export function FormDialog({ title, open, setOpen, children }: Props) {

    const close = () => setOpen(false)

    return (

        <Dialog open={open} onOpenChange={setOpen}>

            <DialogContent>

                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>

                {children(close)}

            </DialogContent>

        </Dialog>

    )
}
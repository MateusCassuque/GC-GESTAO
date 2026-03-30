"use client"

import { ArrowDown, ChartArea, GitBranchIcon, } from "lucide-react"
import { useFinance, useStock, useStore, useUserStore } from "@/store"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { DashboardSkeleton } from "../../(stores)/components/DashboardSkeleton"
import { AnimatedWrapper } from "../../finances/components/AnimatedWrapper"



export default function StorePage() {
    const { currentUser } = useUserStore()

    useEffect(() => {

    }, [currentUser])

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col items-end sm:flex-row sm:justify-between gap-4">
                {/* <div className="flex flex-wrap gap-2">
                    <Button
                        size={'sm'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            // setPage('Relatórios')
                        }} >Relatórios <ChartArea />
                    </Button>

                    <Button
                        size={'sm'}
                        variant={'outline'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            // setPage('Pagamentos')
                        }} >Pagamentos <ArrowDown />
                    </Button>

                    <Button
                        size={'sm'}
                        variant={'outline'}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            // setPage('contas')
                        }} >Contas <GitBranchIcon />
                    </Button>
                </div> */}
            </div>

            {false ? (
                <DashboardSkeleton />
            ) : (
                <AnimatedWrapper>
                    <div className="space-y-6">


                    </div>
                </AnimatedWrapper>
            )}
        </div>
    )
}
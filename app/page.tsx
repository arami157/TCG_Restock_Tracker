"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Plus, Radar, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ReportCard } from "@/components/report-card"
import { mockReports, PRODUCT_CATEGORIES } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

type SortOption = "newest" | "most-upvoted"
type FilterCategory = "all" | string

export default function HomePage() {
  const [sortBy, setSortBy] = useState<SortOption>("newest")
  const [filterCategory, setFilterCategory] = useState<FilterCategory>("all")

  const filteredReports = useMemo(() => {
    let reports = [...mockReports]

    if (filterCategory !== "all") {
      reports = reports.filter((r) => r.category === filterCategory)
    }

    if (sortBy === "newest") {
      reports.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    } else {
      reports.sort((a, b) => b.upvotes - a.upvotes)
    }

    return reports
  }, [sortBy, filterCategory])

  const activeCount = mockReports.filter((r) => r.status === "Active").length

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:py-8">
      {/* Hero section */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary">
              <Radar className="size-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl text-balance">
                Restock Feed
              </h1>
              <p className="text-sm text-muted-foreground">
                {activeCount} active reports right now
              </p>
            </div>
          </div>
        </div>
        <Button asChild className="gap-2 md:w-auto">
          <Link href="/submit">
            <Plus className="size-4" />
            Submit Report
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" />
          <button
            onClick={() => setFilterCategory("all")}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              filterCategory === "all"
                ? "border-primary/30 bg-primary/10 text-primary"
                : "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            All
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                filterCategory === cat
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <Select
          value={sortBy}
          onValueChange={(v) => setSortBy(v as SortOption)}
        >
          <SelectTrigger className="w-full md:w-44">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="most-upvoted">Most Upvoted</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Report feed */}
      {filteredReports.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-card py-16 text-center">
          <Radar className="mb-3 size-10 text-muted-foreground/50" />
          <h3 className="text-lg font-semibold text-foreground">
            No reports found
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            No restock reports match your filters. Try changing your selection.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredReports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      )}

      {/* Summary footer */}
      <div className="mt-6 flex items-center justify-center">
        <Badge variant="secondary" className="text-xs text-muted-foreground">
          Showing {filteredReports.length} of {mockReports.length} reports
        </Badge>
      </div>
    </div>
  )
}

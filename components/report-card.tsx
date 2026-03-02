"use client"

import { useState } from "react"
import {
  ArrowBigUp,
  MapPin,
  Clock,
  Store,
  Package,
  XCircle,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { timeAgo } from "@/lib/time-ago"
import type { Report } from "@/lib/mock-data"

const categoryColors: Record<string, string> = {
  Pokemon: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/20",
  "One Piece":
    "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/20",
  "Yu-Gi-Oh":
    "bg-indigo-500/15 text-indigo-700 dark:text-indigo-400 border-indigo-500/20",
  "Magic: The Gathering":
    "bg-sky-500/15 text-sky-700 dark:text-sky-400 border-sky-500/20",
  "Dragon Ball Super":
    "bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/20",
  "Sports Cards":
    "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
}

const quantityConfig: Record<string, { label: string; color: string }> = {
  Low: { label: "Low Stock", color: "text-destructive" },
  Medium: { label: "Medium Stock", color: "text-warning" },
  High: { label: "High Stock", color: "text-success" },
}

interface ReportCardProps {
  report: Report
}

export function ReportCard({ report }: ReportCardProps) {
  const [upvotes, setUpvotes] = useState(report.upvotes)
  const [hasUpvoted, setHasUpvoted] = useState(false)
  const [status, setStatus] = useState(report.status)

  const handleUpvote = () => {
    if (hasUpvoted) {
      setUpvotes((prev) => prev - 1)
      setHasUpvoted(false)
    } else {
      setUpvotes((prev) => prev + 1)
      setHasUpvoted(true)
    }
  }

  const handleMarkSoldOut = () => {
    setStatus("Sold Out")
  }

  const quantity = quantityConfig[report.quantity]
  const isSoldOut = status === "Sold Out"

  return (
    <Card
      className={cn(
        "group relative transition-shadow hover:shadow-md",
        isSoldOut && "opacity-75"
      )}
    >
      <CardContent className="flex gap-4 p-4">
        {/* Upvote column */}
        <div className="flex flex-col items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleUpvote}
            className={cn(
              "rounded-lg",
              hasUpvoted && "bg-primary/10 text-primary hover:bg-primary/15"
            )}
            aria-label={hasUpvoted ? "Remove upvote" : "Upvote"}
          >
            <ArrowBigUp
              className={cn("size-5", hasUpvoted && "fill-current")}
            />
          </Button>
          <span
            className={cn(
              "text-sm font-semibold tabular-nums",
              hasUpvoted ? "text-primary" : "text-muted-foreground"
            )}
          >
            {upvotes}
          </span>
        </div>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          {/* Top row: badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              className={cn(
                "border text-xs font-medium",
                categoryColors[report.category] || ""
              )}
            >
              {report.category}
            </Badge>
            {isSoldOut ? (
              <Badge variant="destructive" className="text-xs font-medium">
                Sold Out
              </Badge>
            ) : (
              <Badge className="border border-success/20 bg-success/15 text-xs font-medium text-success">
                Active
              </Badge>
            )}
            <span className={cn("text-xs font-medium", quantity.color)}>
              {quantity.label}
            </span>
          </div>

          {/* Store info */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-foreground">
              <Store className="size-4 shrink-0 text-muted-foreground" />
              <span className="font-semibold">{report.storeName}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-3.5 shrink-0" />
              <span>
                {report.city}, {report.state}
              </span>
            </div>
          </div>

          {/* Notes */}
          {report.notes && (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {report.notes}
            </p>
          )}

          {/* Footer */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="size-3" />
              <span>{timeAgo(report.createdAt)}</span>
            </div>
            {!isSoldOut && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleMarkSoldOut}
                className="h-7 gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-destructive"
              >
                <XCircle className="size-3.5" />
                Mark Sold Out
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

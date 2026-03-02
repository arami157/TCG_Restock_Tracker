"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MapPin, Store, Package, BarChart3, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { PRODUCT_CATEGORIES, QUANTITY_ESTIMATES, US_STATES } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export function ReportForm() {
  const router = useRouter()
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    storeName: "",
    city: "",
    state: "",
    category: "",
    quantity: "",
    notes: "",
  })

  const isValid =
    formData.storeName.trim() &&
    formData.city.trim() &&
    formData.state &&
    formData.category &&
    formData.quantity

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <Card className="mx-auto max-w-lg text-center">
        <CardContent className="flex flex-col items-center gap-4 py-12">
          <div className="flex size-14 items-center justify-center rounded-full bg-success/15">
            <Package className="size-7 text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Report Submitted
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Thanks for helping the community! Your restock report has been
              added to the feed.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setSubmitted(false)}>
              Submit Another
            </Button>
            <Button onClick={() => router.push("/")}>
              View Feed
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="mx-auto max-w-lg">
      <CardHeader>
        <CardTitle className="text-xl">Report a Restock</CardTitle>
        <CardDescription>
          Spotted trading cards at a retail store? Let the community know.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Store Name */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="storeName" className="flex items-center gap-2">
              <Store className="size-3.5 text-muted-foreground" />
              Store Name
            </Label>
            <Input
              id="storeName"
              placeholder="e.g. Walmart, Target"
              value={formData.storeName}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, storeName: e.target.value }))
              }
            />
          </div>

          {/* City & State */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="city" className="flex items-center gap-2">
                <MapPin className="size-3.5 text-muted-foreground" />
                City
              </Label>
              <Input
                id="city"
                placeholder="e.g. Austin"
                value={formData.city}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, city: e.target.value }))
                }
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="state">State</Label>
              <Select
                value={formData.state}
                onValueChange={(v) =>
                  setFormData((prev) => ({ ...prev, state: v }))
                }
              >
                <SelectTrigger id="state" className="w-full">
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {US_STATES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Product Category */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="category" className="flex items-center gap-2">
              <Package className="size-3.5 text-muted-foreground" />
              Product Category
            </Label>
            <Select
              value={formData.category}
              onValueChange={(v) =>
                setFormData((prev) => ({ ...prev, category: v }))
              }
            >
              <SelectTrigger id="category" className="w-full">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Quantity Estimate */}
          <div className="flex flex-col gap-2">
            <Label className="flex items-center gap-2">
              <BarChart3 className="size-3.5 text-muted-foreground" />
              Estimated Quantity
            </Label>
            <div className="flex gap-2">
              {QUANTITY_ESTIMATES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, quantity: q }))
                  }
                  className={cn(
                    "flex-1 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                    formData.quantity === q
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="notes" className="flex items-center gap-2">
              <FileText className="size-3.5 text-muted-foreground" />
              Notes
              <span className="text-xs font-normal text-muted-foreground">
                (optional)
              </span>
            </Label>
            <Textarea
              id="notes"
              placeholder="Any additional details - specific products, aisle location, etc."
              rows={3}
              value={formData.notes}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, notes: e.target.value }))
              }
            />
          </div>

          <Button type="submit" className="mt-1 w-full" disabled={!isValid}>
            Submit Report
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

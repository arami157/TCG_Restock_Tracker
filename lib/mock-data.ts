export type ProductCategory =
  | "Pokemon"
  | "One Piece"
  | "Yu-Gi-Oh"
  | "Magic: The Gathering"
  | "Dragon Ball Super"
  | "Sports Cards"

export type QuantityEstimate = "Low" | "Medium" | "High"

export type ReportStatus = "Active" | "Sold Out"

export interface Report {
  id: string
  storeName: string
  city: string
  state: string
  category: ProductCategory
  quantity: QuantityEstimate
  status: ReportStatus
  upvotes: number
  notes?: string
  createdAt: Date
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Pokemon",
  "One Piece",
  "Yu-Gi-Oh",
  "Magic: The Gathering",
  "Dragon Ball Super",
  "Sports Cards",
]

export const QUANTITY_ESTIMATES: QuantityEstimate[] = ["Low", "Medium", "High"]

export const US_STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
  "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
  "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
]

export const mockReports: Report[] = [
  {
    id: "1",
    storeName: "Walmart",
    city: "Austin",
    state: "TX",
    category: "Pokemon",
    quantity: "High",
    status: "Active",
    upvotes: 24,
    notes: "Full shelf of Scarlet & Violet boosters plus some ETBs near the electronics section.",
    createdAt: new Date(Date.now() - 1000 * 60 * 10),
  },
  {
    id: "2",
    storeName: "Target",
    city: "Los Angeles",
    state: "CA",
    category: "One Piece",
    quantity: "Medium",
    status: "Active",
    upvotes: 18,
    notes: "OP-06 booster boxes spotted at the trading card endcap.",
    createdAt: new Date(Date.now() - 1000 * 60 * 35),
  },
  {
    id: "3",
    storeName: "Walmart",
    city: "Chicago",
    state: "IL",
    category: "Yu-Gi-Oh",
    quantity: "Low",
    status: "Sold Out",
    upvotes: 7,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: "4",
    storeName: "Target",
    city: "Seattle",
    state: "WA",
    category: "Pokemon",
    quantity: "Medium",
    status: "Active",
    upvotes: 31,
    notes: "Prismatic Evolutions tins and blisters. Go quick!",
    createdAt: new Date(Date.now() - 1000 * 60 * 45),
  },
  {
    id: "5",
    storeName: "Walmart",
    city: "Miami",
    state: "FL",
    category: "Magic: The Gathering",
    quantity: "High",
    status: "Active",
    upvotes: 12,
    notes: "Foundations play boosters fully stocked.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60),
  },
  {
    id: "6",
    storeName: "Target",
    city: "Denver",
    state: "CO",
    category: "Dragon Ball Super",
    quantity: "Low",
    status: "Active",
    upvotes: 5,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
  {
    id: "7",
    storeName: "Walmart",
    city: "New York",
    state: "NY",
    category: "Sports Cards",
    quantity: "Medium",
    status: "Sold Out",
    upvotes: 9,
    notes: "Panini Prizm NFL was here earlier but got cleaned out.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: "8",
    storeName: "Target",
    city: "Phoenix",
    state: "AZ",
    category: "Pokemon",
    quantity: "High",
    status: "Active",
    upvotes: 42,
    notes: "Huge restock! Multiple Surging Sparks products, ETBs, booster bundles, and collection boxes.",
    createdAt: new Date(Date.now() - 1000 * 60 * 5),
  },
]

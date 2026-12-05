export async function getDashboardData() {
  return {
    income: { label: "Income & Expenses", value: "$360.00", received: "$130.00", transfer: "$140.00" },
    balance: "$8,244.00",
    card: { number: "••••  8823", holder: "JULIO CESAR", balance: "$8,244.00" },
    accounts: [
      { name: "Main account", type: "Checking account", number: "•••• 4582", balance: "$6,120.00", symbol: "M" },
      { name: "Savings", type: "Savings account", number: "•••• 2318", balance: "$2,124.00", symbol: "S" },
    ],
    activities: [
      { name: "Salary", time: "Today", amount: "+$4.200", positive: true, type: "income" },
      { name: "Netflix", time: "Yesterday", amount: "-$12.99", positive: false, type: "expense" },
      { name: "Uber", time: "Dec 3", amount: "-$18.46", positive: false, type: "expense" }
    ]
  };
}

export async function getAnalyticsData() {
  return {
    kpis: [
      { label: "Total balance", value: "$8,244.00", change: "+12.8%", note: "vs previous month", trend: "0,18 14,14 28,16 42,8 56,12 70,4 84,7 100,0", positive: true },
      { label: "Income", value: "$4,820.00", change: "+8.2%", note: "vs previous month", trend: "0,17 14,12 28,15 42,7 56,9 70,4 84,6 100,1", positive: true },
      { label: "Expenses", value: "$2,160.00", change: "-3.4%", note: "vs previous month", trend: "0,5 14,9 28,6 42,13 56,10 70,16 84,13 100,19", positive: true },
      { label: "Savings rate", value: "55.2%", change: "+5.1%", note: "vs previous month", trend: "0,19 14,16 28,13 42,15 56,8 70,11 84,5 100,1", positive: true },
    ],
    periods: ["May 01", "May 05", "May 10", "May 15", "May 20", "May 25", "May 30"],
    incomePath: "M 0 172 C 42 160, 58 112, 106 124 S 170 142, 213 96 S 274 113, 320 79 S 385 97, 426 59 S 493 82, 534 43 S 595 63, 640 25",
    expensePath: "M 0 192 C 43 171, 63 187, 106 156 S 171 181, 213 139 S 274 160, 320 127 S 385 150, 426 113 S 493 137, 534 96 S 595 119, 640 82",
    categories: [
      { name: "Housing", amount: "$920", share: 43, color: "#70d2be" },
      { name: "Food & drinks", amount: "$486", share: 22, color: "#7883df" },
      { name: "Transport", amount: "$328", share: 15, color: "#e1b976" },
      { name: "Other", amount: "$426", share: 20, color: "#536985" },
    ],
    totalExpenses: "$2,160",
    portfolio: {
      value: "$13,240",
      change: "+8.4%",
      returnAmount: "+$1,030",
      holdingCount: 3,
      path: "M 0 132 C 48 124, 70 111, 112 117 S 174 125, 214 91 S 278 108, 321 72 S 390 88, 431 55 S 496 72, 536 39 S 597 50, 640 18",
    },
    investments: [
      { symbol: "MI", name: "Market index", description: "Diversified fund", value: "$8,203", share: 62, change: "+7.2%" },
      { symbol: "GT", name: "Growth tech", description: "Technology fund", value: "$3,710", share: 28, change: "+10.1%" },
      { symbol: "RB", name: "Reserve bonds", description: "Fixed income", value: "$1,327", share: 10, change: "+2.4%" },
    ],
  };
}
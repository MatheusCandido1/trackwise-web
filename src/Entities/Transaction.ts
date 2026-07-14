export interface Transaction {
  id: number
  description: string
  usd_amount: number
  brl_amount: number
  conversion_rate: number
  fee_rate: number
  reference_number: string | null
  type: 'payment' | 'expense'
  source: string
  transaction_date: string
}

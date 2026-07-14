import { gql } from '@apollo/client/core'

export const DASHBOARD_QUERY = gql`
  query Dashboard($month: Int!) {
    dashboard(month: $month) {
      current_total_income_usd
      current_total_income_brl
      total_income
      current_total_expenses
      total_expenses
      usd_growth
      brl_growth
    }
  }
`
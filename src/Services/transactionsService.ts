import api from './api.js'

export const getTransactions = (query: number) => api.get('/transactions', { params: { month: query } })

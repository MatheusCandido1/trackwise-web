import api from './api.js'

export const getDashboard = ({ month }: { month: number }) => api.get('/dashboard', { params: { month } })

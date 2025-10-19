const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export interface MetricsData {
  revenue: number
  users: number
  orders: number
  growth: number
  timestamp: string
}

export interface RevenueData {
  month: string
  revenue: number
  orders: number
  users: number
}

export interface ActivityData {
  id: number
  type: string
  amount: number
  timestamp: string
  status: string
}

class ApiClient {
  private baseURL: string
  private token: string | null = null

  constructor() {
    this.baseURL = API_BASE_URL
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('token')
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error)
      throw error
    }
  }

  async login(username: string, password: string) {
    const response = await this.request<{
      access_token: string
      token_type: string
      expires_in: number
      user: { username: string; role: string }
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    })

    this.token = response.access_token
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', this.token)
    }
    
    return response
  }

  async getMetrics(): Promise<MetricsData> {
    return this.request<MetricsData>('/api/metrics')
  }

  async getRevenueData(): Promise<RevenueData[]> {
    return this.request<RevenueData[]>('/api/analytics/revenue')
  }

  async getActivity(): Promise<ActivityData[]> {
    return this.request<ActivityData[]>('/api/activity')
  }

  logout() {
    this.token = null
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token')
    }
  }

  isAuthenticated(): boolean {
    return !!this.token
  }
}

export const apiClient = new ApiClient()
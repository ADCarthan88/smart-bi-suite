'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, Users, ShoppingCart, DollarSign, 
  Activity, Bell, Search, Filter, BarChart3, Settings
} from 'lucide-react'
import { RevenueChart } from '@/components/charts/RevenueChart'
import { apiClient, MetricsData, ActivityData } from '@/lib/api'

export default function Dashboard() {
  const [metrics, setMetrics] = useState<MetricsData>({
    revenue: 125000,
    users: 8543,
    orders: 1247,
    growth: 12.5,
    timestamp: new Date().toISOString()
  })
  
  const [activity, setActivity] = useState<ActivityData[]>([])
  const [isLive, setIsLive] = useState(true)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [metricsData, activityData] = await Promise.all([
          apiClient.getMetrics(),
          apiClient.getActivity()
        ])
        setMetrics(metricsData)
        setActivity(activityData.slice(0, 5)) // Show only 5 recent activities
        setIsLive(true)
      } catch (error) {
        console.error('Failed to fetch data:', error)
        setIsLive(false)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    const interval = setInterval(fetchData, 5000) // Update every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const cards = [
    {
      title: "Total Revenue",
      value: `$${metrics.revenue.toLocaleString()}`,
      icon: DollarSign,
      change: `+${metrics.growth.toFixed(1)}%`,
      color: "from-emerald-400 to-cyan-400",
      bgGradient: "from-emerald-500/20 to-cyan-500/20"
    },
    {
      title: "Active Users", 
      value: metrics.users.toLocaleString(),
      icon: Users,
      change: "+8.2%",
      color: "from-blue-400 to-indigo-400",
      bgGradient: "from-blue-500/20 to-indigo-500/20"
    },
    {
      title: "Orders",
      value: metrics.orders.toLocaleString(), 
      icon: ShoppingCart,
      change: "+15.3%",
      color: "from-purple-400 to-pink-400",
      bgGradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Growth Rate",
      value: `${metrics.growth.toFixed(1)}%`,
      icon: TrendingUp,
      change: "+2.1%", 
      color: "from-orange-400 to-red-400",
      bgGradient: "from-orange-500/20 to-red-500/20"
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white">Loading Smart BI Suite...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 lg:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <motion.div 
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Smart BI Suite
            </h1>
            <p className="text-slate-300 mt-1">Next-Gen Analytics Platform</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors">
              <Search className="h-4 w-4" />
            </button>
            <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors">
              <Filter className="h-4 w-4" />
            </button>
            <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors">
              <Bell className="h-4 w-4" />
            </button>
            
            <div className="flex items-center gap-3 bg-black/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <motion.div 
                className={`h-3 w-3 rounded-full ${isLive ? 'bg-emerald-400' : 'bg-red-400'}`}
                animate={isLive ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-white font-medium text-sm">
                {isLive ? 'Live Data' : 'Offline'}
              </span>
              <Activity className="h-4 w-4 text-emerald-400" />
            </div>
          </div>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              className="relative overflow-hidden"
            >
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/15 hover:border-white/30 transition-all duration-300 shadow-xl">
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-50`} />
                
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <motion.div 
                      className={`p-3 rounded-xl bg-gradient-to-r ${card.color} shadow-lg`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <card.icon className="h-6 w-6 text-white" />
                    </motion.div>
                    <span className="text-emerald-400 text-sm font-semibold px-2 py-1 bg-emerald-400/20 rounded-full">
                      {card.change}
                    </span>
                  </div>
                  
                  <div>
                    <p className="text-slate-300 text-sm mb-2">{card.title}</p>
                    <p className="text-white text-2xl lg:text-3xl font-bold">
                      {card.value}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white text-xl font-semibold">Revenue Analytics</h3>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-sm rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors">7D</button>
                <button className="px-3 py-1 text-sm rounded-lg bg-blue-600 text-white">30D</button>
                <button className="px-3 py-1 text-sm rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors">90D</button>
              </div>
            </div>
            <RevenueChart />
          </motion.div>
          
          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-white text-xl font-semibold mb-4">Live Activity</h3>
            <div className="space-y-3">
              {activity.length > 0 ? activity.map((item, i) => (
                <motion.div 
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="h-2 w-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-slate-300 text-sm flex-1">
                    New {item.type} #{item.id} - ${item.amount}
                  </span>
                  <span className="text-xs text-slate-400">now</span>
                </motion.div>
              )) : (
                <div className="text-slate-400 text-sm text-center py-4">
                  No recent activity
                </div>
              )}
            </div>
            
            <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-all duration-200 font-medium">
              View All Activity
            </button>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl"
        >
          <h3 className="text-white text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-lg transition-all duration-200 font-medium">
              <BarChart3 className="h-4 w-4" />
              New Report
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-lg transition-all duration-200 font-medium">
              <TrendingUp className="h-4 w-4" />
              Analytics
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg transition-all duration-200 font-medium">
              <Users className="h-4 w-4" />
              Users
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white rounded-lg transition-all duration-200 font-medium">
              <Settings className="h-4 w-4" />
              Settings
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
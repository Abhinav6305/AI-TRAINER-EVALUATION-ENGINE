import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { DashboardSidebar } from './dashboard-sidebar'
import { DashboardHeader } from './dashboard-header'
import { BackgroundOrbs } from '@/components/ui-custom/background-orbs'

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background gradient-mesh">
      <BackgroundOrbs />
      
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col ml-0 lg:ml-72">
          <DashboardHeader />

          <main className="flex-1 p-4 lg:p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Outlet />
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  )
}

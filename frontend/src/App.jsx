import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Calculator from './pages/Calculator'
import Results from './pages/Results'
import PublicReport from './pages/PublicReport'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'
import DashboardLayout from './components/layout/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Workloads from './pages/Workloads'
import WorkloadDetails from './pages/WorkloadDetails'
import ScenarioLab from './pages/ScenarioLab'
import Forecast from './pages/Forecast'
import BudgetPlanner from './pages/BudgetPlanner'
import ModelExplorer from './pages/ModelExplorer'
import OptimizationCenter from './pages/OptimizationCenter'
import TokenInsights from './pages/TokenInsights'
import Analytics from './pages/Analytics'
import Reports from './pages/Reports'
import Settings from './pages/Settings'

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/calculator" element={<Calculator />} />
    <Route path="/results" element={<Results />} />
    <Route path="/report/:slug" element={<PublicReport />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="/dashboard" element={<Navigate to="/overview" replace />} />
    <Route element={<DashboardLayout />}>
      <Route path="/overview" element={<Dashboard />} />
      <Route path="/workloads" element={<Workloads />} />
      <Route path="/workloads/:id" element={<WorkloadDetails />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/models" element={<ModelExplorer />} />
      <Route path="/scenarios" element={<ScenarioLab />} />
      <Route path="/optimization" element={<OptimizationCenter />} />
      <Route path="/forecast" element={<Forecast />} />
      <Route path="/budget" element={<BudgetPlanner />} />
      <Route path="/token-insights" element={<TokenInsights />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>
)

export default App

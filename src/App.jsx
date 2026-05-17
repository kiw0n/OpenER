import { useState } from 'react'
import AnalysisPage from './pages/AnalysisPage'
import DashboardPage from './pages/DashboardPage'
import PatientIntakePage from './pages/PatientIntakePage'
import RecommendationPage from './pages/RecommendationPage'
import TransferLogPage from './pages/TransferLogPage'

function App() {
  const [page, setPage] = useState('intake')

  if (page === 'analysis') {
    return (
      <AnalysisPage
        onBack={() => setPage('intake')}
        onShowRecommendations={() => setPage('recommendations')}
      />
    )
  }

  if (page === 'recommendations') {
    return (
      <RecommendationPage
        onBack={() => setPage('analysis')}
        onShowDashboard={() => setPage('dashboard')}
      />
    )
  }

  if (page === 'dashboard') {
    return (
      <DashboardPage
        onBack={() => setPage('recommendations')}
        onShowLogs={() => setPage('logs')}
      />
    )
  }

  if (page === 'logs') {
    return <TransferLogPage onBack={() => setPage('dashboard')} />
  }

  return <PatientIntakePage onStartAnalysis={() => setPage('analysis')} />
}

export default App

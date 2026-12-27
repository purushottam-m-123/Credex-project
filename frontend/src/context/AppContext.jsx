import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('meterline-theme') || 'light')
  const [currency, setCurrency] = useState(() => localStorage.getItem('meterline-currency') || 'USD')
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('meterline-theme', theme)
  }, [theme])

  useEffect(() => localStorage.setItem('meterline-currency', currency), [currency])

  const value = useMemo(() => ({
    theme,
    setTheme,
    currency,
    setCurrency,
    collapsed,
    setCollapsed,
  }), [theme, currency, collapsed])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)

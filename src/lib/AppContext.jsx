/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import properties from '../data/properties.json'

const AppContext = createContext(null)
const MAX_COMPARE = 3

const findById = (id) => properties.find((p) => p.id === id)

function readIds(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return Array.isArray(value) ? value.filter((id) => findById(id)) : []
  } catch {
    return []
  }
}

function writeIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids))
  } catch {
    // storage blocked or full: keep working in memory
  }
}

export function AppProvider({ children }) {
  const [shortlist, setShortlist] = useState(() => readIds('nf_shortlist'))
  const [compare, setCompare] = useState(() => readIds('nf_compare').slice(0, MAX_COMPARE))

  useEffect(() => writeIds('nf_shortlist', shortlist), [shortlist])
  useEffect(() => writeIds('nf_compare', compare), [compare])

  function toggleShortlist(id) {
    setShortlist((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  }

  function toggleCompare(id) {
    if (compare.includes(id)) {
      setCompare(compare.filter((x) => x !== id))
      return null
    }
    const property = findById(id)
    if (!property) return 'Property not found.'
    if (compare.length >= MAX_COMPARE) return `You can compare up to ${MAX_COMPARE} properties.`
    if (compare.length && findById(compare[0]).type !== property.type) {
      return 'Compare rent with rent, or buy with buy.'
    }
    setCompare([...compare, id])
    return null
  }

  const clearCompare = () => setCompare([])

  return (
    <AppContext.Provider value={{ shortlist, compare, toggleShortlist, toggleCompare, clearCompare }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}

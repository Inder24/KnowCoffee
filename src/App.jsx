import { useState, useMemo, useEffect, useRef } from 'react'
import { DRINKS } from './data/coffeeData'
import { matchDrinks, findClosestPartialMatch } from './hooks/useRecipeMatcher'
import Header from './components/Header'
import IngredientShelf from './components/IngredientShelf'
import CoffeeGlass from './components/CoffeeGlass'
import DrinkResult from './components/DrinkResult'
import DrinkBrowser from './components/DrinkBrowser'
import ResetButton from './components/ResetButton'

export default function App() {
  const [selected, setSelected] = useState([])
  const [discovered, setDiscovered] = useState(() => {
    try {
      const stored = localStorage.getItem('knc-discovered')
      return stored ? new Set(JSON.parse(stored)) : new Set()
    } catch {
      return new Set()
    }
  })
  const [browserOpen, setBrowserOpen] = useState(false)

  const matches = useMemo(() => matchDrinks(selected, DRINKS), [selected])

  const isPerfect = matches.length > 0 && matches[0].score >= 100
  const isHot = !!(matches[0]?.drink?.hot) && selected.length > 0
  const closestPartial = useMemo(
    () => matches.length > 0 ? null : findClosestPartialMatch(selected, DRINKS),
    [selected, matches]
  )

  // Track discovered ref to avoid stale closure in effect
  const discoveredRef = useRef(discovered)
  discoveredRef.current = discovered

  useEffect(() => {
    const topScore = matches[0]?.score
    const topId = matches[0]?.drink?.id
    if (!topId || topScore < 95) return
    if (discoveredRef.current.has(topId)) return
    setDiscovered(prev => {
      const next = new Set(prev)
      next.add(topId)
      try {
        localStorage.setItem('knc-discovered', JSON.stringify([...next]))
      } catch {}
      return next
    })
  }, [matches])

  function toggleIngredient(id) {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  function reset() {
    setSelected([])
  }

  return (
    <div className="min-h-screen bg-espresso-bg font-sans">
      <Header
        discoveredCount={discovered.size}
        totalDrinks={DRINKS.length}
        onOpenBrowser={() => setBrowserOpen(true)}
      />

      <main className="max-w-5xl mx-auto px-3 sm:px-4 pb-8">
        {/*
          Layout:
          - mobile (< sm):  1-col stack  [shelf] → [glass] → [result]
          - sm–lg (tablet): 2-col grid   shelf left, glass+result stacked right
          - lg+  (desktop): 3-col grid   shelf | glass | result
        */}
        <div className="
          grid grid-cols-1 gap-3
          sm:grid-cols-[256px_1fr] sm:gap-4
          lg:grid-cols-[256px_150px_1fr] lg:gap-5
          items-start
        ">
          {/* ── Shelf ── left col at sm+, row-spans both rows at sm, single row at lg */}
          <div className="sm:row-span-2 lg:row-span-1">
            <div className="rounded-2xl border border-roast-border bg-roast-card p-3 sm:p-4 sm:sticky sm:top-4">
              <IngredientShelf
                selected={selected}
                onToggle={toggleIngredient}
                matches={matches}
                closestPartial={closestPartial}
              />
            </div>
          </div>

          {/* ── Glass ── col 1 on mobile, col-2 row-1 at sm, col-2 row-1 at lg */}
          <div className="lg:col-start-2 lg:row-start-1">
            <div className="rounded-2xl border border-roast-border bg-roast-card p-4 flex flex-col items-center sm:sticky sm:top-4">
              <CoffeeGlass selected={selected} isPerfect={isPerfect} isHot={isHot} />
              <ResetButton onReset={reset} disabled={selected.length === 0} />
            </div>
          </div>

          {/* ── Result ── col 1 on mobile, col-2 row-2 at sm, col-3 row-1 at lg */}
          <div className="lg:col-start-3 lg:row-start-1">
            <div className="rounded-2xl border border-roast-border bg-roast-card p-3 sm:p-4 min-h-[180px] sm:sticky sm:top-4">
              <DrinkResult
                matches={matches}
                selectedCount={selected.length}
                isPerfect={isPerfect}
                selected={selected}
                closestPartial={closestPartial}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center pb-6 text-xs text-muted-text/60">
        31 coffee drinks · 14 ingredients · click to explore
      </footer>

      <DrinkBrowser
        isOpen={browserOpen}
        onClose={() => setBrowserOpen(false)}
        discovered={discovered}
      />
    </div>
  )
}

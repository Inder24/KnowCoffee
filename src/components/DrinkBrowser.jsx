import { useEffect } from 'react'
import { DRINKS } from '../data/coffeeData'

export default function DrinkBrowser({ isOpen, onClose, discovered }) {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const discoveredCount = discovered.size

  return (
    <div
      className="fixed inset-0 z-50 bg-espresso-bg/96 backdrop-blur-sm overflow-y-auto animate-fade-in"
      onMouseDown={onClose}
    >
      <div
        className="max-w-2xl mx-auto px-4 py-8"
        onMouseDown={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-cream-text">Coffee Discovery</h2>
            <p className="text-sm text-muted-text mt-0.5">
              {discoveredCount} of {DRINKS.length} drinks discovered
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-text hover:text-cream-text text-2xl leading-none transition-colors cursor-pointer w-8 h-8 flex items-center justify-center"
            aria-label="Close browser"
          >
            ✕
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 bg-roast-border rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-caramel rounded-full transition-all duration-500"
            style={{ width: `${(discoveredCount / DRINKS.length) * 100}%` }}
          />
        </div>

        {/* Drink grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {DRINKS.map(drink => {
            const isDiscovered = discovered.has(drink.id)
            return (
              <div
                key={drink.id}
                className={`rounded-xl border p-3 transition-all ${
                  isDiscovered
                    ? 'border-caramel/30 bg-roast-card shadow-[0_0_12px_rgba(201,135,58,0.08)]'
                    : 'border-roast-border bg-roast-card/40 opacity-60'
                }`}
              >
                {isDiscovered ? (
                  <>
                    <p className="font-semibold text-cream-text text-sm leading-tight">{drink.name}</p>
                    <p className="text-[10px] text-muted-text mt-1">{drink.origin}</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-muted-text/40 text-sm leading-tight blur-[3px] select-none">
                      {drink.name}
                    </p>
                    <p className="text-[10px] text-muted-text/30 mt-1">???</p>
                  </>
                )}
              </div>
            )
          })}
        </div>

        {discoveredCount === 0 && (
          <p className="text-center text-muted-text text-sm mt-8">
            Combine ingredients to discover drinks — they'll appear here!
          </p>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { INGREDIENTS } from '../data/coffeeData'

export default function DrinkResult({ matches, selectedCount, isPerfect, selected = [], closestPartial }) {
  const [openAlt, setOpenAlt] = useState(null)

  if (selectedCount === 0) {
    return (
      <div className="flex flex-col h-full items-center justify-center text-center px-4">
        <div className="text-5xl mb-4 opacity-30">☕</div>
        <p className="text-muted-text text-sm">
          Start adding ingredients to identify your drink
        </p>
      </div>
    )
  }

  if (matches.length === 0) {
    return (
      <div className="flex flex-col gap-3 animate-fade-in">
        <div className="flex flex-col h-full items-center justify-center text-center px-4 py-4">
          <div className="text-5xl mb-4">🤔</div>
          <p className="text-cream-text font-semibold mb-2">No match yet</p>
          <p className="text-muted-text text-sm">
            This combination doesn't match a known recipe. Try adding or removing an ingredient.
          </p>
        </div>

        {/* You're close hint */}
        {closestPartial && closestPartial.missing.length > 0 && (
          <div className="rounded-xl border border-amber-800/40 bg-amber-900/10 p-3">
            <p className="text-xs font-semibold text-amber-400/80 mb-2">
              You're {closestPartial.missing.length} ingredient{closestPartial.missing.length !== 1 ? 's' : ''} away from a{' '}
              <span className="text-cream-text">{closestPartial.drink.name}</span>
            </p>
            <div className="flex flex-wrap gap-1">
              {closestPartial.missing.map(id => {
                const ing = INGREDIENTS[id]
                if (!ing) return null
                return (
                  <span
                    key={id}
                    className="text-[10px] bg-amber-900/30 border border-amber-700/40 text-amber-300/80 px-2 py-0.5 rounded-full"
                  >
                    {ing.emoji} {ing.name}
                  </span>
                )
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  const top = matches[0]

  // Recipe checklist data
  const required = top.drink.required
  const optional = top.drink.allowed.filter(id => !required.includes(id))

  return (
    <div className="flex flex-col gap-3 animate-slide-in-right">
      <h2 className="text-xs font-semibold text-muted-text uppercase tracking-widest">
        Drink Match
      </h2>

      {/* Primary match card */}
      <div className="rounded-2xl border border-caramel/40 bg-roast-card p-4 shadow-[0_0_24px_rgba(201,135,58,0.15)]">
        {/* Name + origin + perfect badge */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3
              key={top.drink.id}
              className={`text-xl font-bold text-cream-text leading-tight ${isPerfect ? 'animate-bounce-in' : ''}`}
            >
              {top.drink.name}
            </h3>
            {isPerfect && (
              <span className="perfect-badge">✨ Perfect Match</span>
            )}
          </div>
          <span className="text-xs bg-caramel/20 text-caramel border border-caramel/30 rounded-full px-2 py-0.5 whitespace-nowrap flex-shrink-0">
            {top.drink.origin}
          </span>
        </div>

        <p className="text-sm text-muted-text mb-3 leading-relaxed">
          {top.drink.description}
        </p>

        <div className="rounded-xl bg-espresso-bg/60 border border-roast-border p-3 mb-3">
          <p className="text-xs font-semibold text-caramel mb-1">Fun Fact</p>
          <p className="text-xs text-cream-text/80 leading-relaxed">
            {top.drink.funFact}
          </p>
        </div>

        {/* Recipe checklist */}
        <div className="mb-3">
          <p className="text-xs font-semibold text-muted-text mb-2">What goes in</p>
          <div className="flex flex-wrap gap-1.5">
            {required.map(id => {
              const ing = INGREDIENTS[id]
              if (!ing) return null
              const isPresent = selected.includes(id)
              return (
                <span
                  key={id}
                  className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${
                    isPresent
                      ? 'bg-emerald-900/40 border-emerald-700/60 text-emerald-300/90'
                      : 'bg-amber-900/20 border-amber-700/40 text-amber-400/80'
                  }`}
                >
                  {ing.emoji} {ing.name}{!isPresent ? ' ↑' : ''}
                </span>
              )
            })}
            {optional.map(id => {
              const ing = INGREDIENTS[id]
              if (!ing) return null
              const isPresent = selected.includes(id)
              return (
                <span
                  key={id}
                  className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    isPresent
                      ? 'bg-caramel/15 border-caramel/40 text-caramel/90'
                      : 'bg-roast-border/30 border-roast-border text-muted-text/60'
                  }`}
                >
                  {ing.emoji} {ing.name}
                </span>
              )
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-text">
          <span>🥂</span>
          <span>{top.drink.servedIn}</span>
        </div>

        {/* Score indicator */}
        <div className="mt-3 pt-3 border-t border-roast-border flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-roast-border rounded-full overflow-hidden">
            <div
              className="h-full bg-caramel rounded-full transition-all duration-500"
              style={{ width: `${Math.min(top.score, 100)}%` }}
            />
          </div>
          <span className="text-xs text-muted-text">{Math.min(top.score, 100)}% match</span>
        </div>
      </div>

      {/* Group alternatives */}
      {top.alternatives && top.alternatives.length > 0 && (
        <div className="rounded-xl border border-roast-border bg-roast-card/50 overflow-hidden">
          <button
            onClick={() => setOpenAlt(openAlt === top.drink.id ? null : top.drink.id)}
            className="w-full flex items-center justify-between px-4 py-3 text-sm text-muted-text hover:text-cream-text transition-colors cursor-pointer"
          >
            <span>Could also be…</span>
            <span className="text-xs">{openAlt === top.drink.id ? '▲' : '▼'}</span>
          </button>

          {openAlt === top.drink.id && (
            <div className="px-4 pb-3 flex flex-col gap-2 animate-fade-in">
              {top.drink.groupNote && (
                <p className="text-xs text-muted-text italic border-t border-roast-border pt-2">
                  {top.drink.groupNote}
                </p>
              )}
              {top.alternatives.map(alt => (
                <div
                  key={alt.id}
                  className="rounded-lg border border-roast-border bg-espresso-bg/40 p-3"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-cream-text">{alt.name}</span>
                    <span className="text-xs text-muted-text">{alt.origin}</span>
                  </div>
                  <p className="text-xs text-muted-text leading-relaxed">{alt.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Other lower-scored matches */}
      {matches.length > 1 && (
        <div className="flex flex-col gap-2">
          <p className="text-xs text-muted-text uppercase tracking-widest font-semibold">
            Other possibilities
          </p>
          {matches.slice(1).map(({ drink, score }) => (
            <div
              key={drink.id}
              className="rounded-xl border border-roast-border bg-roast-card/60 p-3 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-semibold text-cream-text">{drink.name}</p>
                <p className="text-xs text-muted-text">{drink.origin}</p>
              </div>
              <span className="text-xs text-muted-text flex-shrink-0">{Math.min(score, 100)}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

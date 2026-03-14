import { useState, useRef, useEffect } from 'react'
import { INGREDIENTS, DRINKS } from '../data/coffeeData'

// Precompute which drinks use each ingredient (allowed set)
const INGREDIENT_DRINKS_MAP = Object.keys(INGREDIENTS).reduce((map, id) => {
  map[id] = DRINKS.filter(d => d.allowed.includes(id))
  return map
}, {})

function buildHintMap(selected, matches, closestPartial) {
  const hintMap = new Map()
  const topDrink = matches[0]?.drink

  if (topDrink) {
    const required = new Set(topDrink.required)
    const allowed = new Set(topDrink.allowed)
    for (const id of Object.keys(INGREDIENTS)) {
      if (required.has(id) && selected.includes(id)) {
        hintMap.set(id, 'confirmed')
      } else if (required.has(id) && !selected.includes(id)) {
        hintMap.set(id, 'needed')
      } else if (allowed.has(id) && !required.has(id) && !selected.includes(id)) {
        hintMap.set(id, 'optional')
      } else if (!allowed.has(id) && selected.includes(id)) {
        hintMap.set(id, 'hurts')
      }
    }
  } else if (closestPartial) {
    for (const id of closestPartial.missing) {
      hintMap.set(id, 'needed')
    }
  }

  return hintMap
}

export default function IngredientShelf({ selected, onToggle, matches = [], closestPartial = null }) {
  const ingredients = Object.values(INGREDIENTS)
  const hintMap = buildHintMap(selected, matches, closestPartial)

  const [hoveredIngredient, setHoveredIngredient] = useState(null)
  const longPressTimer = useRef(null)

  // Close tooltip on click outside
  useEffect(() => {
    function handleClickOutside() {
      setHoveredIngredient(null)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside, { passive: true })
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [])

  function startLongPress(id) {
    longPressTimer.current = setTimeout(() => setHoveredIngredient(id), 500)
  }

  function cancelLongPress() {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current)
      longPressTimer.current = null
    }
  }

  return (
    <div className="flex flex-col">
      <h2 className="text-xs font-semibold text-muted-text uppercase tracking-widest mb-3 px-0.5">
        Ingredients
      </h2>
      {/* 3 cols when full-width on mobile, 2 cols when in sidebar at sm+ */}
      <div className="grid grid-cols-3 sm:grid-cols-2 gap-2">
        {ingredients.map(ingredient => {
          const isSelected = selected.includes(ingredient.id)
          const hint = hintMap.get(ingredient.id)
          const isHovered = hoveredIngredient === ingredient.id
          const drinksList = INGREDIENT_DRINKS_MAP[ingredient.id] || []

          // Build extra classes based on hint state
          let hintClass = ''
          if (hint === 'needed') hintClass = 'animate-hint-needed'
          else if (hint === 'optional') hintClass = 'hint-optional'
          else if (hint === 'hurts') hintClass = 'hint-hurts'

          return (
            <button
              key={ingredient.id}
              onClick={() => onToggle(ingredient.id)}
              onMouseEnter={() => setHoveredIngredient(ingredient.id)}
              onMouseLeave={() => setHoveredIngredient(null)}
              onPointerDown={e => { if (e.pointerType !== 'mouse') startLongPress(ingredient.id) }}
              onPointerUp={cancelLongPress}
              onPointerLeave={cancelLongPress}
              onMouseDown={e => e.stopPropagation()}
              className={`
                relative flex flex-col items-center justify-center gap-1
                rounded-xl border p-2 sm:p-3 text-center
                transition-all duration-200 cursor-pointer select-none
                ${isSelected
                  ? 'border-caramel bg-caramel/10 shadow-[0_0_12px_rgba(201,135,58,0.35)]'
                  : 'border-roast-border bg-roast-card hover:border-caramel/50 hover:bg-roast-hover'
                }
                ${hintClass}
              `}
            >
              {isSelected && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-caramel flex items-center justify-center text-[9px] text-espresso-bg font-bold leading-none">
                  ✓
                </span>
              )}
              <span className="text-xl sm:text-2xl leading-none">{ingredient.emoji}</span>
              <span className={`text-[10px] sm:text-xs font-medium leading-tight ${isSelected ? 'text-caramel' : 'text-cream-text'}`}>
                {ingredient.name}
              </span>

              {/* Tooltip */}
              {isHovered && (
                <div className="tooltip-popover" role="tooltip">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base leading-none">{ingredient.emoji}</span>
                    <span className="font-semibold text-cream-text text-xs">{ingredient.name}</span>
                  </div>
                  <p className="text-[10px] text-muted-text mb-2 leading-relaxed">{ingredient.description}</p>
                  <p className="text-[10px] text-muted-text/60 mb-1">
                    Used in {drinksList.length} drink{drinksList.length !== 1 ? 's' : ''}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {drinksList.map(d => (
                      <span
                        key={d.id}
                        className="text-[9px] bg-roast-border/60 text-muted-text px-1.5 py-0.5 rounded-full"
                      >
                        {d.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

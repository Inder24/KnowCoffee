import { useState } from 'react'
import { INGREDIENTS } from '../data/coffeeData'

// Visual order: bottom layers to top
const LAYER_ORDER = [
  'condensed_milk',
  'caramel_syrup',
  'chocolate',
  'tonic_water',
  'espresso',
  'oat_milk',
  'cold_milk',
  'hot_water',
  'steamed_milk',
  'cream',
  'sugar',
  'ice',
  'milk_foam',
  'whipped_cream',
]

// Proportional height per ingredient (in flex units)
const LAYER_HEIGHTS = {
  espresso:       3,
  hot_water:      4,
  ice:            3,
  steamed_milk:   4,
  cold_milk:      4,
  oat_milk:       4,
  milk_foam:      2,
  sugar:          1,
  condensed_milk: 2,
  caramel_syrup:  1,
  chocolate:      2,
  tonic_water:    4,
  cream:          3,
  whipped_cream:  2,
}

export default function CoffeeGlass({ selected, isPerfect, isHot }) {
  const [hoveredLayer, setHoveredLayer] = useState(null)

  const orderedLayers = LAYER_ORDER.filter(id => selected.includes(id))
  const isEmpty = orderedLayers.length === 0

  const totalUnits = orderedLayers.reduce((sum, id) => sum + (LAYER_HEIGHTS[id] || 2), 0)

  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-xs font-semibold text-muted-text uppercase tracking-widest mb-3">
        Your Glass
      </h2>

      {/* Steam + glass wrapper — celebrate pulse applied here */}
      <div className={`relative w-full max-w-[130px] ${isPerfect && !isEmpty ? 'animate-celebrate-pulse' : ''}`}>

        {/* Steam wisps above glass */}
        {isHot && !isEmpty && (
          <div
            className="absolute left-0 right-0 pointer-events-none z-20"
            style={{ bottom: '100%', height: '48px' }}
          >
            <svg viewBox="0 0 130 48" fill="none" className="w-full h-full">
              <path
                d="M30 46 C27 34 33 26 30 16 C27 8 30 4 32 2"
                className="steam-wisp"
                style={{ animationDelay: '0s' }}
              />
              <path
                d="M65 46 C62 34 68 26 65 16 C62 8 65 4 67 2"
                className="steam-wisp"
                style={{ animationDelay: '0.4s' }}
              />
              <path
                d="M100 46 C97 34 103 26 100 16 C97 8 100 4 102 2"
                className="steam-wisp"
                style={{ animationDelay: '0.8s' }}
              />
            </svg>
          </div>
        )}

        {/* Intrinsic-ratio container so SVG scales with its parent */}
        <div className="relative w-full" style={{ paddingBottom: '167%' }}>
          {/* SVG glass outline */}
          <svg
            className="absolute inset-0 w-full h-full z-10 pointer-events-none"
            viewBox="0 0 120 200"
            fill="none"
          >
            {/* Glass body */}
            <path
              d="M18 8 L102 8 L88 192 L32 192 Z"
              stroke="#C9873A"
              strokeWidth="2.5"
              fill="none"
              strokeLinejoin="round"
            />
            {/* Rim highlight */}
            <path
              d="M18 8 L102 8"
              stroke="#E8A855"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Glass shine */}
            <path
              d="M26 20 L32 170"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* Liquid fill area — percentage-positioned to track SVG trapezoid */}
          <div
            className="absolute z-0 overflow-hidden"
            style={{
              top: '5%',
              left: '17%',
              right: '17%',
              bottom: '5%',
              clipPath: 'polygon(0% 0%, 100% 0%, 84% 100%, 16% 100%)',
            }}
          >
            {isEmpty ? (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-muted-text/40 text-[10px] text-center px-1 leading-tight">
                  Add<br />ingredients
                </span>
              </div>
            ) : (
              <div className="w-full h-full flex flex-col-reverse">
                {orderedLayers.map((id, i) => {
                  const ingredient = INGREDIENTS[id]
                  const heightPct = ((LAYER_HEIGHTS[id] || 2) / totalUnits) * 100
                  const isFoam = id === 'milk_foam' || id === 'whipped_cream'
                  const isIce = id === 'ice'
                  const isTonic = id === 'tonic_water'

                  return (
                    <div
                      key={id}
                      className={`pour-layer w-full flex-shrink-0 relative ${isFoam ? 'foam-layer' : ''}`}
                      style={{
                        height: `${heightPct}%`,
                        backgroundColor: ingredient.color,
                        opacity: isIce ? 0.75 : isTonic ? 0.6 : 0.92,
                        animationDelay: `${i * 80}ms`,
                      }}
                      onMouseEnter={() => setHoveredLayer(id)}
                      onMouseLeave={() => setHoveredLayer(null)}
                    >
                      {isIce && (
                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundImage:
                              'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.4) 4px, transparent 4px), radial-gradient(circle at 70% 60%, rgba(255,255,255,0.3) 3px, transparent 3px)',
                            backdropFilter: 'blur(1px)',
                          }}
                        />
                      )}
                      {isTonic && (
                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundImage:
                              'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.5) 2px, transparent 2px), radial-gradient(circle at 60% 70%, rgba(255,255,255,0.4) 1.5px, transparent 1.5px), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.35) 2px, transparent 2px)',
                          }}
                        />
                      )}
                      {/* Layer hover label */}
                      {hoveredLayer === id && (
                        <div className="layer-hover-label">
                          {ingredient.emoji} {ingredient.name}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Selected count badge */}
      {!isEmpty && (
        <p className="mt-3 text-xs text-muted-text">
          {selected.length} ingredient{selected.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  )
}

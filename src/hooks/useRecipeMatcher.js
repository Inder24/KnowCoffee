export function matchDrinks(selectedIds, DRINKS) {
  if (selectedIds.length === 0) return []

  const selected = new Set(selectedIds)
  const results = []

  for (const drink of DRINKS) {
    const required = new Set(drink.required)
    const allowed = new Set(drink.allowed)

    // All required ingredients must be present
    const hasAllRequired = drink.required.every(id => selected.has(id))
    if (!hasAllRequired) continue

    // Extra ingredients not in allowed set penalize score heavily
    const extraCount = [...selected].filter(id => !allowed.has(id)).length

    // Missing optional ingredients (allowed but not required, and not selected) penalize lightly
    const missingOptional =
      drink.allowed.filter(id => !required.has(id) && !selected.has(id)).length

    const score = 100 - extraCount * 20 - missingOptional * 5
    if (score > 0) results.push({ drink, score, extraCount })
  }

  // Sort by score desc, then fewer extras first
  results.sort((a, b) => b.score - a.score || a.extraCount - b.extraCount)

  // De-duplicate grouped drinks — keep best-scoring from each group as primary,
  // but collect alternatives within the group to surface together
  const seen = new Set()
  const deduped = []

  for (const result of results) {
    const { drink } = result

    // Already included as an alternative in a prior group entry
    if (seen.has(drink.id)) continue

    seen.add(drink.id)

    // Find group members that also matched (lower score), attach as alternatives
    const alternatives = results.filter(
      r => !seen.has(r.drink.id) && drink.group.includes(r.drink.id)
    )
    alternatives.forEach(r => seen.add(r.drink.id))

    deduped.push({ ...result, alternatives: alternatives.map(r => r.drink) })
  }

  return deduped
}

export function findClosestPartialMatch(selectedIds, drinks) {
  if (selectedIds.length === 0) return null

  const selected = new Set(selectedIds)
  let best = null
  let bestRatio = 0

  for (const drink of drinks) {
    const requiredTotal = drink.required.length
    if (requiredTotal === 0) continue

    const requiredMet = drink.required.filter(id => selected.has(id)).length
    if (requiredMet === 0) continue

    const ratio = requiredMet / requiredTotal
    if (ratio > bestRatio || (ratio === bestRatio && best && requiredMet > best.requiredMet)) {
      bestRatio = ratio
      const missing = drink.required.filter(id => !selected.has(id))
      best = { drink, requiredMet, requiredTotal, missing }
    }
  }

  return best
}

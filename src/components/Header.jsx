export default function Header({ discoveredCount = 0, totalDrinks = 31, onOpenBrowser }) {
  return (
    <header className="text-center py-6 px-4">
      <div className="flex items-center justify-center gap-3 mb-2">
        <span className="text-4xl">☕</span>
        <h1 className="text-3xl md:text-4xl font-bold text-cream-text tracking-tight">
          Know<span className="text-caramel">Coffee</span>
        </h1>
      </div>
      <p className="text-muted-text text-sm md:text-base max-w-md mx-auto mb-3">
        Click ingredients into the glass — discover what drink you've made
      </p>
      {onOpenBrowser && (
        <button
          onClick={onOpenBrowser}
          className="inline-flex items-center gap-1.5 text-xs text-muted-text border border-roast-border rounded-full px-3 py-1.5 hover:border-caramel/50 hover:text-caramel transition-colors cursor-pointer"
        >
          <span>☕</span>
          <span>{discoveredCount} / {totalDrinks} discovered</span>
        </button>
      )}
    </header>
  )
}

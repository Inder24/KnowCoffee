export default function ResetButton({ onReset, disabled }) {
  return (
    <button
      onClick={onReset}
      disabled={disabled}
      className={`
        mt-4 w-full py-2 px-4 rounded-lg border text-sm font-medium transition-all duration-200
        ${disabled
          ? 'border-roast-border text-muted-text opacity-40 cursor-not-allowed'
          : 'border-caramel text-caramel hover:bg-caramel hover:text-espresso-bg cursor-pointer'
        }
      `}
    >
      ↺ Clear Glass
    </button>
  )
}

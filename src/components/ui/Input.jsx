    export default function Input({ label, hint, ...props }) {
      return (
        <div className="space-y-1">
          {label && <label className="text-sm font-medium">{label}</label>}
          <input className="input" {...props} />
          {hint && <div className="text-xs text-textSecondary">{hint}</div>}
        </div>
      )
    }
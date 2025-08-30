    export default function Tooltip({ content, children }) {
      return (
        <span className="relative group">
          {children}
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition duration-200 rounded-md bg-black text-white text-xs px-2 py-1">
            {content}
          </span>
        </span>
      )
    }
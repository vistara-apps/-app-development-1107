    export default function CampaignProgressTracker({ stage = 'Brief Sent' }) {
      const stages = ['Brief Sent', 'Accepted', 'Draft Submitted', 'Approved', 'Published']
      const idx = stages.indexOf(stage)
      return (
        <div className="flex items-center gap-2">
          {stages.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`h-2 w-10 rounded ${i <= idx ? 'bg-accent' : 'bg-gray-200'}`}></div>
              {i < stages.length - 1 && <div className="text-xs text-textSecondary">{s}</div>}
            </div>
          ))}
        </div>
      )
    }
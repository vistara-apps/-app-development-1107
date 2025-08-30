    import Button from './ui/Button.jsx'

    export default function InfluencerCard({ inf, onSave, onView }) {
      return (
        <div className="card p-4 hover:shadow-md transition">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-lg font-semibold">{inf.name}</div>
              <div className="text-sm text-textSecondary">@{inf.socialHandle}</div>
            </div>
            <div className="text-xs rounded bg-primary/10 text-primary px-2 py-1">{inf.niche}</div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm mt-3">
            <div><span className="text-textSecondary">Followers</span><div className="font-semibold">{inf.followerCount.toLocaleString()}</div></div>
            <div><span className="text-textSecondary">Engagement</span><div className="font-semibold">{inf.engagementRate}%</div></div>
            <div><span className="text-textSecondary">Prov. Score</span><div className="font-semibold">{inf.provenanceScore}/100</div></div>
          </div>
          <div className="mt-3 text-sm text-textSecondary line-clamp-2">{inf.audienceDemographics}</div>
          <div className="flex gap-2 mt-4">
            <Button variant="outline" onClick={() => onView?.(inf)}>Details</Button>
            <Button onClick={() => onSave?.(inf)}>Save</Button>
          </div>
        </div>
      )
    }
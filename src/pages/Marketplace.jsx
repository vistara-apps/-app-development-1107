    import { useMemo, useState } from 'react'
    import Card from '../components/ui/Card.jsx'
    import Input from '../components/ui/Input.jsx'
    import Button from '../components/ui/Button.jsx'
    import InfluencerCard from '../components/InfluencerCard.jsx'
    import Modal from '../components/ui/Modal.jsx'
    import { useAppStore } from '../store/useAppStore.js'

    export default function Marketplace() {
      const influencers = useAppStore(s => s.influencers)
      const saveInfluencer = useAppStore(s => s.saveInfluencer)
      const [q, setQ] = useState('')
      const [niche, setNiche] = useState('')
      const [minF, setMinF] = useState('')
      const [minE, setMinE] = useState('')
      const [selected, setSelected] = useState(null)

      const niches = Array.from(new Set(influencers.map(i => i.niche))).sort()

      const filtered = useMemo(() => {
        return influencers.filter(i => {
          const matchesQ = q ? (i.name.toLowerCase().includes(q.toLowerCase()) || i.socialHandle.toLowerCase().includes(q.toLowerCase())) : true
          const matchesNiche = niche ? i.niche === niche : true
          const matchesF = minF ? i.followerCount >= Number(minF) : true
          const matchesE = minE ? i.engagementRate >= Number(minE) : true
          return matchesQ && matchesNiche && matchesF && matchesE
        })
      }, [q, niche, minF, minE, influencers])

      return (
        <div className="space-y-4">
          <Card className="p-4">
            <div className="grid md:grid-cols-4 gap-3">
              <Input placeholder="Search name or handle..." value={q} onChange={e => setQ(e.target.value)} />
              <select className="input" value={niche} onChange={(e) => setNiche(e.target.value)}>
                <option value="">All Niches</option>
                {niches.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
              <Input type="number" placeholder="Min followers" value={minF} onChange={e => setMinF(e.target.value)} />
              <Input type="number" placeholder="Min engagement %" value={minE} onChange={e => setMinE(e.target.value)} />
            </div>
          </Card>

          <div className="grid md:grid-cols-3 gap-4">
            {filtered.map(inf =>
              <InfluencerCard
                key={inf.influencerId}
                inf={inf}
                onSave={() => saveInfluencer(inf)}
                onView={setSelected}
              />
            )}
          </div>

          <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name}>
            {selected && (
              <div className="space-y-2 text-sm">
                <div><b>Handle:</b> @{selected.socialHandle}</div>
                <div><b>Niche:</b> {selected.niche}</div>
                <div><b>Followers:</b> {selected.followerCount.toLocaleString()}</div>
                <div><b>Engagement:</b> {selected.engagementRate}%</div>
                <div><b>Audience:</b> {selected.audienceDemographics}</div>
                <div><b>Provenance Score:</b> {selected.provenanceScore}/100</div>
              </div>
            )}
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
              <Button onClick={() => { saveInfluencer(selected); setSelected(null); }}>Save to List</Button>
            </div>
          </Modal>
        </div>
      )
    }
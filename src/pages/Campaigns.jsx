    import { useMemo, useState } from 'react'
    import Card from '../components/ui/Card.jsx'
    import Input from '../components/ui/Input.jsx'
    import Button from '../components/ui/Button.jsx'
    import Table from '../components/ui/Table.jsx'
    import Modal from '../components/ui/Modal.jsx'
    import CampaignProgressTracker from '../components/CampaignProgressTracker.jsx'
    import { useAppStore } from '../store/useAppStore.js'

    export default function Campaigns() {
      const savedInfluencers = useAppStore(s => s.savedInfluencers)
      const campaigns = useAppStore(s => s.campaigns)
      const addCampaign = useAppStore(s => s.addCampaign)
      const updateInfluencerCampaign = useAppStore(s => s.updateInfluencerCampaign)
      const [open, setOpen] = useState(false)
      const [form, setForm] = useState({ campaignName: '', brief: '', startDate: '', endDate: '', budget: '' })
      const [selectedIds, setSelectedIds] = useState([])

      const columns = [
        { key: 'campaignName', header: 'Campaign' },
        { key: 'status', header: 'Status', render: (_, row) => <span className="text-xs rounded bg-primary/10 text-primary px-2 py-1">{row.status}</span> },
        { key: 'budget', header: 'Budget', render: (v) => <>${Number(v || 0).toLocaleString()}</> },
        { key: 'influencerCount', header: 'Influencers', render: (_, row) => row.influencerCampaigns?.length || 0 },
      ]

      const icColumns = [
        { key: 'name', header: 'Influencer' },
        { key: 'status', header: 'Stage', render: (v, row) => (
          <select className="input" value={row.status} onChange={e => updateInfluencerCampaign(row.campaignId, row.influencerCampaignId, { status: e.target.value })}>
            {['Brief Sent', 'Accepted', 'Draft Submitted', 'Approved', 'Published'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        ) },
        { key: 'contentPipeline', header: 'Content', render: (v, row) => <CampaignProgressTracker stage={row.status} /> },
        { key: 'performanceMetrics', header: 'Metrics', render: (v, row) => (
          <div className="flex gap-2">
            <input className="input w-24" placeholder="Eng%" type="number" value={v?.engagement || ''} onChange={e => updateInfluencerCampaign(row.campaignId, row.influencerCampaignId, { performanceMetrics: { ...v, engagement: Number(e.target.value) } })} />
            <input className="input w-24" placeholder="Reach" type="number" value={v?.reach || ''} onChange={e => updateInfluencerCampaign(row.campaignId, row.influencerCampaignId, { performanceMetrics: { ...v, reach: Number(e.target.value) } })} />
          </div>
        ) }
      ]

      const handleCreate = () => {
        addCampaign({ ...form, influencerIds: selectedIds })
        setOpen(false)
        setForm({ campaignName: '', brief: '', startDate: '', endDate: '', budget: '' })
        setSelectedIds([])
      }

      return (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-semibold">Campaigns</div>
            <Button onClick={() => setOpen(true)}>New Campaign</Button>
          </div>

          <Card className="p-4">
            <Table columns={columns} data={campaigns.map(c => ({ ...c, influencerCount: c.influencerCampaigns?.length || 0 }))} zebra />
          </Card>

          {campaigns.map(c => (
            <Card key={c.campaignId} className="p-4">
              <div className="flex justify-between items-center pb-3 border-b">
                <div>
                  <div className="text-lg font-semibold">{c.campaignName}</div>
                  <div className="text-xs text-textSecondary">Budget: ${Number(c.budget || 0).toLocaleString()} • {c.startDate} → {c.endDate}</div>
                </div>
                <span className="text-xs rounded bg-primary/10 text-primary px-2 py-1">{c.status}</span>
              </div>
              <div className="mt-3">
                <Table
                  zebra
                  columns={[
                    { key: 'name', header: 'Influencer' },
                    ...icColumns.slice(1)
                  ]}
                  data={(c.influencerCampaigns || []).map(ic => ({
                    ...ic,
                    name: ic.influencer?.name,
                    campaignId: c.campaignId
                  }))}
                />
              </div>
            </Card>
          ))}

          <Modal open={open} onClose={() => setOpen(false)} title="Create Campaign" footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={handleCreate}>Create</Button>
            </>
          }>
            <div className="grid md:grid-cols-2 gap-3">
              <Input label="Campaign Name" value={form.campaignName} onChange={e => setForm(f => ({ ...f, campaignName: e.target.value }))} />
              <Input label="Budget (USD)" type="number" value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} />
              <Input label="Start Date" type="date" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
              <Input label="End Date" type="date" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} />
              <div className="md:col-span-2">
                <label className="text-sm font-medium">Brief</label>
                <textarea className="input h-28" value={form.brief} onChange={e => setForm(f => ({ ...f, brief: e.target.value }))} />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-sm font-medium mb-2">Select Influencers</div>
              <div className="grid md:grid-cols-3 gap-2 max-h-48 overflow-auto">
                {savedInfluencers.map(i => (
                  <label key={i.influencerId} className="flex items-center gap-2 border rounded-md p-2">
                    <input type="checkbox" checked={selectedIds.includes(i.influencerId)} onChange={e => {
                      setSelectedIds(ids => e.target.checked ? [...ids, i.influencerId] : ids.filter(x => x !== i.influencerId))
                    }} />
                    <span className="text-sm">{i.name} <span className="text-textSecondary">@{i.socialHandle}</span></span>
                  </label>
                ))}
              </div>
            </div>
          </Modal>
        </div>
      )
    }
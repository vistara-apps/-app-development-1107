    import { useState } from 'react'
    import Card from '../components/ui/Card.jsx'
    import Input from '../components/ui/Input.jsx'
    import Button from '../components/ui/Button.jsx'
    import InfluencerCard from '../components/InfluencerCard.jsx'
    import { useAppStore } from '../store/useAppStore.js'
    import { recommendInfluencers } from '../services/aiService.js'

    export default function AiMatch() {
      const allInfluencers = useAppStore(s => s.influencers)
      const saveInfluencer = useAppStore(s => s.saveInfluencer)
      const [form, setForm] = useState({ targetAudience: '', goals: '', industry: '' })
      const [loading, setLoading] = useState(false)
      const [results, setResults] = useState([])

      const handleRecommend = async () => {
        setLoading(true)
        try {
          const picks = await recommendInfluencers({
            company: 'Your Company',
            industry: form.industry,
            targetAudience: form.targetAudience,
            goals: form.goals,
            influencers: allInfluencers
          })
          const map = new Map(allInfluencers.map(i => [i.influencerId, i]))
          const matched = picks.map(id => map.get(id)).filter(Boolean)
          setResults(matched)
        } catch (e) {
          console.error(e)
          setResults([])
        } finally {
          setLoading(false)
        }
      }

      return (
        <div className="space-y-4">
          <Card className="p-4">
            <div className="grid md:grid-cols-3 gap-3">
              <Input label="Industry / Niche" placeholder="e.g., Fitness" value={form.industry} onChange={e => setForm(f => ({ ...f, industry: e.target.value }))} />
              <Input label="Target Audience" placeholder="e.g., Gen Z women interested in home workouts" value={form.targetAudience} onChange={e => setForm(f => ({ ...f, targetAudience: e.target.value }))} />
              <Input label="Campaign Goals" placeholder="e.g., App installs, conversions" value={form.goals} onChange={e => setForm(f => ({ ...f, goals: e.target.value }))} />
            </div>
            <div className="mt-3">
              <Button onClick={handleRecommend} disabled={loading}>{loading ? 'Finding...' : 'Get AI Recommendations'}</Button>
              <div className="text-xs text-textSecondary mt-2">Tip: Set VITE_OPENROUTER_API_KEY in .env for AI powered results. Falls back to local scoring otherwise.</div>
            </div>
          </Card>

          <div className="grid md:grid-cols-3 gap-4">
            {results.map(inf => (
              <InfluencerCard key={inf.influencerId} inf={inf} onSave={() => saveInfluencer(inf)} />
            ))}
          </div>
        </div>
      )
    }
    import Card from '../components/ui/Card.jsx'
    import Input from '../components/ui/Input.jsx'
    import Button from '../components/ui/Button.jsx'
    import { useState } from 'react'
    import { useAppStore } from '../store/useAppStore.js'

    export default function Onboarding() {
      const start = useAppStore(s => s.updateUser)
      const [form, setForm] = useState({ email: '', companyName: '', role: '', subscriptionTier: 'Basic' })
      return (
        <div className="max-w-2xl mx-auto">
          <Card className="p-6">
            <div className="text-2xl font-bold mb-1">Welcome to InfluencerHub</div>
            <div className="text-sm text-textSecondary mb-4">Tell us about your company to customize your experience.</div>
            <div className="grid gap-3">
              <Input label="Email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              <Input label="Company" value={form.companyName} onChange={e => setForm(f => ({ ...f, companyName: e.target.value }))} />
              <Input label="Role" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} />
              <div>
                <label className="text-sm font-medium">Subscription</label>
                <select className="input" value={form.subscriptionTier} onChange={e => setForm(f => ({ ...f, subscriptionTier: e.target.value }))}>
                  <option>Basic</option>
                  <option>Premium</option>
                </select>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Button onClick={() => start(form)}>Get Started</Button>
            </div>
          </Card>
        </div>
      )
    }
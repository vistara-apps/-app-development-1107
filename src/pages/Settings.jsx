    import Card from '../components/ui/Card.jsx'
    import Input from '../components/ui/Input.jsx'
    import Button from '../components/ui/Button.jsx'
    import { useAppStore } from '../store/useAppStore.js'
    import { useState, useEffect } from 'react'

    export default function Settings() {
      const user = useAppStore(s => s.user)
      const updateUser = useAppStore(s => s.updateUser)
      const [form, setForm] = useState({ email: '', companyName: '', role: '', subscriptionTier: 'Basic' })

      useEffect(() => {
        if (user) setForm(user)
      }, [user])

      return (
        <div className="space-y-4">
          <Card className="p-4">
            <div className="text-lg font-semibold mb-3">Company Profile</div>
            <div className="grid md:grid-cols-2 gap-3">
              <Input label="Email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              <Input label="Company" value={form.companyName} onChange={e => setForm(f => ({ ...f, companyName: e.target.value }))} />
              <Input label="Role" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} />
              <div>
                <label className="text-sm font-medium">Subscription Tier</label>
                <select className="input" value={form.subscriptionTier} onChange={e => setForm(f => ({ ...f, subscriptionTier: e.target.value }))}>
                  <option>Basic</option>
                  <option>Premium</option>
                </select>
                <div className="text-xs text-textSecondary mt-1">Basic: $49/mo • Premium: $99/mo</div>
              </div>
            </div>
            <div className="mt-3">
              <Button onClick={() => updateUser(form)}>Save</Button>
            </div>
          </Card>
        </div>
      )
    }
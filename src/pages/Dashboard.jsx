    import Card from '../components/ui/Card.jsx'
    import { useMemo } from 'react'
    import { useAppStore } from '../store/useAppStore.js'
    import { Bar, Line } from 'react-chartjs-2'
    import {
      Chart as ChartJS,
      CategoryScale,
      LinearScale,
      BarElement,
      PointElement,
      LineElement,
      Tooltip,
      Legend,
      Title
    } from 'chart.js'

    ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip, Legend, Title)

    export default function Dashboard() {
      const campaigns = useAppStore(s => s.campaigns)
      const influencers = useAppStore(s => s.influencers)

      const kpis = useMemo(() => {
        const totalCampaigns = campaigns.length
        const totalBudget = campaigns.reduce((a, c) => a + (Number(c.budget) || 0), 0)
        const allPerf = campaigns.flatMap(c => c.influencerCampaigns || [])
        const avgEngagement = allPerf.length
          ? (allPerf.reduce((a, ic) => a + (ic.performanceMetrics?.engagement || 0), 0) / allPerf.length).toFixed(2)
          : 0
        return { totalCampaigns, totalBudget, avgEngagement }
      }, [campaigns])

      const engagementData = useMemo(() => {
        const labels = campaigns.map(c => c.campaignName)
        const engagements = campaigns.map(c => {
          const ics = c.influencerCampaigns || []
          const sum = ics.reduce((a, x) => a + (x.performanceMetrics?.engagement || 0), 0)
          return sum
        })
        return {
          labels,
          datasets: [{ label: 'Engagements', backgroundColor: 'rgba(25,118,210,0.3)', borderColor: 'rgba(25,118,210,1)', data: engagements }]
        }
      }, [campaigns])

      const reachData = useMemo(() => {
        const labels = campaigns.map(c => c.campaignName)
        const reach = campaigns.map(c => {
          const ics = c.influencerCampaigns || []
          const sum = ics.reduce((a, x) => a + (x.performanceMetrics?.reach || 0), 0)
          return sum
        })
        return {
          labels,
          datasets: [{ label: 'Reach', borderColor: 'rgba(25,118,210,1)', backgroundColor: 'rgba(25,118,210,0.1)', data: reach }]
        }
      }, [campaigns])

      return (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-5">
              <div className="text-sm text-textSecondary">Total Campaigns</div>
              <div className="text-2xl font-bold mt-1">{kpis.totalCampaigns}</div>
            </Card>
            <Card className="p-5">
              <div className="text-sm text-textSecondary">Total Budget</div>
              <div className="text-2xl font-bold mt-1">${kpis.totalBudget.toLocaleString()}</div>
            </Card>
            <Card className="p-5">
              <div className="text-sm text-textSecondary">Avg. Engagement</div>
              <div className="text-2xl font-bold mt-1">{kpis.avgEngagement}%</div>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-4">
              <div className="text-lg font-semibold mb-2">Engagement by Campaign</div>
              <Bar height={160} data={engagementData} options={{ responsive: true, plugins: { legend: { display: true } } }} />
            </Card>
            <Card className="p-4">
              <div className="text-lg font-semibold mb-2">Reach by Campaign</div>
              <Line height={160} data={reachData} options={{ responsive: true, plugins: { legend: { display: true } } }} />
            </Card>
          </div>

          <Card className="p-4">
            <div className="text-lg font-semibold mb-2">Getting Started</div>
            <ol className="list-decimal ml-5 text-sm space-y-1 text-textSecondary">
              <li>Go to Settings to fill in your company profile.</li>
              <li>Explore Marketplace and save promising influencers.</li>
              <li>Use AI Match to get tailored recommendations.</li>
              <li>Create a campaign and track progress + performance.</li>
            </ol>
          </Card>
        </div>
      )
    }
    import { create } from 'zustand'
    import { persist } from 'zustand/middleware'
    import { v4 as uuidv4 } from './uuid.js'
    import { seedInfluencers } from '../data/sampleData.js'

    export const useAppStore = create(persist((set, get) => ({
      user: { userId: 'u1', email: '', companyName: '', role: '', subscriptionTier: 'Basic' },
      influencers: seedInfluencers(),
      savedInfluencers: [],
      campaigns: [],

      init: () => {
        // no-op; persist middleware will load
      },

      updateUser: (payload) => set(state => ({ user: { ...state.user, ...payload }})),

      saveInfluencer: (inf) => {
        const exists = get().savedInfluencers.some(i => i.influencerId === inf.influencerId)
        if (!exists) set(state => ({ savedInfluencers: [...state.savedInfluencers, inf] }))
      },

      addCampaign: ({ campaignName, brief, startDate, endDate, budget, influencerIds }) => {
        const id = uuidv4()
        const all = get().influencers
        const picks = (influencerIds || []).map(id => all.find(i => i.influencerId === id)).filter(Boolean)
        const influencerCampaigns = picks.map(p => ({
          influencerCampaignId: uuidv4(),
          campaignId: id,
          influencerId: p.influencerId,
          influencer: p,
          status: 'Brief Sent',
          contentPipeline: [],
          performanceMetrics: {}
        }))
        const campaign = {
          campaignId: id,
          campaignName,
          brief,
          startDate,
          endDate,
          status: 'Active',
          budget: Number(budget) || 0,
          influencerCampaigns
        }
        set(state => ({ campaigns: [campaign, ...state.campaigns] }))
      },

      updateInfluencerCampaign: (campaignId, influencerCampaignId, changes) => {
        set(state => ({
          campaigns: state.campaigns.map(c => {
            if (c.campaignId !== campaignId) return c
            return {
              ...c,
              influencerCampaigns: c.influencerCampaigns.map(ic => ic.influencerCampaignId === influencerCampaignId ? { ...ic, ...changes, performanceMetrics: { ...(ic.performanceMetrics || {}), ...(changes.performanceMetrics || {}) } } : ic)
            }
          })
        }))
      }
    }), {
      name: 'influencerhub-store'
    }))
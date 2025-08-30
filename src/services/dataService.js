    import { supabase } from './supabaseClient.js'
    import { useAppStore } from '../store/useAppStore.js'

    const LS_KEY = 'influencerhub-seeded'

    export function loadSeedDataIfEmpty() {
      const seeded = localStorage.getItem(LS_KEY)
      if (!seeded) {
        // Store already initialized with sample influencers via Zustand persist
        localStorage.setItem(LS_KEY, '1')
      }
    }

    // Optional Supabase helpers (no-op if not configured)
    export async function saveCampaignToSupabase(campaign) {
      if (!supabase) return
      try {
        await supabase.from('Campaign').insert({
          campaignId: campaign.campaignId,
          campaignName: campaign.campaignName,
          brief: campaign.brief,
          startDate: campaign.startDate,
          endDate: campaign.endDate,
          status: campaign.status,
          budget: campaign.budget
        })
      } catch (e) {
        console.warn('Supabase insert failed', e.message)
      }
    }
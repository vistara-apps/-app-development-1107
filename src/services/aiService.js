    import OpenAI from 'openai'

    const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_OPENAI_API_KEY || ''
    const openai = apiKey ? new OpenAI({
      apiKey,
      baseURL: "https://openrouter.ai/api/v1",
      dangerouslyAllowBrowser: true,
    }) : null

    function localScore({ industry, targetAudience, goals, influencers }) {
      const ind = (industry || '').toLowerCase()
      return influencers
        .map(i => {
          const nicheScore = i.niche.toLowerCase().includes(ind) ? 40 : 0
          const engScore = Math.min(40, i.engagementRate * 4)
          const provScore = Math.min(20, (i.provenanceScore / 5))
          return { id: i.influencerId, score: nicheScore + engScore + provScore }
        })
        .sort((a,b) => b.score - a.score)
        .slice(0, 6)
        .map(x => x.id)
    }

    export async function recommendInfluencers({ company, industry, targetAudience, goals, influencers }) {
      if (!openai) return localScore({ industry, targetAudience, goals, influencers })

      const sys = `You are an assistant that selects the best micro-influencers for a brand.
Return ONLY a compact JSON object with property "ids" which is an array of influencerId strings from the provided list. Choose 3-6 IDs that best match.`
      const user = `Company: ${company}
Industry: ${industry}
Target audience: ${targetAudience}
Goals: ${goals}
Influencers (JSON array): ${JSON.stringify(influencers.map(i => ({
        influencerId: i.influencerId,
        niche: i.niche,
        followerCount: i.followerCount,
        engagementRate: i.engagementRate,
        audienceDemographics: i.audienceDemographics,
        provenanceScore: i.provenanceScore
      })))}`

      try {
        const res = await openai.chat.completions.create({
          model: "google/gemini-2.0-flash-001",
          messages: [
            { role: 'system', content: sys },
            { role: 'user', content: user }
          ],
          temperature: 0.2,
          max_tokens: 300
        })
        const text = res.choices?.[0]?.message?.content || '{}'
        const parsed = JSON.parse(safeExtractJson(text))
        const ids = Array.isArray(parsed.ids) ? parsed.ids : []
        if (ids.length) return ids
        return localScore({ industry, targetAudience, goals, influencers })
      } catch (e) {
        console.warn('AI recommend failed, using local score', e.message)
        return localScore({ industry, targetAudience, goals, influencers })
      }
    }

    function safeExtractJson(s) {
      try {
        const start = s.indexOf('{')
        const end = s.lastIndexOf('}')
        return s.slice(start, end + 1)
      } catch { return '{}' }
    }
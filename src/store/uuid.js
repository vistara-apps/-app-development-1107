    // Lightweight uuid v4 replacement to avoid extra deps
    export function v4() {
      if (crypto && crypto.randomUUID) return crypto.randomUUID()
      // Fallback
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8)
        return v.toString(16)
      })
    }
    export { v4 as uuidv4 }
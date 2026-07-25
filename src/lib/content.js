import { doc, onSnapshot } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { db } from './firebase'
import { websiteId } from './site'

const websiteRef = doc(db, 'websites', websiteId)

// Live read-only view of this deployment's `websites/{websiteId}` doc.
// `config` is stored as a JSON string, so it's parsed before being handed back.
export function useWebsiteConfig() {
  const [config, setConfig] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const unsubscribe = onSnapshot(
      websiteRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          setConfig(null)
          setLoading(false)
          return
        }
        try {
          setConfig(JSON.parse(snapshot.data().config))
          setError(null)
        } catch {
          setError(new Error('Trường config không phải JSON hợp lệ.'))
        }
        setLoading(false)
      },
      (err) => {
        setError(err)
        setLoading(false)
      },
    )
    return unsubscribe
  }, [])

  return { config, loading, error }
}

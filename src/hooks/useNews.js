import { useState, useEffect, useCallback } from 'react'
import { fetchSpaceNews } from '../services/newsService'

export function useNews(limit = 12) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [search, setSearch]     = useState('')
  const [page, setPage]         = useState(0)

  const load = useCallback(async (query = '', offset = 0) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchSpaceNews(limit, offset, query)
      setArticles(data)
    } catch (e) {
      setError('Failed to fetch space news')
    } finally {
      setLoading(false)
    }
  }, [limit])

  useEffect(() => { load(search, page * limit) }, [search, page])

  return { articles, loading, error, search, setSearch, page, setPage }
}

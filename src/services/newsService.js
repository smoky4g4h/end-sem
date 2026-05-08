import axios from 'axios'

const BASE = import.meta.env.VITE_SPACE_NEWS_API || 'https://api.spaceflightnewsapi.net/v4/articles'

export async function fetchSpaceNews(limit = 12, offset = 0, search = '') {
  const params = { limit, offset }
  if (search) params.search = search
  const { data } = await axios.get(BASE, { params })
  return data.results || data
}

import { motion } from 'framer-motion'
import { ExternalLink, Clock } from 'lucide-react'
import { useNews } from '../hooks/useNews'
import { SectionHeader } from '../components/ui/SectionHeader'
import { SearchBar } from '../components/ui/SearchBar'
import { NewsCardSkeleton } from '../components/ui/Loader'
import { ErrorState } from '../components/ui/ErrorState'
import { Button } from '../components/ui/Button'
import { timeAgo, truncate } from '../utils/helpers'
import { useState, useEffect, useRef } from 'react'

function NewsCard({ article, index }) {
  return (
    <motion.a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="glass p-0 overflow-hidden flex flex-col group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(139,92,246,0.15)' }}
    >
      {article.image_url && (
        <div className="relative overflow-hidden h-40">
          <img
            src={article.image_url}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => { e.target.style.display = 'none' }}
          />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(2,8,23,0.8), transparent)' }} />
        </div>
      )}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(139,92,246,0.15)', color: '#a78bfa' }}>
            {article.news_site || 'Space'}
          </span>
        </div>
        <h3 className="font-semibold text-slate-100 text-sm leading-snug flex-1 mb-2 group-hover:text-cyan-300 transition-colors">
          {truncate(article.title, 90)}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed mb-3">
          {truncate(article.summary, 100)}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1 text-slate-600 text-xs">
            <Clock size={11} />
            <span>{timeAgo(article.published_at)}</span>
          </div>
          <ExternalLink size={12} className="text-slate-600 group-hover:text-cyan-400 transition-colors" />
        </div>
      </div>
    </motion.a>
  )
}

export default function NewsDashboard() {
  const { articles, loading, error, search, setSearch, page, setPage } = useNews(12)
  const [input, setInput] = useState('')
  const debounceRef = useRef(null)

  useEffect(() => {
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => setSearch(input), 500)
    return () => clearTimeout(debounceRef.current)
  }, [input])

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <SectionHeader
        title="Space News"
        subtitle="Powered by Spaceflight News API · No key required"
        action={
          <SearchBar
            value={input}
            onChange={setInput}
            placeholder="Search articles…"
            className="w-52"
          />
        }
      />

      {error ? (
        <ErrorState message={error} onRetry={() => setSearch(search)} />
      ) : loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 12 }).map((_, i) => <NewsCardSkeleton key={i} />)}
        </div>
      ) : articles.length === 0 ? (
        <div className="text-center py-20 text-slate-500">No articles found for "{search}"</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {articles.map((a, i) => <NewsCard key={a.id} article={a} index={i} />)}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <Button variant="ghost" size="sm" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>
              ← Prev
            </Button>
            <span className="text-sm text-slate-500">Page {page + 1}</span>
            <Button variant="ghost" size="sm" onClick={() => setPage((p) => p + 1)}>
              Next →
            </Button>
          </div>
        </>
      )}
    </motion.div>
  )
}

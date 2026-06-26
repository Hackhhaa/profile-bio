'use client'

import { Button } from '@/components/ui/button'
import { History, X } from 'lucide-react'

interface RecentSearchesProps {
  searches: string[]
  onSearch: (username: string) => void
  onClear: () => void
}

export function RecentSearches({ searches, onSearch, onClear }: RecentSearchesProps) {
  if (searches.length === 0) return null

  return (
    <div className="w-full max-w-3xl mx-auto mt-10">
      <div className="bg-gradient-to-br from-secondary via-secondary/50 to-secondary/30 border-2 border-primary/30 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-xl shadow-primary/10 hover:shadow-primary/20 transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <History className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-foreground">Recent Searches</h3>
              <p className="text-xs text-muted-foreground">Quick access to your searches</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="h-9 gap-2 text-sm hover:bg-primary/10 hover:text-primary font-semibold transition-all"
          >
            <X className="w-4 h-4" />
            Clear All
          </Button>
        </div>
        <div className="flex flex-wrap gap-3">
          {searches.map((search, index) => (
            <Button
              key={index}
              variant="secondary"
              size="sm"
              onClick={() => onSearch(search)}
              className="bg-gradient-to-r from-primary/20 to-primary/10 hover:from-primary/40 hover:to-primary/20 text-foreground border-2 border-primary/30 hover:border-primary/50 rounded-lg font-semibold py-5 px-6 transition-all duration-300 shadow-md shadow-primary/10"
            >
              {search}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}

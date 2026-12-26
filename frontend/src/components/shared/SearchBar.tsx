import { useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export interface SearchBarProps {
  query: string
  searchType: 'website' | 'email'
  onQueryChange: (query: string) => void
  onSearchTypeChange: (searchType: 'website' | 'email') => void
}

export default function SearchBar({ query, searchType, onQueryChange, onSearchTypeChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // Keyboard shortcut: Ctrl/Cmd + K to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="flex items-center gap-2 w-full">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          ref={inputRef}
          type="text"
          placeholder={`Search by ${searchType}... (Ctrl+K)`}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="pl-10 pr-10"
          aria-label="Search entries"
        />
        {query && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onQueryChange('')}
            aria-label="Clear search"
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Search Type Selector */}
      <Select value={searchType} onValueChange={(value: 'website' | 'email') => onSearchTypeChange(value)}>
        <SelectTrigger className="w-28 sm:w-[140px]" aria-label="Search by">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="website">Website</SelectItem>
          <SelectItem value="email">Email</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

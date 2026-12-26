import { Copy, Edit, ExternalLink, Eye, Trash2 } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { Button } from '@/components/ui/button'
import type { PasswordEntry } from '@/types'

interface EntryCardsProps {
  entries: PasswordEntry[]
  className?: string
  onCopyUsername: (username: string) => void
  onReveal: (entryId: string) => void
  onEdit: (entry: PasswordEntry) => void
  onDelete: (entry: PasswordEntry) => void
}

/** Entry list for spaces too narrow for the table */
export default function EntryCards({
  entries,
  className,
  onCopyUsername,
  onReveal,
  onEdit,
  onDelete,
}: EntryCardsProps) {
  return (
    <ul className={className}>
      {entries.map((entry) => (
        <li key={entry.entry_id} className="p-4 border-b last:border-b-0">
          <div className="font-medium break-words">{entry.website_name}</div>
          {entry.website_url ? (
            <a
              href={entry.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-800"
            >
              <span className="truncate">{entry.website_url}</span>
              <ExternalLink className="h-3 w-3 flex-shrink-0" />
            </a>
          ) : (
            <span className="text-sm text-gray-500">No URL</span>
          )}

          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="min-w-0 break-all text-sm">{entry.login_email_or_username}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11 shrink-0"
              onClick={() => onCopyUsername(entry.login_email_or_username)}
              aria-label={`Copy username for ${entry.website_name}`}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-gray-600">
              Modified {formatDistanceToNow(new Date(entry.updated_at), { addSuffix: true })}
            </span>
            <div className="flex shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11"
                onClick={() => onReveal(entry.entry_id)}
                title="Reveal password"
                aria-label={`Reveal password for ${entry.website_name}`}
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11"
                onClick={() => onEdit(entry)}
                title="Edit entry"
                aria-label={`Edit entry for ${entry.website_name}`}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11 text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={() => onDelete(entry)}
                title="Delete entry"
                aria-label={`Delete entry for ${entry.website_name}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

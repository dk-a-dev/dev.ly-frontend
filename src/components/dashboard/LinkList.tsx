'use client';

import { toast } from 'react-hot-toast';
import { Trash2, Copy, ExternalLink, LinkIcon, BarChart2 } from 'lucide-react';
import Link from 'next/link';
import { urlService } from '@/services/urlService';
import { SHORT_LINK_BASE_URL } from '@/lib/config';
import Sparkline from '@/components/common/Sparkline';

interface Url {
  id: number;
  original_url: string;
  short_code: string;
  visit_count: number;
  created_at: string;
}

interface LinkListProps {
  urls: Url[];
  loading: boolean;
  onRefresh: () => void;
  sparklineData?: Record<number, { date: string; count: number }[]>;
}

export default function LinkList({ urls, loading, onRefresh, sparklineData = {} }: LinkListProps) {

  const deleteUrl = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    try {
      await urlService.deleteUrl(id);
      toast.success('URL deleted');
      onRefresh();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const copyToClipboard = (shortCode: string) => {
    const url = `${SHORT_LINK_BASE_URL}/${shortCode}`;
    navigator.clipboard.writeText(url);
    toast.success('Copied to clipboard!');
  };

  if (loading && !urls.length) {
      return <div className="p-8 text-center text-theme-secondary">Loading links...</div>;
  }

  return (
    <div className="bg-theme-background shadow-sm rounded-xl border border-theme-bubble2 overflow-hidden transition-colors duration-300">
      <ul role="list" className="divide-y divide-theme-bubble2">
        {urls.length === 0 && !loading && (
          <li className="px-6 py-12 text-center text-theme-secondary flex flex-col items-center gap-2">
            <LinkIcon className="h-10 w-10 text-theme-bubble3" />
            <span className="text-lg font-medium">No links yet</span>
            <span className="text-sm">Create your first shortened link above to get started.</span>
          </li>
        )}
        {urls.map((url) => (
          <li key={url.id} className="px-6 py-5 hover:bg-theme-bubble1/50 transition-colors group">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <a 
                    href={`${SHORT_LINK_BASE_URL}/${url.short_code}`} 
                    target="_blank" 
                    className="text-theme-primary font-bold text-lg hover:text-theme-accent hover:underline flex items-center gap-1.5 transition-colors"
                  >
                    /{url.short_code}
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-theme-bubble1 text-theme-secondary border border-theme-bubble2">
                    {new Date(url.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center text-sm text-theme-secondary truncate" title={url.original_url}>
                  <span className="truncate max-w-xl opacity-80">{url.original_url}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                {/* Sparkline + Click Count */}
                <div className="hidden sm:flex items-center gap-3">
                  <Sparkline data={sparklineData[url.id] || []} />
                  <div className="flex flex-col items-end text-right">
                    <span className="text-theme-foreground font-bold text-lg">{url.visit_count}</span>
                    <span className="text-xs text-theme-secondary uppercase tracking-wider font-medium">Clicks</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-l pl-6 border-theme-bubble2">
                  <Link
                    href={`/dashboard/links/${url.id}`}
                    className="p-2 text-theme-secondary hover:text-theme-accent hover:bg-theme-bubble1 rounded-lg transition-all"
                    title="View Analytics"
                  >
                    <BarChart2 size={18} />
                  </Link>
                  <button 
                    onClick={() => copyToClipboard(url.short_code)}
                    className="p-2 text-theme-secondary hover:text-theme-primary hover:bg-theme-bubble1 rounded-lg transition-all"
                    title="Copy Short Link"
                  >
                    <Copy size={18} />
                  </button>
                  <button
                    onClick={() => deleteUrl(url.id)}
                    className="p-2 text-theme-secondary hover:text-red-500 hover:bg-theme-bubble1 rounded-lg transition-all"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

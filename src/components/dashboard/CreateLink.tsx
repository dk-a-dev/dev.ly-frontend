'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { urlService } from '@/services/urlService';
import { toast } from 'react-hot-toast';
import { Plus } from 'lucide-react';

interface CreateLinkProps {
  onUrlCreated: () => void;
}

export default function CreateLink({ onUrlCreated }: CreateLinkProps) {
  const { register, handleSubmit, reset } = useForm();
  const [creating, setCreating] = useState(false);

  const createUrl = async (data: any) => {
    setCreating(true);
    try {
      await urlService.shortenUrl({
        originalUrl: data.originalUrl,
        customAlias: data.customAlias || undefined,
      });
      toast.success('URL shortened!');
      reset();
      onUrlCreated();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to shorten URL');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="bg-theme-background p-6 rounded-xl shadow-sm border border-theme-bubble2 transition-colors duration-300">
      <h2 className="text-lg font-semibold mb-4 text-theme-foreground">Create New Link</h2>
      <form onSubmit={handleSubmit(createUrl)} className="flex flex-col md:flex-row gap-4 md:items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-theme-secondary mb-1">Destination URL</label>
          <input
            {...register('originalUrl', { required: true })}
            type="url"
            placeholder="https://example.com/very/long/url"
            className="block w-full rounded-lg border-0 bg-theme-bubble1 py-2.5 text-theme-foreground ring-1 ring-inset ring-theme-bubble3 placeholder:text-theme-secondary focus:ring-2 focus:ring-inset focus:ring-theme-primary sm:text-sm sm:leading-6 px-3 shadow-sm outline-none transition-all"
          />
        </div>
        <div className="w-full md:w-48">
          <label className="block text-sm font-medium text-theme-secondary mb-1">Custom Alias (Optional)</label>
          <input
            {...register('customAlias')}
            type="text"
            placeholder="my-link"
            className="block w-full rounded-lg border-0 bg-theme-bubble1 py-2.5 text-theme-foreground ring-1 ring-inset ring-theme-bubble3 placeholder:text-theme-secondary focus:ring-2 focus:ring-inset focus:ring-theme-primary sm:text-sm sm:leading-6 px-3 shadow-sm outline-none transition-all"
          />
        </div>
        <button
          type="submit"
          disabled={creating}
          className="w-full md:w-auto inline-flex items-center justify-center rounded-lg bg-theme-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-theme-primary focus:ring-offset-2 disabled:opacity-50 transition-all active:scale-[0.98]"
        >
          {creating ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Shortening...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Plus size={16} />
              Shorten
            </span>
          )}
        </button>
      </form>
    </div>
  );
}

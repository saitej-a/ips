import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
}

/** Updates document.title and meta[name="description"] on route change. */
export function usePageMeta({ title, description }: PageMetaOptions): void {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);
}

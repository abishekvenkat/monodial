'use client';

import { useDynamicFavicon } from '@/lib/useDynamicFavicon';

export function FaviconUpdater() {
  useDynamicFavicon();
  return null;
}

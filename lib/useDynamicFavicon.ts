'use client';

import { useEffect } from 'react';

export function useDynamicFavicon() {
  useEffect(() => {
    const updateFavicon = () => {
      const hour = new Date().getHours() % 12 || 12; // Convert to 12-hour format

      // Create canvas
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');

      if (!ctx) return;

      // Draw squircle background (rounded square)
      ctx.fillStyle = '#000000';
      ctx.beginPath();

      // Create a squircle using multiple arcs
      const size = 64;
      const radius = size * 0.25; // 25% of size for nice rounded corners

      ctx.moveTo(radius, 0);
      ctx.lineTo(size - radius, 0);
      ctx.quadraticCurveTo(size, 0, size, radius);
      ctx.lineTo(size, size - radius);
      ctx.quadraticCurveTo(size, size, size - radius, size);
      ctx.lineTo(radius, size);
      ctx.quadraticCurveTo(0, size, 0, size - radius);
      ctx.lineTo(0, radius);
      ctx.quadraticCurveTo(0, 0, radius, 0);

      ctx.fill();

      // Draw hour text
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 36px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(hour.toString(), size / 2, size / 2 + 2);

      // Convert canvas to data URL
      const faviconUrl = canvas.toDataURL('image/png');

      // Update or create favicon link element
      let link = document.querySelector("link[rel*='icon']") as HTMLLinkElement;

      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }

      link.href = faviconUrl;
    };

    // Update immediately
    updateFavicon();

    // Update every minute
    const interval = setInterval(updateFavicon, 60000);

    return () => clearInterval(interval);
  }, []);
}

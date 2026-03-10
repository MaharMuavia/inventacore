'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const ChatWidget = dynamic(() => import('./chat-widget'), {
  ssr: false,
});

const FloatingButtons = dynamic(() => import('./floating-buttons'), {
  ssr: false,
});

export default function DeferredClientWidgets() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setEnabled(true);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <ChatWidget />
      <FloatingButtons />
    </>
  );
}

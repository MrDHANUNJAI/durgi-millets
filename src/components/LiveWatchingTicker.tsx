import React, { useState, useEffect } from 'react';

export const LiveWatchingTicker: React.FC = () => {
  const [viewersCount, setViewersCount] = useState(48);
  const [recentNotification, setRecentNotification] = useState<{
    name: string;
    city: string;
    product: string;
    time: string;
  } | null>({
    name: 'Lakshmi R.',
    city: 'Hyderabad',
    product: 'Sprouted Multi Millet Health Mix (500g)',
    time: '2 mins ago'
  });

  const [showToast, setShowToast] = useState(true);

  // Subtle fluctuation in viewer count (42 - 58) to simulate realistic live active visitors
  useEffect(() => {
    const interval = setInterval(() => {
      setViewersCount(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const next = prev + delta;
        return next >= 38 && next <= 64 ? next : 48;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Periodic recent order notifications
  useEffect(() => {
    const orders = [
      { name: 'Srinivas V.', city: 'Vijayawada', product: 'Barnyard Millet (Udalu)', time: 'Just now' },
      { name: 'Padmaja K.', city: 'Hyderabad', product: 'Sprouted Health Mix (1 KG Pack)', time: '1 min ago' },
      { name: 'Ramesh Reddy', city: 'Warangal', product: 'Durgi Nutri Millet Bar (10 Pcs)', time: '3 mins ago' },
      { name: 'Ananya S.', city: 'Bengaluru', product: 'Foxtail Millet (Korralu)', time: '4 mins ago' },
      { name: 'Venkatesh M.', city: 'Guntur', product: 'Festive Millet Gift Hamper', time: 'Just now' },
      { name: 'Kavitha P.', city: 'Visakhapatnam', product: 'Finger Millet (Ragulu)', time: '2 mins ago' }
    ];

    let index = 0;
    const notificationInterval = setInterval(() => {
      setShowToast(false);
      setTimeout(() => {
        index = (index + 1) % orders.length;
        setRecentNotification(orders[index]);
        setShowToast(true);
      }, 600);
    }, 8000);

    return () => clearInterval(notificationInterval);
  }, []);

  return (
    <>
      {/* Live Active Viewers Pill */}
      <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-950/90 to-stone-900/90 text-amber-100 border border-amber-500/40 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-lg backdrop-blur-md">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <span>
          <strong className="text-emerald-400 font-bold">{viewersCount}</strong> people exploring Durgi Millets right now
        </span>
      </div>

      {/* Floating Recent Purchase Toast (Desktop bottom-left) */}
      {recentNotification && showToast && (
        <div className="hidden md:flex fixed bottom-6 left-6 z-40 bg-white/95 backdrop-blur-md border border-amber-300/80 rounded-2xl p-3.5 shadow-2xl items-center gap-3 max-w-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-700 to-amber-950 text-amber-100 font-serif font-black flex items-center justify-center text-sm flex-shrink-0 shadow-sm">
            DM
          </div>
          <div className="min-w-0 text-xs">
            <p className="text-zinc-500 text-[10px] font-medium">
              Verified Order • {recentNotification.time}
            </p>
            <p className="font-bold text-amber-950 truncate">
              {recentNotification.name} from {recentNotification.city}
            </p>
            <p className="text-amber-800 text-[11px] font-medium truncate">
              Ordered: {recentNotification.product}
            </p>
          </div>
          <button
            onClick={() => setShowToast(false)}
            className="text-zinc-400 hover:text-zinc-700 text-xs font-bold px-1"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
};

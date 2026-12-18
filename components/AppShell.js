'use client';
import { useEffect, useState } from 'react';
import BottomNav from './BottomNav';
import Onboarding from './Onboarding';
import Splash from './Splash';
import TopBar from './TopBar';
import { getStoredTheme, applyTheme, setStoredTheme } from '../lib/theme';

export default function AppShell({ children }) {
  const [phase, setPhase] = useState('splash'); // splash -> onboarding -> app

  useEffect(() => {
    const query=new URLSearchParams(location.search);
    const embedded=window.parent!==window&&query.get('mylife')==='1';
    const initial=query.get('theme');
    if(embedded&&['dark','light'].includes(initial))setStoredTheme(initial);else applyTheme(getStoredTheme());
    const receive=e=>{if(e.origin==='https://my-life-orcin-five.vercel.app'&&e.source===window.parent&&e.data?.type==='MY_LIFE_THEME'&&['light','dark'].includes(e.data.theme))setStoredTheme(e.data.theme)};
    window.addEventListener('message',receive);
    if(embedded){document.documentElement.dataset.embedded='true';if(query.get('skipIntro')==='1')setPhase(localStorage.getItem('kleiderschrank_onboarding_done')==='1'?'app':'onboarding')}
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    return ()=>window.removeEventListener('message',receive);
  }, []);

  function handleSplashDone() {
    const done = localStorage.getItem('kleiderschrank_onboarding_done') === '1';
    setPhase(done ? 'app' : 'onboarding');
  }

  if (phase === 'splash') {
    return <Splash onDone={handleSplashDone} />;
  }

  if (phase === 'onboarding') {
    return <Onboarding onComplete={() => setPhase('app')} />;
  }

  return (
    <div className="app-frame">
      <TopBar />
      <div className="app-scroll">
        <main className="container fade-in">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}

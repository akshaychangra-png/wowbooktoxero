'use client';

import { useEffect, useRef, useState } from 'react';

export function MigrationTabs({ tabs }) {
  const [active, setActive] = useState(0);
  function handleKeys(event, index) {
    const targets = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
    const next = targets[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    setActive(next);
    event.currentTarget.parentElement.querySelectorAll('button')[next].focus();
  }
  return <div className="migration-tabs">
    <div role="tablist" aria-label="Migration details" className="tab-list">
      {tabs.map(([label], index) => <button key={label} id={'migration-tab-' + index} type="button" role="tab" aria-controls={'migration-panel-' + index} aria-selected={active === index} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => handleKeys(event, index)}>{label}</button>)}
    </div>
    {tabs.map(([label, content], index) => <section key={label} role="tabpanel" tabIndex={0} id={'migration-panel-' + index} aria-labelledby={'migration-tab-' + index} hidden={active !== index} className="tab-content">{content}</section>)}
  </div>;
}

export function VideoStory({ title, description, file }) {
  const videoRef = useRef(null);
  useEffect(() => {
    const video = videoRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    let attempted = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        video.pause();
      } else if (!attempted) {
        attempted = true;
        video.muted = true;
        video.play().catch(() => {});
      }
    }, { threshold: .55 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return <article className="video-story">
    <div className="video-story-copy"><h3>{title}</h3><p>{description}</p></div>
    <div className={'video-stage video-stage-' + file}>
      <video ref={videoRef} aria-label={title} controls playsInline muted preload="none" poster={'/' + file + '-poster.jpg'} src={'/' + file + '.mp4'} />
    </div>
  </article>;
}

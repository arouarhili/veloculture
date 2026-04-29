import { useEffect, useRef } from 'react';

/**
 * CustomCursor — green animated cursor
 * Usage: add <CustomCursor /> once inside App.tsx (or main.tsx), anywhere at the top level.
 */
export default function CustomCursor() {
  const dotRef   = useRef<HTMLDivElement>(null);
  const ringRef  = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot   = dotRef.current!;
    const ring  = ringRef.current!;
    const trail = trailRef.current!;

    let mouseX = window.innerWidth  / 2;
    let mouseY = window.innerHeight / 2;

    // move cursors
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      dot.style.left  = mouseX + 'px';
      dot.style.top   = mouseY + 'px';
      ring.style.left = mouseX + 'px';
      ring.style.top  = mouseY + 'px';

      // trail follows with a small delay (handled by CSS transition)
      trail.style.left = mouseX + 'px';
      trail.style.top  = mouseY + 'px';
    };

    // hover on interactive elements
    const SELECTORS = 'a, button, [role="button"], input, textarea, select, label, [tabindex]';

    const onEnter = () => {
      dot.classList.add('hovering');
      ring.classList.add('hovering');
    };
    const onLeave = () => {
      dot.classList.remove('hovering');
      ring.classList.remove('hovering');
    };

    const attachHover = () => {
      document.querySelectorAll<HTMLElement>(SELECTORS).forEach(el => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };
    attachHover();

    // re-attach when DOM changes (React re-renders add new buttons)
    const observer = new MutationObserver(attachHover);
    observer.observe(document.body, { childList: true, subtree: true });

    // click — shrink + sparkle burst
    const onClick = (e: MouseEvent) => {
      dot.classList.add('clicking');
      ring.classList.add('clicking');
      setTimeout(() => {
        dot.classList.remove('clicking');
        ring.classList.remove('clicking');
      }, 180);

      // spawn 6 sparkle particles
      const COLORS = ['#2ec060','#1db954','#6ee7a0','#a7f3cc','#ffffff'];
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const dist  = 22 + Math.random() * 18;
        const sx    = Math.cos(angle) * dist + 'px';
        const sy    = Math.sin(angle) * dist + 'px';

        const s = document.createElement('div');
        s.className = 'cursor-sparkle';
        s.style.cssText = `
          left: ${e.clientX}px;
          top:  ${e.clientY}px;
          background: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
          --sx: ${sx};
          --sy: ${sy};
          width:  ${4 + Math.random() * 5}px;
          height: ${4 + Math.random() * 5}px;
        `;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 600);
      }
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('click',     onClick);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('click',     onClick);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef}   className="cursor-dot"   aria-hidden />
      <div ref={ringRef}  className="cursor-ring"  aria-hidden />
      <div ref={trailRef} className="cursor-trail" aria-hidden />
    </>
  );
}
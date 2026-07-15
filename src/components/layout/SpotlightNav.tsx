import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./SpotlightNav.css";

type NavigationItem = { id: string; label: "Apply Leave" | "Leave Balance" | "Leave History" | "Leave Cancellation" };

const navigationItems: readonly NavigationItem[] = [
  { id: "apply-leave", label: "Apply Leave" },
  { id: "leave-balance", label: "Leave Balance" },
  { id: "leave-history", label: "Leave History" },
  { id: "leave-cancellation", label: "Leave Cancellation" },
];

const NavigationIcon = ({ item }: { item: NavigationItem["label"] }) => {
  if (item === "Apply Leave") return <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /><path d="M19 3.5 20.5 5 19 6.5" /></svg>;
  if (item === "Leave Balance") return <svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.8" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.8" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.8" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.8" /></svg>;
  if (item === "Leave History") return <svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.65L4 8.65" /><path d="M4 4v4.65h4.65M12 7v5l3.2 2" /></svg>;
  return <svg viewBox="0 0 24 24"><path d="M4 8h8M17 8h3" /><circle cx="14.4" cy="8" r="2.2" /><path d="M4 16h3M12 16h8" /><circle cx="9.6" cy="16" r="2.2" /></svg>;
};

interface SpotlightNavProps {
  activeId: string;
  onSelect: (id: string) => void;
}

/** Glass navigation rail with an animated active indicator and keyboard support. */
const SpotlightNav = ({ activeId, onSelect }: SpotlightNavProps) => {
  const railRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const spotlightRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const interactingRef = useRef(false);
  const activeIndex = Math.max(0, navigationItems.findIndex((item) => item.id === activeId));
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [isReady, setIsReady] = useState(false);
  const shownIndex = previewIndex ?? activeIndex;

  const positionIndicator = (index: number) => {
    const rail = railRef.current;
    const link = linkRefs.current[index];
    const pill = pillRef.current;
    const spotlight = spotlightRef.current;
    if (!rail || !link || !pill || !spotlight) return;
    const railBounds = rail.getBoundingClientRect();
    const linkBounds = link.getBoundingClientRect();
    const position = linkBounds.left - railBounds.left;
    pill.style.width = `${linkBounds.width}px`;
    pill.style.transform = `translateX(${position}px)`;
    spotlight.style.transform = `translateX(${position + linkBounds.width / 2}px) translateX(-50%)`;
    setIsReady(true);
  };

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => positionIndicator(shownIndex));
    const resizeObserver = new ResizeObserver(() => positionIndicator(shownIndex));
    if (railRef.current) resizeObserver.observe(railRef.current);
    return () => { cancelAnimationFrame(frame); resizeObserver.disconnect(); };
  }, [shownIndex]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frameId = 0;
    let lastChange = performance.now();
    const animate = (now: number) => {
      if (interactingRef.current) lastChange = now;
      else if (now - lastChange >= 2400) {
        lastChange = now;
        const nextIndex = (activeIndex + 1) % navigationItems.length;
        onSelect(navigationItems[nextIndex].id);
      }
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [activeIndex, onSelect]);

  const activate = (index: number, moveFocus = false) => {
    setPreviewIndex(null);
    onSelect(navigationItems[index].id);
    if (moveFocus) linkRefs.current[index]?.focus();
  };

  return (
    <nav className={`spotlight-nav${isReady ? " is-ready" : ""}`} aria-label="Leave management">
      <div className="spotlight-bar">
        <div ref={railRef} className="spotlight-rail" onPointerLeave={() => { interactingRef.current = false; setPreviewIndex(null); }}>
          <span ref={spotlightRef} className="spotlight-glow" aria-hidden="true" />
          <span ref={pillRef} className="spotlight-pill" aria-hidden="true" />
          <div className="spotlight-list" role="tablist" aria-label="Leave sections">
            {navigationItems.map((item, index) => (
              <button
                key={item.id}
                ref={(element) => { linkRefs.current[index] = element; }}
                type="button"
                className="spotlight-link"
                role="tab"
                aria-selected={activeId === item.id}
                tabIndex={activeId === item.id ? 0 : -1}
                onPointerEnter={() => { interactingRef.current = true; setPreviewIndex(index); }}
                onFocus={() => { interactingRef.current = true; setPreviewIndex(index); }}
                onClick={() => activate(index)}
                onKeyDown={(event) => {
                  const keyMap: Record<string, number> = { ArrowRight: (index + 1) % navigationItems.length, ArrowDown: (index + 1) % navigationItems.length, ArrowLeft: (index - 1 + navigationItems.length) % navigationItems.length, ArrowUp: (index - 1 + navigationItems.length) % navigationItems.length, Home: 0, End: navigationItems.length - 1 };
                  const nextIndex = keyMap[event.key];
                  if (nextIndex === undefined) return;
                  event.preventDefault();
                  activate(nextIndex, true);
                }}
              >
                <span className="spotlight-icon" aria-hidden="true"><NavigationIcon item={item.label} /></span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SpotlightNav;

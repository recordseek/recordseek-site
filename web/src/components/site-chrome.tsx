import { Link } from '@tanstack/react-router';
import { useEffect, useRef, useState, type DragEvent, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ArrowUpRight, Bookmark, ChevronDown, Menu, Pin, Puzzle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { bookmarkletHref } from '@/lib/bookmarklet';
import { track } from '@/lib/analytics';
import markImage from '@/assets/recordseek-mark.png';
import markWhiteImage from '@/assets/recordseek-mark-white.svg';

export function Brand() {
  return <Link className="brand" to="/" aria-label="RecordSeek home"><span className="brand-mark"><img src={markImage} alt="" width={35} height={35} /></span><span className="brand-name">record<span>seek</span></span></Link>;
}

// React strips javascript: hrefs on render, so the real bookmarklet URL is
// applied after mount — the anchor stays draggable/clickable like on the original site.
// data-bookmarklet marks every bookmarklet link for analytics.
export function BookmarkletLink({ className, children }: { className?: string; children: ReactNode }) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => { linkRef.current?.setAttribute('href', bookmarkletHref); }, []);
  // Drag a picture of the button itself, not the browser's default link-text box.
  const draggedAt = useRef(0);
  const onDragStart = (event: DragEvent<HTMLAnchorElement>) => {
    draggedAt.current = Date.now();
    const rect = event.currentTarget.getBoundingClientRect();
    event.dataTransfer.setDragImage(event.currentTarget, event.clientX - rect.left, event.clientY - rect.top);
  };
  // Clicking it here would only capture recordseek.com itself (three clicks for
  // every drag, and a "it won't bookmark" report). The button does its job once
  // it sits in the bookmarks bar, so a click on this site explains the drag.
  const [hint, setHint] = useState(false);
  useEffect(() => {
    if (!hint) return;
    const timer = window.setTimeout(() => setHint(false), 12000);
    return () => window.clearTimeout(timer);
  }, [hint]);
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    // Some browsers send a click after a drop: a drag that just worked needs no hint.
    if (Date.now() - draggedAt.current < 1500) return;
    setHint(true);
  };
  const showBar = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘+Shift+B' : 'Ctrl+Shift+B';
  return <>
    <a ref={linkRef} className={className} data-bookmarklet="" title="Drag me to your bookmarks bar" aria-label="RecordSeek bookmarklet — drag to your bookmarks bar" onDragStart={onDragStart} onDragEnd={() => { draggedAt.current = Date.now(); }} onClick={onClick}>{children}</a>
    {hint && createPortal(
      <div className="bookmarklet-hint" role="status">
        <strong>Drag it, don’t click it.</strong>
        Hold the RecordSeek button and drag it up to your bookmarks bar. No bar? Press {showBar} to show it. Then open a record page and click RecordSeek there.
        <button type="button" aria-label="Dismiss" onClick={() => setHint(false)}>×</button>
      </div>,
      document.body,
    )}
  </>;
}

export function BookmarkletButton() {
  return <Button className="bookmarklet-button" asChild><BookmarkletLink><img src={markWhiteImage} alt="" className="bookmarklet-mark" draggable={false} />RecordSeek</BookmarkletLink></Button>;
}

type NavLink = { label: string; to: string; hash?: string };

// "Browsers" opens a small menu with the three things a browser user may be after: the
// extension, where it went after installing, and the bookmark button for those who can't install.
const browserLinks = [
  { label: 'Get the extension', detail: 'Add RecordSeek to Chrome, Edge, Firefox, Safari and more.', to: '/', hash: 'extensions', icon: Puzzle },
  { label: 'Pin it to your toolbar', detail: 'Installed it but can’t find it? Steps with pictures for each browser.', to: '/pin', icon: Pin },
  { label: 'Use the bookmark button', detail: 'Nothing to install. Works on shared and public computers too.', to: '/bookmarklet', icon: Bookmark },
] as const;

const navBefore: NavLink[] = [{ label: 'How it works', to: '/', hash: 'how-it-works' }];
const navAfter: NavLink[] = [
  { label: 'Mobile', to: '/', hash: 'mobile' },
  { label: 'Tutorials', to: '/tutorials' },
  { label: 'Help', to: '/contact' },
];

function trackPinHelp(to: string, from: string) {
  if (to === '/pin') track('pin_help_clicked', { from });
}

// A button that shows and hides a list of links (not an ARIA menu: these are ordinary links).
// It opens on click only, so it never opens or closes under a drifting mouse.
function BrowsersMenu() {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => { if (!wrap.current?.contains(event.target as Node)) setOpen(false); };
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('pointerdown', onPointerDown); document.removeEventListener('keydown', onKeyDown); };
  }, [open]);
  return <div ref={wrap} className="nav-menu" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button ref={button} type="button" className="nav-menu-button" aria-expanded={open} aria-controls="browsers-menu" onClick={() => setOpen(!open)}>Browsers <ChevronDown aria-hidden="true" /></button>
    <div id="browsers-menu" className="nav-menu-panel" hidden={!open}>
      {browserLinks.map(({ label, detail, to, icon: Icon, ...rest }) => <Link key={label} to={to} {...('hash' in rest ? { hash: rest.hash } : {})} onClick={() => { setOpen(false); trackPinHelp(to, 'nav'); }}><span className="nav-menu-icon"><Icon aria-hidden="true" /></span><strong>{label}</strong><small>{detail}</small></Link>)}
    </div>
  </div>;
}

function NavLinks({ items, onClick }: { items: NavLink[]; onClick?: () => void }) {
  return <>{items.map(item => <Link key={item.label} to={item.to} {...(item.hash ? { hash: item.hash } : {})} onClick={onClick}>{item.label}</Link>)}</>;
}

export function SiteHeader({ onGetClick }: { onGetClick?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const cta = onGetClick
    ? <Button className="header-cta" onClick={onGetClick}>Get RecordSeek <ArrowRight /></Button>
    : <Button className="header-cta" asChild><Link to="/" hash="extensions">Get RecordSeek <ArrowRight /></Link></Button>;
  return <header className="site-header"><div className="container-wide header-inner"><Brand /><nav className="desktop-nav" aria-label="Main navigation"><NavLinks items={navBefore} /><BrowsersMenu /><NavLinks items={navAfter} /></nav>{cta}<Button variant="ghost" size="icon" className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>{menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation"><NavLinks items={navBefore} onClick={closeMenu} />{browserLinks.map(({ label, to, ...rest }) => <Link key={label} to={to} {...('hash' in rest ? { hash: rest.hash } : {})} onClick={() => { closeMenu(); trackPinHelp(to, 'nav_mobile'); }}>{label}</Link>)}<NavLinks items={navAfter} onClick={closeMenu} /></nav>}</header>;
}

export function SiteFooter() {
  return <footer><div className="container-wide"><div className="footer-top"><Brand /><div className="footer-links"><Link to="/about">About RecordSeek</Link><Link to="/contact">Contact & support</Link><Link to="/faq">FAQ</Link><Link to="/tutorials">Video tutorials</Link><Link to="/developers">For developers</Link><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms & conditions</Link><Link to="/eula">EULA</Link></div></div><div className="footer-bottom"><span>© 2012–{new Date().getFullYear()} RecordSeek. Every story matters.</span><span>Made for the discoverer in all of us.</span></div></div></footer>;
}

export function PageShell({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children: ReactNode }) {
  return <>
    <SiteHeader />
    <main>
      <section className="page-hero"><div className="container-wide"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{intro && <p>{intro}</p>}</div></section>
      {children}
    </main>
    <SiteFooter />
  </>;
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer">{children} <ArrowUpRight className="inline size-3" /></a>;
}

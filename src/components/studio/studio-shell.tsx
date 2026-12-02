import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight, Menu, X, MessageCircle, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { studioConfig } from '@/lib/studio-config';
import { whatsappUrl } from '@/lib/project-message';
import { captureAttribution, track } from '@/lib/analytics';

export function Brand() {
 return <Link to="/" className="brand" aria-label={`${studioConfig.name}, início`}><span className="brand-symbol" aria-hidden="true"><i/><i/><i/><i/></span><span className="brand-name">{studioConfig.name.toLowerCase()}<span className="brand-dot">.</span></span><span className="brand-descriptor">estúdio<br/>digital</span></Link>;
}
export function CreateSiteButton({ children = 'Criar meu site', segment, outline = false }: { children?: ReactNode; segment?: string | undefined; outline?: boolean }) {
 return <Button variant={outline ? 'studioOutline' : 'studio'} size="cta" asChild><Link to="/criar-site" search={segment ? { segmento: segment } : {}} onClick={() => track('primary_cta')}>{children}<ArrowUpRight/></Link></Button>;
}
const directMessage = 'Olá! Conheci seu trabalho pelo site e gostaria de conversar sobre um site personalizado para minha empresa.';
export function ContactButton({ children = 'Conversar pelo WhatsApp', compact = false }: { children?: ReactNode; compact?: boolean }) {
 const dialog = useRef<HTMLDialogElement>(null);
 const [copied, setCopied] = useState(false);
 const url = whatsappUrl(studioConfig.whatsapp, directMessage);
 if (url) return <Button variant="studioOutline" size={compact ? 'icon' : 'cta'} asChild><a href={url} target="_blank" rel="noopener noreferrer" aria-label={compact ? 'Conversar pelo WhatsApp' : undefined} onClick={() => track('whatsapp_click')}><MessageCircle/>{!compact && children}</a></Button>;
 return <><Button variant="studioOutline" size="cta" onClick={() => dialog.current?.showModal()}><MessageCircle/>{children}</Button><dialog ref={dialog} className="contact-modal"><div className="flex justify-end"><Button variant="ghost" size="icon" aria-label="Fechar" onClick={() => dialog.current?.close()}><X/></Button></div><h2>Vamos conversar.</h2><p>O contato do estúdio ainda precisa ser configurado. Você pode copiar a mensagem abaixo.</p><textarea readOnly aria-label="Mensagem de contato" value={directMessage}/><Button variant="studio" size="cta" onClick={async () => { try { await navigator.clipboard.writeText(directMessage); setCopied(true); } catch { dialog.current?.querySelector('textarea')?.select(); } }}>{copied ? <Check/> : <Copy/>}{copied ? 'Mensagem copiada' : 'Copiar mensagem'}</Button></dialog></>;
}
const links = [{ to: '/projetos', label: 'Projetos' }, { to: '/beneficios', label: 'Benefícios' }, { to: '/como-funciona', label: 'Como funciona' }, { to: '/perguntas-frequentes', label: 'Perguntas frequentes' }] as const;
export function StudioShell({ children }: { children: ReactNode }) {
 const [menu, setMenu] = useState(false);
 const [floating, setFloating] = useState(false);
 const location = useLocation();
 useEffect(() => {
  captureAttribution(); track('page_view'); setMenu(false);
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(element => { element.classList.add('observed'); observer.observe(element); });
  const onScroll = () => { const hero = document.querySelector('.hero'); setFloating(hero ? hero.getBoundingClientRect().bottom < 72 : window.scrollY > 400); };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
 }, [location.pathname]);
 return <><a href="#conteudo" className="sr-only focus:not-sr-only">Ir para o conteúdo</a><header className="studio-header"><div className="studio-container header-inner"><Brand/><nav aria-label="Navegação principal" className="desktop-nav">{links.map(link => <Link key={link.to} to={link.to}>{link.label}</Link>)}</nav><div className="header-cta"><CreateSiteButton/></div><Button variant="ghost" size="icon" className="mobile-toggle" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</Button></div>{menu && <nav className="mobile-nav" aria-label="Navegação móvel">{links.map(link => <Link key={link.to} to={link.to} onClick={() => setMenu(false)}>{link.label}</Link>)}<CreateSiteButton/></nav>}</header><main id="conteudo">{children}</main><footer className="studio-footer"><div className="studio-container"><div className="footer-top"><div><Brand/><p>Sites feitos para negócios reais.<br/>Personalizados em cada detalhe.</p>{studioConfig.email && <a href={`mailto:${studioConfig.email}`}>{studioConfig.email}</a>}</div><nav className="footer-nav" aria-label="Navegação do rodapé">{links.map(link => <Link key={link.to} to={link.to}>{link.label}</Link>)}{studioConfig.social.instagram && <a href={studioConfig.social.instagram} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={12}/></a>}</nav></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {studioConfig.name} Estúdio Digital. Todos os direitos reservados.</span><Link to="/privacidade">Política de privacidade <ArrowRight size={10} className="inline ml-2"/></Link></div></div></footer>{floating && studioConfig.whatsapp && <div className="floating-contact"><ContactButton compact/></div>}</>;
}

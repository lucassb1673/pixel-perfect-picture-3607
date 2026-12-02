import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { demoImages } from '@/lib/demo-projects';
import { DemoBar, DemoFeedback } from './demo-bar';
export function ArchitectureDemo() {
  const [sent, setSent] = useState(false);
  return <div className="demo-page demo-architecture"><DemoBar segment="Arquitetura e design"/><div className="demo-container">
    <nav className="demo-nav"><strong>átrio.</strong><div className="demo-nav-links"><a href="#projetos">Projetos</a><a href="#contato">Contato</a></div></nav>
    <section className="arch-hero"><div className="arch-hero-heading"><h1>Espaços que acolhem. Arquitetura que fica.</h1><p>Arquitetura e interiores que conectam pessoas, histórias e espaços.</p></div><img src={demoImages.architecture} alt="Interior residencial com madeira, concreto e portas abertas para o jardim" width={1536} height={1024}/></section>
    <section className="demo-section" id="projetos"><span className="demo-kicker">Projetos selecionados</span><h2>Cada espaço conta uma história.</h2><div className="arch-project-grid"><div><img src={demoImages.architecture} alt="Projeto Casa Jardim" loading="lazy" width={1536} height={1024}/><div className="arch-project-caption"><span>Casa Jardim</span><small>Residencial</small></div></div><div><img src={demoImages.architectureDetail} alt="Sala iluminada com sofá, plantas e madeira" loading="lazy" width={1536} height={1024}/><div className="arch-project-caption"><span>Apartamento Luz</span><small>Interiores</small></div></div></div></section>
    <section className="demo-section demo-two-col" id="contato"><div><span className="demo-kicker">Contato</span><h2>Vamos começar pelo essencial.</h2></div><form className="demo-form" onSubmit={e => { e.preventDefault(); setSent(true); }}><label>Nome<input required/></label><label>Tipo de projeto<select><option>Residencial</option><option>Comercial</option><option>Interiores</option></select></label><label>Mensagem<textarea rows={4}/></label><Button variant="studioOutline" size="cta" type="submit">Enviar</Button>{sent && <DemoFeedback>Esta é uma demonstração: nenhuma mensagem foi enviada.</DemoFeedback>}</form></section>
    <footer className="demo-footer"><span>Átrio · empresa fictícia</span><span>Demonstração criada pelo estúdio</span></footer>
  </div></div>;
}

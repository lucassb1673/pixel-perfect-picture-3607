import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { demoImages } from '@/lib/demo-projects';
import { DemoBar, DemoFeedback } from './demo-bar';
const services = [['Corte autoral', '45 min', 'R$ 90'], ['Barba completa', '30 min', 'R$ 65'], ['Corte + barba', '75 min', 'R$ 140']];
const team = [['Rafa', 'Cortes clássicos e degradês'], ['Léo', 'Barba e navalha'], ['Davi', 'Texturas e estilo livre']];
export function BarberDemo() {
  const [sent, setSent] = useState(false);
  return <div className="demo-page demo-barber"><DemoBar segment="Beleza e estética"/>
    <section className="barber-hero"><img src={demoImages.barber} alt="Interior elegante da barbearia Distrito" width={1536} height={1024}/><div className="demo-container barber-hero-copy"><span className="demo-kicker">Mais que um corte. Sua identidade.</span><h1>Seu estilo. Seu Distrito.</h1><p>Tradição, cuidado e uma identidade contemporânea em cada atendimento.</p><Button variant="studio" size="cta" asChild><a href="#agendar">Agendar horário</a></Button></div></section>
    <div className="demo-container">
      <section className="demo-section"><span className="demo-kicker">Serviços</span><h2>O ritual completo.</h2><table className="service-table"><tbody>{services.map(([n, t, p]) => <tr key={n}><td>{n}<br/><small>{t}</small></td><td>{p}</td></tr>)}</tbody></table></section>
      <section className="demo-section"><span className="demo-kicker">Equipe</span><h2>Mãos que conhecem o ofício.</h2><div className="team-grid">{team.map(([n, d], i) => <div className="team-member" key={n}><span>0{i + 1}</span><h3>{n}</h3><p>{d}</p></div>)}</div></section>
      <section className="demo-section demo-two-col" id="agendar"><div><span className="demo-kicker">Agendamento</span><h2>Escolha seu horário.</h2></div><form className="demo-form" onSubmit={e => { e.preventDefault(); setSent(true); }}><label>Serviço<select>{services.map(([n]) => <option key={n}>{n}</option>)}</select></label><label>Profissional<select>{team.map(([n]) => <option key={n}>{n}</option>)}</select></label><label>Data<input type="date" required/></label><Button variant="studio" size="cta" type="submit">Agendar</Button>{sent && <DemoFeedback>Esta é uma demonstração: nenhum horário foi agendado.</DemoFeedback>}</form></section>
      <footer className="demo-footer"><span>Distrito · empresa fictícia</span><span>Demonstração criada pelo estúdio</span></footer>
    </div></div>;
}

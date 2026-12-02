import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { demoImages } from '@/lib/demo-projects';
import { DemoBar, DemoFeedback } from './demo-bar';
const services = [['Corte autoral', '45 min', 'R$ 90'], ['Barba completa', '30 min', 'R$ 65'], ['Corte + barba', '75 min', 'R$ 140']];
const team = [['Rafa', 'Cortes clássicos e degradês'], ['Léo', 'Barba e navalha'], ['Davi', 'Texturas e estilo livre']];
export function BarberDemo() {
  const [sent, setSent] = useState(false);
  return <div className="demo-page demo-barber"><DemoBar segment="Beleza e estética"/>
    <section className="barber-hero"><img src={demoImages.barber} alt="Barbeiro aparando uma barba com tesoura" width={1536} height={1024}/><div className="demo-container barber-hero-copy"><span className="demo-kicker">Mais que um corte. Sua identidade.</span><h1>Seu estilo. Seu Distrito.</h1><p>Tradição, cuidado e uma identidade contemporânea em cada atendimento.</p><Button variant="studio" size="cta" asChild><a href="#agendar">Agendar horário</a></Button></div></section>
    <div className="demo-container">
      <section className="demo-section"><span className="demo-kicker">Serviços</span><h2>O ritual completo.</h2><table className="service-table"><tbody>{services.map(([n, t, p]) => <tr key={n}><td>{n}<br/><small>{t}</small></td><td>{p}</td></tr>)}</tbody></table></section>
      <section className="demo-section barber-craft"><figure><img src={demoImages.barberDetail} alt="Tesoura, pentes e máquinas de corte sobre bancada de madeira" loading="lazy" width={1400} height={933}/></figure><div><span className="demo-kicker">O cuidado está no detalhe</span><h2>Técnica, tempo<br/>e personalidade.</h2><p>Do primeiro acabamento ao último detalhe, um ritual pensado para valorizar seu estilo.</p><div className="craft-values"><span>Corte com identidade</span><span>Acabamento preciso</span><span>Seu momento de cuidado</span></div></div></section>
      <section className="demo-section demo-two-col" id="agendar"><div><span className="demo-kicker">Agendamento</span><h2>Escolha seu horário.</h2></div><form className="demo-form" onSubmit={e => { e.preventDefault(); setSent(true); }}><label>Serviço<select>{services.map(([n]) => <option key={n}>{n}</option>)}</select></label><label>Profissional<select>{team.map(([n]) => <option key={n}>{n}</option>)}</select></label><label>Data<input type="date" required/></label><Button variant="studio" size="cta" type="submit">Agendar</Button>{sent && <DemoFeedback>Esta é uma demonstração: nenhum horário foi agendado.</DemoFeedback>}</form></section>
      <footer className="demo-footer"><span>Distrito · empresa fictícia</span><span>Demonstração criada pelo estúdio</span></footer>
    </div></div>;
}

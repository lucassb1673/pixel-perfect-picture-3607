import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { demoImages } from '@/lib/demo-projects';
import { DemoBar, DemoFeedback } from './demo-bar';
const menu = { Entradas: [['Burrata defumada', 'Tomates confitados, manjericão e azeite da casa', 'R$ 58'], ['Carpaccio de wagyu', 'Alcaparras, parmesão e rúcula selvagem', 'R$ 64']], Principais: [['Ravioli de abóbora', 'Manteiga de sálvia e amêndoas tostadas', 'R$ 82'], ['Polvo grelhado', 'Batatas ao murro e páprica defumada', 'R$ 118']], Sobremesas: [['Tiramisù da casa', 'Mascarpone, café e cacau', 'R$ 38'], ['Pera ao vinho', 'Sorvete de baunilha', 'R$ 36']] } as const;
type Tab = keyof typeof menu;
export function RestaurantDemo() {
  const [tab, setTab] = useState<Tab>('Entradas');
  const [sent, setSent] = useState(false);
  return <div className="demo-page demo-restaurant"><DemoBar segment="Gastronomia"/><div className="demo-container">
    <nav className="demo-nav"><strong className="restaurant-brand">Savorê</strong><div className="demo-nav-links"><a href="#cardapio">Cardápio</a><a href="#reservas">Reservas</a></div></nav>
    <section className="restaurant-hero"><div><span className="demo-kicker">Restaurante contemporâneo</span><h1>O sabor de estar aqui.</h1><p>Cozinha autoral, ingredientes da estação e uma mesa que convida a ficar.</p><Button variant="studioOutline" size="cta" asChild><a href="#reservas">Reservar uma mesa</a></Button></div><img src={demoImages.restaurant} alt="Prato de cozinha contemporânea servido à mesa" width={1536} height={1024}/></section>
    <section className="demo-section restaurant-atmosphere"><div><span className="demo-kicker">O encontro entre sabor e atmosfera</span><h2>Algumas experiências<br/>merecem uma pausa.</h2><p>Uma mesa bem posta, luz acolhedora e o cuidado em cada detalhe. Um convite para aproveitar a conversa e descobrir novos sabores.</p></div><figure><img src={demoImages.restaurantSpace} alt="Salão acolhedor com mesas de madeira e iluminação natural" loading="lazy" width={1400} height={933}/><figcaption>O ambiente faz parte da experiência.</figcaption></figure></section>
    <section className="demo-section" id="cardapio"><span className="demo-kicker">Cardápio</span><h2>À mesa, o tempo é outro.</h2><div className="menu-tabs">{(Object.keys(menu) as Tab[]).map(t => <Button key={t} variant="studioOutline" aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</Button>)}</div><div className="menu-items" key={tab}>{menu[tab].map(([n, d, p]) => <div className="menu-item" key={n}><div><h3>{n}</h3><p>{d}</p></div><span>{p}</span></div>)}</div></section>
    <section className="demo-section demo-two-col" id="reservas"><div><span className="demo-kicker">Reservas</span><h2>Sua mesa espera por você.</h2><p>Terça a domingo, a partir das 19h.</p></div><form className="demo-form" onSubmit={e => { e.preventDefault(); setSent(true); }}><label>Nome<input required/></label><label>Data<input type="date" required/></label><label>Pessoas<select defaultValue="2">{[1,2,3,4,5,6].map(n => <option key={n}>{n}</option>)}</select></label><Button variant="studio" size="cta" type="submit">Solicitar reserva</Button>{sent && <DemoFeedback>Esta é uma demonstração: nenhuma reserva foi feita. Em um site real, o pedido chegaria ao restaurante.</DemoFeedback>}</form></section>
    <footer className="demo-footer"><span>Savorê · empresa fictícia</span><span>Demonstração criada pelo estúdio</span></footer>
  </div></div>;
}

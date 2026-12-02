import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowDown, ArrowLeftRight, Check, ShieldCheck, Clock3, Globe2, MessageCircle, TrendingUp, Fingerprint, Plus, Info, MousePointer2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CreateSiteButton, ContactButton } from './studio-shell';
import { ProjectPreview } from './project-preview';
import { demoImages, demoProjects, type DemoKind } from '@/lib/demo-projects';
import { track } from '@/lib/analytics';
export function Eyebrow({ number, children }: { number?: string; children: React.ReactNode }) { return <div className="eyebrow">{number ? <span className="section-number">{number} /</span> : <span className="eyebrow-mark"/>}{children}</div>; }
const heroScenes = [
 { kind: 'restaurant', name: 'Savorê', label: 'Gastronomia', image: demoImages.restaurantSpace, headline: 'O sabor de estar aqui.', path: '/demo/gastronomia', alt: 'Salão de restaurante com mesas preparadas e iluminação acolhedora' },
 { kind: 'architecture', name: 'Átrio', label: 'Arquitetura', image: demoImages.architecture, headline: 'Espaço para o essencial.', path: '/demo/arquitetura', alt: 'Arquitetura residencial com madeira, concreto e luz natural' },
 { kind: 'barber', name: 'Distrito', label: 'Barbearia', image: demoImages.barber, headline: 'Seu estilo. Sua identidade.', path: '/demo/barbearia', alt: 'Barbeiro trabalhando com tesoura em um atendimento' },
] as const;
export function Hero() {
 const [active, setActive] = useState(0);
 const scene = heroScenes[active] ?? heroScenes[0];
 return <section className="hero hero-editorial">
  <div className="studio-container hero-grid">
   <div className="hero-copy"><Eyebrow>Design com propósito. Presença com personalidade.</Eyebrow>
    <h1>Seu negócio.<br/>Sua essência.<br/><span>Em sua melhor<br/>forma.</span></h1>
    <p className="hero-description">Sites personalizados para transformar o que torna seu negócio único em uma presença digital que dá vontade de conhecer.</p>
    <div className="hero-actions"><CreateSiteButton>Vamos criar seu site</CreateSiteButton><ContactButton>Falar com o estúdio</ContactButton></div>
    <div className="hero-assurance"><ShieldCheck/>Você aprova o projeto antes de pagar.</div>
   </div>
   <div className="hero-art">
    <div className="hero-art-caption"><span>Uma identidade. Uma experiência.</span><span>Feito pela Forma</span></div>
    <Link to={scene.path} className={`hero-scene ${scene.kind}`} aria-label={`Explorar demonstração ${scene.name}`} onClick={() => track('demo_open')}>
     <img key={scene.image} className="hero-scene-photo" src={scene.image} alt={scene.alt} width={1400} height={933} fetchPriority="high"/>
     <div className="hero-scene-copy" key={scene.name}><span>{scene.name}<small>Projeto conceitual</small></span><h2>{scene.headline}</h2><span className="scene-explore">Conhecer a experiência</span></div>
    </Link>
    <div className="hero-scene-controls" aria-label="Escolha uma demonstração">{heroScenes.map((item, i) => <button type="button" key={item.kind} aria-pressed={active === i} onClick={() => setActive(i)}><span className="scene-dot"/>{item.label}</button>)}</div>
    <div className="hero-art-note"><span>Personalizado do primeiro ao último detalhe.</span><span>Explore as demonstrações</span></div>
   </div>
  </div>
  <div className="studio-container hero-bottom"><span>Estratégia · Design · Desenvolvimento</span><span>Seu próximo capítulo começa aqui.</span><a href="#projetos">Explore os projetos</a></div>
 </section>;
}
export function ProjectsSection() {
 return <section className="section" id="projetos"><div className="studio-container"><div className="section-heading reveal"><div><Eyebrow number="01">Possibilidades, não fórmulas</Eyebrow><h2>Imagine o seu<br/><span className="section-title-muted">negócio aqui.</span></h2></div><p className="section-description">Cada empresa possui uma identidade diferente.<br/>Seu site também deveria ter. Explore três possibilidades criadas para inspirar a sua.</p></div><div className="project-list">{demoProjects.map(project => <article key={project.key} className="project-item reveal"><Link to={project.path} className={`project-image ${project.key}`} onClick={() => track('demo_open')} aria-label={`Explorar demonstração ${project.name}`}><ProjectPreview kind={project.key}/></Link><div className="project-info"><div className="project-meta"><span>{project.number} /</span><span>{project.category}</span></div><h3>{project.name}<span className="brand-dot">.</span></h3><p>{project.description}</p><Button variant="studioOutline" size="cta" asChild><Link to={project.path} onClick={() => track('demo_open')}>Explorar demonstração<ArrowUpRight/></Link></Button></div></article>)}</div><p className="project-demo-note"><Info size={13}/>Projetos conceituais. Empresas fictícias, possibilidades reais.</p></div></section>;
}
export function TransformationSection() {
 const [position, setPosition] = useState(50);
 return <section className="section"><div className="studio-container"><div className="section-heading reveal"><div><Eyebrow number="02">A diferença é percebida</Eyebrow><h2>A primeira impressão do seu negócio também acontece online.</h2></div><p className="section-description">Antes mesmo de conversar com você, muitos clientes já estão formando uma opinião sobre sua empresa. Sua presença digital pode transmitir confiança ou fazer com que oportunidades sejam perdidas.</p></div><div className="comparison reveal"><div className="comparison-side comparison-after"><div className="compare-text"><strong>átrio.</strong><h3>Espaços para<br/>viver melhor.</h3><p>Arquitetura que conecta pessoas, histórias e espaços. Conheça uma nova forma de habitar.</p></div><img src={demoImages.architecture} alt="Ambiente moderno e acolhedor do projeto conceitual Átrio" loading="lazy" width={1536} height={1024}/><span className="compare-badge after">Depois</span></div><div className="comparison-side compare-before" style={{ clipPath: `inset(0 ${100-position}% 0 0)` }}><strong>ATRIO ARQUITETURA</strong><div className="old-menu">INÍCIO | SOBRE NÓS | CONTATO</div><h3>Bem-vindo ao nosso site!</h3><p>Projetos de arquitetura e interiores.<br/>Confira nossos serviços e entre em contato.<br/>Seu espaço merece atenção.</p><img src={demoImages.architecture} alt="A mesma sala em uma apresentação desorganizada" loading="lazy" width={1536} height={1024}/><span className="compare-badge">Antes</span></div><div className="compare-handle" style={{ left: `${position}%` }}><span><ArrowLeftRight size={18}/></span></div><input type="range" min="0" max="100" value={position} onChange={event => { setPosition(Number(event.target.value)); track('comparison_interaction'); }} className="compare-input" aria-label="Comparar antes e depois" aria-valuetext={`${position}% da versão anterior visível`}/></div><div className="comparison-caption"><span>Demonstração conceitual · Não representa um cliente real.</span><span>Não se trata apenas de aparência. Trata-se de como o seu negócio é percebido.</span></div></div></section>;
}
const benefits = [
 { icon: Clock3, title: 'Presença contínua', text: 'Seu negócio pode ser encontrado e apresentado mesmo fora do horário comercial.' },
 { icon: Fingerprint, title: 'Credibilidade', text: 'Uma presença digital profissional ajuda a transmitir organização, confiança e seriedade.' },
 { icon: Globe2, title: 'Independência digital', text: 'Tenha um espaço próprio para representar sua marca, sem depender exclusivamente das redes sociais.' },
 { icon: MessageCircle, title: 'Facilidade de contato', text: 'Reúna serviços, informações, produtos e canais de comunicação em um único lugar.' },
 { icon: TrendingUp, title: 'Crescimento', text: 'Uma estrutura que pode evoluir junto com a sua empresa, recebendo novas funcionalidades conforme necessário.' },
];
export function BenefitsSection() {
 return <section className="section"><div className="studio-container"><div className="section-heading reveal"><div><Eyebrow number="03">Construído para permanecer</Eyebrow><h2>Mais do que um site.<br/><span className="section-title-muted">Um ativo digital para o seu negócio.</span></h2></div><p className="section-description">Um site profissional pode representar sua empresa durante anos. Um espaço que permanece seu, desde que seja mantido e atualizado.</p></div><div className="benefits-layout"><div className="digital-asset reveal"><div className="asset-domain"><span>www.suaempresa.com.br</span><Globe2 size={16}/></div><h3>Seu endereço.<br/>Sua identidade.<br/><span className="brand-dot">Seu futuro.</span></h3><div className="asset-status"><i/>Presença que não fecha as portas.</div><div className="asset-footer">Um espaço próprio. Novas possibilidades.</div></div><div>{benefits.map(item => <div className="benefit-feature reveal" key={item.title}><item.icon/><h3>{item.title}</h3><p>{item.text}</p></div>)}</div></div><div className="social-comparison reveal"><div><Eyebrow>Conexão e descoberta</Eyebrow><h3>Suas redes sociais</h3><p>Conteúdo, relacionamento e atenção. O encontro diário com o seu público.</p></div><div><Eyebrow>Identidade e profundidade</Eyebrow><h3>Seu site próprio</h3><p>Informações organizadas, confiança e contato. A sua marca, nos seus termos.</p></div></div><p className="editorial-quote reveal">As redes sociais atraem atenção. Seu site oferece um espaço próprio para transformar essa atenção em oportunidades.</p></div></section>;
}
export function CustomSection() {
 const [style, setStyle] = useState<DemoKind>('architecture');
 return <section className="section"><div className="studio-container"><div className="section-heading reveal"><div><Eyebrow number="04">Feito para ser seu</Eyebrow><h2>Seu negócio não é igual aos outros.<br/><span className="section-title-muted">Seu site também não deveria ser.</span></h2></div></div><div className="style-lab"><div><p className="section-description">Identidade visual, segmento, público, objetivos e funcionalidades. Cada escolha nasce do seu negócio — e transforma a experiência de quem chega até ele.</p><div className="style-options">{([{ key: 'architecture', name: 'Essencial & editorial' },{ key:'restaurant',name:'Acolhedor & elegante' },{ key:'barber',name:'Marcante & contemporâneo' }] as const).map(item => <Button key={item.key} variant="studioOutline" className="style-option" aria-pressed={style===item.key} onClick={() => setStyle(item.key)}>{item.name}<span className="style-swatches" aria-hidden="true"><i/><i/><i/></span></Button>)}</div><p className="project-demo-note"><MousePointer2 size={12}/>Uma identidade. Uma experiência própria.</p></div><div className={`project-image ${style}`}><div key={style} className="style-preview-enter"><ProjectPreview kind={style}/></div></div></div></div></section>;
}
export const processSteps = [
 ['Conhecemos seu negócio','Conversamos para entender sua empresa, seus objetivos e suas necessidades.'],
 ['Definimos o projeto','Combinamos funcionalidades, escopo, prazo, investimento e condições antes de iniciar.'],
 ['Desenvolvemos seu site','Criamos uma experiência digital personalizada para representar sua marca.'],
 ['Você avalia o resultado','Apresentamos o projeto em um ambiente demonstrativo e realizamos os ajustes previstos no escopo.'],
 ['Aprovação, pagamento e publicação','Após sua aprovação, você realiza o pagamento conforme combinado e disponibilizamos a versão definitiva do projeto.'],
];
export function ProcessSection() {
 return <section className="section"><div className="studio-container"><div className="section-heading reveal"><div><Eyebrow number="05">Clareza em cada etapa</Eyebrow><h2>Da ideia ao<br/><span className="section-title-muted">seu novo site.</span></h2></div><p className="section-description">Você acompanha o caminho. Nós cuidamos de transformar o que torna seu negócio único em uma presença digital à altura.</p></div><div className="process-grid">{processSteps.map(([title,text],index) => <article className="process-step reveal" key={title}><span className="step-no">0{index+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}
export function ApprovalSection() {
 return <section className="section approval"><div className="studio-container approval-layout"><div className="reveal"><Eyebrow number="06">Confiança vem antes</Eyebrow><h2>Primeiro você vê.<br/><span>Depois você decide.</span></h2><p>Sabemos que contratar um serviço digital sem conhecer o resultado pode gerar insegurança. Por isso, desenvolvemos seu projeto conforme as condições previamente combinadas e você só paga depois de aprová-lo.</p></div><div className="reveal"><ul className="approval-checklist">{['Sem pagamento antecipado pelo desenvolvimento.','Escopo e investimento definidos antes do início.','Apresentação do projeto antes do pagamento.','Entrega definitiva e publicação após aprovação e pagamento.'].map(text => <li key={text}><Check/>{text}</li>)}</ul><CreateSiteButton>Vamos conversar sobre meu projeto</CreateSiteButton><div className="approval-note">Custos de domínio, hospedagem e serviços externos serão discutidos previamente. Ajustes seguem o escopo acordado.</div></div></div></section>;
}
export const faqItems = [
 ['Preciso pagar antes do desenvolvimento?','Não. O investimento referente ao desenvolvimento será realizado após a aprovação do projeto, conforme as condições previamente combinadas.'],
 ['Quanto custa um site?','O investimento depende da complexidade, das funcionalidades e das necessidades de cada negócio. O orçamento é definido antes do início do desenvolvimento.'],
 ['Existem custos mensais?','Domínio, hospedagem, manutenção e determinados serviços externos podem possuir custos recorrentes. Esses valores serão esclarecidos previamente.'],
 ['Meu site funcionará no celular?','Sim. Os projetos são desenvolvidos considerando diferentes tamanhos de tela, incluindo smartphones, tablets e computadores.'],
 ['Posso solicitar alterações?','Sim. As condições e os ajustes incluídos serão definidos no escopo inicial de cada projeto.'],
 ['Quanto tempo leva para desenvolver um site?','O prazo depende da complexidade do projeto e será combinado antes do início do desenvolvimento.'],
 ['Já tenho um site. Posso modernizá-lo?','Sim. Também desenvolvemos propostas de reformulação para empresas que desejam renovar sua presença digital.'],
];
export function FaqSection() {
 return <section className="section"><div className="studio-container faq-layout"><div className="reveal"><Eyebrow number="07">Sem dúvidas pelo caminho</Eyebrow><h2>Boas perguntas.<br/><span className="section-title-muted">Respostas claras.</span></h2><p className="section-description">Cada projeto começa com uma conversa transparente.</p></div><div className="faq-list reveal">{faqItems.map(([question,answer]) => <details key={question}><summary>{question}<Plus/></summary><p>{answer}</p></details>)}</div></div></section>;
}
export function ConfiguratorInvitation() {
 return <section className="section"><div className="studio-container section-heading"><div><Eyebrow>Seu próximo passo</Eyebrow><h2>Vamos imaginar<br/><span className="brand-dot">seu novo site?</span></h2><p className="section-description">Conte um pouco sobre seu negócio. Em poucos passos, podemos entender melhor o que você precisa.</p></div><CreateSiteButton>Começar meu projeto</CreateSiteButton></div></section>;
}
export function FinalCta() {
 return <section className="final-cta"><div className="studio-container reveal"><Eyebrow>Uma nova presença começa aqui</Eyebrow><h2>O próximo projeto<br/>pode ser <span>o seu.</span></h2><p>Transforme sua presença digital em algo que realmente represente o potencial do seu negócio.</p><div className="hero-actions"><CreateSiteButton>Quero criar meu site</CreateSiteButton><ContactButton/></div><div className="final-note">Desenvolvimento personalizado. Pagamento após aprovação.</div></div></section>;
}

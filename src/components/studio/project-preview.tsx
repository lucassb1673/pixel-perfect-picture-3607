import { demoImages, type DemoKind } from '@/lib/demo-projects';
export function ProjectPreview({ kind, eager = false }: { kind: DemoKind; eager?: boolean }) {
  return <div className={`browser-preview preview-${kind}`} aria-label={`Prévia de ${kind === 'architecture' ? 'Átrio Arquitetura' : kind === 'restaurant' ? 'Savorê Restaurante' : 'Distrito Barbearia'}`}>
    <div className="browser-chrome" aria-hidden="true"><i/><i/><i/><span>{kind === 'architecture' ? 'atrio.arquitetura' : kind === 'restaurant' ? 'savore.restaurante' : 'distrito.barbearia'} · demonstração</span></div>
    <div className="preview-nav"><strong>{kind === 'architecture' ? 'átrio.' : kind === 'restaurant' ? 'Savorê' : 'DISTRITO®'}</strong><span>{kind === 'restaurant' ? 'Nossa essência　 Cardápio　 Reservas ↗' : kind === 'barber' ? 'O espaço　 Serviços　 Agendar ↗' : 'Projetos　 Estúdio　 Contato ↗'}</span></div>
    <div className="preview-content">
      {kind === 'architecture' ? <><div className="preview-heading">Espaços que acolhem.<br/>Arquitetura que fica.</div><img src={demoImages.architecture} alt="Interior residencial com madeira, concreto e luz natural" loading={eager ? 'eager' : 'lazy'} width={1536} height={1024}/></> :
       kind === 'barber' ? <><img src={demoImages.barber} alt="Barbeiro aparando uma barba com tesoura" loading={eager ? 'eager' : 'lazy'} width={1536} height={1024}/><div className="preview-heading"><span className="preview-label">Mais que um corte. Sua identidade.</span>SEU ESTILO.<br/>SEU DISTRITO.</div></> :
       <><div className="preview-heading"><span className="preview-label">À mesa, o tempo é outro.</span>O sabor de<br/>estar aqui.</div><img src={demoImages.restaurant} alt="Prato de cozinha contemporânea servido à mesa" loading={eager ? 'eager' : 'lazy'} width={1536} height={1024}/></>}
    </div>
  </div>;
}

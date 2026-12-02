import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
export function DemoBar({ segment }: { segment: string }) {
  return <div className="demo-bar"><Link to="/projetos"><ArrowLeft size={13}/>Voltar ao estúdio</Link><span>Demonstração conceitual · empresa fictícia</span><Link to="/criar-site" search={{ segmento: segment }}>Quero um site assim<ArrowUpRight size={13}/></Link></div>;
}
export function DemoFeedback({ children }: { children: React.ReactNode }) { return <p className="demo-feedback" role="status">{children}</p>; }

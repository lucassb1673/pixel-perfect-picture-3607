import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Eyebrow } from './home-sections';
import { studioConfig } from '@/lib/studio-config';
import { buildProjectMessage, emptyAnswers, features, objectives, projectTypes, segments, validStep, whatsappUrl, type ProjectAnswers } from '@/lib/project-message';
import { track } from '@/lib/analytics';

const steps = ['Segmento', 'Objetivos', 'Tipo de projeto', 'Funcionalidades', 'Sobre você', 'Resumo'];
const fromDemo: Record<string, string> = { Gastronomia: 'Gastronomia', 'Beleza e estética': 'Beleza e estética', 'Arquitetura e design': 'Arquitetura e design' };

export function Configurator({ initialSegment }: { initialSegment?: string | undefined }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<ProjectAnswers>({ ...emptyAnswers, segment: initialSegment && fromDemo[initialSegment] ? initialSegment : '' });
  const [error, setError] = useState('');
  const set = (patch: Partial<ProjectAnswers>) => { setAnswers(a => ({ ...a, ...patch })); setError(''); };
  const toggle = (key: 'objectives' | 'features', value: string) => set({ [key]: answers[key].includes(value) ? answers[key].filter(v => v !== value) : [...answers[key], value] });
  const next = () => { if (!validStep(step, answers)) { setError('Escolha pelo menos uma opção para continuar.'); return; } if (step === 0) track('configurator_start'); if (step === 4) track('configurator_complete'); setStep(s => s + 1); };
  const message = buildProjectMessage(answers);
  const url = whatsappUrl(studioConfig.whatsapp, message);
  const single = (list: string[], key: 'segment' | 'type') => <div className="choice-grid">{list.map(v => <Button key={v} variant="studioOutline" className="choice-button" aria-pressed={answers[key] === v} onClick={() => set({ [key]: v })}>{v}{answers[key] === v ? <Check/> : <span className="choice-indicator"/>}</Button>)}</div>;
  const multi = (list: string[], key: 'objectives' | 'features') => <div className="choice-grid">{list.map(v => <Button key={v} variant="studioOutline" className="choice-button" aria-pressed={answers[key].includes(v)} onClick={() => toggle(key, v)}>{v}{answers[key].includes(v) ? <Check/> : <span className="choice-indicator"/>}</Button>)}</div>;
  const summary: [string, string, number][] = [['Segmento', answers.segment, 0], ['Objetivos', answers.objectives.join(', '), 1], ['Tipo de projeto', answers.type, 2], ['Funcionalidades', answers.features.join(', ') || 'A definir', 3], ['Sobre você', [answers.company, answers.currentSite, answers.description].filter(Boolean).join(' · ') || 'Não informado', 4]];
  return <div className="wizard-shell">
    <div className="wizard-intro"><Eyebrow>Criar meu site</Eyebrow><h1>Vamos entender seu projeto.</h1><p>Poucos passos, sem compromisso. No final, você revisa tudo e envia pelo WhatsApp.</p></div>
    <div className="wizard-progress" aria-hidden="true">{steps.map((s, i) => <i key={s} className={i <= step ? 'done' : ''}/>)}</div>
    <div className="wizard-step-label"><span>Etapa {step + 1} de {steps.length}</span><span>{steps[step]}</span></div>
    <div className="wizard-body">
      {step === 0 && <><h2>Qual é o segmento do seu negócio?</h2><p className="wizard-hint">Escolha uma opção.</p>{single(segments, 'segment')}</>}
      {step === 1 && <><h2>O que você deseja com o site?</h2><p className="wizard-hint">Escolha quantas quiser.</p>{multi(objectives, 'objectives')}</>}
      {step === 2 && <><h2>Que tipo de projeto você procura?</h2><p className="wizard-hint">Escolha uma opção.</p>{single(projectTypes, 'type')}</>}
      {step === 3 && <><h2>Quais funcionalidades interessam?</h2><p className="wizard-hint">Opcional. Escolha quantas quiser.</p>{multi(features, 'features')}</>}
      {step === 4 && <><h2>Conte um pouco mais.</h2><p className="wizard-hint">Todos os campos são opcionais.</p><div className="wizard-fields"><label>Nome da empresa<input value={answers.company} maxLength={100} onChange={e => set({ company: e.target.value })}/></label><label>Instagram ou site atual<input value={answers.currentSite} maxLength={200} onChange={e => set({ currentSite: e.target.value })}/></label><label>Sobre o projeto<textarea value={answers.description} maxLength={1000} onChange={e => set({ description: e.target.value })}/></label></div></>}
      {step === 5 && <><h2>Revise seu projeto.</h2><p className="wizard-hint">Você pode editar qualquer etapa antes de enviar.</p>{summary.map(([label, value, s]) => <div className="summary-row" key={label}><div><small>{label}</small><p>{value}</p></div><Button variant="ghost" size="sm" onClick={() => setStep(s)} aria-label={`Editar ${label}`}><Pencil/>Editar</Button></div>)}<p className="wizard-contact-note">Suas respostas não são armazenadas. Elas apenas montam a mensagem que você envia pelo WhatsApp.</p></>}
      {error && <p className="wizard-error" role="alert">{error}</p>}
    </div>
    <div className="wizard-actions">
      {step > 0 ? <Button variant="ghost" onClick={() => setStep(s => s - 1)}><ArrowLeft/>Voltar</Button> : <span/>}
      {step < 5 ? <Button variant="studio" size="cta" onClick={next}>Continuar<ArrowRight/></Button> : url && <Button variant="studio" size="cta" asChild><a href={url} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click')}><MessageCircle/>Enviar pelo WhatsApp</a></Button>}
    </div>
  </div>;
}

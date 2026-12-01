export type ProjectAnswers = { segment: string; objectives: string[]; type: string; features: string[]; company: string; currentSite: string; description: string };
export const emptyAnswers: ProjectAnswers = { segment: '', objectives: [], type: '', features: [], company: '', currentSite: '', description: '' };
export const segments = ['Gastronomia', 'Comércio local', 'Beleza e estética', 'Arquitetura e design', 'Serviços profissionais', 'Educação', 'Outro'];
export const objectives = ['Transmitir mais profissionalismo', 'Facilitar o contato com clientes', 'Apresentar meus serviços', 'Exibir produtos', 'Receber solicitações de orçamento', 'Receber agendamentos', 'Modernizar meu site atual', 'Ainda não sei'];
export const projectTypes = ['Site institucional', 'Landing page', 'Catálogo digital', 'Reformulação de site existente', 'Preciso de orientação'];
export const features = ['Integração com WhatsApp', 'Catálogo de produtos', 'Agendamento', 'Formulário de contato', 'Localização e mapa', 'Galeria de imagens', 'Animações personalizadas', 'Outras funcionalidades'];
export function buildProjectMessage(answers: ProjectAnswers) {
  return ['Olá! Conheci seu trabalho pelo site e gostaria de conversar sobre um projeto.', '',
    `Segmento: ${answers.segment || 'Preciso de orientação'}`,
    `Objetivos: ${answers.objectives.join(', ') || 'A definir'}`,
    `Tipo de projeto: ${answers.type || 'Preciso de orientação'}`,
    `Funcionalidades: ${answers.features.join(', ') || 'A definir'}`,
    ...(answers.company.trim() ? [`Empresa: ${answers.company.trim()}`] : []),
    ...(answers.currentSite.trim() ? [`Instagram ou site atual: ${answers.currentSite.trim()}`] : []),
    ...(answers.description.trim() ? [`Sobre o projeto: ${answers.description.trim()}`] : []),
    '', 'Gostaria de entender melhor como funciona o desenvolvimento e solicitar um orçamento.'].join('\n');
}
export function whatsappUrl(number: string, message: string) {
  const digits = number.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
export function validStep(step: number, answers: ProjectAnswers) {
  if (step === 0) return segments.includes(answers.segment);
  if (step === 1) return answers.objectives.length > 0;
  if (step === 2) return projectTypes.includes(answers.type);
  return true;
}

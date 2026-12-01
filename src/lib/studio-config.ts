export const studioConfig = {
  name: 'Forma',
  descriptor: 'estúdio digital',
  whatsapp: '5511939467060',
  email: '',
  social: { instagram: '', linkedin: '' },
  siteUrl: '',
  analytics: { enabled: false, onEvent: undefined as ((event: string, context: Record<string, string>) => void) | undefined },
  description: 'Sites personalizados para empresas. Desenvolvimento profissional e pagamento somente após a aprovação do projeto.',
  payment: { upfrontDevelopment: false, paymentAfterApproval: true, scopeAgreedBeforeStart: true, publishAfterPayment: true, externalCostsAgreedBeforeStart: true },
};

export function pageHead(title: string, description = studioConfig.description, image?: string) {
  return { meta: [
    { title: `${title} | ${studioConfig.name}` },
    { name: 'description', content: description },
    { property: 'og:title', content: `${title} | ${studioConfig.name}` },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    ...(image?.startsWith('https://') ? [{ property: 'og:image', content: image }, { name: 'twitter:image', content: image }] : []),
  ] };
}

export type Lang = 'en' | 'pt-BR';

const translations = {
  en: {
    'nav.home': 'Home',
    'nav.blog': 'Blog',
    'nav.about': 'About',
    'nav.toggleDark': 'Toggle dark mode',
    'nav.toDark': 'Switch to dark mode',
    'nav.toLight': 'Switch to light mode',

    'footer.rights': 'All rights reserved.',
    'footer.report': 'Report',
    'footer.made': 'Made with EdgeLetter',

    'subscribe.heading': 'Subscribe to the newsletter',
    'subscribe.emailLabel': 'Email',
    'subscribe.placeholder': 'you@example.com',
    'subscribe.button': 'Subscribe',
    'subscribe.loading': 'Subscribing…',
    'subscribe.success': 'Check your inbox to confirm your subscription.',
    'subscribe.alreadyActive': "You're already subscribed.",
    'subscribe.errorNetwork': 'Network error.',
    'subscribe.paused': 'We’re paused. Try again in a few minutes.',

    'index.latestPosts': 'Latest posts',
    'index.allPosts': 'All posts →',
    'index.eyebrow': 'The Correspondence',
    'index.featured': 'Featured',
    'index.latestLabel': 'Latest',

    'blog.eyebrow': 'From the archive',
    'post.eyebrow': 'Dispatch',
    'subscribe.eyebrow': 'By post',
    'subscribe.note': 'Delivered to your inbox. Unsubscribe anytime.',
    'about.eyebrow': 'A few words',

    'blog.title': 'Blog',
    'blog.empty': 'No posts yet.',
    'blog.read': 'Read →',
    'blog.latest': 'Latest',

    'about.title': 'About',
    'about.body': '{name} is a newsletter and blog. Subscribe to receive new posts in your inbox.',
  },
  'pt-BR': {
    'nav.home': 'Início',
    'nav.blog': 'Blog',
    'nav.about': 'Sobre',
    'nav.toggleDark': 'Alternar modo escuro',
    'nav.toDark': 'Mudar para modo escuro',
    'nav.toLight': 'Mudar para modo claro',

    'footer.rights': 'Todos os direitos reservados.',
    'footer.report': 'Denunciar',
    'footer.made': 'Feito com EdgeLetter',

    'subscribe.heading': 'Assine a newsletter',
    'subscribe.emailLabel': 'E-mail',
    'subscribe.placeholder': 'voce@exemplo.com',
    'subscribe.button': 'Assinar',
    'subscribe.loading': 'Inscrevendo…',
    'subscribe.success': 'Verifique sua caixa de entrada para confirmar a inscrição.',
    'subscribe.alreadyActive': 'Você já está inscrito.',
    'subscribe.errorNetwork': 'Erro de rede.',
    'subscribe.paused': 'Estamos em pausa. Tente de novo em alguns minutos.',

    'index.latestPosts': 'Últimas publicações',
    'index.allPosts': 'Todas as publicações →',
    'index.eyebrow': 'A Correspondência',
    'index.featured': 'Destaque',
    'index.latestLabel': 'Recentes',

    'blog.eyebrow': 'Do arquivo',
    'post.eyebrow': 'Despacho',
    'subscribe.eyebrow': 'Pelo correio',
    'subscribe.note': 'Entregue na sua caixa de entrada. Cancele quando quiser.',
    'about.eyebrow': 'Algumas palavras',

    'blog.title': 'Blog',
    'blog.empty': 'Nenhuma publicação ainda.',
    'blog.read': 'Ler →',
    'blog.latest': 'Mais recente',

    'about.title': 'Sobre',
    'about.body': '{name} é uma newsletter e blog. Assine para receber novas publicações na sua caixa de entrada.',
  },
} as const;

type TranslationKey = keyof (typeof translations)['en'];

export function getLang(request: Request): Lang {
  const cookie = request.headers.get('cookie') ?? '';
  const cookieMatch = cookie.match(/(?:^|;\s*)lang=([^;]+)/);
  if (cookieMatch) {
    const v = decodeURIComponent(cookieMatch[1]);
    if (v === 'pt-BR') return 'pt-BR';
    if (v === 'en') return 'en';
  }

  const accept = request.headers.get('accept-language') ?? '';
  if (/\bpt\b/i.test(accept)) return 'pt-BR';

  return 'en';
}

export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey, vars?: Record<string, string>): string {
    const str = (translations[lang] as Record<string, string>)[key]
      ?? (translations['en'] as Record<string, string>)[key]
      ?? key;
    if (!vars) return str;
    return Object.entries(vars).reduce((s, [k, v]) => s.replace(`{${k}}`, v), str);
  };
}

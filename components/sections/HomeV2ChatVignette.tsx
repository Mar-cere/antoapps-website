import type { CSSProperties } from 'react';
import HomeV2PanelShell from '@/components/sections/HomeV2PanelShell';
import type { Locale } from '@/lib/i18n/config';
import type { HomeV2ChatThread } from '@/lib/i18n/copy/home/home-v2';

type HomeV2ChatVignetteProps = {
  thread: HomeV2ChatThread;
  locale?: Locale;
  /** hero/moment = home editorial; ads = fold de conversión (más corto, menos motion) */
  size?: 'hero' | 'moment' | 'ads';
  className?: string;
  /**
   * Solo home: marca en minúscula («anto»). Guías, research y bienvenida
   * siguen con «Anto» por defecto.
   */
  brandCase?: 'lower' | 'title';
};

function youLabelFor(locale: Locale): string {
  if (locale === 'en') return 'You';
  if (locale === 'pt') return 'Você';
  if (locale === 'fr') return 'Toi';
  return 'Tú';
}

/** Viñeta de conversación — muestra el tono real del chat. */
export default function HomeV2ChatVignette({
  thread,
  locale = 'es',
  size = 'moment',
  className = '',
  brandCase = 'title',
}: HomeV2ChatVignetteProps) {
  const antoLabel = brandCase === 'lower' ? 'anto' : 'Anto';
  const youLabel = youLabelFor(locale);
  const chatClass =
    size === 'hero' ? 'home-v2-chat--live' : size === 'ads' ? 'home-v2-chat--ads' : '';

  return (
    <HomeV2PanelShell
      title={antoLabel}
      size={size}
      className={`home-v2-chat ${chatClass} ${className}`.trim()}
      ariaLabel={thread.ariaLabel}
    >
      <ul className="home-v2-chat__thread">
        {thread.messages.map((message, index) => {
          const isUser = message.role === 'user';
          const hideFirstExchangeOnNarrow =
            size === 'hero' && thread.messages.length >= 4 && index < thread.messages.length - 2;
          return (
            <li
              key={`${message.role}-${index}`}
              className={`home-v2-chat__row ${isUser ? 'home-v2-chat__row--user' : 'home-v2-chat__row--anto'}${
                hideFirstExchangeOnNarrow ? ' home-v2-chat__row--desktop' : ''
              }`}
              style={{ '--home-v2-i': index } as CSSProperties}
            >
              <span className="home-v2-chat__who" aria-hidden="true">
                {isUser ? youLabel : antoLabel}
              </span>
              <p className="home-v2-chat__bubble">{message.text}</p>
            </li>
          );
        })}
      </ul>
    </HomeV2PanelShell>
  );
}

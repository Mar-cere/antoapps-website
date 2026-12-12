import { type Locale } from '@/lib/i18n/config';

export type SharedUiCopy = {
  loading: string;
  loadingSrOnly: string;
  closeNotification: string;
  notifications: string;
  closeModal: string;
  breadcrumb: string;
  tabsNav: string;
  faqSearchPlaceholder: string;
  faqSearchAria: string;
  clearSearch: string;
  clearSearchButton: string;
  faqAllCategories: string;
  faqNoResults: (query: string) => string;
  faqResultSingular: string;
  faqResultPlural: string;
  pullToRefreshHint: string;
  pullToRefreshRefreshing: string;
};

const uiCopy: Record<Locale, SharedUiCopy> = {
  es: {
    loading: 'Cargando',
    loadingSrOnly: 'Cargando...',
    closeNotification: 'Cerrar notificación',
    notifications: 'Notificaciones',
    closeModal: 'Cerrar modal',
    breadcrumb: 'Miga de pan',
    tabsNav: 'Navegación por pestañas',
    faqSearchPlaceholder: 'Buscar en preguntas frecuentes...',
    faqSearchAria: 'Buscar preguntas frecuentes',
    clearSearch: 'Limpiar búsqueda',
    clearSearchButton: 'Limpiar búsqueda',
    faqAllCategories: 'Todas',
    faqNoResults: (query) => `No se encontraron resultados para "${query}"`,
    faqResultSingular: 'resultado encontrado',
    faqResultPlural: 'resultados encontrados',
    pullToRefreshHint: 'Desliza para actualizar',
    pullToRefreshRefreshing: 'Actualizando...',
  },
  en: {
    loading: 'Loading',
    loadingSrOnly: 'Loading...',
    closeNotification: 'Dismiss notification',
    notifications: 'Notifications',
    closeModal: 'Close dialog',
    breadcrumb: 'Breadcrumb',
    tabsNav: 'Tab navigation',
    faqSearchPlaceholder: 'Search frequently asked questions...',
    faqSearchAria: 'Search FAQ',
    clearSearch: 'Clear search',
    clearSearchButton: 'Clear search',
    faqAllCategories: 'All',
    faqNoResults: (query) => `No results found for "${query}"`,
    faqResultSingular: 'result found',
    faqResultPlural: 'results found',
    pullToRefreshHint: 'Pull to refresh',
    pullToRefreshRefreshing: 'Refreshing...',
  },
  pt: {
    loading: 'Carregando',
    loadingSrOnly: 'Carregando...',
    closeNotification: 'Fechar notificação',
    notifications: 'Notificações',
    closeModal: 'Fechar modal',
    breadcrumb: 'Trilha de navegação',
    tabsNav: 'Navegação por abas',
    faqSearchPlaceholder: 'Pesquisar nas perguntas frequentes...',
    faqSearchAria: 'Pesquisar perguntas frequentes',
    clearSearch: 'Limpar pesquisa',
    clearSearchButton: 'Limpar pesquisa',
    faqAllCategories: 'Todas',
    faqNoResults: (query) => `Nenhum resultado encontrado para "${query}"`,
    faqResultSingular: 'resultado encontrado',
    faqResultPlural: 'resultados encontrados',
    pullToRefreshHint: 'Deslize para atualizar',
    pullToRefreshRefreshing: 'Atualizando...',
  },
  fr: {
    loading: 'Chargement',
    loadingSrOnly: 'Chargement...',
    closeNotification: 'Fermer la notification',
    notifications: 'Notifications',
    closeModal: 'Fermer la fenêtre',
    breadcrumb: 'Fil d’Ariane',
    tabsNav: 'Navigation par onglets',
    faqSearchPlaceholder: 'Rechercher dans les questions fréquentes...',
    faqSearchAria: 'Rechercher dans la FAQ',
    clearSearch: 'Effacer la recherche',
    clearSearchButton: 'Effacer la recherche',
    faqAllCategories: 'Toutes',
    faqNoResults: (query) => `Aucun résultat pour « ${query} »`,
    faqResultSingular: 'résultat trouvé',
    faqResultPlural: 'résultats trouvés',
    pullToRefreshHint: 'Tire pour actualiser',
    pullToRefreshRefreshing: 'Actualisation...',
  },
};

export function getUiCopy(locale: Locale): SharedUiCopy {
  return uiCopy[locale];
}

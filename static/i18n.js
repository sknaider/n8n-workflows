/**
 * Internationalization (i18n) Module for n8n Workflows Documentation
 * Supports English and Spanish
 */

const translations = {
  en: {
    // Header
    'app.title': '⚡ N8N Workflow Documentation',
    'app.subtitle': 'Browse and search through thousands of automation workflows',

    // Stats
    'stats.workflows': 'Workflows',
    'stats.categories': 'Categories',
    'stats.integrations': 'Integrations',
    'stats.nodes': 'Total Nodes',

    // Search & Filters
    'search.placeholder': 'Search workflows...',
    'search.button': 'Search',
    'filter.trigger': 'Trigger Type',
    'filter.complexity': 'Complexity',
    'filter.category': 'Category',
    'filter.all': 'All',
    'filter.webhook': 'Webhook',
    'filter.schedule': 'Schedule',
    'filter.manual': 'Manual',
    'filter.low': 'Low',
    'filter.medium': 'Medium',
    'filter.high': 'High',
    'filter.activeOnly': 'Active Only',

    // Workflow List
    'workflow.nodes': 'nodes',
    'workflow.active': 'Active',
    'workflow.inactive': 'Inactive',
    'workflow.viewDetails': 'View Details',
    'workflow.download': 'Download JSON',
    'workflow.integrations': 'Integrations',
    'workflow.tags': 'Tags',

    // Workflow Detail Modal
    'detail.title': 'Workflow Details',
    'detail.close': 'Close',
    'detail.name': 'Name',
    'detail.description': 'Description',
    'detail.trigger': 'Trigger Type',
    'detail.complexity': 'Complexity',
    'detail.nodeCount': 'Node Count',
    'detail.status': 'Status',
    'detail.integrations': 'Integrations',
    'detail.tags': 'Tags',
    'detail.diagram': 'Workflow Diagram',
    'detail.json': 'JSON Configuration',
    'detail.downloadJson': 'Download JSON',
    'detail.copyJson': 'Copy to Clipboard',
    'detail.viewDiagram': 'View Diagram',

    // Pagination
    'pagination.showing': 'Showing',
    'pagination.to': 'to',
    'pagination.of': 'of',
    'pagination.workflows': 'workflows',
    'pagination.previous': 'Previous',
    'pagination.next': 'Next',

    // Messages
    'message.loading': 'Loading workflows...',
    'message.noResults': 'No workflows found',
    'message.error': 'Error loading workflows',
    'message.tryAgain': 'Please try again later',
    'message.copied': 'Copied to clipboard!',
    'message.copyError': 'Failed to copy',

    // Theme
    'theme.toggle': 'Toggle theme',
    'theme.dark': 'Dark mode',
    'theme.light': 'Light mode',

    // Language
    'language.select': 'Language',
    'language.english': 'English',
    'language.spanish': 'Español',
  },

  es: {
    // Header
    'app.title': '⚡ Documentación de Workflows N8N',
    'app.subtitle': 'Explora y busca entre miles de workflows de automatización',

    // Stats
    'stats.workflows': 'Workflows',
    'stats.categories': 'Categorías',
    'stats.integrations': 'Integraciones',
    'stats.nodes': 'Nodos Totales',

    // Search & Filters
    'search.placeholder': 'Buscar workflows...',
    'search.button': 'Buscar',
    'filter.trigger': 'Tipo de Trigger',
    'filter.complexity': 'Complejidad',
    'filter.category': 'Categoría',
    'filter.all': 'Todos',
    'filter.webhook': 'Webhook',
    'filter.schedule': 'Programado',
    'filter.manual': 'Manual',
    'filter.low': 'Baja',
    'filter.medium': 'Media',
    'filter.high': 'Alta',
    'filter.activeOnly': 'Solo Activos',

    // Workflow List
    'workflow.nodes': 'nodos',
    'workflow.active': 'Activo',
    'workflow.inactive': 'Inactivo',
    'workflow.viewDetails': 'Ver Detalles',
    'workflow.download': 'Descargar JSON',
    'workflow.integrations': 'Integraciones',
    'workflow.tags': 'Etiquetas',

    // Workflow Detail Modal
    'detail.title': 'Detalles del Workflow',
    'detail.close': 'Cerrar',
    'detail.name': 'Nombre',
    'detail.description': 'Descripción',
    'detail.trigger': 'Tipo de Trigger',
    'detail.complexity': 'Complejidad',
    'detail.nodeCount': 'Cantidad de Nodos',
    'detail.status': 'Estado',
    'detail.integrations': 'Integraciones',
    'detail.tags': 'Etiquetas',
    'detail.diagram': 'Diagrama del Workflow',
    'detail.json': 'Configuración JSON',
    'detail.downloadJson': 'Descargar JSON',
    'detail.copyJson': 'Copiar al Portapapeles',
    'detail.viewDiagram': 'Ver Diagrama',

    // Pagination
    'pagination.showing': 'Mostrando',
    'pagination.to': 'a',
    'pagination.of': 'de',
    'pagination.workflows': 'workflows',
    'pagination.previous': 'Anterior',
    'pagination.next': 'Siguiente',

    // Messages
    'message.loading': 'Cargando workflows...',
    'message.noResults': 'No se encontraron workflows',
    'message.error': 'Error al cargar workflows',
    'message.tryAgain': 'Por favor intenta de nuevo más tarde',
    'message.copied': '¡Copiado al portapapeles!',
    'message.copyError': 'Error al copiar',

    // Theme
    'theme.toggle': 'Cambiar tema',
    'theme.dark': 'Modo oscuro',
    'theme.light': 'Modo claro',

    // Language
    'language.select': 'Idioma',
    'language.english': 'English',
    'language.spanish': 'Español',
  }
};

class I18n {
  constructor() {
    this.currentLanguage = this.detectLanguage();
    this.translations = translations;
  }

  /**
   * Detect browser language or use stored preference
   */
  detectLanguage() {
    // Check localStorage first
    const stored = localStorage.getItem('preferredLanguage');
    if (stored && this.translations[stored]) {
      return stored;
    }

    // Detect from browser
    const browserLang = navigator.language || navigator.userLanguage;
    if (browserLang.startsWith('es')) {
      return 'es';
    }

    return 'en'; // Default to English
  }

  /**
   * Get translation for a key
   * @param {string} key - Translation key (e.g., 'app.title')
   * @param {object} params - Optional parameters for interpolation
   * @returns {string} - Translated string
   */
  t(key, params = {}) {
    const translation = this.translations[this.currentLanguage]?.[key] ||
                       this.translations['en']?.[key] ||
                       key;

    // Simple parameter interpolation
    return translation.replace(/\{(\w+)\}/g, (match, param) => {
      return params[param] !== undefined ? params[param] : match;
    });
  }

  /**
   * Change current language
   * @param {string} lang - Language code ('en' or 'es')
   */
  setLanguage(lang) {
    if (!this.translations[lang]) {
      console.error(`Language '${lang}' not supported`);
      return;
    }

    this.currentLanguage = lang;
    localStorage.setItem('preferredLanguage', lang);

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Trigger custom event for components to update
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
  }

  /**
   * Get current language
   * @returns {string} - Current language code
   */
  getLanguage() {
    return this.currentLanguage;
  }

  /**
   * Get all available languages
   * @returns {Array} - Array of language objects
   */
  getAvailableLanguages() {
    return [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'es', name: 'Spanish', nativeName: 'Español' }
    ];
  }
}

// Create global i18n instance
const i18n = new I18n();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { i18n, I18n };
}

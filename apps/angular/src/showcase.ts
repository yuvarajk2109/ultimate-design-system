// The shared showcase page definitions, loaded as global scripts (see angular.json).
export interface ShowcaseBlock {
  id: string;
  title?: string;
  html: string;
  stack?: boolean;
  plain?: boolean;
  center?: boolean;
}

export interface ShowcasePage {
  id: string;
  section: string;
  title: string;
  icon?: string;
  kind?: string;
  keywords?: string;
  blocks: ShowcaseBlock[];
  mount?: (root: HTMLElement) => void;
}

interface ShowcaseGlobal {
  pages: ShowcasePage[];
  sections: { id: string; title: string }[];
  /** A demo block's HTML as a project would write it (see showcase/core/registry.js). */
  markup(html: string): string;
  /** Keeps clicks on demo links on the page and names the link in a toast. Call once with the app's toast function. */
  keepDemoLinks(toast: (opts: { tone: 'info'; title: string; message: string; duration: number }) => void): void;
  /** Usage snippets keyed by page id then block id: a template string, or code in another language. */
  snippets: Record<'angular' | 'vue', Record<string, Record<string, string | { lang: string; code: string }>>>;
}

export const Showcase = (window as unknown as { Showcase: ShowcaseGlobal }).Showcase;

export function sectionPages(id: string): ShowcasePage[] {
  return Showcase.pages.filter((p) => p.section === id).sort((a, b) => a.title.localeCompare(b.title));
}

export function findPage(id: string): ShowcasePage | undefined {
  return Showcase.pages.find((p) => p.id === id);
}

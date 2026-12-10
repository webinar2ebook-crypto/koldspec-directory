export interface ArticleSection {
  id: string;
  heading: string;
  subheading?: string;
  paragraphs: string[];
  callout?: {
    title: string;
    text: string;
    type?: 'info' | 'tip' | 'warning';
  };
  table?: {
    headers: string[];
    rows: string[][];
    caption?: string;
  };
  keyTakeaways?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle?: string;
  subtitle: string;
  excerpt: string;
  metaDescription?: string;
  category: 'Buying Guides' | 'Energy Efficiency' | 'Equipment Standards' | 'Kitchen Operations' | 'Equipment Comparisons' | 'Operating Costs' | 'Maintenance & Service';
  readTime: string;
  publishDate: string;
  author: {
    name: string;
    role: string;
  };
  heroImage: string;
  tags: string[];
  sections: ArticleSection[];
}

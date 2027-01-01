import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { getAssetUrl } from './assets';

const root = path.join(process.cwd(), 'src/content/projects');
const fastGraph = [
  '/generated/fastgraph/paper-figure-1-gravnet.png',
  '/generated/fastgraph/pca-1.svg',
  '/generated/fastgraph/binstepper-1.svg',
];

export function loadProjects() {
  return fs.readdirSync(root).filter(file => file.endsWith('.md')).flatMap(file => {
    const id = file.slice(0, -3);
    const { data, content } = matter(fs.readFileSync(path.join(root,file), 'utf8'));
    if (data.ignore) return [];
    const links = [
      ['FlashInfer PRs',data.flashinfer], ['SGLang PRs',data.sglang],
      ['Paper',data.paper], ['Demo',data.demo], ['Code',data.github], ['Devpost',data.devpost],
      [id === 'DynamicMoE' ? 'Lab' : 'Website',data.website], ['Deck',data.deck],
    ].filter(([,href]) => href && /^https?:/.test(href));
    const artwork = id === 'FastGraph' ? ['cover', ...fastGraph] : [
      ...(data.visual ? [data.visual] : []),
      data.image, ...(data.images ?? []), ...(data.homepage?.cardImages ?? []),
    ];
    const gallery = [...new Set(artwork.filter(Boolean))].map(item =>
      item.startsWith('/') ? getAssetUrl(item) : item);
    return [{
      id, title: data.title || id, headline: data.headline || data.title,
      subtitle: data.subtitle || '', summary: data.summary || data.description || '',
      result: data.homepage?.result || '',
      notebook: data.notebook ?? {},
      group: data.category === 'research' ? 'research' : 'projects',
      order: id === 'FastGraph' ? 0 : data.ranking ?? 99,
      preview: data.homepage?.cardImage ? getAssetUrl(data.homepage.cardImage) : gallery[0] ?? null,
      gallery, conceptAlt: data.conceptAlt || '', links, content,
    }];
  }).sort((a,b) => a.order - b.order);
}

const earlierRoles = [
  {
    id: 'Felicis', title: 'Felicis', subtitle: 'VentureHacks at CMU', group: 'research',
    context: 'Venture fellow', brief: true, links: [['Felicis', 'https://www.felicis.com/']],
    summary: 'I helped run VentureHacks at CMU. We brought 53 builders together for eight hours and ended the day with 20 demos.',
  },
  {
    id: 'ShopifyFraud', title: 'Shopify', subtitle: 'Buyer fraud detection', group: 'research',
    context: 'ML Engineering', brief: true, links: [],
    summary: 'My first summer at Shopify, I cut training iteration time by 70% and improved buyer fraud detection accuracy by 3%.',
  },
];

export function homepageProjects(notebook = false) {
  const projects = loadProjects().map(({ id, title, subtitle, result, summary, group, preview, links, notebook: details }) => ({
    id, title, subtitle, result, summary, group, preview, links,
    ...(notebook ? details : {}),
  }));
  return notebook ? [...projects, ...earlierRoles] : projects;
}

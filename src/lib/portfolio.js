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
    bullets: [
      'Co-organized VentureHacks at CMU for 53 builders.',
      'Teams built and demoed 20 projects in eight hours.',
    ],
  },
  {
    id: 'ShopifyFraud', title: 'Shopify', subtitle: 'Buyer fraud detection', group: 'research',
    context: 'ML Engineering', brief: true, links: [],
    bullets: [
      'Improved fraud detection accuracy by 3% and cut training time per iteration by 70%.',
      'Co-filed a patent application for orchestrating tasks across distributed AI agents.',
    ],
  },
];

export function homepageProjects(notebook = false) {
  const projects = loadProjects().map(({ id, title, subtitle, result, summary, group, preview, links, notebook: details }) => ({
    id, title, subtitle, result, summary, group, preview, links,
    ...(notebook ? details : {}),
  }));
  return notebook ? [...projects, ...earlierRoles] : projects;
}

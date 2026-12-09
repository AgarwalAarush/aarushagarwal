import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Head from "next/head";
import Link from "next/link";
import { Link2 } from "lucide-react";
import TimelineItem from "../components/TimelineItem";
import HomepageHero from "../components/home/HomepageHero";
import ProjectShowcase from "../components/home/ProjectShowcase";
import SectionNavigator from "../components/home/SectionNavigator";
import SectionHeading from "../components/home/SectionHeading";
import { getAssetUrl, getSiteOrigin } from "../lib/assets";

const siteOrigin = getSiteOrigin() || "https://www.aarushagarwal.dev";

const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteOrigin}/#aarush-agarwal`,
  name: "Aarush Agarwal",
  url: siteOrigin,
  image: getAssetUrl("/images/profile-pic.jpeg"),
  sameAs: [
    "https://github.com/agarwalaarush",
    "https://www.linkedin.com/in/aarush-agarwal-2751a61b1/",
  ],
  subjectOf: {
    "@type": "CreativeWork",
    name: "Aarush Agarwal resume",
    url: `${siteOrigin}/documents/Resume%20-%20Aarush%20Agarwal.pdf`,
  },
  description:
    "Machine-learning engineer at Shopify and AI researcher at Carnegie Mellon University, graduating in December 2027.",
  memberOf: [
    {
      "@type": "Role",
      roleName: "Machine Learning Engineer Intern, Search Relevance",
      startDate: "2026-06",
      memberOf: {
        "@type": "Organization",
        name: "Shopify",
        url: "https://www.shopify.com/",
      },
    },
    {
      "@type": "Role",
      roleName:
        "B.S. student in Artificial Intelligence and Computer Science (expected graduation December 2027)",
      endDate: "2027-12",
      memberOf: {
        "@type": "CollegeOrUniversity",
        name: "Carnegie Mellon University",
        url: "https://www.cmu.edu/",
      },
    },
  ],
  knowsAbout: [
    "Search relevance",
    "Query rewriting",
    "Machine learning systems",
    "GPU systems",
    "Multimodal mixture-of-experts research",
  ],
};

export default function Home({ projects }) {
  return (
    <div className="homepage-shell min-h-screen bg-[#f4f1eb] text-[#171716]">
      <Head>
        <title>Aarush Agarwal — ML Systems, Research, and Products</title>
        <meta
          name="description"
          content="ML systems, AI products, and research by Aarush Agarwal."
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personStructuredData),
          }}
        />
      </Head>

      <HomepageHero />

      <main className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:pr-[240px]">
        <section id="research" className="scroll-mt-10 pb-28 lg:pb-40">
          <SectionHeading
            number="01"
            eyebrow="Systems / Intelligence"
            title="Research"
          />

          <TimelineItem
            icon={getAssetUrl("/images/moe-research/lti-logo.png")}
            iconAlt="CMU Language Technologies Institute"
            company="CMU Language Technologies Institute"
            role=""
            period="Jan 2026 – Present"
            description={
              <>
                <div>
                  <a
                    href="https://www.cs.cmu.edu/~cxcscmu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 underline decoration-[#d83b2a]/40 focus-visible:outline-offset-4"
                  >
                    <Link2 aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    CXC Research Group
                  </a>
                </div>
                <p>
                  Researching dynamic Mixture-of-Experts architectures under
                  Chenyan Xiong, developing adaptive strategies that expand
                  model capacity on out-of-distribution data while mitigating
                  reasoning degradation in continual pretraining.
                </p>
                <p>
                  Designing autonomous research agents that propose, execute,
                  and evaluate model-adaptation experiments across tasks and
                  modalities including vision, clinical, and financial
                  time-series data, iteratively committing variants that
                  improve reasoning and task-benchmark performance over dense
                  backbones.
                </p>
              </>
            }
          />
          <TimelineItem
            icon={getAssetUrl("/images/cern.png")}
            iconAlt="CERN"
            company="CMU Cosmology Laboratory & CERN"
            role="CUDA Researcher"
            period="Aug 2024 – Oct 2025"
            description={
              <>
                <div className="flex flex-col items-start gap-1">
                  <a
                    href="https://arxiv.org/abs/2511.10442"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 underline decoration-[#d83b2a]/40 focus-visible:outline-offset-4"
                  >
                    <Link2 aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    FastGraph on arXiv
                  </a>
                  <Link
                    href="/projects/FastGraph"
                    className="inline-flex items-center gap-2 underline decoration-[#d83b2a]/40 focus-visible:outline-offset-4"
                  >
                    <Link2 aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    FastGraph Case Study
                  </Link>
                </div>
                <p>
                  First-authored FastGraph and developed PCA-subspace pruning
                  for exact GPU k-nearest-neighbor graph construction. FastGraph
                  delivered the lowest median latency across all five tested
                  detector pileup levels. At the highest pileup, a full four-layer
                  GravNet forward pass took 325 ms,{" "}
                  <strong className="font-semibold text-[#22211f]">
                    16.2× faster than FAISS FlatL2 and 9.8× faster than cuVS brute force
                  </strong>
                  , with a fresh graph at every layer.
                </p>
                <p>
                  Specialized CUDA kernels and integrated them with PyTorch.
                  At the same pileup, a complete GravNet training step ran{" "}
                  <strong className="font-semibold text-[#22211f]">
                    4.6× faster than FAISS FlatL2 and 3.1× faster than cuVS brute force
                  </strong>
                  .
                </p>
              </>
            }
            isLast
          />
        </section>

        <section id="experience" className="scroll-mt-10 pb-28 lg:pb-40">
          <SectionHeading
            number="02"
            eyebrow="Industry / Practice"
            title="Experience"
            description="Machine-learning engineering, open-source ML systems, and investment work across commerce, fraud, search, and early-stage technology."
          />

          <TimelineItem
            icon={getAssetUrl("/images/sglang.svg")}
            iconAlt="SGLang"
            company="SGLang & FlashInfer"
            role="Open-Source ML Systems Contributor"
            period="November 2026 – Present"
            description={
              <>
                <p>
                  <span>FP8 GEMM Autotuning:</span> Corrected L2 cache contamination
                  and latency measurement errors in SGLang&apos;s block-wise GEMM
                  tuner, improving how it selects kernel configurations. The
                  resulting configuration achieved{" "}
                  <strong className="font-semibold text-[#22211f]">
                    7.7% lower kernel latency
                  </strong>{" "}
                  on a controlled RTX 4090 workload.
                </p>
                <p>
                  <span>GPU Memory Safety:</span> Diagnosed FlashInfer&apos;s Gated
                  DeltaNet prefill memory corruption under CUDA MPS and developed
                  a fix that prevents out-of-bounds tensor-map writes under
                  reduced GPU allocations. Built a cached device-level probe to
                  size workspaces from hardware SM-ID bounds while preserving
                  CUDA graph capture compatibility.
                </p>
                <p>
                  <span>Persistent Kernel Caching:</span> Implemented CuTe-DSL disk
                  caching for FlashInfer&apos;s MXFP8 GEMM runners, allowing
                  compiled kernels to survive process restarts. Reduced
                  first-call time from{" "}
                  <strong className="font-semibold text-[#22211f]">
                    330 ms to 40 ms
                  </strong>{" "}
                  on a Blackwell warp split-K workload. Added architecture-specific
                  cache keys, source-based invalidation, and automatic
                  recompilation when cached kernels cannot be reused.
                </p>
                <p>
                  <span>MoE Tuner Reliability:</span> Fixed nullable quantization
                  metadata parsing in SGLang&apos;s Triton MoE tuner, preventing
                  configuration errors and correctly distinguishing channel,
                  tensor, block, and grouped quantization recipes.
                </p>
              </>
            }
          />
          <TimelineItem
            icon="https://cdn.shopify.com/shopifycloud/brochure/assets/brand-assets/shopify-logo-shopping-bag-full-color-66166b2e55d67988b56b4bd28b63c271e2b9713358cb723070a92bde17ad7d63.svg"
            iconAlt="Shopify"
            company="Shopify"
            role="Machine Learning Engineer Intern"
            period="Jun 2026 – Present"
            description={
              <>
                <p>
                  <span>Merchant-Aware Ranking:</span> Designed and implemented
                  a reusable auxiliary-loss framework for Shopify&apos;s search
                  reranker. Used it to develop a merchant-aware training objective
                  for merchant-intent queries, improving Shopify&apos;s Merchant
                  Plus relevance metric by{" "}
                  <strong className="font-semibold text-[#22211f]">
                    11 percentage points
                  </strong>
                  . The framework enabled future work on incorporating signals
                  such as user engagement and high-quality clicks.
                </p>
                <p>
                  <span>Query Rewriting &amp; Inference:</span> Pruned and
                  distilled Qwen3.5 for Shopify&apos;s production query rewriting
                  workload (
                  <strong className="font-semibold text-[#22211f]">
                    500M queries per day
                  </strong>
                  ), matching the live model&apos;s search relevance and serving
                  faster across nearly every tested load and latency percentile on
                  production NVIDIA B200 MIG slices. Cut{" "}
                  <strong className="font-semibold text-[#22211f]">
                    p50 latency by 23% against Shopify&apos;s tuned in-house
                    inference stack
                  </strong>{" "}
                  by optimizing TurboMind with CUDA Graphs, programmatic
                  dependent launch (PDL), custom INT8 decode kernels, and FP8
                  prefill.
                </p>
                <p>
                  <span>Feedback-Driven Training:</span> Built a pipeline that
                  mines failed query rewrites from production and turns verified
                  failures into preference pairs for targeted direct preference
                  optimization (DPO).
                </p>
              </>
            }
          />
          <TimelineItem
            icon={getAssetUrl("/images/felicis.png")}
            iconAlt="Felicis"
            company="Felicis"
            role="Venture Fellow"
            period="January 2026 – June 2026"
            description={
              <>
                <p>
                  Co-organized Felicis × CMU VentureHacks, selecting 53 builders
                  from 150+ applicants for an eight-hour build sprint that
                  produced 20 project demos; awarded $10K+ in prizes and hosted
                  an AMA with a Skild AI founding researcher.
                </p>
                <p>
                  <span>AI Venture Research:</span> Conducted startup diligence
                  and market research on emerging AI companies and technical
                  market shifts alongside the Felicis team.
                </p>
              </>
            }
          />
          <TimelineItem
            icon="https://cdn.shopify.com/shopifycloud/brochure/assets/brand-assets/shopify-logo-shopping-bag-full-color-66166b2e55d67988b56b4bd28b63c271e2b9713358cb723070a92bde17ad7d63.svg"
            iconAlt="Shopify"
            company="Shopify"
            role="Machine Learning Engineer Intern"
            period="May 2025 – Aug 2025"
            description={
              <>
                <p>
                  <span>Fraud Detection:</span> Improved buyer-fraud detection
                  accuracy by 3% and reduced training iteration time by 70%
                  through dimensionality reduction, importance-based feature
                  pruning, and BigQuery/Dataflow + Vertex AI pipeline rebuilds.
                </p>
                <p>
                  <span>AI Agent Network:</span> Co-filed a patent for a
                  distributed multi-agent system that decomposes tasks with a
                  Neo4j dependency graph and executes subtasks across
                  specialized agents in parallel.
                </p>
                <p>
                  <span>Sequence Modeling:</span> Designed transformer-based
                  fraud models with embeddings and temporal attention over
                  transaction sequences.
                </p>
              </>
            }
            isLast
          />
        </section>

        <section id="projects" className="scroll-mt-10 pb-16">
          <SectionHeading
            number="03"
            eyebrow="Selected Work"
            title="Projects"
            description="A focused set of systems that connect models, hardware, and interfaces to real outcomes."
          />
          <ProjectShowcase projects={projects} />
        </section>
      </main>

      <SectionNavigator />
    </div>
  );
}

export async function getStaticProps() {
	const projectFiles = fs.readdirSync(
		path.join(process.cwd(), "src/content/projects")
	);
	const projects = projectFiles
		.map((filename) => {
			const id = filename.replace(".md", "");
			const markdownWithMeta = fs.readFileSync(
				path.join(process.cwd(), "src/content/projects", filename),
				"utf-8"
			);
			const { data: frontmatter } = matter(markdownWithMeta);
			if (frontmatter.ignore === true || frontmatter.category === 'research') return null;
			const homepage = frontmatter.homepage
				? {
						...frontmatter.homepage,
						cardImage: frontmatter.homepage.cardImage
							? getAssetUrl(frontmatter.homepage.cardImage)
							: null,
					}
				: null;
			return {
				id,
				title: frontmatter.title || "Untitled Project",
				description: frontmatter.description || "No description available",
				image: frontmatter.image ? getAssetUrl(frontmatter.image) : null,
				images: frontmatter.images ? frontmatter.images.map(img => getAssetUrl(img)) : null,
				icon: frontmatter.icon ? getAssetUrl(frontmatter.icon) : null,
				github: frontmatter.github || null,
				demo: frontmatter.demo || null,
				technologies: frontmatter.technologies || [],
				ranking: frontmatter.ranking || 999,
				homepage,
			};
		})
		.filter(Boolean)
		.sort((a, b) => a.ranking - b.ranking);

	// Load blog posts from markdown files
	const blogDir = path.join(process.cwd(), "src/content/thoughts");
	let posts = [];
	
	if (fs.existsSync(blogDir)) {
		const filenames = fs.readdirSync(blogDir);
		posts = filenames
			.filter(name => name.endsWith('.md'))
			.map((filename) => {
				const slug = filename.replace('.md', '');
				const fullPath = path.join(blogDir, filename);
				const fileContents = fs.readFileSync(fullPath, 'utf8');
				const { data: frontmatter } = matter(fileContents);

				return {
					slug,
					title: frontmatter.title || "Untitled",
					excerpt: frontmatter.excerpt || "",
					date: frontmatter.date || null,
					readingTime: frontmatter.readingTime ?? 5,
					published: frontmatter.published !== false,
				};
			})
			.filter(post => post.published) // Only show published posts
			.sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date, newest first
	}

	return {
		props: {
			projects,
			posts,
		},
		revalidate: 60,
	};
}

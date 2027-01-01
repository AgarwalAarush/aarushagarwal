---
notebook:
  subtitle: Search relevance
  context: ML Engineering
  bullets:
    - Cut median rewrite latency by 23% while matching search quality.
    - Improved Merchant Plus relevance by 11 percentage points with a new reranking objective.
title: Shopify
category: research
ranking: 2
subtitle: Search ranking and inference
description: I deployed a query rewriting model that cut median latency by 23% while matching the production model’s search relevance.
headline: Making the first step of search faster
---

### Before the results appear

When someone types a few words into a search box, those words might name a store, a product, or both. A model rewrites the query before the ranking system decides which products to show. At Shopify, that model handles about 500 million queries a day.

My job was to make it faster without giving up search quality. I trained and deployed a smaller model, then worked through the cost of running it on the GPUs serving production traffic.

### Two parts of the same request

The model first reads the shopper’s query in parallel. Then it generates a rewrite one token at a time. The best way to speed up the first step wasn’t necessarily the best way to speed up the second.

I used FP8 for the first pass and custom INT8 kernels for decoding. CUDA Graphs reduced the work of launching those kernels repeatedly. I tested the changes across loads on NVIDIA B200 MIG slices, comparing them with Shopify’s tuned inference stack.

**Median latency fell by 23%.** The smaller model matched the search relevance of the live model.

### When the shopper names a store

I also worked on a different failure mode. A perfectly reasonable product match can still be a bad result when someone asks for a specific merchant.

I built a way to add training objectives to our reranker and used it to teach the model to recognize merchant intent. The change improved the Merchant Plus relevance metric by **11 percentage points**. The same machinery can take other signals, including high-quality clicks.

### Learning from failed rewrites

I built a pipeline that finds failed rewrites in production and turns verified failures into preference pairs. That gives the next training run concrete examples of when one rewrite serves a shopper better than another.

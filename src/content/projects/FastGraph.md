---
notebook:
  subtitle: Particle reconstruction
  context: First author
  bullets:
    - Used PCA to skip candidates while keeping exact nearest neighbors.
    - Cut GravNet’s forward pass from 5.26 s to 325 ms at the highest pileup tested.
subtitle: "Exact GPU graphs for particle physics"
summary: "I developed the PCA search method and optimized CUDA kernels. A full GravNet forward pass fell from 5.26 s to 325 ms at the highest pileup tested."
headline: "Building exact neighbor graphs on a GPU"
title: "FastGraph"
category: "research"
description: "Exact GPU neighbor graphs for geometric deep learning. Up to 16.2× faster full-model GravNet inference than FAISS FlatL2."
paper: "https://arxiv.org/abs/2511.10442"
github: "https://github.com/AgarwalAarush/FastGraphCompute"
technologies:
  - C++
  - CUDA
  - PyTorch
  - PCA
  - Exact kNN
  - Geometric Deep Learning
---

### The Bottleneck

Geometric deep learning models work with data that does not fit a regular grid: point clouds, particle-detector measurements, and other collections of objects with spatial relationships. A nearest-neighbor graph gives these models a local structure to learn from, connecting each point to the points closest to it in feature space.

In dynamic graph networks such as GravNet, those features change as the model learns, so neighborhoods are rebuilt during each forward pass. Graph construction is a recurring computational cost. Exact brute-force k-nearest-neighbor search checks every candidate pair, and that work grows quadratically with the number of points.

FastGraph accelerates this step by organizing points into spatial bins and skipping regions that cannot contain a closer neighbor. The challenge is making that search efficient as the feature space grows, while retaining exact neighbors and fitting into a GPU-based learning pipeline.

### The Engineering

**Adapt the search to the data.** Binning along a few original coordinates can work well when those axes capture useful structure. When they do not, the search may still have to check many candidates. The PCA extension estimates an orthonormal basis from a sample of points on the GPU, then projects the data into a compact search space. The evaluated HGCAL configuration uses three binning dimensions for eight-dimensional inputs.

```fastgraph-pca-embed
```

**Keep the distance metric intact.** The projection organizes the search; neighbor distances are calculated using all of the original features. Points are grouped and sorted into bins, and the search traverses expanding shells around each query while maintaining its closest neighbors. Separate graphs are kept apart through row splits, so points from different graphs cannot become neighbors.

**Skip candidates with a valid bound.** An orthonormal projection cannot increase Euclidean distance. This makes the distance to an unvisited projected bin a lower bound on the distance to its points in the original space. Once the bound for every unvisited bin exceeds the farthest selected neighbor’s distance, the search can stop. The pruning rule preserves exact neighbors in exact arithmetic; floating-point behavior was checked against brute-force references across multiple dimensions and neighborhood sizes.

```fastgraph-binstepper-embed
```

**Specialize the CUDA implementation.** The binning kernels specialize on 2–5 dimensions at compile time, enabling fixed-size storage and loop unrolling. Keeping the binning space small limits grid and traversal costs even when the input has more features. This combines an algorithmic reduction in candidate checks with kernels tailored to the supported search configurations.

**Connect the kernels to PyTorch.** C++ operator registration and autograd support let the graph-building operations participate in a learning pipeline. Gradients propagate through selected distances and input coordinates, while discrete neighbor indices remain fixed for each forward/backward pair. The axis-aligned path also supports TorchScript; the PCA wrapper runs in eager mode.

### My Role

I developed the **PCA-based search extension**, rewrote and optimized selected **CUDA kernels**, and **rewrote the paper from the ground up as first author**. This work builds on Jan Kieseler’s original kernels and early manuscript.

- **Algorithm development.** Developed the compact, data-adaptive search extension and its use of projected bounds with full-dimensional distance calculations.
- **GPU performance engineering.** Reworked selected kernels around compile-time specialization and optimized their performance across the supported binning dimensions.
- **Framework integration.** Worked on C++ operator registration, autograd, and TorchScript support for the axis-aligned path, with changes [merged into FastGraphCompute](https://github.com/jkiesele/FastGraphCompute/commit/e159744371356426903b99c57a29cbae6f80de3d).
- **Paper and analysis.** Rebuilt the manuscript’s method explanation, exactness argument, experimental analysis, and discussion of where the approach performs well and where it does not.

### Performance

**From faster graphs to a faster model.** FastGraph delivered the lowest median forward-pass latency across all five tested pileup levels on a four-layer GravNet calorimeter-reconstruction model. At pileup 200, the full forward pass ran in **325 ms**, **16.2× faster than FAISS FlatL2** and **9.8× faster than cuVS brute force**.

Each forward pass rebuilds the neighbor graph on learned coordinates at every layer. Times are medians over eight events on one NVIDIA A100 80 GB PCIe. Against the same FastGraph pipeline with axis-aligned bins, PCA orientation alone cut median forward latency by **15.5–17.8%** across the five pileup levels.

**The speedup carries through training.** At pileup 200, a complete training step took **1.433 s**, **4.6× faster than FAISS FlatL2** and **3.1× faster than cuVS brute force**, with two timed steps per method. Each step included fresh graph construction, the forward pass, loss, backward pass, and optimizer update.

**Scaling to five million points.** In a separate single-segment graph construction benchmark on CMS HGCAL-derived detector features, FastGraph was **41.23× faster than FAISS-GPU** and **19.41× faster than cuVS brute force**.

That comparison uses **5 million points, 8 features, and 40 neighbors per point** in a single graph segment on one **NVIDIA A100 80 GB PCIe GPU**, with FP32 coordinates, CUDA 12.1, and PyTorch 2.5. Each exact method solves the same nearest-neighbor task.

| Exact method | Graph construction time |
| --- | ---: |
| **FastGraph with PCA** | **7.5 s** |
| cuVS brute force | 146 s |
| FAISS-GPU IndexFlatL2 | 310 s |

Times are rounded medians of seven repetitions; speedups use the unrounded medians. The timed region includes PCA estimation, projection, bin construction, and search, with inputs already on the GPU. Data transfer and downstream training are outside that measurement.

Across the evaluated 2–10-dimensional HGCAL workloads at 5 million points and 40 neighbors, the reported **geometric-mean speedup over FAISS-GPU is 10.4×**. This is a graph-construction result, separate from the full-model benchmarks.

![Figure 1 from the FastGraph paper. On a log scale, the FastGraph curve sits below all four comparison backends at every tested pileup level from 40 to 200.](/generated/fastgraph/paper-figure-1-gravnet.png)

*Figure 1 from the revised FastGraph manuscript. Median full-model forward latency across five pileup levels, with eight events per point. At pileup 200, FastGraph ran in 325 ms versus 5.26 s for FAISS FlatL2. The open CAGRA marker is a follow-up on a second A100 node.*

### Engineering Tradeoffs

**Data geometry determines how much work can be skipped.** PCA is useful when a compact subspace captures structure that makes pruning effective. On isotropic data, there may be little useful structure to exploit, and optimized brute force can be faster.

**A more elaborate index has its own cost.** PCA fitting and projection add overhead, especially for small graphs. Increasing the number of binning dimensions can make the search more selective, but also increases grid size and traversal work. The three-dimensional configuration reflects that balance for the evaluated workload.

The full-model and single-segment results answer different questions. End-to-end speedups depend on how much time the model spends rebuilding graphs, as well as the size and geometry of those graphs.

[FastGraph on arXiv](https://arxiv.org/abs/2511.10442) · [Explore the implementation](https://github.com/AgarwalAarush/FastGraphCompute)

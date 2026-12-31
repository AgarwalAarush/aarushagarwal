---
title: FlashInfer
category: research
ranking: 4
subtitle: GPU kernel caching and memory safety
description: I built a persistent kernel cache that cut first-call time from 330 ms to 40 ms on a Blackwell workload.
headline: Keeping compiled GPU kernels across restarts
visual: cache
github: https://github.com/flashinfer-ai/flashinfer/pulls?q=is%3Apr+author%3AAgarwalAarush
---

### Starting over

A new process could spend hundreds of milliseconds compiling a GPU kernel that the previous process had just used. For FlashInfer’s MXFP8 matrix multiplication runners, the compiled result lived only as long as the process.

I added a disk cache for CuTe DSL kernels. If the next process has a compatible kernel on disk, it can load it directly.

### Knowing when to recompile

A cache hit is useful only if the compiled code is still correct for this GPU. I made the keys architecture-specific and added source-based invalidation. A source change or an incompatible cached kernel sends the runner back through compilation.

On a Blackwell warp split-K workload, the first call went from **330 ms to 40 ms**. Across my warm GEMM autotuning tests, persistent caching cut tuning time by **45%**.

### A separate memory bug

I also investigated memory corruption in Gated DeltaNet prefill under CUDA MPS. The number of streaming multiprocessors available to a process did not reliably bound their hardware identifiers. Using the count alone to size a workspace could put a write outside the allocation.

I built a cached device probe to size that workspace from the hardware ID bounds while preserving CUDA Graph capture compatibility.

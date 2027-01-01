---
title: FlashInfer & SGLang
category: research
ranking: 4
subtitle: GPU inference kernels
notebook:
  subtitle: LLM inference
  context: Open source
  bullets:
    - Cut MXFP8 first-call latency from 330 ms to 40 ms.
    - Fixed GPU memory corruption in Gated DeltaNet.
description: In FlashInfer, I cut first-call latency from 330 ms to 40 ms on Blackwell and fixed a GPU memory corruption bug in Gated DeltaNet.
headline: Reusing compiled kernels in FlashInfer
visual: cache
flashinfer: https://github.com/flashinfer-ai/flashinfer/pulls?q=is%3Apr+author%3AAgarwalAarush
sglang: https://github.com/sgl-project/sglang/pulls?q=is%3Apr+author%3AAgarwalAarush
---

On a Blackwell GPU, the first call to FlashInfer’s MXFP8 matrix multiplication kernel took **330 ms**. Restart the process and you paid the same cost again, even if the code and hardware were identical.

I built a persistent cache for compiled CuTe DSL kernels. Loading the kernel from disk brought that first call down to **40 ms** on the warp split-K workload. Across my warm GEMM benchmarks, the cache also cut autotuning time by **45%**.

### Knowing when to recompile

A cache hit is useful only if the compiled code is still correct for this GPU. I made the keys architecture-specific and added source-based invalidation. A source change or an incompatible cached kernel sends the runner back through compilation.

### When GPU IDs skip a number

I traced a memory corruption bug in FlashInfer’s Gated DeltaNet prefill to the way it allocated GPU workspace. The kernel reserved one slot per streaming multiprocessor and used each multiprocessor’s hardware ID as an index.

Under CUDA MPS, those IDs can have gaps. A process with access to four multiprocessors, for example, might see an ID greater than three. Writing to that slot would run past the end of a four-slot allocation.

I built a cached device probe to size that workspace from the hardware ID bounds while preserving CUDA Graph capture compatibility.

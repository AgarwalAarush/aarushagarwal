---
ignore: true
title: SGLang
category: research
ranking: 5
subtitle: Benchmarking GPU kernels
description: I fixed a timing error and cache bias in the FP8 tuner. The new configuration cut kernel latency by 7.7% on an RTX 4090.
headline: When the benchmark picks the wrong kernel
visual: tuning
github: https://github.com/sgl-project/sglang/pulls?q=is%3Apr+author%3AAgarwalAarush
---

### An unfair head start

A GPU autotuner tries several ways to perform the same operation and keeps the fastest. That only works when every candidate runs under comparable conditions.

In SGLang’s block-wise FP8 matrix multiplication tuner, data left in the L2 cache could give a later candidate an advantage. I also found a factor-of-ten error in the latency measurement.

### Measuring the winner

I corrected the timing and cache handling, then evaluated the configuration the tuner selected. On a controlled RTX 4090 workload, the new configuration reduced kernel latency by **7.7%**. That number measures the kernel itself, separately from the time the tuner spends searching.

### Making the reference fit

In a separate mixture-of-experts benchmark, the reference computation could run out of memory before it had a chance to check the optimized result. I reduced peak memory use for the 384-expert reference by **61%**, bringing the benchmark onto a single GPU.

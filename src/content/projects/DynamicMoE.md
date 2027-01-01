---
notebook:
  subtitle: Continual learning
  context: CMU LTI
  bullets:
    - Testing when to add new experts as a language model learns.
    - Building agents to design, run and evaluate experiments.
title: Dynamic MoE
category: research
ranking: 3
subtitle: Continual learning at CMU
description: I study when to add new experts to a language model so it can learn unfamiliar tasks while retaining its reasoning skills.
headline: When should a language model grow?
visual: routing
website: https://www.cs.cmu.edu/~cxcscmu/
---

### Learning without losing ground

In [Chenyan Xiong’s group](https://www.cs.cmu.edu/~cxcscmu/) at Carnegie Mellon’s Language Technologies Institute, I work on a problem with two scoreboards. A model can get better at the new material we train it on while quietly losing the ability to solve problems it used to handle.

That makes a gain on the new task difficult to interpret in isolation. I want to know what changed on both sets of problems.

### Giving new data its own capacity

In a mixture-of-experts model, a router chooses which parts of a network to use for each input. I’m exploring what happens if the set of available experts can grow when the model encounters data far from its training distribution.

The question is when that extra capacity helps enough to justify its cost. I compare adaptive models with dense baselines, measuring both task performance and reasoning after continued training.

### Running the experiments

I’m building research agents that propose a change to the model, run the experiment, and evaluate the resulting checkpoint. I’m testing the approach across vision, clinical data, and financial time series. The work is ongoing.

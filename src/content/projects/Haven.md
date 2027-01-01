---
notebook:
  subtitle: Real-time hospital monitoring
subtitle: "Hospital coordination"
summary: "We put voice handoffs and live alerts on a 3D ward map. Haven also won the Fetch.ai track and Best Startup."
headline: "A shared view of a hospital ward"
title: "Haven"
description: "**1st Place in YC, Fetch.AI Tracks and Best Startup Award at CalHacks 12.0** A multi-agent hospital intelligence platform that coordinates autonomous AI agents for patient monitoring and clinical decision support."
github: "https://github.com/scrappydevs/haven"
demo: "https://www.youtube.com/watch?v=sxdgpbTRsMs"
devpost: "https://devpost.com/software/haven-536r1q"
visual: "/generated/portfolio/haven.webp"
conceptAlt: "Haven night shift welcome screen with an illuminated hospital in blue halftone and an Open ward button"
image: "/images/haven/haven.png"
images:
  - "/images/haven/haven.png"
  - "/images/haven/tech-stack.png"
ranking: 4
homepage:
  result: "1st in YC track at CalHacks"
  award: "1st Place, YC + Fetch.AI · Best Startup · CalHacks 12.0"
  competitionScale: "Among 2,000+ participants"
  cardImage: "/generated/portfolio/haven-preview.webp"
  cardImages:
    - "/images/haven/tech-stack.png"
    - "/images/haven/haven.png"
  metric: "Multi-agent"
  metricLabel: "hospital intelligence"
technologies:
  - Fetch.ai
  - Anthropic Claude
  - OpenAI (Whisper, TTS)
  - LiveKit
  - Supabase
  - Three.js
  - OpenCV
  - Silero VAD
  - FastICA
  - Groq
  - WebSockets
  - Next.js
---

The idea for Haven came from a hospital stay in our family. After a long wait for a nurse, there was often another wait while they pieced together what had happened. We wanted the nurse to have that context on the way to the room.

At **CalHacks 12.0**, we built a prototype that puts patient requests, video alerts and voice handoffs on one floor plan. Haven won the **YC and Fetch.ai tracks** and **Best Startup**.

### Following a call from a patient

A patient describes what’s wrong out loud. The voice agent asks follow-up questions, then turns the conversation into a short handoff. We kept details like the location and intensity of pain in the summary so a nurse could pick up the thread without replaying the conversation.

We streamed audio over **LiveKit**, transcribed it with Whisper and used Silero to detect pauses. Getting the timing right took some work. A pause in the middle of a sentence could make the agent jump in early. Longer conversations posed another problem, so we compressed earlier turns into a running summary.

### Mapping a request to a room

A nurse could ask Haven to show every room with an active alert and summarize one patient’s requests from the last six hours. That single question required two lookups. Claude queried the Fetch.ai agents for alerts and retrieved the conversation history from Supabase.

We rendered the ward in **Three.js**. As results came in, Supabase sent room updates over WebSockets so other nurses looking at the map could see the same changes.

![Haven voice, monitoring and ward map architecture](/images/haven/tech-stack.png)

### Estimating a pulse from video

We also experimented with estimating heart rate from subtle changes in skin color. Our OpenCV pipeline tracked a patch of forehead at roughly 30 frames per second. We normalized the red, green and blue channels over a rolling eight-second window and used **FastICA** to separate the pulse signal from other variation.

Running that computation alongside the audio and map updates could stall the interface. We moved the vision pipeline onto a background thread so the map could keep responding while the next window was processed.

### Monitoring demo

![Haven emergency monitoring demo](https://raw.githubusercontent.com/scrappydevs/haven/94fba7293a4f9bc1f4833c7fb8d0dafc5b147a0c/Haven%20Seizure%20Example.gif)

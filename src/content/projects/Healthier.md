---
notebook:
  subtitle: At-home care for seniors
subtitle: "At-home check-ins"
summary: "We built a voice journal and an on-device pill scanner for older adults using an iPhone."
headline: "Connecting daily check-ins to clinical care"
title: "Healthier"
description: "**2nd Place in Healthcare at NexHacks** An AI-powered care layer that makes senior care observable through multimodal sensing, real-time feedback, and clinician-facing risk insights."
github: "https://github.com/scrappydevs/healthier"
demo: "https://www.youtube.com/watch?v=taJw4XDSlKU"
devpost: "https://devpost.com/software/healthier-w0baus"
visual: "/generated/portfolio/healthier.webp"
conceptAlt: "Healthier voice check-in framed by six hand-drawn objects from a morning routine"
image: "/images/healthier/healthier.png"
images:
  - "/images/healthier/healthier.png"
  - "/images/healthier/tech-stack.jpeg"
ranking: 3
homepage:
  result: "2nd in Healthcare at NexHacks"
  award: "2nd Place, Healthcare · NexHacks"
  competitionScale: "Among 1,500+ hackers"
  cardImage: "/generated/portfolio/healthier-preview.webp"
  cardImages:
    - "/images/healthier/tech-stack.jpeg"
    - "/images/healthier/healthier.png"
  metric: "Multimodal"
  metricLabel: "home-to-clinic signals"
technologies:
  - YOLOv8
  - LiveKit
  - Pose Estimation
  - CoreML
  - Edge Computing
  - Three.js
  - iOS
---

A care plan might say to take a pill after breakfast and do a set of exercises. By the next appointment, it’s hard to remember which mornings went well, which doses were missed and when an exercise started to hurt.

At **NexHacks**, we built Healthier around a morning routine. Older adults can speak into a journal, scan a medication or use the camera during exercises. The prototype placed **second in the healthcare track**.

### A voice journal for the care team

Someone might mention a sore knee in the middle of a story about yesterday’s walk. We wanted to keep that detail without asking them to fill out a pain questionnaire every morning.

We streamed the check-in over **LiveKit** and transcribed it with Whisper. We then extracted changes in symptoms and mentions of missed doses into a summary a caregiver could read alongside the daily plan.

### Running vision on an iPhone

We collected and annotated pill images, trained a custom **YOLOv8** detector and converted it to **Core ML**. That let us run the scan directly on an iPhone, even offline. A scan records what the camera saw. It can’t establish whether someone took the medication.

For physical therapy exercises, we used pose estimation to track joint alignment through a movement. The phone could give feedback while the person was still doing the exercise.

![How the iPhone, voice journal and caregiver view connect](/images/healthier/tech-stack.jpeg)

### What the caregiver sees

The caregiver view brings the check-ins, meals and exercise sessions together on a timeline. We used Supabase to synchronize updates over WebSockets and Three.js to show activity by room.

One missed check-in is ambiguous. Seeing several missed sessions alongside a journal entry about knee pain gives a caregiver something specific to ask about on the next call.

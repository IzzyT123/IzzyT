/** Shared date for the “AI product engineer focus” timeline milestone. */
const ROLE_AI_PRODUCT_SORT_DATE = "2023-07-01";

/** Append to demo MP4 URLs when you replace a file under `public/demos/` so clients fetch the new clip (increment the number). */
const DEMO_MP4_CACHE = "?v=2";

/** Media shown in the demo shelf and optional timeline thumbnails. Replace poster/video files in `public/demos/` as you capture real footage. */
export type ProjectDemoMedia =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; alt: string; poster: string };

export type ExperimentEntry = {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly period: string;
  readonly sortDate: string;
  readonly summary: string;
  readonly body?: string;
  readonly urlKey?: string;
  readonly demoId?: string;
  readonly media?: ProjectDemoMedia;
  readonly tags?: readonly string[];
  readonly monthly?: boolean;
};

export type PostEntry = {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly date: string;
  readonly excerpt: string;
  readonly body: string;
  readonly tags?: readonly string[];
  /** Optional narration. `words` points at a per-word timings JSON for highlighting. */
  readonly audio?: {
    readonly src: string;
    readonly words?: string;
  };
};

export const site = {
  name: "Izzy Thomson",
  role: "Building AI agents for big companies as Head of AI at Issoria. Shipping my own AI apps on the side and posting what I learn.",
  motto: "Demo, don't memo.",

  /** Hero / footer button — opens LinkedIn profile. */
  contactCta: "Get in touch",

  links: {
    linkedin: "https://www.linkedin.com/in/izzy-thomson-0b286b23/",
    x: "https://x.com/IzzyT_com",
    xHandle: "@IzzyT_com",
    github: "https://github.com/IzzyT123/",
    changeable: "https://changeable.ai",
    issoria: "https://www.issoriachange.com",
    gptBuilderPro: "https://chatgpt.com/g/g-VJPtFG34T-gpt-builder-pro-4-0",
    degpt: "https://degpt.app",
    canimate: "https://canimate.com",
    skimless: "https://skimless.com",
    calleGuiriYoutube: "https://www.youtube.com/channel/UCcN5pZzF_ofPQGgWQQFRTRQ",
    calleGuiriInstagram: "https://www.instagram.com/calleguiri/",
    calleGuiriTiktok: "https://www.tiktok.com/@calleguiri",
  },

  now: {
    heading: "What I do now",
    intro:
      "I own product delivery and architecture for enterprise AI change tooling—from discovery through deployment—while helping leaders adopt AI responsibly.",
    bullets: [
      "End-to-end delivery: problem discovery, UX, data models, workflows, and shipping features users rely on.",
      "LLM systems: retrieval, tool use and agents, structured outputs, guardrails, and production safety practices.",
      "Reliability: prompt versioning, offline and online evaluation, monitoring, red-teaming, and human-in-the-loop review where it matters.",
      "Partnership: working with senior stakeholders on adoption, governance, and how teams actually use AI day to day.",
      "Engineering velocity: AI-assisted development for prototyping, tests, and refactors—without skipping rigor.",
    ],
  },

  changeable: {
    heading: "ChangeAble.ai",
    summary:
      "Enterprise AI for change and transformation teams—turning documents and stakeholder context into draft deliverables and connected workflows, with governance appropriate to serious programs.",
    testimonialNote:
      "Customer stories and testimonials live on the product site; this page links out rather than repeating them.",
    phases: [
      {
        sortDate: "2024-02-01",
        date: "Feb 2024",
        label: "Custom GPTs",
        detail:
          "Structured outputs into Excel templates—early prototypes that proved the workflow.",
      },
      {
        sortDate: "2025-02-01",
        date: "Feb 2025",
        label: "Web app",
        detail:
          "Shipped ChangeAble.ai as a product experience—iteration, UX, and foundations for scale.",
      },
      {
        sortDate: "2026-04-01",
        date: "Apr 2026",
        label: "Client deployments",
        detail:
          "Internal builds for Issoria clients: ChangeAble IP plus consulting to deliver AI-powered internal tools across Copilot, Claude, Amazon Quick, and clients' own AI platforms.",
      },
    ],
    clientPlatforms: [
      {
        name: "Microsoft Copilot",
        tag: "M365 · Copilot Studio",
        detail:
          "Building M365 Copilot agents and Copilot Studio workflows wired into SharePoint, Teams, and locked enterprise templates.",
      },
      {
        name: "Claude",
        tag: "Anthropic · Skills",
        detail:
          "Designing Anthropic Claude agents, custom skills, and structured document pipelines for large-scale transformation programmes.",
      },
      {
        name: "Amazon Quick",
        tag: "AWS · Enterprise",
        detail:
          "Deploying enterprise AI assistants, knowledge workflows, and automation inside Amazon Quick and AWS environments.",
      },
      {
        name: "Clients' Internal AI Tooling",
        tag: "Private VPC · Custom",
        detail:
          "Configuring bespoke multi-skill agents and internal apps inside clients' proprietary GPT and AI platforms when data cannot leave their boundary.",
      },
    ],
    /** Change Management Institute article that mentions Issoria / ChangeAble among AI tools for change professionals. */
    cmiFeaturedArticle: {
      /** Approx. publication / promotion window (CMI blog; LinkedIn toolkit post ~Apr 2025, ~1y before Apr 2026). */
      sortDate: "2025-04-22",
      title: "5 AI Tools for Change Managers",
      excerpt:
        "Commissioned by the Change Management Institute—Declan Foster highlights tools change professionals can use today, including Issoria’s AI Change Impact Assessment and how AI can support (not replace) your work.",
      href: "https://change-management-institute.com/5-ai-tools-for-change-managers/",
      hrefLabel: "Read the article",
      attribution: "Declan Foster · Change Management Institute",
    },
  },

  /** Approximate public launch in the ChatGPT GPT era (for timeline anchor). */
  roleAiProduct: {
    sortDate: ROLE_AI_PRODUCT_SORT_DATE,
    title: "Head of AI at Issoria",
    detail:
      "Moved into owning ChangeAble.ai delivery: LLM systems, product architecture, and enterprise adoption.",
  },

  gptBuilderPro: {
    heading: "GPT Builder Pro 4.0",
    /** Custom GPTs / GPT Builder era launch window. */
    launchSortDate: "2023-11-10",
    summary:
      "A custom GPT for building better custom GPTs—shipped early in the ChatGPT GPT era and refined from real usage.",
    stats: [
      { label: "Conversations", value: "100K+" },
      { label: "Rating", value: "4.4★" },
      { label: "Ratings count", value: "1K+" },
    ],
  },

  experiments: {
    heading: "Experiments",
    intro:
      "Monthly public builds and side projects—ship, learn, write up. Each link goes to the live product or a short write-up.",
    items: [
      {
        id: "calle-guiri",
        slug: "calle-guiri",
        name: "Calle Guiri",
        period: "Nov 2026",
        sortDate: "2026-11-08",
        summary:
          "A short-video course in Spanish from Spain, for English speakers. Every video is made with code and AI voices, and it posts one a day on YouTube, Instagram, TikTok and Facebook.",
        body: `Calle Guiri started as a way to help my own Spanish stick. I'm learning Spanish from Spain, languages have never come easily to me, and I'd just found I could make motion videos with code and voiceovers with text-to-speech. So I made one video for myself. It helped, so I made more.

Then it grew. I used AI to research how well-known courses teach Spanish to English speakers and how people learn best from video, tested a few designs, and planned a first course: 40 short videos at A1.1 level. It seemed a shame not to share them, so on 8 November I put them on YouTube, Instagram, TikTok and a Facebook Page, one a day at 18:00 UK time.

Each lesson follows the same pattern: Míralo, Dilo, Úsalo (see it, say it, use it). A drawn cast of neighbours on one street in Spain teaches the phrases, and every video ends with a chart worth saving. Everything is built with code in Remotion, with ElevenLabs voices. No AI video models.

Most of the running is automated. Scheduled tasks post each episode with its own cover, title and caption, reply to comments, and read the numbers from each platform every evening into a dashboard. A weekly review turns those numbers into one change to test in the next batch of videos, such as a new hook or where the answer lands. The full course is planned from A1.1 to C2.2, which is 240 videos.

I wrote more about how it started in [Human Intelligence](/blog/human-intelligence).

Follow along on [Instagram](https://www.instagram.com/calleguiri/), [YouTube](https://www.youtube.com/channel/UCcN5pZzF_ofPQGgWQQFRTRQ) or [TikTok](https://www.tiktok.com/@calleguiri).`,
        urlKey: "calleGuiriInstagram" as const,
        demoId: "calleGuiri",
        tags: ["video", "language learning", "automation", "remotion"],
        monthly: false,
      },
      {
        id: "skimless",
        slug: "skimless",
        name: "Skimless",
        period: "May 2026",
        sortDate: "2026-05-01",
        summary:
          "Tailored audio updates from the sources you already follow: YouTube channels, newsletters, RSS feeds, docs, and changelogs filtered around what you care about.",
        body: `Skimless is my May 2026 experiment: a way to turn high-signal sources into short audio updates instead of another queue of tabs to skim.

The product asks what topic to track, who the update is for, and what to prioritize or ignore. From there it watches YouTube channels, newsletters, RSS feeds, docs, and changelogs for updates that are worth your attention.

The initial shape is a free weekday audio brief, with paid tiers for more sources, longer daily and weekly updates, shared team briefs, and MCP access so agents can use the same context.`,
        urlKey: "skimless" as const,
        demoId: "skimless",
        tags: ["audio", "agents", "rss", "youtube"],
        monthly: true,
      },
      {
        id: "canimate",
        slug: "canimate",
        name: "Canimate",
        period: "March 2026",
        sortDate: "2026-04-01",
        summary:
          "Branded content from a URL—part of a monthly public build series where I ship experiments, document what I learn, and tighten my craft.",
        urlKey: "canimate" as const,
        demoId: "canimate",
        monthly: true,
      },
      {
        id: "degpt",
        slug: "degpt",
        name: "DeGPT",
        period: "Dec 2025",
        sortDate: "2025-12-01",
        summary:
          "Fix ChatGPT copy-paste for real destinations—email, docs, slides, and more—with an optional Chrome extension. Built as a path to ship on the ChatGPT app platform; submitted when the store opened.",
        urlKey: "degpt" as const,
        demoId: "degpt",
        monthly: false,
      },
    ],
  },

  posts: {
    heading: "Blog",
    intro:
      "Occasional notes on shipping AI products, tooling, and what I learn from monthly builds.",
    items: [
      {
        id: "coded-intelligence",
        slug: "coded-intelligence",
        title: "Coded Intelligence",
        date: "2027-01-01",
        excerpt:
          "Anthropic got ahead by concentrating on code, and I think every company should make a smaller version of the same bet. Notes on everything being code, optimising the whole iteration loop, giving people the result before the process change, models that can now hear, and seven predictions for 2027.",
        body: `Last month, in Human Intelligence, I wrote that AI is making building cheap, and that what's getting harder to copy is people: their trust, their know-how and their character.

Most of my December went on new work with large organisations, and I'm starting to understand how they work on the inside. But when I sat down on New Year's Eve to write up the year, one idea kept pushing to the front. Everything is code. Or at least, everything could be.

So this one is about code, speed and trust, with a few predictions for 2027 at the end that I fully expect to be wrong about in interesting ways.

## Everything is code

My guess is that everything digital will end up being made with code.

I think a big part of how Anthropic got ahead is that they concentrated on code. They had a tiny compute budget compared to OpenAI, so they couldn't train for everything at once. What they seem to have realised is that if a model gets really good at writing code, it gets good at producing almost everything else too, because code can make nearly anything digital. Code is also a much more consistent and controllable way of making things than asking AI to generate them directly. So they could put their resources into getting better at one thing, and that one thing made them better at everything.

I think that's what every company needs to do right now.

There's a lot of noise around AI. There has been for a long time and there will be for a long time to come. Plenty of people will tell you how bad AI is at writing, or images, or video, or whatever they tried last week. But I don't hear many people saying it's bad at writing code. And as time goes on, more and more things can be produced with code.

## Code as a paintbrush

I wasn't an engineer before AI, so I used to think code had quite limited uses. You used it to build apps and websites, and that was about it.

What changed my mind was friends of mine in the world of generative art. They showed me that code was a tool like any other, and that you could use it like a paintbrush if you wanted to. That opened my eyes to how many different things code could be used for.

Now most of my work is using AI to write code that automates tasks and workflows, and produces documents and other outputs for organisations with complicated processes. The Spanish channel I wrote about last month is the same idea at home. Every video is made with code, which is a sentence I would not have understood two years ago.

## Optimise the whole loop

If I had to pick one lesson from this year, it would be that speed is everything.

I think everything should be looked at as an iteration loop. The military call it an OODA loop: observe, orient, decide, act, then go round again. Whatever you're trying to achieve, you'll do well if you can go round that loop faster than your competition.

The important bit is that it's the full loop you should be optimising, not one step of it. Don't optimise for the quickest build if it's really slow to get feedback. And don't optimise for the fastest feedback if the thing itself is slow to build and change. The speed that matters is the time from idea to lesson, all the way round.

This is where code really earns its place. Take video. You can arguably make better-looking videos with generative AI right now. But can you edit them easily? Not really. If one detail is wrong, you're often starting again and hoping. With a video made by code, I can change a word, a colour or the timing in seconds, for almost nothing. When you're trying to get better through lots of small changes, being able to edit is worth more than being impressive on the first go.

So my rule now is to design around the shortest full loop, and that usually means using code instead of other kinds of generative AI. Then I just build. I try not to overthink it. Build, learn, apply what I learned, and go again.

The last step is getting AI and agents to speed up the loop itself, and to automate as much of my own process as possible. That's partly about saving time. It's also about motivation. When more of the process runs itself, it's much easier to keep doing the things that compound.

## Build before the models are ready

Sam Altman has talked about building things that will get better as the models get better. For me, that means building things that better coding will improve.

So I try to get jobs done with code, or make the thing with code, even when the models aren't quite there yet. They will be. And if you've already built it before the models can do it well, you get a window where you're ahead of everyone else the moment they can.

This is what I've been doing, and I'm going to keep doing it. I push AI at things it can't quite do yet, so that when it can, I'm already there. It's a bit like queueing outside the shop before it opens. Slightly embarrassing, but you do get in first.

## The work is mostly talking

This month I started working with a very large organisation on a big transformation, and I noticed how the time splits.

Most of the time goes on consulting and communicating. The actual work is much faster. First we have to build trust in the new way of doing things. Then, once we've shown what can be done with AI and what's in it for each person, we can spend more of our time building.

Trust is the hard part, and for a reason I hadn't fully appreciated. A lot of people in large organisations have been burned already. Previous suppliers sold them generative AI tools that gave poor results once they were in the hands of people who weren't used to working with AI. So when I turn up talking about AI, some people have every reason to be sceptical. I'd be sceptical too.

It links back to last month's post. If trust is hard to copy, it's also hard to rebuild once someone else has spent it. So the early weeks go on proving what can be done, and showing each person what's in it for them, before the building really starts.

## Give people the result first

The other thing I've noticed with large organisations is that everyone wants to get their data right before they start with AI.

It makes sense on paper. Good data in, good results out. The problem is that fixing data introduces a lot of change, and the biggest bottleneck to AI adoption is change resistance. People don't like a lot of change. Unless there's serious change management behind it, they'll usually drift back to their old processes.

But there's another way round change resistance. You can give people the end result without asking them to change how they work.

I wrote last month about skills beating agents on adoption, so I won't repeat it all. The short version is that a skill gets picked up in the chat people already use. They don't need to remember what an agent is called, go to a new platform to find it, or learn what it can do.

The same idea works with data. Inside an organisation, we can use skills and agents to do quite manual things with messy data, so that the outputs are still high quality and consistent. People get used to the better result. And that's the point where it becomes much easier to change the data, because they've already adopted the new outcome. If they don't go along with the data changes, they have to go back to the old, slow way of working, and nobody wants that once they've had the better version.

So the order flips. Instead of fixing the data, then changing the process, then hoping people adopt it, you give people the result first and fix the data once they'd rather not go back.

## Models with ears

One smaller note from the month. OpenAI released GPT-6.3 Astra on 11 December, and it can take in audio and video directly, instead of having them turned into a transcript and a few still frames first. From what I've seen, it's very good at design, video and game development too.

The part that got me is that it can effectively watch a video with the sound on. It can connect what's said with the tone, the timing, a background noise and what's happening on screen. For someone who makes videos with code, I think that will be massive going forward.

I waited a long time for AI labs to give these models eyes. Now they have ears. To be clear, they don't actually hear anything. It's pattern-matching on numbers that came from a microphone, the same way they "see" images. But at some point I think they'll be able to take in the world in a way that looks a lot like how we do.

## Everyone becomes a vibe coder

I think 2027 will be the year that everyone becomes a vibe coder.

I'm seeing the small jump from Claude Cowork to Claude Code happen much more often now. People are starting to realise what the models they already have access to can really do. Every big AI provider now has a coding agent, and most large organisations can now give their people access to one.

That's why I think more employees should be buddied up with AI engineers, to solve problems and automate parts of their work together. It's the same two-in-a-box idea from my first post, with the AI engineer as the technical partner.

## Seven predictions for 2027

Since it's New Year, here are my guesses for the next twelve months. I'll look back at them this time next year, probably through my fingers.

1. Videos made with code become the most common type of content on every social media platform.
2. We get the first one-person unicorn. I know this has been predicted before, but I think those predictions were a year or two early. Dario Amodei said 2026, and one company came close, but as far as I can tell it technically has two employees.
3. 5% of digital workers become vibe coders. People who have never written code will move from Cowork to coding, and the big companies that do this well will buddy them up with AI engineers.
4. Skills beat agents at work. The AI people actually use will be the kind that fits into how they already work, with no new platform to visit and no agent name to remember.
5. Companies stop waiting for perfect data before they start with AI. They'll give people a better end result first, then fix the data once nobody wants to go back to the old way.
6. Large organisations move back to Microsoft for AI, through Copilot and Copilot Cowork.
7. Anthropic at least doubles in value.

## Where this leaves me

So here's where December lands.

The thing I'm most sure of is that code is the way in. Anthropic bet on it when they had far less to spend than their competitors, and it seems to have paid off. I think every company, and most people, should make a smaller version of the same bet. Try to get the job done with code, even before the models are fully ready, so you're already there when they are.

Underneath that is speed, and the speed that counts is the whole loop, from idea to feedback to the next version. Code wins most of the time because it's so cheap to change.

And none of it counts for much if people don't trust it or don't use it. So I'm trying to earn trust by proving what can be done, and to get adoption by giving people the better result first and asking them to change later.

Last month I said AI was my hype man. This month it also got ears. If it starts telling me my videos sound great, I'll know it's still the hype man talking.`,
        tags: ["ai", "code", "predictions"],
      },
      {
        id: "human-intelligence",
        slug: "human-intelligence",
        title: "Human Intelligence",
        date: "2026-12-01",
        excerpt:
          "AI is making building cheap, so what's getting harder to copy is people: their trust, their know-how and their character. Notes from two thirds of Web Summit, why skills beat agents on adoption, AI as my hype man, and the Spanish channel I accidentally started one weekend.",
        body: `Last month, in Non-Linear Intelligence, I wrote about the gaps AI fills, and why people who think differently from it, or who know a lot about something, might have the most to gain.

November was a busy one. I went to Web Summit, or at least two thirds of it. I accidentally started a Spanish learning channel. And I noticed just how many of my own gaps I've quietly handed over to AI.

When I read back through my notes, the same idea kept coming up. AI is making building cheap. What's getting more valuable is the stuff that's hard to copy: people, their trust, their know-how and their character.

## Web Summit, minus a day

Day 2 of Web Summit was cancelled because of Storm Charles. The Portuguese government advised against it, with flooding and high winds on the way, so I spent the day I'd planned to run between stages writing up day 1 instead.

I went last year too, and the theme then was that people were the bottleneck for AI. The tech was ready, but organisations weren't.

This year it felt like people might be the moat instead. I wrote about this on LinkedIn at the time, so I'll keep it short. Atlassian's Mike Cannon-Brookes said "our moat is our people" on the main stage. Upwork's Hayden Brown talked about people who work with AI earning more, and AI agents hiring people for the parts they can't do. Glean's Arvind Jain said the hard part is giving AI the context of someone who's done the job for years. The marketing talks said people follow people for their character and their humour. And trust came up again and again.

Day 3 went ahead, and it felt a bit different. I bought a Plaud pendant so I could record the talks instead of scribbling notes, which meant I could actually listen for once.

The creative talks kept coming back to lived experience. The best thing you can do for your creativity with AI is go and live your life, then pull from that. Good stories come from things that actually happened to you. One speaker worried that the bad outcome is people not using their brains.

I hear that worry a lot. My honest take is that everyone seems to think everyone else will stop using their brain. I wrote last month about what I've stopped remembering and what I do more of instead, so I won't go over it again. But I've never met anyone who says they'll personally stop thinking.

There were also robots walking around the venue as if they were attendees. Nobody seemed quite sure whether to make eye contact or offer them a business card.

## Agents need a name badge

The talk that stuck with me most was from GoDaddy's CEO.

His point was that humans on the internet are mostly anonymous, but machines never were. Websites have domain names, IP addresses and certificates, so when you go to your bank's website you can trust it's really your bank. That simple setup is a big part of why the web grew so quickly.

He thinks agents are at the same crossroads. Do we treat them like people and let them stay anonymous? Or like machines, and make them identifiable? GoDaddy has picked identifiable. Register an agent under a domain name and you can check who it belongs to, and even what it's allowed to do, like spend up to $100.

It makes a lot of sense. I also noticed that GoDaddy sells domain names, so it's fair to say they have a horse in this race. If agents don't get tied to the domain system, something else will do that job, and they risk being replaced.

Either way, it links back to something I wrote in August, that the next user of software will be an agent, and last month, that the next buyer might be too. If agents are going to use and buy things for us, we need to be able to trust them. It's the same theme as the rest of Web Summit. Trust is hard to copy, for people and for agents.

The note I scribbled during the talk: agents could build up a trust score through jobs done well, and the ones trusted early would get found more. A bit like reviews, but for agents.

## Skills, not agents

Something that's become clearer to me this month is that the biggest win of skills over agents is adoption.

An agent is something a person has to choose to go and use instead of what they normally do. A skill gets picked up automatically in a Claude chat, and now in Copilot too. So as long as someone already uses chat, nothing about what they do changes. Only the result does.

I think more AI should be designed this way. Useful tools are good. Useful tools that don't ask anyone to change how they work are much better. Anyone who has tried to get a team to adopt a new tool knows how big a difference that is.

It also brings the subject matter expert back in. In my first post I wrote about experts becoming builders, and skills might be the easiest way in. The person who knows the work writes down how it should be done, and everyone who uses chat benefits without having to think about it. If the expert isn't comfortable with AI yet, pair them with someone who is and who speaks the same language, in work terms rather than Spanish.

## The first 80%

Last month I admitted that finishing things is one of my weak spots. I've found a way round it that I didn't expect.

When agents do the first 80% of a task, I'm really driven to do the last 20% properly. Something about seeing it nearly done makes me want to get it over the line. So I give agents the first 80% of lots of tasks, and I finish far more of them than I used to.

I treat them a bit like very efficient interns. They don't do the whole job, but they get me to the part where I'm useful. They also never ask where the good coffee is.

## The confidence comes from Claude

Since reading Alex Karp's comment that I mentioned last month, I've started noticing how much I use AI to fill my gaps.

When you're young, it's good to try lots of things and find out what you're good at and what you enjoy. That's arguably when you don't want AI doing things for you, because it narrows what you try.

As you get older you study fewer subjects, then one, then you get a job and specialise. Specialising is how you get ahead, but it usually leaves gaps elsewhere. Well, it does if you're like me. That's where AI fits.

It turns out I've got lots of gaps, so I'm using AI for a lot.

I'm a very bad multi-tasker, so meeting transcripts with a Claude connector have been life-changing. I can be present in a meeting and still catch everything. I'm good with Excel, but I'm not sure I need to be any more. AI has that covered, so maybe I can make room for something else.

So I'm becoming a generalist again, but one who can still go deep on one or two things.

The bigger change is confidence. I've found myself telling people that Claude is my hype man. I ask whether we can do something, it tells me we can, and then I do it, because why not. Last month I wrote about imposter syndrome keeping people who think differently quiet. For me, it's mostly gone. Some of that is AI's natural optimism, which I've learned to take with a pinch of salt. But mostly it's that trying things has become so cheap that being wrong doesn't really matter.

## Calle Guiri

The clearest example of all this happened over one weekend.

I'm trying to learn Spanish, and languages have never come easily to me. I can now make motion videos with code and voiceovers with text-to-speech, so I thought, why not make a video to help me learn? I made one and it helped. I think putting in a bit of work and owning it made the content matter more, so my brain actually bothered to take it in.

Then it grew, as these things do.

I used AI to research well-respected courses for English speakers learning Spanish, and how people learn best from video. I tested a few designs and came up with a name, Calle Guiri, and a tagline: Spanish from Spain for English speakers. Then I asked AI to plan and make the first course, 40 short videos at A1.1 level.

Once I had 40 videos, it seemed a shame not to share them. So I set up YouTube, Instagram and TikTok channels, and had AI upload the first five and schedule the rest, one a day on each platform. I figured I could follow my own account and watch one a day, and if anyone else found them useful, they could follow along too.

Then I asked AI to plan the full course, from A1.1 to C2.2. That's 240 videos. Scheduled tasks now make a video and thumbnail each day, upload them with a title and description, and reply to comments three times a day. I also built a dashboard that tracks how each platform is doing and feeds that back to the AI daily and weekly, so the videos can get better over time.

In the first 12 hours it got about 700 views, 15 likes, 3 saves, 1 share and 1 follower. I'm choosing to believe the follower wasn't me.

A few days later, the marketing talks at Web Summit said the same thing. Don't let perfection get in the way of progress. Make 100 videos and keep iterating until something works. I'd already signed up for 240.

## Build for yourself

I think the best things to build are things you actually need or want yourself. That way you can't really lose.

At worst, Calle Guiri helps me learn Spanish, and I learn about making content and marketing along the way. At best, I get all of that plus a community of people with the same goal. Maybe it makes money one day, but that doesn't need to be the point. A community is worth a lot in other ways.

I've written about demos over memos since my first post. This is the same idea, pointed at yourself. Instead of spending time working out what would be best, build it, put it out there, see what people think, learn and build more. Building is now so cheap that nobody has to be interested for it to be worth doing. If they are, that's a bonus.

It also ties back to Web Summit. If building is cheap for everyone, a product on its own isn't much of a moat. One talk said that when features are easy to copy, brand matters more, including being clear about what you're not. People follow people. Building things you genuinely care about, in public, seems like a good way to give them something to follow.

## A couple of half-formed ideas

Two things I haven't worked out yet.

The first is reverse GEO. Lots of people are now trying to get AI to recommend their product, mostly through listicles and Reddit threads. I've been wondering whether the same approach could protect a first-mover advantage. If other builders' agents research a business idea and keep finding articles saying the idea doesn't work, maybe they move on to something else. I know it sounds a bit anti-competitive, and it sits close to the line I mentioned last month between writing for AI and trying to trick it. I'm honestly not sure whether it would work, or whether people are already doing it. If you know, I'd love to hear.

The second is open source versus frontier models. Revolut cut its AI spend by 90% by moving to open source models. That deserves a post of its own, so it might be next month's.

And one last thing. I've been toying with writing posts that deliberately use AI tells, like "it's not X, it's Y", to see if they somehow come across as more human. It's not a strategy, it's a cry for help.

## Where this leaves me

So here's where November lands.

AI keeps making building cheaper. I made 40 videos and a whole channel in a weekend, which would have been a silly idea two years ago. When anyone can build, what's hard to copy is people. The expert who writes the skill. The person whose character people want to follow. The trust that makes someone, or some agent, worth dealing with.

For me, AI fills the gaps, does the first 80% and hypes me up enough to try things. What it can't do is decide what's worth building, or care whether I learn Spanish.

Last month I said this blog is my way of showing my working. This month, the working includes 240 Spanish videos. If you see me on TikTok, be kind. Or better still, learn some Spanish with me.`,
        tags: ["ai", "work", "building"],
      },
      {
        id: "non-linear-intelligence",
        slug: "non-linear-intelligence",
        title: "Non-Linear Intelligence",
        date: "2026-11-01",
        excerpt:
          "By default, AI gives you the most common answer, so left to itself it tends to take the obvious route. That might be why it can be such a good partner for people who think differently, and for people with years of experience. This one is for anyone who has ever felt their way of thinking didn't fit.",
        body: `It's been three months since my last post, Software Nobody Opens, where I wrote that the next user of software will be an agent. I've been building more than writing since then, and my notes have piled up.

When I read back through them, most of them come back to one question. Why does AI click so quickly for some people and take longer for others?

I used to think it was mostly about adoption. Who started first, who used it most, who had access to the tools. I still think that matters. But I've started to wonder whether it also has something to do with how our brains work.

## AI takes the obvious route

AI learns from huge amounts of text, and by default it gives you the most likely answer, the one most people would expect. That's incredibly useful. Ask it a clear question and you'll usually get a good answer very quickly.

Left to itself, though, it tends to take the obvious route. It can make surprising connections when you push it, but it doesn't often do that on its own. What it finds harder is noticing when the question itself could be asked differently.

That's the gap I notice most. AI doesn't always know what context it's missing. It won't often ask whether a problem could be framed another way. It won't usually suggest a completely different design for a workflow, or borrow an idea from a totally different industry. Those ideas tend to come from the person using it, and that's where people add so much.

Palantir's CEO, Alex Karp, wrote that two groups of people are safer than most as automation speeds up. The first is hands-on workers, like electricians, plumbers and mechanics. The second is non-linear thinkers, including a lot of people with ADHD, autism and dyslexia.

That second group made me stop, because it matched what I've seen. I'm slightly dyslexic and my brain has always jumped around a bit, and AI has really suited me. One of my teammates has heavy dyslexia and has taken to AI brilliantly too. Two people isn't a study, but it got me thinking.

Here's my theory. AI might be most helpful to people whose thinking is different from its own, because it fills in the gaps they've always had. My brain is good at odd connections and "what if we tried this a totally different way". AI is good at the step-by-step structure I've always found harder. Together, every day, on every task, that adds up to a lot.

Experts have something just as valuable. Someone who has done a job for twenty years already knows where the problems hide. They can give the AI exactly the context it needs, because they've lived it.

So I think two kinds of people have a lot to gain from AI. People who think differently to it, and people who know a lot about something. Both bring what AI can't work out on its own.

## Showing my working

At school I'd often jump to an answer in my head and then have to go back and work out how I'd got there, so I could write my working down. Teachers weren't always impressed.

That pattern has stuck with me. My brain likes jumping between ideas, and that's helped me find some unusual solutions over the years. But there are three things I've always found hard. Showing my working. Making it simple enough for other people to follow. And completing everything I start.

I've been working on those three things on purpose for the last few years, and I'm still working on them. AI helps with all of them, which might be another reason it suits me.

I suspect a lot of people who think this way will recognise it. Great at starting things and seeing possibilities, less keen on the long tail of completing and explaining. That's completely fine. It just helps to know it about yourself. Then you can find systems that help you see things through, or work alongside someone who loves getting things over the line.

## One agent, not six

One of the most useful lessons I've had this year came from working with a client's IT and development team.

I'd designed a solution as one agent. The team asked us to split it into six separate agents, so that if something went wrong, they could see exactly which step had failed rather than it being a black box.

It was a really sensible question. That's how good software has been built for decades. Lots of small pieces, each one easy to test. We went with six.

What I learned is that AI behaves a bit differently to normal software. Splitting it up gave us six sets of instructions to keep up to date, and handovers between agents where information could get lost. In our case it added a lot of complexity. A lot of AI's value seems to come from seeing the whole problem at once.

The team's reason for asking was spot on, though. Being able to see what went wrong really matters. Since then I've been trying other ways to get that. Letting normal code handle the parts that have to be exactly right, like counting or filling in a template. Getting the agent to check its own work against clear rules before it hands anything over. I'm still learning what works best, and I think we're all working it out together.

I think this is going to come up a lot. It's natural to bring what has worked before into something new. I do it all the time. Part of the work over the next few years is figuring out which old rules still apply to AI and which ones need a rethink.

## The people with the most to gain

I've noticed that some people who are close to retirement are more cautious about AI, and their reasons make a lot of sense.

If you only have a few working years left, learning a whole new way of working is a big ask. If your first try gives you a weak answer, it's fair to wonder what the fuss is about. And if your value is decades of knowing how things work, it's natural to have questions about a tool that makes knowledge easier to find. There are also big, fair questions about whether people are still needed and who benefits when everyone becomes more productive, and those don't have clear answers yet.

But this group has something AI really can't copy. Years of context on how organisations actually work, what's been tried before, and why things didn't work out. They're exactly the experts I mentioned earlier.

I genuinely think the people with the most experience have the most to gain from AI, because they have the most to give it. AI also gets better quickly, so what it can do today is only a small hint of what it'll do in two years. I'd love to see more experienced people giving it a go.

## Your next buyer might be an AI

In my last post I said the next user of software will be an agent. I'm starting to think the next buyer might be too.

Large organisations are starting to use AI to score supplier proposals against their scorecards. There's still a human checking the result, but the first reader of your proposal could be an AI. That changes how you might want to write it.

For years the advice has been that visual decks work better than wordy ones, because pictures help people remember complicated messages. AI doesn't need help remembering. It wants all the detail, written clearly, with the most important points at the start and the end.

It also might not fill in the gaps the way a person would. A human buyer might work out for themselves why your approach suits them. An AI might need it spelled out. So it's worth explaining clearly, even if it feels obvious. Matching your proposal to how it'll be scored has always been good advice, and it matters even more now.

Writing clearly so an AI can understand you is just good practice. Hiding instructions in a proposal to steer the AI's decision is prompt injection, and that's a line worth staying well behind.

One more thing on AI projects. Something I see often is a project stalling because the data it needs isn't ready yet. Understanding what data a solution needs, and what data is available, before the project starts makes a big difference. Most of the preparation can be done with approved AI tools inside the organisation's own systems. It just helps to plan it in from the beginning.

## What I've stopped remembering

There's a lot of talk about whether AI stops people learning or using their brains. I use AI for almost everything, so I've thought about this a lot, and I do recognise some of it in myself.

I'm not as quick at recalling facts live in a meeting as I used to be. I've got used to running my thoughts through AI before I answer.

But I'm using other parts of my brain far more. I probably read twenty times more than I did before AI. I take in a lot more information, and the more I take in, the more I find myself linking different things together. When I use AI I try to read its reasoning, not just the answer, and I think that keeps my brain busier than before.

I can't always do that. When I'm coding, I mostly care that it works, so I don't always dig into why the AI did something a certain way. I only go deeper if I'm really curious, or if it's a problem I've been stuck on for ages.

I think of it as information for survival. It's fine to skip a lot of what AI writes. The important thing is not skipping the bits you really need: the assumption that might be wrong, the number that doesn't add up, the part you're responsible for. Knowing which bits matter is a hard skill, and I'm still learning it.

It's also got me thinking about memory for AI. People talk about short-term and long-term memory, but I think it's probably more of a spectrum. I'd love to build a memory system for AI that works like that. Start with a daily memory, and only move things up to weekly, monthly, yearly and decade-long memory if they prove useful. Most of what happens today can be forgotten by next week. A few things should still be there in ten years.

I also think memory might end up separate from the AI apps themselves. At the moment, what an assistant knows about you usually stays inside that one app. Being able to take it with you feels like the natural next step.

## Three in a box

So what might all this mean for organisations adopting AI?

I think non-linear thinking is worth looking for. AI can help with a lot of skills, but it's much harder for it to bring a completely fresh way of looking at a problem. The human skills, like building relationships, matter more than ever too.

In my first post I wrote about two-in-a-box: a subject matter expert paired with a technical partner. The more AI projects I work on, the more I think the best team is actually three people.

- A subject matter expert, who knows the work inside out and where the problems hide.
- A non-linear solution architect, the starter, who sees new ways to solve the problem and designs what to build.
- A completer, who makes sure everything actually gets done, and explains what's been done along the way so everyone can understand it and trust it.

Sometimes those skills are found in one or two people. More often, they're spread across three. So for organisations wanting to adopt AI, I'd start with three-in-a-box.

Each role makes the others better. The expert keeps the ideas grounded in how the work really happens. The starter helps the team see options beyond the way things have always been done. The completer turns a good idea into something that's done, tested and understood. Together, they cover each other's gaps.

The same idea works outside companies too. There are great product builders who'd love help getting their product in front of people, and people with great audiences who'd love something brilliant to share. It would be wonderful to see more of them working together.

## Speak up

This is the part I care about most.

There's a lot of great AI content out there. I think there's room for many more voices, especially from people who think differently.

People with dyslexia, ADHD and autism have often been told they're different. Many of them solve problems in ways nobody else would think of, but they haven't always been encouraged to share that. Imposter syndrome can keep them quiet. I know the feeling.

That's a shame, because a different way of looking at a problem is exactly what AI can't easily produce on its own. The people who think differently are often the ones with something new to say. I really believe the non-linear thinkers who share their thinking in public are going to find a lot of people who want to hear it.

So if that's you, experiment. Use AI to help with the parts you've always found hard, whether that's spelling, structure, seeing things through or explaining your working. Then talk about it. Share how you think and what you've found, mistakes included. Don't worry about getting things wrong. I get plenty wrong, and that's how I learn.

The same goes for anyone with years of experience who hasn't found AI useful yet. You don't need to know everything to start. Your experience is exactly what makes it useful.

## Where this leaves me

So here's where the last three months land.

By default, AI gives you the most common answer. That makes it really useful, and it also means that, left to itself, it tends to take the obvious route. More and more, the value people bring is in steering it somewhere else. Asking whether a problem could be framed differently. Borrowing an idea from somewhere completely different. Knowing from years of experience where the problems hide.

That means some of the people with the most to gain from AI are the ones who think differently from it, and the ones who know the most. Some of them just haven't been told yet how valuable their way of thinking is.

For organisations, I think that means building teams around those differences. An expert, a starter and a completer, working together.

For a long time, a lot of people who thought differently tried hard to fit in. I think this might be the moment where thinking differently really helps.

This blog is my way of showing my working. It's still a work in progress. If you think differently too, I hope you'll start showing yours.`,
        tags: ["ai", "work", "hiring"],
        audio: {
          src: "/audio/Non_Linear_Intelligence.mp3",
          words: "/audio/non-linear-intelligence.words.json",
        },
      },
      {
        id: "software-nobody-opens",
        slug: "software-nobody-opens",
        title: "Software Nobody Opens",
        date: "2026-08-01",
        excerpt:
          "I built an analytics dashboard, then realised my workflow was to turn structured data into charts, screenshot the charts, and ask AI to turn them back into decisions. The next software may be built for agents, judged by the actions it enables, and sometimes deleted as soon as the problem is solved.",
        body: `Last month, in Distributing Intelligence, I wrote about what happens when an organisation captures what it knows and lets AI move the right information to the right person.

This month I have been thinking about what happens next.

Because if all that intelligence arrives as another report for someone to read, another dashboard for someone to check, or another presentation for someone to sit through, we have not removed much work. We have just used the most powerful technology we have ever built to produce paperwork faster.

I think the next shift is from software designed to help humans understand what is happening to software designed to help agents do something about it.

The best software may become software nobody opens.

## The copy-to-markdown moment

DeGPT.ai is still my favourite project for learning because it is so simple. There are fewer places for me to hide my own bad decisions.

As part of building it, I created a full analytics admin console. It had the charts, tables, filters, and reassuring seriousness of a proper software product. I could open it and see what was happening.

Then I noticed what I was actually doing.

I would look through the analytics, take screenshots of the interesting bits, paste them into my AI software development agent, and ask it to analyse what was happening and suggest what I should change.

The data started in a database. I turned it into charts. I turned the charts into screenshots. I gave the screenshots to an AI so it could turn them back into data and tell me what to do.

I had built a tiny Heath Robinson machine with a chart library.

So I added one button: copy to markdown.

The button copies every useful piece of analytics into a format I can paste directly into the agent. It is not as visually impressive as the dashboard. It is much more useful.

The next step is obvious. I should not be copying it at all. The agent should be able to access the data through an API or MCP, combine it with qualitative feedback, external research, the codebase, and the goals of the product, then suggest the next action automatically.

The dashboard is still helpful. I want to be able to check the numbers, challenge the interpretation, and understand why a change is being suggested. But it is no longer the end of the workflow.

It is the human inspection window into a workflow that should mostly happen somewhere else.

## Reports are a very slow API

Most business software has been designed around a human being the final consumer.

Data goes into a dashboard. The dashboard goes into an analysis. The analysis goes into a report. The report goes into a meeting. The meeting produces a decision. The decision becomes a task. Eventually, if everyone still remembers why they started, something changes.

Every arrow adds delay.

AI makes it possible to produce the dashboard, analysis, report, meeting notes, and task almost instantly. But automating every stage of an old process is not the same as designing a better process.

In fact, it may make the problem worse. The cost of producing reports is moving towards zero. The amount of human attention available to read them is not.

A report is useful when it helps someone make a decision, understand a risk, or hold somebody accountable. A report that does none of those things is just data wearing office clothes.

So when I say reporting is dead, I do not mean that measurement is dead. I do not mean visualisation is dead, and I definitely do not mean accountability is dead.

I mean the report should stop being the default destination.

The destination should be an action, a decision, or a clearly recorded reason for doing nothing.

The report can be generated when someone needs to inspect the evidence. The visualisation can appear when a human needs to understand a pattern. The analysis can be preserved so that the decision can be challenged later.

But none of those things has to sit in the middle of every workflow.

Instead of:

Feedback → analysis → report → meeting → decision → action

The useful flow becomes:

Feedback → proposed action → human judgement where required → action → measurement

The analysis still happens. It just becomes working rather than the artefact everyone is waiting for.

## The next user is an agent

We spend a lot of time thinking about user experience. What should be on the homepage? How should the navigation work? Which chart communicates the result most clearly? How many clicks does it take to complete the task?

Those questions still matter when the user is a person.

An agent has different needs.

It does not care whether the chart has rounded corners. It does not need a carefully arranged dashboard. It does not get tired halfway down a table or become distracted because someone has put a red notification badge in the corner.

It needs the complete data, a clear explanation of what the data means, where it came from, how current it is, what it is allowed to do, and how it should report back.

That means software increasingly needs two interfaces.

The human interface lets people understand, question, approve, override, and remain accountable.

The agent interface lets the work move.

For DeGPT, the copy-to-markdown button is the most basic possible agent interface. It works because the product is small and I am manually carrying the context between systems. At a larger scale, the design needs to be more deliberate.

Can the agent access the full state without reading screenshots?

Does it know what each metric actually means?

Can it connect quantitative data to customer feedback and previous decisions?

Can it take a bounded action rather than merely suggest one?

Does every action leave a record?

Can the action be reversed?

Does the agent know when it needs a human?

These may become as normal as the questions we ask about mobile responsiveness or accessibility today.

Someone will inevitably call this Agent Experience, or AX, because no change in technology is complete until it has acquired a two-letter discipline.

The best agent experience will probably be almost invisible. Structured information. Predictable tools. Useful errors. Clear permissions. A complete record of what happened.

Not very exciting to look at. Extremely useful to build on.

## From feedback to execution

I have written before about creating loops where information improves a product or business. What I had not properly noticed was how many human stopping points I was still building into those loops.

The analytics console was one of them.

Imagine the complete version of the DeGPT workflow.

The agent can read all of the quantitative analytics. It can combine them with the qualitative feedback people have submitted. It can research relevant changes outside the product. It can see the codebase and understand the product goals. It can suggest an improvement, explain the evidence, and pass the approved change to a development agent.

The human decision moves from "what do these charts mean?" to "is this the right thing to do?"

That is a much better use of human judgement.

Some changes could happen automatically because they are cheap, reversible, and low risk. Others should require approval. High-risk or strategic changes may still need a proper discussion.

The point is not to remove humans from every decision. It is to stop requiring humans to manually transport information between every stage of the decision.

This applies far beyond software development.

A meeting does not need to become an AI-generated report that nobody reads. It can become a set of proposed actions, routed to the people responsible, with the relevant evidence attached.

Customer feedback does not need to become a quarterly presentation. It can become a product experiment.

Operational data does not need to wait for a monthly review. It can trigger an investigation while the problem is still happening.

The old model treated analysis as a product. The new model treats analysis as part of the machinery.

Humans still need to see enough to trust the machinery. We just do not need to stand inside it moving every cog by hand.

## Software with a best-before date

Once I started questioning who software is being built for, I found myself questioning how long it needs to exist.

We have treated software like a building. It requires a business case, an architect, approval, funding, construction, maintenance, and somebody prepared to defend its existence for the next ten years.

Some software deserves that treatment.

Systems that hold important records, manage identities, take payments, support customers, or operate critical processes need to be reliable and maintained. Long-term needs will still require serious products, SaaS platforms, technical teams, support, security, and governance.

But not every problem is a ten-year problem.

Some software only needs to exist for the length of a programme. Some only needs to survive a project. Some might be useful for a month, a week, or one afternoon.

That software is less like a building and more like scaffolding.

Nobody complains that scaffolding was unsuccessful because it was taken down. Its disappearance is evidence that it completed the job.

As building becomes cheaper, the minimum useful lifespan of software falls with it. If someone can build a tool in an hour that saves three hours of work, it may already have paid for itself. It does not need a product roadmap and an annual user conference.

I think we will end up with at least three broad lifetimes.

Long-term software will still be professionally built or bought, maintained, secured, supported, and governed.

Medium-term software may be built by the person or team with the problem, with technical support and approved infrastructure. It might live for the duration of a client engagement, transformation, internal process, or temporary market need.

Short-term software can be built by the user, solve one immediate problem, and disappear.

Today we already accept this behaviour with spreadsheets. Nobody expects every spreadsheet used to answer a question to become an enterprise platform. AI means those spreadsheets can now become small applications, automations, or agents.

The fact that something contains code does not automatically mean it deserves immortality.

## Disposable does not mean irresponsible

There is an obvious danger here.

A thousand employees building a thousand untracked applications, each with access to sensitive data and no named owner, is not innovation. It is an incident report with a short delay.

Disposable software should mean planned mortality, not disposable responsibility.

The level of governance should depend on what the software can access, what it can change, how many people depend on it, and what happens if it fails. A tool does not become safe merely because its creator promises to delete it on Friday.

Organisations need to give people a safe place to build.

That probably means approved models, secure sandboxes, reusable components, controlled access to data, logging, expiry dates, and a clear route for something temporary to become something permanent.

Every small internal tool could have an owner and a best-before date. When that date arrives, one of three things happens:

- It has finished its job and is deleted.
- It is still useful, so its life is deliberately extended.
- It has become important, so it is professionalised.

The dangerous outcome is not that software gets thrown away. It is that something built by one person on a Tuesday afternoon quietly becomes business-critical, and by Christmas everyone is too frightened to touch it.

A best-before date forces the question.

Is this still useful? Does anyone depend on it? Does it now deserve proper engineering, support, and governance?

That also creates a better way to identify which ideas are worth investing in.

Instead of asking a committee to predict whether an internal product will be valuable, let the person with the problem build a safe version. If nobody uses it, dispose of it. If a whole team starts depending on it, the business case has written itself.

The strongest signal that software should become a product may be that people refuse to let it die.

## Software can be disposable. People cannot.

Organisations should want people to solve their own problems.

The person doing the work can see friction that a central technology team will never see. They know which repeated task is irritating, which handoff fails, which exception ruins the process, and which tiny change would save them an hour every week.

Giving that person the ability to build something changes their relationship with work. They stop being only a user of systems designed elsewhere and become someone who can improve the environment around them.

But the incentive has to make sense.

You cannot create a builder culture by teaching people that every successful automation makes them less necessary. If someone improves or removes part of their role, the reward should be more ownership, better problems, and the opportunity to build again.

The reusable asset is not always the software. Sometimes it is the person becoming better at noticing and solving problems.

That may matter more in a world where the software itself only lives for a month.

## The ability to let go

The falling cost of building changes the value of keeping what we have already built.

When creating the first version was expensive, protecting it made sense. When a replacement can be created quickly, attachment becomes one of the larger costs.

This may be where creative people have an unexpected advantage.

AI attracts people who like logic, systems, and optimisation. But creatives are used to producing drafts, rejecting ideas, changing direction, and separating the work from the final outcome. They know that throwing something away is not always failure. Sometimes it is simply how the better thing appears.

The strongest combination may be creatives who adopt the technology and logicians who become comfortable throwing systems away.

Organisations will need the same ability.

The goal is not constant chaos for its own sake. Nobody benefits from changing tools every morning because somebody on LinkedIn used the word "game-changing" again.

The goal is to reduce the emotional and financial cost of changing direction when the evidence changes.

Success becomes less about whether the first plan was correct and more about how quickly the organisation notices that it was wrong, learns, and moves.

That requires stable goals but disposable routes.

It requires software that can change without the organisation feeling that every previous investment must be defended forever. It requires people who can discard a solution without treating that as a judgement on the person who created it.

The project plan will still exist, mainly so reality has something to ignore.

## Where this leaves me

So here is where the month lands.

Software is gaining a new user and a much wider range of lifespans.

The new user is the agent. It needs structured context, clearly defined tools, permissions, provenance, and a way to act. Humans still need an interface because humans remain responsible for judgement, challenge, and accountability. But we should stop forcing a person to sit between every piece of information and every useful outcome.

At the same time, not every piece of software needs to become a permanent product. Some should last for years. Some should last for the project. Some should solve the problem and disappear.

I still believe maintenance is one of the hardest parts of building software. The answer may not be to maintain everything. It may be to become much more deliberate about what deserves to survive.

We used to treat the dashboard as the finished product. I now think it is often just a window cut into the machinery because humans occasionally need to look inside.

The valuable thing is not what the screen says. It is what changes because the system knew.

The next great piece of software may be something nobody logs into, which solves a problem, leaves behind a clean decision trail, and then disappears.

That is a terrible way to sell annual licences.

It may be a very good way to get work done.`,
        tags: ["ai", "software", "work"],
      },
      {
        id: "distributing-intelligence",
        slug: "distributing-intelligence",
        title: "Distributing Intelligence",
        date: "2026-07-01",
        excerpt:
          "The most underrated benefit of AI for enterprise is the communication it strips out. Not less human contact, but less overhead. Once meetings are recorded and AI gives each person only the parts that matter, silos start to dissolve, and remote work starts to look like the cure rather than the cause.",
        body: `Last month, in Adopting Intelligence, I argued that the real shift is not the adoption of a tool but the move from human to AI-augmented human. This month I want to follow one thread out of that idea as far as it will go, because I think it leads somewhere most people are not looking.

Here is the claim. The most underrated benefit of AI for enterprise is the sheer amount of communication it strips out.

I know how that sounds, especially to the change managers I work with. So let me be precise. I do not mean less human communication. I mean less of the overhead. The standing meeting that exists because nobody trusts the last one to have landed. The email chain that is really a decision nobody wants to own. The hours spent training someone on a process a model could explain on demand. The constant asking up and across for advice, opinions, and sign-off that exists mostly because the information was never where the person needed it.

Strip that out and you do not get a colder company. You get the opposite. The human time left over goes to the things humans are actually for: strategy, judgement, alignment, and the slow work of relationships. We get to talk to each other about where we are going instead of who is doing what by when. We get to spend more of our attention on people and less on process. And the whole organisation moves faster, because the thing slowing it down was never the work. It was the coordination.

## Lines, not people

It is worth being honest about why large organisations are slow, because it is not the reason we usually give.

We talk as if big companies are slow because of bureaucracy, or caution, or culture. Those matter, but they are symptoms. The underlying cause is arithmetic. Every time you add a person, you do not add one new relationship. You add a line of communication to everyone they need to coordinate with. Add enough people and the number of possible lines grows roughly with the square of the headcount. Ten people have a few dozen possible connections. A thousand people have closer to half a million. The work scales in a straight line. The communication required to keep the work coherent does not.

That is why a startup of five can out-manoeuvre an incumbent of fifty thousand despite having a rounding error of the resources. It is not that the small team is smarter. It is that information reaches everyone who needs it almost for free, and in the large company it does not. Most of what a big organisation spends its energy on is fighting the cost of its own internal communication.

And once you see that cost clearly, you start to notice how much of an organisation exists to manage it. Layers of management are a way to route and filter information so that not everyone has to talk to everyone. Departments and functions draw a boundary around a manageable number of lines. Even the meeting is a scheduling hack for getting the right people's information into one place at one time. A surprising amount of what we call structure is really a workaround for communication being expensive, slow, and lossy.

Which means the single largest efficiency gain available to a large organisation is not a better product or a leaner process. It is the ability to move information through itself faster. AI is the first tool I have seen that attacks that directly, instead of adding another channel to an already overloaded system.

I have written before about demos over memos, about turning up with a working prototype instead of an hour of ten people debating the first step. That is one instance of the same move: delete the coordination, keep the outcome. But the deeper version is not about how we make decisions. It is about how information itself travels.

## Recording everything

Start with something small and almost embarrassingly practical. Over the last year, most of my efficiency gains have come from consuming other people's information asynchronously. I watch recordings back at one and a half or two times speed. I have them playing while I work on something else, or running in the background while a long agent task churns away. I take in far more of what is happening across the organisation than I used to, and I spend far less time doing it.

It turns out that, for spreading information, a recording usually beats a presentation. A live presentation costs everyone the same hour at the same time and does not survive the meeting. A recorded Loom, or a Fathom or Teams capture, costs the presenter once and can be consumed by anyone, at any speed, whenever they need it. You lose the ability to ask a question in the moment. You gain back almost all of the man-hours. For a lot of internal communication, that is a trade worth making, and we make it far too rarely.

But watching things back faster is the trivial version. The real unlock is what happens when you connect AI to the recordings.

Organisations can now connect Claude, Copilot, ChatGPT, or their own internal model to their meeting recordings, through MCP or a similar layer. Once that connection exists, two things become possible, and the second one matters far more than the first.

The first is search. You can ask a question and have an agent sift every transcript from the week to find the answer, instead of trying to remember which call it came up on. Useful, but obvious.

The second is distribution. The agent can push information to people who did not know they needed it. That is the part that changes how an organisation feels.

I now get a daily brief assembled from meetings I did not attend. It tells me what came up across other people's and other teams' calls that is likely to be relevant to me, and it links me straight to the timestamp, or to the whole recording on the rare occasions all of it is worth my time. I do not have to watch hours of video. I also do not miss the one exchange buried in someone else's call that changes what I am working on. And I can calibrate it as I go. If it surfaces something useless, I say so. If I find out it missed something, I tell it, and the next brief is sharper.

Sit with that second use for a moment, because it is genuinely new. For most of the history of organisations, the limit on sharing information has not been whether the information existed. It has been that the person holding it had no idea you would want it. Nobody can model what everyone else in the company would find useful. So relevant things stay local, not out of malice, but out of ignorance of each other's needs. An AI that understands both the conversation and what each person cares about can close that gap. It can route the right fragment of a sales call to the product team and the right fragment of a support call to engineering, without anyone deciding in advance that those were connected.

## Silos were a choice

This is where it stops being about efficiency and starts being about silos.

We tend to treat silos as a cultural failing, something to be fixed with reorganisations and away-days. But a silo is mostly just information that never travelled. It is context trapped in a team, a meeting, or a single person's head, because there was no cheap way to move it and no way to know who else it would have helped. Some of it is hoarded deliberately, because in a world where knowledge is power, being the person who knows is a kind of job security. Most of it is simply stranded.

When you record what happens and let AI distribute the relevant parts, both causes erode. The stranded context gets routed to whoever needs it. And hoarding stops working as a strategy, because the information is in the system whether or not any individual chooses to share it. I wrote last month that as intelligence gets cheap, context becomes the last moat. The other side of that coin is that an organisation which captures its own context stops being held hostage to whoever happens to hold it.

What you are really building, quietly, is a layer that records how the organisation actually works. Not the org chart. Not the process map someone wrote two years ago that nobody follows. The real thing: how decisions actually get made, who actually talks to whom, where work actually slows down. That layer is worth more than any single document inside it, and most companies have never had it, because the raw material evaporated the moment each meeting ended.

AI adds one more thing on top. It notices. A person passing on information can only relay what they understood and thought to mention. An agent reading everything can flag the connection nobody saw, the second team hitting the same problem as the first, the customer comment that quietly contradicts the roadmap. Some of that is signal humans miss because no one person sees the whole picture. Some of it is signal humans suppress because surfacing it is not in their interest. The machine has neither limitation.

## The governance work

None of this is free, and the bill arrives as governance.

The moment you start recording, you are responsible for what gets captured. People say things in meetings that should never go near a model: names, client details, personal circumstances, the sensitive specifics of someone's situation. So the process has to change before the technology does. We have had to get disciplined about recordings starting and stopping around the relevant, non-personal part, with the human conversation kept off the record. There are real questions about which team's data is shared with which other team, what sits behind which security level, and who is allowed to query what.

We are lucky to be small. At our size we can share almost everything with almost everyone and protect people simply by not recording the personal stuff in the first place. A large organisation has a harder version of the same problem, and there is genuine work in aligning on what should and should not be captured before any of the benefit shows up. I wrote last month about the technical side of this, the need for a local model that can make sensitive data generic without ever leaking it. The governance side is the human counterpart: deciding, deliberately and in advance, what is even allowed to exist as a recording. The companies that do that piece of work properly are the ones that get to keep the rich data source. The ones that skip it will either leak something they regret or, more likely, get scared and record nothing.

## The remote U-turn

Now the part I have changed my mind about.

If the advantage comes from recording what happens and letting AI move it around, then the question of where people physically sit looks completely different. A remote, recorded organisation digitises its own context by default. Every meeting is already a transcript. Every decision already has a trail. An in-person organisation has its richest context happen in rooms and corridors where nothing is captured, and then wonders why its knowledge keeps walking out of the door.

So here is the claim I did not expect to be making. Remote work, done properly, is the cure for silos, not the cause. We have spent three years assuming the opposite.

I think the return-to-office wave has been driven by a lack of trust far more than by evidence. And the evidence, now that we have a lot of it, does not say what the mandates imply.

Working from home has not collapsed and it has not taken over. Stanford's WFH Research, which has surveyed hundreds of thousands of people, finds it has settled at roughly a quarter of all paid days in the United States, about three times the pre-pandemic rate, and essentially flat since 2023. That is an equilibrium, not a trend on its way somewhere. Employees value the flexibility at around the equivalent of an eight percent pay rise, which is part of why mandates land so badly.

On the question executives claim to care about, performance, the best evidence points the other way. The most rigorous study of hybrid work, a randomised controlled trial of more than 1,600 employees published in Nature in 2024 by Nick Bloom and colleagues, found that letting people work from home two days a week cut quit rates by about a third while having no measurable effect on performance, promotions, or even the lines of code engineers wrote. The managers in that experiment went in expecting hybrid to hurt productivity and came out, on average, believing the opposite.

And when researchers looked at whether return-to-office mandates actually improve the business, they did not find it. A University of Pittsburgh study of S&P 500 firms found that RTO mandates produced no significant change in financial performance or company value, but did produce a significant drop in employee job satisfaction. The mandates were more common at firms with weak recent stock performance. The authors' blunt reading was that they look less like a performance strategy and more like a way for management to reassert control and have someone to blame.

Even the physical evidence shows people quietly voting. Office occupancy, measured by Kastle's badge swipes, plateaued near half of pre-pandemic levels for years. Even the record-setting week at the end of 2025 averaged about 56 percent, with the Tuesday peak around two thirds and Friday down near a third. After every mandate, people optimise for the middle of the week and avoid the edges.

None of this has stopped the mandates, and the ones making the most noise come from some of the strongest companies in the world. Elon Musk told Tesla staff in 2022 to do a minimum of forty hours in the office or be assumed to have resigned, and that anyone who objected should pretend to work somewhere else. He later called working from home morally wrong. Amazon moved to five days from the start of 2025, with Andy Jassy citing culture, collaboration, and invention. JPMorgan followed, and Jamie Dimon dismissed a petition signed by more than a thousand of his own staff in language I will not reproduce in full. Google, Apple, and Meta settled on three days, Disney on four.

It is easy to read that list and conclude the serious companies have decided. But look at what Dimon asked for in the same breath as the mandate. He told the bank to find ten percent of efficiency, and he defined it as ten percent fewer reports, meetings, documents, and training sessions. Read that again. The most forceful return-to-office leader in the world diagnosed his company's problem as too much communication overhead, the exact thing I am arguing AI removes. He is right about the disease. He has reached for the wrong cure. You do not get less low-value communication by putting everyone in the same building. If anything you get more, because proximity manufactures meetings. You get less of it by capturing what matters and letting a machine carry it to the people who need it.

So I think the mandates are a detour. Organisations pulled people back because they did not trust what they could not see, and because they never gave remote work long enough to reveal its real advantage, which only shows up once you record and route information well. My prediction is that this reverses over the coming decade. Not all at once, and not to fully remote everywhere, but back towards remote and hybrid as the default, pushed by the data on performance and attrition, by the cost of all that half-empty real estate, and by employees who, given the choice, keep choosing it. Roughly half of remote-capable workers, in survey after survey, say they would quit or start looking rather than accept a five-day mandate. That is not a workforce that has been persuaded.

## The human side

There is a real cost to all of this, and I do not want to wave it away.

If the machine takes over the transactional communication, the human communication that remains has to get better, and that does not happen by accident. The relationships, the trust, the reading of a room, the goodwill you build up and spend later when something goes wrong: historically we got all of it for free as a by-product of being in the same place. Strip out the transactional reasons to be together and you can accidentally strip out the human ones too. So organisations have to do something they have never had to do deliberately before, which is manufacture connection on purpose. Offsites that exist only to build relationships. Time with customers that is not about closing anything. The deliberate practice of skills that used to develop on their own.

That leaves two open problems, and which one you have depends on where you sit. If you are remote, your context is captured almost for free, and your hard problem is human connection: how to build the trust and relationships the office used to hand you. If you are in person, connection comes more or less for free, and your hard problem is the opposite: how to capture the rich context that currently happens in rooms and disappears. Almost nobody has both. The organisations that win the next decade will be the ones that work out how to get the half they are missing, instead of assuming their current setup gives them both.

## Where this leaves me

So here is where the month lands.

The biggest benefit of AI inside an organisation is not that it writes our documents or answers our questions. It is that it can take in more information than any of us could, work out which fragment matters to which person, and deliver it with almost no human in the loop. Automated communication, plus the ability to spot the relevant thing humans miss, either because no one of us sees the whole picture or because it was in someone's interest not to share it.

That capability changes the calculation on almost everything, including where we sit. It tells me the value of remote work has only just been discovered, and that we wrote it off years too early, before we had the tools that make it pay. The work now is not to argue about office days. It is to decide, deliberately, what your organisation records and how it moves what it learns. Get that right and the silos quietly disappear. Get it right and remote stops being a concession you tolerate and becomes the way the best-informed organisations run.

And this reaches further than where we sit. If the cost of moving information is what shaped the org chart, then as that cost collapses the org chart itself is in play. The structure I described earlier, the management layers and the departments and the standing meetings, was largely built to move information around when moving it was expensive. Take the expense away and the parts that exist only to shuttle information, rather than to judge or decide, are the parts I would expect to thin out. Hierarchy does not disappear, because someone still has to decide and be accountable. But the real question stops being how many days we spend in the office and becomes what shape an organisation even wants once coordination is no longer the expensive part.

We spent a hundred years building companies around the cost of moving information between people. That cost is collapsing. Almost everything about how we organise was an answer to a question that is about to stop being asked.`,
        tags: ["ai", "work", "remote"],
        audio: {
          src: "/audio/Distributing_Intelligence.mp3",
          words: "/audio/distributing-intelligence.words.json",
        },
      },
      {
        id: "adopting-intelligence",
        slug: "adopting-intelligence",
        title: "Adopting Intelligence",
        date: "2026-06-01",
        excerpt:
          "The productivity gain from AI is real and compounding. The decision that actually matters is whether leaders spend it on cost cutting, more output, or far better quality. I think the winners will reframe AI as intelligence, and adoption as a mindset rather than a tool.",
        body: `Last month I wrote that the cost of building is falling while the cost of knowing what to build is not. This month I want to pick up where that left off, because the more I use these tools the more I think the interesting decision is not whether AI makes us faster. It clearly does. The interesting decision is what we choose to do with the time it gives back.

## The 10x question

A developer can now do something like ten times the work. So what does that mean?

Does it mean you build ten times more websites? Does it mean you use a tenth of the developers? Or does it mean you build the same thing, ten times better?

I think the honest answer is a mixture of all three, and the mix is the whole game.

At my company, do we want to do ten times the work for ten times the customers? Yes, of course. But so does everyone else. If the gain is available to everyone, doing more of the same does not win. So we have to spend some of that new efficiency on a better product: communicating our value proposition more clearly, making video instead of slides, sharpening the thing itself rather than just shipping more of it. We are not trying to reduce headcount. We are trying to take market share with a better product and service, and that only works if the efficiency goes into quality, not just volume.

That is the part I think most leaders are getting wrong. The default framing is cost reduction. Output goes up ten times, so surely you need a tenth of the people. But that is only one lever. Any business advantage can be spent on quantity, quality, or speed, and the mix you choose dictates where you land in your sector. If you want to win, as an individual or an organisation, you have to start framing AI as improved quality and increased output, not as a way to do the same work with fewer people.

There is also a demand-side point that keeps getting skipped. Many sectors are going to see increased demand as well as increased supply. Cheaper, faster, better tends to grow markets, not shrink them. So I do not think this is simply less need for people. It is a redistribution of where people add value, plus a set of genuinely new roles, most of them clustered around AI itself.

## Cut out the middle

I called the first post's section demos, not memos, and I want to extend it.

The instinct we have all been trained on is to optimise the middle. We strategise, plan, debate, calculate, model, and produce a beautiful analysis so that a human can then work out what to do with it. That made sense when building and acting were expensive. It makes much less sense now.

So I keep asking a smaller set of questions. What do we actually have? Where does the context live? What is the absolute end goal? Then I try to delete everything in between.

Do not optimise to create the best analysis so that humans can figure out the implication. Tell the AI what the end goal is and ask it for the so what. Get it to suggest the action, then bring human judgment to the decision rather than to the production. The analysis is no longer the deliverable. The decision is.

## Compounding skills

The reason the gain feels larger than ten times for me is that the skills compound.

AI lets you work in a way that does not need perfect information. An instruction can contain useless detail, misspellings, half-formed thoughts, and the model still gets it. That means you can stop being precise on the way in. A catch-all intake beats a carefully formatted one, because the cost of being messy has dropped to almost nothing.

That unlocks a stack of efficiencies that each multiply the others:

- Dictate instead of type. Wispr Flow lets me speak my way through work, and I am roughly four times faster speaking than typing.
- Meet instead of email. Even a one-person recording or voice memo works, as long as there is a transcript and any files travel with it.
- Demo instead of memo. Turn up with a prototype instead of an abstract argument.
- Add context from as many sources as could possibly be useful, rather than the minimum.

Individually these are four, five, ten times improvements. Stacked together, they can compound into something closer to a hundred times. A workflow I actually use: build a rough prototype of a tool in Cursor that we could give a client for free, present it in a recorded meeting and ask for feedback there and then, push the transcript back into Cursor to finish the tool, then use a coding agent with the codebase and the transcript to produce the deck that goes out to clients.

The habit I have found compounds more than any other is capturing meetings as transcripts. Once you have a transcript, and once any confidential details have been stripped out or made generic by hand, it can be dropped into a chatbot, a coding agent, a co-working agent, whatever fits. The AI strips out what is irrelevant and understands the full context of the conversation, even the parts that were not said cleanly. Nobody has to comb through with a fine-tooth comb to pull out the important bits, and nobody even has to have fully understood the meeting in the moment. I have noticed the model is often better than my own ear at catching what someone actually meant, as opposed to what I assumed they meant. Maybe I am just a bad listener. Either way, once a transcript is safe to use, the transfer of information becomes so fast that it speeds up everything downstream. The manual cleaning step is the catch, which is the next problem.

That is the real prize. Right now this advantage is not widely copied, and large organisations struggle to copy it at all because of governance, security, and structure. It will not last forever, but while it does it is worth exploiting to the maximum.

## The data security bottleneck

There is one obvious thing slowing this down, and it is data security.

People say all sorts of things in a meeting. Names, client details, sensitive specifics about change programmes and projects. You do not want any of that going into a model. And today the only safe way to remove it is to strip it out by hand, because you cannot ask an AI to clean the transcript without first handing the sensitive data to the AI, which is the exact thing you were trying to avoid.

What I think will be genuinely useful is a local model that never leaves the organisation's environment, protected the same way sensitive client data is protected today. Something inside Microsoft's stack, or similar, where you can throw in a transcript, an email, anything, and it does not delete the sensitive data so much as make it generic, so there is no way to trace it back to a specific client or person. Once it is genericised, the output is safe to use with everything else. Solve that, and the whole compounding workflow opens up for the kinds of organisations that currently cannot touch it.

## Small and fast against big and careful

A lot of the value we create is simply running this efficient workflow on behalf of organisations that structurally cannot.

I can feel myself working at something like a hundred times the effective speed of someone inside a large client. Not because I am better at the job. Because I have tools available to me that they cannot have, and those tools compound. Same accuracy, far more speed. I think this is going to push large organisations towards exporting tasks to smaller ones that can operate this way, at least until the big organisations catch up.

This is also why adoption is the differentiator. You cannot afford to be anything but an early adopter, because early adoption compounds into an advantage over everyone slower. To serve a client well, you have to adopt faster than that client does. The caveat is data security first, then adopt just after the initial bugs are found so you are not wasting time being the very first to hit every wall. Culture has to turn into early adoption with that one guardrail.

## This is not a normal technology rollout

Organisational change management has always been about helping people through a change in how they work, whether that is a new process, a new structure, a new behaviour, or a new technology, so the organisation actually realises the benefit. The easy move is to treat AI as just another one of those changes: another system, another process, another implementation, another adoption curve. Large organisations will do this, and their change managers will face the same adoption problems they always have.

I think that is a mistake, or at least a missed opportunity. This is not really the adoption of a tool. It is a shift from human to AI-augmented human. Where you sit on the adoption curve of a specific tool matters far less than where you sit on the adoption curve of being an AI-augmented person. That is the thing that makes you win or lose.

One small reframe that helps me: swap the word AI for intelligence. Instead of the implementation of AI, say the implementation of intelligence. It changes how people think about the problem and the benefit. Not every employee becomes a technologist, but everyone needs to know how to use intelligence to solve their own problems better, faster, or cheaper. Like Tesla being a technology company that happens to make cars, most large organisations are going to become technology businesses whether they intend to or not.

So adoption becomes more important, but it is not the adoption of tools. It is the adoption of a mindset: people learning, experimenting, redesigning their own work, and improving their outputs faster than the market around them. Adoption as a strategic capability. That also shifts change work away from training and towards self-teaching. There will be new forms of training, including AI systems and chatbots built for the purpose, but the core capability an organisation needs to build is the ability for anyone to teach themselves anything.

It helps to separate three different uses of AI when talking about change:

1. AI as a tool to get the change work itself done, the natural progression of previous change toolkits and platforms, needed just to keep pace with the rising number of projects.
2. Change management for teams introducing AI as a technology. This is classic change.
3. Change management for organisations adopting the new mindset, where AI-augmented humans with effectively unlimited knowledge produce better outputs. This is the one almost nobody is doing yet.

## A new social contract

I think AI forces a new social contract inside organisations, and stakeholders need to know where their organisation actually stands. Every organisation will have to decide its position on the quality, output, and cost mix, and then be honest about how that mix will flex over time, the same way companies have always swung between investment and cost cutting.

That contract has to answer the questions every employee is already asking quietly:

- Am I still needed?
- Will my expertise still matter?
- Will junior roles disappear?
- Will my work be judged against machine output?
- Who actually gets the productivity gain?

On employment, I think the disruption is real but not the one people describe. In the very short term, new graduates look most exposed, because the entry-level work is the easiest to absorb. But that is true of almost every technology shift, and it does not last. The harder decisions sit with employers. Do you retain the veterans who hold deep specialist knowledge and most of the organisation's context? Or do you hire young people who will adopt AI far faster? Are generalists better hires now that AI can teach anyone anything, or is the right move to upskill specialists so they can use AI on the hardest problems and have the confidence to oversee it?

My own view is that we are heading into a transition period defined by one task: moving organisational knowledge out of the most experienced people and into the organisation itself, by building the context layer. Context is siloed today, and people will hold onto it because it is the last moat they have. AI destroys most moats. With intelligence cheap, context becomes the final one. That suggests people may need to be paid, or given ownership, in exchange for transferring what they know. After that, most successful businesses look like tech businesses, which means a lower average age, because younger people are AI-native and do not carry the old ways of working. Most people end up closer to product owners, and may need to be incentivised on that basis.

This is where ownership gets interesting. People who understand a problem deeply will become builders, and they should want to own the asset, which is the solution. Companies that understand this will start to incentivise based on assets produced and equity in those solutions. You could imagine something like a DAO structure being optimal, where people are rewarded with sweat equity. We have also seen how badly those can go on incentive alignment and decision speed, so I suspect the real answer is a hybrid of a DAO and a traditional company. Maybe internal joint ventures, so builders solve hard problems inside the business instead of leaving to solve them outside it.

## On burnout, and the mindset that handles it

There is a cost to all this, and it is burnout. AI moves so fast that keeping up is exhausting, and there is real anxiety in constantly having to adapt. I think the next generation will be better at it, not because they are smarter, but because they will have grown up in a fast-moving environment and will be comfortable with chaos. That comfort with chaos may be the key difference between the people who pull ahead and the people who fall behind, and it is the thing the rest of us have to work on deliberately.

The trick is not to let it hurt when it is time to move to the next tool. The rapid iteration mindset pays off quickly now, because the long term has become very short. It is a bit like dopamine versus long-term benefit. The dopamine hit usually wins unless you can reach the long-term benefit without too much pain. With AI the long term is so compressed that the benefit arrives almost immediately. So the whole skill is just to start, and to keep starting. The rest tends to take care of itself.

So what are the skills people will actually need? My short list is learning as a habit, adaptability, and curiosity. The shelf life of any specific piece of knowledge is heading towards zero, so resilience and a willingness to keep rebuilding your own workflow matter more than any individual skill. Curiosity is what keeps you experimenting instead of waiting to be told. And organisations have to hold up their end: build that mindset, agree the social contract, provide the access, opportunities, and tools for people to learn, and give people real ownership of what they create. If someone is effectively automating part of their own role, the honest questions are how they are rewarded for it, where they move next, and what the new role actually is.

## Speak, do not type

A smaller, practical thing I have become convinced of: people need to start speaking into their computers, especially for AI prompts.

We are lazy for good reason. We want the most output for the least effort. That instinct usually pushes people towards shorter prompts, but with AI the quality of your prompt is directly reflected in the quality of the output, so less is almost never more. Speaking for five minutes feels like the same effort as typing for five minutes, but it gives the model far more context. The result is not five times better, but it is meaningfully better, for the same time spent. I type at maybe a fifth of the speed I speak, even though I speak slowly, so this matters even more for me.

The problem is I cannot talk to my machine in a co-working space, so I have started working from home more, which is fine but not ideal long term. Wispr Flow helps because you can genuinely whisper, but you still cannot do that with confidence around other people. Someone needs to build a microphone that does not let sound escape, almost a noise-cancelling microphone in reverse. If I had the money, that is the hardware I would try to build.

## A note on robots

One last thought, on a completely different topic, because it has been bothering me.

The standard argument for humanoid robots is that nature already built a general-purpose body for using tools and getting survival tasks done, and people accept a human shape. So we build humanoids, embody the AI, and train it over and over on specific tasks.

But is that actually efficient? Instead of forcing the task to be solved by a human-shaped body, why not let the task dictate the body? Rather than building copies of humans, we could build evolution. Reward the AI for completing a set of tasks, or all human tasks, and then ask it to iterate on the body rather than just the skill. The form of the robot would fall out of that process.

I understand we build humanoids because people accept them, and that acceptance has real value. But in the long run, the company that builds the robots that get the tasks done with a hundred times less energy is the one that wins. This is really a game theory problem, and we are playing it from the wrong end. Instead of starting from what we assume evolution has already optimised, the human body, we should define the desired result and work backwards to the equilibrium, the way you solve for a Nash equilibrium by reasoning back from the outcome. The human body is the wrong anchor anyway, because the tasks we actually want done have evolved far faster than the body has, so the body was never optimised for most of them in the first place.

That is where my head has been this month. The gain is real. The decision is what we do with it. I think the people and organisations that frame it as quality and output, adopt the mindset before the tools, and share solutions instead of hoarding context, are going to pull away from everyone else.`,
        tags: ["ai", "work", "leadership"],
      },
      {
        id: "cost-of-building-is-falling",
        slug: "cost-of-building-is-falling",
        title:
          "The Cost of Building Is Falling. The Cost of Knowing What to Build Isn't.",
        date: "2026-05-04",
        excerpt:
          "AI is making software faster to build, but the scarce part is shifting to domain knowledge, feedback loops, organisational context, IP, and maintenance.",
        body: `This is my first post here, so I want to write it more like a marker in the ground than a polished argument.

Over the last month I have been circling around one idea from a few different directions:

The cost of building software is moving towards zero. The cost of knowing what to build is not.

That sounds like a big claim, and I mean it directionally rather than literally. Software is still hard. Production is still hard. Security, data, integrations, accessibility, reliability, procurement, support, training, and maintenance are all still real. The act of turning a fairly clear idea into a working prototype, and often into something much more than a prototype, has become dramatically cheaper.

That changes the shape of product development. It changes who gets to build. It changes the value of domain knowledge. It changes the old build vs buy calculation. It changes how teams should communicate. It changes what personal and organisational moats look like.

I am writing this partly because I want izzyt.com to become a public notebook for these ideas: a journal of things I am noticing while building products, working with AI, and trying to understand where work is going.

## Subject matter experts become builders

The most interesting AI builders I can see coming are subject matter experts who have lived with a problem for years.

They know the messy workflows. They know which shortcuts are dangerous. They know where people waste time, where handoffs break, what needs governance, what users will actually trust, and which edge cases matter.

Until recently, that knowledge had to be translated through several layers before it became software. A practitioner explained the problem to a manager, the manager explained it to a product person, the product person explained it to a designer or engineer, and then the result slowly made its way back to the practitioner for feedback.

Every translation step lost something. Sometimes the lost thing was small, like a phrase or a field name. Sometimes it was the real reason the tool needed to exist.

AI compresses that loop. The person with the problem can now build enough of the solution to make the conversation concrete. They can show the workflow. They can test the logic. They can feel where it is clunky. They can explain the missing bit by pointing at the thing, instead of writing another paragraph.

That is why I think MVPs set the bar too low. A minimum viable product is often enough to test whether an idea exists. Lovable uses the phrase minimum lovable product, and I understand why: love is a much better ambition than viability. For AI-built domain tools, the target should be more specific.

The aim should be a Minimum Solved Product.

The minimum product that solves the user's problem at that point. Something that already relieves the pain, does the job, and proves the workflow. The technical parts may still need help, but the shape of the solution can come directly from the person who understands the work.

The point of the MVP used to be: can we test whether this should exist?

The point of an MSP in this new world might be: can the person with the problem build something good enough that the technical work is mainly hardening, integration, deployment, and maintenance?

That is a very different distribution of effort.

It also changes who should be upskilled. Rather than asking IT to develop AI tools for every domain, organisations may get further by asking AI and IT teams to upskill one person inside each domain team until that person can solve their own problems with AI. IT will rarely understand every niche deeply enough, and they should not have to.

With the right support and guardrails, that person can become a serious builder.

The model I keep coming back to is two-in-a-box: a domain expert who owns the problem and a technical partner who helps with the parts that need engineering judgement, governance, deployment, security, and long-term maintainability.

The domain expert should be able to move before waiting months for a team to understand the problem. The technical team should get clearer prototypes instead of guessing what practitioners need. AI makes the middle smaller.

## The new build vs buy calculation

The economics of buying niche software inside large organisations have not changed as much as the AI conversation suggests.

The sticker price is rarely the whole problem. The real cost is approval: procurement, legal, security, architecture review, AI governance, budget ownership, implementation planning, change management, training, and support. For a small team with an urgent problem, buying software can still mean waiting nine to twelve months before anything useful happens.

That is why "SaaS is dead" feels too simplistic, but "the old SaaS buying motion is under pressure" feels right.

For a lot of large organisations, the first serious step into AI adoption has been something like Microsoft Copilot, CompanyGPT, ChatCompany, or an internal chat tool over approved data. That makes sense. It is easier to approve a broad enterprise capability than hundreds of small external AI tools.

But once that stack exists, the question changes.

If a team already has approved AI tooling, approved cloud infrastructure, approved identity, approved data controls, and approved governance, do they really need to buy another niche platform every time they find a specialist workflow? Or can they build enough of it internally on top of the stack they already have?

The perception of building is changing because AI makes it feel easy. The perception of buying is also changing because large organisations make it feel slow.

Building still has real costs. AI can make coding much faster, while maintenance, security, governance, integration, change management, training, and support remain. Years of domain knowledge are still needed to know what to build in the first place.

In specialist software, the hard part is often the IP: the tested workflows, best practices, decision logic, language, templates, pitfalls, and painful lessons that only come from working with practitioners for years.

So the useful question becomes bigger than "build or buy?"

I think a better model is external IP, built internally.

By that I mean taking proven specialist knowledge, workflows, decision logic, and product patterns, then instantiating them inside a client's existing approved stack. The value is the shortcut: years of tested thinking turned into working software quickly, using the tools and controls the organisation already has.

I have learned this through [ChangeAble.ai](https://changeable.ai). The valuable part goes beyond the interface or the code. It is the accumulated understanding of change management: the jobs to be done, the pains to relieve, the gains to create, the documents people need, the review points, the governance concerns, the language practitioners use, and the places work usually slows down.

AI makes that IP easier to turn into software and more valuable to express in different forms.

A specialist product might still exist as SaaS. It might also become a GPT. It might become a set of n8n flows. It might become a custom app on a client's existing stack. It might become a library of prompts, templates, workflows, schemas, evaluations, and agents. The underlying asset is the knowledge of how to solve the problem, expressed through whichever product shape fits the context.

That creates an awkward commercial question.

If a consultancy or specialist firm can convert its IP into a working internal tool in five days, charging time and materials devalues the years of research and practice behind it. But if the client hosts, owns, maintains, and updates the system on their own technology, they may not want to pay a traditional subscription either.

So what is the value?

Maybe the value is anchored to the internal alternative. If it would take a team three to six months and tens of thousands of pounds to build the capability themselves, but a specialist can instantiate a version in a week because they already understand the domain, the pricing should reflect the avoided time, risk, and discovery cost rather than the raw coding hours.

That might lead to a new kind of software IP: a proven solution architecture that can be rapidly deployed inside a client's environment.

The best target for this is probably the smallest valuable slice that can get through the fewest hoops, demonstrate value quickly, and create evidence.

Every custom internal version can still link back to the original IP. For example, a change management tool built from ChangeAble thinking should still be attributable to ChangeAble. That creates proof, testimonials, and learning around the IP even when the final implementation sits inside a client's stack.

I think an organisation's future IP may look less like a list of products and more like a library of solutions that become base context for AI.

## Demos, not memos

The other phrase I keep coming back to is: demos, not memos.

Matt Waite popularised that line after building PolitiFact in 2009. It feels even more relevant now. If software is cheap enough to build quickly, a demo is no longer just a communication tool. It is often the fastest way to think.

A one-hour meeting with ten senior people can easily be more expensive than building a rough prototype. That sounds absurd until the cost of a first build collapses.

In the past, thinking in the abstract made sense because building was expensive. "Failing to prepare is preparing to fail" was good advice because the penalty for building the wrong thing was high.

Now the calculation is changing.

For many software ideas, building the first version may be cheaper than debating the theory. You may be able to create five rough versions in the time it takes a group to decide whether one version is worth exploring. Even if four are wrong, the learning may be better because the feedback is grounded in something real.

A demo removes ambiguity in a way a document cannot. People can see what the thing does. They can react to it. They can say, "that part is wrong", "this would save me time", "we would never use that", or "can it work with our process?"

The feedback is sharper because the object is real.

Strategy and judgment still matter. They move closer to the work. Instead of spending weeks aligning around a memo, a team can build, test with AI, show the prototype to users, then iterate with real evidence.

That last part is important. Fast OODA loops, test-and-learn, and "do things that do not scale" have been good product wisdom for years. AI accelerates the early loops. A lot of what would previously have required a first round of human testing can now be explored by building, testing, and iterating with AI before putting the thing in front of busy people.

Human feedback is still the important feedback. It is also expensive, especially when the users are senior, scarce, or overloaded. So we should spend that feedback more carefully.

Demoing also changes buy-in. It is much easier to sell something that visibly saves time, saves money, or improves quality. It is much easier to explain a workflow by showing it than by describing it. It is much easier to make something feel relevant when the demo uses the client's language, their methodology, and even their brand colours.

There is less room for ambiguity when the product is on screen.

This is also where AI computer use and AI QA become interesting. If agents can help test early flows, click through prototypes, find rough edges, and compare behaviour against expected outcomes, then the first human review can start at a higher level. The practitioner can spend their scarce attention on the issues that actually need their judgment.

## Context becomes the organisation's advantage

For individuals, knowledge and critical thinking used to feel like a personal moat. AI weakens that moat because it gives more people access to good reasoning on demand.

That has been uncomfortable to realise personally.

Knowledge and critical thinking used to feel like things I could rely on. AI has made them less scarce. More people can now ask good questions, generate options, critique plans, learn quickly, and produce decent work.

For now, early adopter mindset is an advantage. So is applying what I learn quickly. So is working longer hours than others while a new technology curve is still steep. Those moats are temporary because people catch up along adoption curves.

The new advantage may be context.

Useful context: how the business works, what customers say, how products are built, which decisions were made, what has been tried before, what failed, what language the market uses, what the codebase does, and what good looks like.

The organisations that grow fastest will be the ones that share context fastest. Siloed knowledge used to protect teams. Now it slows them down.

I have noticed the same thing at a personal level. I find myself protecting useful context because it feels like one of the few remaining advantages. Notes, prompts, codebase understanding, product decisions, customer language, implementation details, examples, and lessons learned all become fuel for better AI work.

That instinct makes sense individually, but it is dangerous organisationally.

If every team protects its context, the organisation becomes slower exactly when speed matters more. If context is shared, structured, and made available to AI systems, more people can do higher quality work.

I want every person I work with to have three things:

- The context of the thing they are trying to improve.
- The tools to talk to that context with AI.
- The skill to turn a problem, plus AI, plus context, into a working solution.

That feels like a big part of the future of work: people explaining how things really work, capturing that as context, and making it available so others can build on top of it.

For a product team, that might mean the complete codebase context, product strategy, customer feedback, support issues, analytics, design decisions, and roadmap trade-offs.

For a consulting team, it might mean the methodology, previous deliverables, best practice, client examples, common risks, and delivery playbooks.

For an operations team, it might mean process maps, exceptions, policies, system constraints, recurring failures, and the unwritten knowledge that usually lives in people's heads.

The work becomes partly about codifying reality.

The goal is to capture enough of how things really work that AI can speak to it, reason over it, and help people act on it.

## A self-improving loop

I saw another version of this while building [Skimless.com](https://skimless.com).

The product started as a simple idea: choose YouTube channels, RSS feeds, newsletters, and changelogs, then receive a daily or weekly audio brief with only the relevant updates.

After building the MVP, I realised the same pattern could apply to departments inside a company. Every team could have its own daily brief.

Product could track competitors, changelogs, customer feedback, technical releases, and market shifts.

Marketing could track positioning, campaigns, search trends, content formats, and what competitors are saying.

Sales could track customer signals, objections, industry news, account triggers, and buying language.

Leadership could track the few things that matter without manually scanning everything.

Then the more interesting thought arrived: those briefs can inform humans and become context for AI agents.

A coding agent could read the product brief and suggest product changes. It could read competitor updates and propose positioning changes. It could read customer feedback and improve onboarding. With analytics and human review added in, you get the outline of a self-improving business loop:

Collect relevant information. Tailor it to the team. Review it. Feed the useful context back into the system. Improve the product or business. Repeat.

The bottleneck is still human judgment. Hallucination still matters. Review still matters. But the direction feels clear: summarisation is only the start. The real value is tailoring large amounts of information for a specific purpose, then turning that context into action.

This distinction feels important.

Most people think of AI summaries as the end product. "Summarise this so I can read less." That is useful. The bigger unlock is turning reviewed context into action.

The more interesting flow is:

- Gather more information than a human could reasonably track.
- Tailor it for a specific purpose.
- Let a human review the high-signal version.
- Aggregate the reviewed context.
- Hand it to AI systems that can research further, propose changes, and apply the relevant parts.

That is closer to a learning loop than a summary tool.

In the case of Skimless itself, the idea becomes almost recursive. The product could monitor the market it operates in, track competitor changelogs, find content opportunities, adjust pricing ideas, improve onboarding, suggest product features, and create marketing experiments, with humans still reviewing the important decisions. That would be enough to make the business feel more self-improving.

The limiting factor is review, trust, and deciding which changes should actually happen. AI can process more information than we can.

That is why I think the combination of mass information, tailored briefs, human review, and AI action is more interesting than generic agents promising to run a business by themselves.

## Where I think this goes

The future I see is more specific than "everyone becomes a software engineer" in the traditional sense.

More people become solvers of their own problems.

That is the thread connecting all of this:

- Subject matter experts can build more of their own tools.
- AI makes demos cheaper than memos.
- Buying niche software remains slow because organisational approval is slow.
- Building remains hard because maintenance, governance, support, and domain knowledge still matter.
- External IP can become internal software faster than before.
- Context becomes a shared asset rather than a private moat.
- Businesses can start to create loops where information becomes action much faster.

IT and AI teams still matter, and their role changes. They become enablers, reviewers, deployment partners, maintainers, and teachers. They help teams build safely. They provide the paved roads. They make sure the things that start as prototypes can survive contact with real users, data, and governance.

Domain experts also have to change. "I am not technical" will become a weaker excuse. If you understand a valuable problem deeply, you can now do much more with that understanding. You may never need to become a traditional engineer, but you probably do need to become fluent enough with AI tools to build, test, explain, and iterate.

Maintenance remains the unsolved bit. Anyone can build now, or at least many more people can. Keeping software working, secure, useful, and aligned with a changing organisation is still hard. That will get easier too, but the cost is still above zero.

Feedback remains another constraint. Building may be fast. Fixing may be fast. Adding features may be fast. Getting time from the people whose feedback matters can still be slow and expensive. That makes it even more important to use AI to improve the thing before asking for human attention.

The scarce resources shift from code to context, feedback, maintenance, and IP.

Building gets cheaper. Knowing gets more important.

That is the prediction I want to start this blog with.

The next advantage will be less about producing software at all. More people will be able to do that. The advantage will come from knowing which problems are worth solving, having the context to solve them well, moving through feedback loops quickly, and turning real expertise into systems other people can use.`,
        tags: ["ai", "software", "work"],
      },
    ] as readonly PostEntry[],
  },

  /**
   * Featured demos (top of page): ChangeAble, GPT Builder Pro, Canimate. Same copy as the former “At a glance”.
   * `shelf: false` keeps media for the timeline only (e.g. DeGPT).
   */
  projectDemos: [
    {
      id: "changeable",
      eyebrow: "Day job",
      title: "ChangeAble.ai",
      proofLine:
        "Enterprise AI for change teams—draft deliverables, connected workflows, governance that fits real programs. Delivery and advisory with Issoria—ChangeAble deployments, bespoke internal tooling.",
      hrefKey: "changeable",
      ctaLabel: "ChangeAble.ai",
      secondaryLink: {
        hrefKey: "issoria",
        label: "issoriachange.com",
      },
      media: {
        kind: "video",
        src: `/demos/changeable-demo.mp4${DEMO_MP4_CACHE}`,
        poster: "/demos/changeable-poster.png",
        alt: "Short screen recording of the ChangeAble.ai product.",
      },
    },
    {
      id: "gptBuilderPro",
      eyebrow: "Shipped",
      title: "GPT Builder Pro 4.0",
      statsLine: "#1 GPT Builder · 100K+ chats · 4.4★ · 1K+ ratings",
      proofLine:
        "Better than OpenAI's native GPT Builder—shipped in the first week of GPTs and refined across 100K+ real conversations.",
      hrefKey: "gptBuilderPro",
      ctaLabel: "chatgpt.com",
      media: {
        kind: "video",
        src: `/demos/gpt-builder-pro.mp4${DEMO_MP4_CACHE}`,
        poster: "/demos/gpt-builder-pro-poster.png",
        alt: "Short screen recording of GPT Builder Pro in ChatGPT.",
      },
    },
    {
      id: "calleGuiri",
      eyebrow: "Side project · Nov 2026",
      title: "Calle Guiri",
      experimentSlug: "calle-guiri",
      statsLine: "40-episode A1.1 course · 240 planned · a new lesson every day",
      proofLine:
        "Spanish from Spain for English speakers, in short videos. Made with code and AI voices, posted daily on four platforms, with a dashboard that feeds the numbers back into the next videos.",
      hrefKey: "calleGuiriInstagram",
      ctaLabel: "@calleguiri",
      secondaryLink: { hrefKey: "calleGuiriYoutube", label: "YouTube" },
      media: {
        kind: "video",
        src: `/demos/calle-guiri-demo.mp4${DEMO_MP4_CACHE}`,
        poster: "/demos/calle-guiri-poster.png",
        alt: "Three Calle Guiri lesson videos playing side by side.",
      },
    },
    {
      id: "canimate",
      shelf: false,
      eyebrow: "Monthly experiment · Mar 2026",
      title: "Canimate",
      experimentSlug: "canimate",
      proofLine:
        "Branded content from a URL—part of a monthly public build series where I ship experiments, document what I learn, and tighten my craft.",
      hrefKey: "canimate",
      ctaLabel: "canimate.com",
      media: {
        kind: "video",
        src: `/demos/canimate-demo.mp4${DEMO_MP4_CACHE}`,
        poster: "/demos/canimate-poster.png",
        alt: "Short screen recording of Canimate.",
      },
    },
    {
      id: "skimless",
      eyebrow: "Monthly experiment · May 2026",
      title: "Skimless",
      experimentSlug: "skimless",
      proofLine:
        "Tailored audio updates from the sources you already follow: YouTube channels, newsletters, RSS feeds, docs, and changelogs filtered around what you care about.",
      hrefKey: "skimless",
      ctaLabel: "skimless.com",
      media: {
        kind: "image",
        src: "/demos/skimless-poster.png",
        alt: "Skimless landing page showing tailored audio updates from sources you follow.",
      },
    },
    {
      id: "degpt",
      shelf: false,
      eyebrow: "Side project · Dec 2025",
      title: "DeGPT",
      experimentSlug: "degpt",
      statsLine: "88K+ texts cleaned · Web app & Chrome extension",
      proofLine:
        "Fix ChatGPT copy-paste for real destinations—email, docs, slides, and more—with an optional Chrome extension.",
      hrefKey: "degpt",
      ctaLabel: "degpt.app",
      media: {
        kind: "image",
        src: "/demos/degpt-poster.png",
        alt: "DeGPT landing page showing one-click formatting cleanup for ChatGPT copy-paste.",
      },
    },
  ],

  timeline: {
    snapshotColumns: {
      professional: "Professional",
      personal: "Personal projects",
    },
    linkedinLine:
      "For role detail and experience, see LinkedIn—the timeline below is project- and feedback-shaped.",
  },

  footer: {
    credit: "© Izzy Thomson",
  },
} as const;

export type SiteLinkKey = keyof typeof site.links;

export type ProjectDemo = {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly proofLine: string;
  readonly hrefKey: SiteLinkKey;
  readonly ctaLabel: string;
  readonly statsLine?: string;
  readonly experimentSlug?: string;
  readonly secondaryLink?: {
    readonly hrefKey: SiteLinkKey;
    readonly label: string;
  };
  /** `false` = thumbnail data for timeline only; omit from the top demo grid. */
  readonly shelf?: boolean;
  readonly media: ProjectDemoMedia;
};

export function getProjectDemoById(id: string): ProjectDemo | undefined {
  for (const d of site.projectDemos) {
    if (d.id === id) return d as ProjectDemo;
  }
  return undefined;
}

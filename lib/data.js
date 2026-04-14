export const categories = [
  'AI & Machine Learning',
  'Web Development',
  'Cybersecurity',
  'Cloud & DevOps',
  'Mobile Dev',
  'Open Source',
  'Startups',
  'Hardware',
];

export const blogPosts = [
  {
    id: '1',
    slug: 'future-of-ai-agents-2025',
    title: 'The Future of AI Agents: How Autonomous Systems Are Reshaping the Tech Landscape',
    excerpt: 'AI agents are no longer science fiction. From coding assistants to autonomous research bots, we explore how these systems are fundamentally changing how we build software.',
    content: `
## The Rise of Autonomous AI

The year 2025 has proven to be a watershed moment for artificial intelligence. We are witnessing the emergence of truly autonomous AI agents — systems capable of planning, executing, and iterating on complex multi-step tasks without constant human intervention.

This shift is not merely incremental. It represents a fundamental change in the relationship between humans and machines. Where previous AI systems were reactive — responding to prompts and returning outputs — modern AI agents are **proactive entities** that can set goals, decompose them into subtasks, use tools, browse the web, write and execute code, and course-correct when things go wrong.

## What Makes an Agent Different?

Traditional LLMs (Large Language Models) operate in a simple request-response loop. You ask a question; you get an answer. The model has no persistent memory, no ability to take actions in the world, and no notion of long-term goals.

Agents change this equation fundamentally:

**1. Tool Use** — Agents can call external APIs, run code, search databases, and interact with web browsers.

**2. Memory Systems** — Through vector databases and structured memory stores, agents remember past interactions and build on previous work.

**3. Planning Capabilities** — Using techniques like ReAct (Reasoning + Acting) and Tree of Thought, agents can break down complex problems into manageable steps.

**4. Self-Correction** — When an approach fails, agents can recognize the failure, diagnose the problem, and try alternative strategies.

## Real-World Applications Already in Production

Some of the most compelling agent applications that have shipped in 2025:

**Software Engineering Agents** — Tools like GitHub Copilot Workspace can now handle entire feature requests end-to-end: understanding the codebase, writing tests, implementing features, and submitting pull requests.

**Research Assistants** — Scientific research agents that can browse papers, extract data, run analyses, and generate reports in hours rather than weeks.

**Customer Support Orchestrators** — Multi-agent systems that handle complex customer issues by coordinating specialized agents for billing, technical support, and account management.

## The Infrastructure Challenge

Building reliable agent systems at scale is genuinely hard. The failure modes are subtle and can compound across long task chains. A small misunderstanding early in a task can cascade into significant errors by the end.

Key infrastructure challenges include:

- **Reliability** — How do you ensure an agent completes tasks correctly, especially over long time horizons?
- **Observability** — How do you debug a system that may have taken hundreds of actions to reach its current state?
- **Cost Management** — Agents can be expensive to run, making optimization critical for production deployment.
- **Safety** — How do you prevent agents from taking harmful or unintended actions?

## The Road Ahead

The trajectory is clear: agents will become the primary interface through which humans interact with software systems. The question is not whether autonomous AI will transform software development and knowledge work, but how quickly and in what ways.

Companies that understand this shift and invest in agent-native architectures today will be well-positioned for the decade ahead. The rest risk being disrupted by teams that can move faster, iterate more quickly, and operate at scales previously impossible.

The agent revolution is here. The only question is whether you're building with it or against it.
    `,
    category: 'AI & Machine Learning',
    tags: ['AI', 'Agents', 'LLMs', 'Future Tech'],
    author: {
      name: 'Ayesha Perera',
      avatar: 'https://picsum.photos/seed/author1/100/100',
      bio: 'Senior AI Researcher & Tech Writer',
    },
    publishedAt: '2025-03-15',
    readTime: 8,
    images: [
      'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=500&fit=crop',
    ],
    featured: true,
  },
  {
    id: '2',
    slug: 'react-server-components-deep-dive',
    title: 'React Server Components: A Deep Dive Into the Architecture That Changes Everything',
    excerpt: 'Server Components represent the most significant shift in React\'s mental model since hooks. Here\'s what every developer needs to understand before their next project.',
    content: `
## Understanding the Paradigm Shift

React Server Components (RSC) fundamentally change how we think about building React applications. The component tree is now split across two environments: the server and the client.

This is not just a performance optimization — it's a new mental model for how React applications are structured.

## Server vs Client Components

**Server Components** run exclusively on the server. They have direct access to:
- Databases and file systems
- Server-side secrets and API keys
- Heavy computation without client download cost

**Client Components** (the ones you already know) run in the browser. They handle:
- User interactions and events
- Browser APIs (localStorage, geolocation)
- Real-time updates via hooks

The key insight: by default in Next.js App Router, all components are Server Components. You opt into client behavior with \`'use client'\`.

## The Data Fetching Revolution

Before RSC, data fetching in React was always an afterthought — handled via useEffect hooks, or third-party solutions like React Query or SWR. With Server Components, data fetching becomes a first-class citizen of the component model.

\`\`\`jsx
// This runs entirely on the server - no useEffect, no loading state
async function BlogPost({ slug }) {
  const post = await db.posts.findUnique({ where: { slug } });
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}
\`\`\`

No API routes. No loading spinners for initial data. No client-side data fetching overhead. The component simply fetches its own data as part of rendering on the server.

## Streaming and Suspense

RSC pairs beautifully with React Suspense to enable streaming rendering. Slow data doesn't block fast data. The shell of your page loads instantly; individual sections stream in as their data becomes available.

## When to Use What

A practical heuristic for deciding which type to use:

| Needs | Use |
|-------|-----|
| Database access | Server Component |
| onClick handler | Client Component |
| useState / useEffect | Client Component |
| Sensitive data | Server Component |
| Browser APIs | Client Component |
| Large libraries | Server Component |

## The Performance Story

The bundle size implications are significant. Server Components contribute zero JavaScript to the client bundle. Heavy dependencies like markdown parsers, date formatting libraries, or syntax highlighters can live entirely on the server.

This translates to faster initial page loads, better Core Web Vitals scores, and dramatically improved performance on low-end devices.

## Conclusion

React Server Components are not a feature — they're an architectural revolution. The teams that understand this model deeply will build applications that are faster, more maintainable, and more scalable than what was possible with the old paradigm.

Start experimenting with the App Router today. The learning curve is real, but the payoff is substantial.
    `,
    category: 'Web Development',
    tags: ['React', 'Next.js', 'Performance', 'Frontend'],
    author: {
      name: 'Kasun Mendis',
      avatar: 'https://picsum.photos/seed/author2/100/100',
      bio: 'Full-Stack Developer & Open Source Contributor',
    },
    publishedAt: '2025-03-10',
    readTime: 10,
    images: [
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop',
    ],
    featured: true,
  },
  {
    id: '3',
    slug: 'zero-trust-security-2025',
    title: 'Zero Trust Architecture: Why "Never Trust, Always Verify" Is Now the Only Security Model That Makes Sense',
    excerpt: 'The perimeter-based security model is dead. In a world of remote work, cloud services, and sophisticated attacks, Zero Trust isn\'t optional — it\'s existential.',
    content: `
## The Death of the Perimeter

The castle-and-moat model of cybersecurity is obsolete. The assumption that everything inside the network is safe and everything outside is dangerous made sense when all your users were in one office and all your data lived in one data center.

That world no longer exists.

## What Zero Trust Actually Means

Zero Trust is built on a simple but radical premise: **never trust any request by default, regardless of its origin.**

Every request — whether from inside or outside the traditional network perimeter — must be:
1. **Authenticated** — Who is making this request?
2. **Authorized** — Do they have permission for this specific resource?
3. **Continuously validated** — Is this still a legitimate session?

## The Five Pillars of Zero Trust

**Identity** is the new perimeter. Strong identity verification using MFA, hardware security keys, and behavioral analytics forms the foundation.

**Device health** matters as much as identity. A legitimate user on a compromised device is still a threat. Continuous device attestation ensures only healthy, compliant devices gain access.

**Network micro-segmentation** limits blast radius. If an attacker compromises one system, micro-segmented networks prevent lateral movement to other systems.

**Application-level controls** add another layer. Applications verify their own access policies rather than relying on network position.

**Data classification and protection** ensures sensitive data is encrypted and access is logged regardless of where it lives.

## Implementation in Practice

The journey to Zero Trust is iterative. Organizations shouldn't attempt a big-bang replacement of existing infrastructure. Instead:

1. Start with identity — deploy strong MFA everywhere
2. Implement device management and health checks
3. Move critical applications behind an access proxy
4. Begin network segmentation projects
5. Gradually retire VPN infrastructure

## The Human Element

Technology alone can't solve security. Zero Trust implementations fail when organizations don't address the cultural and process dimensions. Security must be designed for humans — if security measures are too cumbersome, users will find workarounds.

The goal is to make the secure path the easy path.

## Looking Forward

As organizations become more distributed and attack surfaces grow, Zero Trust will become the baseline expectation rather than the cutting edge. Regulatory frameworks globally are increasingly mandating Zero Trust principles.

The question is no longer whether to adopt Zero Trust, but how to do so effectively without disrupting business operations.
    `,
    category: 'Cybersecurity',
    tags: ['Security', 'Zero Trust', 'DevSecOps', 'Enterprise'],
    author: {
      name: 'Dilnoza Rashidova',
      avatar: 'https://picsum.photos/seed/author3/100/100',
      bio: 'Cybersecurity Architect at CloudGuard',
    },
    publishedAt: '2025-03-08',
    readTime: 7,
    images: [
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=500&fit=crop',
    ],
    featured: false,
  },
  {
    id: '4',
    slug: 'kubernetes-cost-optimization',
    title: 'Cutting Your Kubernetes Bill in Half: Practical Cost Optimization Strategies That Actually Work',
    excerpt: 'Cloud bills spiraling out of control? These battle-tested Kubernetes optimization techniques reduced our monthly spend by 60% without sacrificing performance.',
    content: `
## The Kubernetes Cost Problem

Kubernetes is powerful, but it's also expensive when misconfigured. Most organizations run their clusters at 20-30% actual utilization while paying for 100%.

The good news: significant savings are usually available through relatively straightforward optimizations.

## Right-Sizing: The Biggest Win

The single biggest lever for cost reduction is right-sizing. Most containers are dramatically over-provisioned because teams are risk-averse and pad their resource requests heavily.

**CPU requests** are particularly wasteful because Kubernetes schedules based on requests, not actual usage. A pod requesting 2 CPUs but only using 200m CPUs wastes 1.8 CPUs of scheduling capacity.

Tools like VPA (Vertical Pod Autoscaler) in recommendation mode and Goldilocks can help identify right-sizing opportunities without manual analysis.

## Spot and Preemptible Instances

For workloads that can handle interruption, spot/preemptible instances offer 60-80% cost savings compared to on-demand pricing.

Effective spot instance usage requires:
- Graceful shutdown handling in applications
- Multi-zone deployments for resilience
- Cluster autoscaler configured for mixed node pools

## Namespace-Level Resource Quotas

Without quotas, developers will consume unbounded resources. Namespace-level ResourceQuotas and LimitRanges force teams to be explicit about their resource needs and prevent runaway consumption.

## Idle Resource Detection

Development and staging clusters often have resources that are provisioned overnight or over weekends but not used. Automated scale-to-zero for non-production workloads during off-hours can yield 50-70% savings on those clusters.

## Storage Optimization

Persistent volume costs are frequently overlooked. Implementing proper storage classes, lifecycle policies for old PVCs, and using object storage for appropriate workloads can significantly reduce storage bills.

## The Monitoring Imperative

You can't optimize what you can't see. Investing in proper cost visibility tooling (Kubecost, OpenCost, or native cloud provider tools) is essential before optimization work begins.

With proper visibility, most organizations find 3-5 high-impact quick wins that pay for the tooling investment many times over.

## Conclusion

Kubernetes cost optimization is not a one-time project but an ongoing practice. Building cost awareness into your engineering culture — surfacing costs to teams, setting budget alerts, and celebrating optimization wins — creates compounding benefits over time.

Start with visibility, target the biggest wins first, and build the practices that make optimization sustainable.
    `,
    category: 'Cloud & DevOps',
    tags: ['Kubernetes', 'Cloud', 'Cost Optimization', 'DevOps'],
    author: {
      name: 'Ravi Chandrasekhar',
      avatar: 'https://picsum.photos/seed/author4/100/100',
      bio: 'Platform Engineer & Cloud Cost Specialist',
    },
    publishedAt: '2025-03-05',
    readTime: 9,
    images: [
      'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=500&fit=crop',
    ],
    featured: false,
  },
  {
    id: '5',
    slug: 'flutter-vs-react-native-2025',
    title: 'Flutter vs React Native in 2025: An Honest, Opinionated Comparison After Building Both',
    excerpt: 'After shipping production apps in both frameworks, here\'s a frank assessment of where each shines, where they struggle, and how to choose for your next project.',
    content: `
## Setting the Stage

This comparison comes from real production experience: a Flutter app with 50,000 MAU and a React Native app with 120,000 MAU, both shipped and maintained over the past two years.

Neither framework is universally superior. The right choice depends on your team, your product, and your constraints.

## Flutter: Where It Wins

**UI Consistency** is Flutter's strongest card. Because Flutter draws its own pixels using Skia/Impeller rather than wrapping native components, your app looks identical on Android and iOS. No more subtle layout differences or platform-specific rendering bugs.

**Performance** is excellent. Flutter apps feel native because they are rendered at 60/120fps using the GPU, not a JavaScript bridge. Complex animations and custom UI components perform consistently across devices.

**Widget Ecosystem** is mature and comprehensive. The Flutter widget library covers almost any UI need out of the box.

Where Flutter struggles:
- Dart is a niche language; hiring is harder
- Binary size tends to be larger
- Platform-specific features require more bridging effort

## React Native: Where It Wins

**Team leverage** is React Native's core advantage. If your team knows JavaScript and React, React Native has a dramatically lower learning curve. Your web developers can contribute to mobile development.

**The New Architecture** (JSI, Fabric, TurboModules) has largely eliminated the performance criticisms that plagued React Native for years. Modern React Native apps are fast.

**Ecosystem alignment** — sharing code, types, and business logic with your web application reduces total maintenance burden significantly.

Where React Native struggles:
- Still some platform-specific quirks
- Navigation libraries have historically been inconsistent (though improving)
- Debugging can be more complex

## My Recommendation

**Choose Flutter if:**
- Your app is UI-heavy with complex custom designs
- You don't have existing JavaScript/React expertise
- Pixel-perfect cross-platform consistency is critical

**Choose React Native if:**
- Your team is JavaScript/React-native
- You're sharing significant logic with a web application
- You need to ship quickly and iterate fast

The productivity advantage of the right team skills outweighs almost any technical framework difference. Pick the technology your team can move fastest with.
    `,
    category: 'Mobile Dev',
    tags: ['Flutter', 'React Native', 'Mobile', 'Cross-Platform'],
    author: {
      name: 'Nuwan Silva',
      avatar: 'https://picsum.photos/seed/author5/100/100',
      bio: 'Mobile Lead at PixelCraft Studios',
    },
    publishedAt: '2025-02-28',
    readTime: 11,
    images: [
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&h=500&fit=crop',
    ],
    featured: false,
  },
  {
    id: '6',
    slug: 'open-source-business-models',
    title: 'The Open Source Paradox: How Companies Are Building Billion-Dollar Businesses on Free Software',
    excerpt: 'From Red Hat to HashiCorp to MongoDB, the open source business model has evolved dramatically. Here\'s what\'s working — and what\'s causing controversy — in 2025.',
    content: `
## The Open Source Economy

Open source software powers virtually all modern technology infrastructure. Linux runs most of the internet. PostgreSQL powers countless databases. Kubernetes orchestrates cloud workloads globally. Yet the companies behind these projects have historically struggled to capture value from their creation.

This is the open source paradox: the most critical software in the world is often the hardest to monetize.

## How the Business Models Have Evolved

**Open Core** is the dominant model for commercial open source companies. The core product is open source; premium features (often enterprise-focused) are proprietary. HashiCorp, GitLab, and Elastic have all used variations of this model.

**Managed Services** is increasingly where value is captured. AWS, Azure, and GCP built massive businesses by offering managed versions of open source software — often at the frustration of the original creators. This tension led to the rise of...

**Source-Available Licenses** — a controversial middle ground where code is visible but usage rights are restricted. HashiCorp's BSL adoption was the highest-profile example, triggering community forks and significant debate.

**Support and Services** — the Red Hat model. Make money from enterprise support, training, and services around freely available software. Proven at scale but requires significant organizational investment.

## The Community Dilemma

Every commercial open source company faces the same fundamental tension: the community that made the software valuable expects it to remain free, while investors expect returns.

Managing this tension is as much a social challenge as a technical or business one. Companies that handle it well — that maintain genuine community goodwill while building sustainable businesses — tend to win long-term.

Those that are perceived as exploiting the community without giving back invariably face forks, defections, and damaged brand trust.

## What's Working in 2025

The most successful models share common traits:

1. Clear separation between community and commercial features
2. Strong community investment (governance, documentation, events)
3. Multiple revenue streams rather than dependence on one model
4. Transparent roadmaps and decision-making

The open source companies thriving today are those that figured out how to align community and commercial incentives, rather than treating them as opposing forces.

## Looking Forward

Open source will remain the foundation of the software industry. The business models will continue evolving, driven by the ongoing tension between cloud provider capture of open source value and the legitimate need for open source creators to build sustainable businesses.

The next phase may involve more cooperative structures — where cloud providers and open source companies find partnership models rather than adversarial ones. The alternative — an industry where open source creators can't sustain their work — benefits no one.
    `,
    category: 'Open Source',
    tags: ['Open Source', 'Business', 'Licensing', 'Community'],
    author: {
      name: 'Elena Kovacs',
      avatar: 'https://picsum.photos/seed/author6/100/100',
      bio: 'Tech Journalist & Open Source Advocate',
    },
    publishedAt: '2025-02-20',
    readTime: 8,
    images: [
      'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=1200&h=630&fit=crop',
      'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=500&fit=crop',
    ],
    featured: false,
  },
];

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug) || null;
}

export function getFeaturedPosts() {
  return blogPosts.filter((post) => post.featured);
}

export function getPostsByCategory(category) {
  return blogPosts.filter((post) => post.category === category);
}

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export const categoryColors = {
  'AI & Machine Learning': { bg: 'bg-electric/20', text: 'text-electric-light', border: 'border-electric/30' },
  'Web Development': { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
  'Cybersecurity': { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
  'Cloud & DevOps': { bg: 'bg-cyan-500/20', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  'Mobile Dev': { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30' },
  'Open Source': { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30' },
  'Startups': { bg: 'bg-flame/20', text: 'text-flame-light', border: 'border-flame/30' },
  'Hardware': { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' },
};

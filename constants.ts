import { StrategyStep, VaultFile } from "./types";

export const MOCK_FILES: VaultFile[] = [
  {
    id: 'f1',
    name: 'Q3_Financial_Context.pdf',
    type: 'pdf',
    category: 'Business',
    uploadDate: '2023-10-24',
    uploadedBy: 'Finance Dept',
    tags: ['Revenue', 'Budget', 'Constraints'],
    status: 'analyzed',
    insights: ['Budget reduced by 15% YoY', 'Focus on high-margin segments']
  },
  {
    id: 'f2',
    name: 'Brand_Guidelines_2023.pdf',
    type: 'pdf',
    category: 'Brand',
    uploadDate: '2023-09-10',
    uploadedBy: 'CMO',
    tags: ['Identity', 'Tone', 'Assets'],
    status: 'analyzed',
    insights: ['Primary color: Electric Blue', 'Tone: Confident & Direct']
  },
  {
    id: 'f3',
    name: 'Competitor_Analysis_Global.xls',
    type: 'xls',
    category: 'Market',
    uploadDate: '2023-10-20',
    uploadedBy: 'Strategy Team',
    tags: ['Competition', 'Gaps', 'Market Share'],
    status: 'analyzed',
    insights: ['Competitor X launching new AI tool', 'Gap in SME market']
  },
  {
    id: 'f4',
    name: 'Customer_Interviews_Transcript.doc',
    type: 'doc',
    category: 'Market',
    uploadDate: '2023-10-22',
    uploadedBy: 'Research Agency',
    tags: ['Audience', 'Pain Points'],
    status: 'processing',
    insights: []
  },
  {
    id: 'f5',
    name: 'Tech_Stack_Audit_v2.pdf',
    type: 'pdf',
    category: 'Business',
    uploadDate: '2023-10-25',
    uploadedBy: 'CTO',
    tags: ['Infrastructure', 'Legacy', 'Cloud'],
    status: 'analyzed',
    insights: ['Migration to AWS 80% complete', 'Legacy CRM causing data silos']
  },
  {
    id: 'f6',
    name: 'Social_Media_Performance_Q2.xls',
    type: 'xls',
    category: 'Market',
    uploadDate: '2023-08-15',
    uploadedBy: 'Social Team',
    tags: ['Engagement', 'Reach', 'TikTok'],
    status: 'analyzed',
    insights: ['Video content driving 3x engagement', 'LinkedIn growth stagnant']
  },
  {
    id: 'f7',
    name: 'Legal_Risk_Assessment.doc',
    type: 'doc',
    category: 'Business',
    uploadDate: '2023-10-01',
    uploadedBy: 'Legal Counsel',
    tags: ['Compliance', 'GDPR', 'Risk'],
    status: 'analyzed',
    insights: ['GDPR compliance audit required for EU expansion']
  },
  {
    id: 'f8',
    name: 'Campaign_Creative_Assets_Pack.img',
    type: 'img',
    category: 'Creative',
    uploadDate: '2023-10-28',
    uploadedBy: 'Creative Director',
    tags: ['Visuals', 'Banners', 'Social'],
    status: 'analyzed',
    insights: ['High contrast imagery performing best']
  },
  {
    id: 'f9',
    name: 'User_Journey_Map_2024.pdf',
    type: 'pdf',
    category: 'Brand',
    uploadDate: '2023-10-30',
    uploadedBy: 'UX Lead',
    tags: ['UX', 'Funnel', 'Onboarding'],
    status: 'analyzed',
    insights: ['Drop-off rate high at payment gateway']
  },
  {
    id: 'f10',
    name: 'Influencer_Partnership_List.xls',
    type: 'xls',
    category: 'Market',
    uploadDate: '2023-11-01',
    uploadedBy: 'PR Manager',
    tags: ['Influencers', 'Outreach', 'Budget'],
    status: 'pending',
    insights: []
  },
  {
    id: 'f11',
    name: 'Product_Roadmap_2025.pdf',
    type: 'pdf',
    category: 'Business',
    uploadDate: '2023-11-05',
    uploadedBy: 'Product Owner',
    tags: ['Features', 'Timeline', 'Launch'],
    status: 'analyzed',
    insights: ['Q1 focus on Mobile App', 'AI integration delayed to Q3']
  },
  {
    id: 'f12',
    name: 'Key_Account_Revenue_Projections.xls',
    type: 'xls',
    category: 'Business',
    uploadDate: '2023-11-10',
    uploadedBy: 'Sales VP',
    tags: ['Sales', 'Forecast', 'Enterprise'],
    status: 'analyzed',
    insights: ['Enterprise segment expected to grow 20%']
  },
  {
    id: 'f13',
    name: 'Cultural_Trends_Report_GenZ.pdf',
    type: 'pdf',
    category: 'Market',
    uploadDate: '2023-11-12',
    uploadedBy: 'Strategy Intern',
    tags: ['Trends', 'GenZ', 'Culture'],
    status: 'analyzed',
    insights: ['Authenticity valued over production quality']
  },
  {
    id: 'f14',
    name: 'Logo_Refresh_Options_v3.img',
    type: 'img',
    category: 'Creative',
    uploadDate: '2023-11-15',
    uploadedBy: 'Design Agency',
    tags: ['Branding', 'Logo', 'Design'],
    status: 'analyzed',
    insights: ['Option B aligns best with "Tech Leader" archetype']
  },
  {
    id: 'f15',
    name: 'SEO_Keyword_Strategy.doc',
    type: 'doc',
    category: 'Market',
    uploadDate: '2023-11-18',
    uploadedBy: 'SEO Specialist',
    tags: ['SEO', 'Keywords', 'Content'],
    status: 'analyzed',
    insights: ['High opportunity in long-tail query segments']
  },
  {
    id: 'f16',
    name: 'Employee_Engagement_Survey.pdf',
    type: 'pdf',
    category: 'Business',
    uploadDate: '2023-11-20',
    uploadedBy: 'HR Director',
    tags: ['HR', 'Culture', 'Feedback'],
    status: 'analyzed',
    insights: ['Remote work policy satisfaction is high']
  },
  {
    id: 'f17',
    name: 'Voice_of_Customer_Q3.doc',
    type: 'doc',
    category: 'Market',
    uploadDate: '2023-11-22',
    uploadedBy: 'Support Lead',
    tags: ['Feedback', 'Support', 'NPS'],
    status: 'analyzed',
    insights: ['Feature request: Dark mode is top priority']
  },
   {
    id: 'f18',
    name: 'Partnership_Agreement_Draft.pdf',
    type: 'pdf',
    category: 'Business',
    uploadDate: '2023-11-25',
    uploadedBy: 'Legal',
    tags: ['Contracts', 'Partnerships'],
    status: 'pending',
    insights: []
  },
   {
    id: 'f19',
    name: 'Holiday_Campaign_Moodboard.img',
    type: 'img',
    category: 'Creative',
    uploadDate: '2023-11-28',
    uploadedBy: 'Art Director',
    tags: ['Campaign', 'Holiday', 'Visuals'],
    status: 'analyzed',
    insights: ['Warm color palette suggested for emotional resonance']
  },
  {
    id: 'f20',
    name: 'Competitor_Ad_Spend_Report.xls',
    type: 'xls',
    category: 'Market',
    uploadDate: '2023-12-01',
    uploadedBy: 'Media Agency',
    tags: ['Ads', 'Spend', 'Benchmark'],
    status: 'analyzed',
    insights: ['Competitor Y increasing spend on Instagram Reels']
  }
];

export const STRATEGY_STEPS: StrategyStep[] = [
  {
    id: 1,
    title: "Project Setup",
    purpose: "Create a clean, governed workspace.",
    inputs: ["Brand", "Market", "Scope", "Roles"],
    aiOutputTitle: "Workspace Configuration",
    aiOutputContent: {
      status: "Ready",
      workspace_id: "WS-9928",
      permissions: "Marketing Team (Read/Write), Agency (View)",
      missing_items: ["Q4 Projected Spend", "Legal Mandatories v2"],
      governance_score: "92/100"
    },
    nextStep: "Brand DNA",
    status: "completed"
  },
  {
    id: 2,
    title: "Brand DNA",
    purpose: "Define the brand identity based on Vault data.",
    inputs: ["Purpose", "Mission", "Values"],
    aiOutputTitle: "Brand Identity Matrix",
    aiOutputContent: {
      essence: "Empowering Intelligence",
      archetype: "The Sage / The Creator",
      values: ["Innovation", "Transparency", "Agility"],
      positioning: "The strategic OS for modern marketers.",
      contradictions_flagged: "Value 'Transparency' conflicts with restricted access protocols in uploaded security doc."
    },
    nextStep: "Business Objectives",
    status: "active"
  },
  {
    id: 3,
    title: "Business Objectives",
    purpose: "Clarify the business goals.",
    inputs: ["Financial Reports", "KPIs"],
    aiOutputTitle: "Strategic Goals",
    aiOutputContent: {
      primary_objective: "Increase market share in SME sector by 15%",
      supporting_objectives: ["Launch self-serve platform", "Reduce churn by 5%"],
      kpis: ["MRR", "CAC", "NPS"],
      budget_allocation: "40% Product, 30% Marketing, 30% Sales",
      timeline: "Q1 2024 - Q4 2024"
    },
    nextStep: "Project Decoder",
    status: "locked"
  },
  {
    id: 4,
    title: "Project Decoder",
    purpose: "Identify the real problem.",
    inputs: ["Brief", "Stakeholder Interviews"],
    aiOutputTitle: "Problem Definition",
    aiOutputContent: "The perceived problem is 'low awareness', but the data suggests the real problem is 'complexity of onboarding'. Clients drop off at the 3rd step of setup.",
    nextStep: "Category & Competitive Insights",
    status: "locked"
  },
  {
    id: 5,
    title: "Category & Competitive",
    purpose: "Understand the landscape.",
    inputs: ["Market Reports", "Competitor Intel"],
    aiOutputTitle: "Landscape Analysis",
    aiOutputContent: "Market is saturated with generic AI tools. Opportunity exists in 'vertical-specific' solutions. Competitor BlueOcean is pivoting to enterprise, leaving mid-market open.",
    nextStep: "Audience & Journey",
    status: "locked"
  },
  {
    id: 6,
    title: "Audience & Journey",
    purpose: "Define target audiences and behavior.",
    inputs: ["Personas", "Analytics"],
    aiOutputTitle: "Audience Profile: The 'Overwhelmed Strategist'",
    aiOutputContent: "Needs: Speed and accuracy. Pain Point: Too much data, too little insight. Journey: Awareness -> Trial (Friction point) -> Adoption.",
    nextStep: "Brand Health",
    status: "locked"
  },
  {
    id: 7,
    title: "Brand Health & Gap",
    purpose: "Map aspiration vs reality.",
    inputs: ["Brand Tracker", "Social Sentiment"],
    aiOutputTitle: "Health Dashboard",
    aiOutputContent: "Aspiration: Tech Leader. Reality: Reliable Utility. Gap: Lack of thought leadership content.",
    nextStep: "Tensions & Key Insights",
    status: "locked"
  },
  {
    id: 8,
    title: "Tensions & Insights",
    purpose: "Identify the strategic tension.",
    inputs: ["Cultural Trends", "Consumer Data"],
    aiOutputTitle: "Strategic Tension",
    aiOutputContent: "Customers want AI automation but fear losing their personal touch/job security. Insight: AI shouldn't replace you; it should promote you.",
    nextStep: "Brand Strategy",
    status: "locked"
  },
  {
    id: 9,
    title: "Brand Strategy",
    purpose: "Define how the brand will win.",
    inputs: ["All previous steps"],
    aiOutputTitle: "Winning Strategy",
    aiOutputContent: "Position MarketingOS not as a tool, but as a 'Partner'. Promise: 'Your best work, faster.'",
    nextStep: "Creative Brief",
    status: "locked"
  },
  {
    id: 10,
    title: "Creative Brief Gen",
    purpose: "Translate strategy into brief.",
    inputs: ["Strategy"],
    aiOutputTitle: "Generated Brief",
    aiOutputContent: {
      get: "Mid-market strategists",
      who: "Are drowning in data",
      to: "Adopt MarketingOS",
      by: "Proving it amplifies their unique creativity rather than replacing it."
    },
    nextStep: "Big Brand Idea",
    status: "locked"
  },
  {
    id: 11,
    title: "Big Brand Idea",
    purpose: "Create the organizing platform.",
    inputs: ["Brief"],
    aiOutputTitle: "Creative Platforms",
    aiOutputContent: ["Concept 1: The Second Brain", "Concept 2: Unleash Your Genius", "Concept 3: Strategy at Speed of Thought"],
    nextStep: "Comms Framework",
    status: "locked"
  },
  {
    id: 12,
    title: "Comms Framework",
    purpose: "Orchestrate across channels.",
    inputs: ["Media Plan"],
    aiOutputTitle: "Channel Ecosystem",
    aiOutputContent: "Lead with LinkedIn for thought leadership. Use YouTube for demos. Retargeting for trial users.",
    nextStep: "Campaign Concepts",
    status: "locked"
  },
  {
    id: 13,
    title: "Campaign Concepts",
    purpose: "Generate multi-channel concepts.",
    inputs: ["Idea", "Framework"],
    aiOutputTitle: "Campaign Concept: 'The Empty Chair'",
    aiOutputContent: "Visual: A boardroom with an empty chair reserved for MarketingOS. Copy: 'The smartest person in the room is the room itself.'",
    nextStep: "Execution Generator",
    status: "locked"
  },
  {
    id: 14,
    title: "Execution Generator",
    purpose: "Turn concepts into assets.",
    inputs: ["Concepts"],
    aiOutputTitle: "Asset List",
    aiOutputContent: ["LinkedIn Carousel (5 slides)", "15s Video Ad Script", "Landing Page Copy V1", "Email Nurture Sequence"],
    nextStep: "Performance & Learning",
    status: "locked"
  },
  {
    id: 15,
    title: "Performance (V2)",
    purpose: "Close the loop.",
    inputs: ["Live Data"],
    aiOutputTitle: "Loop Closure",
    aiOutputContent: "This feature will activate in V2. Currently collecting baseline performance data.",
    nextStep: "Complete",
    status: "locked"
  }
];
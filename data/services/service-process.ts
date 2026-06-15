// data/services/services-list.ts  (relevant process section)

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  deliverables: string;
  duration: string;
}

export interface ServiceProcessGroup {
  heading: string;
  steps: ProcessStep[];
}

export const serviceProcessMap: Record<string, ServiceProcessGroup> = {
  "ai-agents": {
    heading: "Our Approach to AI Agent Deployment",
    steps: [
      {
        id: "01",
        title: "Discover",
        description:
          "Identify high-value opportunities where AI Agents can deliver measurable business impact. This stage includes use-case discovery, value mapping, data readiness assessment, and establishing a governance baseline.",
        deliverables:
          "Use-case backlog, ROI model, and solution options (build, buy, or hybrid).",
        duration: "1–2 weeks",
      },
      {
        id: "02",
        title: "Prove",
        description:
          "Validate the core technical feasibility and business value of the highest-priority use case through rapid prototyping. This minimizes investment risk before committing to full-scale development.",
        deliverables:
          "Proof of Concept (PoC) demo, architecture blueprint, and validation report.",
        duration: "2–4 weeks",
      },
      {
        id: "03",
        title: "Pilot",
        description:
          "Develop and deploy a production-grade version of the AI agent to a controlled group of users. Focuses on testing integrations, refining agent behaviors, gathering real-world feedback, and monitoring performance.",
        deliverables:
          "Live pilot deployment, user feedback log, and production rollout plan.",
        duration: "4–8 weeks",
      },
      {
        id: "04",
        title: "Scale",
        description:
          "Roll out the AI agent organization-wide while establishing continuous improvement pipelines. Expand functionality, integrate deeper into enterprise systems, and implement robust LLM operations (LLMOps) and monitoring.",
        deliverables:
          "Enterprise-wide deployment, LLMOps monitoring dashboard, and continuous optimization roadmap.",
        duration: "Ongoing",
      },
    ],
  },
  "intelligent-automation": {
  heading: "Our approach: strategy to scale",
  steps: [
    {
      id: "01",
      title: "Discover",
      description:
        "A focused session to uncover bottlenecks and identify automation-ready workflows. We map opportunities, create your automation blueprint, define workflows, select the right tools, design integrations, and build the automation architecture while preparing governance and success criteria before implementation.",
      deliverables:
        "Process list, Value model, Automation roadmap, Solution blueprint, Pilot plan, and ROI model.",
      duration: "2 weeks",
    },
    {
      id: "02",
      title: "Pilot",
      description:
        "Build and validate a focused automation pilot for one or two high-impact workflows while measuring performance, accuracy, and business value. This phase transitions into creating a production-ready automation system complete with integrations, monitoring, and human-in-the-loop workflows.",
      deliverables:
        "Working pilot, Metrics dashboard, Compliance checklist, Live MVP, Operational metrics, and Training resources.",
      duration: "4–10 weeks",
    },
    {
      id: "03",
      title: "Transform & Scale",
      description:
        "Scale automation across departments and processes organization-wide. We focus on developing reusable components, optimizing overall system performance, and embedding continuous improvement pipelines into your daily operations.",
      deliverables:
        "Multi-process rollout, Governance playbook, and Performance reports.",
      duration: "90 days onwards",
    },
  ],
},
"machine-learning-solutions": {
  heading: "Here’s how we deliver",
  steps: [
    {
      id: "01",
      title: "Discovery & planning",
      description:
        "We start by understanding your business challenges and goals to uncover where machine learning can drive real value. Our experts identify and prioritize high-impact opportunities that balance feasibility with measurable ROI.",
      deliverables:
        "Prioritized ML use cases, feasibility assessment, and strategic implementation roadmap.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Data foundation & architecture",
      description:
        "Every engagement begins with a deep understanding of your business objectives. Together, we identify high-value ML opportunities, assess data readiness, map pipeline architecture, and define success metrics that guide a clear roadmap for secure implementation.",
      deliverables:
        "Data readiness report, pipeline architecture blueprint, and defined success metrics.",
      duration: "2–4 weeks",
    },
    {
      id: "03",
      title: "Model development & deployment",
      description:
        "From insight to implementation, our teams transform data into intelligent systems. We develop, train, test, and deploy production-grade models tailored to your specific challenges, integrating them seamlessly with your existing infrastructure and workflows for real-world impact.",
      deliverables:
        "Trained ML models, production deployment scripts, and system integration validation.",
      duration: "4–8 weeks",
    },
    {
      id: "04",
      title: "MLOps, monitoring & governance",
      description:
        "Operational excellence is at the core of our process. Through automated CI/CD pipelines, ongoing drift and performance monitoring, and built-in governance, we ensure every model remains accurate, transparent, secure, and compliant throughout its active lifecycle.",
      deliverables:
        "CI/CD automation pipelines, MLOps monitoring dashboard, and compliance/governance framework.",
      duration: "Ongoing",
    },
    {
      id: "05",
      title: "Scale, optimize & evolve",
      description:
        "We help you expand successful pilots into enterprise-wide solutions. Our teams continuously optimize inference performance, retrain models with fresh data streams, and upskill your internal teams to build in-house ML maturity for sustained, long-term business impact.",
      deliverables:
        "Enterprise scaling plan, automated retraining schedules, and team hand-off training resources.",
      duration: "Ongoing",
    },
  ],
},
"data-science-predictive-analytics": {
  heading: "How we build predictive intelligence that delivers measurable impact",
  steps: [
    {
      id: "01",
      title: "Define the predictive objective",
      description:
        "We start by understanding the business decisions you want to improve and the predictions required to support them. Our team assesses data availability, evaluates signal strength, and confirms feasibility before moving forward.",
      deliverables:
        "Problem definition, Data Science readiness score, and Use case feasibility report.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Prepare & engineer",
      description:
        "We transform raw data into analysis-ready assets by cleaning datasets, building feature sets, and creating structured data layers. This includes temporal features, segmentation variables, behavioral patterns, and domain signals that enhance model accuracy.",
      deliverables:
        "Analytical datasets, Feature store assets, and Data preprocessing pipelines.",
      duration: "2–3 weeks",
    },
    {
      id: "03",
      title: "Build and validate models",
      description:
        "We develop multiple model candidates using statistical and machine learning techniques. Each model undergoes accuracy testing, cross-validation, and scenario evaluation to ensure performance holds under real business conditions.",
      deliverables:
        "Model prototypes, Validation metrics, and Benchmark comparison.",
      duration: "3–5 weeks",
    },
    {
      id: "04",
      title: "Deploy into production",
      description:
        "We integrate the selected model into your operational systems using APIs, workflow triggers, or scheduled jobs. This ensures predictions flow directly into your CRM, ERP, support tools, or planning environment where teams take action.",
      deliverables:
        "Deployed prediction service, Integration workflows, and Deployment documentation.",
      duration: "2–4 weeks",
    },
    {
      id: "05",
      title: "Monitor and improve continuously",
      description:
        "We track live model accuracy, monitor drift, and evaluate changes in feature behavior. Automated alerts, retraining cycles, and governance checks ensure your predictive systems remain reliable as data evolves.",
      deliverables:
        "Monitoring dashboard, Drift alerts, and Optimization roadmap.",
      duration: "Ongoing",
    },
  ],
},
"data-governance-bi": {
  heading: "Our proven data governance approach delivering excellence",
  steps: [
    {
      id: "01",
      title: "Discovery & current state assessment",
      description:
        "We evaluate data quality, BI reporting gaps, lineage, governance maturity, and architectural constraints to establish a baseline for your enterprise data landscape.",
      deliverables:
        "Maturity assessment, gap analysis report, and current-state lineage map.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Architecture & governance design",
      description:
        "Define frameworks, operational roles, metadata structures, data models, and specific tool recommendations tailored to support your compliance and reporting objectives.",
      deliverables:
        "Governance framework blueprint, target data models, and tool evaluation matrix.",
      duration: "2–3 weeks",
    },
    {
      id: "03",
      title: "Build & integrate",
      description:
        "Develop and implement robust data pipelines, data catalogs, centralized warehouses, analytical dashboards, data quality rules, and automated governance controls.",
      deliverables:
        "Production data pipelines, active data catalog, and configured quality rule sets.",
      duration: "4–6 weeks",
    },
    {
      id: "04",
      title: "Operationalize & govern",
      description:
        "Establish formal stewardship playbooks, standing governance committees, real-world data observability tools, and specialized training programs to embed compliance into company culture.",
      deliverables:
        "Data stewardship playbooks, operational observability dashboard, and team training materials.",
      duration: "3–4 weeks",
    },
    {
      id: "05",
      title: "Optimize & scale",
      description:
        "Extend semantic layers, integrate advanced analytics capabilities, enable true self-service BI environments, and systematically expand governance coverage to new business domains.",
      deliverables:
        "Extended semantic layer configuration, self-service BI roadmap, and continuous optimization plan.",
      duration: "Ongoing",
    },
  ],
},
"genai-consulting-workshops": {
  heading: "Our approach: starting with a 1-day workshop",
  steps: [
    {
      id: "01",
      title: "Discover",
      description:
        "Designed for decision-makers to explore where AI fits in their business. Through a collaborative AI workshop and deep-dive discovery sessions, we identify high-impact opportunities, assess data readiness, outline an adoption roadmap, and create a comprehensive blueprint for your GenAI implementation featuring clear architectural and data strategies.",
      deliverables:
        "Readiness report, Use-case map, Prioritized roadmap, Use-case backlog, ROI model, and Solution blueprint.",
      duration: "2 weeks",
    },
    {
      id: "02",
      title: "Pilot",
      description:
        "Validate your GenAI concept through a focused proof of value pilot, such as a RAG-based copilot or workflow automation agent, while confirming performance against defined success metrics. This transitions into building a 90-day production-ready MVP equipped with enterprise-grade authentication, logging, monitoring, and human-in-the-loop workflows.",
      deliverables:
        "Interactive demo, Performance metrics, Compliance checklist, Live MVP deployment, SLOs, Adoption plan, and Training resources.",
      duration: "4–10 weeks",
    },
    {
      id: "03",
      title: "Transform & scale",
      description:
        "Build and deploy full-scale GenAI products designed for seamless enterprise integration, superior user experiences, and advanced optimization. We systematically scale these intelligent solutions across your entire organization while establishing long-term operational framework protection.",
      deliverables:
        "Multi-use-case rollout, Performance reports, and Operational playbooks.",
      duration: "90 days onwards",
    },
  ],
},
"ai-poc-mvp-development": {
  heading: "Our approach: from PoC to scale",
  steps: [
    {
      id: "01",
      title: "Discover",
      description:
        "Identify high-value opportunities where AI can deliver measurable business impact. This stage includes use-case discovery, value mapping, data readiness assessment, and establishing governance baselines.",
      deliverables:
        "Use-case backlog and ROI model.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Pilot",
      description:
        "Turn AI concepts into validated proofs of value by designing and building a focused PoC, such as a RAG-based copilot or workflow integration. This feeds directly into developing a production-ready MVP designed for scalability and reliability, complete with authentication, logging, monitoring, cost controls, and human-in-the-loop workflows.",
      deliverables:
        "Working demo, Metrics baseline, Initial risk and compliance assessment, MVP in production, SLOs, Adoption plan, and Training resources.",
      duration: "4–10 weeks",
    },
    {
      id: "03",
      title: "Transform & Scale",
      description:
        "Expand AI adoption across business functions with optimized performance and governance. This phase focuses on multi-use-case rollout, deep performance tuning, cost control enforcement, and establishing continuous improvement frameworks.",
      deliverables:
        "Cross-workflow integration, Performance and cost optimization reports, and Operating model.",
      duration: "3–6 months",
    },
  ],
},
"mlops-ai-infrastructure": {
  heading: "How we build enterprise grade MLOps",
  steps: [
    {
      id: "01",
      title: "Assess & architect",
      description:
        "We evaluate your data systems, cloud environment, and model lifecycle processes to design a scalable architecture blueprint tailored to your enterprise security and performance requirements.",
      deliverables:
        "Infrastructure assessment, MLOps architecture blueprint, and tool stack recommendations.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Build & automate",
      description:
        "We implement automated CI/CD pipelines, model registries, and robust orchestration layers using enterprise-standard tools like Docker, Kubernetes, and MLflow to ensure reproducible training runs.",
      deliverables:
        "CI/CD pipeline configurations, automated training workflows, and centralized model registry setup.",
      duration: "3–5 weeks",
    },
    {
      id: "03",
      title: "Deploy & monitor",
      description:
        "Models are deployed into controlled production environments with automated validation checks, real-time performance monitoring dashboards, and sophisticated data/concept drift detection alerts.",
      deliverables:
        "Production deployment scripts, monitoring dashboards, and automated alert systems.",
      duration: "2–4 weeks",
    },
    {
      id: "04",
      title: "Optimize & scale",
      description:
        "We optimize overall compute costs, establish automated retraining cycles, and prepare your foundational infrastructure for high-throughput, multi-model, and multi-region scalability.",
      deliverables:
        "Cost optimization report, automated retraining pipelines, and cross-region scaling playbook.",
      duration: "Ongoing",
    },
  ],
},
"data-engineering-integration": {
  heading: "How we deliver reliable data science outcomes",
  steps: [
    {
      id: "01",
      title: "Assess & audit",
      description:
        "We start by profiling existing data sources, APIs, and legacy databases to understand structure, flow, and dependencies. Our team maps out your current data ecosystem, identifies silos, and defines a maturity baseline for engineering and integration readiness.",
      deliverables:
        "Data audit, Quality assessment, and Integration roadmap.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Design & architecture",
      description:
        "Next, we design a scalable architecture tailored to your goals, from modern data warehouses and lakes to hybrid setups that connect cloud and on-prem systems. Every blueprint ensures security, compliance, and future readiness for analytics and AI.",
      deliverables:
        "Data flow diagrams, Architecture blueprint, and Governance and access model.",
      duration: "2–3 weeks",
    },
    {
      id: "03",
      title: "Pipeline development & integration",
      description:
        "We build automated ETL and ELT pipelines that move and prepare data between systems such as CRMs, ERPs, and SaaS platforms. These pipelines ensure that your data is always clean, consistent, and ready for reporting or AI initiatives.",
      deliverables:
        "ETL/ELT pipelines, Real-time data integrations, and Centralized storage.",
      duration: "3–5 weeks",
    },
    {
      id: "04",
      title: "Validation & optimization",
      description:
        "We validate pipeline accuracy, run data quality checks, and benchmark performance across compute and storage layers. This step ensures that every transformation meets SLA, lineage, and compliance requirements before go-live.",
      deliverables:
        "Validation reports, Performance metrics, and Optimization plan.",
      duration: "1–2 weeks",
    },
    {
      id: "05",
      title: "Scale & monitor",
      description:
        "Once your data ecosystem is live, we enable monitoring, alerting, and cost control to keep operations secure, efficient, and predictable as data volume grows.",
      deliverables:
        "Monitoring dashboards, Cost optimization plan, and Continuous improvement roadmap.",
      duration: "Ongoing",
    },
  ],
},
"discovery-workshops": {
  heading: "Our three-stage process for fast, reliable discovery",
  steps: [
    {
      id: "01",
      title: "Kickoff & alignment",
      description:
        "We align key stakeholders through focused interviews, objective setting sessions, and scope clarification to build a unified foundation for the engagement.",
      deliverables:
        "Shared vision document and agreed project goals.",
      duration: "1–3 days",
    },
    {
      id: "02",
      title: "Requirements, risks & prototyping",
      description:
        "We gather and prioritize functional requirements, perform deep technical analysis, and build rapid PoCs or prototypes to de-risk high-complexity areas early in the process.",
      deliverables:
        "Requirement specifications, validated UX prototype, and comprehensive risk map.",
      duration: "1–2 weeks",
    },
    {
      id: "03",
      title: "Roadmap, estimates & architecture",
      description:
        "We design the technical architecture, formulate the integration strategy, establish team resourcing plans, and map out the complete delivery timeline and budget framework.",
      deliverables:
        "Software Requirements Specification (SRS), project roadmap, migration plan, and detailed estimates.",
      duration: "3–5 days",
    },
  ],
},
"technical-feasibility-study": {
  heading: "Our approach to product strategy",
  steps: [
    {
      id: "01",
      title: "Diagnose",
      description:
        "We analyze product data, user behavior, competitive context, team workflows, and product-market dynamics to identify the core challenges and opportunities within your ecosystem.",
      deliverables:
        "Product data audit, competitive landscape analysis, and workflow bottleneck assessment.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Define",
      description:
        "We shape the overarching product vision, isolate high-conviction strategic bets, map out immediate opportunities, and establish the core KPIs required to measure success.",
      deliverables:
        "Product vision statement, strategic bets framework, opportunity map, and KPI dashboard baseline.",
      duration: "2–3 weeks",
    },
    {
      id: "03",
      title: "Prioritize",
      description:
        "We build a grounded roadmap backed by objective impact scoring models, ensuring complete cross-functional alignment and a clear path forward for development teams.",
      deliverables:
        "Grounded product roadmap, impact scoring matrix, and cross-team alignment charter.",
      duration: "1–2 weeks",
    },
    {
      id: "04",
      title: "Validate",
      description:
        "We continuously test foundational assumptions, evaluate early user signals, and rapidly refine tactical execution plans based on real, empirical insight before large-scale engineering commitments.",
      deliverables:
        "Assumption validation log, user signal report, and refined product specifications.",
      duration: "2–4 weeks",
    },
    {
      id: "05",
      title: "Guide",
      description:
        "We help internal teams transition to and operate within a repeatable, healthy rhythm, characterized by clean backlogs, structured decision-making frameworks, and continuous KPI review. This creates a product strategy that is actually usable, not a deck that collects dust.",
      deliverables:
        "Operational playbook, structured decision-making framework, and optimized product backlog.",
      duration: "Ongoing",
    },
  ],
},
"digital-transformation-consulting": {
  heading: "How we deliver digital transformation with measurable gains",
  steps: [
    {
      id: "01",
      title: "Stabilizing current systems",
      description:
        "Evaluate the organization’s technology architecture, data flows, cloud usage, operational workflows, and security posture. We analyze inefficiencies to pinpoint delays, manual dependencies, and integration gaps, ranking near-term initiatives using impact and feasibility criteria to execute targeted updates that improve reliability and workflow consistency without disrupting ongoing operations.",
      deliverables:
        "Assessment report, Capability maturity map, Risk and constraint summary, and Stabilization plan.",
      duration: "3–6 weeks",
    },
    {
      id: "02",
      title: "Enhancing and adding new features",
      description:
        "Collaborate with stakeholders to determine the most impactful digital enhancements while evaluating system dependencies and alignment with transformation goals. We design and build these enhancements using modern engineering, UX, and data practices, validating each through structured testing for reliability and user adoption.",
      deliverables:
        "Enhancement backlog, Prioritization matrix, Updated experience and feature designs, and QA and validation reports.",
      duration: "4–8 weeks",
    },
    {
      id: "03",
      title: "Migration and transition",
      description:
        "Prepare and execute data or workflow migrations required to support the future-state architecture. We maintain strict business continuity throughout the process by utilizing staged transitions, continuous validation checks, and comprehensive team enablement.",
      deliverables:
        "Migration plan, Data validation reports, Transition playbook, and Training resources.",
      duration: "4–6 weeks",
    }
  ],
},
"ui-ux-design-workshops": {
  heading: "Our workshop approach is built on five core principles",
  steps: [
    {
      id: "01",
      title: "Research & understanding",
      description:
        "This phase focuses on gathering the insights needed to design the right product. We run stakeholder workshops, UX research workshop activities, competitive analysis, and system audits to understand business goals, user behavior, major use cases, and technical constraints. This helps us identify the features, workflows, and design opportunities that will shape your product direction.",
      deliverables:
        "Stakeholder alignment matrix, competitive analysis report, system audit log, and initial feature/opportunity list.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "UX mapping & scope alignment",
      description:
        "Map user journeys, define personas, and clarify the primary flows your product must support. Through collaborative sessions including customer journey mapping workshop methods, we outline key use cases, validate assumptions, and confirm the product scope. This alignment reduces ambiguity and ensures the entire team is working from the same strategic foundation before design begins.",
      deliverables:
        "User journey maps, user personas, validated assumption log, and confirmed product scope document.",
      duration: "1 week",
    },
    {
      id: "03",
      title: "Wireframes & visual direction",
      description:
        "Translate your confirmed flows into structured wireframes that show exactly how users move through the product. Alongside this, we establish the visual direction—setting the design language, UI principles, and early components that will evolve into a scalable design system. Tools like Figma, Sketch, and Miro support early low / high fidelity prototype development before polishing the final UI.",
      deliverables:
        "Structured wireframes, design language guidelines, UI core principles, and initial design system components.",
      duration: "2 weeks",
    },
    {
      id: "04",
      title: "Interactive prototype & user stories",
      description:
        "Build an interactive prototype that brings your core use cases to life. This clickable model built in Proto.io, InVision, or Figma allows stakeholders to experience real user flows, test assumptions, and provide feedback early. We document supporting user stories, requirements, and design specifications to guide engineering teams with clarity, often validated through usability testing on tools like Maze and Lookback.",
      deliverables:
        "Clickable interactive prototype, documented user stories, functional requirements, and usability testing validation report.",
      duration: "2–3 weeks",
    },
    {
      id: "05",
      title: "Development roadmap",
      description:
        "Develop a detailed roadmap that outlines milestones, prioritized features, dependencies, and recommended next steps. This includes a development plan and IT solution outline that equips your engineering team to move into build mode with confidence reducing risk, avoiding rework, and accelerating delivery.",
      deliverables:
        "Detailed product roadmap, prioritized feature backlog, dependency map, and IT solution implementation outline.",
      duration: "1 week",
    },
  ],
},
"software-audit": {
  heading: "Our structured three-step software audit process",
  steps: [
    {
      id: "01",
      title: "Analyze & diagnose",
      description:
        "We perform deep code quality reviews, static code analysis, and architecture performance assessments alongside SAST security vulnerability scans and full SDLC process and documentation reviews to map out foundational vulnerabilities.",
      deliverables:
        "Findings mapped to ISO 25010 and SEI CERT standards, highlighting code smells, anti-patterns, security risks, and maintainability issues.",
      duration: "1–3 weeks",
    },
    {
      id: "02",
      title: "Evaluate & prioritize",
      description:
        "We execute rigorous technical debt evaluations, calculate maintainability and risk scoring metrics, perform compliance and security posture analyses, and rank vulnerabilities, defects, and strategic improvement areas into a logical roadmap.",
      deliverables:
        "Clear prioritization matrix, validated impact levels, and risk heatmaps.",
      duration: "1–2 weeks",
    },
    {
      id: "03",
      title: "Recommend & support",
      description:
        "We formulate actionable remediation recommendations, build targeted architecture and code improvement guidance, and design a modern modernization roadmap for legacy systems, backed by optional hands-on support for fixes and implementation.",
      deliverables:
        "Structured improvement roadmap with achievable next steps.",
      duration: "2–6 weeks",
    },
  ],
},
"process-optimization": {
  heading: "A structured methodology for process optimization",
  steps: [
    {
      id: "01",
      title: "Assess & map",
      description:
        "We map out your core business processes and conduct deep stakeholder interviews and workflow analysis. This enables us to capture baseline performance metrics and uncover operational inefficiencies and bottleneck limitations.",
      deliverables:
        "Clear understanding of current processes (as-is state), workflow dependency maps, and baseline metrics.",
      duration: "1–3 weeks",
    },
    {
      id: "02",
      title: "Redesign & optimize",
      description:
        "We apply rigorous Lean/Six Sigma analysis to evaluate performance variations, execute process redesign and re-engineering workflows, assess high-value automation opportunities, and remediate systemic efficiency and quality gaps.",
      deliverables:
        "Improved workflows, automation recommendations, future-state (to-be) design patterns, and gap analysis.",
      duration: "3–8 weeks",
    },
    {
      id: "03",
      title: "Implement & improve",
      description:
        "We provide end-to-end change management support to ensure smooth organizational transitions, roll out custom workflow automation scripts where applicable, configure formal process governance layers, and establish continuous improvement frameworks.",
      deliverables:
        "Sustainable, measurable operational improvement, automation systems runtime deployment, and operational governance playbooks.",
      duration: "Ongoing",
    },
  ],
},
"quality-assurance-testing": {
  heading: "Our agile QA methodology",
  steps: [
    {
      id: "01",
      title: "Requirement & scope analysis",
      description:
        "Identify requirements, user journeys, and acceptance criteria to establish clear testing objectives and uncover early architectural and functional risks.",
      deliverables:
        "Testing objectives mapping, risk registry, and verified acceptance criteria.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Sprint based test planning",
      description:
        "Create detailed sprint-level test plans covering explicit scenarios, target environments, test data preparation requirements, regression priorities, and automation opportunities.",
      deliverables:
        "Sprint test plans, regression priority matrices, and mock test data repositories.",
      duration: "1 week",
    },
    {
      id: "03",
      title: "Test execution",
      description:
        "Run functional, integration, exploratory, and automated test suites to validate workflows, detect complex defects, and ensure cross-platform stability across target builds.",
      deliverables:
        "Test execution logs, test coverage reports, and functional health validation certificates.",
      duration: "2–3 weeks",
    },
    {
      id: "04",
      title: "Defect logging & tracking",
      description:
        "Document issues thoroughly with reproduction steps, prioritize based on business impact, and collaborate closely with engineering teams to resolve defects quickly.",
      deliverables:
        "Bug tracking reports, priority-to-resolution matrices, and verified patch logs.",
      duration: "1–2 weeks",
    },
    {
      id: "05",
      title: "Continuous testing through CI/CD",
      description:
        "Integrate automated tests directly into CI/CD pipelines to deliver real-time regression feedback, eliminate manual release bottlenecks, and maintain consistent deployment quality.",
      deliverables:
        "Automated CI/CD test pipeline configuration, real-time quality gate rules, and build stability dashboards.",
      duration: "Ongoing",
    },
  ],
},

"ux-audit": {
  heading: "Here’s how we do it",
  steps: [
    {
      id: "01",
      title: "Set clear audit goals",
      description:
        "Define the foundation of the UX audit through a focused discovery session where we understand your product, user behavior, and business objectives. We shape the user experience audit around high-value journeys, outline scope for your website UX audit or software UX audit, identify key audiences, and align on what success means before evaluation begins.",
      deliverables:
        "Audit scope definition, high-value journey maps, audience profiles, and alignment matrix.",
      duration: "1 week",
    },
    {
      id: "02",
      title: "Perform a comprehensive UX audit",
      description:
        "Conduct a structured, end-to-end UX auditing process using expert review methods and data-driven insights. This includes heuristic evaluation, competitor benchmarking, usability issues analysis, and a technical UX review to uncover friction points. We map problems by severity, assess consistency and accessibility, and validate patterns against UX best practices and available analytics.",
      deliverables:
        "Heuristic evaluation logs, competitor benchmarking analysis, usability friction mapping, and severity logs.",
      duration: "2–3 weeks",
    },
    {
      id: "03",
      title: "Prepare a clear, actionable report",
      description:
        "Deliver a detailed UX report that includes evidence, prioritized issues, and recommendations organized by impact and effort. Along with a practical UX audit checklist, we create a roadmap that helps your team improve usability, reduce friction, and strengthen high-value conversion paths.",
      deliverables:
        "Comprehensive UX report, UX audit checklist, conversion path optimization roadmap, and impact-effort matrix.",
      duration: "1–2 weeks",
    },
  ],
},
"cloud-strategy-architecture": {
  heading: "Our cloud strategy and architecture delivery process",
  steps: [
    {
      id: "01",
      title: "Assess and audit",
      description:
        "Understand your current landscape from both a technical and business perspective. We evaluate infrastructure, applications, data flows, risks, and operational maturity to determine what must modernize first, what can move later, and where the highest ROI opportunities exist.",
      deliverables:
        "Architecture readiness scorecard, dependency map, and risk and cost assessment.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Design and architecture",
      description:
        "Translate your business goals into an actionable cloud architecture. We define the landing zone, security and identity model, network design, observability baseline, and modernization blueprint to ensure your cloud becomes a stable foundation for scale and future innovation.",
      deliverables:
        "Architecture blueprint, landing zone design, governance model, and platform architecture.",
      duration: "2–3 weeks",
    },
    {
      id: "03",
      title: "Foundation setup and governance",
      description:
        "Build the core cloud foundation with the guardrails required for long term stability. This includes identity structures, policy enforcement, monitoring baselines, infrastructure as code templates, and governance models that ensure consistent, compliant cloud operations.",
      deliverables:
        "Configured environments, IAM structure, IaC assets, monitoring dashboards, and governance controls.",
      duration: "2–4 weeks",
    },
    {
      id: "04",
      title: "Modernization and architecture enablement",
      description:
        "Enable your teams and systems to adopt cloud native patterns. We define modernization paths for workloads, data platforms, and integration layers using the right combination of rehost, replatform, refactor, or containerization approaches to maximize performance and resilience.",
      deliverables:
        "Modernization roadmap, workload architecture diagrams, refactoring plan, and platform enablement guides.",
      duration: "3–5 weeks",
    },
    {
      id: "05",
      title: "Validation and performance optimization",
      description:
        "Validate that your architecture performs as designed. We test reliability, performance, resilience, and compliance through load testing, failover simulations, and best practice reviews to remove bottlenecks before scale.",
      deliverables:
        "Performance benchmarks, reliability validation, and architecture improvement roadmap.",
      duration: "1–2 weeks",
    },
  ],
},
"infrastructure-modernization": {
  heading: "A proven approach to IT infrastructure modernization",
  steps: [
    {
      id: "01",
      title: "Assess & strategize",
      description:
        "Audit existing infrastructure, workloads, and dependencies to define a migration or rebuild plan tailored to your needs — including workload mapping using the 7Rs of migration.",
      deliverables:
        "Infrastructure audit report, workload dependency map, and 7Rs migration strategy.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Architect & implement",
      description:
        "Design cloud-native infrastructure with Infrastructure-as-Code, containerization, and automation at its core — following well-architected architecture and CAF Modernize practices.",
      deliverables:
        "Cloud-native architecture design, Infrastructure-as-Code (IaC) templates, and containerization blueprints.",
      duration: "3–5 weeks",
    },
    {
      id: "03",
      title: "Secure & optimize",
      description:
        "Integrate monitoring, compliance, and cost-optimization frameworks for stability and efficiency — aligned with well-architected security & cost optimization pillars.",
      deliverables:
        "Security compliance framework, cost-optimization matrix, and real-time monitoring configuration.",
      duration: "2–3 weeks",
    },
    {
      id: "04",
      title: "Scale & innovate",
      description:
        "Enable continuous improvement and scalability through DevOps automation and observability — guided by CAF Operate & Optimize phases.",
      deliverables:
        "DevOps automation pipelines, centralized observability dashboards, and continuous improvement roadmap.",
      duration: "Ongoing",
    },
  ],
},
"cloudops-devops": {
  heading: "How we deliver",
  steps: [
    {
      id: "01",
      title: "Automation as the default",
      description:
        "CI/CD, IaC, cloud provisioning, and operations are fully automated to dramatically reduce manual effort and eliminate systemic deployment inconsistency — explicitly aligned with Well-Architected operational excellence standards.",
      deliverables:
        "Automated deployment pipelines, reusable IaC configurations, and provisioning scripts.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Cloud-native thinking",
      description:
        "Microservices, containerized setups, serverless functions, and event-driven architectures guide how we design, build, and dynamically scale codebases, keeping execution consistent with CAF’s Modernize phase foundations.",
      deliverables:
        "Cloud-native design system architecture, container topology manifests, and serverless workflow charts.",
      duration: "2–4 weeks",
    },
    {
      id: "03",
      title: "SRE discipline",
      description:
        "Clear SLOs, foundational SLIs, infrastructure monitoring, automated alerting matrix configurations, incident response playbooks, and root-cause analysis processes are built deeply into the operational model — following Well-Architected reliability principles.",
      deliverables:
        "SLO/SLI performance matrix, centralized alerting dashboard setup, and incident escalation playbooks.",
      duration: "2–3 weeks",
    },
    {
      id: "04",
      title: "Continuous governance",
      description:
        "Identity tracking, strict posture policies, data encryption, network segmentation controls, and industry regulatory compliance models align seamlessly with CAF governance layers and Well-Architected security pillars from day one.",
      deliverables:
        "IAM role hierarchy, automated policy guardrails, encryption configuration keys, and security compliance certificates.",
      duration: "2–3 weeks",
    },
    {
      id: "05",
      title: "Feedback loops for continuous improvement",
      description:
        "Granular metrics drive strategic engineering decisions. Deployment performance benchmarks, operational runtime stability logs, and cloud cost efficiency models are continuously measured and reviewed through structured feedback loops aligned with modern cloud delivery practices.",
      deliverables:
        "Operational efficiency analytics dashboard, deployment velocity report, and continuous optimization roadmap.",
      duration: "Ongoing",
    },
  ],
},
"cloud-cost-optimization": {
  heading: "Our three-step cloud cost optimization process",
  steps: [
    {
      id: "01",
      title: "Discovery & assessment",
      description:
        "We engage stakeholders to align on your business goals, applications, and cloud environments. Our team conducts infrastructure audits, data model reviews, and usability assessments to establish a clear cost and performance baseline.",
      deliverables:
        "Full visibility into cloud usage and costs, baseline insights to spot inefficiencies, and savings opportunities.",
      duration: "1 week",
    },
    {
      id: "02",
      title: "Analysis & planning",
      description:
        "We turn findings into architecture and observability reports with performance, monitoring, and logging insights. We analyze cost trends to identify idle spend, usage spikes, and scalability gaps.",
      deliverables:
        "Documentation covering architecture, performance, and growth needs alongside a prioritized plan to guide optimization and ensure future scalability.",
      duration: "1 week",
    },
    {
      id: "03",
      title: "Optimization & continuous improvement",
      description:
        "We validate cost efficiency across workloads and apply quick wins like rightsizing, scheduling, and storage tiering. We assess results, finalize the cost-reduction backlog, and embed continuous FinOps improvement.",
      deliverables:
        "Early, measurable savings from applied optimizations and a long-term structure for continuous cost efficiency and accountability.",
      duration: "1 week",
    },
  ],
},
"cloud-migration": {
  heading: "Our approach: assessment to optimization",
  steps: [
    {
      id: "01",
      title: "Assess and audit",
      description:
        "Review existing infrastructure, applications, networks, and data platforms to map dependencies and identify risks. We benchmark operational maturity, evaluate downtime constraints, and establish cost and performance baselines that guide the migration approach.",
      deliverables:
        "Environment audit report, dependency map, readiness scorecard, and cost and risk assessment report.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Design and architecture",
      description:
        "Define the target cloud architecture, including the landing zone, identity model, network structure, and security controls. We design architectures aligned with the Well-Architected Framework and create a modernization blueprint that outlines how workloads will migrate and operate across AWS, Azure, or GCP.",
      deliverables:
        "Architecture blueprint, landing zone design, governance and access model, and migration strategy.",
      duration: "2–3 weeks",
    },
    {
      id: "03",
      title: "Foundation setup and governance",
      description:
        "Prepare the cloud environment by configuring accounts, IAM structures, monitoring baselines, and Infrastructure as Code templates. We establish governance controls and guardrails that ensure secure, predictable, and compliant migration execution.",
      deliverables:
        "Configured accounts, IAM model, IaC assets, monitoring setup, and governance controls.",
      duration: "1–2 weeks",
    },
    {
      id: "04",
      title: "Migration and modernization execution",
      description:
        "Move applications, databases, and workloads using the appropriate migration patterns such as rehost, replatform, refactor, or containerization. We manage sequencing, cutover planning, data validation, and performance checks to ensure smooth transitions.",
      deliverables:
        "Migrated workloads, validated environments, cutover plan, and rollback procedures.",
      duration: "3–6 weeks",
    },
    {
      id: "05",
      title: "Validation and performance optimization",
      description:
        "Validate reliability, performance, security, and compliance through functional testing, load testing, security testing, and failover simulations. We tune configurations and resolve gaps to ensure workloads meet SLAs, security requirements, and continuity expectations.",
      deliverables:
        "Test reports, performance benchmarks, optimization plan, and reliability validation.",
      duration: "1–2 weeks",
    },
    {
      id: "06",
      title: "Operate and improve",
      description:
        "Enable continuous monitoring, security updates, and cost governance to keep cloud operations efficient and resilient. We provide runbooks, issue visibility, and improvement recommendations as workloads evolve and scale.",
      deliverables:
        "Monitoring dashboards, incident runbooks, cost governance model, and improvement roadmap.",
      duration: "Ongoing",
    },
  ],
},
"cloud-engineering": {
  heading: "Our approach to cloud engineering – IaC, microservices, DevOps alignment",
  steps: [
    {
      id: "01",
      title: "Infrastructure as code first",
      description:
        "Everything—compute, networking, policies, and security groups—is defined in code. This ensures reproducible environments, zero configuration drift, instant rollbacks, and predictable deployments fully aligned with Well-Architected operational excellence.",
      deliverables:
        "Infrastructure as Code (IaC) template repositories, configuration baselines, and drift detection scripts.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Cloud native patterns",
      description:
        "We design systems using microservices, containerized workloads, serverless components, and event-driven pipelines. These patterns follow well-architected performance and reliability principles and align with CAF’s Modernize phase for scalable, adaptive systems.",
      deliverables:
        "Microservices design schemas, container topology manifests, and serverless workflow blueprints.",
      duration: "2–4 weeks",
    },
    {
      id: "03",
      title: "DevOps and DevSecOps alignment",
      description:
        "CI/CD pipelines, automated functional testing, automated security scanning, and GitOps workflows are built natively into your core cloud foundation from day one, rather than being bolted on later.",
      deliverables:
        "Unified CI/CD pipeline infrastructure, automated test suites, SAST/DAST security gate integrations, and GitOps synchronization configurations.",
      duration: "1–2 weeks",
    },
    {
      id: "04",
      title: "Reliability engineering (SRE)",
      description:
        "We bake reliability directly into your runtimes through explicit SLOs, performance monitoring, dependency mapping, end-to-end traceability, and automated failover mechanisms that reflect Well-Architected reliability standards.",
      deliverables:
        "SLO/SLI health monitoring definitions, distributed tracing setups, and automated failover validation runbooks.",
      duration: "2–3 weeks",
    },
    {
      id: "05",
      title: "Security and governance embedded",
      description:
        "Identity management, policy guardrails, compliance enforcement, data encryption, and centralized logging are hardcoded into the architecture, maintaining perfect alignment with CAF governance and Well-Architected security pillars.",
      deliverables:
        "IAM role hierarchy models, compliance policy-as-code definitions, data encryption keys, and centralized log aggregation systems.",
      duration: "Ongoing",
    },
  ],
},
"support-managed-cloud-services": {
  heading: "How we manage your cloud",
  steps: [
    {
      id: "01",
      title: "Proactive cloud monitoring",
      description:
        "Proactive monitoring, not reactive firefighting. Issues are detected and resolved before they impact users, consistent with the Well-Architected reliability pillar.",
      deliverables:
        "Real-time infrastructure monitors, automated alerting matrices, and system health dashboards.",
      duration: "Ongoing",
    },
    {
      id: "02",
      title: "SRE-driven consistency",
      description:
        "SRE discipline for consistency. Runbooks, automation, and predictable operations replace ad-hoc fixes, following the CAF Operate & Optimize phases for repeatable outcomes.",
      deliverables:
        "Incident response runbooks, automated recovery scripts, and operational SLA trackers.",
      duration: "2–3 weeks",
    },
    {
      id: "03",
      title: "Strong cloud governance",
      description:
        "Governance that keeps your cloud safe. Security baselines, policy enforcement, and compliance reporting aligned with CAF governance and the Well-Architected security pillar.",
      deliverables:
        "Compliance status reports, cloud policy guardrails, and automated security baseline audits.",
      duration: "1–2 weeks",
    },
    {
      id: "04",
      title: "Automation-first approach",
      description:
        "Automation wherever repetition exists. IaC, scheduled tasks, auto-scaling, automated rollouts, and validations aligned with Well-Architected operational excellence.",
      deliverables:
        "Auto-scaling configuration policies, automated maintenance schedules, and IaC deployment scripts.",
      duration: "2–4 weeks",
    },
    {
      id: "05",
      title: "Transparency & cost control",
      description:
        "Transparent reporting gives you clear insights into performance, SLAs, spend, and improvement opportunities, supported by CAF financial management for predictable stability.",
      deliverables:
        "Monthly performance and SLA scorecards, FinOps cost optimization matrices, and efficiency roadmaps.",
      duration: "Ongoing",
    },
  ],
},
"multi-cloud-security-compliance": {
  heading: "Our approach to multi-cloud security and compliance",
  steps: [
    {
      id: "01",
      title: "Establish your multi-cloud baseline",
      description:
        "Identify your workloads, identities, data flows, and existing security controls across AWS, Azure, and Google Cloud. We use posture benchmarks, misconfiguration detection, and CSPM insights to uncover configuration risks, identity exposure, and gaps against frameworks such as NIST and CIS Benchmarks.",
      deliverables:
        "Risk map, identity exposure report, configuration baseline, and compliance gap summary.",
      duration: "1–2 weeks",
    },
    {
      id: "02",
      title: "Design a unified multi-cloud security architecture",
      description:
        "Define a security architecture that blends Zero Trust principles, workload segmentation, encryption standards, and multi-cloud infrastructure hardening. We align designs with the shared responsibility model and support compliance needs such as SOC 2, GDPR, HIPAA, and PCI-DSS.",
      deliverables:
        "Security architecture blueprint, identity governance model, guardrail definitions, and data protection plan.",
      duration: "2–3 weeks",
    },
    {
      id: "03",
      title: "Implement governance and policy automation",
      description:
        "Create a cloud governance framework that standardizes access, tagging, resource policies, and monitoring across providers. We implement Policy as Code and Compliance as Code to automate guardrails, improve consistency, and reduce drift in AWS, Azure, and GCP.",
      deliverables:
        "Governance policies, automated guardrails, tagging standards, and compliance control catalog.",
      duration: "2–4 weeks",
    },
    {
      id: "04",
      title: "Deploy security controls",
      description:
        "Apply security controls through IaC, platform-native tools such as AWS Security Hub, Azure Security Center, and GCP SCC, and optional integrations with tools like Wiz, Prisma Cloud, Lacework, or CrowdStrike based on your environment. We strengthen IAM boundaries, enforce encryption at rest and in transit, refine posture configurations, and harden workloads.",
      deliverables:
        "Hardened workloads, updated IAM controls, logging and monitoring setup, and encryption enforcement.",
      duration: "3–5 weeks",
    },
    {
      id: "05",
      title: "Enable threat monitoring and response",
      description:
        "Integrate SIEM, SOAR, and cloud-native detection pipelines to unify alerts and correlate events across all clouds. We configure cloud security monitoring, behavioral analytics, identity anomaly detection, and response playbooks to support timely, well-informed decisions.",
      deliverables:
        "Detection rules, SIEM and SOAR integrations, alerting workflows, and response playbooks.",
      duration: "Ongoing",
    },
  ],
},

};

export const getProcessByService = (serviceSlug: string): ProcessStep[] => {
  return serviceProcessMap[serviceSlug]?.steps || [];
};
export interface ToolItem {
  name: string;
  logoUrl: string;
}

export interface ToolCategory {
  tabLabel: string;
  items: ToolItem[];
}

export interface ServiceToolsGroup {
  heading: string;
  categories: ToolCategory[];
}

export const serviceToolsMap: Record<string, ServiceToolsGroup> = {
  "ai-agents": {
  heading: "Tools & Technologies",
  categories: [
    {
      tabLabel: "LLMs",
      items: [
        {
          name: "OpenAI",
          logoUrl: "https://cdn.simpleicons.org/openai"
        },
        {
          name: "Anthropic",
          logoUrl: "/logos/anthropic.svg"
        },
        {
          name: "Gemini",
          logoUrl: "https://cdn.simpleicons.org/googlegemini"
        },
        {
          name: "DeepSeek",
          logoUrl: "https://cdn.simpleicons.org/deepseek"
        },
        {
          name: "Llama",
          logoUrl: "https://cdn.simpleicons.org/meta"
        },
        {
          name: "Mistral",
          logoUrl: "https://cdn.simpleicons.org/mistral"
        }
      ]
    },

    {
      tabLabel: "Agent Frameworks",
      items: [
        {
          name: "LangChain",
          logoUrl: "/logos/langchain.svg"
        },
        {
          name: "CrewAI",
          logoUrl: "/logos/crewai.svg"
        },
        {
          name: "LlamaIndex",
          logoUrl: "/logos/llamaindex.svg"
        },
        {
          name: "AutoGen",
          logoUrl: "/logos/autogen.svg"
        }
      ]
    },

    {
      tabLabel: "Vector Stores",
      items: [
        {
          name: "Pinecone",
          logoUrl: "/logos/pinecone.svg"
        },
        {
          name: "Qdrant",
          logoUrl: "/logos/qdrant.svg"
        },
        {
          name: "Weaviate",
          logoUrl: "/logos/weaviate.svg"
        },
        {
          name: "Chroma",
          logoUrl: "/logos/chroma.svg"
        }
      ]
    }
  ]
},
"intelligent-automation": {
    heading: "Tech stack",
    categories: [
      {
        tabLabel: "Automation tools",
        items: [
          {
            name: "ZAPIER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/zapier.svg"
          },
          {
            name: "N8N",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/n8n.svg"
          },
          {
            name: "MICROSOFT POWER AUTOMATE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftpowerautomate.svg"
          }
        ]
      }
    ]
  },
  "machine-learning-solutions": {
    heading: "Tools & technologies",
    categories: [
      {
        tabLabel: "Tracking & Model Registry",
        items: [
          {
            name: "MLFLOW",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/mlflow.svg"
          },
          {
            name: "LANGSMITH",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/langchain.svg"
          }
        ]
      },
      {
        tabLabel: "Workflow Orchestration",
        items: [
          {
            name: "KUBEFLOW",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubeflow.svg"
          },
          {
            name: "APACHE AIRFLOW",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apacheairflow.svg"
          },
          {
            name: "DAGSTER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/dagster.svg"
          }
        ]
      },
      {
        tabLabel: "Data Version Control",
        items: [
          {
            name: "DVC",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/dvc.svg"
          },
          {
            name: "PACHYDERM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/pachyderm.svg"
          },
          {
            name: "LAKEFS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/git.svg" // Fallback standard repository icon layout
          }
        ]
      },
      {
        tabLabel: "Model Deployment",
        items: [
          {
            name: "SELDON CORE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/scipy.svg"
          },
          {
            name: "AWS SAGEMAKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          }
        ]
      },
      {
        tabLabel: "Feature Stores & Vectors",
        items: [
          {
            name: "HOPSWORKS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apachehop.svg"
          },
          {
            name: "QDRANT",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/qdrant.svg"
          }
        ]
      }
    ]
  },
  "data-governance-bi": {
    heading: "Tool & technologies",
    categories: [
      {
        tabLabel: "Governance & Catalog",
        items: [
          {
            name: "MICROSOFT PURVIEW",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoft.svg"
          },
          {
            name: "INFORMATICA",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/informatica.svg"
          },
          {
            name: "COLLIBRA",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/collibra.svg"
          }
        ]
      }
    ]
  },
  "genai-consulting-workshops": {
    heading: "Our expertise and technologies with AI",
    categories: [
      {
        tabLabel: "LLMs",
        items: [
          { 
            name: "OPENAI", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg" 
          },
          { 
            name: "ANTHROPIC", 
            logoUrl: "https://dashboardicons.com/icons/anthropic.svg" 
          },
          { 
            name: "GEMINI", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlegemini.svg" 
          },
          { 
            name: "DEEPSEEK", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/deepseek.svg" 
          },
          { 
            name: "LLAMA", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/meta.svg" 
          },
          { 
            name: "MISTRAL", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/mistral.svg" 
          }
        ]
      },
      {
        tabLabel: "Agent frameworks",
        items: [
          { 
            name: "LANGCHAIN", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/langchain.svg" 
          },
          { 
            name: "OPENAI AGENT BUILDER", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg" 
          },
          { 
            name: "MICROSOFT COPILOT STUDIO", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoft.svg" 
          }
        ]
      },
      {
        tabLabel: "Vector stores",
        items: [
          { 
            name: "QDRANT", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/qdrant.svg" 
          },
          { 
            name: "WEAVIATE", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/weaviate.svg" 
          },
          { 
            name: "PGVECTOR", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/postgresql.svg" 
          }
        ]
      }
    ]
  },
   "ai-poc-mvp-development": {
    heading: "Our expertise and technologies with AI",
    categories: [
      {
        tabLabel: "LLMs",
        items: [
          { 
            name: "OPENAI", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg" 
          },
          { 
            name: "ANTHROPIC", 
            logoUrl: "https://dashboardicons.com/icons/anthropic.svg" 
          },
          { 
            name: "GEMINI", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlegemini.svg" 
          },
          { 
            name: "DEEPSEEK", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/deepseek.svg" 
          },
          { 
            name: "LLAMA", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/meta.svg" 
          },
          { 
            name: "MISTRAL", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/mistral.svg" 
          }
        ]
      },
      {
        tabLabel: "Agent frameworks",
        items: [
          { 
            name: "LANGCHAIN", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/langchain.svg" 
          },
          { 
            name: "OPENAI AGENT BUILDER", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openai.svg" 
          },
          { 
            name: "MICROSOFT COPILOT STUDIO", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoft.svg" 
          }
        ]
      },
      {
        tabLabel: "Vector stores",
        items: [
          { 
            name: "QDRANT", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/qdrant.svg" 
          },
          { 
            name: "WEAVIATE", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/weaviate.svg" 
          },
          { 
            name: "PGVECTOR", 
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/postgresql.svg" 
          }
        ]
      }
    ]
  },
  "mlops-ai-infrastructure": {
    heading: "Key technologies we work with",
    categories: [
      {
        tabLabel: "Tracking",
        items: [
          {
            name: "MLFLOW",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/mlflow.svg"
          },
          {
            name: "COMET.ML",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/comet.svg"
          }
        ]
      },
      {
        tabLabel: "Pipelines",
        items: [
          {
            name: "KUBEFLOW",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubeflow.svg"
          },
          {
            name: "APACHE AIRFLOW",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apacheairflow.svg"
          }
        ]
      },
      {
        tabLabel: "Versioning",
        items: [
          {
            name: "DATA VERSION CONTROL (DVC)",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/dvc.svg"
          },
          {
            name: "PACHYDERM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/pachyderm.svg"
          },
          {
            name: "LAKEFS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/git.svg"
          }
        ]
      },
      {
        tabLabel: "Serving",
        items: [
          {
            name: "SELDON CORE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/scipy.svg"
          },
          {
            name: "AWS SAGEMAKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          }
        ]
      },
      {
        tabLabel: "Features",
        items: [
          {
            name: "HOPSWORKS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apachehop.svg"
          },
          {
            name: "QDRANT",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/qdrant.svg"
          }
        ]
      }
    ]
  },
  "data-engineering-integration": {
    heading: "Our expertise and technologies with data engineering",
    categories: [
      {
        tabLabel: "Real time & big data",
        items: [
          {
            name: "KAFKA",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apachekafka.svg"
          },
          {
            name: "AZURE STREAM ANALYTICS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "APACHE NIFI",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apachenifi.svg"
          },
          {
            name: "AZURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "AWS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "GOOGLE CLOUD PLATFORM (GCP)",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg"
          },
          {
            name: "DELTA LAKE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/databricks.svg"
          }
        ]
      },
      {
        tabLabel: "Data integration & ETL",
        items: [
          {
            name: "AWS GLUE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "AZURE DATA FACTORY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "SSIS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftsqlserver.svg"
          }
        ]
      },
      {
        tabLabel: "Reporting & BI",
        items: [
          {
            name: "POWERBI",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/powerbi.svg"
          },
          {
            name: "TABLEAU",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/tableau.svg"
          },
          {
            name: "LOOKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/looker.svg"
          },
          {
            name: "AMAZON QUICKSIGHT",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          }
        ]
      },
      {
        tabLabel: "Data warehousing",
        items: [
          {
            name: "AMAZON REDSHIFT",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonredshift.svg"
          },
          {
            name: "AZURE SYNAPSE ANALYTICS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "MICROSOFT FABRIC DATA WAREHOUSE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoft.svg"
          },
          {
            name: "GOOGLE BIGQUERY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlebigquery.svg"
          }
        ]
      }
    ]
  },
  "product-strategy": {
    heading: "Tools, methodologies & frameworks we use",
    categories: [
      {
        tabLabel: "Strategy & roadmapping",
        items: [
          {
            name: "AHA!",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/aha.svg"
          },
          {
            name: "JIRA",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jira.svg"
          },
          {
            name: "PRODUCTBOARD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/productboard.svg"
          },
          {
            name: "TRELLO",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/trello.svg"
          },
          {
            name: "OKRS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/target.svg"
          }
        ]
      },
      {
        tabLabel: "Design & prototyping",
        items: [
          {
            name: "FIGMA",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/figma.svg"
          },
          {
            name: "MIRO",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/miro.svg"
          },
          {
            name: "INVISION",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/invision.svg"
          },
          {
            name: "ADOBE XD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/adobexd.svg"
          }
        ]
      },
      {
        tabLabel: "Metrics & analytics",
        items: [
          {
            name: "NPS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googleanalytics.svg"
          },
          {
            name: "MAU/DAU",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/mixpanel.svg"
          },
          {
            name: "CHURN",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amplitude.svg"
          },
          {
            name: "ARR / MRR",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/stripe.svg"
          },
          {
            name: "LTV",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/chartdotjs.svg"
          }
        ]
      },
      {
        tabLabel: "Product management frameworks",
        items: [
          {
            name: "AGILE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/scrumalliance.svg"
          },
          {
            name: "SCRUM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/scrumalliance.svg"
          },
          {
            name: "SAFE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/scrumalliance.svg"
          },
          {
            name: "LEAN STARTUP",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/fitbit.svg"
          },
          {
            name: "MVP PLANNING",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/adchoices.svg"
          }
        ]
      }
    ]
  },
  "software-audit": {
    heading: "Technologies we use for software audits",
    categories: [
      {
        tabLabel: "Static security analysis",
        items: [
          {
            name: "SONARQUBE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/sonarqube.svg"
          },
          {
            name: "SNYK",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/snyk.svg"
          },
          {
            name: "CHECKMARX",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/checkmarx.svg"
          },
          {
            name: "OWASP ZAP",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/owasp.svg"
          },
          {
            name: "SAST TOOLS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/fortinet.svg"
          },
          {
            name: "STATIC CODE ANALYSIS FRAMEWORKS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/githubactions.svg"
          }
        ]
      },
      {
        tabLabel: "Code quality & linting",
        items: [
          {
            name: "ESLINT",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/eslint.svg"
          },
          {
            name: "PYLINT",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/pypi.svg"
          },
          {
            name: "PMD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apache.svg"
          }
        ]
      },
      {
        tabLabel: "DevSecOps",
        items: [
          {
            name: "GITHUB ADVANCED SECURITY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/github.svg"
          },
          {
            name: "CLOUDWATCH",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          }
        ]
      },
      {
        tabLabel: "Monitoring & architecture",
        items: [
          {
            name: "NEW RELIC",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/newrelic.svg"
          },
          {
            name: "DATADOG",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/datadog.svg"
          },
          {
            name: "ARCHITECTURE REVIEW FRAMEWORKS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/thealgorithms.svg"
          }
        ]
      }
    ]
  },
  "process-optimization": {
    heading: "Tools and models we use for process optimization",
    categories: [
      {
        tabLabel: "Methodologies & Tools",
        items: [
          {
            name: "BPMN PROCESS MAPPING",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/diagramsdotnet.svg"
          },
          {
            name: "VALUE STREAM MAPPING",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/miro.svg"
          },
          {
            name: "LEAN/SIX SIGMA ANALYSIS TOOLS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/minitab.svg"
          },
          {
            name: "OPERATIONAL DASHBOARDS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/grafana.svg"
          },
          {
            name: "AUTOMATION DESIGNERS (RPA + WORKFLOW AUTOMATION)",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/uipath.svg"
          },
          {
            name: "PROCESS PERFORMANCE METRICS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/databricks.svg"
          },
          {
            name: "CONTINUOUS IMPROVEMENT FRAMEWORKS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/scrumalliance.svg"
          }
        ]
      }
    ]
  },
  "application-performance-optimization": {
    heading: "Tools and technologies we optimise",
    categories: [
      {
        tabLabel: "Application profiling and APM",
        items: [
          {
            name: "DATADOG",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/datadog.svg"
          },
          {
            name: "NEW RELIC",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/newrelic.svg"
          },
          {
            name: "DYNATRACE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/dynatrace.svg"
          },
          {
            name: "ELASTIC APM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elasticcloud.svg"
          },
          {
            name: "JAEGER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jaegertracing.svg"
          },
          {
            name: "OPENTELEMETRY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/opentelemetry.svg"
          }
        ]
      },
      {
        tabLabel: "Backend and microservices",
        items: [
          {
            name: "NODE.JS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/nodedotjs.svg"
          },
          {
            name: "JAVA AND JVM TUNING",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/openjdk.svg"
          },
          {
            name: ".NET",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/dotnet.svg"
          },
          {
            name: "GO",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/go.svg"
          },
          {
            name: "PYTHON",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/python.svg"
          }
        ]
      },
      {
        tabLabel: "Database technologies",
        items: [
          {
            name: "POSTGRESQL",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/postgresql.svg"
          },
          {
            name: "MYSQL",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/mysql.svg"
          },
          {
            name: "SQL SERVER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftsqlserver.svg"
          },
          {
            name: "MONGODB",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/mongodb.svg"
          },
          {
            name: "REDIS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/redis.svg"
          },
          {
            name: "ELASTICSEARCH",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elasticsearch.svg"
          }
        ]
      },
      {
        tabLabel: "Cloud and infrastructure",
        items: [
          {
            name: "AWS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "AZURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "GOOGLE CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg"
          },
          {
            name: "KUBERNETES",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubernetes.svg"
          },
          {
            name: "DOCKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/docker.svg"
          },
          {
            name: "LOAD BALANCERS, CDNS, AUTOSCALING GROUPS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/fastly.svg"
          }
        ]
      },
      {
        tabLabel: "Load testing tools",
        items: [
          {
            name: "K6",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/k6.svg"
          },
          {
            name: "JMETER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/apachejmeter.svg"
          },
          {
            name: "LOCUST",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/locust.svg"
          },
          {
            name: "GATLING",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/gatling.svg"
          }
        ]
      }
    ]
  },
  "cloud-strategy-architecture": {
    heading: "Our cloud expertise, across multiple platforms",
    categories: [
      {
        tabLabel: "Cloud platforms",
        items: [
          {
            name: "AZURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "AWS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "GOOGLE CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg"
          },
          {
            name: "IBM CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg"
          },
          {
            name: "ORACLE CLOUD INFRASTRUCTURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/oracle.svg"
          }
        ]
      },
      {
        tabLabel: "Infrastructure",
        items: [
          {
            name: "DOCKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/docker.svg"
          },
          {
            name: "KUBERNETES",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubernetes.svg"
          },
          {
            name: "TERRAFORM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/terraform.svg"
          },
          {
            name: "ANSIBLE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ansible.svg"
          }
        ]
      },
      {
        tabLabel: "CI/CD & observability",
        items: [
          {
            name: "GITHUB ACTIONS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/githubactions.svg"
          },
          {
            name: "JENKINS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jenkins.svg"
          },
          {
            name: "CIRCLECI",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/circleci.svg"
          },
          {
            name: "OCTOPUS DEPLOY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/octopusdeploy.svg"
          },
          {
            name: "ARGOCD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/argocd.svg"
          },
          {
            name: "AZURE DEVOPS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/azuredevops.svg"
          },
          {
            name: "ELASTIC STACK",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elasticstack.svg"
          }
        ]
      }
    ]
  },
  "infrastructure-modernization": {
    heading: "Our cloud expertise, across multiple platforms",
    categories: [
      {
        tabLabel: "Cloud platforms",
        items: [
          {
            name: "AZURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "AWS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "GOOGLE CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg"
          },
          {
            name: "IBM CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg"
          },
          {
            name: "ORACLE CLOUD INFRASTRUCTURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/oracle.svg"
          }
        ]
      },
      {
        tabLabel: "Infrastructure",
        items: [
          {
            name: "DOCKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/docker.svg"
          },
          {
            name: "KUBERNETES",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubernetes.svg"
          },
          {
            name: "TERRAFORM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/terraform.svg"
          },
          {
            name: "ANSIBLE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ansible.svg"
          }
        ]
      },
      {
        tabLabel: "CI/CD & observability",
        items: [
          {
            name: "GITHUB ACTIONS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/githubactions.svg"
          },
          {
            name: "JENKINS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jenkins.svg"
          },
          {
            name: "CIRCLECI",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/circleci.svg"
          },
          {
            name: "OCTOPUS DEPLOY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/octopusdeploy.svg"
          },
          {
            name: "ARGOCD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/argocd.svg"
          },
          {
            name: "AZURE DEVOPS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/azuredevops.svg"
          },
          {
            name: "ELASTIC STACK",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elasticstack.svg"
          }
        ]
      }
    ]
  },
  "cloudops-devops": {
    heading: "Our cloud expertise, across multiple platforms",
    categories: [
      {
        tabLabel: "Cloud platforms",
        items: [
          {
            name: "AZURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "AWS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "GOOGLE CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg"
          },
          {
            name: "IBM CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg"
          },
          {
            name: "ORACLE CLOUD INFRASTRUCTURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/oracle.svg"
          }
        ]
      },
      {
        tabLabel: "Infrastructure",
        items: [
          {
            name: "DOCKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/docker.svg"
          },
          {
            name: "KUBERNETES",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubernetes.svg"
          },
          {
            name: "TERRAFORM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/terraform.svg"
          },
          {
            name: "ANSIBLE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ansible.svg"
          }
        ]
      },
      {
        tabLabel: "CI/CD & observability",
        items: [
          {
            name: "GITHUB ACTIONS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/githubactions.svg"
          },
          {
            name: "JENKINS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jenkins.svg"
          },
          {
            name: "CIRCLECI",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/circleci.svg"
          },
          {
            name: "OCTOPUS DEPLOY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/octopusdeploy.svg"
          },
          {
            name: "ARGOCD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/argocd.svg"
          },
          {
            name: "AZURE DEVOPS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/azuredevops.svg"
          },
          {
            name: "ELASTIC STACK",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elasticstack.svg"
          }
        ]
      }
    ]
  },
  "cloud-cost-optimization": {
    heading: "Our cloud expertise, across multiple platforms",
    categories: [
      {
        tabLabel: "Cloud platforms",
        items: [
          {
            name: "AZURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "AWS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "GOOGLE CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg"
          },
          {
            name: "IBM CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg"
          },
          {
            name: "ORACLE CLOUD INFRASTRUCTURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/oracle.svg"
          }
        ]
      },
      {
        tabLabel: "Infrastructure",
        items: [
          {
            name: "DOCKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/docker.svg"
          },
          {
            name: "KUBERNETES",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubernetes.svg"
          },
          {
            name: "TERRAFORM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/terraform.svg"
          },
          {
            name: "ANSIBLE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ansible.svg"
          }
        ]
      },
      {
        tabLabel: "CI/CD & observability",
        items: [
          {
            name: "GITHUB ACTIONS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/githubactions.svg"
          },
          {
            name: "JENKINS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jenkins.svg"
          },
          {
            name: "CIRCLECI",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/circleci.svg"
          },
          {
            name: "OCTOPUS DEPLOY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/octopusdeploy.svg"
          },
          {
            name: "ARGOCD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/argocd.svg"
          },
          {
            name: "AZURE DEVOPS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/azuredevops.svg"
          },
          {
            name: "ELASTIC STACK",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elasticstack.svg"
          }
        ]
      }
    ]
  },
  "cloud-migration": {
    heading: "Our cloud expertise, across multiple platforms",
    categories: [
      {
        tabLabel: "Cloud platforms",
        items: [
          {
            name: "AZURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "AWS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "GOOGLE CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg"
          },
          {
            name: "IBM CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg"
          },
          {
            name: "ORACLE CLOUD INFRASTRUCTURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/oracle.svg"
          }
        ]
      },
      {
        tabLabel: "Infrastructure",
        items: [
          {
            name: "DOCKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/docker.svg"
          },
          {
            name: "KUBERNETES",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubernetes.svg"
          },
          {
            name: "TERRAFORM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/terraform.svg"
          },
          {
            name: "ANSIBLE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ansible.svg"
          }
        ]
      },
      {
        tabLabel: "CI/CD & observability",
        items: [
          {
            name: "GITHUB ACTIONS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/githubactions.svg"
          },
          {
            name: "JENKINS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jenkins.svg"
          },
          {
            name: "CIRCLECI",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/circleci.svg"
          },
          {
            name: "OCTOPUS DEPLOY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/octopusdeploy.svg"
          },
          {
            name: "ARGOCD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/argocd.svg"
          },
          {
            name: "AZURE DEVOPS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/azuredevops.svg"
          },
          {
            name: "ELASTIC STACK",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elasticstack.svg"
          }
        ]
      }
    ]
  },
  "cloud-engineering": {
    heading: "Our cloud expertise, across multiple platforms",
    categories: [
      {
        tabLabel: "Cloud platforms",
        items: [
          {
            name: "AZURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "AWS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "GOOGLE CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg"
          },
          {
            name: "IBM CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg"
          },
          {
            name: "ORACLE CLOUD INFRASTRUCTURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/oracle.svg"
          }
        ]
      },
      {
        tabLabel: "Infrastructure",
        items: [
          {
            name: "DOCKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/docker.svg"
          },
          {
            name: "KUBERNETES",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubernetes.svg"
          },
          {
            name: "TERRAFORM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/terraform.svg"
          },
          {
            name: "ANSIBLE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ansible.svg"
          }
        ]
      },
      {
        tabLabel: "CI/CD & observability",
        items: [
          {
            name: "GITHUB ACTIONS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/githubactions.svg"
          },
          {
            name: "JENKINS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jenkins.svg"
          },
          {
            name: "CIRCLECI",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/circleci.svg"
          },
          {
            name: "OCTOPUS DEPLOY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/octopusdeploy.svg"
          },
          {
            name: "ARGOCD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/argocd.svg"
          },
          {
            name: "AZURE DEVOPS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/azuredevops.svg"
          },
          {
            name: "ELASTIC STACK",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elasticstack.svg"
          }
        ]
      }
    ]
  },
  "support-managed-cloud-services": {
    heading: "Our cloud expertise, across multiple platforms",
    categories: [
      {
        tabLabel: "Cloud platforms",
        items: [
          {
            name: "AZURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "AWS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "GOOGLE CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg"
          },
          {
            name: "IBM CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg"
          },
          {
            name: "ORACLE CLOUD INFRASTRUCTURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/oracle.svg"
          }
        ]
      },
      {
        tabLabel: "Infrastructure",
        items: [
          {
            name: "DOCKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/docker.svg"
          },
          {
            name: "KUBERNETES",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubernetes.svg"
          },
          {
            name: "TERRAFORM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/terraform.svg"
          },
          {
            name: "ANSIBLE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ansible.svg"
          }
        ]
      },
      {
        tabLabel: "CI/CD & observability",
        items: [
          {
            name: "GITHUB ACTIONS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/githubactions.svg"
          },
          {
            name: "JENKINS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jenkins.svg"
          },
          {
            name: "CIRCLECI",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/circleci.svg"
          },
          {
            name: "OCTOPUS DEPLOY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/octopusdeploy.svg"
          },
          {
            name: "ARGOCD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/argocd.svg"
          },
          {
            name: "AZURE DEVOPS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/azuredevops.svg"
          },
          {
            name: "ELASTIC STACK",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elasticstack.svg"
          }
        ]
      }
    ]
  },
  "multi-cloud-security-compliance": {
    heading: "Our cloud expertise, across multiple platforms",
    categories: [
      {
        tabLabel: "Cloud platforms",
        items: [
          {
            name: "AZURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg"
          },
          {
            name: "AWS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonwebservices.svg"
          },
          {
            name: "GOOGLE CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg"
          },
          {
            name: "IBM CLOUD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg"
          },
          {
            name: "ORACLE CLOUD INFRASTRUCTURE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/oracle.svg"
          }
        ]
      },
      {
        tabLabel: "Infrastructure",
        items: [
          {
            name: "DOCKER",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/docker.svg"
          },
          {
            name: "KUBERNETES",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/kubernetes.svg"
          },
          {
            name: "TERRAFORM",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/terraform.svg"
          },
          {
            name: "ANSIBLE",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ansible.svg"
          }
        ]
      },
      {
        tabLabel: "CI/CD & observability",
        items: [
          {
            name: "GITHUB ACTIONS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/githubactions.svg"
          },
          {
            name: "JENKINS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/jenkins.svg"
          },
          {
            name: "CIRCLECI",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/circleci.svg"
          },
          {
            name: "OCTOPUS DEPLOY",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/octopusdeploy.svg"
          },
          {
            name: "ARGOCD",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/argocd.svg"
          },
          {
            name: "AZURE DEVOPS",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/azuredevops.svg"
          },
          {
            name: "ELASTIC STACK",
            logoUrl: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/elasticstack.svg"
          }
        ]
      }
    ]
  },
  "quality-assurance-testing": {
  heading: "Tools & Technologies",
  categories: [
    {
      tabLabel: "API & Service Testing",
      items: [
        {
          name: "Postman",
          logoUrl: "https://cdn.simpleicons.org/postman"
        },
        {
          name: "Rest Assured",
          logoUrl: "/logos/rest-assured.svg"
        },
        {
          name: "SoapUI",
          logoUrl: "/logos/soapui.svg"
        }
      ]
    },

    {
      tabLabel: "Mobile Testing",
      items: [
        {
          name: "Appium",
          logoUrl: "https://cdn.simpleicons.org/appium"
        },
        {
          name: "BrowserStack",
          logoUrl: "https://cdn.simpleicons.org/browserstack"
        }
      ]
    },

    {
      tabLabel: "Performance & Load",
      items: [
        {
          name: "JMeter",
          logoUrl: "/logos/jmeter.svg"
        },
        {
          name: "LoadRunner",
          logoUrl: "/logos/loadrunner.svg"
        },
        {
          name: "BlazeMeter",
          logoUrl: "/logos/blazemeter.svg"
        },
        {
          name: "K6",
          logoUrl: "https://cdn.simpleicons.org/k6"
        }
      ]
    },

    {
      tabLabel: "Continuous Testing (CI/CD)",
      items: [
        {
          name: "Jenkins",
          logoUrl: "https://cdn.simpleicons.org/jenkins"
        },
        {
          name: "GitLab CI",
          logoUrl: "https://cdn.simpleicons.org/gitlab"
        },
        {
          name: "GitHub Actions",
          logoUrl: "https://cdn.simpleicons.org/githubactions"
        },
        {
          name: "Azure DevOps",
          logoUrl: "https://cdn.simpleicons.org/azuredevops"
        }
      ]
    }
  ]
},
  
};


export const getToolsByService = (serviceSlug: string): ServiceToolsGroup | undefined => {
  return serviceToolsMap[serviceSlug];
};
export interface RoadmapNode {
  id: string;
  title: string;
  category: "Foundations" | "Core AI" | "Generative AI" | "Advanced Systems" | "Career";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  estimatedHours: number;
  topics: string[];
  resources: { name: string; url: string; type: string }[];
  iconName: string;
}

export interface Course {
  id: string;
  title: string;
  badge: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  duration: string;
  enrolledStudents: number;
  rating: number;
  instructor: string;
  modulesCount: number;
  modules: {
    title: string;
    lessons: { title: string; duration: string; completed?: boolean }[];
  }[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  tags: string[];
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  starsCount: number;
  image: string;
}

export type ResourceCategory = 
  | "Python" 
  | "Mathematics" 
  | "Computer Science" 
  | "Machine Learning" 
  | "Deep Learning" 
  | "Generative AI" 
  | "Prompt Engineering" 
  | "AI Agents" 
  | "MCP" 
  | "Research Papers" 
  | "Projects" 
  | "Free Courses";

export interface ResourceItem {
  id: string;
  title: string;
  category: ResourceCategory;
  type: "PDF Note" | "Course" | "YouTube" | "Paper" | "Cheat Sheet" | "Tool" | "Repo";
  authorOrSource: string;
  description: string;
  link: string;
  rating?: number;
  tag: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: "Generative AI" | "Agentic Workflows" | "RAG Systems" | "MCP Protocol" | "Career";
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  coverImage: string;
}

export interface DailyFocusTask {
  id: string;
  task: string;
  category: string;
  points: number;
  completed: boolean;
}

export const ROADMAP_NODES: RoadmapNode[] = [
  {
    id: "beginner",
    title: "1. AI Beginner Starter Pack",
    category: "Foundations",
    difficulty: "Beginner",
    description: "Master essential computer science fundamentals, CLI tools, Git version control, and environment management.",
    estimatedHours: 15,
    topics: ["VS Code & Terminal Mastery", "Git & GitHub Workflow", "Virtual Environments (uv, venv, conda)", "API Basics & JSON parsing"],
    resources: [
      { name: "Git Official Documentation", url: "https://git-scm.com/doc", type: "Docs" },
      { name: "Terminal Fundamentals Guide", url: "https://youtube.com", type: "Video" }
    ],
    iconName: "Terminal"
  },
  {
    id: "python",
    title: "2. Python for AI Engineers",
    category: "Foundations",
    difficulty: "Beginner",
    description: "Deep dive into modern Python 3.12+, OOP, functional programming, async/await, and numpy/pandas data manipulation.",
    estimatedHours: 30,
    topics: ["Type Hinting & Pydantic V2", "Asyncio & Concurrent Execution", "NumPy Vectorized Operations", "Pandas DataFrames & Manipulation"],
    resources: [
      { name: "Official Python Documentation", url: "https://docs.python.org", type: "Docs" },
      { name: "Pydantic V2 Developer Manual", url: "https://docs.pydantic.dev", type: "Docs" }
    ],
    iconName: "Code"
  },
  {
    id: "data-structures",
    title: "3. Data Structures & Algorithms",
    category: "Foundations",
    difficulty: "Beginner",
    description: "Understand matrices, graphs, tree traversals, search algorithms, space-time complexity, and optimization.",
    estimatedHours: 25,
    topics: ["Arrays, Stacks, Queues", "Graph Traversals (BFS, DFS)", "Tree Data Structures", "Big-O Analysis & Optimization"],
    resources: [
      { name: "Visualizing Data Structures & Algorithms", url: "https://visualgo.net", type: "Interactive" }
    ],
    iconName: "Cpu"
  },
  {
    id: "machine-learning",
    title: "4. Classical Machine Learning",
    category: "Core AI",
    difficulty: "Intermediate",
    description: "Supervised and unsupervised learning, linear regression, decision trees, random forests, and Scikit-Learn pipelines.",
    estimatedHours: 40,
    topics: ["Regression & Classification", "Decision Trees & XGBoost", "Model Evaluation & Cross-Validation", "Feature Engineering"],
    resources: [
      { name: "Scikit-Learn Official Tutorials", url: "https://scikit-learn.org", type: "Docs" }
    ],
    iconName: "Brain"
  },
  {
    id: "deep-learning",
    title: "5. Deep Learning & Neural Networks",
    category: "Core AI",
    difficulty: "Intermediate",
    description: "Build neural networks from scratch and with PyTorch. Master backpropagation, loss functions, CNNs, and Transformers.",
    estimatedHours: 50,
    topics: ["PyTorch Tensors & Autograd", "Multi-Layer Perceptrons (MLP)", "Convolutional & Recurrent Networks", "Attention Mechanism & Transformers"],
    resources: [
      { name: "Deep Learning with PyTorch Book", url: "https://pytorch.org/tutorials", type: "Course" }
    ],
    iconName: "Layers"
  },
  {
    id: "generative-ai",
    title: "6. Generative AI Core Concepts",
    category: "Generative AI",
    difficulty: "Intermediate",
    description: "Understand Large Language Models (LLMs), tokenization, embeddings, temperature, top-p, and context windows.",
    estimatedHours: 20,
    topics: ["LLM Architecture & Self-Attention", "Tokenization & Byte-Pair Encoding", "Vector Embeddings & Cosine Similarity", "System Prompts & Generation Controls"],
    resources: [
      { name: "Attention Is All You Need Paper", url: "https://arxiv.org/abs/1706.03762", type: "Paper" }
    ],
    iconName: "Sparkles"
  },
  {
    id: "prompt-engineering",
    title: "7. Advanced Prompt Engineering",
    category: "Generative AI",
    difficulty: "Beginner",
    description: "Craft bulletproof prompts using Few-Shot, Chain-of-Thought, ReAct, Tree of Thoughts, and Structured Output Enforcers.",
    estimatedHours: 12,
    topics: ["Chain-of-Thought (CoT)", "Few-Shot In-Context Learning", "JSON Mode & Instructor Pydantic Output", "Prompt Security & Injection Prevention"],
    resources: [
      { name: "Learn Prompting Comprehensive Guide", url: "https://learnprompting.org", type: "Guide" }
    ],
    iconName: "MessageSquare"
  },
  {
    id: "langchain",
    title: "8. LangChain & LlamaIndex",
    category: "Generative AI",
    difficulty: "Intermediate",
    description: "Construct composable AI pipelines, agent chains, document loaders, memory stores, and custom tools.",
    estimatedHours: 35,
    topics: ["LangChain Expression Language (LCEL)", "Document Parsers & Chunking Strategies", "Conversation Memory & Chat History", "Custom Tool Binding"],
    resources: [
      { name: "LangChain Python Documentation", url: "https://python.langchain.com", type: "Docs" }
    ],
    iconName: "Workflow"
  },
  {
    id: "vector-databases",
    title: "9. Vector Databases & Embeddings",
    category: "Generative AI",
    difficulty: "Intermediate",
    description: "Store and retrieve high-dimensional vector embeddings efficiently using Pinecone, ChromaDB, Qdrant, and PGVector.",
    estimatedHours: 20,
    topics: ["Vector Indexing (HNSW, IVF)", "Cosine Distance vs Euclidean Metric", "Hybrid Keyword + Vector Search", "Pinecone & Chroma Setup"],
    resources: [
      { name: "Pinecone Vector Learning Hub", url: "https://pinecone.io/learn", type: "Docs" }
    ],
    iconName: "Database"
  },
  {
    id: "rag",
    title: "10. Production-Grade RAG Systems",
    category: "Advanced Systems",
    difficulty: "Advanced",
    description: "Build Retrieval-Augmented Generation systems with reranking, query transformation, graph RAG, and evaluation metrics.",
    estimatedHours: 45,
    topics: ["Query Expansion & Sub-query Decomposition", "Cohere & BGE Rerankers", "Context Compression & Filtering", "RAG Triad Evaluation (Ragas / TruLens)"],
    resources: [
      { name: "Production RAG Architecture Blueprint", url: "https://github.com", type: "Repo" }
    ],
    iconName: "Search"
  },
  {
    id: "ai-agents",
    title: "11. Autonomous AI Agents & Multi-Agent Swarms",
    category: "Advanced Systems",
    difficulty: "Advanced",
    description: "Design multi-agent architectures using LangGraph, AutoGen, and CrewAI with tool calling, human-in-the-loop, and persistent memory.",
    estimatedHours: 50,
    topics: ["LangGraph State Graphs & Cycles", "CrewAI Multi-Agent Delegation", "Tool Calling & Action Execution", "Human-in-the-Loop Approval Nodes"],
    resources: [
      { name: "LangGraph Stateful Agents Guide", url: "https://langchain-ai.github.io/langgraph/", type: "Docs" }
    ],
    iconName: "Bot"
  },
  {
    id: "mcp",
    title: "12. Model Context Protocol (MCP)",
    category: "Advanced Systems",
    difficulty: "Advanced",
    description: "Implement Anthropic's Model Context Protocol (MCP) to seamlessly connect AI models to secure local and remote data sources.",
    estimatedHours: 25,
    topics: ["MCP Specification & Architecture", "Building Custom MCP Servers (TypeScript/Python)", "MCP Clients & Tools Integration", "Security & Local Context Sandboxing"],
    resources: [
      { name: "Official Model Context Protocol Spec", url: "https://modelcontextprotocol.io", type: "Spec" }
    ],
    iconName: "Plug"
  },
  {
    id: "deployment",
    title: "13. AI App Deployment & MLOps",
    category: "Advanced Systems",
    difficulty: "Advanced",
    description: "Containerize AI applications with Docker, deploy on Vercel/Cloud Run, monitor latency with LangSmith, and control API costs.",
    estimatedHours: 30,
    topics: ["Dockerization & FastAPI Microservices", "Vercel Serverless & Edge AI Functions", "LangSmith Tracing & Observability", "Token Rate Limiting & Cost Guardrails"],
    resources: [
      { name: "Vercel AI SDK Documentation", url: "https://sdk.vercel.ai", type: "Docs" }
    ],
    iconName: "Rocket"
  },
  {
    id: "career-guide",
    title: "14. AI Engineer Career & Portfolio",
    category: "Career",
    difficulty: "Intermediate",
    description: "Build an outstanding AI portfolio, land GenAI roles, contribute to open-source, and ace technical interviews.",
    estimatedHours: 20,
    topics: ["AI Portfolio Projects That Get Hired", "Open-Source AI Contributions", "System Design for LLM Apps", "AI Resume & Portfolio Optimization"],
    resources: [
      { name: "Learn With Shiyan Career Kit", url: "#", type: "Resource" }
    ],
    iconName: "Briefcase"
  }
];

export const FEATURED_COURSES: Course[] = [
  {
    id: "genai-developer-bootcamp",
    title: "Generative AI Developer Zero to Hero",
    badge: "Bestseller",
    level: "Intermediate",
    description: "Master full-stack AI development: from Python & PyTorch basics to building autonomous AI agents and deploying RAG apps.",
    duration: "12 Weeks (Self-paced)",
    enrolledStudents: 15420,
    rating: 4.9,
    instructor: "Shiyan (GenAI Lead)",
    modulesCount: 8,
    modules: [
      {
        title: "Module 1: Python 3.12+ & Vector Math",
        lessons: [
          { title: "Course Overview & Dev Environment Setup", duration: "18 mins" },
          { title: "Mastering Pydantic V2 & Type Safety", duration: "25 mins" },
          { title: "Vector Math & NumPy Matrix Operations", duration: "32 mins" }
        ]
      },
      {
        title: "Module 2: Prompt Engineering & Structured Outputs",
        lessons: [
          { title: "Chain of Thought & Few-Shot Prompting", duration: "20 mins" },
          { title: "JSON Mode with Instructor & Guardrails AI", duration: "30 mins" }
        ]
      },
      {
        title: "Module 3: Vector DBs & Production RAG Systems",
        lessons: [
          { title: "Pinecone vs Qdrant Index Architecture", duration: "35 mins" },
          { title: "Hybrid Search with Cohere Reranker", duration: "40 mins" }
        ]
      }
    ]
  },
  {
    id: "building-ai-agents-mcp",
    title: "Building Autonomous AI Agents with LangGraph & MCP",
    badge: "Trending",
    level: "Advanced",
    description: "Learn how to build stateful multi-agent swarms, implement human-in-the-loop controls, and integrate Model Context Protocol.",
    duration: "6 Weeks",
    enrolledStudents: 9150,
    rating: 4.95,
    instructor: "Shiyan (GenAI Lead)",
    modulesCount: 5,
    modules: [
      {
        title: "Module 1: LangGraph Core Principles",
        lessons: [
          { title: "Nodes, Edges, and State Graphs", duration: "28 mins" },
          { title: "Conditional Routing & Branching logic", duration: "34 mins" }
        ]
      },
      {
        title: "Module 2: Model Context Protocol (MCP)",
        lessons: [
          { title: "Understanding MCP Server Protocol", duration: "45 mins" },
          { title: "Building a Custom Filesystem MCP Tool", duration: "50 mins" }
        ]
      }
    ]
  },
  {
    id: "fullstack-nextjs-ai",
    title: "Full-Stack AI Web Apps with Next.js & Vercel AI SDK",
    badge: "New",
    level: "Intermediate",
    description: "Create sleek, dark futuristic glassmorphism web UIs connected to streaming LLMs, vector search, and Firebase auth.",
    duration: "5 Weeks",
    enrolledStudents: 6800,
    rating: 4.88,
    instructor: "Shiyan (GenAI Lead)",
    modulesCount: 6,
    modules: [
      {
        title: "Module 1: UI/UX for AI Applications",
        lessons: [
          { title: "Glassmorphism & Cyberpunk Design System", duration: "22 mins" },
          { title: "Framer Motion Micro-animations for AI Streaming", duration: "30 mins" }
        ]
      }
    ]
  }
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "cyber-rag-assistant",
    title: "CyberRAG: Production PDF & Code Q&A System",
    description: "A high-performance RAG assistant that ingests PDFs, GitHub repos, and markdown files, featuring hybrid vector search and Cohere reranking.",
    difficulty: "Advanced",
    tags: ["RAG", "Production", "Fullstack"],
    techStack: ["Next.js", "Python", "LangChain", "Pinecone", "Tailwind CSS"],
    githubUrl: "https://github.com/shiyan-ai/cyber-rag",
    demoUrl: "https://cyber-rag.demo.app",
    starsCount: 342,
    image: "/images/hero_anime_coder.jpg"
  },
  {
    id: "mcp-desktop-copilot",
    title: "ShiyanMCP: Multi-Agent Desktop Copilot",
    description: "An autonomous developer assistant powered by Anthropic MCP, capable of running terminal commands, refactoring code, and managing files safely.",
    difficulty: "Advanced",
    tags: ["MCP", "Agents", "Desktop"],
    techStack: ["TypeScript", "Model Context Protocol", "LangGraph", "Node.js"],
    githubUrl: "https://github.com/shiyan-ai/mcp-copilot",
    demoUrl: "https://mcp-copilot.demo.app",
    starsCount: 512,
    image: "/images/hero_anime_coder.jpg"
  },
  {
    id: "smart-code-reviewer",
    title: "AI Auto-Reviewer for GitHub PRs",
    description: "A GitHub Action bot that automatically reviews pull requests for security vulnerabilities, memory leaks, and performance bottlenecks.",
    difficulty: "Intermediate",
    tags: ["DevOps", "AI Tool", "GitHub"],
    techStack: ["Python", "FastAPI", "OpenAI API", "Docker"],
    githubUrl: "https://github.com/shiyan-ai/ai-pr-reviewer",
    demoUrl: "https://pr-reviewer.demo.app",
    starsCount: 289,
    image: "/images/hero_anime_coder.jpg"
  },
  {
    id: "anime-prompt-generator",
    title: "NeuroArt: Prompt Generator & Midjourney Helper",
    description: "An interactive prompt engineering tool that converts rough ideas into detailed, high-quality diffusion prompts with preview parameters.",
    difficulty: "Beginner",
    tags: ["Prompts", "Creative AI", "Frontend"],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/shiyan-ai/neuro-art",
    demoUrl: "https://neuroart.demo.app",
    starsCount: 198,
    image: "/images/hero_anime_coder.jpg"
  }
];

export const RESOURCE_ITEMS: ResourceItem[] = [
  // 1. Python
  {
    id: "res-py-1",
    title: "Python 3.12+ Modern Developer Guide (PDF)",
    category: "Python",
    type: "PDF Note",
    authorOrSource: "Shiyan AI Academy",
    description: "Comprehensive PDF cheatsheet covering Pydantic V2, dataclasses, asyncio syntax, typing.Self, and performance optimizations.",
    link: "https://docs.python.org/3/",
    rating: 5.0,
    tag: "PDF Guide"
  },
  {
    id: "res-py-2",
    title: "NumPy & Pandas Vector Operations Handbook",
    category: "Python",
    type: "Cheat Sheet",
    authorOrSource: "Learn With Shiyan",
    description: "Essential reference table for tensor indexing, array reshaping, matrix multiplications, and DataFrame transformations.",
    link: "https://numpy.org/doc/stable/",
    rating: 4.9,
    tag: "Data Manipulation"
  },

  // 2. Mathematics
  {
    id: "res-math-1",
    title: "Mathematics for Machine Learning Free Textbook",
    category: "Mathematics",
    type: "PDF Note",
    authorOrSource: "Marc Peter Deisenroth et al.",
    description: "Foundational mathematics reference for AI: linear algebra, multivariable calculus, vector calculus, and probability distributions.",
    link: "https://mml-book.github.io",
    rating: 5.0,
    tag: "Textbook PDF"
  },
  {
    id: "res-math-2",
    title: "3Blue1Brown - Essence of Linear Algebra",
    category: "Mathematics",
    type: "YouTube",
    authorOrSource: "Grant Sanderson",
    description: "Visual intuition for matrix transformations, dot products, cross products, eigenvectors, and geometric linear algebra.",
    link: "https://youtube.com",
    rating: 5.0,
    tag: "Visual Video Series"
  },

  // 3. Computer Science
  {
    id: "res-cs-1",
    title: "Designing Data-Intensive Applications",
    category: "Computer Science",
    type: "Course",
    authorOrSource: "Martin Kleppmann",
    description: "The gold standard book on distributed systems, event streams, partition strategies, and fault-tolerant system architecture.",
    link: "https://dataintensive.net",
    rating: 5.0,
    tag: "System Design"
  },
  {
    id: "res-cs-2",
    title: "MIT 6.006 Introduction to Algorithms",
    category: "Computer Science",
    type: "Free Courses",
    authorOrSource: "MIT OpenCourseWare",
    description: "Full university lecture series covering dynamic programming, graph algorithms (Dijkstra, BFS), shortest paths, and complexity.",
    link: "https://ocw.mit.edu",
    rating: 4.9,
    tag: "Algorithms Course"
  },

  // 4. Machine Learning
  {
    id: "res-ml-1",
    title: "Scikit-Learn Machine Learning Pipeline Mastery",
    category: "Machine Learning",
    type: "Cheat Sheet",
    authorOrSource: "Learn With Shiyan",
    description: "Complete guide on ColumnTransformer, Pipeline objects, cross-validation scoring, and hyperparameter tuning with GridSearchCV.",
    link: "https://scikit-learn.org",
    rating: 4.8,
    tag: "Pipelines"
  },
  {
    id: "res-ml-2",
    title: "XGBoost & Gradient Boosting Algorithms Guide",
    category: "Machine Learning",
    type: "PDF Note",
    authorOrSource: "Shiyan AI Academy",
    description: "Detailed PDF breakdown of tree splitting mechanisms, gradient boosting objective functions, and regularization hyperparameters.",
    link: "https://xgboost.readthedocs.io",
    rating: 4.9,
    tag: "Decision Trees"
  },

  // 5. Deep Learning
  {
    id: "res-dl-1",
    title: "Andrej Karpathy - Neural Networks Zero to Hero",
    category: "Deep Learning",
    type: "YouTube",
    authorOrSource: "Andrej Karpathy",
    description: "Build micrograd, nanoGPT, and tokenizers from scratch in clean Python with former Tesla/OpenAI AI Director.",
    link: "https://youtube.com",
    rating: 5.0,
    tag: "From Scratch"
  },
  {
    id: "res-dl-2",
    title: "PyTorch 2.0 Tensors & Autograd Cheatsheet",
    category: "Deep Learning",
    type: "PDF Note",
    authorOrSource: "PyTorch Official / Shiyan",
    description: "Printable PDF covering torch.compile, CUDA memory management, automatic mixed precision (AMP), and custom autograd Functions.",
    link: "https://pytorch.org/docs/stable/index.html",
    rating: 5.0,
    tag: "PyTorch PDF"
  },

  // 6. Generative AI
  {
    id: "res-genai-1",
    title: "DeepLearning.AI Generative AI with LLMs",
    category: "Generative AI",
    type: "Free Courses",
    authorOrSource: "Andrew Ng & AWS",
    description: "Comprehensive course on LLM training pipelines, fine-tuning with PEFT/LoRA, RLHF, and deployment architectures.",
    link: "https://coursera.org",
    rating: 4.9,
    tag: "Free Course"
  },
  {
    id: "res-genai-2",
    title: "Ollama: Run Llama 3 & DeepSeek R1 Locally",
    category: "Generative AI",
    type: "Tool",
    authorOrSource: "Ollama Team",
    description: "Run open-source LLMs locally on macOS, Windows, and Linux with standard REST APIs and CLI toolbindings.",
    link: "https://ollama.com",
    rating: 5.0,
    tag: "Local AI Runner"
  },

  // 7. Prompt Engineering
  {
    id: "res-prompt-1",
    title: "Advanced Prompt Engineering Guide (Few-Shot & CoT)",
    category: "Prompt Engineering",
    type: "Cheat Sheet",
    authorOrSource: "Learn Prompting / Shiyan",
    description: "Master ReAct prompting, Chain of Thought, Tree of Thoughts, and Instructor Pydantic JSON schema output enforcement.",
    link: "https://learnprompting.org",
    rating: 4.9,
    tag: "Prompt Patterns"
  },

  // 8. AI Agents
  {
    id: "res-[#880]-1",
    title: "LangGraph Stateful Multi-Agent Architecture (PDF)",
    category: "AI Agents",
    type: "PDF Note",
    authorOrSource: "Shiyan AI Academy",
    description: "Architectural blueprint showing how to construct state graphs, conditional edges, human-in-the-loop approval nodes, and persistent memory.",
    link: "https://langchain-ai.github.io/langgraph/",
    rating: 5.0,
    tag: "Agent Blueprint"
  },
  {
    id: "res-agents-2",
    title: "CrewAI Multi-Agent Task Delegation Framework",
    category: "AI Agents",
    type: "Tool",
    authorOrSource: "CrewAI Team",
    description: "Framework for orchestrating role-playing autonomous AI agents to collaborate on complex research and coding tasks.",
    link: "https://crewai.com",
    rating: 4.8,
    tag: "Multi-Agent Framework"
  },

  // 9. MCP (Model Context Protocol)
  {
    id: "res-mcp-1",
    title: "Official Model Context Protocol (MCP) Specification",
    category: "MCP",
    type: "Paper",
    authorOrSource: "Anthropic",
    description: "Complete specification for building MCP servers and clients to connect LLMs securely to local files, databases, and APIs.",
    link: "https://modelcontextprotocol.io",
    rating: 5.0,
    tag: "Protocol Spec"
  },
  {
    id: "res-mcp-2",
    title: "Building Custom TypeScript MCP Tools Starter Kit",
    category: "MCP",
    type: "Repo",
    authorOrSource: "Learn With Shiyan",
    description: "Ready-to-use boilerplate for creating stdio & SSE MCP servers for Claude Desktop, Cursor IDE, and custom agent apps.",
    link: "https://github.com/shiyan-ai/mcp-copilot",
    rating: 4.95,
    tag: "TypeScript Starter"
  },

  // 10. Research Papers
  {
    id: "res-paper-1",
    title: "Attention Is All You Need (Vaswani et al.)",
    category: "Research Papers",
    type: "Paper",
    authorOrSource: "Google Brain / Research",
    description: "The seminal 2017 research paper introducing the Transformer architecture and self-attention mechanism.",
    link: "https://arxiv.org/abs/1706.03762",
    rating: 5.0,
    tag: "Foundational Paper"
  },
  {
    id: "res-paper-2",
    title: "DeepSeek-R1: Incentivizing Reasoning Capability via RL",
    category: "Research Papers",
    type: "Paper",
    authorOrSource: "DeepSeek AI Team",
    description: "Research paper explaining reinforcement learning without SFT for emergent reasoning and chain-of-thought capabilities.",
    link: "https://arxiv.org",
    rating: 5.0,
    tag: "Reasoning Model"
  },

  // 11. Projects
  {
    id: "res-proj-1",
    title: "Full-Stack Hybrid RAG System with Pinecone & Next.js",
    category: "Projects",
    type: "Repo",
    authorOrSource: "Shiyan Open Source",
    description: "Production codebase for ingesting PDFs, generating vector embeddings, and running hybrid BM25 + dense search with Cohere reranker.",
    link: "https://github.com/shiyan-ai/cyber-rag",
    rating: 4.9,
    tag: "GitHub Code"
  },

  // 12. Free Courses
  {
    id: "res-fc-1",
    title: "Stanford CS229: Machine Learning Course",
    category: "Free Courses",
    type: "Free Courses",
    authorOrSource: "Stanford University / Andrew Ng",
    description: "Complete lecture notes, syllabus, problem sets, and video recordings from Stanford's flagship ML course.",
    link: "https://cs229.stanford.edu",
    rating: 5.0,
    tag: "Stanford University"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "mcp-protocol-guide",
    slug: "demystifying-model-context-protocol-mcp",
    title: "Demystifying Model Context Protocol (MCP): The Future of AI Integration",
    excerpt: "Anthropic's MCP is redefining how AI models interact with databases, local files, and APIs. Here is how to build custom MCP servers step by step.",
    content: `
# Demystifying Model Context Protocol (MCP)

Model Context Protocol (MCP) is an open standard designed to enable AI models to securely connect to external data repositories, tools, and developer environments.

## Why MCP Matters

Traditional function calling required hardcoding tools into prompt payloads or building custom API wrappers for every LLM provider. MCP standardizes this architecture into a **Client-Server model**.

\`\`\`typescript
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new Server({
  name: "shiyan-mcp-server",
  version: "1.0.0",
});
\`\`\`

### Key Architectural Components:
1. **MCP Hosts**: LLM interfaces like Claude Desktop, Cursor IDE, or custom agent apps.
2. **MCP Clients**: Components maintaining 1:1 connections with servers.
3. **MCP Servers**: Lightweight microservices providing context, tools, and resources.

## Building Your First MCP Tool

With MCP, you expose resources and tools that agents can execute autonomously.
`,
    category: "MCP Protocol",
    author: "Shiyan",
    date: "Aug 05, 2026",
    readTime: "6 min read",
    tags: ["MCP", "Anthropic", "Agents", "TypeScript"],
    coverImage: "/images/hero_anime_coder.jpg"
  },
  {
    id: "rag-reranking-guide",
    slug: "mastering-production-rag-with-hybrid-search",
    title: "Mastering Production RAG: Why You Need Hybrid Search & Reranking",
    excerpt: "Pure vector search often fails on exact keyword matches or technical terms. Learn how combining BM25 keyword search with dense vectors and Cohere rerank solves this.",
    content: `
# Mastering Production RAG

Building a toy RAG prototype takes 10 lines of code. Building a production RAG system that users can rely on requires sophisticated retrieval pipelines.

## The Vector Search Pitfall

Dense embeddings (like \`text-embedding-3-small\`) are incredible at semantic understanding, but struggle with:
- Exact product IDs (e.g., \`ERR_CODE_9042\`)
- Specific code method names (\`useMultiReplaceFileContent\`)
- Exact acronyms and rare proper nouns

## The Solution: Hybrid Search + Cross-Encoder Reranker

By blending BM25 lexical keyword matching with dense vector retrieval, you get the best of both worlds.

\`\`\`python
# Combined Score Calculation
final_score = (alpha * vector_score) + ((1 - alpha) * bm25_score)
\`\`\`
`,
    category: "RAG Systems",
    author: "Shiyan",
    date: "Aug 02, 2026",
    readTime: "8 min read",
    tags: ["RAG", "Pinecone", "Python", "LangChain"],
    coverImage: "/images/hero_anime_coder.jpg"
  }
];

export const DAILY_FOCUS_TASKS: DailyFocusTask[] = [
  { id: "1", task: "Review PyTorch Tensor slicing & matrix multiplication", category: "Core AI", points: 20, completed: true },
  { id: "2", task: "Build 1 custom tool for your LangChain AI Agent", category: "Agents", points: 35, completed: false },
  { id: "3", task: "Read 1 paper on Model Context Protocol (MCP)", category: "Reading", points: 15, completed: false },
  { id: "4", task: "Solve 1 Data Structure / Algorithm challenge", category: "Coding", points: 25, completed: true },
  { id: "5", task: "Push code updates to your GitHub AI Portfolio project", category: "Project", points: 30, completed: false }
];

export const MOTIVATIONAL_QUOTES = [
  { quote: "The best way to predict the future of AI is to code it yourself.", author: "Shiyan" },
  { quote: "Do not fear complex neural networks. Break them down layer by layer, line by line.", author: "Karpathy" },
  { quote: "Generative AI is not taking your job; an engineer using Generative AI is.", author: "AI Developer Maxim" }
];

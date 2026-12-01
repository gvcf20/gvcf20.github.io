// Project data. Edit these lists to add, remove or reorder projects.
// Each project: name, description, course (optional context line), tags, repo, demo (optional live link).

// Academic projects, shown in groups on the "Academic projects" tab.
const ACADEMIC = [
  {
    group: "Engineering thesis",
    projects: [
      {
        name: "NewsManager",
        description: "LLM-extracted news graphs for covariance estimation and portfolio selection. A local LLM (Qwen2.5-14B) turns 12.7M financial news articles into 1.27M relations between companies and economic entities, which build a dynamic knowledge graph linked to tickers. Statistical tests (Fama-MacBeth, QAP) show that shared exposure to entities like the Fed, oil or China predicts future stock correlation, and a pre-registered backtest engine checks whether that signal yields better out-of-sample portfolios.",
        course: "Electrical Engineering final thesis · UFMG · 2026 · Advisor: Prof. Cristiano Arbex Valle",
        tags: ["Python", "LLMs", "Knowledge graphs", "Portfolio optimization"],
        repo: "https://github.com/SieveProject/NewsManager",
      },
    ],
  },
  {
    group: "Robotics",
    projects: [
      {
        name: "Heterogeneous Swarm",
        description: "Heterogeneous robot swarm simulation in CoppeliaSim.",
        tags: ["Python", "CoppeliaSim", "Swarms"],
        repo: "https://github.com/gvcf20/coppelia_heterogeneous_swarm",
      },
      {
        name: "SwarmSegregation",
        description: "Segregation behaviors in robot swarms.",
        tags: ["Python", "Swarms"],
        repo: "https://github.com/gvcf20/SwarmSegregation",
      },
      {
        name: "SwarmAbstraction",
        description: "Abstraction-based control for robot swarms.",
        tags: ["Python", "Swarms"],
        repo: "https://github.com/gvcf20/SwarmAbstraction",
      },
      {
        name: "robmove",
        description: "A*, Generalized Voronoi Diagram and RRT motion-planning implementations.",
        tags: ["Python", "Motion planning"],
        repo: "https://github.com/gvcf20/robmove",
      },
      {
        name: "COMAU SmartSix",
        description: "Kinematic control of the COMAU SmartSix industrial manipulator.",
        course: "ELE041/EEE935 · UFMG",
        tags: ["MATLAB", "Manipulators"],
        repo: "https://github.com/gvcf20/comau-smartsix",
      },
      {
        name: "TangentBug",
        description: "Tangent Bug navigation algorithm for robot motion planning.",
        course: "Robot Motion Planning · UFMG",
        tags: ["Python", "Motion planning"],
        repo: "https://github.com/gvcf20/TangentBug",
      },
      {
        name: "RobotSimulator",
        description: "Web app to visualize and test path-planning algorithms on a 2D grid: write a plan() function in Python, run it and analyze the metrics in the browser.",
        course: "Robot Motion Planning · UFMG",
        tags: ["Python", "Web", "Motion planning"],
        repo: "https://github.com/gvcf20/RobotSimulator",
      },
      {
        name: "Robot Motion Planning",
        description: "Assignments for the Robot Motion Planning course.",
        course: "PPGEE · UFMG",
        tags: ["Python", "Motion planning"],
        repo: "https://github.com/gvcf20/Planejamento-de-movimento-de-rob-s",
      },
      {
        name: "Robotic Manipulators",
        description: "Assignments for the Robotic Manipulators course.",
        course: "UFMG",
        tags: ["Manipulators"],
        repo: "https://github.com/gvcf20/ManipuladoresRoboticos",
      },
    ],
  },
  {
    group: "Machine learning & optimization",
    projects: [
      {
        name: "NeuralNetworkFromScratch",
        description: "A neural network implemented from first principles, no deep learning frameworks.",
        tags: ["Jupyter", "NumPy"],
        repo: "https://github.com/gvcf20/NeuralNetworkFromScratch",
      },
      {
        name: "MachineLearning2026",
        description: "Code and data from the Machine Learning summer course.",
        course: "IMPA · 2026",
        tags: ["Jupyter"],
        repo: "https://github.com/gvcf20/MachineLearning2026",
      },
      {
        name: "Pattern Recognition",
        description: "Exercises from Introduction to Pattern Recognition.",
        tags: ["Jupyter"],
        repo: "https://github.com/gvcf20/IRP",
      },
      {
        name: "Optimization for Engineering",
        description: "Assignments from the Optimization for Engineering course.",
        course: "TU Clausthal · 2025",
        tags: ["Python", "Optimization"],
        repo: "https://github.com/gvcf20/Optimization-for-engineering",
      },
    ],
  },
  {
    group: "Computer engineering",
    projects: [
      {
        name: "Pool Control System",
        description: "Temperature and water-level controller for a pool: the user sets temperature limits and a water level, and the system drives the water pump, heat pump and overflow drain to keep them.",
        course: "Digital Systems Lab · UFMG · 2024",
        tags: ["VHDL", "Quartus"],
        repo: "https://github.com/gvcf20/Trabalho-Lab-SD",
      },
      {
        name: "Truco",
        description: "The Brazilian card game Truco (Minas Gerais rules) in C++, built by a team of four with unit tests and Doxygen documentation.",
        course: "Software Development II (PDS2) · UFMG · 2023",
        tags: ["C++", "OOP", "Testing"],
        repo: "https://github.com/gvcf20/Trabalho-final-PDS2",
      },
    ],
  },
];

// Personal projects. These repos are private, so cards link to the live site (demo) when there is one.
const PERSONAL = [
  {
    name: "dentalcost",
    description: "Price comparison and purchase planner for dentists in Brazil. The dentist pastes a shopping list and gets a complete plan: what to order from which store, using the fewest checkouts that cover the whole list. Behind it: a data pipeline that collects catalogs from dental-supply stores, product matching across stores, and a CP-SAT optimizer for the purchase plan. Also includes accounts, saved lists, price alerts and a Chrome extension that fills each store's cart.",
    course: "Live · dentalcost.com.br",
    tags: ["Python", "FastAPI", "OR-Tools", "Postgres", "Chrome extension"],
    demo: "https://www.dentalcost.com.br",
  },
  {
    name: "O Que Ler",
    description: "Book recommendations based on what the reader wants to feel. You describe the mood or experience you're after, an LLM suggests books, and each one is checked against Google Books to discard invented titles and add covers and prices. A weekly AI-curated trending page highlights critics' picks, literary prizes and independent publishers instead of bestseller lists, and a social side lets readers review books and follow each other.",
    tags: ["TypeScript", "Next.js", "Supabase", "LLMs"],
  },
];

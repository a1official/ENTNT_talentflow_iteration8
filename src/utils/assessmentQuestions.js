// Comprehensive MCQ questions for all assessments

export const frontendQuestions = {
  round1: [
    {
      id: 1,
      type: 'single',
      label: 'Which JavaScript framework do you have the most experience with?',
      required: true,
      options: ['React', 'Vue.js', 'Angular', 'Svelte', 'Vanilla JavaScript']
    },
    {
      id: 2,
      type: 'single',
      label: 'What is the correct way to handle state in React functional components?',
      required: true,
      options: ['useState hook', 'this.setState', 'Redux only', 'Global variables', 'Local storage']
    },
    {
      id: 3,
      type: 'single',
      label: 'Which CSS property is used to create a flexbox container?',
      required: true,
      options: ['display: flex', 'flex-direction: row', 'justify-content: center', 'align-items: center', 'flex-wrap: wrap']
    },
    {
      id: 4,
      type: 'single',
      label: 'What is the purpose of the useEffect hook in React?',
      required: true,
      options: ['Handle side effects', 'Manage state', 'Create components', 'Handle events', 'Style components']
    },
    {
      id: 5,
      type: 'single',
      label: 'Which HTTP method is typically used to update existing data?',
      required: true,
      options: ['PUT', 'GET', 'POST', 'DELETE', 'PATCH']
    }
  ],
  round2: [
    {
      id: 6,
      type: 'single',
      label: 'What is the virtual DOM in React?',
      required: true,
      options: ['A JavaScript representation of the real DOM', 'A CSS framework', 'A testing library', 'A state management tool', 'A build tool']
    },
    {
      id: 7,
      type: 'single',
      label: 'Which CSS unit is relative to the viewport width?',
      required: true,
      options: ['vw', 'px', 'em', 'rem', '%']
    },
    {
      id: 8,
      type: 'single',
      label: 'What is the purpose of React.memo()?',
      required: true,
      options: ['Prevent unnecessary re-renders', 'Manage component state', 'Handle side effects', 'Create higher-order components', 'Manage context']
    },
    {
      id: 9,
      type: 'single',
      label: 'Which CSS property is used to create a grid container?',
      required: true,
      options: ['display: grid', 'grid-template-columns', 'grid-gap', 'grid-area', 'grid-auto-flow']
    },
    {
      id: 10,
      type: 'single',
      label: 'What is the difference between == and === in JavaScript?',
      required: true,
      options: ['=== checks type and value, == only checks value', '== checks type and value, === only checks value', 'No difference', '=== is faster', '== is more secure']
    }
  ],
  round3: [
    {
      id: 11,
      type: 'single',
      label: 'Which React hook is used for performance optimization?',
      required: true,
      options: ['useMemo', 'useState', 'useEffect', 'useContext', 'useReducer']
    },
    {
      id: 12,
      type: 'single',
      label: 'What is the correct way to handle asynchronous operations in React?',
      required: true,
      options: ['useEffect with async/await', 'async components', 'setTimeout in render', 'Promise in JSX', 'Synchronous calls only']
    },
    {
      id: 13,
      type: 'single',
      label: 'Which tool is commonly used for code formatting in JavaScript projects?',
      required: true,
      options: ['Prettier', 'ESLint', 'Babel', 'Webpack', 'TypeScript']
    },
    {
      id: 14,
      type: 'single',
      label: 'What is the purpose of a package.json file?',
      required: true,
      options: ['Define project dependencies and scripts', 'Store component styles', 'Configure webpack', 'Define database schema', 'Store user data']
    },
    {
      id: 15,
      type: 'single',
      label: 'What is the purpose of the key prop in React lists?',
      required: true,
      options: ['Help React identify which items have changed', 'Style list items', 'Handle click events', 'Store data', 'Create animations']
    }
  ]
};

export const backendQuestions = {
  round1: [
    {
      id: 1,
      type: 'single',
      label: 'Which HTTP method is idempotent and safe?',
      required: true,
      options: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
    },
    {
      id: 2,
      type: 'single',
      label: 'What is the purpose of an index in a database?',
      required: true,
      options: ['Speed up query performance', 'Store data', 'Create relationships', 'Backup data', 'Encrypt data']
    },
    {
      id: 3,
      type: 'single',
      label: 'Which SQL command is used to retrieve data from a database?',
      required: true,
      options: ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'CREATE']
    },
    {
      id: 4,
      type: 'single',
      label: 'What does ACID stand for in database transactions?',
      required: true,
      options: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Integration, Data', 'Automatic, Consistent, Independent, Distributed', 'Advanced, Centralized, Integrated, Dynamic', 'None of the above']
    },
    {
      id: 5,
      type: 'single',
      label: 'Which status code indicates a server error?',
      required: true,
      options: ['500', '200', '404', '301', '401']
    }
  ],
  round2: [
    {
      id: 6,
      type: 'single',
      label: 'What is the difference between SQL and NoSQL databases?',
      required: true,
      options: ['SQL uses structured data, NoSQL uses unstructured data', 'SQL is faster than NoSQL', 'NoSQL is always better than SQL', 'SQL is newer than NoSQL', 'No difference']
    },
    {
      id: 7,
      type: 'single',
      label: 'Which design pattern is commonly used in web APIs?',
      required: true,
      options: ['MVC (Model-View-Controller)', 'Singleton', 'Factory', 'Observer', 'Strategy']
    },
    {
      id: 8,
      type: 'single',
      label: 'What is the purpose of middleware in web applications?',
      required: true,
      options: ['Process requests before they reach route handlers', 'Store data', 'Handle user authentication only', 'Create database connections', 'Generate HTML']
    },
    {
      id: 9,
      type: 'single',
      label: 'Which type of database is best for handling complex relationships?',
      required: true,
      options: ['Relational (SQL)', 'Document (NoSQL)', 'Key-Value', 'Graph', 'Time-series']
    },
    {
      id: 10,
      type: 'single',
      label: 'What is the purpose of database normalization?',
      required: true,
      options: ['Reduce data redundancy', 'Increase query speed', 'Add more tables', 'Encrypt data', 'Backup data']
    }
  ],
  round3: [
    {
      id: 11,
      type: 'single',
      label: 'What is SQL injection and how can it be prevented?',
      required: true,
      options: ['Malicious SQL code injection, prevented by parameterized queries', 'Database performance issue', 'A type of database', 'Normal SQL operation', 'Database backup method']
    },
    {
      id: 12,
      type: 'single',
      label: 'Which authentication method is stateless?',
      required: true,
      options: ['JWT (JSON Web Tokens)', 'Session-based authentication', 'Cookie-based authentication', 'Basic authentication', 'Form-based authentication']
    },
    {
      id: 13,
      type: 'single',
      label: 'What is the purpose of CORS (Cross-Origin Resource Sharing)?',
      required: true,
      options: ['Control access to resources from different domains', 'Compress HTTP responses', 'Cache static files', 'Encrypt data transmission', 'Monitor API usage']
    },
    {
      id: 14,
      type: 'single',
      label: 'Which caching strategy is most effective for frequently accessed data?',
      required: true,
      options: ['In-memory caching (Redis/Memcached)', 'File-based caching', 'Database caching', 'Browser caching', 'No caching']
    },
    {
      id: 15,
      type: 'single',
      label: 'What is the purpose of load balancing?',
      required: true,
      options: ['Distribute incoming requests across multiple servers', 'Store user sessions', 'Encrypt data', 'Monitor server health', 'Backup databases']
    }
  ]
};

export const fullstackQuestions = {
  round1: [
    {
      id: 1,
      type: 'single',
      label: 'What is the main advantage of using a full-stack framework?',
      required: true,
      options: ['Unified development experience', 'Better performance', 'Lower cost', 'Easier deployment', 'More security']
    },
    {
      id: 2,
      type: 'single',
      label: 'Which protocol is commonly used for real-time communication?',
      required: true,
      options: ['WebSocket', 'HTTP', 'FTP', 'SMTP', 'TCP']
    },
    {
      id: 3,
      type: 'single',
      label: 'What is the purpose of an ORM (Object-Relational Mapping)?',
      required: true,
      options: ['Map database records to objects', 'Optimize database queries', 'Create database schemas', 'Handle user authentication', 'Manage file uploads']
    },
    {
      id: 4,
      type: 'single',
      label: 'Which is the best practice for handling environment variables?',
      required: true,
      options: ['Store in .env files and exclude from version control', 'Hard-code in source files', 'Store in database', 'Include in version control', 'Use global variables']
    },
    {
      id: 5,
      type: 'single',
      label: 'What is the difference between client-side and server-side rendering?',
      required: true,
      options: ['Client-side renders in browser, server-side renders on server', 'Client-side is faster', 'Server-side is more secure', 'No difference', 'Client-side is deprecated']
    }
  ],
  round2: [
    {
      id: 6,
      type: 'single',
      label: 'Which architectural pattern separates concerns in web applications?',
      required: true,
      options: ['MVC (Model-View-Controller)', 'Singleton', 'Factory', 'Observer', 'Strategy']
    },
    {
      id: 7,
      type: 'single',
      label: 'What is the purpose of API rate limiting?',
      required: true,
      options: ['Prevent abuse and ensure fair usage', 'Improve performance', 'Reduce server costs', 'Enhance security', 'All of the above']
    },
    {
      id: 8,
      type: 'single',
      label: 'Which database type is best for storing user sessions?',
      required: true,
      options: ['In-memory (Redis)', 'Relational (PostgreSQL)', 'Document (MongoDB)', 'Graph (Neo4j)', 'File-based']
    },
    {
      id: 9,
      type: 'single',
      label: 'What is the purpose of containerization (Docker)?',
      required: true,
      options: ['Package applications with dependencies', 'Improve performance', 'Reduce code size', 'Handle user authentication', 'Store data']
    },
    {
      id: 10,
      type: 'single',
      label: 'Which testing strategy tests the entire application flow?',
      required: true,
      options: ['End-to-end (E2E) testing', 'Unit testing', 'Integration testing', 'Performance testing', 'Security testing']
    }
  ],
  round3: [
    {
      id: 11,
      type: 'single',
      label: 'What is the purpose of CI/CD pipelines?',
      required: true,
      options: ['Automate testing and deployment', 'Store source code', 'Monitor applications', 'Handle user requests', 'Manage databases']
    },
    {
      id: 12,
      type: 'single',
      label: 'Which security practice helps prevent XSS attacks?',
      required: true,
      options: ['Input sanitization and output encoding', 'Using HTTPS', 'Strong passwords', 'Regular backups', 'Load balancing']
    },
    {
      id: 13,
      type: 'single',
      label: 'What is the difference between horizontal and vertical scaling?',
      required: true,
      options: ['Horizontal adds more servers, vertical adds more power', 'Vertical adds more servers, horizontal adds more power', 'No difference', 'Horizontal is always better', 'Vertical is always better']
    },
    {
      id: 14,
      type: 'single',
      label: 'Which monitoring approach provides the most comprehensive insights?',
      required: true,
      options: ['Observability (logs, metrics, traces)', 'Error tracking only', 'Performance monitoring only', 'User analytics only', 'Server monitoring only']
    },
    {
      id: 15,
      type: 'single',
      label: 'What is the purpose of code splitting in web applications?',
      required: true,
      options: ['Reduce initial bundle size and improve loading', 'Organize code better', 'Improve security', 'Handle errors', 'Store data']
    }
  ]
};

export const devopsQuestions = {
  round1: [
    {
      id: 1,
      type: 'single',
      label: 'What is the primary goal of DevOps?',
      required: true,
      options: ['Bridge development and operations teams', 'Reduce development costs', 'Improve code quality', 'Increase server performance', 'Automate everything']
    },
    {
      id: 2,
      type: 'single',
      label: 'Which tool is commonly used for container orchestration?',
      required: true,
      options: ['Kubernetes', 'Docker', 'Jenkins', 'Ansible', 'Terraform']
    },
    {
      id: 3,
      type: 'single',
      label: 'What is Infrastructure as Code (IaC)?',
      required: true,
      options: ['Managing infrastructure through code', 'Writing application code', 'Testing infrastructure', 'Monitoring systems', 'Deploying applications']
    },
    {
      id: 4,
      type: 'single',
      label: 'Which cloud service model provides the most control over the infrastructure?',
      required: true,
      options: ['IaaS (Infrastructure as a Service)', 'PaaS (Platform as a Service)', 'SaaS (Software as a Service)', 'FaaS (Function as a Service)', 'All are equal']
    },
    {
      id: 5,
      type: 'single',
      label: 'What is the purpose of a load balancer?',
      required: true,
      options: ['Distribute traffic across multiple servers', 'Store user data', 'Monitor applications', 'Backup databases', 'Encrypt communications']
    }
  ],
  round2: [
    {
      id: 6,
      type: 'single',
      label: 'Which deployment strategy minimizes downtime?',
      required: true,
      options: ['Blue-green deployment', 'Big bang deployment', 'Rolling deployment', 'Canary deployment', 'All minimize downtime equally']
    },
    {
      id: 7,
      type: 'single',
      label: 'What is the difference between monitoring and observability?',
      required: true,
      options: ['Monitoring tracks known issues, observability helps discover unknown issues', 'No difference', 'Monitoring is newer', 'Observability is more expensive', 'Monitoring is more comprehensive']
    },
    {
      id: 8,
      type: 'single',
      label: 'Which tool is used for configuration management?',
      required: true,
      options: ['Ansible', 'Docker', 'Kubernetes', 'Jenkins', 'Prometheus']
    },
    {
      id: 9,
      type: 'single',
      label: 'What is the purpose of a service mesh?',
      required: true,
      options: ['Handle service-to-service communication', 'Store application data', 'Monitor user behavior', 'Deploy applications', 'Backup systems']
    },
    {
      id: 10,
      type: 'single',
      label: 'Which practice helps ensure system reliability?',
      required: true,
      options: ['Implementing redundancy and failover mechanisms', 'Using the latest technology', 'Having more servers', 'Frequent deployments', 'Complex architectures']
    }
  ],
  round3: [
    {
      id: 11,
      type: 'single',
      label: 'What is the principle of least privilege in security?',
      required: true,
      options: ['Grant minimum necessary permissions', 'Give everyone admin access', 'Use strong passwords only', 'Encrypt all data', 'Monitor all activities']
    },
    {
      id: 12,
      type: 'single',
      label: 'Which metric is most important for measuring system reliability?',
      required: true,
      options: ['Uptime/Availability', 'Response time', 'Throughput', 'Error rate', 'All are equally important']
    },
    {
      id: 13,
      type: 'single',
      label: 'What is the purpose of chaos engineering?',
      required: true,
      options: ['Test system resilience by introducing failures', 'Create system chaos', 'Improve performance', 'Reduce costs', 'Automate deployments']
    },
    {
      id: 14,
      type: 'single',
      label: 'Which backup strategy provides the best recovery options?',
      required: true,
      options: ['3-2-1 rule (3 copies, 2 different media, 1 offsite)', 'Single backup', 'Cloud-only backup', 'Local backup only', 'No backup needed']
    },
    {
      id: 15,
      type: 'single',
      label: 'What is the main benefit of microservices architecture?',
      required: true,
      options: ['Independent scaling and deployment', 'Simpler development', 'Lower costs', 'Better performance', 'Easier testing']
    }
  ]
};
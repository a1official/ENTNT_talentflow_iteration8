import { frontendQuestions, backendQuestions, fullstackQuestions, devopsQuestions } from './assessmentQuestions';

const random = (arr) => arr[Math.floor(Math.random() * arr.length)]
const stages = ['applied', 'screening', 'interview', 'technical', 'final', 'offer', 'hired', 'rejected']
const tagsPool = ['frontend', 'backend', 'devops', 'design', 'ml', 'infra', 'mobile', 'data', 'security', 'qa']
const jobTitles = [
  'Senior Frontend Engineer', 'Backend Developer', 'Full Stack Engineer', 'DevOps Engineer',
  'UI/UX Designer', 'Product Manager', 'Data Scientist', 'Machine Learning Engineer',
  'Site Reliability Engineer', 'QA Engineer', 'Security Engineer', 'Mobile Developer',
  'Technical Lead', 'Engineering Manager', 'Solutions Architect', 'Cloud Engineer',
  'Database Administrator', 'Business Analyst', 'Scrum Master', 'Technical Writer',
  'Platform Engineer', 'Infrastructure Engineer', 'AI Engineer', 'Blockchain Developer',
  'Game Developer'
]



export async function fakeSeed(db) {
  console.log('🌱 Checking if seed data exists...')
  const jobsCount = await db.jobs.count()
  console.log(`📊 Current jobs count: ${jobsCount}`)

  if (jobsCount > 0) {
    console.log('✅ Seed data already exists, skipping...')
    return
  }

  console.log('🚀 Creating seed data...')

  // Define specific jobs for our assessments first
  const assessmentJobs = [
    { title: 'Senior Frontend Engineer', experienceLevel: 'Senior', department: 'Engineering', tags: ['frontend', 'react'] },
    { title: 'Backend Developer', experienceLevel: 'Mid-level', department: 'Engineering', tags: ['backend', 'api'] },
    { title: 'Full Stack Engineer', experienceLevel: 'Senior', department: 'Engineering', tags: ['frontend', 'backend'] },
    { title: 'DevOps Engineer', experienceLevel: 'Senior', department: 'Infrastructure', tags: ['devops', 'cloud'] }
  ]

  // Create exactly 25 jobs with mixed active/archived status
  const jobs = Array.from({ length: 25 }).map((_, i) => {
    const isActive = i < 4 ? true : Math.random() < 0.6 // First 4 jobs (with assessments) are always active
    const hasAutoArchive = isActive && Math.random() < 0.3 // 30% of active jobs have auto-archive
    const autoArchiveHours = hasAutoArchive ? random([2, 6, 12, 24, 48, 168]) : null // 2h to 1 week

    // Use predefined assessment jobs for first 4, then random for the rest
    let title, experienceLevel, department, jobTags
    if (i < 4) {
      const assessmentJob = assessmentJobs[i]
      title = assessmentJob.title
      experienceLevel = assessmentJob.experienceLevel
      department = assessmentJob.department
      jobTags = assessmentJob.tags
    } else {
      title = jobTitles[i] || `${random(['Senior', 'Junior', 'Lead'])} ${random(['Engineer', 'Developer', 'Specialist'])}`
      experienceLevel = random(['Junior', 'Mid-level', 'Senior', 'Lead', 'Principal'])
      department = random(['Engineering', 'Product', 'Design', 'Data', 'Security', 'Infrastructure'])
      jobTags = Array.from(new Set([random(tagsPool), random(tagsPool), random(tagsPool)])).slice(0, 2)
    }

    const salaryRange = {
      'Junior': [60000, 90000],
      'Mid-level': [90000, 130000],
      'Senior': [130000, 180000],
      'Lead': [180000, 250000],
      'Principal': [250000, 350000]
    }
    const [minSalary, maxSalary] = salaryRange[experienceLevel]
    const actualMinSalary = minSalary + Math.floor(Math.random() * 20000)
    const actualMaxSalary = maxSalary + Math.floor(Math.random() * 30000)

    return {
      title: title,
      slug: `job-${i + 1}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      status: isActive ? 'active' : 'archived',
      tags: jobTags,
      description: `We are seeking a talented ${experienceLevel} professional to join our ${random(['dynamic', 'innovative', 'growing', 'collaborative'])} team. This role involves working with modern technologies and collaborating with cross-functional teams. You'll be responsible for ${random(['developing scalable solutions', 'leading technical initiatives', 'mentoring team members', 'driving product innovation'])} and contributing to our mission of ${random(['transforming digital experiences', 'building the future of technology', 'creating impactful solutions', 'revolutionizing the industry'])}.`,
      location: random(['Remote', 'New York', 'San Francisco', 'Austin', 'Seattle', 'Boston', 'Chicago']),
      department: department,
      experienceLevel: experienceLevel,
      experienceYears: {
        'Junior': '1-3 years',
        'Mid-level': '3-5 years',
        'Senior': '5-8 years',
        'Lead': '8-12 years',
        'Principal': '12+ years'
      }[experienceLevel],
      salaryMin: actualMinSalary,
      salaryMax: actualMaxSalary,
      salaryType: random(['yearly', 'yearly', 'yearly', 'hourly']), // 75% yearly, 25% hourly
      benefits: random([
        ['Health Insurance', 'Dental', '401k', 'PTO'],
        ['Health Insurance', 'Vision', 'Stock Options', 'Flexible Hours'],
        ['Medical', 'Dental', 'Vision', '401k Match', 'Remote Work'],
        ['Health Coverage', 'Life Insurance', 'Stock Options', 'Learning Budget'],
        ['Full Benefits', 'Equity', 'Unlimited PTO', 'Home Office Stipend']
      ]),
      requirements: [
        `${random(['Bachelor\'s', 'Master\'s'])} degree in ${random(['Computer Science', 'Engineering', 'related field'])} or equivalent experience`,
        `${random(['Strong', 'Excellent', 'Proven'])} experience with ${random(['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'AWS'])}`,
        `${random(['Experience', 'Proficiency'])} in ${random(['agile methodologies', 'CI/CD', 'microservices', 'cloud platforms'])}`,
        `${random(['Strong', 'Excellent'])} ${random(['communication', 'problem-solving', 'analytical'])} skills`,
        `Ability to work ${random(['independently', 'in a team environment', 'in a fast-paced environment'])}`
      ],
      responsibilities: [
        `${random(['Design', 'Develop', 'Build'])} and ${random(['maintain', 'optimize', 'enhance'])} ${random(['scalable applications', 'robust systems', 'user interfaces'])}`,
        `${random(['Collaborate', 'Work closely'])} with ${random(['cross-functional teams', 'product managers', 'designers', 'stakeholders'])}`,
        `${random(['Participate in', 'Lead', 'Contribute to'])} ${random(['code reviews', 'technical discussions', 'architecture decisions'])}`,
        `${random(['Mentor', 'Guide', 'Support'])} ${random(['junior developers', 'team members', 'new hires'])}`,
        `${random(['Stay current', 'Keep up-to-date'])} with ${random(['industry trends', 'best practices', 'emerging technologies'])}`
      ],
      workType: random(['Full-time', 'Full-time', 'Full-time', 'Contract', 'Part-time']), // 60% full-time
      autoArchiveDate: hasAutoArchive ? new Date(Date.now() + autoArchiveHours * 60 * 60 * 1000).toISOString() : null,
      autoArchiveHours: autoArchiveHours,
      order: i,
      createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  })

  console.log('📝 Creating jobs...');
  try {
    await db.jobs.bulkAdd(jobs);
    console.log(`✅ Created ${jobs.length} jobs successfully`);
  } catch (error) {
    console.error('❌ Error creating jobs:', error);
    throw error;
  }

  // Create exactly 1000 candidates randomly assigned to jobs and stages
  const candidates = Array.from({ length: 1000 }).map((_, i) => ({
    name: `${random(['John', 'Jane', 'Alex', 'Sarah', 'Michael', 'Emily', 'David', 'Lisa', 'Chris', 'Anna'])} ${random(['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'])}`,
    email: `candidate${i + 1}@${random(['gmail.com', 'yahoo.com', 'outlook.com', 'company.com', 'tech.io'])}`,
    phone: `+1-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
    stage: random(stages),
    jobId: Math.floor(Math.random() * 25) + 1, // Randomly assign to one of 25 jobs
    experience: Math.floor(Math.random() * 15) + 1, // 1-15 years experience
    skills: Array.from(new Set([random(tagsPool), random(tagsPool), random(tagsPool)])),
    appliedAt: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString(), // Applied within last 60 days
    notes: Math.random() < 0.3 ? `${random(['Strong', 'Good', 'Excellent', 'Outstanding'])} candidate with ${random(['great', 'solid', 'impressive'])} background.` : ''
  }))

  console.log('📝 Creating candidates...');
  try {
    await db.candidates.bulkAdd(candidates);
    console.log(`✅ Created ${candidates.length} candidates successfully`);
  } catch (error) {
    console.error('❌ Error creating candidates:', error);
    throw error;
  }

  // Create sample applications linking candidates to jobs
  const applications = []
  for (let i = 0; i < 200; i++) {
    const candidateId = Math.floor(Math.random() * 1000) + 1
    const jobId = Math.floor(Math.random() * 25) + 1

    // Avoid duplicate applications
    const existingApp = applications.find(app => app.candidateId === candidateId && app.jobId === jobId)
    if (!existingApp) {
      applications.push({
        candidateId,
        jobId,
        status: random(['applied', 'reviewing', 'interview', 'rejected', 'hired']),
        appliedAt: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
      })
    }
  }

  console.log('📝 Creating applications...');
  try {
    await db.applications.bulkAdd(applications);
    console.log(`✅ Created ${applications.length} applications successfully`);
  } catch (error) {
    console.error('❌ Error creating applications:', error);
    throw error;
  }



  // Create 4 comprehensive assessments with 15+ MCQ questions each and 3+ rounds
  const assessmentTemplates = [
    {
      jobId: 1,
      title: 'Senior Frontend Engineer Assessment',
      description: 'Comprehensive 3-round assessment covering technical skills, problem-solving, and cultural fit for Senior Frontend Engineer position.',
      timeLimit: 90,
      sections: [
        {
          id: 1,
          title: 'Round 1: Technical Foundation',
          description: 'Core frontend technologies and best practices',
          questions: frontendQuestions.round1
        },
        {
          id: 2,
          title: 'Round 2: Advanced Frontend Concepts',
          description: 'Advanced concepts and system design thinking',
          questions: frontendQuestions.round2
        },
        {
          id: 3,
          title: 'Round 3: Best Practices & Tools',
          description: 'Development best practices and modern tooling',
          questions: frontendQuestions.round3
        }
      ]
    },
    {
      jobId: 2,
      title: 'Backend Developer Assessment',
      description: 'Multi-round technical assessment for Backend Developer position covering system design, databases, and API development.',
      timeLimit: 75,
      sections: [
        {
          id: 1,
          title: 'Round 1: Core Backend Technologies',
          description: 'Fundamental backend development skills and technologies',
          questions: backendQuestions.round1
        },
        {
          id: 2,
          title: 'Round 2: Database & API Design',
          description: 'Database management and API development',
          questions: backendQuestions.round2
        },
        {
          id: 3,
          title: 'Round 3: Security & Performance',
          description: 'Security practices and performance optimization',
          questions: backendQuestions.round3
        }
      ]
    },
    {
      jobId: 3,
      title: 'Full Stack Engineer Assessment',
      description: 'Comprehensive assessment covering both frontend and backend skills, plus system integration and DevOps knowledge.',
      timeLimit: 120,
      sections: [
        {
          id: 1,
          title: 'Round 1: Full Stack Fundamentals',
          description: 'Core technologies across the entire stack',
          questions: fullstackQuestions.round1
        },
        {
          id: 2,
          title: 'Round 2: System Integration & Architecture',
          description: 'End-to-end system design and integration challenges',
          questions: fullstackQuestions.round2
        },
        {
          id: 3,
          title: 'Round 3: DevOps & Professional Skills',
          description: 'Deployment, monitoring, and team collaboration',
          questions: fullstackQuestions.round3
        }
      ]
    },
    {
      jobId: 4,
      title: 'DevOps Engineer Assessment',
      description: 'Comprehensive DevOps assessment covering infrastructure, automation, monitoring, and cloud technologies across multiple rounds.',
      timeLimit: 90,
      sections: [
        {
          id: 1,
          title: 'Round 1: Infrastructure & Cloud Fundamentals',
          description: 'Core DevOps tools and cloud platform knowledge',
          questions: devopsQuestions.round1
        },
        {
          id: 2,
          title: 'Round 2: Automation & System Design',
          description: 'Advanced DevOps practices and system architecture',
          questions: devopsQuestions.round2
        },
        {
          id: 3,
          title: 'Round 3: Security & Operational Excellence',
          description: 'Security practices, incident response, and team collaboration',
          questions: devopsQuestions.round3
        }
      ]
    }
  ]

  // Create the 4 comprehensive assessments
  console.log('📝 Creating comprehensive assessments...');
  for (const template of assessmentTemplates) {
    const assessmentId = await db.assessments.add({
      ...template,
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      isActive: true
    });
    console.log(`✅ Created assessment: ${template.title} (ID: ${assessmentId}, Job ID: ${template.jobId})`);
  }

  console.log('✅ Seed data created:', {
    jobs: jobs.length,
    candidates: candidates.length,
    applications: applications.length,
    assessments: 4,
    activeJobs: jobs.filter(j => j.status === 'active').length,
    archivedJobs: jobs.filter(j => j.status === 'archived').length
  })
}
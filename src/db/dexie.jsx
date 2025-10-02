import Dexie from 'dexie'

export const db = new Dexie('talentflow_db')

db.version(4).stores({
  jobs: '++id,slug,title,status,order',
  candidates: '++id,name,email,stage,jobId,[email+jobId]',
  assessments: '++id,jobId',
  applications: '++id,jobId,candidateId,[jobId+candidateId],status'
})

export async function ensureSeed(seedFn, retries = 3, forceReset = false) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`🔍 Ensuring seed data (attempt ${attempt}/${retries})...`);
      
      // Ensure database is open
      if (!db.isOpen()) {
        await db.open();
        console.log('📂 Database opened');
      }
      
      // Check if data already exists
      const jobCount = await db.jobs.count();
      const assessmentCount = await db.assessments.count();
      console.log('📊 Current data count:', { jobs: jobCount, assessments: assessmentCount });
      
      // Force reset for development or if no data exists
      if (forceReset || jobCount === 0 || assessmentCount < 4) {
        console.log('🔄 Clearing existing data to create fresh seed data...');
        await db.transaction('rw', [db.jobs, db.candidates, db.assessments, db.applications], async () => {
          await db.jobs.clear();
          await db.candidates.clear();
          await db.assessments.clear();
          await db.applications.clear();
        });
        
        console.log('🌱 Creating fresh seed data...');
        await seedFn(db);
        console.log('✅ Seed data creation completed');
        
        // Verify seed data was created
        const newJobCount = await db.jobs.count();
        const newCandidateCount = await db.candidates.count();
        const newAssessmentCount = await db.assessments.count();
        
        console.log('📈 Fresh seed data created:', {
          jobs: newJobCount,
          candidates: newCandidateCount,
          assessments: newAssessmentCount
        });
        
        if (newJobCount === 0) {
          throw new Error('Seed data creation failed - no jobs created');
        }
        
        return true;
      } else {
        console.log('✅ Seed data already exists and is complete, skipping creation');
        return true;
      }
    } catch (error) {
      console.error(`❌ Error in ensureSeed (attempt ${attempt}):`, error);
      
      if (attempt === retries) {
        console.error('💥 All seed attempts failed');
        throw error;
      } else {
        console.log(`🔄 Retrying in ${attempt * 1000}ms...`);
        await new Promise(resolve => setTimeout(resolve, attempt * 1000));
      }
    }
  }
}

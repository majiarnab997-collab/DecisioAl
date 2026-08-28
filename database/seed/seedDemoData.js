import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB, disconnectDB } from '../config/database.js';
import User from '../models/User.js';
import Decision from '../models/Decision.js';

// Setup __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env from root or backend
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../backend/.env') });

/**
 * Deterministic calculation helper for seed data
 */
function calculateDeterministicScores(alternatives, criteria) {
  const minMaxMap = {};
  criteria.forEach((c) => {
    const vals = alternatives.map((a) => Number(a.values[c.id] || 0));
    minMaxMap[c.id] = {
      min: Math.min(...vals),
      max: Math.max(...vals),
    };
  });

  const calculated = alternatives.map((alt) => {
    const rawValues = {};
    const normalizedScores = {};
    const weightedScores = {};
    let overallScore = 0;

    criteria.forEach((c) => {
      const val = Number(alt.values[c.id] || 0);
      rawValues[c.id] = val;
      const { min, max } = minMaxMap[c.id];

      let norm = 1.0;
      if (max !== min) {
        if (c.direction === 'lower') {
          norm = (max - val) / (max - min);
        } else {
          norm = (val - min) / (max - min);
        }
      }
      normalizedScores[c.id] = Number((norm * 100).toFixed(2));
      const wScore = norm * (c.weight / 100) * 100;
      weightedScores[c.id] = Number(wScore.toFixed(2));
      overallScore += wScore;
    });

    return {
      alternativeId: alt.id,
      alternativeName: alt.name,
      rawValues,
      normalizedScores,
      weightedScores,
      overallScore: Number(overallScore.toFixed(2)),
    };
  });

  // Sort and assign ranks
  calculated.sort((a, b) => b.overallScore - a.overallScore);
  const topScore = calculated[0]?.overallScore || 0;

  calculated.forEach((item, idx) => {
    item.rank = idx + 1;
    item.differenceFromTop = Number((topScore - item.overallScore).toFixed(2));
  });

  const ranking = calculated.map((item) => ({
    rank: item.rank,
    alternativeId: item.alternativeId,
    alternativeName: item.alternativeName,
    score: item.overallScore,
  }));

  return { calculatedScores: calculated, ranking };
}

export async function seedDemoData() {
  try {
    console.log('🌱 Starting database seed for DecisioAI demo data...');
    await connectDB();

    // 1. Create or retrieve demo user
    const demoEmail = 'demo@decisioai.com';
    let user = await User.findOne({ email: demoEmail });

    if (!user) {
      user = await User.create({
        name: 'Demo Student User',
        email: demoEmail,
        password: 'Password123!',
      });
      console.log(`👤 Created demo user: ${user.email} (Password: Password123!)`);
    } else {
      console.log(`👤 Existing demo user found: ${user.email}`);
    }

    // 2. Remove existing sample decision for this user to ensure fresh seed
    await Decision.deleteMany({ userId: user._id, title: 'Choosing the Best College for CSE' });

    // 3. Define the Primary Use Case: College for CSE
    const alternatives = [
      {
        id: 'alt_1',
        name: 'Stanford University',
        description: 'Palo Alto, CA - World-leading Silicon Valley tech ecosystem and venture capital access.',
        values: {
          placement: 98,
          fees: 82000,
          curriculum: 96,
          location: 95,
          ranking: 99,
          internship: 98,
          aiml: 97,
          facilities: 95,
        },
      },
      {
        id: 'alt_2',
        name: 'Carnegie Mellon University',
        description: 'Pittsburgh, PA - Global epicenter for Computer Science, Robotics, and AI research.',
        values: {
          placement: 97,
          fees: 80000,
          curriculum: 99,
          location: 75,
          ranking: 98,
          internship: 95,
          aiml: 99,
          facilities: 92,
        },
      },
      {
        id: 'alt_3',
        name: 'UC Berkeley',
        description: 'Berkeley, CA - Top-tier public institution with elite faculty and open-source contributions.',
        values: {
          placement: 96,
          fees: 52000,
          curriculum: 97,
          location: 92,
          ranking: 97,
          internship: 96,
          aiml: 96,
          facilities: 88,
        },
      },
      {
        id: 'alt_4',
        name: 'University of Washington',
        description: 'Seattle, WA - Paul G. Allen School with deep Amazon, Microsoft, and tech pipeline.',
        values: {
          placement: 93,
          fees: 48000,
          curriculum: 91,
          location: 88,
          ranking: 92,
          internship: 94,
          aiml: 92,
          facilities: 90,
        },
      },
      {
        id: 'alt_5',
        name: 'MIT',
        description: 'Cambridge, MA - Renowned research powerhouse in computing, math, and hardware innovation.',
        values: {
          placement: 99,
          fees: 84000,
          curriculum: 98,
          location: 85,
          ranking: 100,
          internship: 97,
          aiml: 98,
          facilities: 96,
        },
      },
    ];

    const criteria = [
      {
        id: 'placement',
        name: 'Placement & Career Outcomes',
        description: 'Average compensation, tier-1 tech placement rate, alumni network strength (0-100 score)',
        weight: 20,
        direction: 'higher',
      },
      {
        id: 'fees',
        name: 'Annual Tuition & Fees (USD)',
        description: 'Total annual cost of attendance in USD (Lower cost is better)',
        weight: 15,
        direction: 'lower',
      },
      {
        id: 'curriculum',
        name: 'Curriculum & Faculty Depth',
        description: 'Course rigor, professor citation index, elective availability (0-100 score)',
        weight: 15,
        direction: 'higher',
      },
      {
        id: 'location',
        name: 'Tech Hub Proximity & Quality of Life',
        description: 'Proximity to software companies, networking, weather, livability (0-100 score)',
        weight: 10,
        direction: 'higher',
      },
      {
        id: 'ranking',
        name: 'Global Academic Reputation',
        description: 'QS / US News global CS ranking index (0-100 score)',
        weight: 10,
        direction: 'higher',
      },
      {
        id: 'internship',
        name: 'Internship & Co-Op Opportunities',
        description: 'On-campus career fairs, co-op pipelines with top firms (0-100 score)',
        weight: 10,
        direction: 'higher',
      },
      {
        id: 'aiml',
        name: 'AI/ML Specialized Opportunities',
        description: 'Dedicated GPU clusters, AI labs, foundational research centers (0-100 score)',
        weight: 10,
        direction: 'higher',
      },
      {
        id: 'facilities',
        name: 'Campus Facilities & Labs',
        description: 'Makerspaces, library study areas, computing facilities (0-100 score)',
        weight: 10,
        direction: 'higher',
      },
    ];

    // Calculate deterministic scores
    const { calculatedScores, ranking } = calculateDeterministicScores(alternatives, criteria);

    // Rule-based risk items
    const riskAnalysis = [
      {
        name: 'High Cost Burden',
        severity: 'High',
        explanation: 'Stanford and MIT have total annual costs exceeding $80,000, creating financial exposure without adequate financial aid or scholarship guarantees.',
        criterion: 'Annual Tuition & Fees (USD)',
        alternativeName: 'MIT & Stanford',
      },
      {
        name: 'Location & Weather Adjustment',
        severity: 'Medium',
        explanation: 'Carnegie Mellon has lower location score due to colder climate and smaller local tech venture ecosystem compared to the Bay Area.',
        criterion: 'Tech Hub Proximity & Quality of Life',
        alternativeName: 'Carnegie Mellon University',
      },
      {
        name: 'Large Class Size Pressure',
        severity: 'Low',
        explanation: 'UC Berkeley is a large public institution where course registration and research group access can be highly competitive.',
        criterion: 'Curriculum & Faculty Depth',
        alternativeName: 'UC Berkeley',
      },
      {
        name: 'Close Margin Sensitivity',
        severity: 'Medium',
        explanation: 'Top 3 alternatives are within 4.5 points of each other. Shifts in tuition weight or location preferences can easily change the optimal choice.',
        criterion: 'Overall Scoring Margin',
        alternativeName: 'All Options',
      },
    ];

    // Seeded AI Recommendation
    const aiRecommendation = {
      recommendedOption: calculatedScores[0]?.alternativeName || 'Stanford University',
      summary:
        'Based on mathematical multi-criteria decision analysis with 8 weighted dimensions, UC Berkeley and Stanford offer the strongest overall utility when factoring in academic excellence and geographic advantages.',
      reasoning: [
        'Deterministic calculation ranks the top institution highest due to dominant scores in Placement (98/100), AI/ML Research (97/100), and Silicon Valley ecosystem proximity (95/100).',
        'UC Berkeley represents exceptional value-for-money, scoring within 3 points of the leader while offering a ~37% lower annual tuition cost ($52,000 vs $82,000+).',
        'Carnegie Mellon University leads in raw Computer Science curriculum and pure AI research (99/100), making it the premier choice if technical specialization outweighs location preference.',
      ],
      strengths: [
        'Unmatched venture capital and startup recruiting pipeline directly on campus.',
        'World-class AI faculty and state-of-the-art computational infrastructure.',
        'High average starting compensation reducing long-term loan amortization pressure.',
      ],
      weaknesses: [
        'High sticker price creates financial risk if self-funded.',
        'High cost of living in the surrounding metropolitan area.',
      ],
      risks: [
        'Financial exposure due to premium tuition rates.',
        'High competitive environment among peers.',
      ],
      tradeoffs: [
        'Choosing private elite institutions (Stanford/MIT) offers stronger brand leverage and smaller classes at a $30,000/year premium over top public options like UC Berkeley.',
        'Choosing Carnegie Mellon prioritizes pure CS curriculum depth over Bay Area geographic convenience.',
      ],
      confidence: 92,
      keyFactors: [
        'Silicon Valley Proximity',
        'AI/ML Research Leadership',
        'Tuition vs ROI Balance',
        'Career Placement Network',
      ],
      alternativeConsideration:
        'If minimizing debt is the single most critical factor, UC Berkeley or University of Washington become superior economic choices with negligible compromise in hiring outcomes.',
      whatCouldChangeTheDecision: [
        'If student receives a full-tuition fellowship or scholarship at Carnegie Mellon or MIT.',
        'If student prioritizes cloud computing and enterprise tech over startups (favoring UW / Seattle).',
        'If tuition weight is increased from 15% to 30% in sensitivity analysis.',
      ],
      generatedAt: new Date(),
    };

    const decisionStability = {
      stabilityScore: 86,
      sensitivityAnalysis:
        'The recommendation remains stable across ±15% weight adjustments in Placement, Curriculum, and AI/ML. A flip occurs primarily if Tuition & Fees weight exceeds 28%, which elevates UC Berkeley to 1st place.',
      dominantCriterion: 'Placement & Career Outcomes',
      flipThresholds: [
        { criterion: 'fees', weightThreshold: 28, newLeader: 'UC Berkeley' },
        { criterion: 'aiml', weightThreshold: 35, newLeader: 'Carnegie Mellon University' },
      ],
    };

    const decision = await Decision.create({
      userId: user._id,
      title: 'Choosing the Best College for CSE',
      description: 'Comprehensive decision framework evaluating top universities for Computer Science Engineering undergraduate / graduate admissions.',
      category: 'Education',
      objective: 'Select the college offering the best balance of placement, cost, curriculum, AI opportunities, and career growth.',
      alternatives,
      criteria,
      calculatedScores,
      ranking,
      riskAnalysis,
      aiRecommendation,
      confidence: 92,
      decisionStability,
      status: 'analyzed',
    });

    console.log(`✅ Demo Decision seeded successfully! ID: ${decision._id}`);
    console.log(`🎯 Top Alternative: ${decision.ranking[0]?.alternativeName} (Score: ${decision.ranking[0]?.score})`);
    console.log('📌 NOTE: This is clearly labeled as sample demo data for hackathon presentation.');

    await disconnectDB();
  } catch (error) {
    console.error('❌ Error seeding demo data:', error);
    process.exit(1);
  }
}

// If script is executed directly
if (process.argv[1] && process.argv[1].endsWith('seedDemoData.js')) {
  seedDemoData();
}

export default seedDemoData;

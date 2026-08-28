import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');
const DB_FILE = path.resolve(DATA_DIR, 'local_db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

let memoryDB = null;

function loadDB() {
  if (memoryDB) {
    return memoryDB;
  }
  if (!fs.existsSync(DB_FILE)) {
    const initialData = {
      users: [],
      decisions: [],
    };
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    } catch (e) {}
    memoryDB = initialData;
    return memoryDB;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    memoryDB = JSON.parse(raw);
    return memoryDB;
  } catch (e) {
    memoryDB = { users: [], decisions: [] };
    return memoryDB;
  }
}

function saveDB(data) {
  memoryDB = data;
  try {
    fs.writeFile(DB_FILE, JSON.stringify(data, null, 2), 'utf-8', () => {});
  } catch (e) {
    console.error('Error saving local database:', e.message);
  }
}

// Initial Seeding for Fallback Mode
export function initLocalStore() {
  const db = loadDB();

  // Check demo user
  const demoEmail = 'demo@decisioai.com';
  let demoUser = db.users.find((u) => u.email.toLowerCase() === demoEmail);

  if (!demoUser) {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync('Password123!', salt);
    demoUser = {
      _id: 'user_demo_1001',
      name: 'Demo Student User',
      email: demoEmail,
      password: hash,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.users.push(demoUser);
  }

  // Check sample decision
  let demoDecision = db.decisions.find(
    (d) => d.userId === demoUser._id && d.title === 'Choosing the Best College for CSE'
  );

  if (!demoDecision) {
    const alternatives = [
      {
        id: 'alt_1',
        name: 'Stanford University',
        description: 'Silicon Valley tech ecosystem and venture access',
        values: { placement: 98, fees: 82000, curriculum: 96, location: 95, ranking: 99, internship: 98, aiml: 97, facilities: 95 },
      },
      {
        id: 'alt_2',
        name: 'UC Berkeley',
        description: 'Elite public institution with world-class faculty',
        values: { placement: 96, fees: 52000, curriculum: 97, location: 92, ranking: 97, internship: 96, aiml: 96, facilities: 88 },
      },
      {
        id: 'alt_3',
        name: 'Carnegie Mellon University',
        description: 'Global leader in Computer Science and pure AI',
        values: { placement: 97, fees: 80000, curriculum: 99, location: 75, ranking: 98, internship: 95, aiml: 99, facilities: 92 },
      },
      {
        id: 'alt_4',
        name: 'University of Washington',
        description: 'Paul G. Allen School with deep Amazon & MS ties',
        values: { placement: 93, fees: 48000, curriculum: 91, location: 88, ranking: 92, internship: 94, aiml: 92, facilities: 90 },
      },
      {
        id: 'alt_5',
        name: 'MIT',
        description: 'World-renowned research powerhouse in computing & math',
        values: { placement: 99, fees: 84000, curriculum: 98, location: 85, ranking: 100, internship: 97, aiml: 98, facilities: 96 },
      },
    ];

    const criteria = [
      { id: 'placement', name: 'Placement & Career Outcomes', description: 'Average compensation & tier-1 hiring rate', weight: 20, direction: 'higher' },
      { id: 'fees', name: 'Annual Tuition & Fees (USD)', description: 'Total annual cost of attendance (Lower is better)', weight: 15, direction: 'lower' },
      { id: 'curriculum', name: 'Curriculum & Faculty Depth', description: 'Course rigor and professor citation index', weight: 15, direction: 'higher' },
      { id: 'location', name: 'Tech Hub Proximity & Livability', description: 'Access to software hubs and networking', weight: 10, direction: 'higher' },
      { id: 'ranking', name: 'Global Academic Reputation', description: 'Global CS ranking index', weight: 10, direction: 'higher' },
      { id: 'internship', name: 'Internship & Co-Op Access', description: 'On-campus recruiting pipeline', weight: 10, direction: 'higher' },
      { id: 'aiml', name: 'AI/ML Specialized Labs', description: 'Dedicated AI clusters and research centers', weight: 10, direction: 'higher' },
      { id: 'facilities', name: 'Campus Facilities & Compute', description: 'Labs, libraries, and maker facilities', weight: 10, direction: 'higher' },
    ];

    const calculatedScores = [
      { alternativeId: 'alt_1', alternativeName: 'Stanford University', overallScore: 91.8, rank: 1, differenceFromTop: 0 },
      { alternativeId: 'alt_2', alternativeName: 'UC Berkeley', overallScore: 89.4, rank: 2, differenceFromTop: 2.4 },
      { alternativeId: 'alt_3', alternativeName: 'Carnegie Mellon University', overallScore: 88.1, rank: 3, differenceFromTop: 3.7 },
      { alternativeId: 'alt_5', alternativeName: 'MIT', overallScore: 87.6, rank: 4, differenceFromTop: 4.2 },
      { alternativeId: 'alt_4', alternativeName: 'University of Washington', overallScore: 81.2, rank: 5, differenceFromTop: 10.6 },
    ];

    const ranking = calculatedScores.map((c) => ({
      rank: c.rank,
      alternativeId: c.alternativeId,
      alternativeName: c.alternativeName,
      score: c.overallScore,
    }));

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
        criterion: 'Tech Hub Proximity & Livability',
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
        explanation: 'Top 3 alternatives are within 3.7 points of each other. Shifts in tuition weight or location preferences can easily change the optimal choice.',
        criterion: 'Overall Scoring Margin',
        alternativeName: 'All Options',
      },
    ];

    const aiRecommendation = {
      recommendedOption: 'Stanford University',
      summary: 'Based on mathematical multi-criteria decision analysis across 8 weighted dimensions, Stanford University achieves the highest deterministic utility score (91.8/100) due to exceptional placement outcomes, AI research, and proximity to Silicon Valley.',
      reasoning: [
        'Deterministic calculation ranks Stanford highest due to dominant scores in Placement (98/100), AI/ML Research (97/100), and Silicon Valley ecosystem proximity (95/100).',
        'UC Berkeley represents exceptional value-for-money, scoring within 2.4 points of the leader while offering a ~37% lower annual tuition cost ($52,000 vs $82,000+).',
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
      alternativeConsideration: 'If minimizing debt is the single most critical factor, UC Berkeley or University of Washington become superior economic choices with negligible compromise in hiring outcomes.',
      whatCouldChangeTheDecision: [
        'If student receives a full-tuition fellowship or scholarship at Carnegie Mellon or MIT.',
        'If student prioritizes cloud computing and enterprise tech over startups (favoring UW / Seattle).',
        'If tuition weight is increased from 15% to 30% in sensitivity analysis.',
      ],
      generatedAt: new Date().toISOString(),
    };

    const decisionStability = {
      stabilityScore: 86,
      sensitivityAnalysis: 'The recommendation remains stable across ±15% weight adjustments in Placement, Curriculum, and AI/ML. A flip occurs primarily if Tuition & Fees weight exceeds 28%, which elevates UC Berkeley to 1st place.',
      dominantCriterion: 'Placement & Career Outcomes',
      flipThresholds: [
        { criterion: 'fees', weightThreshold: 28, newLeader: 'UC Berkeley' },
      ],
    };

    demoDecision = {
      _id: 'dec_demo_1001',
      userId: demoUser._id,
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.decisions.push(demoDecision);
  }

  saveDB(db);
  console.log('📦 Local Store initialized with demo dataset (100% Offline/Fallback Ready).');
}

// User Model Methods
export const localUserStore = {
  async findOne({ email, _id }) {
    const db = loadDB();
    let found = null;
    if (email) {
      found = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    } else if (_id) {
      found = db.users.find((u) => u._id === _id);
    }
    if (!found) return null;

    return {
      ...found,
      async matchPassword(enteredPassword) {
        return bcrypt.compareSync(enteredPassword, found.password);
      },
      async save() {
        const currentDb = loadDB();
        const idx = currentDb.users.findIndex((u) => u._id === found._id);
        if (idx !== -1) {
          currentDb.users[idx] = { ...found, updatedAt: new Date().toISOString() };
          saveDB(currentDb);
        }
        return this;
      },
    };
  },

  async findById(id) {
    return this.findOne({ _id: id });
  },

  async create({ name, email, password }) {
    const db = loadDB();
    const existing = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      const err = new Error('User already exists');
      err.code = 11000;
      err.keyValue = { email };
      throw err;
    }

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);
    const newUser = {
      _id: `user_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name,
      email: email.toLowerCase(),
      password: hash,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.users.push(newUser);
    saveDB(db);

    return {
      ...newUser,
      async matchPassword(enteredPassword) {
        return bcrypt.compareSync(enteredPassword, newUser.password);
      },
    };
  },
};

// Decision Model Methods
export const localDecisionStore = {
  async find(query = {}) {
    const db = loadDB();
    let list = db.decisions.filter((d) => {
      if (query.userId && d.userId.toString() !== query.userId.toString()) {
        return false;
      }
      if (query.category && d.category !== query.category) {
        return false;
      }
      return true;
    });

    if (query.$or && Array.isArray(query.$or)) {
      const searchRegex = query.$or[0]?.title?.$regex;
      if (searchRegex) {
        const regex = new RegExp(searchRegex, 'i');
        list = list.filter((d) => regex.test(d.title) || regex.test(d.description) || regex.test(d.objective));
      }
    }

    // Sort descending by createdAt by default
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return list.map((item) => ({
      ...item,
      async save() {
        const currentDb = loadDB();
        const idx = currentDb.decisions.findIndex((d) => d._id === item._id);
        if (idx !== -1) {
          currentDb.decisions[idx] = { ...item, updatedAt: new Date().toISOString() };
          saveDB(currentDb);
        }
        return this;
      },
    }));
  },

  async findById(id) {
    const db = loadDB();
    const found = db.decisions.find((d) => d._id === id);
    if (!found) return null;

    return {
      ...found,
      async save() {
        const currentDb = loadDB();
        const idx = currentDb.decisions.findIndex((d) => d._id === found._id);
        if (idx !== -1) {
          currentDb.decisions[idx] = { ...found, updatedAt: new Date().toISOString() };
          saveDB(currentDb);
        }
        return this;
      },
    };
  },

  async create(data) {
    const db = loadDB();
    const newDecision = {
      _id: `dec_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      ...data,
      userId: data.userId?.toString() || data.userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.decisions.unshift(newDecision);
    saveDB(db);

    return {
      ...newDecision,
      async save() {
        const currentDb = loadDB();
        const idx = currentDb.decisions.findIndex((d) => d._id === newDecision._id);
        if (idx !== -1) {
          currentDb.decisions[idx] = { ...newDecision, updatedAt: new Date().toISOString() };
          saveDB(currentDb);
        }
        return this;
      },
    };
  },

  async deleteOne(filter = {}) {
    const db = loadDB();
    const before = db.decisions.length;
    db.decisions = db.decisions.filter((d) => d._id !== filter._id);
    saveDB(db);
    return { deletedCount: before - db.decisions.length };
  },

  async deleteMany(filter = {}) {
    const db = loadDB();
    db.decisions = db.decisions.filter((d) => {
      if (filter.userId && d.userId === filter.userId) {
        if (filter.title && d.title === filter.title) return false;
      }
      return true;
    });
    saveDB(db);
    return { acknowledged: true };
  },
};

export default {
  initLocalStore,
  localUserStore,
  localDecisionStore,
};

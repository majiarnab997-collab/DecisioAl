import { Schema } from 'mongoose';

const alternativeSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    values: { type: Map, of: Number, default: {} },
  },
  { _id: false }
);

const criterionSchema = new Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    weight: { type: Number, required: true, min: 0, max: 100 },
    direction: {
      type: String,
      enum: ['higher', 'lower'],
      default: 'higher',
    },
  },
  { _id: false }
);

const calculatedScoreSchema = new Schema(
  {
    alternativeId: { type: String, required: true },
    alternativeName: { type: String, required: true },
    rawValues: { type: Schema.Types.Mixed, default: {} },
    normalizedScores: { type: Schema.Types.Mixed, default: {} },
    weightedScores: { type: Schema.Types.Mixed, default: {} },
    overallScore: { type: Number, required: true },
    rank: { type: Number, required: true },
    differenceFromTop: { type: Number, default: 0 },
  },
  { _id: false }
);

const rankingSchema = new Schema(
  {
    rank: { type: Number, required: true },
    alternativeId: { type: String, required: true },
    alternativeName: { type: String, required: true },
    score: { type: Number, required: true },
  },
  { _id: false }
);

const riskItemSchema = new Schema(
  {
    name: { type: String, required: true },
    severity: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Low',
    },
    explanation: { type: String, required: true },
    criterion: { type: String, default: '' },
    alternativeId: { type: String, default: '' },
    alternativeName: { type: String, default: '' },
  },
  { _id: false }
);

const aiRecommendationSchema = new Schema(
  {
    recommendedOption: { type: String, default: '' },
    summary: { type: String, default: '' },
    reasoning: { type: [String], default: [] },
    strengths: { type: [String], default: [] },
    weaknesses: { type: [String], default: [] },
    risks: { type: [String], default: [] },
    tradeoffs: { type: [String], default: [] },
    confidence: { type: Number, default: 0 },
    keyFactors: { type: [String], default: [] },
    alternativeConsideration: { type: String, default: '' },
    whatCouldChangeTheDecision: { type: [String], default: [] },
    generatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const decisionStabilitySchema = new Schema(
  {
    stabilityScore: { type: Number, default: 0 },
    sensitivityAnalysis: { type: String, default: '' },
    dominantCriterion: { type: String, default: '' },
    flipThresholds: { type: Schema.Types.Mixed, default: [] },
  },
  { _id: false }
);

export const decisionSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Decision must belong to a user'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide a decision title'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please specify a category'],
      default: 'Education',
      trim: true,
    },
    objective: {
      type: String,
      required: [true, 'Please define a decision objective'],
      trim: true,
    },
    alternatives: {
      type: [alternativeSchema],
      validate: {
        validator: function (v) {
          return !v || v.length <= 10;
        },
        message: 'A maximum of 10 alternatives is supported',
      },
      default: [],
    },
    criteria: {
      type: [criterionSchema],
      default: [],
    },
    calculatedScores: {
      type: [calculatedScoreSchema],
      default: [],
    },
    ranking: {
      type: [rankingSchema],
      default: [],
    },
    riskAnalysis: {
      type: [riskItemSchema],
      default: [],
    },
    aiRecommendation: {
      type: aiRecommendationSchema,
      default: () => ({}),
    },
    confidence: {
      type: Number,
      default: 0,
    },
    tradeoffs: {
      type: [Schema.Types.Mixed],
      default: [],
    },
    decisionStability: {
      type: decisionStabilitySchema,
      default: () => ({}),
    },
    status: {
      type: String,
      enum: ['draft', 'calculated', 'analyzed'],
      default: 'draft',
    },
  },
  {
    timestamps: true,
  }
);

decisionSchema.index({ userId: 1, createdAt: -1 });
decisionSchema.index({ category: 1 });

export default decisionSchema;

import mongoose from 'mongoose';
import { decisionSchema } from '../schemas/decisionSchema.js';
import { localDecisionStore } from '../config/localStore.js';
import { supabase, isSupabaseConfigured } from '../config/supabaseClient.js';

const MongooseDecisionModel =
  mongoose.models.Decision || mongoose.model('Decision', decisionSchema);

// Helper to format Supabase decision record to application object
function formatSupabaseDecision(row) {
  if (!row) return null;
  const doc = {
    _id: row.id,
    id: row.id,
    userId: row.user_id,
    title: row.title,
    description: row.description || '',
    category: row.category || 'Education',
    objective: row.objective || '',
    alternatives: row.alternatives || [],
    criteria: row.criteria || [],
    calculatedScores: row.calculated_scores || [],
    ranking: row.ranking || [],
    riskAnalysis: row.risk_analysis || [],
    aiRecommendation: row.ai_recommendation || {},
    decisionStability: row.decision_stability || {},
    confidence: row.confidence || 85,
    status: row.status || 'calculated',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    async save() {
      if (isSupabaseConfigured()) {
        await supabase
          .from('decisions')
          .update({
            title: this.title,
            description: this.description,
            category: this.category,
            objective: this.objective,
            alternatives: this.alternatives,
            criteria: this.criteria,
            calculated_scores: this.calculatedScores,
            ranking: this.ranking,
            risk_analysis: this.riskAnalysis,
            ai_recommendation: this.aiRecommendation,
            decision_stability: this.decisionStability,
            confidence: this.confidence,
            status: this.status,
            updated_at: new Date().toISOString(),
          })
          .eq('id', this._id);
      }
      return this;
    },
  };
  return doc;
}

// Hybrid model proxy: uses Supabase if configured, Mongoose if connected, else fallback to localDecisionStore
export const Decision = {
  find(query = {}) {
    const promise = (async () => {
      // 1. Supabase Mode
      if (isSupabaseConfigured()) {
        try {
          let req = supabase.from('decisions').select('*');
          if (query.userId) {
            req = req.eq('user_id', query.userId.toString());
          }
          if (query.category && query.category !== 'All') {
            req = req.eq('category', query.category);
          }
          req = req.order('created_at', { ascending: false });

          const { data, error } = await req;
          if (error) throw error;
          return (data || []).map(formatSupabaseDecision);
        } catch (supErr) {
          console.warn('Supabase find fallback:', supErr.message);
        }
      }

      // 2. Mongoose Mode
      if (mongoose.connection.readyState === 1) {
        return MongooseDecisionModel.find(query).sort({ createdAt: -1 });
      }

      // 3. Local Fallback Mode
      return localDecisionStore.find(query);
    })();

    return {
      sort(sortOption) {
        return this;
      },
      select(fields) {
        return this;
      },
      limit(n) {
        return promise.then((res) => (Array.isArray(res) ? res.slice(0, n) : res));
      },
      then(resolve, reject) {
        return promise.then(resolve, reject);
      },
      catch(reject) {
        return promise.catch(reject);
      },
    };
  },

  findById(id) {
    const promise = (async () => {
      // 1. Supabase Mode
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from('decisions')
            .select('*')
            .eq('id', id)
            .maybeSingle();

          if (error) throw error;
          return formatSupabaseDecision(data);
        } catch (supErr) {
          console.warn('Supabase findById fallback:', supErr.message);
        }
      }

      // 2. Mongoose Mode
      if (mongoose.connection.readyState === 1) {
        return MongooseDecisionModel.findById(id);
      }

      // 3. Local Fallback Mode
      return localDecisionStore.findById(id);
    })();

    return {
      select(fields) {
        return this;
      },
      then(resolve, reject) {
        return promise.then(resolve, reject);
      },
      catch(reject) {
        return promise.catch(reject);
      },
    };
  },

  async create(data) {
    // 1. Supabase Mode
    if (isSupabaseConfigured()) {
      try {
        const newId = `dec_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        const payload = {
          id: newId,
          user_id: data.userId?.toString() || data.userId,
          title: data.title,
          description: data.description || '',
          category: data.category || 'Education',
          objective: data.objective || '',
          alternatives: data.alternatives || [],
          criteria: data.criteria || [],
          calculated_scores: data.calculatedScores || [],
          ranking: data.ranking || [],
          risk_analysis: data.riskAnalysis || [],
          ai_recommendation: data.aiRecommendation || {},
          decision_stability: data.decisionStability || {},
          confidence: data.confidence || 85,
          status: data.status || 'calculated',
        };

        const { data: created, error } = await supabase
          .from('decisions')
          .insert(payload)
          .select()
          .single();

        if (error) throw error;
        return formatSupabaseDecision(created);
      } catch (supErr) {
        console.warn('Supabase create fallback:', supErr.message);
      }
    }

    // 2. Mongoose Mode
    if (mongoose.connection.readyState === 1) {
      return MongooseDecisionModel.create(data);
    }

    // 3. Local Fallback Mode
    return localDecisionStore.create(data);
  },

  async deleteOne(filter = {}) {
    if (isSupabaseConfigured()) {
      try {
        const id = filter._id || filter.id;
        const { error } = await supabase.from('decisions').delete().eq('id', id);
        if (error) throw error;
        return { deletedCount: 1 };
      } catch (supErr) {
        console.warn('Supabase delete fallback:', supErr.message);
      }
    }

    if (mongoose.connection.readyState === 1) {
      return MongooseDecisionModel.deleteOne(filter);
    }
    return localDecisionStore.deleteOne(filter);
  },

  async deleteMany(filter = {}) {
    if (isSupabaseConfigured()) {
      try {
        if (filter.userId) {
          await supabase.from('decisions').delete().eq('user_id', filter.userId);
        }
        return { acknowledged: true };
      } catch (supErr) {
        console.warn('Supabase deleteMany fallback:', supErr.message);
      }
    }

    if (mongoose.connection.readyState === 1) {
      return MongooseDecisionModel.deleteMany(filter);
    }
    return localDecisionStore.deleteMany(filter);
  },
};

export default Decision;

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { userSchema } from '../schemas/userSchema.js';
import { localUserStore } from '../config/localStore.js';
import { supabase, isSupabaseConfigured } from '../config/supabaseClient.js';

// Encrypt password before saving in Mongoose
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const MongooseUserModel = mongoose.models.User || mongoose.model('User', userSchema);

// Hybrid model proxy: uses Supabase if configured, Mongoose if connected, else fallback to localUserStore
export const User = {
  findOne(query = {}) {
    const promise = (async () => {
      // 1. Supabase Mode
      if (isSupabaseConfigured()) {
        try {
          let req = supabase.from('users').select('*');
          if (query.email) {
            req = req.ilike('email', query.email.trim());
          } else if (query._id || query.id) {
            req = req.eq('id', query._id || query.id);
          }
          const { data, error } = await req.maybeSingle();
          if (error) throw error;
          if (!data) return null;

          return {
            _id: data.id,
            id: data.id,
            name: data.name,
            email: data.email,
            password: data.password,
            createdAt: data.created_at,
            updatedAt: data.updated_at,
            async matchPassword(enteredPassword) {
              return bcrypt.compare(enteredPassword, data.password);
            },
            async save() {
              return this;
            },
          };
        } catch (supErr) {
          console.warn('Supabase query fallback:', supErr.message);
        }
      }

      // 2. Mongoose Mode
      if (mongoose.connection.readyState === 1) {
        return MongooseUserModel.findOne(query);
      }

      // 3. Local Fallback Mode
      return localUserStore.findOne(query);
    })();

    return {
      select(fields) {
        return promise;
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
    return this.findOne({ _id: id });
  },

  async create(data) {
    // 1. Supabase Mode
    if (isSupabaseConfigured()) {
      try {
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(data.password, salt);
        const newId = `user_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

        const { data: created, error } = await supabase
          .from('users')
          .insert({
            id: newId,
            name: data.name,
            email: data.email.toLowerCase(),
            password: hash,
          })
          .select()
          .single();

        if (error) throw error;

        return {
          _id: created.id,
          id: created.id,
          name: created.name,
          email: created.email,
          createdAt: created.created_at,
          async matchPassword(enteredPassword) {
            return bcrypt.compare(enteredPassword, hash);
          },
        };
      } catch (supErr) {
        console.warn('Supabase insert error, delegating to fallback:', supErr.message);
      }
    }

    // 2. Mongoose Mode
    if (mongoose.connection.readyState === 1) {
      return MongooseUserModel.create(data);
    }

    // 3. Local Fallback Mode
    return localUserStore.create(data);
  },
};

export default User;

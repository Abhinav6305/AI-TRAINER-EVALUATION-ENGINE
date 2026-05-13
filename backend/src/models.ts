import mongoose, { Schema, Document, Model } from 'mongoose'
import { v4 as uuidv4 } from 'uuid'

export interface UserDocument extends Document {
  _id: string
  email: string
  passwordHash: string
  fullName: string
  role: 'admin' | 'manager' | 'trainer' | 'viewer'
  organization?: string
  createdAt: Date
  updatedAt: Date
}

const UserSchema = new Schema<UserDocument>({
  _id: { type: String, default: uuidv4 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  fullName: { type: String, required: true },
  role: { type: String, enum: ['admin', 'manager', 'trainer', 'viewer'], default: 'trainer' },
  organization: { type: String, default: 'Visionix' }
}, { timestamps: true })

export const UserModel: Model<UserDocument> = mongoose.models.User as Model<UserDocument> || mongoose.model<UserDocument>('User', UserSchema)

export interface TrainerDocument extends Document {
  _id: string
  user: string
  displayName: string
  specialization?: string
  avatarUrl?: string
  createdAt: Date
  updatedAt: Date
}

const TrainerSchema = new Schema<TrainerDocument>({
  _id: { type: String, default: uuidv4 },
  user: { type: String, ref: 'User', required: true },
  displayName: { type: String, required: true },
  specialization: { type: String, default: 'Trainer Evaluation' },
  avatarUrl: { type: String },
}, { timestamps: true })

export const TrainerModel: Model<TrainerDocument> = mongoose.models.Trainer as Model<TrainerDocument> || mongoose.model<TrainerDocument>('Trainer', TrainerSchema)

export interface SessionDocument extends Document {
  _id: string
  trainer: string
  title: string
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled'
  startedAt?: Date
  endedAt?: Date
  metadata?: Record<string, any>
  createdAt: Date
  updatedAt: Date
}

const SessionSchema = new Schema<SessionDocument>({
  _id: { type: String, default: uuidv4 },
  trainer: { type: String, ref: 'Trainer', required: true },
  title: { type: String, required: true, trim: true },
  status: { type: String, enum: ['scheduled', 'in-progress', 'completed', 'cancelled'], default: 'scheduled' },
  startedAt: { type: Date },
  endedAt: { type: Date },
  metadata: { type: Schema.Types.Mixed, default: {} }
}, { timestamps: true })

export const SessionModel: Model<SessionDocument> = mongoose.models.Session as Model<SessionDocument> || mongoose.model<SessionDocument>('Session', SessionSchema)

export interface TranscriptDocument extends Document {
  _id: string
  session: string
  speaker: 'trainer' | 'ai' | 'system'
  text: string
  confidence: number
  timestamp: number
  createdAt: Date
  updatedAt: Date
}

const TranscriptSchema = new Schema<TranscriptDocument>({
  _id: { type: String, default: uuidv4 },
  session: { type: String, ref: 'Session', required: true },
  speaker: { type: String, enum: ['trainer', 'ai', 'system'], default: 'trainer' },
  text: { type: String, required: true },
  confidence: { type: Number, default: 0.85 },
  timestamp: { type: Number, required: true }
}, { timestamps: true })

export const TranscriptModel: Model<TranscriptDocument> = mongoose.models.Transcript as Model<TranscriptDocument> || mongoose.model<TranscriptDocument>('Transcript', TranscriptSchema)

export interface MetricDocument extends Document {
  _id: string
  session: string
  confidence: number
  engagement: number
  clarity: number
  pace: number
  emotionalTone: 'positive' | 'neutral' | 'negative'
  timestamp: number
  createdAt: Date
  updatedAt: Date
}

const MetricSchema = new Schema<MetricDocument>({
  _id: { type: String, default: uuidv4 },
  session: { type: String, ref: 'Session', required: true },
  confidence: { type: Number, required: true },
  engagement: { type: Number, required: true },
  clarity: { type: Number, required: true },
  pace: { type: Number, required: true },
  emotionalTone: { type: String, enum: ['positive', 'neutral', 'negative'], required: true },
  timestamp: { type: Number, required: true }
}, { timestamps: true })

export const MetricModel: Model<MetricDocument> = mongoose.models.Metric as Model<MetricDocument> || mongoose.model<MetricDocument>('Metric', MetricSchema)

export interface InsightDocument extends Document {
  _id: string
  session: string
  type: 'ai_analysis' | 'periodic' | 'system' | 'final'
  message: string
  summary?: string
  confidence?: number
  sentiment?: 'positive' | 'neutral' | 'negative'
  timestamp: number
  createdAt: Date
  updatedAt: Date
}

const InsightSchema = new Schema<InsightDocument>({
  _id: { type: String, default: uuidv4 },
  session: { type: String, ref: 'Session', required: true },
  type: { type: String, enum: ['ai_analysis', 'periodic', 'system', 'final'], default: 'ai_analysis' },
  message: { type: String, required: true },
  summary: { type: String },
  confidence: { type: Number, default: 0 },
  sentiment: { type: String, enum: ['positive', 'neutral', 'negative'], default: 'neutral' },
  timestamp: { type: Number, required: true }
}, { timestamps: true })

export const InsightModel: Model<InsightDocument> = mongoose.models.Insight as Model<InsightDocument> || mongoose.model<InsightDocument>('Insight', InsightSchema)

export interface EvaluationDocument extends Document {
  _id: string
  session: string
  trainer: string
  overallScore: number
  clarityScore: number
  empathyScore: number
  confidenceScore: number
  engagementScore: number
  pacingScore: number
  recommendations: string[]
  strengths: string[]
  areasForImprovement: string[]
  createdAt: Date
  updatedAt: Date
}

const EvaluationSchema = new Schema<EvaluationDocument>({
  _id: { type: String, default: uuidv4 },
  session: { type: String, ref: 'Session', required: true },
  trainer: { type: String, ref: 'Trainer', required: true },
  overallScore: { type: Number, required: true },
  clarityScore: { type: Number, required: true },
  empathyScore: { type: Number, required: true },
  confidenceScore: { type: Number, required: true },
  engagementScore: { type: Number, required: true },
  pacingScore: { type: Number, required: true },
  recommendations: { type: [String], default: [] },
  strengths: { type: [String], default: [] },
  areasForImprovement: { type: [String], default: [] }
}, { timestamps: true })

export const EvaluationModel: Model<EvaluationDocument> = mongoose.models.Evaluation as Model<EvaluationDocument> || mongoose.model<EvaluationDocument>('Evaluation', EvaluationSchema)

export interface ReportDocument extends Document {
  _id: string
  evaluation: string
  format: 'json' | 'pdf' | 'csv'
  storageUrl: string
  sharedToken?: string
  createdAt: Date
  updatedAt: Date
}

const ReportSchema = new Schema<ReportDocument>({
  _id: { type: String, default: uuidv4 },
  evaluation: { type: String, ref: 'Evaluation', required: true },
  format: { type: String, enum: ['json', 'pdf', 'csv'], default: 'json' },
  storageUrl: { type: String, required: true },
  sharedToken: { type: String }
}, { timestamps: true })

export const ReportModel: Model<ReportDocument> = mongoose.models.Report as Model<ReportDocument> || mongoose.model<ReportDocument>('Report', ReportSchema)

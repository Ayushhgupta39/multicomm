import mongoose, { Schema, Document } from 'mongoose';

export interface IFormSubmission extends Document {
  name: string;
  company: string;
  gender: 'Male' | 'Female';
  age: number;
  email: string;
  contactNumber: string;
  query: string;
  disposition: 'Customer Support' | 'Consultant Support' | 'B2B Lead' | 'New Lead' | 'General Enquiry';
  createdAt: Date;
}

const FormSubmissionSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female']
  },
  age: {
    type: Number,
    required: true,
    min: 1,
    max: 150
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  contactNumber: {
    type: String,
    required: true,
    trim: true
  },
  query: {
    type: String,
    required: true,
    trim: true
  },
  disposition: {
    type: String,
    required: true,
    enum: ['Customer Support', 'Consultant Support', 'B2B Lead', 'New Lead', 'General Enquiry']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model<IFormSubmission>('FormSubmission', FormSubmissionSchema);

import nodemailer from 'nodemailer';

export const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD
    }
  });
};

export const dispositionEmailMap: Record<string, string | null> = {
  'Customer Support': 'ayan@multycomm.com',
  'Consultant Support': 'akash@multycomm.com',
  'B2B Lead': 'deepak@multycomm.com',
  'New Lead': 'aveek@multycomm.com',
  'General Enquiry': null
};

interface EmailData {
  name: string;
  company: string;
  gender: string;
  age: number;
  email: string;
  query: string;
}

export const getEmailTemplate = (data: EmailData): string => {
  return `
Greetings!

We have received an inquiry for the client detailed below. Please provide them with the necessary assistance.

Client/Caller Name: ${data.name}
Company: ${data.company}
Gender: ${data.gender}
Age: ${data.age}
Email: ${data.email}
Query: ${data.query}

Thank You!
  `.trim();
};

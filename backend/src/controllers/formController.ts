import { Request, Response } from 'express';
import FormSubmission from '../models/FormSubmission';
import { createTransporter, dispositionEmailMap, getEmailTemplate } from '../config/email';

export const submitForm = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, company, gender, age, email, contactNumber, query, disposition } = req.body;

    if (!name || !company || !gender || !age || !email || !contactNumber || !query || !disposition) {
      res.status(400).json({ error: 'All fields are required' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Invalid email format' });
      return;
    }

    if (age < 1 || age > 150) {
      res.status(400).json({ error: 'Age must be between 1 and 150' });
      return;
    }

    if (!['Male', 'Female'].includes(gender)) {
      res.status(400).json({ error: 'Gender must be Male or Female' });
      return;
    }

    const validDispositions = ['Customer Support', 'Consultant Support', 'B2B Lead', 'New Lead', 'General Enquiry'];
    if (!validDispositions.includes(disposition)) {
      res.status(400).json({ error: 'Invalid disposition value' });
      return;
    }

    const formSubmission = new FormSubmission({
      name,
      company,
      gender,
      age,
      email,
      contactNumber,
      query,
      disposition
    });

    await formSubmission.save();

    const recipientEmail = dispositionEmailMap[disposition];
    if (recipientEmail) {
      const transporter = createTransporter();
      const emailContent = getEmailTemplate({ name, company, gender, age, email, query });

      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: recipientEmail,
        subject: 'New Client Enquiry from MultyComm Form',
        text: emailContent
      });
    }

    res.status(201).json({
      message: 'Form submitted successfully',
      data: formSubmission
    });
  } catch (error) {
    console.error('Error submitting form:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

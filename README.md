# MultyComm Contact Form

A full-stack contact form application built with React, TypeScript, Express.js, MongoDB, and Nodemailer.

## Features

- Full-stack form with client-side and server-side validation
- Email notifications based on disposition type
- MongoDB database storage
- Responsive UI with Tailwind CSS
- TypeScript for type safety

## Tech Stack

### Frontend
- React + TypeScript
- Vite
- Tailwind CSS

### Backend
- Express.js + TypeScript
- MongoDB (with Mongoose)
- Nodemailer (Gmail SMTP)

## Prerequisites

- Node.js (v16 or higher)
- MongoDB installed locally (or MongoDB Compass)
- Gmail account with App Password for sending emails

## Setup Instructions

### 1. Clone and Install

```bash
cd multicomm
```

### 2. Backend Setup

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Edit the `.env` file in the backend folder:

```env
PORT=8000
MONGODB_URI=mongodb://localhost:27017/multycomm
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-app-password
```

**How to get Gmail App Password:**
1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Go to Security > 2-Step Verification > App passwords
4. Generate a new app password for "Mail"
5. Copy the 16-character password to your `.env` file

### 4. Start MongoDB

Make sure MongoDB is running locally:
- If using MongoDB Compass, just open the application
- If using command line: `mongosh` or start MongoDB service

### 5. Start Backend Server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:8000`

### 6. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

### 7. Start Frontend Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Fill out the form with all required fields
3. Select a disposition type
4. Submit the form

### Disposition Email Mapping

- **Customer Support** → ayan@multycomm.com
- **Consultant Support** → akash@multycomm.com
- **B2B Lead** → deepak@multycomm.com
- **New Lead** → aveek@multycomm.com
- **General Enquiry** → No email sent (only saves to database)

## Form Validation

Both client-side and server-side validation for:
- All fields are required
- Email format validation
- Age must be between 1 and 150
- Gender must be Male or Female

## API Endpoints

### POST `/api/form/submit`

Submit a new form entry.

**Request Body:**
```json
{
  "name": "John Doe",
  "company": "ABC Corp",
  "gender": "Male",
  "age": 30,
  "email": "john@example.com",
  "contactNumber": "1234567890",
  "query": "I need help with...",
  "disposition": "Customer Support"
}
```

**Response:**
```json
{
  "message": "Form submitted successfully",
  "data": { ... }
}
```

## Database Schema

The form submissions are stored in MongoDB with the following schema:

```typescript
{
  name: String (required)
  company: String (required)
  gender: String (required, enum: ['Male', 'Female'])
  age: Number (required, min: 1, max: 150)
  email: String (required)
  contactNumber: String (required)
  query: String (required)
  disposition: String (required, enum: ['Customer Support', 'Consultant Support', 'B2B Lead', 'New Lead', 'General Enquiry'])
  createdAt: Date (auto-generated)
}
```

## Project Structure

```
multicomm/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.ts
│   │   │   └── email.ts
│   │   ├── controllers/
│   │   │   └── formController.ts
│   │   ├── models/
│   │   │   └── FormSubmission.ts
│   │   ├── routes/
│   │   │   └── formRoutes.ts
│   │   └── index.ts
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── MultyCommForm.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally
- Check if the connection string in `.env` is correct
- Default: `mongodb://localhost:27017/multycomm`

### Email Not Sending
- Verify Gmail credentials in `.env`
- Make sure you're using an App Password, not your regular Gmail password
- Check if 2-Step Verification is enabled on your Google account

### CORS Errors
- Backend runs on port 8000
- Frontend runs on port 5173
- CORS is already configured in the backend

## Development

### Backend Development
```bash
cd backend
npm run dev  # Runs with nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Runs with Vite HMR
```

### Build for Production

**Backend:**
```bash
cd backend
npm run build  # Compiles TypeScript to JavaScript in /dist
npm start      # Runs compiled code
```

**Frontend:**
```bash
cd frontend
npm run build  # Creates optimized production build in /dist
```

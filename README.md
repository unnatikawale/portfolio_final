# Portfolio
Personal portfolio repository showcasing my projects, skills, and experience in web development. Built using modern technologies including HTML, CSS, Bootstrap, JavaScript, React.js and Three.js. Features responsive UI design, dynamic projects, and practical software development work.

## Setup Instructions

### Environment Variables for Contact Form

The contact form requires the following environment variables to be configured in Vercel:

1. **MAIL_USERNAME**: Your Gmail address (e.g., `yourname@gmail.com`)
2. **MAIL_PASSWORD**: Your Gmail App Password (NOT your regular password - must be a 16-character app password)
3. **RECIPIENT_EMAIL**: The email address where you want to receive contact messages (can be same as MAIL_USERNAME)

#### How to Set Up Gmail App Password:
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification if not already enabled
3. Go to "App passwords" under 2-Step Verification
4. Create a new app password with name "Portfolio"
5. Copy the 16-character password (this is your MAIL_PASSWORD)

#### How to Add Environment Variables in Vercel:
1. Go to your Vercel project dashboard
2. Navigate to Settings → Environment Variables
3. Add each variable:
   - MAIL_USERNAME: your-gmail@gmail.com
   - MAIL_PASSWORD: your-16-char-app-password
   - RECIPIENT_EMAIL: your-gmail@gmail.com
4. Redeploy your project after adding variables

### Deployment

This project is configured for Vercel deployment with serverless functions. The `vercel.json` file handles API routing for the contact form endpoint at `/api/contact`.

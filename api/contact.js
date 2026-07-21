// Vercel Serverless Function
// This runs automatically at: https://yourdomain.vercel.app/api/contact
const nodemailer = require('nodemailer');

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).json({ status: 'ok' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        error: 'Missing required fields (name, email, subject, message)',
      });
    }

    // Check if environment variables are set
    if (!process.env.MAIL_USERNAME || !process.env.MAIL_PASSWORD) {
      console.error('Missing environment variables: MAIL_USERNAME or MAIL_PASSWORD');
      return res.status(500).json({ 
        error: 'Server configuration error: Email credentials not configured' 
      });
    }

    // Credentials come from Vercel Environment Variables (never hardcoded)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.MAIL_USERNAME,
        pass: process.env.MAIL_PASSWORD, // Gmail App Password, NOT your normal password
      },
    });

    const mailOptions = {
      from: process.env.MAIL_USERNAME,
      to: process.env.RECIPIENT_EMAIL || process.env.MAIL_USERNAME,
      subject: `New Contact: ${subject} - From ${name}`,
      text: `
You have received a new contact message from your portfolio website.

--------------------------------------------------
Sender Information Details:
Name: ${name}
Email: ${email}
Phone: ${phone || 'N/A'}
Subject: ${subject}
--------------------------------------------------

Message Body:
${message}
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({ success: true, message: 'Email sent successfully!' });
  } catch (err) {
    console.error('Error occurred in backend:', err);
    console.error('Error details:', {
      message: err.message,
      stack: err.stack,
      code: err.code
    });
    return res.status(500).json({ 
      error: `Failed to send email: ${err.message}`,
      details: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }
}

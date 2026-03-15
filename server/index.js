import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// SMTP Configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'tangentsub@gmail.com',
    pass: process.env.EMAIL_PASS
  }
});

app.post('/api/book', async (req, res) => {
  const { firstName, surname, email, date, time, timezone } = req.body;

  if (!email || !date || !time) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const mailOptions = {
    from: `"Climatiq x Tese" <${process.env.EMAIL_USER || 'tangentsub@gmail.com'}>`,
    to: email, 
    bcc: 'tangentsub@gmail.com',
    subject: `Meeting Confirmed: Sync with ${firstName} ${surname}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px; border-radius: 10px; background-color: #fcfcfc;">
        <h2 style="color: #00ff88;">Meeting Confirmed!</h2>
        <p>Hi ${firstName},</p>
        <p>Your meeting has been successfully scheduled. Here are the details:</p>
        <div style="background: #f0f4f8; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Date:</strong> ${new Date(date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p><strong>Time:</strong> ${time} (${timezone})</p>
          <p><strong>Location:</strong> <a href="https://meet.google.com/abc-defg-hij" style="color: #007bff;">Google Meet Link</a></p>
        </div>
        <p>If you need to reschedule or cancel, please use the buttons below:</p>
        <div style="margin-top: 20px;">
          <a href="#" style="background: #00ff88; color: black; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold; margin-right: 10px; display: inline-block;">Reschedule</a>
          <a href="#" style="background: #ff4444; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">Cancel</a>
        </div>
        <hr style="margin: 30px 0; border: 0; border-top: 1px solid #eee;" />
        <p style="font-size: 12px; color: #888;">&copy; 2026 Climatiq x Tese Assessment • Secure Booking</p>
      </div>
    `
  };

  try {
    if (!process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'your_app_password_here') {
      console.log('Skipping real email send (no valid EMAIL_PASS in .env)');
      return res.status(200).json({ 
        message: 'Booking successful (Email simulation mode)',
        simulation: true 
      });
    }

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Booking successful and email sent!' });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ error: 'Failed to send email. Error: ' + error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

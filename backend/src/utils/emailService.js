import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const mailOptions = {
      from: `DigiPalette Agency <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
      text,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Email error:', error);
    return { success: false, error: error.message };
  }
};

export const sendContactNotification = async (contactData) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${contactData.name}</p>
      <p><strong>Email:</strong> ${contactData.email}</p>
      <p><strong>Service:</strong> ${contactData.service}</p>
      ${contactData.phone ? `<p><strong>Phone:</strong> ${contactData.phone}</p>` : ''}
      ${contactData.company ? `<p><strong>Company:</strong> ${contactData.company}</p>` : ''}
      <p><strong>Message:</strong></p>
      <p>${contactData.message.replace(/\n/g, '<br>')}</p>
      <hr>
      <p style="color: #666; font-size: 12px;">Submitted at: ${new Date().toLocaleString()}</p>
    </div>
  `;

  return sendEmail({
    to: process.env.CONTACT_EMAIL_TO,
    subject: `New Contact: ${contactData.name} - ${contactData.service}`,
    html,
    text: `New contact from ${contactData.name}: ${contactData.message}`,
  });
};

export const sendWelcomeEmail = async (email, name) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Welcome to DigiPalette!</h2>
      <p>Hi ${name},</p>
      <p>Thank you for reaching out to us. We've received your message and will get back to you shortly.</p>
      <p>Best regards,<br>DigiPalette Team</p>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: 'Thank you for contacting DigiPalette',
    html,
    text: 'Thank you for contacting us. We will be in touch soon.',
  });
};

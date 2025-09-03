const nodemailer = require("nodemailer");

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransporter({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  // Send welcome email after signup
  async sendWelcomeEmail(email, name) {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Welcome to Sticky Notes App! 🎉",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Welcome to Sticky Notes App, ${name}! 🎉</h2>
          <p>Thank you for signing up! You can now start creating and managing your sticky notes.</p>
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <h3>What you can do:</h3>
            <ul>
              <li>Create unlimited sticky notes</li>
              <li>Organize your thoughts and ideas</li>
              <li>Access your notes from anywhere</li>
              <li>Search through your notes easily</li>
            </ul>
          </div>
          <p>Happy note-taking!</p>
          <p><strong>The Sticky Notes Team</strong></p>
        </div>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log("Welcome email sent successfully to:", email);
    } catch (error) {
      console.error("Error sending welcome email:", error);
    }
  }

  // Send password reset email
  async sendPasswordResetEmail(email, name, resetToken) {
    const resetUrl = `${
      process.env.FRONTEND_URL || "http://localhost:3000"
    }/reset-password?token=${resetToken}`;

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Password Reset Request - Sticky Notes App 🔐",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Password Reset Request</h2>
          <p>Hi ${name},</p>
          <p>You requested a password reset for your Sticky Notes account.</p>
          
          <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Your password reset token:</strong></p>
            <code style="background-color: #f8f9fa; padding: 5px 10px; border-radius: 3px; font-size: 14px;">${resetToken}</code>
          </div>
          
          <p>This token will expire in <strong>10 minutes</strong>.</p>
          
          <div style="background-color: #f8d7da; border: 1px solid #f1556c; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Security Note:</strong> If you didn't request this password reset, please ignore this email and your password will remain unchanged.</p>
          </div>
          
          <p>Best regards,<br><strong>The Sticky Notes Team</strong></p>
        </div>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log("Password reset email sent successfully to:", email);
    } catch (error) {
      console.error("Error sending password reset email:", error);
      throw error;
    }
  }

  // Send password change confirmation email
  async sendPasswordChangeConfirmation(email, name) {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Password Changed Successfully - Sticky Notes App ✅",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #28a745;">Password Changed Successfully ✅</h2>
          <p>Hi ${name},</p>
          <p>Your password has been successfully changed for your Sticky Notes account.</p>
          
          <div style="background-color: #d4edda; border: 1px solid #c3e6cb; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Change Details:</strong></p>
            <p>Date: ${new Date().toLocaleString()}</p>
          </div>
          
          <div style="background-color: #f8d7da; border: 1px solid #f1556c; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Didn't make this change?</strong></p>
            <p>If you didn't change your password, please contact our support team immediately.</p>
          </div>
          
          <p>Best regards,<br><strong>The Sticky Notes Team</strong></p>
        </div>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log("Password change confirmation sent successfully to:", email);
    } catch (error) {
      console.error("Error sending password change confirmation:", error);
    }
  }
}

module.exports = new EmailService();

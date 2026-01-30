const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

/**
 * Send email
 * @param {string} to
 * @param {string} subject
 * @param {string} html
 * @param {string} text
 * @returns {Promise<Object>}
 */
const sendEmail = async (to, subject, html, text = '') => {
    const mailOptions = {
        from: `"Circular Economy Marketplace" <${process.env.SMTP_FROM || 'noreply@circulareconomy.com'}>`,
        to,
        subject,
        text: text || html.replace(/<[^>]*>/g, ''),
        html,
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        return info;
    } catch (error) {
        console.error('Email send error:', error);
        throw new Error('Failed to send email');
    }
};

/**
 * Send OTP email
 * @param {string} to
 * @param {string} otp
 * @returns {Promise<Object>}
 */
const sendOTPEmail = async (to, otp) => {
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2E7D32;">Verify Your Email</h2>
            <p>Your OTP for email verification is:</p>
            <div style="background: #f5f5f5; padding: 20px; text-align: center; margin: 20px 0;">
                <h1 style="color: #2E7D32; letter-spacing: 5px;">${otp}</h1>
            </div>
            <p>This OTP is valid for 10 minutes.</p>
            <p>If you didn't request this, please ignore this email.</p>
        </div>
    `;

    return sendEmail(to, 'Verify Your Email - Circular Economy Marketplace', html);
};

/**
 * Send welcome email
 * @param {string} to
 * @param {string} name
 * @returns {Promise<Object>}
 */
const sendWelcomeEmail = async (to, name) => {
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2E7D32;">Welcome to Circular Economy Marketplace!</h2>
            <p>Hi ${name},</p>
            <p>Thank you for joining our platform. You're now part of India's largest circular economy marketplace!</p>
            <p>Here's what you can do:</p>
            <ul>
                <li>List your recyclable materials</li>
                <li>Find buyers and sellers near you</li>
                <li>Get AI-powered recommendations</li>
                <li>Track your environmental impact</li>
            </ul>
            <a href="${process.env.FRONTEND_URL}" style="display: inline-block; background: #2E7D32; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin-top: 20px;">Get Started</a>
        </div>
    `;

    return sendEmail(to, 'Welcome to Circular Economy Marketplace!', html);
};

/**
 * Send password reset email
 * @param {string} to
 * @param {string} resetToken
 * @returns {Promise<Object>}
 */
const sendPasswordResetEmail = async (to, resetToken) => {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2E7D32;">Reset Your Password</h2>
            <p>You requested to reset your password. Click the button below:</p>
            <a href="${resetUrl}" style="display: inline-block; background: #2E7D32; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">Reset Password</a>
            <p>This link will expire in 1 hour.</p>
            <p>If you didn't request this, please ignore this email.</p>
        </div>
    `;

    return sendEmail(to, 'Reset Your Password - Circular Economy Marketplace', html);
};

/**
 * Send order confirmation email
 * @param {string} to
 * @param {Object} orderDetails
 * @returns {Promise<Object>}
 */
const sendOrderConfirmation = async (to, orderDetails) => {
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2E7D32;">Order Confirmed!</h2>
            <p>Your order <strong>${orderDetails.orderNumber}</strong> has been confirmed.</p>
            <div style="background: #f5f5f5; padding: 20px; margin: 20px 0;">
                <h3>Order Details</h3>
                <p><strong>Item:</strong> ${orderDetails.itemTitle}</p>
                <p><strong>Quantity:</strong> ${orderDetails.quantity} ${orderDetails.unit}</p>
                <p><strong>Total:</strong> ₹${orderDetails.total}</p>
            </div>
            <a href="${process.env.FRONTEND_URL}/orders/${orderDetails.orderId}" style="display: inline-block; background: #2E7D32; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px;">View Order</a>
        </div>
    `;

    return sendEmail(to, `Order Confirmed - ${orderDetails.orderNumber}`, html);
};

/**
 * Send payment receipt email
 * @param {string} to
 * @param {Object} paymentDetails
 * @returns {Promise<Object>}
 */
const sendPaymentReceipt = async (to, paymentDetails) => {
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2E7D32;">Payment Received</h2>
            <p>We've received your payment of <strong>₹${paymentDetails.amount}</strong>.</p>
            <div style="background: #f5f5f5; padding: 20px; margin: 20px 0;">
                <p><strong>Transaction ID:</strong> ${paymentDetails.transactionId}</p>
                <p><strong>Date:</strong> ${new Date(paymentDetails.date).toLocaleDateString('en-IN')}</p>
                <p><strong>Method:</strong> ${paymentDetails.method}</p>
            </div>
        </div>
    `;

    return sendEmail(to, 'Payment Receipt - Circular Economy Marketplace', html);
};

module.exports = {
    sendEmail,
    sendOTPEmail,
    sendWelcomeEmail,
    sendPasswordResetEmail,
    sendOrderConfirmation,
    sendPaymentReceipt,
};

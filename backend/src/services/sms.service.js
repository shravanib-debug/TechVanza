const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhone = process.env.TWILIO_PHONE_NUMBER;

const client = accountSid && authToken ? twilio(accountSid, authToken) : null;

/**
 * Send SMS
 * @param {string} to - Phone number with country code
 * @param {string} message
 * @returns {Promise<Object>}
 */
const sendSMS = async (to, message) => {
    if (!client) {
        console.log('Twilio not configured. SMS would be sent to:', to);
        console.log('Message:', message);
        return { success: true, mock: true };
    }

    try {
        const result = await client.messages.create({
            body: message,
            from: twilioPhone,
            to: to.startsWith('+') ? to : `+91${to}`,
        });
        return { success: true, messageId: result.sid };
    } catch (error) {
        console.error('SMS send error:', error);
        throw new Error('Failed to send SMS');
    }
};

/**
 * Send OTP via SMS
 * @param {string} phone
 * @param {string} otp
 * @returns {Promise<Object>}
 */
const sendOTP = async (phone, otp) => {
    const message = `Your OTP for Circular Economy Marketplace is: ${otp}. Valid for 10 minutes. Do not share with anyone.`;
    return sendSMS(phone, message);
};

/**
 * Send order notification
 * @param {string} phone
 * @param {string} orderNumber
 * @param {string} status
 * @returns {Promise<Object>}
 */
const sendOrderNotification = async (phone, orderNumber, status) => {
    const statusMessages = {
        confirmed: `Your order ${orderNumber} is confirmed!`,
        shipped: `Your order ${orderNumber} has been shipped.`,
        delivered: `Your order ${orderNumber} has been delivered!`,
        cancelled: `Your order ${orderNumber} has been cancelled.`,
    };

    const message = statusMessages[status] || `Order ${orderNumber} update: ${status}`;
    return sendSMS(phone, message);
};

/**
 * Send payment notification
 * @param {string} phone
 * @param {number} amount
 * @param {string} type - 'received' or 'sent'
 * @returns {Promise<Object>}
 */
const sendPaymentNotification = async (phone, amount, type) => {
    const message = type === 'received'
        ? `You received ₹${amount} in your Circular Economy wallet.`
        : `₹${amount} debited from your Circular Economy wallet.`;
    return sendSMS(phone, message);
};

/**
 * Send new listing alert
 * @param {string} phone
 * @param {string} listingTitle
 * @param {string} category
 * @returns {Promise<Object>}
 */
const sendNewListingAlert = async (phone, listingTitle, category) => {
    const message = `New ${category} available: "${listingTitle}". Check it out on Circular Economy Marketplace!`;
    return sendSMS(phone, message);
};

/**
 * Verify phone number using Twilio Verify
 * @param {string} phone
 * @returns {Promise<Object>}
 */
const initiatePhoneVerification = async (phone) => {
    if (!client) {
        console.log('Twilio not configured. Would verify:', phone);
        return { success: true, mock: true };
    }

    try {
        const verification = await client.verify.v2
            .services(process.env.TWILIO_VERIFY_SERVICE_SID)
            .verifications.create({
                to: phone.startsWith('+') ? phone : `+91${phone}`,
                channel: 'sms',
            });
        return { success: true, status: verification.status };
    } catch (error) {
        console.error('Phone verification error:', error);
        throw new Error('Failed to initiate phone verification');
    }
};

/**
 * Check phone verification code
 * @param {string} phone
 * @param {string} code
 * @returns {Promise<Object>}
 */
const checkPhoneVerification = async (phone, code) => {
    if (!client) {
        console.log('Twilio not configured. Would verify code:', code, 'for:', phone);
        return { success: true, valid: code === '123456', mock: true };
    }

    try {
        const check = await client.verify.v2
            .services(process.env.TWILIO_VERIFY_SERVICE_SID)
            .verificationChecks.create({
                to: phone.startsWith('+') ? phone : `+91${phone}`,
                code,
            });
        return { success: true, valid: check.status === 'approved' };
    } catch (error) {
        console.error('Verification check error:', error);
        throw new Error('Failed to verify code');
    }
};

module.exports = {
    sendSMS,
    sendOTP,
    sendOrderNotification,
    sendPaymentNotification,
    sendNewListingAlert,
    initiatePhoneVerification,
    checkPhoneVerification,
};

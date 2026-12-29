
const sendWelcomeEmail = async (userEmail, userName) => {
    try {
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: process.env.RESEND_FROM_EMAIL || 'GymApp <onboarding@resend.dev>',
                to: ["jaathimanshu988@gmail.com"],
                subject: 'Welcome to GymApp!',
                html: `
                    <h2>Welcome to GymApp, ${userName}!</h2>
                    <p>Your account has been registered successfully.</p>
                    <p>Thank you for joining us.</p>
                    <p>Regards,<br>GymApp Team</p>
                `
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || JSON.stringify(result)
            );
        }

        console.log('Resend accepted welcome email:', result.id);

        return result;

    } catch (error) {
        console.error('Resend Email Error:', error.message);
        throw error;
    }
};

module.exports = {
    sendWelcomeEmail
};


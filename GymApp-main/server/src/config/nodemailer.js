
const sendWelcomeEmail = async (userEmail, userName) => {
    try {
        const response = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
                'api-key': process.env.BREVO_API_KEY,
                'Content-Type': 'application/json',
                'accept': 'application/json'
            },
            body: JSON.stringify({
                sender: {
                    name: process.env.BREVO_FROM_NAME || 'GymWeb',
                    email: process.env.BREVO_FROM_EMAIL
                },
                to: [
                    {
                        email: userEmail,
                        name: userName
                    }
                ],
                subject: 'Welcome to GymApp!',
                htmlContent: `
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

        console.log('Brevo accepted welcome email:', result.messageId);

        return result;

    } catch (error) {
        console.error('Brevo Email Error:', error.message);
        throw error;
    }
};

module.exports = {
    sendWelcomeEmail
};


import { Resend } from "resend";
import admin from "firebase-admin";

const resend = new Resend(process.env.RESEND_API_KEY);

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
        })
    });
}

export default async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(405).json({ message: "Method not allowed" });
    }

    try {
        const token = req.headers.authorization?.split("Bearer ")[1];

        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const user = await admin.auth().verifyIdToken(token);

        await resend.emails.send({
            from: "Weather Forecasting <onboarding@resend.dev>",
            to: [user.email],
            subject: "Successful Login - Weather Forecasting",
            html: `
                <h2>Hello ${user.name || "User"},</h2>
                <p>You have successfully logged in to Weather Forecasting.</p>
                <p>Thank you!</p>
            `
        });

        return res.status(200).json({ message: "Email sent successfully" });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Email sending failed" });
    }
}

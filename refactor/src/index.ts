import express, { Request, Response } from "express";
import { EmailService } from "./services/email.service";
import { AnalyticsService } from "./services/analytics.service";
import { UserService } from "./services/user.service";
import { EventBroker } from "./core/event-broker";

const app = express();
const PORT = 3000;

app.use(express.json());

const broker = EventBroker.getInstance();

const emailService = new EmailService();
const analyticsService = new AnalyticsService();
const userService = new UserService();

broker.subscribe(emailService);
broker.subscribe(analyticsService);

app.post("/register", (req: Request, res: Response) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            error: "Email is required"
        });
    }

    userService.registerUser(email);

    return res.status(201).json({
        message: "User registered successfully"
    });

});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

//SIGINT → desarrollo, terminal
//SIGTERM → Docker, Kubernetes, PM2
const shutdown = (signal: string) => {
    console.log(`${signal} received. Shutting down...`);

    broker.unsubscribe(emailService);
    broker.unsubscribe(analyticsService);

    process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
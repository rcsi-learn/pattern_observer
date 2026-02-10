import { EmailService } from "./email.service";
import { AnalyticsService } from "./analytics.service";

export class UserService {
    constructor(
        private emailService: EmailService,
        private analyticsService: AnalyticsService
    ) {}

    registerUser(email: string): void {
        console.log(`Registering user with email: ${email}`);
        this.emailService.sendEmail(email, "Welcome!", "Thank you for registering.");
        this.analyticsService.logEvent("user_registered", { email });
    }
}
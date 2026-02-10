import { EventBroker } from "../core/event-broker";

export class UserService {
    private broker = EventBroker.getInstance();

    registerUser(email: string): void {
        console.log(`Registering user with email: ${email}`);
        this.broker.notify("user_registered", { email });
    }
}
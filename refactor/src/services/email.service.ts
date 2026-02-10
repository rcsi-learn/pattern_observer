import { Observer } from "../core/interfaces/observer.interface";

export class EmailService<T> implements Observer<T> {
    update(event: string, data: T): void {
        console.log(`EmailService received event: ${event} with data:`, data);
    }

    sendEmail(to: string, subject: string, body: string): void {
        console.log(`Sending email to ${to} with subject "${subject}"`);
    }
}
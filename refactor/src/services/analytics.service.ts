import { Observer } from "../core/interfaces/observer.interface";

export class AnalyticsService<T> implements Observer<T> {
    update(event: string, data: T): void {
        console.log(`AnalyticsService received event: ${event} with data:`, data);
    }
    
    logEvent(eventName: string, data: Record<string, any>): void {
        console.log(`Logging event: ${eventName}`, data);
    }
}
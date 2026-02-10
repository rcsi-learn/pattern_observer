export class AnalyticsService {
    logEvent(eventName: string, data: Record<string, any>): void {
        console.log(`Logging event: ${eventName}`, data);
    }
}
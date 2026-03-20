import fs from 'fs/promises';
import path from 'path';

export interface TimelineEvent {
    status: string;
    location: string;
    country: string;
    timestamp: string;
    completed: boolean;
}

export interface TrackingData {
    trackingNumber: string;
    status: string;
    sender: string;
    recipient: string;
    destinationCountry: string;
    createdAt: string;
    estimatedDelivery: string;
    events: TimelineEvent[];
}

const dbPath = path.join(process.cwd(), 'data', 'tracking.json');

export async function getTrackingData(): Promise<TrackingData[]> {
    try {
        const data = await fs.readFile(dbPath, 'utf-8');
        return JSON.parse(data) as TrackingData[];
    } catch (error: any) {
        if (error.code === 'ENOENT') {
            // If file doesn't exist, return empty array and create it optionally
            await fs.writeFile(dbPath, '[]');
            return [];
        }
        throw error;
    }
}

export async function saveTrackingData(data: TrackingData[]): Promise<void> {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}

export async function getTrackingByNumber(trackingNumber: string): Promise<TrackingData | null> {
    const allData = await getTrackingData();
    return allData.find((t) => t.trackingNumber === trackingNumber) || null;
}

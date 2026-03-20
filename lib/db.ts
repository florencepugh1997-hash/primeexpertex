import { kv } from '@vercel/kv';

export interface TimelineEvent {
    status: string;
    location: string;
    country?: string;
    timestamp: string;
    completed: boolean;
}

export interface TrackingData {
    trackingNumber: string;
    status: string;
    sender: string;
    recipient: string;
    destinationCountry: string;
    packageName?: string;
    createdAt: string;
    estimatedDelivery: string;
    events: TimelineEvent[];
}

const DB_KEY = 'primeexpertex_trackings';

export async function getTrackingData(): Promise<TrackingData[]> {
    try {
        const data = await kv.get<TrackingData[]>(DB_KEY);
        return data || [];
    } catch (error) {
        console.error('KV Error (getTrackingData):', error);
        // Return empty array if KV is not yet configured or fails
        return [];
    }
}

export async function saveTrackingData(data: TrackingData[]): Promise<void> {
    try {
        await kv.set(DB_KEY, data);
    } catch (error) {
        console.error('KV Error (saveTrackingData):', error);
        throw new Error('Failed to save to Vercel KV. Have you connected the KV database in Vercel?');
    }
}

export async function getTrackingByNumber(trackingNumber: string): Promise<TrackingData | null> {
    const allData = await getTrackingData();
    return allData.find((t) => t.trackingNumber === trackingNumber) || null;
}

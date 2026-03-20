import { NextResponse } from 'next/server';
import { getTrackingData, saveTrackingData, TrackingData } from '@/lib/db';

export async function GET() {
    try {
        const data = await getTrackingData();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching tracking data:', error);
        return NextResponse.json({ error: 'Failed to fetch tracking data' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validate required fields
        if (!body.trackingNumber || !body.sender || !body.recipient) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const newTracking: TrackingData = {
            trackingNumber: body.trackingNumber,
            status: body.status || 'Order Received',
            sender: body.sender,
            recipient: body.recipient,
            destinationCountry: body.destinationCountry || '',
            createdAt: body.createdAt || new Date().toISOString().split('T')[0],
            estimatedDelivery: body.estimatedDelivery || '',
            events: body.events || [],
        };

        const allData = await getTrackingData();

        // Check if tracking number already exists
        if (allData.some(t => t.trackingNumber === newTracking.trackingNumber)) {
            return NextResponse.json({ error: 'Tracking number already exists' }, { status: 400 });
        }

        allData.push(newTracking);
        await saveTrackingData(allData);

        return NextResponse.json(newTracking, { status: 201 });
    } catch (error) {
        console.error('Error creating tracking record:', error);
        return NextResponse.json({ error: 'Failed to create tracking record' }, { status: 500 });
    }
}

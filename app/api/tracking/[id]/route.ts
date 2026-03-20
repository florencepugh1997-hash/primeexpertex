import { NextResponse } from 'next/server';
import { getTrackingData, saveTrackingData } from '@/lib/db';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const allData = await getTrackingData();
        const tracking = allData.find(t => t.trackingNumber === id);

        if (!tracking) {
            return NextResponse.json({ error: 'Tracking not found' }, { status: 404 });
        }

        return NextResponse.json(tracking);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch tracking data' }, { status: 500 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const allData = await getTrackingData();
        const index = allData.findIndex(t => t.trackingNumber === id);

        if (index === -1) {
            return NextResponse.json({ error: 'Tracking not found' }, { status: 404 });
        }

        // Update tracking record
        allData[index] = { ...allData[index], ...body };
        await saveTrackingData(allData);

        return NextResponse.json(allData[index]);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update tracking data' }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        let allData = await getTrackingData();
        const initialLength = allData.length;

        allData = allData.filter(t => t.trackingNumber !== id);

        if (allData.length === initialLength) {
            return NextResponse.json({ error: 'Tracking not found' }, { status: 404 });
        }

        await saveTrackingData(allData);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete tracking data' }, { status: 500 });
    }
}

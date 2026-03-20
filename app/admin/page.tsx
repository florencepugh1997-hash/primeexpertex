'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit2, Trash2, Package, MapPin, Search } from 'lucide-react';
import { TrackingData, TimelineEvent } from '@/lib/db';

export default function AdminDashboard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');

    const [trackings, setTrackings] = useState<TrackingData[]>([]);
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState<'list' | 'create' | 'edit'>('list');
    const [currentTracking, setCurrentTracking] = useState<TrackingData | null>(null);

    // New Tracking Form State
    const [newTracking, setNewTracking] = useState({
        trackingNumber: '',
        sender: '',
        recipient: '',
        destinationCountry: '',
        packageName: '',
        estimatedDelivery: '',
        status: 'In Transit'
    });

    // New Event Form State
    const [newEvent, setNewEvent] = useState({
        status: '',
        location: '',
        country: '',
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
        completed: true
    });

    useEffect(() => {
        if (isAuthenticated) {
            fetchTrackings();
        }
    }, [isAuthenticated]);

    const fetchTrackings = async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/tracking');
            const data = await res.json();
            setTrackings(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Failed to fetch trackings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTracking = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/tracking', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newTracking),
            });

            if (res.ok) {
                setNewTracking({
                    trackingNumber: '', sender: '', recipient: '',
                    destinationCountry: '', packageName: '', estimatedDelivery: '', status: 'In Transit'
                });
                setView('list');
                fetchTrackings();
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to create tracking');
            }
        } catch (error) {
            console.error('Error creating tracking:', error);
        }
    };

    const handleAddEvent = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentTracking) return;

        try {
            const updatedEvents = [...currentTracking.events, newEvent];
            const res = await fetch(`/api/tracking/${currentTracking.trackingNumber}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ events: updatedEvents, status: newEvent.status }),
            });

            if (res.ok) {
                const updatedTracking = await res.json();
                setCurrentTracking(updatedTracking);
                setNewEvent({
                    status: '', location: '', country: '',
                    timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '), completed: true
                });
                fetchTrackings();
            }
        } catch (error) {
            console.error('Error adding event:', error);
        }
    };

    const handleDelete = async (trackingNumber: string) => {
        if (!confirm('Are you sure you want to delete this tracking code?')) return;
        try {
            const res = await fetch(`/api/tracking/${trackingNumber}`, { method: 'DELETE' });
            if (res.ok) fetchTrackings();
        } catch (error) {
            console.error('Error deleting tracking:', error);
        }
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordInput === 'Chidex123#') {
            setIsAuthenticated(true);
        } else {
            alert('Invalid admin password');
            setPasswordInput('');
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center p-4">
                <Card className="w-full max-w-sm">
                    <CardHeader>
                        <CardTitle className="text-center">Restricted Access</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label>Admin Password</Label>
                                <Input
                                    type="password"
                                    autoFocus
                                    required
                                    value={passwordInput}
                                    onChange={(e) => setPasswordInput(e.target.value)}
                                />
                            </div>
                            <Button type="submit" className="w-full">Login</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background p-8 pt-32">
            <div className="max-w-6xl mx-auto space-y-8">

                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        Admin Dashboard
                    </h1>
                    {view !== 'list' && (
                        <Button variant="outline" onClick={() => setView('list')}>
                            Back to List
                        </Button>
                    )}
                </div>

                {view === 'list' && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-semibold">All Shipments</h2>
                            <Button onClick={() => setView('create')} className="gap-2">
                                <Plus size={16} /> New Shipment
                            </Button>
                        </div>

                        {loading ? (
                            <p className="text-muted-foreground">Loading shipments...</p>
                        ) : trackings.length === 0 ? (
                            <Card>
                                <CardContent className="flex flex-col items-center justify-center p-12 text-center text-muted-foreground">
                                    <Package size={48} className="mb-4 opacity-20" />
                                    <p>No tracking records found. Create one to get started.</p>
                                </CardContent>
                            </Card>
                        ) : (
                            <div className="grid gap-4">
                                {trackings.map((tracking) => (
                                    <Card key={tracking.trackingNumber} className="hover:border-primary/50 transition-colors">
                                        <CardContent className="p-6 flex items-center justify-between">
                                            <div>
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h3 className="font-bold text-lg">{tracking.trackingNumber}</h3>
                                                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                                                        {tracking.status}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-muted-foreground flex items-center gap-2">
                                                    <MapPin size={14} /> {tracking.sender} → {tracking.recipient}
                                                    {tracking.destinationCountry && ` (${tracking.destinationCountry})`}
                                                </p>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="secondary" size="sm" onClick={() => {
                                                    setCurrentTracking(tracking);
                                                    setView('edit');
                                                }}>
                                                    <Edit2 size={16} className="mr-2" /> Manage
                                                </Button>
                                                <Button variant="destructive" size="sm" onClick={() => handleDelete(tracking.trackingNumber)}>
                                                    <Trash2 size={16} />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {view === 'create' && (
                    <Card className="max-w-2xl mx-auto border-border bg-card">
                        <CardHeader>
                            <CardTitle>Create New Shipment</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleCreateTracking} className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Tracking Number</Label>
                                    <Input
                                        required
                                        placeholder="e.g. PX-2026-0001"
                                        value={newTracking.trackingNumber}
                                        onChange={(e) => setNewTracking({ ...newTracking, trackingNumber: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Sender Name & Address</Label>
                                        <Input
                                            required
                                            value={newTracking.sender}
                                            onChange={(e) => setNewTracking({ ...newTracking, sender: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Recipient Name & Address</Label>
                                        <Input
                                            required
                                            value={newTracking.recipient}
                                            onChange={(e) => setNewTracking({ ...newTracking, recipient: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Destination Country</Label>
                                        <Input
                                            required
                                            placeholder="e.g. United States"
                                            value={newTracking.destinationCountry}
                                            onChange={(e) => setNewTracking({ ...newTracking, destinationCountry: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Package Name / Description</Label>
                                        <Input
                                            required
                                            placeholder="e.g. Electronics, Clothing"
                                            value={newTracking.packageName}
                                            onChange={(e) => setNewTracking({ ...newTracking, packageName: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Initial Status</Label>
                                        <Input
                                            required
                                            placeholder="e.g. In Transit"
                                            value={newTracking.status}
                                            onChange={(e) => setNewTracking({ ...newTracking, status: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Estimated Delivery Date</Label>
                                        <Input
                                            type="date"
                                            required
                                            value={newTracking.estimatedDelivery}
                                            onChange={(e) => setNewTracking({ ...newTracking, estimatedDelivery: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <Button type="submit" className="w-full mt-6">Create Shipment</Button>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {view === 'edit' && currentTracking && (
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Shipment Details</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <Label className="text-muted-foreground">Tracking Number</Label>
                                        <p className="font-medium text-lg">{currentTracking.trackingNumber}</p>
                                    </div>
                                    <div>
                                        <Label className="text-muted-foreground">Current Status</Label>
                                        <p className="font-medium">{currentTracking.status}</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label className="text-muted-foreground">From</Label>
                                            <p className="font-medium text-sm">{currentTracking.sender}</p>
                                        </div>
                                        <div>
                                            <Label className="text-muted-foreground">To</Label>
                                            <p className="font-medium text-sm">
                                                {currentTracking.recipient}
                                                {currentTracking.destinationCountry && <><br />{currentTracking.destinationCountry}</>}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Timeline Events</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {currentTracking.events.length === 0 && (
                                            <p className="text-muted-foreground text-sm">No events added yet.</p>
                                        )}
                                        {currentTracking.events.map((evt, idx) => (
                                            <div key={idx} className="flex gap-4 p-3 rounded-lg border border-border bg-background">
                                                <div className="flex-1">
                                                    <p className="font-semibold text-sm">{evt.status}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {evt.location} {evt.country ? `(${evt.country})` : ''} - {evt.timestamp}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <Card>
                            <CardHeader>
                                <CardTitle>Add Timeline Event</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleAddEvent} className="space-y-4 border p-4 rounded-xl border-primary/20 bg-primary/5">
                                    <div className="space-y-2">
                                        <Label>Update Status</Label>
                                        <Input
                                            required
                                            placeholder="e.g. In Transit, Out for Delivery"
                                            value={newEvent.status}
                                            onChange={(e) => setNewEvent({ ...newEvent, status: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Location / City</Label>
                                            <Input
                                                required
                                                placeholder="e.g. New York Facility"
                                                value={newEvent.location}
                                                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Country</Label>
                                            <Input
                                                required
                                                placeholder="e.g. USA"
                                                value={newEvent.country}
                                                onChange={(e) => setNewEvent({ ...newEvent, country: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Timestamp</Label>
                                        <Input
                                            required
                                            placeholder="e.g. 2026-03-20 08:30 AM"
                                            value={newEvent.timestamp}
                                            onChange={(e) => setNewEvent({ ...newEvent, timestamp: e.target.value })}
                                        />
                                    </div>
                                    <Button type="submit" className="w-full">Add Event & Update Status</Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                )}

            </div>
        </div>
    );
}

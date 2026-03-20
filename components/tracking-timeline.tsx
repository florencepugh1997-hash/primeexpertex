import { Check, Circle } from 'lucide-react';

interface TimelineEvent {
  status: string;
  location: string;
  country?: string;
  timestamp: string;
  completed: boolean;
}

interface TrackingTimelineProps {
  events: TimelineEvent[];
}

export function TrackingTimeline({ events }: TrackingTimelineProps) {
  return (
    <div className="space-y-6">
      {events.map((event, index) => (
        <div key={index} className="flex gap-4">
          {/* Timeline Icon */}
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${event.completed
                ? 'bg-primary border-primary'
                : 'border-border bg-background'
                }`}
            >
              {event.completed ? (
                <Check size={16} className="text-primary-foreground" />
              ) : (
                <Circle size={12} className="text-muted-foreground" />
              )}
            </div>
            {index !== events.length - 1 && (
              <div className="w-1 h-12 bg-border my-2" />
            )}
          </div>

          {/* Timeline Content */}
          <div className="flex-1 pt-1">
            <h4 className={`font-bold ${event.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
              {event.status}
            </h4>
            <p className="text-sm text-muted-foreground">
              {event.location}{event.country ? `, ${event.country}` : ''}
            </p>
            <p className="text-xs text-muted-foreground/50 mt-1">{event.timestamp}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

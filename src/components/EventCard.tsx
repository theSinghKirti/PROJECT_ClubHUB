import { Event } from "@/data/types";
import { Calendar, MapPin, Users, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { format, parseISO } from "date-fns";
import { useState } from "react";

interface EventCardProps {
  event: Event;
  index?: number;
}

const EventCard = ({ event, index = 0 }: EventCardProps) => {
  const [rsvped, setRsvped] = useState(event.isRsvped);
  const [count, setCount] = useState(event.rsvpCount);
  const dateObj = parseISO(event.date);
  const isFull = event.maxParticipants ? count >= event.maxParticipants : false;

  const handleRsvp = () => {
    if (rsvped) {
      setRsvped(false);
      setCount((c) => c - 1);
    } else {
      setRsvped(true);
      setCount((c) => c + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      className="rounded-xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h4 className="font-display font-semibold text-card-foreground">
            {event.title}
          </h4>
          <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
            {event.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar size={13} />
              {format(dateObj, "MMM d, yyyy")} · {event.time}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={13} />
              {event.location}
            </span>
            <span className="flex items-center gap-1">
              <Users size={13} />
              {count}
              {event.maxParticipants && `/${event.maxParticipants}`} going
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <div className="flex flex-col items-center rounded-lg bg-primary/10 px-3 py-2">
            <span className="text-xs font-medium text-primary uppercase">
              {format(dateObj, "MMM")}
            </span>
            <span className="font-display text-xl font-bold text-primary">
              {format(dateObj, "d")}
            </span>
          </div>
          <Button
            size="sm"
            variant={rsvped ? "default" : "outline"}
            onClick={handleRsvp}
            disabled={isFull && !rsvped}
            className="w-full text-xs"
          >
            {rsvped ? (
              <>
                <Check size={13} className="mr-1" /> Going
              </>
            ) : isFull ? (
              "Full"
            ) : (
              "RSVP"
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;

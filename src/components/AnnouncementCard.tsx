import { Announcement } from "@/data/types";
import { Pin, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { formatDistanceToNow, parseISO } from "date-fns";

interface AnnouncementCardProps {
  announcement: Announcement;
  index?: number;
}

const AnnouncementCard = ({ announcement, index = 0 }: AnnouncementCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={`rounded-xl border p-5 ${
        announcement.isPinned
          ? "border-primary/30 bg-primary/5"
          : "border-border bg-card"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            {announcement.isPinned && (
              <Pin size={13} className="text-primary" />
            )}
            <h4 className="font-display font-semibold text-card-foreground">
              {announcement.title}
            </h4>
          </div>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            {announcement.content}
          </p>
          <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
            <span>{announcement.authorName}</span>
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {formatDistanceToNow(parseISO(announcement.createdAt), {
                addSuffix: true,
              })}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AnnouncementCard;

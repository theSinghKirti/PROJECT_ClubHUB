import { Link } from "react-router-dom";
import { Club } from "@/data/types";
import { categories } from "@/data/mockData";
import { Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface ClubCardProps {
  club: Club;
  index?: number;
}

const ClubCard = ({ club, index = 0 }: ClubCardProps) => {
  const category = categories.find((c) => c.id === club.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link to={`/club/${club.id}`} className="group block">
        <div className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl">
                {club.logoEmoji}
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
                  {club.name}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  {category && (
                    <Badge variant="secondary" className="text-xs font-normal">
                      {category.emoji} {category.label}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <ArrowRight
              size={18}
              className="text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1"
            />
          </div>

          <p className="mt-3 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {club.description}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Users size={14} />
              <span>{club.memberCount} members</span>
            </div>
            {club.isJoined ? (
              <Badge className="bg-primary/10 text-primary border-0 hover:bg-primary/10">
                Joined
              </Badge>
            ) : (
              <Badge variant="outline" className="text-muted-foreground">
                {club.joinType === "open" ? "Open" : "Request to Join"}
              </Badge>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ClubCard;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { clubs, categories } from "@/data/mockData";
import { Club } from "@/data/types";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const defaultProfile = {
  name: "Student",
  year: "2nd year",
  branch: "Computer Science",
  interests: ["technology", "design", "hackathons"],
};

interface Recommendation {
  clubId: string;
  reason: string;
}

const AIRecommendations = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  const getRecommendations = async () => {
    setLoading(true);
    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

      const response = await fetch(`${supabaseUrl}/functions/v1/recommend-clubs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({
          clubs: clubs.map((c) => ({
            id: c.id,
            name: c.name,
            description: c.description,
            category: c.category,
            memberCount: c.memberCount,
          })),
          userProfile: defaultProfile,
        }),
      });

      if (response.status === 429) {
        toast.error("Rate limit exceeded. Please try again in a moment.");
        return;
      }
      if (response.status === 402) {
        toast.error("AI credits exhausted. Please add funds to continue.");
        return;
      }

      if (!response.ok) throw new Error("Failed to get recommendations");

      const data = await response.json();
      setRecommendations(data.recommendations || []);
      setHasLoaded(true);
    } catch (err) {
      console.error(err);
      toast.error("Failed to get AI recommendations. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const recommendedClubs = recommendations
    .map((r) => {
      const club = clubs.find((c) => c.id === r.clubId);
      return club ? { ...club, reason: r.reason } : null;
    })
    .filter(Boolean) as (Club & { reason: string })[];

  return (
    <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-primary" />
          <h3 className="font-display font-semibold text-foreground">
            AI Recommendations
          </h3>
        </div>
        <Button
          size="sm"
          onClick={getRecommendations}
          disabled={loading}
        >
          {loading ? (
            <Loader2 size={14} className="mr-1 animate-spin" />
          ) : (
            <Sparkles size={14} className="mr-1" />
          )}
          {hasLoaded ? "Refresh" : "Get Suggestions"}
        </Button>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        Based on your profile: {defaultProfile.branch}, {defaultProfile.year} · Interests: {defaultProfile.interests.join(", ")}
      </p>

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-6 text-center text-sm text-muted-foreground"
          >
            <Loader2 size={20} className="mx-auto animate-spin mb-2" />
            Finding the best clubs for you...
          </motion.div>
        )}

        {!loading && recommendedClubs.length > 0 && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            {recommendedClubs.map((club, i) => {
              const category = categories.find((c) => c.id === club.category);
              return (
                <motion.div
                  key={club.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={`/club/${club.id}`}
                    className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-shadow hover:shadow-card-hover"
                  >
                    <span className="text-2xl">{club.logoEmoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-semibold text-card-foreground">
                          {club.name}
                        </span>
                        {category && (
                          <Badge variant="secondary" className="text-xs">
                            {category.emoji} {category.label}
                          </Badge>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-primary italic">
                        "{club.reason}"
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {!loading && hasLoaded && recommendedClubs.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            No recommendations available right now. Try again later.
          </p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIRecommendations;

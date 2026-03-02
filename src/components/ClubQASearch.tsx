import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bot, Loader2, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Event, Announcement } from "@/data/types";

interface ClubQASearchProps {
  clubName: string;
  events: Event[];
  announcements: Announcement[];
}

const ClubQASearch = ({ clubName, events, announcements }: ClubQASearchProps) => {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setAnswer("");

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

      const response = await fetch(`${supabaseUrl}/functions/v1/club-qa`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({
          question: query,
          clubName,
          announcements: announcements.map((a) => ({
            title: a.title,
            content: a.content,
            isPinned: a.isPinned,
            authorName: a.authorName,
            createdAt: a.createdAt,
          })),
          events: events.map((e) => ({
            title: e.title,
            description: e.description,
            date: e.date,
            time: e.time,
            location: e.location,
            rsvpCount: e.rsvpCount,
            maxParticipants: e.maxParticipants,
          })),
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

      if (!response.ok) throw new Error("Failed to get answer");

      const data = await response.json();
      setAnswer(data.answer || "No answer available.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to get answer. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  };

  const suggestions = [
    "What events are coming up?",
    "What was the latest announcement?",
    "How many people are attending the next event?",
  ];

  return (
    <div className="rounded-xl border border-accent/20 bg-accent/5 p-5">
      <div className="flex items-center gap-2 mb-3">
        <Bot size={18} className="text-accent" />
        <h4 className="font-display font-semibold text-card-foreground">
          Ask about {clubName}
        </h4>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder={`Ask anything about ${clubName}...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="pl-8 pr-3"
          />
        </div>
        <Button size="icon" onClick={askQuestion} disabled={loading || !query.trim()}>
          {loading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Send size={16} />
          )}
        </Button>
      </div>

      {/* Quick suggestions */}
      {!answer && !loading && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => {
                setQuery(s);
              }}
              className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Loader2 size={14} className="animate-spin" />
            Thinking...
          </motion.div>
        )}

        {answer && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-lg border border-border bg-card p-4"
          >
            <div className="flex items-start gap-2">
              <Bot size={16} className="text-accent mt-0.5 shrink-0" />
              <p className="text-sm text-card-foreground leading-relaxed whitespace-pre-wrap">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClubQASearch;

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { clubs, categories } from "@/data/mockData";
import ClubCard from "@/components/ClubCard";
import AIRecommendations from "@/components/AIRecommendations";
import Layout from "@/components/Layout";

const Discover = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = clubs.filter((club) => {
    const matchSearch =
      club.name.toLowerCase().includes(search.toLowerCase()) ||
      club.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory ? club.category === activeCategory : true;
    return matchSearch && matchCategory;
  });

  return (
    <Layout>
      <div className="container py-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="font-display text-3xl font-bold text-foreground">
            Discover Clubs
          </h1>
          <p className="mt-1 text-muted-foreground">
            Find your community on campus
          </p>

          {/* Search */}
          <div className="relative mt-6 max-w-md">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search clubs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Category filters */}
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge
              variant={activeCategory === null ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setActiveCategory(null)}
            >
              All
            </Badge>
            {categories.map((cat) => (
              <Badge
                key={cat.id}
                variant={activeCategory === cat.id ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() =>
                  setActiveCategory(activeCategory === cat.id ? null : cat.id)
                }
              >
                {cat.emoji} {cat.label}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* AI Recommendations */}
        <div className="mt-8">
          <AIRecommendations />
        </div>

        {/* Results */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((club, i) => (
            <ClubCard key={club.id} club={club} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-muted-foreground">
            No clubs found. Try a different search or category.
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Discover;

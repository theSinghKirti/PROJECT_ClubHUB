import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Users, Calendar, Megaphone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clubs, events } from "@/data/mockData";
import ClubCard from "@/components/ClubCard";
import Layout from "@/components/Layout";

const stats = [
  { label: "Active Clubs", value: "50+", icon: Users },
  { label: "Events This Month", value: "24", icon: Calendar },
  { label: "Students Connected", value: "1.2K", icon: Megaphone },
];

const Index = () => {
  const featuredClubs = clubs.slice(0, 3);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container relative py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles size={14} />
              Your campus, organized
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-foreground md:text-6xl">
              One place for{" "}
              <span className="text-gradient-hero">every club</span> on campus
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed md:text-xl">
              Discover clubs, join events, stay in the loop. No more scattered
              WhatsApp groups and lost Google Forms.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/discover">
                  Explore Clubs <ArrowRight size={16} className="ml-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/dashboard">My Dashboard</Link>
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-16 grid grid-cols-3 gap-4 max-w-lg"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <stat.icon size={18} className="text-primary" />
                </div>
                <div className="font-display text-2xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Clubs */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Popular Clubs
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Jump into what's trending on campus
              </p>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/discover" className="text-primary">
                View all <ArrowRight size={14} className="ml-1" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredClubs.map((club, i) => (
              <ClubCard key={club.id} club={club} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-gradient-hero p-10 text-center md:p-16"
          >
            <h2 className="font-display text-2xl font-bold text-primary-foreground md:text-3xl">
              Ready to start your own club?
            </h2>
            <p className="mt-3 text-primary-foreground/80 max-w-md mx-auto">
              Create your club in minutes. Add members, post events, and build your community.
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="mt-6"
            >
              Create a Club
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-lg">🎓</span>
            <span className="font-display text-sm font-semibold text-foreground">
              Club<span className="text-primary">Hub</span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Built for students, by students. © 2026
          </p>
        </div>
      </footer>
    </Layout>
  );
};

export default Index;

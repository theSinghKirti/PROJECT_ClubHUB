import { motion } from "framer-motion";
import { Plus, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clubs, events } from "@/data/mockData";
import ClubCard from "@/components/ClubCard";
import EventCard from "@/components/EventCard";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const myClubs = clubs.filter((c) => c.isJoined);
  const myEvents = events.filter((e) =>
    myClubs.some((c) => c.id === e.clubId)
  );

  return (
    <Layout>
      <div className="container py-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">
                My Dashboard
              </h1>
              <p className="mt-1 text-muted-foreground">
                Your clubs and upcoming events at a glance
              </p>
            </div>
            <Button>
              <Plus size={16} className="mr-1" /> Create Club
            </Button>
          </div>
        </motion.div>

        {/* My Clubs */}
        <section className="mt-8">
          <h2 className="font-display text-xl font-semibold text-foreground mb-4">
            My Clubs
          </h2>
          {myClubs.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {myClubs.map((club, i) => (
                <ClubCard key={club.id} club={club} index={i} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border p-12 text-center">
              <p className="text-muted-foreground">
                You haven't joined any clubs yet.
              </p>
              <Button variant="outline" className="mt-3" asChild>
                <Link to="/discover">Discover Clubs</Link>
              </Button>
            </div>
          )}
        </section>

        {/* Upcoming Events */}
        <section className="mt-10">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={18} className="text-primary" />
            <h2 className="font-display text-xl font-semibold text-foreground">
              Upcoming Events
            </h2>
          </div>
          {myEvents.length > 0 ? (
            <div className="space-y-3 max-w-2xl">
              {myEvents.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-muted-foreground">
              No upcoming events from your clubs.
            </p>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default Dashboard;

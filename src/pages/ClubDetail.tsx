import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Users, Shield, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { clubs, events, announcements, categories } from "@/data/mockData";
import EventCard from "@/components/EventCard";
import AnnouncementCard from "@/components/AnnouncementCard";
import ClubQASearch from "@/components/ClubQASearch";
import Layout from "@/components/Layout";
import { useState } from "react";

const ClubDetail = () => {
  const { id } = useParams();
  const club = clubs.find((c) => c.id === id);
  const clubEvents = events.filter((e) => e.clubId === id);
  const clubAnnouncements = announcements.filter((a) => a.clubId === id);
  const category = categories.find((c) => c.id === club?.category);
  const [joined, setJoined] = useState(club?.isJoined ?? false);

  if (!club) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <p className="text-muted-foreground">Club not found.</p>
          <Button variant="ghost" className="mt-4" asChild>
            <Link to="/discover">Back to Discover</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-8">
        <Link
          to="/discover"
          className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={14} /> Back to clubs
        </Link>

        {/* Club Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-card md:p-8"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-3xl">
                {club.logoEmoji}
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-card-foreground md:text-3xl">
                  {club.name}
                </h1>
                <div className="mt-1 flex items-center gap-2">
                  {category && (
                    <Badge variant="secondary">
                      {category.emoji} {category.label}
                    </Badge>
                  )}
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users size={13} /> {club.memberCount} members
                  </span>
                </div>
              </div>
            </div>

            <Button
              size="lg"
              variant={joined ? "outline" : "default"}
              onClick={() => setJoined(!joined)}
            >
              {joined
                ? "Joined ✓"
                : club.joinType === "open"
                ? "Join Club"
                : "Request to Join"}
            </Button>
          </div>

          <p className="mt-4 text-muted-foreground leading-relaxed max-w-2xl">
            {club.description}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Shield size={13} />
            <span>Managed by {club.adminName}</span>
          </div>
        </motion.div>

        {/* AI Q&A */}
        <div className="mt-6">
          <ClubQASearch
            clubName={club.name}
            events={clubEvents}
            announcements={clubAnnouncements}
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="events" className="mt-6">
          <TabsList>
            <TabsTrigger value="events">
              Events ({clubEvents.length})
            </TabsTrigger>
            <TabsTrigger value="announcements">
              Announcements ({clubAnnouncements.length})
            </TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
          </TabsList>

          <TabsContent value="events" className="mt-4">
            {clubEvents.length > 0 ? (
              <div className="space-y-3">
                {clubEvents.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </div>
            ) : (
              <p className="py-12 text-center text-muted-foreground">
                No upcoming events yet.
              </p>
            )}
          </TabsContent>

          <TabsContent value="announcements" className="mt-4">
            {clubAnnouncements.length > 0 ? (
              <div className="space-y-3">
                {clubAnnouncements.map((a, i) => (
                  <AnnouncementCard key={a.id} announcement={a} index={i} />
                ))}
              </div>
            ) : (
              <p className="py-12 text-center text-muted-foreground">
                No announcements yet.
              </p>
            )}
          </TabsContent>

          <TabsContent value="members" className="mt-4">
            <div className="rounded-xl border border-border bg-card p-8 text-center">
              <Users size={32} className="mx-auto text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">
                {joined
                  ? `${club.memberCount} members in this club. Full member directory coming soon.`
                  : "Join the club to see members."}
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default ClubDetail;

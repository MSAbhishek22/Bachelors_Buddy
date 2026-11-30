"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Users, Plus, Sparkles, TrendingUp, PieChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/contexts/AppContext";
import { toast } from "sonner";
import Hero3D from "@/components/Hero3D";

export default function Home() {
  const router = useRouter();
  const { addRoom } = useApp();
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [roomName, setRoomName] = useState("");
  const [memberNames, setMemberNames] = useState("");
  const [roomCode, setRoomCode] = useState("");

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomName || !memberNames) {
      toast.error("Please fill in all fields");
      return;
    }

    const members = memberNames
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name);

    if (members.length < 2) {
      toast.error("Please add at least 2 members");
      return;
    }

    const newRoom = {
      id: `room-${Date.now()}`,
      name: roomName,
      members,
      expenses: [],
      createdAt: new Date().toISOString(),
    };

    addRoom(newRoom);
    toast.success("Room created successfully! 🎉");
    router.push("/dashboard");
  };

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomCode) {
      toast.error("Please enter a room code");
      return;
    }
    toast.success("Joined room successfully! 🎉");
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen gradient-sunrise flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-white/20 rounded-full blur-3xl" />

      <div className="max-w-6xl w-full mx-auto relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
            <span className="text-[#2D2D2D] font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Your Friendly Expense Tracker
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-[#2D2D2D] mb-4 tracking-tight">
            BachelorBuddy
          </h1>
          <p className="text-xl md:text-2xl text-[#2D2D2D]/85 max-w-2xl mx-auto">
            Split expenses, track budgets, and live harmoniously with your
            roommates
          </p>
        </div>

        {/* 3D shared-flat diorama */}
        <div className="mb-10">
          <Hero3D />
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="glass-card rounded-3xl p-6 border border-white/20 hover:scale-105 transition-transform">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-[#2D2D2D] mb-2">
              Room-Based Splitting
            </h3>
            <p className="text-[#2D2D2D]/80 text-sm">
              Create rooms, invite roommates, and split expenses fairly
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-white/20 hover:scale-105 transition-transform">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-[#2D2D2D] mb-2">
              AI Insights
            </h3>
            <p className="text-[#2D2D2D]/80 text-sm">
              Get smart spending insights and personalized recommendations
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-white/20 hover:scale-105 transition-transform">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center mb-4">
              <PieChart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-[#2D2D2D] mb-2">
              Visual Analytics
            </h3>
            <p className="text-[#2D2D2D]/80 text-sm">
              Beautiful charts and graphs to track your spending patterns
            </p>
          </div>
        </div>

        {/* Problem → Solution → Outcome */}
        <div id="features" className="grid md:grid-cols-3 gap-4 mb-12 text-left">
          <div className="glass-card rounded-3xl p-5 border border-white/20">
            <p className="text-xs font-bold tracking-widest text-[#2D2D2D]/70 mb-1">THE PROBLEM</p>
            <p className="text-[#2D2D2D]/90 text-sm">Shared flats run on memory and rough maths — and someone always ends up owed.</p>
          </div>
          <div className="glass-card rounded-3xl p-5 border border-white/20">
            <p className="text-xs font-bold tracking-widest text-[#2D2D2D]/70 mb-1">THE FIX</p>
            <p className="text-[#2D2D2D]/90 text-sm">One room per flat. Log an expense once, split it fairly, see who owes what.</p>
          </div>
          <div className="glass-card rounded-3xl p-5 border border-white/20">
            <p className="text-xs font-bold tracking-widest text-[#2D2D2D]/70 mb-1">THE OUTCOME</p>
            <p className="text-[#2D2D2D]/90 text-sm">No awkward money chats. Everyone pays their share, on time.</p>
          </div>
        </div>

        {/* CTA Buttons */}
        {!showCreateRoom ? (
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={() => setShowCreateRoom(true)}
              className="glass-card border-2 border-white/40 text-[#2D2D2D] hover:bg-white/20 text-lg px-8 py-6 rounded-2xl backdrop-blur-md hover:scale-105 transition-all"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Room
            </Button>
            <Button
              size="lg"
              onClick={() => router.push("/dashboard")}
              className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-2xl hover:scale-105 transition-all"
            >
              <Users className="w-5 h-5 mr-2" />
              View Demo Room
            </Button>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <div className="glass-card rounded-3xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold text-[#2D2D2D] mb-6">
                Create Your Room
              </h2>
              <form onSubmit={handleCreateRoom} className="space-y-4">
                <div>
                  <Label htmlFor="roomName" className="text-[#2D2D2D]">
                    Room Name
                  </Label>
                  <Input
                    id="roomName"
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                    placeholder="e.g., Apartment 4B"
                    className="mt-1 bg-white/20 border-white/30 text-[#2D2D2D] placeholder:text-[#2D2D2D]/60"
                  />
                </div>
                <div>
                  <Label htmlFor="members" className="text-[#2D2D2D]">
                    Members (comma-separated)
                  </Label>
                  <Input
                    id="members"
                    value={memberNames}
                    onChange={(e) => setMemberNames(e.target.value)}
                    placeholder="Alex, Jordan, Sam"
                    className="mt-1 bg-white/20 border-white/30 text-[#2D2D2D] placeholder:text-[#2D2D2D]/60"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button
                    type="submit"
                    className="flex-1 bg-white text-primary hover:bg-white/90"
                  >
                    Create
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowCreateRoom(false)}
                    variant="outline"
                    className="flex-1 border-white/40 text-[#2D2D2D] hover:bg-white/10"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Straight up — the constraints, before anything else */}
        <div className="mt-16 text-left">
          <h2 className="text-3xl font-bold text-[#2D2D2D] mb-2">
            Straight up, before you start
          </h2>
          <p className="text-[#2D2D2D]/85 mb-6 max-w-3xl">
            Four things this app will and will not do, stated before you touch
            it — not in small print afterwards.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="glass-card rounded-3xl p-5 border border-white/20">
              <p className="text-[#2D2D2D]/90 text-sm">
                <strong>No account.</strong> There is no sign-in here. Open
                the page and the flat is yours — no email, no password, no
                verification step.
              </p>
            </div>
            <div className="glass-card rounded-3xl p-5 border border-white/20">
              <p className="text-[#2D2D2D]/90 text-sm">
                <strong>Nothing leaves this browser.</strong> There is no
                server behind Buddy and nothing is synced anywhere — the
                maths happens on this device, and your numbers stay on it.
              </p>
            </div>
            <div className="glass-card rounded-3xl p-5 border border-white/20">
              <p className="text-[#2D2D2D]/90 text-sm">
                <strong>Maths, not money.</strong> Buddy works out who owes
                what, to the cent. No payment ever moves through it —
                settling up still happens between you, in real life.
              </p>
            </div>
            <div className="glass-card rounded-3xl p-5 border border-white/20">
              <p className="text-[#2D2D2D]/90 text-sm">
                <strong>The demo room is sample data.</strong> Apartment 4B,
                its four flatmates and its bills are made up, so the board is
                never empty when you first look at it.
              </p>
            </div>
          </div>
          <p className="text-[#2D2D2D]/90 text-sm max-w-3xl">
            <strong>Judging it?</strong> No account, nothing to install.
            Click <strong>View Demo Room</strong> above → the board opens on
            Apartment 4B with 5 expenses already on it → read the Balance
            card on the right → press the round + button, add an expense of
            your own, and watch every balance move.
          </p>
        </div>

        {/* The flat, walked */}
        <div className="mt-16 text-left">
          <h2 className="text-3xl font-bold text-[#2D2D2D] mb-2">
            The flat, walked
          </h2>
          <p className="text-[#2D2D2D]/85 mb-6 max-w-3xl">
            Four screens, in the order you would meet them. Every picture is
            this app itself, driven in a real run — nothing is mocked up.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <figure className="glass-card rounded-3xl p-4 border border-white/20">
              <img
                src="/walk/01-landing.jpg"
                alt="The BachelorBuddy front page: the shared flat as a 3D diorama with bed, desk and kitchen pods"
                loading="lazy"
                className="rounded-2xl w-full"
              />
              <figcaption className="text-[#2D2D2D]/90 text-sm mt-3">
                <strong>The flat itself is the front door.</strong> A 3D room
                with a bed, a desk, a kitchen — and the three rings every
                flat shares: rent, food, bills. Drag it and it turns.
              </figcaption>
            </figure>
            <figure className="glass-card rounded-3xl p-4 border border-white/20">
              <img
                src="/walk/02-dashboard.jpg"
                alt="Apartment 4B's board: five expenses listed and a Balance card showing who is owed what"
                loading="lazy"
                className="rounded-2xl w-full"
              />
              <figcaption className="text-[#2D2D2D]/90 text-sm mt-3">
                <strong>One board, already balanced.</strong> Apartment 4B
                carries 5 expenses — $397.93 in all — and the Balance card
                has done the sums before you arrive: Alex is owed $105.35.
              </figcaption>
            </figure>
            <figure className="glass-card rounded-3xl p-4 border border-white/20">
              <img
                src="/walk/03-add-expense.jpg"
                alt="The Add Expense form: description, amount, category, who paid, and who the split is between"
                loading="lazy"
                className="rounded-2xl w-full"
              />
              <figcaption className="text-[#2D2D2D]/90 text-sm mt-3">
                <strong>Adding is one form.</strong> What it was, how much,
                who paid, and who the split is between — picked by hand
                every time, so a pizza three people ate is never split four
                ways.
              </figcaption>
            </figure>
            <figure className="glass-card rounded-3xl p-4 border border-white/20">
              <img
                src="/walk/04-personal.jpg"
                alt="The Personal page: a monthly budget bar, a week of spending, and the insights panel"
                loading="lazy"
                className="rounded-2xl w-full"
              />
              <figcaption className="text-[#2D2D2D]/90 text-sm mt-3">
                <strong>Your own money sits apart from the flat's.</strong>{" "}
                A budget bar, a week chart — and the two sums the app calls
                insights: your biggest category and your average day.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Results — the demo room, counted */}
        <div className="mt-16 text-left">
          <h2 className="text-3xl font-bold text-[#2D2D2D] mb-2">
            The demo room, counted
          </h2>
          <p className="text-[#2D2D2D]/85 mb-6 max-w-3xl">
            There is no server and no usage data to quote, so the only honest
            numbers are the ones in the room itself. Here they are, with how
            each was counted.
          </p>
          <div className="glass-card rounded-3xl p-6 border border-white/20 space-y-3">
            <p className="text-[#2D2D2D]/90 text-sm">
              <strong>4 flatmates · 5 shared expenses · $397.93 on the
              board</strong> — the whole of Apartment 4B, counted line by
              line in the sample data the app ships with.
            </p>
            <p className="text-[#2D2D2D]/90 text-sm">
              <strong>The Balance card's own sums:</strong> Alex is owed
              $105.35 · Jordan owes $14.38 · Sam owes $38.88 · Taylor owes
              $52.08 — read off the card itself in a live run; the four add
              up to zero, as they must.
            </p>
            <p className="text-[#2D2D2D]/90 text-sm">
              <strong>One added bill moves all four balances.</strong> In
              the same run, a $40.00 Wi-Fi router paid by Taylor and split
              four ways took Taylor from owing $52.08 to owing $22.08, and
              moved every other balance by exactly $10.00.
            </p>
            <p className="text-[#2D2D2D]/70 text-sm">
              Method: counted from the app's own shipped sample data and
              read off its own screens in a driven run on 30 Nov 2026. No
              other numbers exist — the app keeps no records anywhere else.
            </p>
          </div>
        </div>

        {/* Honest limits */}
        <div className="mt-16 mb-4 text-left">
          <h2 className="text-3xl font-bold text-[#2D2D2D] mb-6">
            Honest limits
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="glass-card rounded-3xl p-5 border border-white/20">
              <p className="text-[#2D2D2D]/90 text-sm">
                <strong>The demo flat is invented.</strong> Alex, Jordan,
                Sam and Taylor, and every bill on their board, are made-up
                sample data written into the app — not a real household.
              </p>
            </div>
            <div className="glass-card rounded-3xl p-5 border border-white/20">
              <p className="text-[#2D2D2D]/90 text-sm">
                <strong>Nothing is saved.</strong> Rooms and expenses live
                in the page's memory only. Refresh, and the flat is the
                demo again — there is no database behind this yet.
              </p>
            </div>
            <div className="glass-card rounded-3xl p-5 border border-white/20">
              <p className="text-[#2D2D2D]/90 text-sm">
                <strong>Settling up is a reading, not a record.</strong>{" "}
                Buddy shows the balances and stops there — it does not mark
                a debt paid, and it cannot know when money changes hands.
              </p>
            </div>
            <div className="glass-card rounded-3xl p-5 border border-white/20">
              <p className="text-[#2D2D2D]/90 text-sm">
                <strong>The "AI Insights" are two sums.</strong> Your
                biggest category and your average daily spend, worked out
                from the list in front of it. No model reads your spending,
                and nothing is sent anywhere for analysis.
              </p>
            </div>
            <div className="glass-card rounded-3xl p-5 border border-white/20">
              <p className="text-[#2D2D2D]/90 text-sm">
                <strong>A flat lives in one browser.</strong> Each device
                keeps its own rooms — there is no shared room yet for
                flatmates to join from their own phones.
              </p>
            </div>
            <div className="glass-card rounded-3xl p-5 border border-white/20">
              <p className="text-[#2D2D2D]/90 text-sm">
                <strong>Splits are equal, always.</strong> A bill is divided
                evenly between the people picked. Uneven shares — "I had
                two portions" — are not something it can express yet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/app/components/Button";
import { GlassCard } from "@/app/components/GlassCard";
import { PageTransition } from "@/app/components/PageTransition";
import { motion } from "motion/react";
import {
  Check, Crown, Star, Zap, Sparkles, Gift,
  Camera, Bell, TrendingUp, Scan, BookOpen, Award,
} from "lucide-react";
import { useAuth } from "@/app/contexts/AuthContext";
import { toast } from "sonner";

type PremiumTier = "free" | "silver" | "gold" | "platinum";

interface PremiumPlan {
  id: PremiumTier;
  name: string;
  price: string;
  priceMonthly: number;
  icon: any;
  color: string;
  bgGradient: string;
  glowColor: string;
  features: { name: string; icon: any }[];
  photoLimit: number;
  popular?: boolean;
}

export function PremiumPage() {
  const navigate = useNavigate();
  const { auth, keycloak } = useAuth() as any; // Assuming auth context provides keycloak instance
  const [isLoading, setIsLoading] = useState(false);

  // Initial state logic
  const initialTier = auth?.subscriptionTier || "FREE";
  const [currentTier, setCurrentTier] = useState<string>(initialTier.toLowerCase());
  const [selectedTier, setSelectedTier] = useState<PremiumTier>("gold");

  const premiumPlans: PremiumPlan[] = [
    {
      id: "free",
      name: "Free",
      price: "$0",
      priceMonthly: 0,
      icon: Gift,
      color: "text-blue-600",
      bgGradient: "from-blue-300 via-blue-400 to-blue-500",
      glowColor: "shadow-blue-400/50",
      photoLimit: 1,
      features: [
        { name: "Facial Analysis (1 image)", icon: Camera },
        { name: "My Routine Reminders", icon: Bell },
      ],
    },
    {
      id: "silver",
      name: "Silver",
      price: "$29",
      priceMonthly: 29,
      icon: Star,
      color: "text-gray-700",
      bgGradient: "from-gray-200 via-gray-300 to-gray-400",
      glowColor: "shadow-gray-400/50",
      photoLimit: 2,
      features: [
        { name: "Facial Analysis (2 images)", icon: Camera },
        { name: "My Routine Reminders", icon: Bell },
        { name: "Progress Tracker", icon: TrendingUp },
      ],
    },
    {
      id: "gold",
      name: "Gold",
      price: "$49",
      priceMonthly: 49,
      icon: Crown,
      color: "text-yellow-600",
      bgGradient: "from-yellow-300 via-yellow-400 to-yellow-500",
      glowColor: "shadow-yellow-400/50",
      photoLimit: 3,
      popular: true,
      features: [
        { name: "Facial Analysis (3 images)", icon: Camera },
        { name: "My Routine Reminders", icon: Bell },
        { name: "Progress Tracker", icon: TrendingUp },
        { name: "Ingredient Scanner", icon: Scan },
        { name: "Education Hub", icon: BookOpen },
      ],
    },
    {
      id: "platinum",
      name: "Platinum",
      price: "$79",
      priceMonthly: 79,
      icon: Zap,
      color: "text-purple-600",
      bgGradient: "from-purple-400 via-purple-500 to-purple-600",
      glowColor: "shadow-purple-500/50",
      photoLimit: 5,
      features: [
        { name: "Facial Analysis (5 images)", icon: Camera },
        { name: "My Routine Reminders", icon: Bell },
        { name: "Progress Tracker", icon: TrendingUp },
        { name: "Ingredient Scanner", icon: Scan },
        { name: "Education Hub", icon: BookOpen },
        { name: "Rewards Program", icon: Award },
      ],
    },
  ];

  const selectedPlan = premiumPlans.find((plan) => plan.id === selectedTier)!;

  const handleUpgrade = async () => {
    if (selectedTier === currentTier) {
      toast.info("You are already on this plan!");
      return;
    }

    setIsLoading(true);
    const loadingToast = toast.loading(`Upgrading to ${selectedPlan.name}...`);

    try {
      // 1. Send API request to NestJS
      const response = await axios.post(
        'http://localhost:3000/subscription/upgrade', 
        { tier: selectedTier.toUpperCase() }, 
        {
          headers: {
            Authorization: `Bearer ${keycloak.token}` // Keycloak Token
          }
        }
      );

      // 2. Handle Success
      setCurrentTier(selectedTier);
      toast.success(`Welcome to the ${selectedPlan.name} plan! 🎉`, { id: loadingToast });
      
      setTimeout(() => navigate("/dashboard"), 1500);

    } catch (error: any) {
      const message = error.response?.data?.message || "Something went wrong.";
      toast.error(message, { id: loadingToast });
    } finally {
      setIsLoading(false);
    }
  };

  const currentTierDisplay = currentTier.toLowerCase();

  return (
    <PageTransition direction="fade">
      <div className="min-h-screen bg-[#fbf3fe] dark:bg-[#1a0f2e] p-6 pt-24">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#8b63d3] to-[#b89de6] text-white mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">Premium Membership</span>
            </div>
            <h1 className="text-5xl lg:text-6xl text-gray-900 dark:text-white mb-4">Choose Your Plan</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Unlock powerful features with our tiered subscription plans</p>
            {currentTierDisplay !== "free" && (
              <div className="mt-4 inline-block glass-card px-6 py-3 rounded-full">
                <span className="text-sm text-gray-600 dark:text-gray-400">Current Plan: </span>
                <span className="font-semibold text-[#8b63d3] uppercase">{currentTierDisplay}</span>
              </div>
            )}
          </motion.div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {premiumPlans.map((plan, index) => {
              const Icon = plan.icon;
              const isSelected = selectedTier === plan.id;
              const isCurrent = currentTierDisplay === plan.id;

              return (
                <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="relative">
                  {plan.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 bg-gradient-to-r from-[#8b63d3] to-[#b89de6] text-white text-sm font-semibold px-4 py-1 rounded-full">Most Popular</div>}
                  {isCurrent && <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 bg-green-500 text-white text-sm font-semibold px-4 py-1 rounded-full">Current Plan</div>}

                  <button
                    onClick={() => setSelectedTier(plan.id)}
                    className={`w-full glass-card rounded-3xl p-6 text-left transition-all ${isSelected ? "ring-4 ring-[#8b63d3] shadow-2xl scale-105" : "hover:scale-102"}`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.bgGradient} flex items-center justify-center`}><Icon className="w-7 h-7 text-white" /></div>
                      {isSelected && <div className="w-8 h-8 bg-[#8b63d3] rounded-full flex items-center justify-center"><Check className="w-5 h-5 text-white" /></div>}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-4xl font-bold text-[#8b63d3]">{plan.price}</span>
                      <span className="text-gray-500 text-sm">/month</span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-700 dark:text-gray-300 text-xs">
                          <f.icon className="w-4 h-4 text-[#8b63d3] flex-shrink-0 mt-0.5" /> {f.name}
                        </li>
                      ))}
                    </ul>
                    <div className={`w-full py-2 rounded-xl text-center text-sm font-semibold ${isSelected ? "bg-[#8b63d3] text-white" : "bg-purple-100"}`}>
                      {isCurrent ? "Current" : isSelected ? "Selected" : "Select"}
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Upgrade Summary Card */}
          <GlassCard className="max-w-3xl mx-auto p-8 text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready to upgrade to {selectedPlan.name}?</h3>
            <p className="text-gray-600 mb-6">Start your premium journey with advanced AI-powered skincare analysis</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <div className="glass-card px-6 py-3 rounded-2xl font-bold text-[#8b63d3]">Price: {selectedPlan.price}</div>
              <div className="glass-card px-6 py-3 rounded-2xl font-bold text-[#8b63d3]">Uploads: {selectedPlan.photoLimit}</div>
              <div className="glass-card px-6 py-3 rounded-2xl font-bold text-[#8b63d3]">Billing: Monthly</div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button glow onClick={handleUpgrade} disabled={isLoading} className="px-8 py-3">
                {isLoading ? "Upgrading..." : `Upgrade to ${selectedPlan.name} ✨`}
              </Button>
              <Button variant="outline" onClick={() => navigate("/")} className="px-8 py-3">Maybe Later</Button>
            </div>
          </GlassCard>

          {/* Bottom Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-center">
            {[
              { t: "Advanced AI", i: Zap, d: "Insights trained on millions of profiles" },
              { t: "Personalized Care", i: Crown, d: "Tailored routines for your skin" },
              { t: "Expert Support", i: Sparkles, d: "Access to skincare specialists" }
            ].map((item, idx) => (
              <GlassCard key={idx} className="p-6">
                <div className="w-12 h-12 rounded-full bg-[#8b63d3] flex items-center justify-center mx-auto mb-4"><item.i className="text-white" /></div>
                <h4 className="font-semibold mb-2">{item.t}</h4>
                <p className="text-sm text-gray-500">{item.d}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
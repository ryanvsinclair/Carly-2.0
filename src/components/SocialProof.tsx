import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Heart, Calendar, MapPin } from "lucide-react";
import { jade, gold } from "@/data/mockData";

interface SocialProofNotification {
  id: string;
  type: "like" | "testdrive" | "purchase";
  userName: string;
  carName: string;
  location: string;
  timeAgo: string;
}

const mockNotifications: SocialProofNotification[] = [
  {
    id: "1",
    type: "like",
    userName: "Sarah M.",
    carName: "2023 Tesla Model 3",
    location: "Los Angeles, CA",
    timeAgo: "2 minutes ago",
  },
  {
    id: "2",
    type: "testdrive",
    userName: "Michael R.",
    carName: "2024 BMW X5",
    location: "San Francisco, CA",
    timeAgo: "5 minutes ago",
  },
  {
    id: "3",
    type: "purchase",
    userName: "Jessica L.",
    carName: "2023 Mercedes C-Class",
    location: "San Diego, CA",
    timeAgo: "8 minutes ago",
  },
  {
    id: "4",
    type: "like",
    userName: "David K.",
    carName: "2024 Audi A4",
    location: "Seattle, WA",
    timeAgo: "12 minutes ago",
  },
  {
    id: "5",
    type: "testdrive",
    userName: "Emily P.",
    carName: "2023 Porsche 911",
    location: "Miami, FL",
    timeAgo: "15 minutes ago",
  },
];

const SocialProof = () => {
  const [currentNotification, setCurrentNotification] = useState<SocialProofNotification | null>(null);
  const [notificationIndex, setNotificationIndex] = useState(0);

  useEffect(() => {
    // Show first notification after 3 seconds
    const initialTimer = setTimeout(() => {
      setCurrentNotification(mockNotifications[0]);
    }, 3000);

    return () => clearTimeout(initialTimer);
  }, []);

  useEffect(() => {
    if (currentNotification) {
      // Hide notification after 5 seconds
      const hideTimer = setTimeout(() => {
        setCurrentNotification(null);
      }, 5000);

      // Show next notification after 12 seconds
      const nextTimer = setTimeout(() => {
        const nextIndex = (notificationIndex + 1) % mockNotifications.length;
        setNotificationIndex(nextIndex);
        setCurrentNotification(mockNotifications[nextIndex]);
      }, 12000);

      return () => {
        clearTimeout(hideTimer);
        clearTimeout(nextTimer);
      };
    }
  }, [currentNotification, notificationIndex]);

  const getIcon = (type: string) => {
    switch (type) {
      case "like":
        return <Heart className="w-4 h-4" fill={jade} color={jade} />;
      case "testdrive":
        return <Calendar className="w-4 h-4" color={gold} />;
      case "purchase":
        return <Users className="w-4 h-4" color={jade} />;
      default:
        return <Heart className="w-4 h-4" color={jade} />;
    }
  };

  const getActionText = (type: string) => {
    switch (type) {
      case "like":
        return "saved";
      case "testdrive":
        return "scheduled a test drive for";
      case "purchase":
        return "just purchased";
      default:
        return "interacted with";
    }
  };

  return (
    <AnimatePresence>
      {currentNotification && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-6 left-6 z-50 max-w-sm"
        >
          <div
            className="bg-neutral-900/95 backdrop-blur-lg border border-neutral-800 rounded-2xl shadow-2xl p-4 pr-6"
            style={{
              boxShadow: `0 8px 32px rgba(0, 168, 107, 0.15)`,
            }}
          >
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: "rgba(0, 168, 107, 0.15)",
                  border: `1px solid ${jade}40`,
                }}
              >
                {getIcon(currentNotification.type)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-white font-semibold text-sm">
                    {currentNotification.userName}
                  </span>
                  <span className="text-neutral-500 text-xs">
                    {currentNotification.timeAgo}
                  </span>
                </div>
                <p className="text-neutral-300 text-sm leading-relaxed">
                  {getActionText(currentNotification.type)}{" "}
                  <span className="font-medium" style={{ color: jade }}>
                    {currentNotification.carName}
                  </span>
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <MapPin className="w-3 h-3 text-neutral-500" />
                  <span className="text-neutral-500 text-xs">
                    {currentNotification.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SocialProof;

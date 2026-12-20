
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Truck,
  Users,
  Wallet,
  Bus,
  FileText,
  Bell,
  CheckCheck,
  CircleDot,
  Clock3,
  Trash2,
} from "lucide-react";

type Notification = {
  id: number;
  category: string;
  title: string;
  time: string;
  priority: "Normal" | "High" | "Low";
  unread: boolean;
  type: "order" | "driver" | "salary" | "vehicle" | "report";
};

const initialNotifications: Notification[] = [
  {
    id: 1,
    category: "Orders",
    title: "Order ORD-1248 delivered successfully",
    time: "2 min ago",
    priority: "Normal",
    unread: true,
    type: "order",
  },
  {
    id: 2,
    category: "Drivers",
    title: "New driver registered: Suresh Babu",
    time: "12 min ago",
    priority: "Normal",
    unread: true,
    type: "driver",
  },
  {
    id: 3,
    category: "Salary",
    title: "Salary batch processed for 120 drivers",
    time: "1 hour ago",
    priority: "Low",
    unread: false,
    type: "salary",
  },
  {
    id: 4,
    category: "Vehicles",
    title: "Vehicle service due this week",
    time: "3 hours ago",
    priority: "High",
    unread: true,
    type: "vehicle",
  },
  {
    id: 5,
    category: "Reports",
    title: "Monthly delivery performance report is ready",
    time: "5 hours ago",
    priority: "Low",
    unread: false,
    type: "report",
  },
];

const iconMap = {
  order: Truck,
  driver: Users,
  salary: Wallet,
  vehicle: Bus,
  report: FileText,
};

const iconStyles = {
  order: "bg-[#fff8d9] text-[#9b7600]",
  driver: "bg-[#eaf5e9] text-[#08712d]",
  salary: "bg-[#fff7d6] text-[#a47b00]",
  vehicle: "bg-[#eaf5e9] text-[#07551e]",
  report: "bg-[#fff8df] text-[#9b7600]",
};

const tabs = [
  { label: "All", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "New", value: "new" },
];

export default function Notifications() {
  const [notifications, setNotifications] =
    useState(initialNotifications);

  const [activeTab, setActiveTab] = useState("all");

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  const filteredNotifications = useMemo(() => {
    if (activeTab === "unread") {
      return notifications.filter((item) => item.unread);
    }

    if (activeTab === "new") {
      return notifications.filter((item) =>
        ["2 min ago", "12 min ago"].includes(item.time)
      );
    }

    return notifications;
  }, [notifications, activeTab]);

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, unread: false }))
    );
  };

  const markRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, unread: false } : item
      )
    );
  };

  const removeNotification = (id: number) => {
    setNotifications((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <main className="mx-auto w-full max-w-[1400px] space-y-6 px-4 pb-4 pt-0 sm:px-6 sm:pb-6 sm:pt-1 lg:px-8 lg:pb-8 lg:pt-1">
      {/* Notification Tabs */}
      <div className="flex flex-wrap items-center gap-2.5">
        {tabs.map((tab) => {
          const count =
            tab.value === "all"
              ? notifications.length
              : tab.value === "unread"
              ? unreadCount
              : notifications.filter((item) =>
                  ["2 min ago", "12 min ago"].includes(item.time)
                ).length;

          const active = activeTab === tab.value;

          return (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                active
                  ? "bg-[#07551e] text-white shadow-md shadow-green-900/10"
                  : "border border-[#e6ece3] bg-white text-[#526052] hover:border-[#b6d7b8] hover:bg-[#f5faf4]"
              }`}
            >
              {tab.label}

              <span
                className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] font-bold ${
                  active
                    ? "bg-[#ffd000] text-[#17351e]"
                    : "bg-[#edf3eb] text-[#526052]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
        <button
          onClick={markAllRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffd000] px-5 py-2.5 text-sm font-semibold text-[#17351e] shadow-sm transition hover:bg-[#ffdf43] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck size={17} />
          Mark all as read
        </button>
      </div>

      {/* Notification List */}
      <section className="space-y-3.5">
        <AnimatePresence mode="popLayout">
          {filteredNotifications.map((item, index) => {
            const Icon = iconMap[item.type];

            return (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25, delay: index * 0.035 }}
                onClick={() => markRead(item.id)}
                className={`group relative flex cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b8d7b8] hover:shadow-[0_8px_24px_rgba(7,85,30,.07)] sm:gap-5 sm:px-5 sm:py-5 ${
                  item.unread
                    ? "border-[#dce9d9] shadow-[0_3px_12px_rgba(7,85,30,.035)]"
                    : "border-[#edf0eb]"
                }`}
              >
                {/* Unread left indicator */}
                <div
                  className={`absolute bottom-4 left-0 top-4 w-[3px] rounded-r-full ${
                    item.unread ? "bg-[#16813a]" : "bg-transparent"
                  }`}
                />

                {/* Icon */}
                <div
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl sm:h-[54px] sm:w-[54px] ${iconStyles[item.type]}`}
                >
                  <Icon size={23} strokeWidth={1.9} />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#f3f6f1] px-2.5 py-1 text-[10px] font-bold text-[#526052]">
                      {item.category}
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        item.priority === "High"
                          ? "bg-[#fff0dc] text-[#b66a00]"
                          : item.priority === "Normal"
                          ? "bg-[#eaf5e9] text-[#08712d]"
                          : "bg-[#fff8d9] text-[#927000]"
                      }`}
                    >
                      {item.priority}
                    </span>

                    {item.unread && (
                      <span className="h-2 w-2 rounded-full bg-[#16813a]" />
                    )}
                  </div>

                  <h3
                    className={`text-sm leading-6 ${
                      item.unread
                        ? "font-bold text-[#17351e]"
                        : "font-semibold text-[#536054]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#899389]">
                    <Clock3 size={12} />
                    {item.time}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex shrink-0 items-center gap-2">
                  {item.unread && (
                    <span className="hidden rounded-full bg-[#eaf5e9] px-2.5 py-1 text-[10px] font-bold text-[#08712d] sm:inline-flex">
                      New
                    </span>
                  )}

                  <button
                    aria-label="Delete notification"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeNotification(item.id);
                    }}
                    className="grid h-9 w-9 place-items-center rounded-lg text-gray-400 opacity-100 transition hover:bg-red-50 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>

        {filteredNotifications.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#dce8da] bg-white px-5 py-16 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#eaf5e9] text-[#16813a]">
              <Bell size={25} />
            </div>

            <h3 className="mt-4 text-base font-bold text-[#17351e]">
              No notifications found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              You're all caught up. Check back later for updates.
            </p>
          </div>
        )}
      </section>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#edf0eb] pt-4 text-xs text-gray-400">
        <span>
          Showing {filteredNotifications.length} notifications
        </span>
        <span className="flex items-center gap-1.5">
          <CircleDot size={12} className="text-[#16813a]" />
          Live updates
        </span>
      </div>
    </main>
  );
}

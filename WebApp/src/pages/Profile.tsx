
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  Mail,
  ShieldCheck,
  Fingerprint,
  Phone,
  MapPin,
  CheckCircle2,
  Pencil,
  LockKeyhole,
  Camera,
  Save,
  X,
  KeyRound,
  BriefcaseBusiness,
} from "lucide-react";

type Role = "admin" | "vendor";

type ProfileData = {
  name: string;
  email: string;
  role: string;
  userId: string;
  phone: string;
  address: string;
};

const initialProfiles: Record<Role, ProfileData> = {
  admin: {
    name: "Rajesh Kumar",
    email: "admin@gmail.com",
    role: "Admin",
    userId: "BGO-ADM-00142",
    phone: "+91 98765 43210",
    address: "Kadapa, Andhra Pradesh",
  },
  vendor: {
    name: "Suresh Kumar",
    email: "vendor@gmail.com",
    role: "Vendor",
    userId: "BGO-VEN-00428",
    phone: "+91 98765 43211",
    address: "Kadapa, Andhra Pradesh",
  },
};

const fields = [
  { key: "name", label: "Full Name", icon: UserRound },
  { key: "email", label: "Email Address", icon: Mail },
  { key: "phone", label: "Mobile Number", icon: Phone },
  { key: "address", label: "Address", icon: MapPin },
] as const;

export default function Profile({ role }: { role: Role }) {
  const [profile, setProfile] = useState(initialProfiles[role]);
  const [editing, setEditing] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const updateField = (key: keyof ProfileData, value: string) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const saveProfile = () => {
    setEditing(false);
  };

  const updatePassword = () => {
    if (!passwords.current || !passwords.new || !passwords.confirm) {
      alert("Please complete all password fields.");
      return;
    }

    if (passwords.new !== passwords.confirm) {
      alert("New password and confirmation do not match.");
      return;
    }

    if (passwords.new.length < 8) {
      alert("Password must contain at least 8 characters.");
      return;
    }

    alert("Connect this action to your password update API.");
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto -mt-7 w-full max-w-[1400px] space-y-7 p-4 pt-3 sm:-mt-9 sm:p-6 sm:pt-4 lg:-mt-10 lg:p-8 lg:pt-5"
    >
      {/* Profile Layout */}
      <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">

        {/* Left Profile Card */}
        <motion.aside
          whileHover={{ y: -3 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#064719] via-[#07551e] to-[#13813a] p-7 text-white shadow-[0_16px_40px_rgba(7,85,30,.14)]"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-[#ffd000]/20" />

          <div className="relative flex flex-col items-center text-center">
            <div className="relative">
              <div className="grid h-32 w-32 place-items-center rounded-full border-[5px] border-white/80 bg-white/10 text-4xl font-extrabold shadow-xl">
                {initials}
              </div>

              <button
                type="button"
                aria-label="Change profile picture"
                className="absolute bottom-1 right-0 grid h-10 w-10 place-items-center rounded-full border-[3px] border-[#07551e] bg-[#ffd000] text-[#07551e] transition hover:scale-105"
              >
                <Camera size={18} />
              </button>
            </div>

            <h2 className="mt-5 text-2xl font-bold">
              {profile.name}
            </h2>

            <p className="mt-1 text-sm text-white/70">
              {profile.email}
            </p>

            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide">
              <ShieldCheck size={15} className="text-[#ffd000]" />
              {profile.role}
            </span>

            <div className="my-7 h-px w-full bg-white/15" />

            <div className="grid w-full grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                <CheckCircle2
                  size={21}
                  className="mx-auto text-[#ffd000]"
                />
                <p className="mt-2 text-sm font-bold">Active</p>
                <p className="mt-1 text-[11px] text-white/60">
                  Account Status
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                <BriefcaseBusiness
                  size={21}
                  className="mx-auto text-[#ffd000]"
                />
                <p className="mt-2 text-sm font-bold">
                  {profile.role}
                </p>
                <p className="mt-1 text-[11px] text-white/60">
                  Account Type
                </p>
              </div>
            </div>

            <div className="mt-6 w-full rounded-2xl border border-white/10 bg-black/10 p-4 text-left">
              <p className="text-[10px] font-bold uppercase tracking-[.15em] text-white/55">
                Account ID
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-sm font-bold tracking-wide">
                  {profile.userId}
                </span>
                <Fingerprint size={19} className="text-[#ffd000]" />
              </div>
            </div>
          </div>
        </motion.aside>

        {/* Right Content */}
        <div className="min-w-0 space-y-6">

          {/* Personal Information */}
          <section className="rounded-3xl border border-[#e5ece3] bg-white p-5 shadow-[0_8px_28px_rgba(24,53,30,.045)] sm:p-7">
            <div className="flex items-center gap-3 border-b border-[#edf1eb] pb-5">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf5e9] text-[#08712d]">
                <UserRound size={21} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#17351e]">
                  Personal Information
                </h3>
                <p className="mt-0.5 text-xs text-gray-500">
                  Your personal and contact details.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {fields.map((field) => {
                const Icon = field.icon;
                return (
                  <div key={field.key} className="min-w-0">
                    <label className="mb-2 block text-xs font-semibold text-[#69776a]">
                      {field.label}
                    </label>

                    <div className={`flex min-h-[54px] items-center gap-3 rounded-xl border px-3.5 transition ${
                      editing
                        ? "border-[#b8d9ba] bg-[#fbfefb] focus-within:border-[#16813a]"
                        : "border-[#e8eee6] bg-[#fafcf9]"
                    }`}>
                      <Icon size={18} className="shrink-0 text-[#16813a]" />

                      {editing ? (
                        <input
                          aria-label={field.label}
                          type="text"
                          value={profile[field.key]}
                          onChange={(e) =>
                            updateField(field.key, e.target.value)
                          }
                          className="w-full min-w-0 bg-transparent text-sm font-semibold text-[#17351e] outline-none"
                        />
                      ) : (
                        <span className="truncate text-sm font-semibold text-[#263c2b]">
                          {profile[field.key]}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Account Information */}
          <section className="rounded-3xl border border-[#e5ece3] bg-white p-5 shadow-[0_8px_28px_rgba(24,53,30,.045)] sm:p-7">
            <div className="flex items-center gap-3 border-b border-[#edf1eb] pb-5">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff7d6] text-[#a47b00]">
                <ShieldCheck size={21} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#17351e]">
                  Account Information
                </h3>
                <p className="mt-0.5 text-xs text-gray-500">
                  Your account identification and access details.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e8eee6] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                  <Fingerprint size={16} className="text-[#16813a]" />
                  User ID
                </div>
                <p className="mt-3 text-sm font-bold text-[#17351e]">
                  {profile.userId}
                </p>
              </div>

              <div className="rounded-2xl border border-[#e8eee6] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                  <BriefcaseBusiness size={16} className="text-[#16813a]" />
                  Account Role
                </div>
                <p className="mt-3 text-sm font-bold text-[#17351e]">
                  {profile.role}
                </p>
              </div>

              <div className="rounded-2xl border border-[#e8eee6] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                  <CheckCircle2 size={16} className="text-[#16813a]" />
                  Account Status
                </div>
                <p className="mt-3 flex items-center gap-2 text-sm font-bold text-[#16813a]">
                  <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
                  Active
                </p>
              </div>

              <div className="rounded-2xl border border-[#e8eee6] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                  <LockKeyhole size={16} className="text-[#16813a]" />
                  Security
                </div>
                <p className="mt-3 text-sm font-bold text-[#17351e]">
                  Password Protected
                </p>
              </div>
            </div>
          </section>

          {/* Password Section */}
          <AnimatePresence>
            {passwordOpen && (
              <motion.section
                initial={{ opacity: 0, height: 0, y: 10 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: 10 }}
                className="overflow-hidden rounded-3xl border border-[#e5ece3] bg-white shadow-sm"
              >
                <div className="p-5 sm:p-7">
                  <div className="flex items-center gap-3 border-b border-[#edf1eb] pb-5">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff7d6] text-[#a47b00]">
                      <KeyRound size={21} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#17351e]">
                        Change Password
                      </h3>
                      <p className="text-xs text-gray-500">
                        Update your account security credentials.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {[
                      { key: "current", label: "Current Password" },
                      { key: "new", label: "New Password" },
                      { key: "confirm", label: "Confirm New Password" },
                    ].map((item) => (
                      <label key={item.key} className="block">
                        <span className="mb-2 block text-xs font-semibold text-[#69776a]">
                          {item.label}
                        </span>
                        <input
                          type="password"
                          autoComplete="new-password"
                          value={passwords[item.key as keyof typeof passwords]}
                          onChange={(e) =>
                            setPasswords((prev) => ({
                              ...prev,
                              [item.key]: e.target.value,
                            }))
                          }
                          placeholder={`Enter ${item.label.toLowerCase()}`}
                          className="w-full rounded-xl border border-[#e3eae1] bg-[#fafcf9] px-4 py-3 text-sm outline-none transition focus:border-[#16813a] focus:ring-2 focus:ring-[#16813a]/10"
                        />
                      </label>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      onClick={updatePassword}
                      className="rounded-xl bg-[#07551e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0a6a29]"
                    >
                      Update Password
                    </button>
                    <button
                      onClick={() => {
                        setPasswordOpen(false);
                        setPasswords({
                          current: "",
                          new: "",
                          confirm: "",
                        });
                      }}
                      className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="flex justify-end">
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setPasswordOpen(!passwordOpen)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ffd000] px-4 py-3 text-sm font-semibold text-[#17351e] shadow-sm transition hover:bg-[#ffdf43]"><LockKeyhole size={17}/>Change Password</button>
          {editing ? <><button onClick={() => { setProfile(initialProfiles[role]); setEditing(false); }} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"><X size={17}/>Cancel</button><button onClick={saveProfile} className="inline-flex items-center gap-2 rounded-xl bg-[#07551e] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0b6b2b]"><Save size={17}/>Save Changes</button></> : <button onClick={() => setEditing(true)} className="inline-flex items-center gap-2 rounded-xl bg-[#07551e] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0b6b2b]"><Pencil size={17}/>Edit Profile</button>}
        </div>
      </div>
    </motion.main>
  );
}

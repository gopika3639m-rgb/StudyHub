
import { useState } from "react";
import MaterialsPage from "./MaterialsPage";
import AssignmentsPage from "./AssignmentsPage";
import StridePage from "./StridePage";
import {
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  Trophy,
  CalendarDays,
  FolderOpen,
  FileText,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  Circle,
  Sparkles,
  GraduationCap,
  Target,
  Flame,
  Menu,
  X,
  Download,
  ExternalLink,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Materials", icon: BookOpen },
  { name: "Assignments", icon: ClipboardList },
  { name: "Achievements", icon: Trophy },
  { name: "Events & Hackathons", icon: CalendarDays },
  { name: "My Portfolio", icon: FolderOpen },
];

const initialAssignments = [
  { id: 1, subject: "Engineering Mathematics", task: "Unit 2 – Problem Set", due: "Tomorrow", priority: "High", done: false },
  { id: 2, subject: "Programming in C", task: "Pointer Assignment", due: "Dec 5", priority: "Medium", done: false },
  { id: 3, subject: "Engineering Chemistry", task: "Record Submission", due: "Dec 8", priority: "Low", done: true },
];

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [assignments, setAssignments] = useState(initialAssignments);
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const completedCount = assignments.filter((item) => item.done).length;

  function toggleAssignment(id) {
    setAssignments((current) =>
      current.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-slate-800">
      <div className="flex min-h-screen">
        {/* Mobile menu backdrop */}
        {menuOpen && (
          <div
            className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white px-5 py-6 transition-transform lg:static lg:translate-x-0 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <GraduationCap size={23} />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900">
                  StudyHub<span className="text-indigo-600">.</span>
                </h1>
                <p className="text-xs text-slate-400">Your student workspace</p>
              </div>
            </div>
            <button
              className="text-slate-500 lg:hidden"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={21} />
            </button>
          </div>

          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActivePage(item.name);
                    setMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                    active
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                  {item.name === "Assignments" && (
                    <span className="ml-auto rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-600">
                      {assignments.filter((a) => !a.done).length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto">
            <div className="mb-5 rounded-2xl bg-indigo-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-indigo-700">
                <Sparkles size={17} />
                <span className="text-xs font-bold">Your space, your growth</span>
              </div>
              <p className="text-xs leading-5 text-slate-500">
                Keep your learning, projects and achievements organised in one place.
              </p>
            </div>

            <button
              onClick={() => setActivePage("Settings")}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 hover:bg-slate-50"
            >
              <Settings size={19} />
              Settings
            </button>

            <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-800">
                G
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800">Your Profile</p>
                <p className="text-xs text-slate-400">Student account</p>
              </div>
              <button className="ml-auto text-slate-400" aria-label="Profile options">
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </aside>

        {/* Main area */}
        <main className="min-w-0 flex-1">
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur-md sm:px-8">
            <div className="flex items-center gap-3">
              <button
                className="text-slate-600 lg:hidden"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={23} />
              </button>
              <div>
                <p className="text-xs text-slate-400">Workspace / {activePage}</p>
                <h2 className="text-sm font-semibold text-slate-800">{activePage}</h2>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 sm:flex">
                <Search size={17} className="text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search your workspace..."
                  className="w-44 bg-transparent text-xs outline-none placeholder:text-slate-400"
                />
                <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400">
                  /
                </kbd>
              </div>
              <button
                className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Notifications"
              >
                <Bell size={20} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
              </button>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                G
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1450px] space-y-7 p-5 sm:p-8">
          {activePage === "My Materials" ? (
  <MaterialsPage search={search} />
) : activePage === "Assignments" ? (
  <AssignmentsPage />
  ) : activePage === "Achievements" ? (
  <StridePage />
) : (
  <>
            {/* Welcome */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-200/50 sm:p-9">
              <div className="relative z-10 max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-indigo-50">
                  <Sparkles size={14} />
                  YOUR PERSONAL STUDENT SPACE
                </div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Make this semester count.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-6 text-indigo-100 sm:text-base">
                  One organised space for your academics, achievements, projects and everything you're working towards.
                </p>
                <button
                  onClick={() => setActivePage("My Materials")}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
                >
                  Explore my workspace <ArrowUpRight size={17} />
                </button>
              </div>
              <div className="pointer-events-none absolute -right-8 -top-20 h-72 w-72 rounded-full border-[38px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-36 right-32 h-72 w-72 rounded-full border-[38px] border-white/10" />
              <div className="pointer-events-none absolute right-12 top-12 hidden rotate-12 text-white/15 sm:block">
                <GraduationCap size={150} strokeWidth={1} />
              </div>
            </section>

            {/* Stats */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                icon={ClipboardList}
                label="Pending assignments"
                value={assignments.filter((a) => !a.done).length}
                note="Keep your deadlines in sight"
                color="indigo"
              />
              <StatCard
                icon={BookOpen}
                label="Study materials"
                value="12"
                note="Files organised in one place"
                color="blue"
              />
              <StatCard
                icon={Trophy}
                label="STRIDE points"
                value="22"
                note="Your progress, at a glance"
                color="amber"
              />
              <StatCard
                icon={Target}
                label="Achievements"
                value="5"
                note="Certificates, projects & more"
                color="emerald"
              />
            </section>

            {/* Main grid */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              {/* Assignments */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">Assignments</h3>
                    <p className="mt-1 text-xs text-slate-400">Stay ahead of your deadlines</p>
                  </div>
                  <button
                    onClick={() => setActivePage("Assignments")}
                    className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    View all <ArrowUpRight size={15} />
                  </button>
                </div>

                <div className="mb-5 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                    <ClipboardList size={19} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-700">
                      {completedCount} of {assignments.length} completed
                    </p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-indigo-600 transition-all"
                        style={{ width: `${(completedCount / assignments.length) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-xs font-bold text-indigo-600">
                    {Math.round((completedCount / assignments.length) * 100)}%
                  </span>
                </div>

                <div className="space-y-2">
                  {assignments.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:bg-slate-50 ${
                        item.done ? "opacity-60" : ""
                      }`}
                    >
                      <button
                        onClick={() => toggleAssignment(item.id)}
                        className="text-indigo-600"
                        aria-label={item.done ? "Mark as pending" : "Mark as completed"}
                      >
                        {item.done ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                      </button>
                      <div className="min-w-0 flex-1">
                        <p className={`truncate text-sm font-semibold ${item.done ? "text-slate-400 line-through" : "text-slate-800"}`}>
                          {item.task}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">{item.subject}</p>
                      </div>
                      <div className="hidden text-right sm:block">
                        <p className="text-xs font-medium text-slate-600">{item.due}</p>
                        <p className={`mt-1 text-[10px] font-semibold ${
                          item.priority === "High" ? "text-rose-500" :
                          item.priority === "Medium" ? "text-amber-500" : "text-emerald-600"
                        }`}>
                          {item.priority} priority
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick actions */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="font-bold text-slate-900">Quick access</h3>
                <p className="mt-1 text-xs text-slate-400">Jump back into your work</p>

                <div className="mt-5 space-y-3">
                  <QuickLink
                    icon={BookOpen}
                    title="Study materials"
                    description="Notes, PDFs and resources"
                    onClick={() => setActivePage("My Materials")}
                    color="blue"
                  />
                  <QuickLink
                    icon={FileText}
                    title="My resume"
                    description="Keep your profile updated"
                    onClick={() => setActivePage("My Portfolio")}
                    color="violet"
                  />
                  <QuickLink
                    icon={Trophy}
                    title="Achievements"
                    description="Certificates and milestones"
                    onClick={() => setActivePage("Achievements")}
                    color="amber"
                  />
                  <QuickLink
                    icon={CalendarDays}
                    title="Events & hackathons"
                    description="Discover what's coming up"
                    onClick={() => setActivePage("Events & Hackathons")}
                    color="emerald"
                  />
                </div>
              </div>
            </section>

            {/* Bottom grid */}
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* STRIDE */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="rounded-lg bg-amber-100 p-2 text-amber-600">
                        <Flame size={18} />
                      </div>
                      <h3 className="font-bold text-slate-900">STRIDE progress</h3>
                    </div>
                    <p className="mt-3 text-xs text-slate-400">Your personal growth tracker</p>
                  </div>
                  <button
                    onClick={() => setActivePage("Achievements")}
                    className="text-xs font-semibold text-indigo-600"
                  >
                    View details
                  </button>
                </div>
                <div className="mt-5 flex items-end gap-2">
                  <span className="text-4xl font-bold tracking-tight text-slate-900">22</span>
                  <span className="pb-1 text-sm text-slate-400">points earned</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[31%] rounded-full bg-amber-400" />
                </div>
                <div className="mt-2 flex justify-between text-xs text-slate-400">
                  <span>Current progress</span>
                  <span>Target: 70 points</span>
                </div>
              </div>

              {/* Upcoming */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">Coming up</h3>
                    <p className="mt-1 text-xs text-slate-400">Your next important dates</p>
                  </div>
                  <CalendarDays size={20} className="text-slate-400" />
                </div>
                <div className="mt-5 flex items-center gap-4 rounded-xl bg-slate-50 p-3">
                  <div className="flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                    <span className="text-[10px] font-bold uppercase">Dec</span>
                    <span className="text-lg font-bold">05</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800">Assignment deadline</p>
                    <p className="mt-1 text-xs text-slate-400">Programming in C</p>
                  </div>
                  <Clock3 size={17} className="text-slate-400" />
                </div>
                <div className="mt-3 flex items-center gap-4 rounded-xl bg-slate-50 p-3">
                  <div className="flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
                    <span className="text-[10px] font-bold uppercase">Dec</span>
                    <span className="text-lg font-bold">12</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800">Project milestone</p>
                    <p className="mt-1 text-xs text-slate-400">Update your project portfolio</p>
                  </div>
                  <Clock3 size={17} className="text-slate-400" />
                </div>
              </div>
            </section>

            <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 py-5 text-xs text-slate-400 sm:flex-row">
              <p>© 2026 StudyHub. Built for students, by students.</p>
              <p className="flex items-center gap-1">A little more organised, every day <Sparkles size={13} /></p>
            </footer>
              </>
)}
          </div>
        </main>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, note, color }) {
  const styles = {
    indigo: "bg-indigo-50 text-indigo-600",
    blue: "bg-sky-50 text-sky-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-2.5 ${styles[color]}`}>
          <Icon size={20} />
        </div>
        <ArrowUpRight size={17} className="text-slate-300" />
      </div>
      <p className="mt-5 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
      <p className="mt-1 text-sm font-semibold text-slate-700">{label}</p>
      <p className="mt-1 text-xs text-slate-400">{note}</p>
    </div>
  );
}

function QuickLink({ icon: Icon, title, description, onClick, color }) {
  const styles = {
    blue: "bg-sky-50 text-sky-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left transition hover:border-indigo-100 hover:bg-indigo-50/40"
    >
      <div className={`rounded-xl p-2.5 ${styles[color]}`}>
        <Icon size={19} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="mt-1 text-xs text-slate-400">{description}</p>
      </div>
      <ArrowUpRight size={16} className="text-slate-300" />
    </button>
  );
}

export default App;

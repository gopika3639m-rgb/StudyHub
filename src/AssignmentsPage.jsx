
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  ClipboardList,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Trash2,
  Circle,
  X,
} from "lucide-react";

const SUBJECTS = [
  "Engineering Mathematics",
  "Engineering Chemistry",
  "Engineering Physics",
  "Essentials of Computing",
  "C Programming",
  "Professional Communication",
  "GATE Coaching",
  "DESIGN THINKING",
  "Other",
];

const STORAGE_KEY = "studyhub-assignments";

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");

  const [form, setForm] = useState({
    title: "",
    subject: SUBJECTS[0],
    description: "",
    dueDate: "",
    priority: "Medium",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
  }, [assignments]);

  const today = new Date().toISOString().slice(0, 10);

  const completedCount = assignments.filter((a) => a.completed).length;
  const pendingCount = assignments.filter((a) => !a.completed).length;
  const overdueCount = assignments.filter(
    (a) => !a.completed && a.dueDate && a.dueDate < today
  ).length;

  const filteredAssignments = useMemo(() => {
    return assignments.filter((a) => {
      if (filter === "Pending") return !a.completed;
      if (filter === "Completed") return a.completed;
      if (filter === "Overdue")
        return !a.completed && a.dueDate && a.dueDate < today;
      return true;
    }).sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    });
  }, [assignments, filter, today]);

  function addAssignment(e) {
    e.preventDefault();

    if (!form.title.trim() || !form.dueDate) return;

    const newAssignment = {
      id: crypto.randomUUID(),
      ...form,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setAssignments((current) => [...current, newAssignment]);

    setForm({
      title: "",
      subject: SUBJECTS[0],
      description: "",
      dueDate: "",
      priority: "Medium",
    });

    setShowForm(false);
  }

  function toggleAssignment(id) {
    setAssignments((current) =>
      current.map((a) =>
        a.id === id ? { ...a, completed: !a.completed } : a
      )
    );
  }

  function deleteAssignment(id) {
    setAssignments((current) => current.filter((a) => a.id !== id));
  }

  function formatDate(date) {
    if (!date) return "No deadline";
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Your academic planner
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            My Assignments
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Keep track of your work, subjects and submission deadlines.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-indigo-700"
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? "Close" : "Add assignment"}
        </button>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total assignments",
            value: assignments.length,
            icon: ClipboardList,
            color: "bg-indigo-50 text-indigo-600",
          },
          {
            label: "Pending",
            value: pendingCount,
            icon: Clock3,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "Completed",
            value: completedCount,
            icon: CheckCircle2,
            color: "bg-emerald-50 text-emerald-600",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className={`mb-4 inline-flex rounded-xl p-3 ${item.color}`}>
                <Icon size={21} />
              </div>
              <p className="text-2xl font-bold text-slate-900">{item.value}</p>
              <p className="mt-1 text-sm text-slate-500">{item.label}</p>
            </div>
          );
        })}
      </section>

      {overdueCount > 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          You have {overdueCount} overdue assignment(s). Check their deadlines.
        </div>
      )}

      {showForm && (
        <form
          onSubmit={addAssignment}
          className="space-y-4 rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm"
        >
          <h2 className="text-lg font-bold text-slate-900">
            Create a new assignment
          </h2>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Assignment title *
            </label>
            <input
              required
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              placeholder="e.g. Unit 2 – Problem Set"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Subject
              </label>
              <select
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                {SUBJECTS.map((subject) => (
                  <option key={subject}>{subject}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Due date *
              </label>
              <input
                required
                type="date"
                min={today}
                value={form.dueDate}
                onChange={(e) =>
                  setForm({ ...form, dueDate: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Priority
              </label>
              <select
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Description
              </label>
              <input
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Optional details"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Save assignment
          </button>
        </form>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Your assignments
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredAssignments.length} assignment(s) found
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Pending", "Completed", "Overdue"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-4 py-2 text-xs font-semibold ${
                  filter === item
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredAssignments.map((assignment) => {
            const overdue =
              !assignment.completed &&
              assignment.dueDate &&
              assignment.dueDate < today;

            return (
              <div
                key={assignment.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <button
                    onClick={() => toggleAssignment(assignment.id)}
                    aria-label="Toggle assignment completion"
                    className="mt-1 text-indigo-600"
                  >
                    {assignment.completed ? (
                      <CheckCircle2 size={21} />
                    ) : (
                      <Circle size={21} />
                    )}
                  </button>

                  <div className="min-w-0">
                    <p
                      className={`font-semibold ${
                        assignment.completed
                          ? "text-slate-400 line-through"
                          : "text-slate-900"
                      }`}
                    >
                      {assignment.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {assignment.subject}
                    </p>
                    {assignment.description && (
                      <p className="mt-2 text-sm text-slate-500">
                        {assignment.description}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                      <span className="flex items-center gap-1 text-slate-500">
                        <CalendarDays size={13} />
                        {formatDate(assignment.dueDate)}
                      </span>
                      <span
                        className={`rounded-full px-2 py-1 font-medium ${
                          assignment.priority === "High"
                            ? "bg-red-50 text-red-600"
                            : assignment.priority === "Medium"
                              ? "bg-amber-50 text-amber-600"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {assignment.priority} priority
                      </span>
                      {overdue && (
                        <span className="rounded-full bg-red-50 px-2 py-1 font-medium text-red-600">
                          Overdue
                        </span>
                      )}
                      {assignment.completed && (
                        <span className="rounded-full bg-emerald-50 px-2 py-1 font-medium text-emerald-600">
                          Completed
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => deleteAssignment(assignment.id)}
                  aria-label="Delete assignment"
                  className="self-end rounded-lg p-2 text-red-500 hover:bg-red-50 sm:self-center"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            );
          })}

          {filteredAssignments.length === 0 && (
            <div className="py-12 text-center">
              <ClipboardList
                size={35}
                className="mx-auto mb-3 text-slate-300"
              />
              <p className="font-semibold text-slate-700">
                No assignments found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Add an assignment to start organising your work.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

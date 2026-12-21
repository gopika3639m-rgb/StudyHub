
import { useState } from "react";
import {
  Award, Target, TrendingUp, Upload, FileCheck, Code, BriefcaseBusiness,
  Trophy, Users, BookOpen, Lightbulb, Sparkles, Clock, ShieldCheck,
} from "lucide-react";

const categories = [
  { name: "Certifications & Skill Credentials", max: 15, icon: Award },
  { name: "Competitions & Hackathons", max: 20, icon: Trophy },
  { name: "GATE Preparation & Performance", max: 10, icon: BookOpen },
  { name: "Innovation Projects", max: 20, icon: Lightbulb },
  { name: "Digital Presence & Professional Profile", max: 10, icon: Linkedin },
  { name: "Leadership & Community Outreach", max: 5, icon: Users },
  { name: "Professional Development", max: 15, icon: TrendingUp },
  { name: "CIIED – Ideation & Entrepreneurship", max: 5, icon: Sparkles },
];

export default function StridePage() {
  const [evidenceType, setEvidenceType] = useState("Certificate");
  const [selectedFile, setSelectedFile] = useState(null);

  const currentPoints = 32;
  const targetPoints = 70;

  return (
    <div className="space-y-7">

      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Your achievement tracker
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            STRIDE AI
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Track, evaluate and organise your STRIDE achievements.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700">
          <Sparkles size={18} />
          AI-powered evaluation
        </div>
      </section>

      {/* Score cards */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Award className="mb-4 text-indigo-600" size={25} />
          <p className="text-3xl font-bold text-slate-900">{currentPoints}</p>
          <p className="mt-1 text-sm text-slate-500">Current STRIDE points</p>
          <p className="mt-2 text-xs text-slate-400">Your entered score</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <Target className="mb-4 text-emerald-600" size={25} />
          <p className="text-3xl font-bold text-slate-900">{targetPoints}</p>
          <p className="mt-1 text-sm text-slate-500">Your target</p>
          <p className="mt-2 text-xs text-slate-400">Out of 100 marks</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <TrendingUp className="mb-4 text-amber-500" size={25} />
          <p className="text-3xl font-bold text-slate-900">
            {targetPoints - currentPoints}
          </p>
          <p className="mt-1 text-sm text-slate-500">Points to target</p>
          <p className="mt-2 text-xs text-slate-400">Based on your current score</p>
        </div>
      </section>

      {/* Progress */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-bold text-slate-900">Overall progress</h2>
          <span className="text-sm font-bold text-indigo-600">32 / 100</span>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600"
            style={{ width: "32%" }}
          />
        </div>
        <p className="mt-3 text-sm text-slate-500">
          You have reached 32% of the total STRIDE marks.
        </p>
      </section>

      {/* Categories */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            STRIDE rubric categories
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Official category-wise maximum marks
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.name}
                className="flex items-center gap-3 rounded-xl border border-slate-100 p-4"
              >
                <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                  <Icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    {category.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Maximum {category.max} marks
                  </p>
                </div>
                <span className="text-sm font-bold text-slate-700">
                  / {category.max}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Evidence evaluator */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <Sparkles size={22} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              AI Evidence Evaluator
            </h2>
            <p className="text-sm text-slate-500">
              Submit your achievements for rubric-based evaluation.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Evidence type
          </label>
          <select
            value={evidenceType}
            onChange={(e) => setEvidenceType(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm outline-none focus:border-indigo-500"
          >
            <option>Certificate</option>
            <option>Project / GitHub</option>
            <option>Hackathon / Competition</option>
            <option>LinkedIn / Resume</option>
            <option>Workshop / Research</option>
            <option>Leadership / Community</option>
            <option>Other evidence</option>
          </select>
        </div>

        <label className="mt-5 flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 p-8 text-center transition hover:bg-indigo-50">
          <Upload size={30} className="text-indigo-600" />
          <p className="mt-3 font-semibold text-slate-800">
            Upload your evidence
          </p>
          <p className="mt-1 text-xs text-slate-500">
            PDF, JPG or PNG
          </p>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
          />
        </label>

        {selectedFile && (
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <FileCheck className="text-emerald-600" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-800">
                {selectedFile.name}
              </p>
              <p className="text-xs text-slate-500">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </p>
            </div>
          </div>
        )}

        <button
          disabled={!selectedFile}
          className="mt-5 w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="flex items-center justify-center gap-2">
            <Sparkles size={18} />
            Evaluate with AI
          </span>
        </button>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
          <ShieldCheck size={17} className="shrink-0" />
          AI evaluation and official rubric verification will be connected
          in the next development stage. No points are awarded by this demo.
        </div>
      </section>

    </div>
  );
}


import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Search,
  UploadCloud,
  FileText,
  FileDown,
  Trash2,
  FolderOpen,
  Plus,
  X,
  Filter,
  FileUp,
} from "lucide-react";

// IndexedDB stores the actual PDF files in the browser.
const DB_NAME = "StudyHubMaterials";
const STORE_NAME = "materials";

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveMaterial(material) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).put(material);
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function getMaterials() {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).getAll();

    request.onsuccess = () => {
      db.close();
      resolve(request.result);
    };
    request.onerror = () => {
      db.close();
      reject(request.error);
    };
  });
}

async function removeMaterial(id) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).delete(id);
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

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

function formatSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MaterialsPage({ search = "" }) {
  const [materials, setMaterials] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const fileInput = useRef(null);

  async function refreshMaterials() {
    try {
      const saved = await getMaterials();
      saved.sort((a, b) => b.createdAt - a.createdAt);
      setMaterials(saved);
    } catch {
      setMessage("Could not load materials. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshMaterials();
  }, []);

  const filteredMaterials = useMemo(() => {
    const query = search.trim().toLowerCase();

    return materials.filter((item) => {
      const matchesSubject =
        selectedSubject === "All" || item.subject === selectedSubject;

      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.subject.toLowerCase().includes(query) ||
        item.fileName.toLowerCase().includes(query);

      return matchesSubject && matchesSearch;
    });
  }, [materials, selectedSubject, search]);

  async function handleUpload(event) {
    event.preventDefault();

    if (!title.trim() || !selectedFile) {
      setMessage("Please enter a title and choose a PDF.");
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      setMessage("Please select a PDF file.");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const material = {
        id: crypto.randomUUID(),
        title: title.trim(),
        subject,
        fileName: selectedFile.name,
        size: selectedFile.size,
        createdAt: Date.now(),
        file: selectedFile,
      };

      await saveMaterial(material);
      await refreshMaterials();

      setTitle("");
      setSubject(SUBJECTS[0]);
      setSelectedFile(null);
      if (fileInput.current) fileInput.current.value = "";
      setShowForm(false);
      setMessage("Your material has been uploaded!");
    } catch {
      setMessage("Upload failed. Your browser may be low on storage.");
    } finally {
      setSaving(false);
    }
  }

  async function openPDF(material) {
    const url = URL.createObjectURL(material.file);
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function downloadPDF(material) {
    const url = URL.createObjectURL(material.file);
    const link = document.createElement("a");
    link.href = url;
    link.download = material.fileName;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function deletePDF(material) {
    const confirmed = window.confirm(
      `Delete "${material.title}" from your materials?`
    );

    if (!confirmed) return;

    try {
      await removeMaterial(material.id);
      await refreshMaterials();
      setMessage("Material deleted.");
    } catch {
      setMessage("Could not delete this material.");
    }
  }

  const subjectCounts = SUBJECTS.map((name) => ({
    name,
    count: materials.filter((item) => item.subject === name).length,
  }));

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-indigo-600">
            <BookOpen size={20} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Your learning library
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Materials
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Keep all your notes, PDFs and study resources organised.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          {showForm ? <X size={18} /> : <Plus size={18} />}
          {showForm ? "Close" : "Upload material"}
        </button>
      </section>

      {/* Summary */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <FileText size={20} />
          </div>
          <p className="text-2xl font-bold text-slate-900">{materials.length}</p>
          <p className="mt-1 text-xs text-slate-400">Total materials</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <FolderOpen size={20} />
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {materials.filter((item) => item.subject !== "Other").length}
          </p>
          <p className="mt-1 text-xs text-slate-400">Subject-organised files</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <BookOpen size={20} />
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {subjectCounts.filter((item) => item.count > 0).length}
          </p>
          <p className="mt-1 text-xs text-slate-400">Subjects with materials</p>
        </div>
      </section>

      {/* Upload form */}
      {showForm && (
        <section className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5">
            <h3 className="font-bold text-slate-900">Upload a new material</h3>
            <p className="mt-1 text-xs text-slate-400">
              Add a PDF and choose the subject it belongs to.
            </p>
          </div>

          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Material title
              </label>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Unit 1 – Mathematics Notes"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Subject
              </label>
              <select
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-400"
              >
                {SUBJECTS.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Choose PDF
              </label>
              <input
                ref={fileInput}
                type="file"
                accept=".pdf,application/pdf"
                onChange={(event) =>
                  setSelectedFile(event.target.files?.[0] || null)
                }
                className="block w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-100 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-indigo-700"
                required
              />
              <p className="mt-2 text-xs text-slate-400">
                PDF files only. Large files may depend on your browser's available storage.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                <UploadCloud size={17} />
                {saving ? "Uploading..." : "Save material"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Subject filters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={17} className="text-indigo-600" />
          <h3 className="text-sm font-bold text-slate-800">Browse by subject</h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", ...SUBJECTS].map((name) => (
            <button
              key={name}
              onClick={() => setSelectedSubject(name)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedSubject === name
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
              }`}
            >
              {name}
              {name === "All" ? ` (${materials.length})` : ` (${materials.filter((item) => item.subject === name).length})`}
            </button>
          ))}
        </div>
      </section>

      {/* Material list */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900">Your resources</h3>
            <p className="mt-1 text-xs text-slate-400">
              {filteredMaterials.length} material(s) found
            </p>
          </div>
          <FileUp size={21} className="text-slate-400" />
        </div>

        {message && (
          <p className="mb-4 rounded-xl bg-indigo-50 px-4 py-3 text-sm text-indigo-700">
            {message}
          </p>
        )}

        {loading ? (
          <p className="py-10 text-center text-sm text-slate-400">
            Loading your materials...
          </p>
        ) : filteredMaterials.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500">
              <FolderOpen size={30} />
            </div>
            <h4 className="font-semibold text-slate-800">
              {materials.length === 0 ? "Your library is waiting!" : "No materials found"}
            </h4>
            <p className="mt-2 max-w-sm text-sm text-slate-400">
              {materials.length === 0
                ? "Upload your first PDF and start building your personal study library."
                : "Try another subject or search term."}
            </p>
            {materials.length === 0 && (
              <button
                onClick={() => setShowForm(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Plus size={17} /> Add your first material
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredMaterials.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-indigo-100 hover:bg-slate-50 sm:flex-row sm:items-center"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <FileText size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-sm font-semibold text-slate-800">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-indigo-600">{item.subject}</p>
                  <p className="mt-1 truncate text-xs text-slate-400">
                    {item.fileName} · {formatSize(item.size)} ·{" "}
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openPDF(item)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-indigo-200 hover:text-indigo-700"
                  >
                    Open
                  </button>
                  <button
                    onClick={() => downloadPDF(item)}
                    title="Download PDF"
                    aria-label="Download PDF"
                    className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600 hover:bg-indigo-100"
                  >
                    <FileDown size={17} />
                  </button>
                  <button
                    onClick={() => deletePDF(item)}
                    title="Delete material"
                    aria-label="Delete material"
                    className="rounded-lg bg-rose-50 p-2.5 text-rose-500 hover:bg-rose-100"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

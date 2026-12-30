import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { upload } from "@vercel/blob/client";
import {
  FileText,
  FileImage,
  FileSpreadsheet,
  Upload,
  Lock,
  Unlock,
  Search,
  ExternalLink,
  Download,
  Trash2,
  X,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  ClipboardList,
  Layers,
  GraduationCap,
  RefreshCw,
  Eye,
  Calendar,
  User,
} from "lucide-react";
import {
  MATERIAL_BOARDS,
  MATERIAL_CLASSES,
  MATERIAL_TYPES,
  MATERIAL_SUBJECTS,
  ACCEPTED_FILE_EXTENSIONS,
  MAX_UPLOAD_MB,
  getTypeLabel,
  getBoardLabel,
  formatFileSize,
  formatMaterialDate,
  sanitizeUploadFilename,
  isPreviewableInModal,
} from "../../data/materialsConfig";

const SESSION_PIN_KEY = "lp_teacher_pin_session";

const TYPE_STYLE_MAP = {
  "test-paper": "bg-brass-100 text-brass-600 border-brass-500/25 dark:text-brass-300",
  "study-material": "bg-forest-50 text-forest-800 border-forest-700/15",
  notes: "bg-forest-50 text-forest-800 border-forest-700/15",
  "sample-paper": "bg-brass-100 text-brass-600 border-brass-500/25 dark:text-brass-300",
  worksheet: "bg-canvas-muted text-ink-secondary border-ink/10",
};

const FileKindIcon = ({ fileType = "", fileName = "", className = "h-5 w-5" }) => {
  const lowerType = String(fileType).toLowerCase();
  const lowerName = String(fileName).toLowerCase();
  if (lowerType.startsWith("image/") || /\.(png|jpe?g|webp)$/i.test(lowerName)) {
    return <FileImage className={className} />;
  }
  if (/\.(ppt|pptx)$/i.test(lowerName)) {
    return <FileSpreadsheet className={className} />;
  }
  return <FileText className={className} />;
};

const StudyMaterials = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [configured, setConfigured] = useState(true);
  const [pinConfigured, setPinConfigured] = useState(true);

  // Student filters
  const [searchTerm, setSearchTerm] = useState("");
  const [boardFilter, setBoardFilter] = useState("all");
  const [classFilter, setClassFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");

  // Preview modal
  const [previewItem, setPreviewItem] = useState(null);

  // Teacher mode state
  const [teacherPin, setTeacherPin] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_PIN_KEY) || "";
    } catch {
      return "";
    }
  });
  const [teacherUnlocked, setTeacherUnlocked] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [verifyingPin, setVerifyingPin] = useState(false);

  // Upload form state
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    type: "test-paper",
    board: "CBSE",
    classLevel: "Class 10",
    subject: "Mathematics",
    customSubject: "",
    description: "",
    uploadedBy: "Learners Point Faculty",
  });
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState("");
  const [toast, setToast] = useState(null);
  const [deletingId, setDeletingId] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState("");

  const showToast = useCallback((message, kind = "success") => {
    setToast({ message, kind });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const fetchMaterials = useCallback(async () => {
    setLoading(true);
    setFetchError("");
    try {
      const res = await fetch(`/api/materials?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) {
        throw new Error(
          res.status === 404
            ? "Study Material API is available when running on Vercel or `vercel dev`."
            : "Could not load study materials right now."
        );
      }
      const data = await res.json();
      setConfigured(Boolean(data.configured));
      setPinConfigured(data.pinConfigured !== false);
      setMaterials(Array.isArray(data.materials) ? data.materials : []);
    } catch (err) {
      setFetchError(err?.message || "Could not load study materials right now.");
      setMaterials([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    fetchMaterials();
  }, [fetchMaterials]);

  // Verify saved session PIN quietly on mount
  useEffect(() => {
    if (!teacherPin) return;
    let cancelled = false;
    fetch("/api/materials/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-teacher-pin": teacherPin },
      body: JSON.stringify({ pin: teacherPin }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.ok) {
          setTeacherUnlocked(true);
        } else if (!cancelled) {
          setTeacherUnlocked(false);
          setTeacherPin("");
          try {
            sessionStorage.removeItem(SESSION_PIN_KEY);
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {
        // Ignore network errors during silent check
      });
    return () => {
      cancelled = true;
    };
  }, [teacherPin]);

  // Support deep link /materials?upload=1 or /materials?board=ICSE
  useEffect(() => {
    const uploadParam = searchParams.get("upload");
    const boardParam = searchParams.get("board");
    const typeParam = searchParams.get("type");
    if (boardParam && ["CBSE", "ICSE", "Both"].includes(boardParam)) {
      setBoardFilter(boardParam);
    }
    if (typeParam && MATERIAL_TYPES.some((t) => t.id === typeParam)) {
      setTypeFilter(typeParam);
    }
    if (uploadParam === "1") {
      setModalOpen(true);
      const next = new URLSearchParams(searchParams);
      next.delete("upload");
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  // Dynamic subject list from existing records
  const availableSubjects = useMemo(() => {
    const fromData = materials.map((m) => m.subject).filter(Boolean);
    return Array.from(new Set([...fromData])).sort((a, b) => a.localeCompare(b));
  }, [materials]);

  // Filtered list for students
  const filteredMaterials = useMemo(() => {
    return materials.filter((item) => {
      if (boardFilter !== "all") {
        if (boardFilter === "Both" && item.board !== "Both") return false;
        if (boardFilter === "CBSE" && item.board !== "CBSE" && item.board !== "Both") return false;
        if (boardFilter === "ICSE" && item.board !== "ICSE" && item.board !== "Both") return false;
      }
      if (classFilter !== "all" && item.classLevel !== classFilter) return false;
      if (typeFilter !== "all" && item.type !== typeFilter) return false;
      if (subjectFilter !== "all" && item.subject !== subjectFilter) return false;

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const hay = `${item.title} ${item.description} ${item.subject} ${item.classLevel} ${item.board} ${item.fileName} ${item.uploadedBy}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [materials, boardFilter, classFilter, typeFilter, subjectFilter, searchTerm]);

  const stats = useMemo(() => {
    return {
      total: materials.length,
      testPapers: materials.filter((m) => m.type === "test-paper" || m.type === "sample-paper").length,
      cbse: materials.filter((m) => m.board === "CBSE" || m.board === "Both").length,
      icse: materials.filter((m) => m.board === "ICSE" || m.board === "Both").length,
    };
  }, [materials]);

  const hasActiveFilters =
    boardFilter !== "all" ||
    classFilter !== "all" ||
    typeFilter !== "all" ||
    subjectFilter !== "all" ||
    searchTerm.trim() !== "";

  const resetFilters = () => {
    setBoardFilter("all");
    setClassFilter("all");
    setTypeFilter("all");
    setSubjectFilter("all");
    setSearchTerm("");
  };

  const handleVerifyPin = async (e) => {
    e.preventDefault();
    const cleaned = pinInput.trim();
    if (!cleaned) {
      setPinError("Please enter the teacher passcode.");
      return;
    }

    setVerifyingPin(true);
    setPinError("");
    try {
      const res = await fetch("/api/materials/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-teacher-pin": cleaned },
        body: JSON.stringify({ pin: cleaned }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        setPinError(data?.error || "Incorrect teacher passcode.");
        return;
      }
      setTeacherPin(cleaned);
      setTeacherUnlocked(true);
      setPinInput("");
      try {
        sessionStorage.setItem(SESSION_PIN_KEY, cleaned);
      } catch {
        // ignore
      }
      showToast("Teacher upload mode unlocked.");
    } catch {
      setPinError("Unable to verify passcode right now. Please try again.");
    } finally {
      setVerifyingPin(false);
    }
  };

  const handleLockTeacherMode = () => {
    setTeacherUnlocked(false);
    setTeacherPin("");
    setConfirmDeleteId("");
    try {
      sessionStorage.removeItem(SESSION_PIN_KEY);
    } catch {
      // ignore
    }
    showToast("Teacher mode locked.");
  };

  const handleFilePick = (file) => {
    if (!file) return;
    setUploadError("");
    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setUploadError(`File is too large. Maximum allowed size is ${MAX_UPLOAD_MB} MB.`);
      return;
    }
    setSelectedFile(file);
    if (!formData.title.trim()) {
      const inferred = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ").trim();
      setFormData((prev) => ({ ...prev, title: inferred.slice(0, 120) }));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFilePick(file);
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    setUploadError("");

    const subject =
      formData.subject === "Other"
        ? formData.customSubject.trim()
        : formData.subject;

    if (!formData.title.trim()) {
      setUploadError("Please enter a title for the paper or study material.");
      return;
    }
    if (!subject) {
      setUploadError("Please specify the subject name.");
      return;
    }
    if (!selectedFile) {
      setUploadError("Please select a PDF, image, or document file to upload.");
      return;
    }

    setUploading(true);
    setUploadProgress(5);

    try {
      const safeName = sanitizeUploadFilename(selectedFile.name);
      const pathname = `materials/${formData.board.toLowerCase()}-${formData.classLevel
        .toLowerCase()
        .replace(/\s+/g, "-")}/${Date.now()}-${safeName}`;

      const blob = await upload(pathname, selectedFile, {
        access: "public",
        handleUploadUrl: "/api/materials/upload",
        headers: {
          "x-teacher-pin": teacherPin,
        },
        clientPayload: JSON.stringify({ pin: teacherPin }),
        onUploadProgress: (progressEvent) => {
          setUploadProgress(Math.max(10, Math.min(92, Math.round(progressEvent.percentage))));
        },
      });

      setUploadProgress(95);

      const metaRes = await fetch("/api/materials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-teacher-pin": teacherPin,
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          description: formData.description.trim(),
          type: formData.type,
          board: formData.board,
          classLevel: formData.classLevel,
          subject,
          uploadedBy: formData.uploadedBy.trim() || "Learners Point Faculty",
          fileName: selectedFile.name,
          fileType: selectedFile.type || "application/pdf",
          fileSize: selectedFile.size,
          url: blob.url,
          pathname: blob.pathname,
          pin: teacherPin,
        }),
      });

      const metaData = await metaRes.json().catch(() => ({}));
      if (!metaRes.ok) {
        throw new Error(metaData?.error || "File uploaded, but failed to save details.");
      }

      setUploadProgress(100);
      setMaterials((prev) => [metaData.material, ...prev]);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setFormData((prev) => ({
        ...prev,
        title: "",
        description: "",
        customSubject: "",
      }));
      setModalOpen(false);
      showToast("Uploaded & published for students!");
    } catch (err) {
      setUploadError(err?.message || "Upload failed. Please check your passcode and try again.");
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/materials?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "x-teacher-pin": teacherPin,
        },
        body: JSON.stringify({ id, pin: teacherPin }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || "Failed to delete material.");
      }
      setMaterials((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId("");
      showToast("Material deleted.");
    } catch (err) {
      showToast(err?.message || "Could not delete material.", "error");
    } finally {
      setDeletingId("");
    }
  };

  return (
    <section className="min-h-screen bg-canvas pt-24 pb-28 sm:pt-32 sm:pb-24 paper-texture">
      <div className="editorial-container">
        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="eyebrow">
              <BookOpen className="h-3.5 w-3.5 text-brass-600" />
              Resource Library · Classes 1–12
            </span>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] text-ink leading-[1.06]">
              Study <span className="italic font-normal text-forest-700">Materials</span> &amp; Test Papers
            </h1>
            <p className="mt-4 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Open and download weekly test papers, chapter notes, worksheets, and board sample papers uploaded by Learners Point teachers for CBSE and ICSE / CISCE students.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-2.5">
            {teacherUnlocked ? (
              <>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="btn-primary py-2.5 px-5 text-sm"
                >
                  <Upload className="h-4 w-4" />
                  <span>Upload Material</span>
                </button>
                <button
                  type="button"
                  onClick={handleLockTeacherMode}
                  className="btn-secondary py-2.5 px-4 text-sm"
                >
                  <Unlock className="h-4 w-4 text-forest-700" />
                  <span>Lock Teacher Mode</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="btn-secondary py-2.5 px-5 text-sm"
              >
                <Lock className="h-4 w-4 text-brass-600" />
                <span>Teacher Upload</span>
              </button>
            )}
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {[
            { label: "Total Resources", value: stats.total, icon: Layers },
            { label: "Test & Sample Papers", value: stats.testPapers, icon: ClipboardList },
            { label: "CBSE Resources", value: stats.cbse, icon: GraduationCap },
            { label: "ICSE / CISCE", value: stats.icse, icon: BookOpen },
          ].map((stat) => {
            const StatIcon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl sm:rounded-3xl border border-ink/[0.08] bg-white p-4 sm:p-6 shadow-editorial"
              >
                <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700 mb-3">
                  <StatIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <p className="font-display text-2xl sm:text-3xl font-medium text-ink tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-ink-muted">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Student Search & Filter Panel */}
        <div className="mb-8 rounded-3xl border border-ink/[0.08] bg-white p-4 sm:p-5 shadow-editorial space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative flex-1 lg:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search title, chapter, subject, Class 10..."
                className="w-full rounded-full border border-ink/10 bg-canvas/70 pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
              />
            </div>

            {/* Board Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: "All Boards" },
                ...MATERIAL_BOARDS,
              ].map((b) => {
                const active = boardFilter === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBoardFilter(b.id)}
                    className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? "bg-forest-700 text-canvas shadow-sm"
                        : "bg-canvas-muted/70 text-ink-secondary hover:bg-canvas-muted hover:text-ink"
                    }`}
                  >
                    {b.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between pt-3 border-t border-ink/[0.06]">
            {/* Category Pills */}
            <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-1 md:pb-0 md:flex-wrap">
              {[
                { id: "all", label: "All Types" },
                ...MATERIAL_TYPES.map((t) => ({ id: t.id, label: t.shortLabel })),
              ].map((t) => {
                const active = typeFilter === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTypeFilter(t.id)}
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? "border-brass-500/50 bg-brass-100 text-forest-950 dark:text-brass-300"
                        : "border-ink/10 bg-transparent text-ink-secondary hover:border-ink/25 hover:text-ink"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Class & Subject Selects */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                aria-label="Filter by class"
                className="rounded-full border border-ink/15 bg-canvas/70 px-3.5 py-2 text-xs font-medium text-ink focus:border-forest-700 focus:bg-white focus:outline-none"
              >
                <option value="all">All Classes (1–12)</option>
                {MATERIAL_CLASSES.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>

              {availableSubjects.length > 0 && (
                <select
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  aria-label="Filter by subject"
                  className="rounded-full border border-ink/15 bg-canvas/70 px-3.5 py-2 text-xs font-medium text-ink focus:border-forest-700 focus:bg-white focus:outline-none"
                >
                  <option value="all">All Subjects</option>
                  {availableSubjects.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              )}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-xs font-semibold text-forest-700 hover:bg-forest-50 transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Setup Warning if PIN env var is missing on server */}
        {!pinConfigured && !loading && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-brass-500/30 bg-brass-100/70 p-4 text-sm text-ink">
            <AlertCircle className="h-5 w-5 shrink-0 text-brass-600 mt-0.5" />
            <div>
              <p className="font-semibold">Teacher passcode not configured yet</p>
              <p className="mt-0.5 text-xs text-ink-secondary">
                Set <code className="font-mono font-semibold">TEACHER_UPLOAD_PIN</code> in your Vercel Project Environment Variables and redeploy to enable teacher uploads and deletions.
              </p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-56 rounded-3xl border border-ink/[0.08] bg-white p-6 animate-pulse"
              >
                <div className="h-5 w-24 rounded-full bg-canvas-muted mb-4" />
                <div className="h-6 w-3/4 rounded-lg bg-canvas-muted mb-2" />
                <div className="h-4 w-full rounded-lg bg-canvas-muted mb-2" />
                <div className="h-4 w-2/3 rounded-lg bg-canvas-muted" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && fetchError && (
          <div className="rounded-3xl border border-ink/[0.08] bg-white p-10 text-center shadow-editorial">
            <AlertCircle className="mx-auto h-10 w-10 text-brass-600" />
            <h2 className="mt-4 font-display text-2xl font-medium text-ink">
              Couldn&apos;t connect to the library
            </h2>
            <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto">
              {fetchError}
            </p>
            <button
              type="button"
              onClick={fetchMaterials}
              className="mt-6 btn-secondary py-2.5 px-5 text-sm"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !fetchError && filteredMaterials.length === 0 && (
          <div className="rounded-3xl border border-dashed border-ink/20 bg-canvas-muted/40 p-10 sm:p-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
              <BookOpen className="h-7 w-7" />
            </div>
            <h2 className="mt-5 font-display text-2xl sm:text-3xl font-medium text-ink">
              {hasActiveFilters
                ? "No matching materials found"
                : !configured
                  ? "Cloud storage setup pending"
                  : "No study materials uploaded yet"}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
              {hasActiveFilters
                ? "Try clearing your board, class, or search filters to view all uploaded papers."
                : "Teachers can upload PDFs, scanned test papers, notes, and worksheets for Classes 1–12 across CBSE and ICSE / CISCE."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {hasActiveFilters ? (
                <button type="button" onClick={resetFilters} className="btn-secondary py-2.5 px-5 text-sm">
                  Show All Materials
                </button>
              ) : (
                <button type="button" onClick={() => setModalOpen(true)} className="btn-primary py-2.5 px-5 text-sm">
                  <Upload className="h-4 w-4" />
                  <span>{teacherUnlocked ? "Upload First Material" : "Teacher Upload"}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Materials Grid */}
        {!loading && !fetchError && filteredMaterials.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredMaterials.map((item, idx) => {
              const previewKind = isPreviewableInModal(item.fileType, item.fileName);
              const badgeStyle = TYPE_STYLE_MAP[item.type] || TYPE_STYLE_MAP["study-material"];
              const isConfirmingDelete = confirmDeleteId === item.id;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.25) }}
                  className="group flex flex-col justify-between rounded-3xl border border-ink/[0.08] bg-white p-5 sm:p-6 shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:border-forest-700/25 hover:shadow-editorial-lg"
                >
                  <div>
                    {/* Top Row: Type + Board + Class */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${badgeStyle}`}
                      >
                        {getTypeLabel(item.type)}
                      </span>
                      <span className="inline-flex items-center rounded-full border border-ink/10 bg-canvas-muted/70 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink-secondary">
                        {getBoardLabel(item.board)}
                      </span>
                      <span className="inline-flex items-center rounded-full border border-ink/10 bg-canvas-muted/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink">
                        {item.classLevel}
                      </span>
                    </div>

                    {/* Title & Subject */}
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
                        <FileKindIcon fileType={item.fileType} fileName={item.fileName} className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-medium text-ink leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-forest-700">
                          {item.subject}
                        </p>
                      </div>
                    </div>

                    {item.description && (
                      <p className="mt-3 text-sm text-ink-secondary leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    )}

                    {/* File meta */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-muted">
                      {item.createdAt && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatMaterialDate(item.createdAt)}
                        </span>
                      )}
                      {item.fileSize > 0 && (
                        <span className="tabular-nums">{formatFileSize(item.fileSize)}</span>
                      )}
                      {item.uploadedBy && (
                        <span className="inline-flex items-center gap-1 truncate max-w-[160px]">
                          <User className="h-3 w-3 shrink-0" />
                          <span className="truncate">{item.uploadedBy}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 pt-4 border-t border-ink/[0.07] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      {previewKind ? (
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-forest-700 px-3.5 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-forest-800"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Open</span>
                        </button>
                      ) : (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-forest-700 px-3.5 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-forest-800"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Open</span>
                        </a>
                      )}

                      <a
                        href={item.url}
                        download={item.fileName}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Download file"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-canvas/70 text-ink transition-colors hover:border-forest-700/40 hover:bg-forest-50 hover:text-forest-700"
                      >
                        <Download className="h-4 w-4" />
                      </a>
                    </div>

                    {teacherUnlocked && (
                      isConfirmingDelete ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={deletingId === item.id}
                            onClick={() => handleDelete(item.id)}
                            className="rounded-full bg-red-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                          >
                            {deletingId === item.id ? "..." : "Confirm"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId("")}
                            className="rounded-full border border-ink/15 px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary hover:text-ink"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          aria-label={`Delete ${item.title}`}
                          title="Delete material"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-red-500/20 text-red-500 transition-colors hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Document Preview Lightbox Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={previewItem.title}
              className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-editorial-lg"
            >
              <div className="flex items-center justify-between gap-3 border-b border-ink/[0.08] px-4 py-3 sm:px-6 sm:py-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-forest-700">
                    {getBoardLabel(previewItem.board)} · {previewItem.classLevel} · {previewItem.subject}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-medium text-ink truncate">
                    {previewItem.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={previewItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3.5 py-2 text-xs font-semibold text-ink hover:bg-canvas-muted"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    New Tab
                  </a>
                  <a
                    href={previewItem.url}
                    download={previewItem.fileName}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-forest-700 px-3.5 py-2 text-xs font-semibold text-canvas hover:bg-forest-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    aria-label="Close preview"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink hover:bg-canvas-muted"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-canvas-muted/60 overflow-auto flex items-center justify-center p-2 sm:p-4">
                {isPreviewableInModal(previewItem.fileType, previewItem.fileName) === "image" ? (
                  <img
                    src={previewItem.url}
                    alt={previewItem.title}
                    className="max-h-full max-w-full rounded-xl object-contain shadow-sm"
                  />
                ) : (
                  <iframe
                    src={previewItem.url}
                    title={previewItem.title}
                    className="h-full w-full rounded-xl border border-ink/10 bg-white keep-light"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Teacher Passcode / Upload Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !uploading && setModalOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={teacherUnlocked ? "Upload Study Material" : "Teacher Verification"}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-ink/10 bg-white p-6 sm:p-7 shadow-editorial-lg"
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <div>
                  <span className="eyebrow">
                    {teacherUnlocked ? (
                      <Unlock className="h-3.5 w-3.5 text-forest-700" />
                    ) : (
                      <Lock className="h-3.5 w-3.5 text-brass-600" />
                    )}
                    Faculty Portal
                  </span>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-ink">
                    {teacherUnlocked ? "Upload Study Material" : "Teacher Verification"}
                  </h2>
                </div>
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink hover:bg-canvas-muted disabled:opacity-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {!teacherUnlocked ? (
                <form onSubmit={handleVerifyPin} className="space-y-4">
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    Enter the Learners Point teacher passcode to upload or manage test papers and study material for students.
                  </p>
                  <div>
                    <label htmlFor="teacher-pin" className="block text-xs font-semibold text-ink mb-1.5">
                      Teacher Passcode
                    </label>
                    <input
                      id="teacher-pin"
                      type="password"
                      autoFocus
                      value={pinInput}
                      onChange={(e) => {
                        setPinInput(e.target.value);
                        setPinError("");
                      }}
                      placeholder="Enter passcode"
                      className="w-full rounded-xl border border-ink/15 bg-canvas/60 px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
                    />
                  </div>

                  {pinError && (
                    <div className="flex items-start gap-2 rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{pinError}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="btn-secondary py-2.5 px-5 text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={verifyingPin}
                      className="btn-primary py-2.5 px-6 text-sm disabled:opacity-60"
                    >
                      {verifyingPin ? "Verifying..." : "Unlock Upload"}
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleUploadSubmit} className="space-y-4">
                  {/* File Drop Zone */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`cursor-pointer rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${
                      dragActive
                        ? "border-forest-700 bg-forest-50"
                        : "border-ink/20 bg-canvas/60 hover:border-forest-700/50"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept={ACCEPTED_FILE_EXTENSIONS}
                      className="hidden"
                      onChange={(e) => handleFilePick(e.target.files?.[0])}
                    />
                    {selectedFile ? (
                      <div className="flex items-center justify-between gap-3 text-left">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                            <FileKindIcon fileType={selectedFile.type} fileName={selectedFile.name} className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-ink truncate">
                              {selectedFile.name}
                            </p>
                            <p className="text-xs text-ink-muted tabular-nums">
                              {formatFileSize(selectedFile.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedFile(null);
                            if (fileInputRef.current) fileInputRef.current.value = "";
                          }}
                          className="rounded-full p-1.5 text-ink-muted hover:bg-canvas-muted hover:text-ink"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="mx-auto h-7 w-7 text-forest-700 mb-2" />
                        <p className="text-sm font-semibold text-ink">
                          Click to choose a file or drag &amp; drop
                        </p>
                        <p className="mt-1 text-xs text-ink-muted">
                          PDF, JPG, PNG, WEBP, DOC, DOCX, PPT, PPTX · Max {MAX_UPLOAD_MB} MB
                        </p>
                      </>
                    )}
                  </div>

                  {/* Title */}
                  <div>
                    <label htmlFor="mat-title" className="block text-xs font-semibold text-ink mb-1.5">
                      Title *
                    </label>
                    <input
                      id="mat-title"
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g., Quadratic Equations Weekly Test Paper"
                      className="w-full rounded-xl border border-ink/15 bg-canvas/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest-700 focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* Category / Board / Class Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="mat-type" className="block text-xs font-semibold text-ink mb-1.5">
                        Type
                      </label>
                      <select
                        id="mat-type"
                        value={formData.type}
                        onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value }))}
                        className="w-full rounded-xl border border-ink/15 bg-canvas/60 px-3 py-2.5 text-sm text-ink focus:border-forest-700 focus:bg-white focus:outline-none"
                      >
                        {MATERIAL_TYPES.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="mat-board" className="block text-xs font-semibold text-ink mb-1.5">
                        Board
                      </label>
                      <select
                        id="mat-board"
                        value={formData.board}
                        onChange={(e) => setFormData((prev) => ({ ...prev, board: e.target.value }))}
                        className="w-full rounded-xl border border-ink/15 bg-canvas/60 px-3 py-2.5 text-sm text-ink focus:border-forest-700 focus:bg-white focus:outline-none"
                      >
                        {MATERIAL_BOARDS.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="mat-class" className="block text-xs font-semibold text-ink mb-1.5">
                        Class
                      </label>
                      <select
                        id="mat-class"
                        value={formData.classLevel}
                        onChange={(e) => setFormData((prev) => ({ ...prev, classLevel: e.target.value }))}
                        className="w-full rounded-xl border border-ink/15 bg-canvas/60 px-3 py-2.5 text-sm text-ink focus:border-forest-700 focus:bg-white focus:outline-none"
                      >
                        {MATERIAL_CLASSES.map((cls) => (
                          <option key={cls} value={cls}>
                            {cls}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Subject & Faculty */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="mat-subject" className="block text-xs font-semibold text-ink mb-1.5">
                        Subject
                      </label>
                      <select
                        id="mat-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                        className="w-full rounded-xl border border-ink/15 bg-canvas/60 px-3 py-2.5 text-sm text-ink focus:border-forest-700 focus:bg-white focus:outline-none"
                      >
                        {MATERIAL_SUBJECTS.map((sub) => (
                          <option key={sub} value={sub}>
                            {sub}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="mat-teacher" className="block text-xs font-semibold text-ink mb-1.5">
                        Uploaded By
                      </label>
                      <input
                        id="mat-teacher"
                        type="text"
                        value={formData.uploadedBy}
                        onChange={(e) => setFormData((prev) => ({ ...prev, uploadedBy: e.target.value }))}
                        placeholder="e.g., Rohit Sir"
                        className="w-full rounded-xl border border-ink/15 bg-canvas/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest-700 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {formData.subject === "Other" && (
                    <div>
                      <label htmlFor="mat-custom-sub" className="block text-xs font-semibold text-ink mb-1.5">
                        Custom Subject Name *
                      </label>
                      <input
                        id="mat-custom-sub"
                        type="text"
                        required
                        value={formData.customSubject}
                        onChange={(e) => setFormData((prev) => ({ ...prev, customSubject: e.target.value }))}
                        placeholder="e.g., Sanskrit, Geography..."
                        className="w-full rounded-xl border border-ink/15 bg-canvas/60 px-3.5 py-2.5 text-sm text-ink focus:border-forest-700 focus:bg-white focus:outline-none"
                      />
                    </div>
                  )}

                  {/* Description */}
                  <div>
                    <label htmlFor="mat-desc" className="block text-xs font-semibold text-ink mb-1.5">
                      Short Note (optional)
                    </label>
                    <textarea
                      id="mat-desc"
                      rows={2}
                      value={formData.description}
                      onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                      placeholder="Chapter coverage, max marks, or submission instructions..."
                      className="w-full resize-none rounded-xl border border-ink/15 bg-canvas/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-forest-700 focus:bg-white focus:outline-none"
                    />
                  </div>

                  {uploading && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-medium text-ink-secondary">
                        <span>Uploading to cloud storage...</span>
                        <span className="tabular-nums">{uploadProgress}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-canvas-muted">
                        <div
                          className="h-full rounded-full bg-forest-700 transition-all duration-200"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {uploadError && (
                    <div className="flex items-start gap-2 rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{uploadError}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => setModalOpen(false)}
                      className="btn-secondary py-2.5 px-5 text-sm disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={uploading}
                      className="btn-primary py-2.5 px-6 text-sm disabled:opacity-60"
                    >
                      <Upload className="h-4 w-4" />
                      <span>{uploading ? "Publishing..." : "Publish for Students"}</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] md:bottom-6 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium shadow-editorial-lg whitespace-nowrap ${
              toast.kind === "error"
                ? "border-red-500/35 bg-red-950 text-red-100"
                : "border-brass-400/40 bg-forest-950 text-canvas"
            }`}
          >
            {toast.kind === "error" ? (
              <AlertCircle className="h-4 w-4 text-red-400" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-brass-400" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default StudyMaterials;

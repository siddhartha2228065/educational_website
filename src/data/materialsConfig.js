export const MATERIAL_BOARDS = [
  { id: "CBSE", label: "CBSE" },
  { id: "ICSE", label: "ICSE / CISCE" },
  { id: "Both", label: "CBSE & ICSE" },
];

export const MATERIAL_CLASSES = [
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
];

export const MATERIAL_TYPES = [
  { id: "test-paper", label: "Test Paper", shortLabel: "Test Paper" },
  { id: "study-material", label: "Study Material", shortLabel: "Study Material" },
  { id: "notes", label: "Chapter Notes", shortLabel: "Notes" },
  { id: "sample-paper", label: "Sample Paper", shortLabel: "Sample Paper" },
  { id: "worksheet", label: "Worksheet", shortLabel: "Worksheet" },
];

export const MATERIAL_SUBJECTS = [
  "Mathematics",
  "Science",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Social Studies",
  "Hindi",
  "Computer Science",
  "EVS",
  "Accountancy",
  "Economics",
  "Other",
];

export const ACCEPTED_FILE_EXTENSIONS = ".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.ppt,.pptx,.txt";

export const MAX_UPLOAD_MB = 25;

export function getTypeLabel(typeId) {
  return MATERIAL_TYPES.find((t) => t.id === typeId)?.shortLabel || "Study Material";
}

export function getBoardLabel(boardId) {
  if (boardId === "Both") return "CBSE & ICSE";
  if (boardId === "ICSE") return "ICSE / CISCE";
  return boardId || "CBSE";
}

export function formatFileSize(bytes) {
  const num = Number(bytes || 0);
  if (!num || num <= 0) return "";
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} KB`;
  return `${(num / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatMaterialDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function sanitizeUploadFilename(name) {
  const cleaned = String(name || "document.pdf")
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "document.pdf";
}

export function isPreviewableInModal(fileType = "", fileName = "") {
  const lowerType = String(fileType).toLowerCase();
  const lowerName = String(fileName).toLowerCase();
  if (lowerType.startsWith("image/")) return "image";
  if (lowerType === "application/pdf" || lowerName.endsWith(".pdf")) return "pdf";
  return null;
}

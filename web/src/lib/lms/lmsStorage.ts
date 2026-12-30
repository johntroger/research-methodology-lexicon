import type {
  LmsLearnerProfile,
  LmsProgressPayload,
  LmsProgressRecord,
  LmsProgressStatus,
  LmsQaPost,
} from "./types.ts";

const KEY_ENROLLED = "rv_lms_enrolled_v1";
const KEY_PROGRESS = "rv_lms_progress_v1";
const KEY_PROFILE = "rv_lms_learner_profile_v1";
const KEY_QA_NOTES = "rv_lms_qa_notes_v1";

export interface LmsEnrollmentRecord {
  classId: string;
  joinCode: string;
  enrolledAt: string;
  lastAccessedAt: string;
}

const DEFAULT_PROFILE: LmsLearnerProfile = {
  id: "local_researcher",
  fullName: "Scholar Learner",
  studentCode: "RV-2026",
  institution: "Research Vocabulary Academy",
};

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadLearnerProfile(): LmsLearnerProfile {
  if (!isBrowser()) return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(KEY_PROFILE);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return DEFAULT_PROFILE;
    return {
      id: parsed.id || DEFAULT_PROFILE.id,
      fullName: (parsed.fullName || "").trim() || DEFAULT_PROFILE.fullName,
      studentCode: (parsed.studentCode || "").trim() || DEFAULT_PROFILE.studentCode,
      institution: (parsed.institution || "").trim() || DEFAULT_PROFILE.institution,
      email: parsed.email,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveLearnerProfile(profile: Partial<LmsLearnerProfile>): LmsLearnerProfile {
  const current = loadLearnerProfile();
  const next: LmsLearnerProfile = {
    ...current,
    fullName: (profile.fullName ?? current.fullName).trim() || DEFAULT_PROFILE.fullName,
    studentCode: (profile.studentCode ?? current.studentCode).trim() || DEFAULT_PROFILE.studentCode,
    institution: (profile.institution ?? current.institution).trim() || DEFAULT_PROFILE.institution,
  };
  if (isBrowser()) {
    try {
      window.localStorage.setItem(KEY_PROFILE, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}

export function loadLmsEnrollments(): Record<string, LmsEnrollmentRecord> {
  if (!isBrowser()) return {};
  try {
    const raw = window.localStorage.getItem(KEY_ENROLLED);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function enrollInLmsCourse(
  classId: string,
  joinCode: string,
): Record<string, LmsEnrollmentRecord> {
  const map = loadLmsEnrollments();
  const now = new Date().toISOString();
  const prev = map[classId];
  const next: Record<string, LmsEnrollmentRecord> = {
    ...map,
    [classId]: {
      classId,
      joinCode: joinCode.toUpperCase(),
      enrolledAt: prev?.enrolledAt || now,
      lastAccessedAt: now,
    },
  };
  if (isBrowser()) {
    try {
      window.localStorage.setItem(KEY_ENROLLED, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function loadAllLmsProgress(): Record<string, Record<string, LmsProgressRecord>> {
  if (!isBrowser()) return {};
  try {
    const raw = window.localStorage.getItem(KEY_PROGRESS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function loadClassProgressMap(
  classId: string,
): Record<string, LmsProgressRecord> {
  const all = loadAllLmsProgress();
  return all[classId] || {};
}

export interface SaveProgressInput {
  classId: string;
  joinCode?: string;
  itemId: string;
  status: LmsProgressStatus;
  score?: number | null;
  maxScore?: number | null;
  incrementAttempt?: boolean;
  payload?: LmsProgressPayload;
}

export function saveLmsItemProgress(input: SaveProgressInput): LmsProgressRecord {
  const all = loadAllLmsProgress();
  const classMap = { ...(all[input.classId] || {}) };
  const prev = classMap[input.itemId];
  const now = new Date().toISOString();

  const nextScore = input.score !== undefined ? input.score : (prev?.score ?? null);
  const nextMax =
    input.maxScore !== undefined ? input.maxScore : (prev?.maxScore ?? null);
  let bestScore = prev?.bestScore ?? null;
  if (nextScore !== null && nextScore !== undefined) {
    bestScore = bestScore === null ? nextScore : Math.max(bestScore, nextScore);
  }

  const nextStatus: LmsProgressStatus =
    prev?.status === "COMPLETED" && input.status === "IN_PROGRESS" && input.score !== undefined
      ? "COMPLETED"
      : input.status;

  const record: LmsProgressRecord = {
    id: `${input.classId}:${input.itemId}`,
    classId: input.classId,
    itemId: input.itemId,
    studentId: "local_researcher",
    status: nextStatus,
    score: nextScore,
    maxScore: nextMax,
    attemptsCount: (prev?.attemptsCount || 0) + (input.incrementAttempt ? 1 : 0),
    bestScore,
    payload: {
      ...(prev?.payload || {}),
      ...(input.payload || {}),
    },
    completedAt:
      nextStatus === "COMPLETED" ? prev?.completedAt || now : prev?.completedAt || "",
    updatedAt: now,
  };

  classMap[input.itemId] = record;
  all[input.classId] = classMap;

  if (isBrowser()) {
    try {
      window.localStorage.setItem(KEY_PROGRESS, JSON.stringify(all));
      if (input.joinCode) {
        enrollInLmsCourse(input.classId, input.joinCode);
      }
    } catch {
      // ignore
    }
  }
  return record;
}

export function loadClassNotesAndQa(classId: string): LmsQaPost[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(KEY_QA_NOTES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.[classId]) ? parsed[classId] : [];
  } catch {
    return [];
  }
}

export function addClassNoteOrQa(
  classId: string,
  itemId: string,
  content: string,
): LmsQaPost[] {
  if (!isBrowser() || !content.trim()) return loadClassNotesAndQa(classId);
  const profile = loadLearnerProfile();
  let all: Record<string, LmsQaPost[]> = {};
  try {
    const raw = window.localStorage.getItem(KEY_QA_NOTES);
    if (raw) all = JSON.parse(raw) || {};
  } catch {
    all = {};
  }
  const post: LmsQaPost = {
    id: `note_${Date.now()}`,
    classId,
    itemId,
    authorName: profile.fullName,
    studentCode: profile.studentCode,
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };
  const nextList = [post, ...(all[classId] || [])];
  all[classId] = nextList;
  try {
    window.localStorage.setItem(KEY_QA_NOTES, JSON.stringify(all));
  } catch {
    // ignore
  }
  return nextList;
}

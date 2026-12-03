import type { Attendance } from "@/types";

// MOCK DATA — replace with API call
const attendance: Attendance[] = [
  { id: "a1", studentId: "s1", courseId: "c1", date: "2026-11-30", status: "present" },
  { id: "a2", studentId: "s1", courseId: "c2", date: "2026-11-30", status: "absent" },
  { id: "a3", studentId: "s2", courseId: "c1", date: "2026-12-01", status: "present" },
  { id: "a4", studentId: "s2", courseId: "c2", date: "2026-12-01", status: "present" },
];

export async function GET() {
  return Response.json(attendance);
}

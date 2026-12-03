import type { Grade } from "@/types";

// MOCK DATA — replace with API call
const grades: Grade[] = [
  { id: "g1", studentId: "s1", courseId: "c1", value: 8.5 },
  { id: "g2", studentId: "s1", courseId: "c2", value: 9 },
  { id: "g3", studentId: "s2", courseId: "c1", value: 7.25 },
  { id: "g4", studentId: "s2", courseId: "c2", value: 6 },
];

export async function GET() {
  return Response.json(grades);
}

function validateGradeInput(body: unknown): string | null {
  if (typeof body !== "object" || body === null) {
    return "Request body must be a JSON object.";
  }
  const { studentId, courseId, value } = body as Record<string, unknown>;
  if (typeof studentId !== "string" || studentId.trim() === "") {
    return "studentId must be a non-empty string.";
  }
  if (typeof courseId !== "string" || courseId.trim() === "") {
    return "courseId must be a non-empty string.";
  }
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return "value must be a number.";
  }
  if (value < 0 || value > 10) {
    return "value must be between 0 and 10.";
  }
  return null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const error = validateGradeInput(body);
  if (error) {
    return Response.json({ error }, { status: 400 });
  }

  const { studentId, courseId, value } = body as Omit<Grade, "id">;
  const created: Grade = {
    id: crypto.randomUUID(),
    studentId,
    courseId,
    value,
  };
  // MOCK DATA — replace with API call
  grades.push(created);

  return Response.json(created, { status: 201 });
}

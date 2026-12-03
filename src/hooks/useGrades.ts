import { useQuery } from "@tanstack/react-query";
import type { Grade } from "@/types";

async function fetchGrades(): Promise<Grade[]> {
  const response = await fetch("/api/grades");
  if (!response.ok) {
    throw new Error(`Failed to load grades (status ${response.status}).`);
  }
  return response.json();
}

export function useGrades() {
  const query = useQuery({
    queryKey: ["grades"],
    queryFn: fetchGrades,
  });

  return {
    grades: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}

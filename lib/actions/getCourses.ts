import { createServerClient } from "../supabase/server"; 

export async function getCourses() {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
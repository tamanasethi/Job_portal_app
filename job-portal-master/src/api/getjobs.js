export async function getJobs(token) {
  const supabase = await supabaseClient(token);

  console.log("🔑 Token inside getJobs:", token); // token aa raha hai kya check

  const { data, error } = await supabase
    .from("jobs")
    .select("*");

  if (error) {
    console.error("❌ Error fetching Jobs:", error);
    return [];
  }

  console.log("✅ Jobs fetched:", data);  // console me dikhega
  return data;
}



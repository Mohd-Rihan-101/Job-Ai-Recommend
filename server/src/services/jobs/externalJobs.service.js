import axios from "axios";
import { loadEnv } from "../../config/env.js";

// Docs: https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch
export async function getExternalJobs({ query = "developer", location = "India", page = 1 }) {
  const { RAPIDAPI_KEY } = loadEnv();

  const options = {
    method: "GET",
    url: "https://jsearch.p.rapidapi.com/search",
    params: {
      query, // e.g., "react developer in india"
      page: String(page),
      num_pages: "1"
    },
    headers: {
      "x-rapidapi-key": RAPIDAPI_KEY,
      "x-rapidapi-host": "jsearch.p.rapidapi.com"
    }
  };

  const { data } = await axios.request(options);

  const jobs = (data?.data || []).map(item => ({
    title: item.job_title,
    company: item.employer_name || "Not specified",
    location: item.job_city || item.job_country || "Remote",
    skills: [], // API often lacks skill tags; AI will infer from title/desc
    type: item.job_employment_type || "Full-time",
    experience: "N/A",
    url: item.job_apply_link || item.job_publisher_link || ""
  }));

  return jobs;
}

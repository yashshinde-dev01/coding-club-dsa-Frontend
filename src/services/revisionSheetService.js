import api from "./api";

// Fetch logged-in user's Revision Sheet
export async function getRevisionSheet() {
  const response = await api.get("/revision-sheet");
  return response.data.data;
}

// Add a question to Revision Sheet
export async function addToRevisionSheet(questionId) {
  const response = await api.post(`/revision-sheet/${questionId}`);
  return response.data;
}

// Remove a question from Revision Sheet
export async function removeFromRevisionSheet(questionId) {
  const response = await api.delete(`/revision-sheet/${questionId}`);
  return response.data;
}

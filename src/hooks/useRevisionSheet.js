import { useEffect, useState } from "react";
import {
  getRevisionSheet,
  addToRevisionSheet,
  removeFromRevisionSheet,
} from "../services/revisionSheetService";

export function useRevisionSheet(user) {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch the student's Revision Sheet
  async function fetchRevisionSheet() {
    try {
      setLoading(true);
      setError("");

      const data = await getRevisionSheet();

      setBookmarks(
        data
          .map((item) => item.question)
          .filter(Boolean)
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to fetch your Revision Sheet."
      );
    } finally {
      setLoading(false);
    }
  }

  // Fetch bookmarks when the user logs in
  useEffect(() => {
    if (!user) {
      setBookmarks([]);
      setError("");
      return;
    }

    fetchRevisionSheet();
  }, [user?.id]);

  // Add a question to Revision Sheet
  async function addBookmark(questionId) {
    try {
      setError("");

      await addToRevisionSheet(questionId);
      await fetchRevisionSheet();

      return { ok: true };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to bookmark this question.";

      setError(message);

      return { ok: false, error: message };
    }
  }

  // Remove a question from Revision Sheet
  async function removeBookmark(questionId) {
    try {
      setError("");

      await removeFromRevisionSheet(questionId);
      await fetchRevisionSheet();

      return { ok: true };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to remove this bookmark.";

      setError(message);

      return { ok: false, error: message };
    }
  }

  // Check whether a question is bookmarked
  function isBookmarked(questionId) {
    return bookmarks.some(
      (question) => String(question._id) === String(questionId)
    );
  }

  return {
    bookmarks,
    loading,
    error,
    addBookmark,
    removeBookmark,
    isBookmarked,
    refreshRevisionSheet: fetchRevisionSheet,
  };
}

export default useRevisionSheet;

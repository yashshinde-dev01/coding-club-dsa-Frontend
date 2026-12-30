export function RevisionSheet({
  bookmarks = [],
  loading = false,
  onRemoveBookmark,
}) {
  if (loading) {
    return (
      <div className="py-10 text-center text-sm text-[#778392]">
        Loading your Revision Sheet...
      </div>
    );
  }

  return (
    <section>
      <div className="mb-[22px]">
        <h1 className="text-[25px] tracking-[-0.7px] text-[#202d3c] font-bold mt-0 mb-[6px]">
          Revision Sheet
        </h1>

        <p className="text-[12px] text-[#7c8794] m-0">
          Your personal collection of questions to revisit and practice.
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="bg-white border border-[#e9edf1] rounded-[9px] px-[20px] py-[35px] text-center">
          <h2 className="text-[15px] text-[#354456] font-bold mt-0 mb-[7px]">
            Your Revision Sheet is empty
          </h2>

          <p className="text-[11px] text-[#8993a0] m-0">
            Bookmark questions from your roadmap to save them here.
          </p>
        </div>
      ) : (
        <div className="grid gap-[10px]">
          {bookmarks.map((question) => (
            <article
              key={question._id}
              className="bg-white border border-[#e9edf1] rounded-[9px] px-[18px] py-[17px] flex justify-between items-center gap-[15px] max-[580px]:items-start max-[580px]:flex-col"
            >
              <div>
                <h2 className="text-[13px] text-[#354456] mt-0 mb-[8px] font-bold">
                  {question.title}
                </h2>

                <div className="flex flex-wrap gap-[7px]">
                  <span className="text-[9px] text-[#6e7c8b] bg-[#f2f4f7] px-[9px] py-[5px] rounded-[5px]">
                    {question.platform}
                  </span>

                  <span className="text-[9px] text-[#6e7c8b] bg-[#f2f4f7] px-[9px] py-[5px] rounded-[5px]">
                    {question.difficulty}
                  </span>

                  <span className="text-[9px] text-[#6e7c8b] bg-[#f2f4f7] px-[9px] py-[5px] rounded-[5px]">
                    Day {question.day}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-[14px]">
                <a
                  href={question.problemLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] font-bold text-[#4a6e96] whitespace-nowrap no-underline"
                >
                  Practice ↗
                </a>

                <button
                  type="button"
                  onClick={() => onRemoveBookmark(question._id)}
                  className="border-0 bg-transparent text-[10px] font-semibold text-[#b45b5b] cursor-pointer whitespace-nowrap"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default RevisionSheet;

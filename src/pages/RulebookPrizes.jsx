const rules = [
  {
    number: "01",
    title: "Follow the daily roadmap",
    description:
      "Complete the 50-day DSA challenge in the given sequence. Each day focuses on a specific topic and set of problems.",
  },
  {
    number: "02",
    title: "Compulsory questions matter",
    description:
      "Solve the compulsory question assigned for the day. Only compulsory questions count towards your challenge progress and day completion.",
  },
  {
    number: "03",
    title: "Maintain consistency",
    description:
      "Consistency and maintaining your daily streak are important parts of this challenge. Try to practice every day instead of solving everything at once.",
  },
  {
    number: "04",
    title: "Respect day unlocking",
    description:
      "Days unlock sequentially. Future days remain locked until you become eligible to access them.",
  },
  {
    number: "05",
    title: "Practice optional questions",
    description:
      "Optional questions are additional practice. They help you strengthen your understanding but do not affect compulsory-day progress.",
  },
  {
    number: "06",
    title: "Be fair and honest",
    description:
      "Submit your own solutions, avoid copying others' work, and participate with the intention of learning.",
  },
];

function RuleCard({ number, title, description }) {
  return (
    <div className="flex gap-[14px] p-[17px] border border-[#e9edf1] rounded-[9px] bg-white">
      <span className="w-[32px] h-[32px] rounded-[7px] bg-[#edf2f7] text-[#365574] grid place-items-center text-[11px] font-[750] shrink-0">
        {number}
      </span>
      <div>
        <h3 className="text-[13px] font-bold text-[#2d3d50] mt-[2px] mb-[6px]">
          {title}
        </h3>
        <p className="text-[11px] leading-[1.7] text-[#7c8794] m-0">
          {description}
        </p>
      </div>
    </div>
  );
}

export function RulebookPrizes() {
  return (
    <>
      <div className="mb-[25px]">
        <span className="text-[10px] font-[750] tracking-[1.15px] text-[#8a95a3]">
          CHALLENGE GUIDELINES
        </span>
        <h1 className="text-[28px] max-[580px]:text-[24px] leading-[1.2] tracking-[-0.9px] mt-[8px] mb-[6px] font-[720] text-[#202d3c]">
          Rulebook & Prizes
        </h1>
        <p className="text-[13px] text-[#7c8794] m-0 leading-[1.6]">
          Understand the rules, stay consistent, and make the most of your
          50-Day DSA journey.
        </p>
      </div>

      <section className="bg-white border border-[#e9edf1] rounded-[10px] p-[21px] mb-[20px]">
        <span className="text-[10px] font-[750] tracking-[1px] text-[#8a95a3]">
          THE CHALLENGE
        </span>
        <h2 className="text-[17px] font-bold text-[#2d3d50] mt-[8px] mb-[7px]">
          50 Days of DSA
        </h2>
        <p className="text-[12px] leading-[1.8] text-[#7c8794] m-0">
          A structured learning challenge designed to help you build strong
          problem-solving fundamentals through daily practice. Your goal is
          not just to finish questions, but to develop a consistent learning
          habit.
        </p>

        <div className="grid grid-cols-3 gap-[10px] mt-[19px]">
          {[
            ["50", "Challenge days"],
            ["1", "Compulsory question/day"],
            ["Daily", "Consistency matters"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="bg-[#f7f9fb] rounded-[8px] p-[12px] max-[580px]:p-[9px]"
            >
              <strong className="block text-[17px] text-[#365574] font-[750]">
                {value}
              </strong>
              <span className="block text-[10px] text-[#8792a0] mt-[4px] leading-[1.5]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="mb-[10px]">
        <h2 className="text-[16px] font-bold text-[#2d3d50] mb-[5px]">
          Challenge rules
        </h2>
        <p className="text-[11px] text-[#8a95a3] m-0">
          Follow these guidelines throughout the challenge.
        </p>
      </div>

      <div className="grid gap-[10px] mb-[25px]">
        {rules.map((rule) => (
          <RuleCard key={rule.number} {...rule} />
        ))}
      </div>

      <section className="bg-white border border-[#e9edf1] rounded-[10px] p-[21px] mb-[20px]">
        <span className="text-[10px] font-[750] tracking-[1px] text-[#8a95a3]">
          REWARDS SYSTEM
        </span>
        <h2 className="text-[17px] font-bold text-[#2d3d50] mt-[8px] mb-[7px]">
          Goldie Coins
        </h2>
        <p className="text-[12px] leading-[1.8] text-[#7c8794] m-0">
          Goldie Coins are part of the challenge reward system. Optional
          questions provide an opportunity to earn additional coins while
          improving your problem-solving skills.
        </p>
        <div className="mt-[15px] bg-[#f7f9fb] rounded-[8px] p-[14px]">
          <strong className="text-[12px] text-[#354456]">
            Remember
          </strong>
          <p className="text-[11px] leading-[1.7] text-[#7c8794] mt-[5px] mb-0">
            Coins are separate from compulsory progress. Earning coins does
            not automatically complete a challenge day or unlock future days.
          </p>
        </div>
      </section>

      <section className="bg-white border border-[#e9edf1] rounded-[10px] p-[21px]">
        <span className="text-[10px] font-[750] tracking-[1px] text-[#8a95a3]">
          RECOGNITION
        </span>
        <h2 className="text-[17px] font-bold text-[#2d3d50] mt-[8px] mb-[7px]">
          Prizes & Recognition
        </h2>
        <p className="text-[12px] leading-[1.8] text-[#7c8794] m-0">
          Participants will be recognised for their dedication and
          performance throughout the challenge.
        </p>

        <div className="grid gap-[10px] mt-[16px]">
          {[
            ["Consistency", "For students who maintain regular participation."],
            ["Completion", "For students who successfully complete the challenge."],
            ["Performance", "For students who demonstrate strong overall performance."],
          ].map(([title, description]) => (
            <div
              key={title}
              className="flex items-start justify-between gap-[12px] border-b border-[#edf0f3] pb-[12px] last:border-0 last:pb-0"
            >
              <div>
                <strong className="text-[12px] text-[#354456]">
                  {title}
                </strong>
                <p className="text-[10px] leading-[1.6] text-[#929ba6] mt-[4px] mb-0">
                  {description}
                </p>
              </div>
              <span className="text-[9px] font-bold text-[#8a95a3] bg-[#f2f4f6] rounded-[5px] px-[8px] py-[5px] whitespace-nowrap">
                Recognition
              </span>
            </div>
          ))}
        </div>

        <div className="mt-[17px] rounded-[8px] bg-[#f7f9fb] p-[13px]">
          <strong className="text-[11px] text-[#354456]">
            Prize details
          </strong>
          <p className="text-[10px] leading-[1.7] text-[#8792a0] mt-[5px] mb-0">
            Specific prizes and reward details will be announced by the
            Coding Club.
          </p>
        </div>
      </section>
    </>
  );
}

export default RulebookPrizes;

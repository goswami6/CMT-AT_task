"use client";
import Image from "next/image";

export default function TimelineSection() {
  const milestones = [
    {
      year: 2026,
      title: "Newtro-X Project Kickoff",
      desc: [
        "Launch of Newtro-X, our base segment brand.",
        "Introducing the world's first non-expiry water bottle.",
      ],
      img: "/2026.webp",
    },
    {
      year: 2027,
      title: "Black Plum Premium Segment",
      desc: ["Launch of Colin, Dish Wash, Toilet Cleaner, and Floor Cleaner."],
      img: "/2027.webp",
    },
    {
      year: 2028,
      title: "Our Vehicle Care Segment Launch",
      desc: ["Introduction of DM Water (battery), Coolant, and DEF Water."],
      img: "/2028.webp",
    },
    {
      year: 2029,
      title: "Black Plum Premium Segment",
      desc: [
        "Launch of our premium brand with enhanced minerals and benefits.",
        "Premium glass bottle packaging, professional branding.",
      ],
      img: "/2029.webp",
    },
    {
      year: 2030,
      title: "Java-X Major Achievement",
      desc: [
        "Launch of our highest premium segment brand with top enhancements.",
        "Super premium glass bottle, elite branding.",
      ],
      img: "/2030.webp",
    },
  ];

  return (
    <div className="text-[#03009b] py-16 px-4">
      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="flex items-center mb-12">
          <div className="text-5xl mr-4">🏆</div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#03009b]">
            Our{" "}
            <span className="relative z-10 bg-gradient-to-r from-[#4284FF] to-[#2ECC71] text-transparent bg-clip-text">
              Milestone
            </span>
          </h2>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden md:block">
          {/* Top Row: Show 2nd + 3rd milestones */}
          <div className="flex justify-between mb-24">
            <div className="w-1/3 invisible"></div>
            {milestones.slice(1, 3).map((milestone, idx) => (
              <div key={idx} className="w-1/3 px-4">
                <h3 className="text-xl font-bold">
                  <span className="text-primary">
                    {milestone.title.split(" ")[0]}
                  </span>
                  <span className="text-black">
                    {milestone.title.replace(milestone.title.split(" ")[0], "")}
                  </span>
                </h3>
                <div className="mt-2">
                  {milestone.desc.map((d, i) => (
                    <p key={i} className="text-sm md:text-base text-black">
                      {d}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Years with Arrows */}
          <div className="flex justify-center mb-16 gap-4 sm:gap-6 md:gap-10">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="relative flex flex-col items-center">
                <div className="relative flex items-center">
                  <div className="w-40 h-40 flex items-center justify-center rounded-lg overflow-hidden">
                    <Image
                      src={milestone.img}
                      alt={`Year ${milestone.year}`}
                      width={160}
                      height={160}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {idx < milestones.length - 1 && (
                    <div className="ml-2 sm:ml-4 flex items-center">
                      <Image
                        src="/arrow.webp"
                        alt="Arrow"
                        width={40}
                        height={40}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Row: Show 1st, 4th & 5th milestones */}
          <div className="flex justify-between">
            {[milestones[0], milestones[3], milestones[4]].map(
              (milestone, idx) => (
                <div key={idx} className="w-1/3 px-4">
                  <h3 className="text-xl font-bold">
                    <span className="text-primary">
                      {milestone.title.split(" ")[0]}
                    </span>
                    <span className="text-black">
                      {milestone.title.replace(
                        milestone.title.split(" ")[0],
                        ""
                      )}
                    </span>
                  </h3>
                  <div className="mt-2">
                    {milestone.desc.map((d, i) => (
                      <p key={i} className="text-sm md:text-base text-black">
                        {d}
                      </p>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden">
          {milestones.map((milestone, idx) => (
            <div
              key={idx}
              className="mb-10 pb-10 border-b border-gray-200 last:border-0"
            >
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-white border-2 border-primary flex items-center justify-center rounded-lg shadow-md mr-4 overflow-hidden">
                  <Image
                    src={milestone.img}
                    alt={`Year ${milestone.year}`}
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-lg font-bold text-black">
                  {milestone.title}
                </h3>
              </div>
              <div className="pl-20">
                {milestone.desc.map((d, i) => (
                  <p key={i} className="text-sm text-black mb-2">
                    {d}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

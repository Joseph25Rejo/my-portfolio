import React from "react";
import imgScreenshot from "figma:asset/f887c0c006991881c330944e9d02ffdfd0e3b22c.png";
import imgImage26 from "figma:asset/15db00937402369c59cc79df6876c0396920387c.png";

export function Projects() {
  const projects = [
    {
      title: "QuarksFinance",
      description:
        "Algorithmic Trading Platform with Backtesting, Live Strategies and Sentimental Analysis",
      image: imgScreenshot,
      tags: [
        "Next JS",
        "Sqlite",
        "Flask",
        "Firebase",
        "Joseph",
      ],
    },
    {
      title: "Hatch",
      description:
        "Web Platform that streamlines hackathon creation, team formation, submissions and judging.",
      image: imgImage26,
      tags: [
        "Next JS",
        "Sqlite",
        "Flask",
        "Firebase",
        "Joseph",
      ],
    },
    {
      title: "LinkRide",
      description:
        "Algorithmic Trading Platform with Backtesting, Live Strategies and Sentimental Analysis",
      image: imgScreenshot,
      tags: [
        "Next JS",
        "Sqlite",
        "Flask",
        "Firebase",
        "Joseph",
      ],
    },
    {
      title: "QuarksFinance",
      description:
        "Algorithmic Trading Platform with Backtesting, Live Strategies and Sentimental Analysis",
      image: imgScreenshot,
      tags: [
        "Next JS",
        "Sqlite",
        "Flask",
        "Firebase",
        "Joseph",
      ],
    },
  ];

  return (
    <section
      id="portfolio"
      className="relative w-full py-24 px-8"
      style={{
        background:
          "radial-gradient(ellipse 96px 7825px at 50% 50%, rgba(0,0,0,0.16), rgba(26,21,21,0))",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex justify-center mb-20">
          <div className="relative">
            <div className="border-8 border-black w-[367px] h-[107px] flex items-center justify-center">
              <h2 className="text-[30px] font-bold font-['Montserrat'] text-black text-center tracking-[10.6614px]">
                Projects
              </h2>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  title,
  description,
  image,
  tags,
}: {
  title: string;
  description: string;
  image: string;
  tags: string[];
}) {
  return (
    <div className="bg-white rounded-[12px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow flex flex-col">
      {/* Project Title and Description */}
      <div className="px-6 py-5">
        <h3 className="text-[18px] font-medium font-['Source_Code_Pro'] text-black text-center mb-1">
          {title}
        </h3>
        <p className="text-[14px] font-['Source_Code_Pro'] text-[#666] text-center">
          {description}
        </p>
      </div>

      {/* Project Image */}
      <div className="overflow-hidden rounded-[6px] border border-black mx-6">
        <img
          alt={title}
          className="w-full h-[326px] object-cover"
          src={image}
        />
      </div>

      {/* Tags */}
      <div className="px-6 py-5 flex justify-center gap-8 flex-wrap">
        {tags.slice(0, 5).map((tag, idx) => (
          <div
            key={idx}
            className="flex items-center gap-[6px]"
          >
            <div className="w-[16px] h-[16px] rounded-full bg-[#DEDEDE]" />
            <span className="text-[14px] font-['Source_Code_Pro'] text-[#666] whitespace-nowrap">
              {tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
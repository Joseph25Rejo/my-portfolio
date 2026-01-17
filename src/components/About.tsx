import imgSeparatorBlack2 from "figma:asset/07c0d9fd8d83d78972a938739280579decfc2333.png";

export function About() {
  return (
    <section
      id="about"
      className="relative w-full py-24 px-8"
      style={{
        background: 'radial-gradient(ellipse 96px 5945px at 50% 50%, rgba(1,1,1,0.16), rgba(26,21,21,0))',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            <div className="border-8 border-black w-[404px] h-[107px] flex items-center justify-center">
              <h2 className="text-[30px] font-bold font-['Montserrat'] text-black text-center tracking-[10.6614px]">
                ABOUT ME
              </h2>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="max-w-[1700px] mx-auto mb-16">
          <p className="text-[22.5px] font-['Open_Sans'] text-black text-center leading-[1.387]">
            I'm a <span className="font-semibold">5th semester student</span> at{' '}
            <span className="font-bold">RV College of Engineering</span> with nearly five years of
            coding experience, blending creativity and logic to build impactful digital solutions.
            Passionate about <span className="font-bold">Full-stack development</span>, I've worked
            extensively with{' '}
            <span className="font-bold">Node.js, Flask, React, Next.js, MongoDB, and Firebase</span>,
            crafting everything from scalable APIs to seamless front-end interfaces. I thrive at the
            intersection of learning and building—constantly evolving my skillset while delivering
            clean, efficient, and modern solutions. Whether it's prototyping an idea or deploying a
            full-fledged application, I bring both curiosity and commitment to every project.
          </p>
        </div>

        {/* Explore Button */}
        <div className="flex justify-center mb-20">
          <button className="flex items-center gap-4 group">
            <div className="w-[32px] h-[2px] bg-black" />
            <span className="text-[15px] font-semibold font-['Montserrat'] text-black">EXPLORE</span>
            <div className="w-[32px] h-[2px] bg-black" />
          </button>
        </div>

        {/* Separator */}
        <div className="flex justify-center mb-16">
          <img alt="" className="w-[170px] h-[12px]" src={imgSeparatorBlack2} />
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto mb-16">
          <ServiceCard
            title="DESIGN"
            description="I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job."
          />
          <ServiceCard
            title="DEVELOPMENT"
            description="I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job."
          />
          <ServiceCard
            title="MAINTENANCE"
            description="I can design the site based on your needs and suggestions. I can also design the site from scratch and consult you during the job."
          />
        </div>

        {/* Bottom Separator */}
        <div className="flex justify-center">
          <img alt="" className="w-[170px] h-[12px]" src={imgSeparatorBlack2} />
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <h3 className="text-[22px] font-bold font-['Montserrat'] text-black tracking-[4.0784px] mb-6">
        {title}
      </h3>
      <p className="text-[14px] font-light font-['Open_Sans'] text-black text-justify max-w-[431px]">
        {description}
      </p>
    </div>
  );
}
import svgPaths from "../imports/svg-2hp7cd6dn5";
import imgGitIcon1788C1 from "figma:asset/ff00c08760983e0e037aaf6ab4e004f4d147276a.png";
import imgImage17 from "figma:asset/5408fc9b192b9d9de925e2e534ab527f45c9240f.png";
import imgImage18 from "figma:asset/840296fac39cabf8cd0e45c5d21e9e49f444067f.png";
import imgImage27 from "figma:asset/b1aa51a4271baa233c6227af840329647c4ede85.png";
import imgImage21 from "figma:asset/1a4a63506dcd1983393957af333762ebcbee8703.png";

export function Skills() {
  const usingNow = [
    { name: 'HTML5', icon: 'html' },
    { name: 'CSS3', icon: 'css' },
    { name: 'NODE JS', icon: 'node' },
    { name: 'JAVASCRIPT', icon: 'js' },
    { name: 'REACT', icon: 'react' },
    { name: 'MongoDB', icon: 'mongo' },
    { name: 'GIT', icon: 'git' },
    { name: 'FIGMA', icon: 'figma' },
  ];

  const learning = [
    { name: 'NODEJS', icon: 'bootstrap' },
    { name: 'MySQL', icon: 'mysql' },
    { name: 'TYPESCRIPT', icon: 'typescript' },
  ];

  const otherSkills = [
    { name: 'English', image: imgImage18 },
    { name: 'Java', image: imgImage21 },
    { name: 'Python', image: imgImage27 },
    { name: 'C', image: imgImage17 },
  ];

  return (
    <section
      id="skills"
      className="relative w-full py-24 px-8"
      style={{
        background: 'radial-gradient(ellipse 96px 8065px at 50% 50%, rgba(0,0,0,0.16), rgba(26,21,21,0))',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex justify-center mb-20">
          <div className="relative">
            <div className="border-8 border-black w-[404px] h-[107px] flex items-center justify-center">
              <h2 className="text-[30px] font-bold font-['Montserrat'] text-black text-center tracking-[10.6614px]">
                SKILLS
              </h2>
            </div>
          </div>
        </div>

        {/* Using Now */}
        <div className="mb-24">
          <h3 className="text-[30px] font-bold font-['Montserrat'] text-black tracking-[5.5614px] mb-12">
            USING NOW:
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {usingNow.map((skill) => (
              <SkillIcon key={skill.name} name={skill.name} icon={skill.icon} />
            ))}
          </div>
        </div>

        {/* Learning */}
        <div className="mb-24">
          <h3 className="text-[30px] font-bold font-['Montserrat'] text-black tracking-[5.5614px] mb-12">
            LEARNING:
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            {learning.map((skill) => (
              <SkillIcon key={skill.name} name={skill.name} icon={skill.icon} />
            ))}
          </div>
        </div>

        {/* Other Skills */}
        <div>
          <h3 className="text-[30px] font-bold font-['Montserrat'] text-black tracking-[5.5614px] mb-12">
            OTHER SKILLS:
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {otherSkills.map((skill) => (
              <div key={skill.name} className="flex flex-col items-center">
                <div className="w-[100px] h-[100px] mb-6">
                  <img
                    alt={skill.name}
                    className="w-full h-full object-cover"
                    src={skill.image}
                  />
                </div>
                <p className="text-[24px] font-['Montserrat'] text-black text-center tracking-[3.2491px]">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillIcon({ name, icon }: { name: string; icon: string | null }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-[100px] h-[100px] mb-6 relative">
        {icon === 'html' && <HTMLIcon />}
        {icon === 'css' && <CSSIcon />}
        {icon === 'node' && <NodeIcon />}
        {icon === 'js' && <JSIcon />}
        {icon === 'react' && <ReactIcon />}
        {icon === 'mongo' && <MongoDBIcon />}
        {icon === 'git' && <GitIcon />}
        {icon === 'figma' && <FigmaIcon />}
        {icon === 'bootstrap' && <BootstrapIcon />}
        {icon === 'typescript' && <TypeScriptIcon />}
        {icon === 'mysql' && <MySQLIcon />}
      </div>
      <p className="text-[24px] font-['Montserrat'] text-black text-center tracking-[3.2491px]">
        {name}
      </p>
    </div>
  );
}

function HTMLIcon() {
  return (
    <svg className="w-full h-full" viewBox="0 0 96.242 100" fill="none">
      <path d={svgPaths.p2e00ac00} fill="#FF5722" />
      <path d={svgPaths.p4061980} fill="#FAFAFA" />
    </svg>
  );
}

function CSSIcon() {
  return (
    <svg className="w-full h-full" viewBox="0 0 84.1417 100" fill="none">
      <path d={svgPaths.p3da50d00} fill="#2196F3" />
      <path d={svgPaths.pca6f180} fill="#FAFAFA" />
    </svg>
  );
}

function JSIcon() {
  return (
    <svg className="w-full h-full" viewBox="0 0 96.242 100" fill="none">
      <rect width="96.242" height="100" fill="#F7DF1E" />
      <path d={svgPaths.p3c8ea780} fill="black" />
      <path d={svgPaths.p1d1db8c0} fill="black" />
    </svg>
  );
}

function NodeIcon() {
  return (
    <svg className="w-full h-full" viewBox="0 0 85.4772 99.8144" fill="none">
      <path d={svgPaths.p2729e200} fill="#539E43" />
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg className="w-full h-full" viewBox="0 0 105.797 99.458" fill="none">
      <path d={svgPaths.p1c429b00} fill="white" />
      <path d={svgPaths.p24f45bc0} fill="#53C1DE" />
      <path d={svgPaths.p68a6b80} fill="white" />
      <path d={svgPaths.p260d80} fill="#53C1DE" />
    </svg>
  );
}

function MongoDBIcon() {
  return (
    <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
      <rect width="100" height="100" fill="#47A248" rx="10" />
      <path 
        d="M50 15C50 15 35 30 35 50C35 70 50 85 50 85C50 85 65 70 65 50C65 30 50 15 50 15Z" 
        fill="white"
      />
      <path 
        d="M48 80V90L50 95L52 90V80H48Z" 
        fill="white"
      />
    </svg>
  );
}

function GitIcon() {
  return (
    <img
      alt="Git"
      className="w-full h-full object-cover"
      src={imgGitIcon1788C1}
    />
  );
}

function FigmaIcon() {
  return (
    <svg className="w-full h-full" viewBox="0 0 69.4915 100" fill="none">
      <path d={svgPaths.pf960c00} fill="#0ACF83" />
      <path d={svgPaths.p68c67f0} fill="#A259FF" />
      <path d={svgPaths.p248ad400} fill="#F24E1E" />
      <path d={svgPaths.p16b72200} fill="#FF7262" />
      <path d={svgPaths.p27297b00} fill="#1ABCFE" />
    </svg>
  );
}

function BootstrapIcon() {
  return (
    <svg className="w-full h-full" viewBox="0 0 96.242 100" fill="none">
      <path d={svgPaths.p128da880} fill="#563D7C" />
      <path d={svgPaths.p1cd850f0} fill="white" />
    </svg>
  );
}

function TypeScriptIcon() {
  return (
    <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
      <path d={svgPaths.p3f930e40} fill="#007ACC" />
      <path d={svgPaths.p3e2ded00} fill="white" />
      <path d={svgPaths.p65b3280} fill="white" />
    </svg>
  );
}

function MySQLIcon() {
  return (
    <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
      <rect width="100" height="100" fill="#00758F" rx="10" />
      <text 
        x="50" 
        y="60" 
        fontSize="32" 
        fontWeight="bold" 
        fill="white" 
        textAnchor="middle" 
        fontFamily="Arial, sans-serif"
      >
        SQL
      </text>
      <circle cx="25" cy="35" r="8" fill="#F29111" />
      <circle cx="50" cy="35" r="8" fill="#F29111" />
      <circle cx="75" cy="35" r="8" fill="#F29111" />
    </svg>
  );
}
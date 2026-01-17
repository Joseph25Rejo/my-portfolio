import svgPaths from "./svg-frpgf4qltt";
import imgImage22 from "figma:asset/d3461c39e0fb0a272ab5995b4db0b61f472aa4a4.png";

function Group1() {
  return (
    <div className="absolute inset-[2.98%_10.13%_93.51%_81.6%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 27">
        <g id="Group 8">
          <path d={svgPaths.p3af4a200} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p27ced580} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p18725300} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[0_1.83%_0_2.07%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.1343 35">
        <g id="Group">
          <path d={svgPaths.p3d816480} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.pda37e00} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Logo() {
  return (
    <div className="absolute inset-[2.59%_78.46%_92.87%_10.4%] overflow-clip" data-name="logo 1">
      <Group />
    </div>
  );
}

export default function Mobile() {
  return (
    <div className="bg-black relative size-full" data-name="mobile">
      <div className="absolute aspect-[325/418] left-0 right-0 top-[218px]" data-name="image 22">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage22} />
      </div>
      <div className="absolute flex inset-[66.15%_-88.4%_-99.53%_-74.93%] items-center justify-center">
        <div className="flex-none h-[822px] rotate-[257.877deg] w-[875.287px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 875.287 822">
              <path d="M0 0H875.287V822H0V0Z" fill="var(--fill-0, #D7D7D7)" id="Rectangle 83" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[65.5%_-88.79%_-81.63%_-14.93%] items-center justify-center">
        <div className="flex-none h-[613.012px] rotate-[257.88deg] w-[784.109px]">
          <div className="bg-[rgba(0,0,0,0.56)] size-full" />
        </div>
      </div>
      <div className="absolute flex flex-col font-['Raleway:Bold',sans-serif] font-bold inset-[84.05%_71.2%_13.23%_9.87%] justify-end leading-[0] text-[20px] text-center text-white">
        <p className="css-4hzbpn leading-[normal]">Hi, I am</p>
      </div>
      <p className="absolute css-4hzbpn font-['Raleway:Bold',sans-serif] font-bold inset-[86.77%_27.73%_8.17%_9.87%] leading-[normal] text-[35px] text-center text-white">Joseph R M</p>
      <p className="absolute css-4hzbpn font-['Raleway:ExtraBold',sans-serif] font-extrabold inset-[92.35%_27.73%_5.45%_6.4%] leading-[normal] text-[12px] text-center text-white">Full Stack Developer and 3rdYear Student</p>
      <div className="absolute inset-[83.79%_8.62%_12.97%_84.53%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.6799 25">
          <path d={svgPaths.p24d50200} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[76.78%_8.25%_19.97%_84.8%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.0593 25">
          <path d={svgPaths.p2e8bc100} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[90.79%_8.53%_5.97%_84.8%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.9999 25">
          <path d={svgPaths.p29aab500} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[0_-1.07%_92.22%_-0.8%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 382 60">
          <path d="M0 0H382V60H0V0Z" fill="var(--fill-0, black)" id="Rectangle 76" />
        </svg>
      </div>
      <Group1 />
      <Logo />
    </div>
  );
}
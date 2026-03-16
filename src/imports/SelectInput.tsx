import svgPaths from "./svg-0f0lzha2vv";

export default function SelectInput() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative size-full" data-name="SelectInput">
      <div className="bg-[#1d1d1e] h-[56px] relative rounded-[16px] shrink-0 w-full" data-name="input">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="flex flex-[1_0_0] flex-col font-['TT_Turns:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#585859] text-[16px]" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
              <p className="leading-[24px]">Placeholder</p>
            </div>
            <div className="relative shrink-0 size-[20px]" data-name="Chevron icon">
              <div className="-translate-y-1/2 absolute aspect-[16/8] left-[20.83%] right-[20.83%] top-[calc(50%+0.5px)]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 5.83333">
                  <path d={svgPaths.p369e7600} fill="var(--fill-0, #7A7A7B)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
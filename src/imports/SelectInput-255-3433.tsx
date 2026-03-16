import svgPaths from "./svg-p06tnfxc8l";

export default function SelectInput() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative size-full" data-name="SelectInput">
      <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-[345px]" data-name="Lable">
        <p className="font-['TT_Turns:Regular',sans-serif] leading-[21px] not-italic relative shrink-0 text-[#7a7a7b] text-[14px] whitespace-nowrap" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
          Title
        </p>
        <div className="relative shrink-0 size-[16px]" data-name="icons/b-info">
          <div className="absolute flex inset-[8.33%] items-center justify-center">
            <div className="flex-none rotate-180 size-[20px]">
              <div className="relative size-full" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
                  <g id="Vector">
                    <path d={svgPaths.p857c880} fill="var(--fill-0, #7A7A7B)" />
                    <path d={svgPaths.p2dd1dd00} fill="var(--fill-0, #7A7A7B)" />
                    <path d={svgPaths.pa2ddc80} fill="var(--fill-0, #7A7A7B)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#1d1d1e] h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="input">
        <div aria-hidden="true" className="absolute border border-[#f4d9bb] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[12px] relative size-full">
            <div className="flex flex-[1_0_0] flex-col font-['TT_Turns:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#585859] text-[14px]" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
              <p className="leading-[21px]">Placeholder</p>
            </div>
            <div className="relative shrink-0 size-[16px]" data-name="Chevron icon">
              <div className="-translate-y-1/2 absolute aspect-[16/8] left-[20.83%] right-[20.83%] top-[calc(50%+0.5px)]" data-name="Union">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 4.66667">
                  <path d={svgPaths.p38b75900} fill="var(--fill-0, #7A7A7B)" id="Union" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
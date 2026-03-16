function Label() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[2px] relative shrink-0" data-name="Label">
      <div aria-hidden="true" className="absolute border-[#3b3b3c] border-b border-dashed inset-0 pointer-events-none" />
      <div className="flex flex-col font-['TT_Turns:Regular',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#7a7a7b] text-[12px] w-[57px]" style={{ fontFeatureSettings: "'lnum', 'tnum'" }}>
        <p className="leading-[18px]">View more</p>
      </div>
    </div>
  );
}

export default function DottedTextLink() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="DottedTextLink">
      <Label />
    </div>
  );
}
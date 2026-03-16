export default function SwitchControl() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-end relative size-full" data-name="SwitchControl">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[16px] relative rounded-[14px] w-[28px]">
            <div aria-hidden="true" className="absolute border border-[#f4d9bb] border-solid inset-0 pointer-events-none rounded-[14px]" />
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute bg-[#f4d9bb] right-[3px] rounded-[12px] size-[10px] top-1/2" />
    </div>
  );
}
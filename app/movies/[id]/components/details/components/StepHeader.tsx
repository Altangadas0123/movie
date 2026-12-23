type StepHeaderProps = {
  step: string;
  title: string;
  rightText?: string;
};

export const StepHeader = ({ step, title, rightText }: StepHeaderProps) => {
  return (
    <div className="flex justify-between w-full min-w-0 max-w-full overflow-x-auto">
      <div className="flex gap-3">
        <div className="w-8 h-8 rounded-full flex justify-center items-center font-semibold text-sm text-[#171717] bg-[#1717171A] dark:bg-[#E5E5E51A] dark:text-[#E7E5E4]">
          {step}
        </div>
        <h2 className="flex items-center font-semibold text-xl text-[#0A0A0A] dark:text-[#FAFAFA]">{title}</h2>
      </div>
      {rightText && <span className="flex items-center text-xs text-[#737373]">{rightText}</span>}
    </div>
  );
};
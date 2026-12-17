type StepHeaderProps = {
  step: string;
  title: string;
  rightText?: string;
};

export const StepHeader = ({ step, title, rightText }: StepHeaderProps) => {
  return (
    <div className="flex justify-between">
      <div className="flex gap-3">
        <div className="w-8 h-8 rounded-full flex justify-center items-center bg-[#E5E5E51A] font-semibold text-sm text-[#E7E5E4]">
          {step}
        </div>
        <h2 className="flex items-center font-semibold text-xl text-[#FAFAFA]">{title}</h2>
      </div>
      {rightText && <span className="flex items-center text-xs text-[#A1A1A1]">{rightText}</span>}
    </div>
  );
};
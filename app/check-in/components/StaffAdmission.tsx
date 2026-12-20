import { useState } from "react";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type StaffAdmissionProps = {
  checkedIn: boolean;
  onCheckIn: (pin: string) => boolean;
};

export const StaffAdmission = ({ checkedIn, onCheckIn }: StaffAdmissionProps) => {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const handleCheckIn = () => {
    const ok = onCheckIn(pin);
    setError(ok ? "" : "Incorrect staff PIN.");
    if (ok) setPin("");
  };

  return (
    <div className="w-full flex flex-col gap-4 rounded-xl border border-[#1C1917] dark:border-[#525252] dark:bg-[#171717] p-4">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-sm dark:text-[#FAFAFA]">Staff admission</p>
        {checkedIn ? (
          <span className="flex items-center gap-1 text-xs font-medium text-[#A1A1A1]">
            <CircleCheck className="w-4 h-4" />
            Checked in
          </span>
        ) : (
          <span className="text-xs text-[#A1A1A1]">Awaiting check-in</span>
        )}
      </div>

      {checkedIn ? (
        <div className="flex flex-col gap-3">
          <p className="text-xs text-[#A1A1A1]">Everyone on this ticket has been admitted.</p>
          <Link
            href="/scan"
            className="w-full h-10.5 flex items-center justify-center rounded-[10px] bg-[#E5E5E5] font-medium text-sm text-[#171717] hover:bg-[#dededeb4]"
          >
            Scan next ticket
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <label htmlFor="staff-pin" className="text-xs dark:text-[#E7E5E4]">
            Staff PIN
          </label>

          <div className="flex gap-2">
            <Input
              id="staff-pin"
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pin}
              aria-invalid={Boolean(error)}
              onChange={(event) => {
                setPin(event.target.value);
                setError("");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && pin.length > 0) handleCheckIn();
              }}
              className="flex-1"
            />
            <Button
              onClick={handleCheckIn}
              disabled={pin.length === 0}
              className="h-9 shrink-0 rounded-[10px] bg-[#E5E5E5] px-4 font-medium text-sm text-[#171717] hover:bg-[#dededeb4] disabled:bg-[#404040] disabled:text-[#A1A1A1]"
            >
              Check in ticket
            </Button>
          </div>

          {error && (
            <p role="alert" className="text-xs text-[#F87171]">
              {error}
            </p>
          )}

          <p className="text-[10px] text-[#A1A1A1]">Checking in admits everyone on the ticket.</p>
        </div>
      )}
    </div>
  );
};
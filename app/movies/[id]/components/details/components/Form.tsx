"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ShieldCheck, X } from "lucide-react";
import { saveTicket } from "@/lib/ticket-storage";
import type { HallId, SelectedSeat } from "@/types/Booking";

const bookingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Name must be 80 characters or fewer."),
  phone: z.string().regex(/^\d{8}$/, "Enter an 8-digit phone number."),
});

type BookingFormValues = z.infer<typeof bookingSchema>;
type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

type FormProps = {
  movieId: number;
  movieTitle: string;
  showDate: string;
  posterPath?: string | null;
  selectedDate: Date;
  showtime: string;
  hallId: HallId;
  seats: SelectedSeat[];
  totalPrice: number;
  booking: boolean;
  setBooking: (booking: boolean) => void;
  onSeatsTaken: (seatIds: string[]) => void;
};

export const Form = ({
  movieId,
  movieTitle,
  showDate,
  posterPath,
  selectedDate,
  showtime,
  hallId,
  seats,
  totalPrice,
  booking,
  setBooking,
  onSeatsTaken,
}: FormProps) => {
  const router = useRouter();
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const formData = new FormData(event.currentTarget);
    const result = bookingSchema.safeParse({
      fullName: String(formData.get("fullName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
    });

    if (!result.success) {
      const nextErrors: BookingFormErrors = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if ((field === "fullName" || field === "phone") && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }

      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          movieId,
          showDate,
          movieName: movieTitle,
          date: selectedDate.toISOString(),
          showtime,
          hall: String(hallId),
          seats: seats.map((seat) => seat.id),
          ticketHolder: result.data.fullName,
          phoneNumber: result.data.phone,
          total: totalPrice,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        id?: unknown;
        error?: unknown;
        takenSeats?: unknown;
      } | null;

      if (response.status === 409) {
        const takenSeats = Array.isArray(payload?.takenSeats)
          ? payload.takenSeats.filter(
              (seatId): seatId is string => typeof seatId === "string",
            )
          : [];
        onSeatsTaken(takenSeats);
      }

      if (!response.ok) {
        throw new Error(
          typeof payload?.error === "string"
            ? payload.error
            : "Could not save your booking. Please try again.",
        );
      }
      if (typeof payload?.id !== "string") {
        throw new Error("The booking was saved but its ticket ID was missing.");
      }

      // Blob-д амжилттай хадгалагдсаны дараа л үргэлжилнэ
      saveTicket({
        bookingId: payload.id,
        movieTitle,
        posterPath,
        date: selectedDate.toISOString(),
        showtime,
        hallId,
        seats,
        totalPrice,
        holderName: result.data.fullName,
        holderPhone: result.data.phone,
      });
      router.push("/ticket");
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Could not save your booking. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const clearFieldError = (field: keyof BookingFormValues) => {
    setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`${booking ? "flex" : "hidden"} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-lg h-fit rounded-[14px] flex-col gap-4 p-4 border bg-[white] dark:bg-[#171717]`}
    >
      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <h2 className="font-medium text-2xl dark:text-[#FAFAFA]">
            You’re almost there.
          </h2>
          <Button
            type="button"
            onClick={() => setBooking(false)}
            className="w-7 h-7"
            aria-label="Close booking form"
          >
            <X />
          </Button>
        </div>

        <p className="text-sm text-[#A1A1A1]">
          Add your details to reserve these seats. No payment is collected in
          this learning app.
        </p>
      </div>

      <div className="flex flex-col rounded-[14px] border dark:border-[#525252] p-4.25 dark:bg-[#2626264D]">
        <p className="font-semibold text-sm dark:text-[#FAFAFA] mb-1">{movieTitle}</p>
        <p className="text-xs text-[#A1A1A1] mb-4">
          {format(selectedDate, "EEE, MMM d, yyyy")} · {showtime} · Hall {hallId}
        </p>
        {/* <div className="flex flex-wrap gap-2 mb-4">
          {seats.length > 0 ? (
            seats.map((seat) => (
              <span
                key={seat.id}
                className="flex justify-center items-center p-3 w-fit h-8.5 rounded-[10px] border border-[#9F0712] text-xs text-[#E7E5E4]"
              >
                {seat.id} · ₮ {seat.price.toLocaleString()}
              </span>
            ))
          ) : (
            <p className="text-xs text-[#A1A1A1]">No seats selected.</p>
          )}
        </div> */}
        <div className="h-8.25 flex border-t items-baseline-last justify-between border-[#525252]">
          <p className="dark:text-[#FAFAFA]">{seats.length} tickets</p>
          <p className="font-bold dark:text-[#FAFAFA]">₮ {totalPrice.toLocaleString()}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 h-fit w-full">
        <div className="flex flex-col justify-between">
          <label
            htmlFor="booking-full-name"
            className="font-medium text-sm dark:text-[#FAFAFA]"
          >
            Full name *
          </label>
          <Field>
            <Input
              id="booking-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby="booking-full-name-error"
              onChange={() => clearFieldError("fullName")}
            />
            <FieldDescription
              id="booking-full-name-error"
              role={errors.fullName ? "alert" : undefined}
              className={errors.fullName ? "text-[#F87171]" : undefined}
            >
              {errors.fullName}
            </FieldDescription>
          </Field>
        </div>

        <div className="flex flex-col justify-between">
          <label
            htmlFor="booking-phone"
            className="font-medium text-sm dark:text-[#FAFAFA]"
          >
            Phone number *
          </label>
          <Field>
            <Input
              id="booking-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="99112233"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby="booking-phone-description"
              onChange={() => clearFieldError("phone")}
            />
            <FieldDescription
              id="booking-phone-description"
              role={errors.phone ? "alert" : undefined}
              className={errors.phone ? "text-[#F87171]" : undefined}
            >
              {errors.phone || "Enter your 8-digit phone number."}
            </FieldDescription>
          </Field>
        </div>

        <Button
          type="submit"
          disabled={seats.length === 0 || submitting}
          className="w-full h-12 flex justify-center items-center rounded-[10px] border dark:border-[#000000] dark:bg-[#E5E5E5] dark:text-[#171717] dark:hover:bg-[#a5a4a4]"
        >
          <ShieldCheck />
          {submitting
            ? "Saving..."
            : `Confirm booking · ₮ ${totalPrice.toLocaleString()}`}
        </Button>

        {submitError && (
          <p role="alert" className="text-sm text-[#F87171]">
            {submitError}
          </p>
        )}

        <p className="w-full flex justify-center text-[10px] text-[#A1A1A1]">
          Keep your ticket link private. Your QR code is your entry pass.
        </p>
      </div>
    </form>
  );
};
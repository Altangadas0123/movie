"use client";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import type { HallConfig } from "@/constants/hall";
import type { HallId, MovieShowtime } from "@/types/Booking";
import { useSeatSelection } from "./hooks/useSeatSelection";
import { ShowtimePicker } from "./components/ShowtimePicker";
import { SeatPicker } from "./components/SeatPicker";
import { MobileSummaryBar } from "./components/MobileSummaryBar";
import { SelectionSummary } from "./components/SelectionSummary";
import { Form } from "./components/Form";

type SeatAvailability = {
  key: string;
  takenSeats: string[];
  error?: string;
};

const EMPTY_TAKEN_SEATS: string[] = [];

type DetailsMainProps = {
  movie: MovieShowtime;
  hall: HallConfig;
  hallId: HallId;
};

export const DetailsMain = ({ movie, hall, hallId }: DetailsMainProps) => {
  const [reviewClk, setReviewClk] = useState(false);
  const [isTimeSelected, setIsTimeSelected] = useState(false);
  const [booking, setBooking] = useState(false);
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [availability, setAvailability] = useState<SeatAvailability>({
    key: "",
    takenSeats: EMPTY_TAKEN_SEATS,
  });

  const {
    activeSeat,
    selectedSeats,
    seatCount,
    totalPrice,
    toggleSeat,
    clearSeats,
    removeUnavailableSeats,
  } = useSeatSelection(hall);
  const showDate = format(selectedDate, "yyyy-MM-dd");
  const showtime = movie.time;
  const slotKey = `${movie.id}|${showDate}|${showtime ?? ""}|${hallId}`;
  const currentAvailability =
    availability.key === slotKey ? availability : undefined;
  const takenSeats = currentAvailability?.takenSeats ?? EMPTY_TAKEN_SEATS;
  const availabilityError = currentAvailability?.error ?? null;

  useEffect(() => {
    removeUnavailableSeats(takenSeats);
  }, [takenSeats, removeUnavailableSeats]);

  useEffect(() => {
    let cancelled = false;
    let requestPending = false;

    if (!isTimeSelected || !showtime) {
      return () => {
        cancelled = true;
      };
    }

    const loadAvailability = async () => {
      if (requestPending) return;
      requestPending = true;

      try {
        const query = new URLSearchParams();
        query.set("movieId", String(movie.id));
        query.set("showDate", showDate);
        query.set("showtime", showtime);
        query.set("hall", hallId);
        const response = await fetch(`/api/tickets?${query}`, {
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Availability request failed.");

        const data = (await response.json()) as { takenSeats: string[] };
        if (!cancelled) {
          setAvailability({
            key: slotKey,
            takenSeats: data.takenSeats,
          });
        }
      } catch {
        if (!cancelled) {
          setAvailability((current) => ({
            key: slotKey,
            takenSeats:
              current.key === slotKey
                ? current.takenSeats
                : EMPTY_TAKEN_SEATS,
            error:
              "Could not refresh seat availability. It will be checked again when booking.",
          }));
        }
      } finally {
        requestPending = false;
      }
    };

    void loadAvailability();
    const intervalId = window.setInterval(() => {
      void loadAvailability();
    }, 5000);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [hallId, isTimeSelected, movie.id, showDate, showtime, slotKey]);

  const canContinue = seatCount > 0 && isTimeSelected;

  const handleReset = () => {
    setIsTimeSelected(false);
    clearSeats();
    setBooking(false);
  };

  const bookForm = () => {
    if (!canContinue) return;
    setReviewClk(false);
    setBooking(true);
  };

  return (
    <div className="w-full h-fit py-12 px-5 ">
      <div className="flex flex-col w-full h-full">
        <ShowtimePicker
          movie={movie}
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          onTimeSelect={() => setIsTimeSelected(true)}
          onResetSelection={handleReset}
        />
        <div className="flex flex-col lg:flex-row lg:gap-8">
          <SeatPicker
            hall={hall}
            hallId={hallId}
            isTimeSelected={isTimeSelected}
            activeSeat={activeSeat}
            takenSeats={takenSeats}
            availabilityError={availabilityError}
            toggleSeat={toggleSeat}
          />
          <MobileSummaryBar
            hidden={reviewClk}
            totalPrice={totalPrice}
            seatCount={seatCount}
            onReview={() => setReviewClk(true)}
          />
          <SelectionSummary
            isOpen={reviewClk}
            selectedDate={selectedDate}
            showtime={movie.time}
            hallId={hallId}
            selectedSeats={selectedSeats}
            totalPrice={totalPrice}
            canContinue={canContinue}
            onClose={() => setReviewClk(false)}
            onContinue={bookForm}
          />
          <Form
            movieId={movie.id}
            movieTitle={movie.title}
            showDate={showDate}
            selectedDate={selectedDate}
            showtime={movie.time ?? ""}
            hallId={hallId}
            seats={selectedSeats}
            totalPrice={totalPrice}
            booking={booking}
            setBooking={setBooking}
            onResetSelection={handleReset}
            onSeatsTaken={(seatIds) => {
              setAvailability((current) => ({
                key: slotKey,
                takenSeats: [
                  ...new Set([
                    ...(current.key === slotKey ? current.takenSeats : []),
                    ...seatIds,
                  ]),
                ],
              }));
            }}
            posterPath={movie.poster_path}
          />
        </div>
      </div>
    </div>
  );
};
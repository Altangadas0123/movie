"use client";
import { useState } from "react";
import type { HallConfig } from "@/constants/hall";
import type { HallId, MovieShowtime } from "@/types/Booking";
import { useSeatSelection } from "./hooks/useSeatSelection";
import { ShowtimePicker } from "./components/ShowtimePicker";
import { SeatPicker } from "./components/SeatPicker";
import { MobileSummaryBar } from "./components/MobileSummaryBar";
import { SelectionSummary } from "./components/SelectionSummary";
import { Form } from "./components/Form";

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

  const { activeSeat, selectedSeats, seatCount, totalPrice, toggleSeat, clearSeats } = useSeatSelection(hall);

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
            movieTitle={movie.title}
            selectedDate={selectedDate}
            showtime={movie.time ?? ""}
            hallId={hallId}
            seats={selectedSeats}
            totalPrice={totalPrice}
            booking={booking}
            setBooking={setBooking}
            posterPath={movie.poster_path}
          />
        </div>
      </div>
    </div>
  );
};
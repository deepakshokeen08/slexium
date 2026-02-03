"use client";
import BookingModal from "@/components/BookingModal";
import { useBooking } from "@/hooks/useBooking";

export default function BookingModalWrapper() {
  const { isOpen, closeBooking } = useBooking();
  return <BookingModal isOpen={isOpen} onClose={closeBooking} />;
}

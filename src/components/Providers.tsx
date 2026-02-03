"use client";

import { BookingProvider } from "@/hooks/useBooking";
import { QueryProvider } from "@/hooks/useQuery";
import BookingModalWrapper from "@/components/BookingModalWrapper";
import QueryModalWrapper from "@/components/QueryModalWrapper";

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <BookingProvider>
            <QueryProvider>
                {children}
                <BookingModalWrapper />
                <QueryModalWrapper />
            </QueryProvider>
        </BookingProvider>
    );
}

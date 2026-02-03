"use client";
import QueryModal from "@/components/QueryModal";
import { useQuery } from "@/hooks/useQuery";

export default function QueryModalWrapper() {
    const { isOpen, closeQuery } = useQuery();
    return <QueryModal isOpen={isOpen} onClose={closeQuery} />;
}

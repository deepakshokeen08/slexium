"use client";

import { createContext, useContext, useState } from "react";

interface QueryContextType {
    isOpen: boolean;
    openQuery: () => void;
    closeQuery: () => void;
}

const QueryContext = createContext<QueryContextType | undefined>(undefined);

export function QueryProvider({ children }: { children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <QueryContext.Provider
            value={{
                isOpen,
                openQuery: () => setIsOpen(true),
                closeQuery: () => setIsOpen(false),
            }}
        >
            {children}
        </QueryContext.Provider>
    );
}

export function useQuery() {
    const context = useContext(QueryContext);
    if (!context) {
        throw new Error("useQuery must be used within QueryProvider");
    }
    return context;
}

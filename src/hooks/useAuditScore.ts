"use client";

// V2 Audit Data Structure
export interface AuditDataV2 {
    // Biznes holati (Part 1)
    isBusinessOwner: boolean; // 1-savol
    hasCRM: boolean; // 2-savol
    hasSalesTeam: boolean; // 3-savol
    socialMediaState: "zo'r" | "o'rtacha" | "yomon"; // 4-savol
    businessNiche: string; // 5-savol

    // Moliyaviy maqsadlar (Part 2)
    adPlatform: string; // 6-savol
    monthlyRevenueGoal: number; // 7-savol ($ da)
    averageCheck: number; // 8-savol ($ da)
    salesConversion: number; // 9-savol (% da)

    date: string;
}

const STORAGE_KEY = "audituz_data_v2";

export function saveAuditData(data: AuditDataV2) {
    if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
}

export function getAuditData(): AuditDataV2 | null {
    if (typeof window !== "undefined") {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            try {
                return JSON.parse(data) as AuditDataV2;
            } catch (e) {
                console.error("Failed to parse audit data", e);
                return null;
            }
        }
    }
    return null;
}

export function clearAuditData() {
    if (typeof window !== "undefined") {
        localStorage.removeItem(STORAGE_KEY);
    }
}

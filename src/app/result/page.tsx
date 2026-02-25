"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAuditData, AuditDataV2 } from "@/hooks/useAuditScore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCw, Calculator, TrendingDown, Target, ShieldAlert, BadgeInfo } from "lucide-react";

export default function ResultPageV2() {
    const router = useRouter();
    const [data, setData] = useState<AuditDataV2 | null>(null);

    useEffect(() => {
        const savedData = getAuditData();
        if (!savedData) {
            router.push("/audit");
        } else {
            setData(savedData);
        }
    }, [router]);

    if (!data) return null;

    // 1. Math Functions
    const requiredClients = Math.ceil(data.monthlyRevenueGoal / data.averageCheck);
    const conversionRate = data.salesConversion / 100;
    const requiredLeads = Math.ceil(requiredClients / conversionRate);

    // Benchmarks
    const cplMin = 0.8;
    const cplMax = 1.5;

    // Base Budget
    const minBudget = Math.ceil(requiredLeads * cplMin);
    const maxBudget = Math.ceil(requiredLeads * cplMax);

    // Penalties calculation
    const penaltyCRM = !data.hasCRM ? 20 : 0;
    const penaltySales = !data.hasSalesTeam ? 20 : 0;
    const totalPenaltyMultiplier = (100 + penaltyCRM + penaltySales) / 100;

    // Real Expected Budget
    const realMinBudget = Math.ceil(minBudget * totalPenaltyMultiplier);
    const realMaxBudget = Math.ceil(maxBudget * totalPenaltyMultiplier);

    // Risk calculation
    let riskLevel = "Past";
    let riskColor = "text-green-500 bg-green-50";

    if (!data.hasCRM && !data.hasSalesTeam) {
        riskLevel = "🔴 Yuqori";
        riskColor = "text-red-600 bg-red-50 border-red-200";
    } else if (!data.hasCRM || !data.hasSalesTeam) {
        riskLevel = "🟠 O'rtacha";
        riskColor = "text-orange-500 bg-orange-50 border-orange-200";
    } else {
        riskLevel = "🟢 Past";
        riskColor = "text-green-600 bg-green-50 border-green-200";
    }


    return (
        <div className="container max-w-4xl mx-auto py-10 px-4">

            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight">📊 MARKETING & BUDJET AUDITI</h1>
                    <p className="text-muted-foreground mt-2">{data.businessNiche} sohasidagi biznesingiz tahlili</p>
                </div>
                <Button variant="outline" onClick={() => router.push("/audit")} className="gap-2">
                    <ArrowLeft className="w-4 h-4" /> Formaga Qaytish
                </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">

                {/* Business State Card */}
                <Card className="border-muted shadow-sm">
                    <CardHeader className="bg-muted/10 pb-4 border-b">
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <BadgeInfo className="w-5 h-5 text-primary" /> 🏥 Biznes holati
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4 font-medium text-base">
                        <div className="flex justify-between items-center px-2 py-1 rounded hover:bg-muted/30 transition-colors">
                            <span className="text-muted-foreground">📂 CRM:</span>
                            <span className={data.hasCRM ? "text-green-600" : "text-red-500"}>
                                {data.hasCRM ? "✅ Bor" : "❌ Yo'q"}
                            </span>
                        </div>
                        <div className="flex justify-between items-center px-2 py-1 rounded hover:bg-muted/30 transition-colors">
                            <span className="text-muted-foreground">👥 Sotuv bo‘limi:</span>
                            <span className={data.hasSalesTeam ? "text-green-600" : "text-red-500"}>
                                {data.hasSalesTeam ? "✅ Bor" : "❌ Yo'q, o'zim sotaman"}
                            </span>
                        </div>
                        <div className="flex justify-between items-center px-2 py-1 rounded hover:bg-muted/30 transition-colors">
                            <span className="text-muted-foreground">📱 Ijtimoiy tarmoq:</span>
                            <span className={
                                data.socialMediaState === "zo'r" ? "text-green-600" :
                                    data.socialMediaState === "o'rtacha" ? "text-orange-500" : "text-red-500"
                            }>
                                {data.socialMediaState === "zo'r" ? "✅ Zo'r xolatda" : data.socialMediaState === "o'rtacha" ? "⚡ O'rtacha" : "❌ Yomon"}
                            </span>
                        </div>

                        <div className={`mt-4 pt-4 border-t flex justify-between items-center px-3 py-2 rounded-lg border ${riskColor}`}>
                            <span className="font-semibold flex items-center gap-2">
                                <ShieldAlert className="w-4 h-4" /> Xavf darajasi:
                            </span>
                            <span className="font-bold">{riskLevel}</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Financial Goals Card */}
                <Card className="border-muted shadow-sm overflow-hidden relative">
                    <div className="absolute right-0 top-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10" />
                    <CardHeader className="bg-muted/10 pb-4 border-b">
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Target className="w-5 h-5 text-primary" /> 🎯 Moliyaviy maqsad
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4 font-medium text-base">
                        <div className="flex justify-between items-center px-2 py-1">
                            <span className="text-muted-foreground">Oylik daromad maqsadi:</span>
                            <span className="font-bold text-lg">${data.monthlyRevenueGoal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center px-2 py-1">
                            <span className="text-muted-foreground">O‘rtacha chek:</span>
                            <span className="font-bold text-lg">${data.averageCheck.toLocaleString()}</span>
                        </div>

                        <div className="mt-4 pt-4 border-t flex justify-between items-center px-3 py-2 bg-primary/10 rounded-lg text-primary font-bold">
                            <span>Kerakli mijozlar soni:</span>
                            <span className="text-xl">{requiredClients.toLocaleString()} ta</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">

                {/* Funnel Calc */}
                <Card className="border-muted shadow-sm">
                    <CardHeader className="bg-muted/10 pb-4 border-b">
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Calculator className="w-5 h-5 text-primary" /> 📈 Funnel hisob-kitobi
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4 font-medium text-base">
                        <div className="flex justify-between items-center px-2 py-1">
                            <span className="text-muted-foreground">Sotuv konversiyasi:</span>
                            <span className="font-bold">{data.salesConversion}%</span>
                        </div>

                        <div className="mt-4 py-3 px-4 bg-muted/30 rounded-lg border flex flex-col items-center justify-center space-y-1">
                            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Mijoz qidiruvi maqsadli xajmi</span>
                            <span className="text-4xl font-black text-primary my-1">{requiredLeads.toLocaleString()} ta</span>
                            <span className="text-sm font-medium">Lidlar (zakaz/so'rov) kerak.</span>
                        </div>

                        <div className="text-sm text-center text-muted-foreground font-mono bg-muted/20 py-2 rounded">
                            Formula: ${data.monthlyRevenueGoal} / ${data.averageCheck} / {data.salesConversion}%
                        </div>
                    </CardContent>
                </Card>

                {/* Ad Budget */}
                <Card className="border-muted shadow-sm border-2 border-primary/20">
                    <CardHeader className="bg-primary/5 pb-4 border-b">
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <TrendingDown className="w-5 h-5 text-primary" /> 💰 Reklama byudjeti
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-4 font-medium text-base">
                        <div className="flex justify-between items-center px-2 py-1">
                            <span className="text-muted-foreground">Platforma:</span>
                            <span className="font-bold capitalize">{data.adPlatform}</span>
                        </div>
                        <div className="flex justify-between items-center px-2 py-1">
                            <span className="text-muted-foreground">Lid narxi (Benchmark):</span>
                            <span className="font-bold text-muted-foreground">${cplMin} - ${cplMax}</span>
                        </div>

                        {penaltyCRM > 0 || penaltySales > 0 ? (
                            <div className="mt-4 divide-y border rounded-lg bg-card">
                                <div className="p-3 bg-red-50/50 flex justify-between items-center">
                                    <span className="text-sm text-red-600 font-semibold line-through">Ideal byudjet:</span>
                                    <span className="text-sm font-bold opacity-50 text-red-600 line-through">
                                        ${minBudget.toLocaleString()} - ${maxBudget.toLocaleString()}
                                    </span>
                                </div>
                                <div className="p-4 bg-amber-50/50 flex justify-between items-center">
                                    <span className="font-bold">Siz uchun real byudjet*:</span>
                                    <span className="text-xl font-black text-amber-600">
                                        ${realMinBudget.toLocaleString()} - ${realMaxBudget.toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <div className="mt-4 p-4 rounded-lg bg-primary/10 flex justify-between items-center">
                                <span className="font-bold text-primary">Optimal byudjet:</span>
                                <span className="text-xl font-black text-primary">
                                    ${minBudget.toLocaleString()} - ${maxBudget.toLocaleString()}
                                </span>
                            </div>
                        )}

                    </CardContent>
                </Card>

            </div>

            {/* Warnings & Suggestions (if any penalties exist) */}
            <div className="space-y-6">

                {(penaltyCRM > 0 || penaltySales > 0) && (
                    <div className="p-6 bg-red-50 border border-red-200 rounded-xl space-y-4 shadow-sm">
                        <h3 className="text-lg font-bold text-red-900 flex items-center gap-2">
                            <ShieldAlert className="w-5 h-5" /> Muhim ogohlantirishlar (Samaradorlik jarimasi)
                        </h3>
                        <ul className="space-y-2">
                            {penaltyCRM > 0 && (
                                <li className="flex items-start gap-2 text-red-800 font-medium">
                                    <span className="text-red-600 mt-0.5">❌</span>
                                    CRM yo'qligi sababli lidlarning bir qismi yo'qotiladi (+20% xarajat)
                                </li>
                            )}
                            {penaltySales > 0 && (
                                <li className="flex items-start gap-2 text-red-800 font-medium">
                                    <span className="text-red-600 mt-0.5">❌</span>
                                    Sotuvchilar yo'qligi (yoki o'zingiz sotishingiz) sababli past konversiya (+20% xarajat)
                                </li>
                            )}
                        </ul>
                        <div className="text-red-900 font-bold bg-white/50 px-4 py-3 rounded border border-red-100 mt-2">
                            Sizda raqamli tizim va bo'limlar to'liq bo'lmagani uchun, real byudjet rejadagidan kamida +{penaltyCRM + penaltySales}% ga qimmatroq tushishi kutilmoqda.
                        </div>
                    </div>
                )}

                {/* Recommendations */}
                <div className="p-6 bg-green-50 border border-green-200 rounded-xl space-y-4 shadow-sm">
                    <h3 className="text-lg font-bold text-green-900 flex items-center gap-2">
                        ✅ Amaliy Tavsiyalar
                    </h3>
                    <ol className="list-decimal list-inside space-y-3 font-medium text-green-950">
                        {penaltyCRM > 0 && (
                            <li>
                                <span className="font-bold">CRM tizimi (AmoCRM / Bitrix24 / Kommo) o'rnating.</span> Bu byudjetni ~20% tejashga va mijoz yo'qotilishining oldini olishga yordam beradi.
                            </li>
                        )}
                        {penaltySales > 0 && (
                            <li>
                                <span className="font-bold">Alohida sotuv menejeri yollang.</span> Lidlar (talabgorlar) vaqti o'tib kuyib ketmasligi uchun ularga alohida vaqt ajratadigan inson shart.
                            </li>
                        )}
                        <li>
                            <span className="font-bold">Reklamani test orqali boshlang.</span> 1 oyga hisoblangan katta miqdorni darhol sarflamasdan, avval kichikroq byudjet bilan o'z biznesingizning aniq lid narxini (CPL) aniqlab oling.
                        </li>
                    </ol>
                </div>

            </div>

            {/* Restart Button */}
            <div className="flex justify-center border-t mt-12 pt-8">
                <Button
                    size="lg"
                    onClick={() => router.push("/audit")}
                    className="h-14 px-10 text-lg shadow-lg"
                >
                    <RefreshCw className="w-5 h-5 mr-3" /> Yangi Biznes Auditi
                </Button>
            </div>
        </div>
    );
}

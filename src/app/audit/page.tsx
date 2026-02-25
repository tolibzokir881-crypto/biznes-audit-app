"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { saveAuditData, AuditDataV2 } from "@/hooks/useAuditScore";

export default function AuditPageV2() {
    const router = useRouter();

    // Part 1: Biznes Holati
    const [isBusinessOwner, setIsBusinessOwner] = useState<string>("yes");
    const [hasCRM, setHasCRM] = useState<string>("no");
    const [hasSalesTeam, setHasSalesTeam] = useState<string>("no");
    const [socialMediaState, setSocialMediaState] = useState<string>("zo'r");
    const [businessNiche, setBusinessNiche] = useState<string>("");

    // Part 2: Moliyaviy Maqsadlar
    const [adPlatform, setAdPlatform] = useState<string>("");
    const [monthlyRevenueGoal, setMonthlyRevenueGoal] = useState<string>("");
    const [averageCheck, setAverageCheck] = useState<string>("");
    const [salesConversion, setSalesConversion] = useState<string>("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Basic Validation
        if (!businessNiche || !adPlatform || !monthlyRevenueGoal || !averageCheck || !salesConversion) {
            alert("Iltimos, barcha maydonlarni to'ldiring!");
            return;
        }

        const auditData: AuditDataV2 = {
            isBusinessOwner: isBusinessOwner === "yes",
            hasCRM: hasCRM === "yes",
            hasSalesTeam: hasSalesTeam === "yes",
            socialMediaState: socialMediaState as "zo'r" | "o'rtacha" | "yomon",
            businessNiche: businessNiche.trim(),
            adPlatform: adPlatform.trim(),
            monthlyRevenueGoal: Number(monthlyRevenueGoal),
            averageCheck: Number(averageCheck),
            salesConversion: Number(salesConversion),
            date: new Date().toISOString(),
        };

        saveAuditData(auditData);
        router.push("/result");
    };

    return (
        <div className="container max-w-3xl mx-auto py-10 px-4">
            <Card className="shadow-lg border-muted/50">
                <CardHeader className="space-y-2 bg-muted/20 border-b pb-8">
                    <CardTitle className="text-3xl font-bold">Marketing & Budjet Auditi</CardTitle>
                    <CardDescription className="text-base text-muted-foreground">
                        Iltimos, biznesingizning aniq holati va moliyaviy maqsadlarini kiriting. Ushbu ma'lumotlar tahlil o'tkazish uchun shart.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-8">
                    <form id="audit-form" onSubmit={handleSubmit} className="space-y-12">

                        {/* Part 1 */}
                        <div className="space-y-8">
                            <h2 className="text-xl font-bold border-b pb-2">1. Biznes Holati</h2>

                            <div className="space-y-3">
                                <Label className="text-base font-semibold">1-savol: Siz biznes egasimisiz? <span className="text-destructive">*</span></Label>
                                <RadioGroup value={isBusinessOwner} onValueChange={setIsBusinessOwner} className="flex gap-6">
                                    <div className="flex items-center space-x-2 bg-muted/30 px-4 py-2 rounded-lg border">
                                        <RadioGroupItem value="yes" id="r1-yes" />
                                        <Label htmlFor="r1-yes" className="cursor-pointer">Ha, o'zim</Label>
                                    </div>
                                    <div className="flex items-center space-x-2 bg-muted/30 px-4 py-2 rounded-lg border">
                                        <RadioGroupItem value="no" id="r1-no" />
                                        <Label htmlFor="r1-no" className="cursor-pointer">Yo'q</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            <div className="space-y-3">
                                <Label className="text-base font-semibold">2-savol: Sizda CRM tizimi mavjudmi? <span className="text-destructive">*</span></Label>
                                <RadioGroup value={hasCRM} onValueChange={setHasCRM} className="flex gap-6">
                                    <div className="flex items-center space-x-2 bg-muted/30 px-4 py-2 rounded-lg border">
                                        <RadioGroupItem value="yes" id="r2-yes" />
                                        <Label htmlFor="r2-yes" className="cursor-pointer">Ha, mavjud</Label>
                                    </div>
                                    <div className="flex items-center space-x-2 bg-muted/30 px-4 py-2 rounded-lg border">
                                        <RadioGroupItem value="no" id="r2-no" />
                                        <Label htmlFor="r2-no" className="cursor-pointer">Yo'q</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            <div className="space-y-3">
                                <Label className="text-base font-semibold">3-savol: Alohida sotuv bo'limi (Menejerlar) bormi? <span className="text-destructive">*</span></Label>
                                <RadioGroup value={hasSalesTeam} onValueChange={setHasSalesTeam} className="flex gap-6">
                                    <div className="flex items-center space-x-2 bg-muted/30 px-4 py-2 rounded-lg border">
                                        <RadioGroupItem value="yes" id="r3-yes" />
                                        <Label htmlFor="r3-yes" className="cursor-pointer">Ha, bormi</Label>
                                    </div>
                                    <div className="flex items-center space-x-2 bg-muted/30 px-4 py-2 rounded-lg border">
                                        <RadioGroupItem value="no" id="r3-no" />
                                        <Label htmlFor="r3-no" className="cursor-pointer">Yo'q, o'zim sotaman</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            <div className="space-y-3">
                                <Label className="text-base font-semibold">4-savol: Ijtimoiy tarmoqlaringiz holati? (Upakovka) <span className="text-destructive">*</span></Label>
                                <Select value={socialMediaState} onValueChange={setSocialMediaState}>
                                    <SelectTrigger className="w-full h-12">
                                        <SelectValue placeholder="Holatni tanlang" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="zo'r">Zo'r xolatda (Faol)</SelectItem>
                                        <SelectItem value="o'rtacha">O'rtacha (Doimiy emas)</SelectItem>
                                        <SelectItem value="yomon">Yomon (Yoki umuman yo'q)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-3 pt-2">
                                <Label htmlFor="businessNiche" className="text-base font-semibold">5-savol: Biznesingiz qaysi sohada? <span className="text-destructive">*</span></Label>
                                <Input
                                    id="businessNiche"
                                    placeholder="Masalan: Ta'lim, B2B Xizmatlar, Umumiy ovqatlanish..."
                                    value={businessNiche}
                                    onChange={(e) => setBusinessNiche(e.target.value)}
                                    className="h-12"
                                    required
                                />
                            </div>

                        </div>

                        {/* Part 2 */}
                        <div className="space-y-8 pt-6 border-t">
                            <div>
                                <h2 className="text-xl font-bold pb-2">2. Moliyaviy Maqsadlar</h2>
                                <p className="text-sm text-muted-foreground">Hisob-kitoblar aniq chiqishi raqamlarni iloji boricha haqiqatga yaqin kiriting.</p>
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="adPlatform" className="text-base font-semibold">6-savol: Asosiy reklama platformangiz? <span className="text-destructive">*</span></Label>
                                <Input
                                    id="adPlatform"
                                    placeholder="Masalan: Instagram, Facebook, Telegram..."
                                    value={adPlatform}
                                    onChange={(e) => setAdPlatform(e.target.value)}
                                    className="h-12"
                                    required
                                />
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="monthlyRevenueGoal" className="text-base font-semibold">7-savol: Oylik DAROMAD maqsadingiz? ($ da) <span className="text-destructive">*</span></Label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 font-medium text-muted-foreground">$</div>
                                    <Input
                                        id="monthlyRevenueGoal"
                                        type="number"
                                        min="1"
                                        placeholder="10000"
                                        value={monthlyRevenueGoal}
                                        onChange={(e) => setMonthlyRevenueGoal(e.target.value)}
                                        className="h-12 pl-8"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="averageCheck" className="text-base font-semibold">8-savol: O'rtacha chek qancha? ($ da) <span className="text-destructive">*</span></Label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 font-medium text-muted-foreground">$</div>
                                    <Input
                                        id="averageCheck"
                                        type="number"
                                        min="1"
                                        placeholder="60"
                                        value={averageCheck}
                                        onChange={(e) => setAverageCheck(e.target.value)}
                                        className="h-12 pl-8"
                                        required
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">1 ta mijozdan olinadigan o'rtacha to'lov miqdori.</p>
                            </div>

                            <div className="space-y-3">
                                <Label htmlFor="salesConversion" className="text-base font-semibold">9-savol: Sotuv konversiyasi necha foiz? (%) <span className="text-destructive">*</span></Label>
                                <div className="relative">
                                    <Input
                                        id="salesConversion"
                                        type="number"
                                        min="1"
                                        max="100"
                                        placeholder="30"
                                        value={salesConversion}
                                        onChange={(e) => setSalesConversion(e.target.value)}
                                        className="h-12 pr-10"
                                        required
                                    />
                                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 font-medium text-muted-foreground">%</div>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">Lid tushganidan to uni xarid qilishga o'tish foizi.</p>
                            </div>

                        </div>
                    </form>
                </CardContent>
                <CardFooter className="bg-muted/20 border-t p-6">
                    <Button
                        type="submit"
                        form="audit-form"
                        className="w-full h-14 text-lg font-bold shadow-md hover:shadow-lg transition-all"
                    >
                        Audit Natijasini Ko'rish
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, CheckCircle2, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-3xl space-y-8">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
            🚀 Bepul va Registratsiyasiz
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            Biznesingizni Tezkor <span className="text-primary">Audit Qiling</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Moliyaviy, marketing, operatsion jarayonlar, mahsulot va mijozlar bilan ishlash holatini 2 daqiqada baholang hamda shaxsiy tavsiyalarga ega bo'ling.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href="/audit">
              <Button size="lg" className="h-14 px-8 text-lg w-full sm:w-auto font-medium shadow-lg hover:shadow-xl transition-all duration-300 group">
                Auditni Boshlash
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card border-t">
        <div className="container max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">Nima uchun AuditUz?</h2>
          <div className="grid sm:grid-cols-3 gap-8 text-center max-w-4xl mx-auto">
            <div className="flex flex-col items-center p-6 bg-background rounded-2xl shadow-sm border">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Tezkor Natija</h3>
              <p className="text-sm text-muted-foreground">5 ta asosiy savol orqali biznesingiz holatini bir zumda aniqlang.</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-background rounded-2xl shadow-sm border">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Tizimli Tahlil</h3>
              <p className="text-sm text-muted-foreground">Moliya, marketing va operatsion bo'limlardagi zaif nuqtalarni toping.</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-background rounded-2xl shadow-sm border">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Foydali Tavsiyalar</h3>
              <p className="text-sm text-muted-foreground">O'sish va foydani oshirish uchun qat'iy va mantiqiy qadamlarni qo'lga kiriting.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

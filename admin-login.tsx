import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Lock, User, ShieldCheck } from "lucide-react";
import { useAdminLogin, useAdminMe } from "@/hooks/use-admin";
import logoPath from "@assets/WhatsApp_Image_2026-01-17_at_17.39.25_1773183381697.jpeg";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { mutate: login, isPending, error } = useAdminLogin();
  const { data: admin, isLoading: checkingAuth } = useAdminMe();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (admin) setLocation("/admin/dashboard");
  }, [admin, setLocation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({ username, password });
  };

  if (checkingAuth) return null;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-background relative overflow-hidden"
      dir="rtl"
    >
      {/* Decorative background shapes */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

      <div className="z-10 flex flex-col items-center max-w-md w-full px-6">
        {/* Logo */}
        <div className="mb-6 flex flex-col items-center">
          <img src={logoPath} alt="Logo" className="h-20 w-auto object-contain mb-4" />
          <div className="flex items-center gap-2 text-primary/60 text-sm font-sans">
            <ShieldCheck className="w-4 h-4" />
            <span>بوابة الإدارة المحمية</span>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-8 text-foreground text-center">
          نظام الإدارة الرقمية
        </h1>

        {/* Login Card */}
        <div className="w-full bg-card border border-border rounded-3xl p-8 shadow-xl">
          {/* Gold top accent */}
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-8" />

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-sans text-center">
                {error.message}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-sans text-muted-foreground block font-medium">
                اسم المستخدم
              </label>
              <div className="relative">
                <User className="absolute right-4 top-3.5 h-5 w-5 text-primary/50" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-background border border-border rounded-xl py-3 pr-12 pl-4 text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-sans text-left"
                  dir="ltr"
                  placeholder="NAME"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-sans text-muted-foreground block font-medium">
                كلمة المرور
              </label>
              <div className="relative">
                <Lock className="absolute right-4 top-3.5 h-5 w-5 text-primary/50" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-background border border-border rounded-xl py-3 pr-12 pl-4 text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-sans text-left tracking-widest"
                  dir="ltr"
                  placeholder="••••••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full mt-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isPending ? "جاري التحقق..." : "دخول آمن"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-center">
            <a href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors font-sans">
              ← العودة إلى الموقع
            </a>
          </div>
        </div>

        <p className="mt-6 text-xs text-muted-foreground font-sans text-center">
          المركب التربوي ليكسوس — تجزئة النجمة ناصر 1، العرائش
        </p>
      </div>
    </div>
  );
}

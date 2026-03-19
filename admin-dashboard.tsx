import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import {
  LogOut, Calendar, CheckCircle2, XCircle, Clock,
  Users, Search, ShieldCheck, GraduationCap, Phone, Bell, X
} from "lucide-react";
import { useAdminMe, useAdminLogout } from "@/hooks/use-admin";
import { useAppointments, useUpdateAppointmentStatus } from "@/hooks/use-appointments";
import logoPath from "@assets/WhatsApp_Image_2026-01-17_at_17.39.25_1773183381697.jpeg";
import type { AppointmentResponse } from "@shared/routes";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [newNotifs, setNewNotifs] = useState<AppointmentResponse[]>([]);
  const prevCountRef = useRef<number | null>(null);
  const prevIdsRef = useRef<Set<number>>(new Set());

  const { data: admin, isLoading: checkingAuth } = useAdminMe();
  const { mutate: logout } = useAdminLogout();

  const { data: appointments, isLoading: loadingAppointments } = useAppointments(true);
  const { mutate: updateStatus } = useUpdateAppointmentStatus();

  // Request browser notification permission on mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  // Detect new appointments and send notifications
  useEffect(() => {
    if (!appointments) return;
    const currentIds = new Set(appointments.map(a => a.id));

    if (prevCountRef.current !== null) {
      const brandNew = appointments.filter(a => !prevIdsRef.current.has(a.id));
      if (brandNew.length > 0) {
        setNewNotifs(prev => [...brandNew, ...prev]);
        brandNew.forEach(apt => {
          // Browser notification
          if ("Notification" in window && Notification.permission === "granted") {
            new Notification("موعد جديد — المركب التربوي ليكسوس", {
              body: `${apt.parentName} — التلميذ: ${apt.studentName}`,
              icon: "/favicon.png",
            });
          }
        });
      }
    }

    prevCountRef.current = appointments.length;
    prevIdsRef.current = currentIds;
  }, [appointments]);

  useEffect(() => {
    if (!checkingAuth && !admin) setLocation("/admin/login");
  }, [admin, checkingAuth, setLocation]);

  if (checkingAuth || !admin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" dir="rtl">
        <div className="animate-pulse flex flex-col items-center">
          <ShieldCheck className="w-16 h-16 text-primary mb-4" />
          <p className="text-muted-foreground font-sans">جاري التحقق من الصلاحيات...</p>
        </div>
      </div>
    );
  }

  const handleStatusChange = (id: number, status: "confirmed" | "cancelled") => {
    updateStatus({ id, status });
  };

  const filtered = appointments?.filter(apt =>
    !search ||
    apt.parentName.includes(search) ||
    apt.studentName.includes(search) ||
    apt.phone.includes(search)
  ) ?? [];

  const stats = {
    total: appointments?.length ?? 0,
    pending: appointments?.filter(a => a.status === "pending").length ?? 0,
    confirmed: appointments?.filter(a => a.status === "confirmed").length ?? 0,
    cancelled: appointments?.filter(a => a.status === "cancelled").length ?? 0,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return (
          <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> مؤكد
          </span>
        );
      case "cancelled":
        return (
          <span className="px-3 py-1 bg-destructive/10 text-destructive border border-destructive/20 rounded-full text-xs font-bold flex items-center gap-1">
            <XCircle className="w-3 h-3" /> ملغى
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 bg-accent/15 text-amber-700 border border-accent/30 rounded-full text-xs font-bold flex items-center gap-1">
            <Clock className="w-3 h-3" /> قيد الانتظار
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">

      {/* Navbar */}
      <nav className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4">
              <img src={logoPath} alt="Logo" className="h-12 w-auto object-contain" />
              <div>
                <h1 className="text-xl font-bold text-foreground">لوحة الإدارة</h1>
                <p className="text-xs text-muted-foreground font-sans">المركب التربوي ليكسوس</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Bell Notification */}
              <div className="relative">
                <button
                  onClick={() => { setShowNotifPanel(!showNotifPanel); }}
                  className="relative w-10 h-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center hover:bg-primary/10 transition-colors"
                >
                  <Bell className="w-5 h-5 text-primary" />
                  {newNotifs.length > 0 && (
                    <span className="absolute -top-1 -left-1 w-5 h-5 bg-destructive text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                      {newNotifs.length > 9 ? "9+" : newNotifs.length}
                    </span>
                  )}
                </button>

                {/* Notification Dropdown */}
                {showNotifPanel && (
                  <div className="absolute left-0 mt-2 w-80 bg-card border border-border rounded-2xl shadow-xl z-50 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                      <span className="font-bold text-foreground text-sm">الإشعارات الجديدة</span>
                      <div className="flex items-center gap-2">
                        {newNotifs.length > 0 && (
                          <button
                            onClick={() => setNewNotifs([])}
                            className="text-xs text-muted-foreground hover:text-primary transition-colors font-sans"
                          >
                            مسح الكل
                          </button>
                        )}
                        <button onClick={() => setShowNotifPanel(false)}>
                          <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                        </button>
                      </div>
                    </div>
                    <div className="max-h-72 overflow-y-auto">
                      {newNotifs.length === 0 ? (
                        <div className="py-8 text-center flex flex-col items-center gap-2">
                          <Bell className="w-8 h-8 text-muted-foreground/30" />
                          <p className="text-sm text-muted-foreground font-sans">لا توجد إشعارات جديدة</p>
                        </div>
                      ) : (
                        newNotifs.map((n, i) => (
                          <div key={i} className="px-4 py-3 border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                                <Calendar className="w-4 h-4 text-primary" />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-foreground">{n.parentName}</p>
                                <p className="text-xs text-muted-foreground font-sans">التلميذ: {n.studentName}</p>
                                <p className="text-xs text-primary/70 font-sans mt-0.5">
                                  {format(new Date(n.date), "EEEE d MMMM — HH:mm", { locale: ar })}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Admin Info */}
              <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-primary/5 rounded-xl border border-primary/10">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-sm font-sans">
                  <span className="text-muted-foreground block text-[10px]">مرحباً،</span>
                  <span className="text-foreground font-bold">{admin.username}</span>
                </div>
              </div>

              <button
                onClick={() => logout()}
                className="flex items-center gap-2 text-muted-foreground hover:text-destructive transition-colors font-sans text-sm font-bold"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden md:inline">خروج</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "إجمالي المواعيد", value: stats.total, icon: Calendar, color: "text-primary", bg: "bg-primary/8" },
            { label: "قيد الانتظار", value: stats.pending, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
            { label: "مؤكدة", value: stats.confirmed, icon: CheckCircle2, color: "text-secondary", bg: "bg-secondary/8" },
            { label: "ملغاة", value: stats.cancelled, icon: XCircle, color: "text-destructive", bg: "bg-destructive/8" },
          ].map((stat) => (
            <div key={stat.label} className="bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4">
              <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center shrink-0`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground font-sans">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Header + Search */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-1">إدارة المواعيد</h2>
            <p className="text-muted-foreground font-sans text-sm">مراجعة وتأكيد طلبات أولياء الأمور</p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute right-4 top-3.5 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="بحث عن ولي أمر أو تلميذ..."
              className="w-full bg-card border border-border rounded-xl py-3 pr-12 pl-4 text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-sans text-sm"
            />
          </div>
        </div>

        {/* Appointments Grid */}
        {loadingAppointments ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-card rounded-2xl border border-border animate-pulse h-64" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-card border border-border rounded-3xl p-16 text-center flex flex-col items-center shadow-sm">
            <div className="w-20 h-20 bg-primary/8 rounded-full flex items-center justify-center mb-6">
              <Calendar className="w-10 h-10 text-primary/40" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">لا توجد مواعيد</h3>
            <p className="text-muted-foreground font-sans">طلبات المواعيد الجديدة ستظهر هنا.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((apt) => {
              const aptDate = new Date(apt.date);
              return (
                <div
                  key={apt.id}
                  className="bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-md transition-all shadow-sm relative overflow-hidden"
                >
                  <div className={`h-1 w-full ${apt.status === "confirmed" ? "bg-secondary" : apt.status === "cancelled" ? "bg-destructive" : "bg-accent"}`} />

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-5">
                      {getStatusBadge(apt.status)}
                      <span className="text-xs text-muted-foreground font-sans bg-muted px-3 py-1 rounded-full">
                        {format(new Date(apt.createdAt || new Date()), "d MMM", { locale: ar })}
                      </span>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                          <Users className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-[10px] text-muted-foreground font-sans">ولي الأمر</p>
                          <p className="font-bold text-foreground">{apt.parentName}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-secondary/10 rounded-lg flex items-center justify-center shrink-0">
                          <GraduationCap className="w-4 h-4 text-secondary" />
                        </div>
                        <div>
                          <p className="text-[10px] text-muted-foreground font-sans">التلميذ</p>
                          <p className="font-semibold text-foreground text-sm">{apt.studentName}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-accent/15 rounded-lg flex items-center justify-center shrink-0">
                          <Phone className="w-4 h-4 text-amber-600" />
                        </div>
                        <div>
                          <p className="text-[10px] text-muted-foreground font-sans">الهاتف</p>
                          <p className="font-semibold text-foreground text-sm" dir="ltr">{apt.phone}</p>
                        </div>
                      </div>

                      <div className="bg-primary/5 border border-primary/10 p-3 rounded-xl flex items-center justify-center gap-2 mt-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-foreground font-bold text-sm">
                          {format(aptDate, "EEEE d MMMM", { locale: ar })}
                        </span>
                        <span className="text-muted-foreground px-1">•</span>
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-foreground font-bold text-sm" dir="ltr">
                          {format(aptDate, "HH:mm")}
                        </span>
                      </div>
                    </div>

                    {apt.status === "pending" && (
                      <div className="flex gap-3 pt-4 border-t border-border">
                        <button
                          onClick={() => handleStatusChange(apt.id, "confirmed")}
                          className="flex-1 bg-secondary/10 text-secondary hover:bg-secondary/20 border border-secondary/20 py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          تأكيد
                        </button>
                        <button
                          onClick={() => handleStatusChange(apt.id, "cancelled")}
                          className="flex-1 bg-destructive/10 text-destructive hover:bg-destructive/20 border border-destructive/20 py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2"
                        >
                          <XCircle className="w-4 h-4" />
                          إلغاء
                        </button>
                      </div>
                    )}

                    {apt.status !== "pending" && (
                      <div className="pt-4 border-t border-border text-center">
                        <p className="text-xs text-muted-foreground font-sans">تمت معالجة هذا الموعد</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

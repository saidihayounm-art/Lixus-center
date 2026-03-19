import { useState } from "react";
import { Link } from "wouter";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { Calendar, Clock, Phone, MapPin, CheckCircle2, Facebook, Globe, Users, GraduationCap } from "lucide-react";
import { ButtonLux } from "@/components/button-lux";
import { useCreateAppointment } from "@/hooks/use-appointments";
import logoPath from "@assets/WhatsApp_Image_2026-01-17_at_17.39.25_1773183381697.jpeg";
import schoolPhoto from "@assets/WhatsApp_Image_2026-03-10_at_23.01.34_1773247497656.jpeg";

export default function Home() {
  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    phone: "",
    date: "",
    time: "09:00",
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const { mutate: createAppointment, isPending } = useCreateAppointment();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Combine date and time
    const dateTimeString = `${formData.date}T${formData.time}`;
    const dateObj = new Date(dateTimeString);

    createAppointment(
      {
        parentName: formData.parentName,
        studentName: formData.studentName,
        phone: formData.phone,
        date: dateObj,
      },
      {
        onSuccess: () => {
          setIsSuccess(true);
        }
      }
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center gap-4">
              <img 
                src={logoPath} 
                alt="مؤسسة لكسوس سنتر" 
                className="h-16 w-auto object-contain rounded-lg shadow-sm"
              />
              <div>
                <h1 className="text-2xl font-bold text-primary leading-tight">المركب التربوي ليكسوس</h1>
                <p className="text-sm text-muted-foreground font-sans">تجزئة النجمة ناصر 1 - العرائش</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-2 text-secondary font-bold">
                <Phone className="h-5 w-5" />
                <span dir="ltr">0539 52 13 33</span>
              </div>
              <Link href="/admin/login" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
                بوابة الإدارة
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={schoolPhoto}
              alt="المركب التربوي ليكسوس" 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              
              {/* Text Content */}
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-bold text-sm">
                  <GraduationCap className="h-4 w-4" />
                  <span>التسجيل مفتوح للموسم الدراسي الجديد</span>
                </div>
                <h2 className="text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.2]">
                  نصنع <span className="text-primary">مستقبل</span> أبنائكم بشغف واحترافية.
                </h2>
                <p className="text-lg lg:text-xl text-muted-foreground font-sans max-w-xl leading-relaxed">
                  مرحباً بكم في المركب التربوي ليكسوس. نقدم بيئة تعليمية راقية وحديثة تلبي طموحاتكم. احجزوا موعدكم الآن لزيارة المؤسسة والتعرف على برامجنا.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <a href="https://educatif-assets--anjilobelive.replit.app/" target="_blank" rel="noreferrer">
                    <ButtonLux variant="outline" className="w-full sm:w-auto gap-2">
                      <Globe className="h-5 w-5" />
                      الموقع الرسمي
                    </ButtonLux>
                  </a>
                  <a href="https://facebook.com/complexelixus" target="_blank" rel="noreferrer">
                    <ButtonLux variant="outline" className="w-full sm:w-auto gap-2">
                      <Facebook className="h-5 w-5" />
                      صفحتنا على فيسبوك
                    </ButtonLux>
                  </a>
                </div>
              </div>

              {/* Booking Form Card */}
              <div className="relative">
                <div className="absolute inset-0 bg-primary/5 transform rotate-3 rounded-3xl"></div>
                <div className="relative glass-panel rounded-3xl p-8 lg:p-10">
                  <h3 className="text-3xl font-bold text-primary mb-2">حجز موعد</h3>
                  <p className="text-muted-foreground mb-8">قم بتعبئة البيانات وسنتواصل معك لتأكيد الموعد</p>

                  {isSuccess ? (
                    <div className="flex flex-col items-center justify-center text-center py-12 space-y-4 animate-in fade-in zoom-in duration-500">
                      <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-4">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">تم إرسال طلبكم بنجاح!</h4>
                      <p className="text-muted-foreground">
                        شكراً لك {formData.parentName}. ستتلقى اتصالاً منا قريباً لتأكيد الموعد.
                      </p>
                      <ButtonLux 
                        variant="secondary" 
                        className="mt-6"
                        onClick={() => {
                          setIsSuccess(false);
                          setFormData({ parentName: "", studentName: "", phone: "", date: "", time: "09:00" });
                        }}
                      >
                        حجز موعد آخر
                      </ButtonLux>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground">اسم ولي الأمر</label>
                        <div className="relative">
                          <Users className="absolute right-4 top-3.5 h-5 w-5 text-muted-foreground" />
                          <input 
                            required
                            type="text" 
                            name="parentName"
                            value={formData.parentName}
                            onChange={handleChange}
                            className="w-full bg-background border-2 border-border rounded-xl py-3 pr-12 pl-4 text-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans"
                            placeholder="الاسم الكامل"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground">اسم التلميذ(ة)</label>
                        <div className="relative">
                          <GraduationCap className="absolute right-4 top-3.5 h-5 w-5 text-muted-foreground" />
                          <input 
                            required
                            type="text" 
                            name="studentName"
                            value={formData.studentName}
                            onChange={handleChange}
                            className="w-full bg-background border-2 border-border rounded-xl py-3 pr-12 pl-4 text-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans"
                            placeholder="الاسم الكامل للتلميذ"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-foreground">رقم الهاتف</label>
                        <div className="relative">
                          <Phone className="absolute right-4 top-3.5 h-5 w-5 text-muted-foreground" />
                          <input 
                            required
                            type="tel" 
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            dir="ltr"
                            className="w-full bg-background border-2 border-border rounded-xl py-3 pr-12 pl-4 text-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans text-left"
                            placeholder="06 XX XX XX XX"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-foreground">تاريخ الموعد</label>
                          <div className="relative">
                            <Calendar className="absolute right-4 top-3.5 h-5 w-5 text-muted-foreground pointer-events-none" />
                            <input 
                              required
                              type="date" 
                              name="date"
                              value={formData.date}
                              onChange={handleChange}
                              className="w-full bg-background border-2 border-border rounded-xl py-3 pr-12 pl-4 text-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-bold text-foreground">الوقت المفضل</label>
                          <div className="relative">
                            <Clock className="absolute right-4 top-3.5 h-5 w-5 text-muted-foreground pointer-events-none" />
                            <input 
                              required
                              type="time" 
                              name="time"
                              value={formData.time}
                              onChange={handleChange}
                              className="w-full bg-background border-2 border-border rounded-xl py-3 pr-12 pl-4 text-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans"
                            />
                          </div>
                        </div>
                      </div>

                      <ButtonLux 
                        type="submit" 
                        disabled={isPending} 
                        className="w-full mt-4 text-lg"
                      >
                        {isPending ? "جاري الإرسال..." : "تأكيد طلب الحجز"}
                      </ButtonLux>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-right">
            <div className="flex items-center gap-3">
              <img 
                src={logoPath} 
                alt="المركب التربوي ليكسوس" 
                className="h-10 w-auto object-contain"
              />
              <div>
                <p className="font-bold text-foreground text-sm">المركب التربوي ليكسوس</p>
                <p className="text-xs text-muted-foreground font-sans">تجزئة النجمة ناصر 1 - العرائش</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground font-sans text-sm">
              <Phone className="h-4 w-4 text-primary" />
              <span dir="ltr">0539 52 13 33</span>
            </div>
            <Link href="/admin/login" className="text-xs text-muted-foreground hover:text-primary transition-colors font-sans">
              دخول الإدارة
            </Link>
          </div>
          <div className="mt-4 pt-4 border-t border-border text-center">
            <p className="text-xs text-muted-foreground/60 font-sans">
              تم إنشاؤه من طرف <span className="font-semibold text-muted-foreground">BAKR SAIDI HAYOUN</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

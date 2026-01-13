
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Mail, 
  Phone, 
  BrainCircuit, 
  ChevronDown, 
  MessageCircle,
  ArrowRight,
  Monitor,
  Zap,
  Users,
  Rocket,
  Cpu,
  Microchip,
  GraduationCap,
  Play,
  User,
  ArrowLeft,
  Settings,
  Lightbulb,
  Target,
  Trophy,
  Coffee,
  LayoutGrid,
  BookOpen,
  Code,
  Globe,
  Database
} from 'lucide-react';

const LOGO_URL = "https://robotacademy.net/wp-content/uploads/2022/11/cropped-291b34_75c9994876564aa5b2996cad8146f21bmv2.png";

const RobotLogo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <div className={`${className} flex items-center justify-center overflow-hidden rounded-full bg-slate-900 shadow-md border border-slate-800`}>
    <img 
      src={LOGO_URL} 
      alt="Robot Academy Logo" 
      className="w-full h-full object-contain p-1.5"
      style={{ 
        imageRendering: 'auto',
        WebkitFontSmoothing: 'antialiased'
      }} 
    />
  </div>
);

// --- AI Programs Detail Page ---

const AIDetailPage: React.FC<{ isArabic: boolean; onBack: () => void }> = ({ isArabic, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const aiTopics = [
    { title: isArabic ? 'الذكاء الاصطناعي والمستقبل' : 'AI and the Future', img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800' },
    { title: isArabic ? 'كيف تتعلم الآلة' : 'How Machines Learn', img: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=800' },
    { title: isArabic ? 'مفاهيم الذكاء الاصطناعي وتطبيقاتها في الصناعات الكيميائية' : 'AI in Chemical Industries', img: 'https://images.unsplash.com/photo-1532187875605-1ef6c237bc14?auto=format&fit=crop&q=80&w=800' },
    { title: isArabic ? 'مفهوم الذكاء الاصطناعي' : 'Concept of AI', img: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=800' },
    { title: isArabic ? 'الذكاء الاصطناعي وفرص السوق' : 'AI and Market Opportunities', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' },
    { title: isArabic ? 'كيف يتكون الذكاء في عقل الآلة' : 'How AI Forms in Machine Minds', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800' },
  ];

  const trainingPrograms = [
    { title: 'PYTHON', icon: <Code />, color: 'text-blue-500' },
    { title: 'JAVA', icon: <Cpu />, color: 'text-red-500' },
    { title: 'Graph Theory', icon: <Globe />, color: 'text-indigo-500' },
    { title: 'Machine Learning', icon: <BrainCircuit />, color: 'text-teal-500' },
  ];

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 animate-in fade-in duration-500" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <button onClick={onBack} className="flex items-center gap-3 text-slate-400 hover:text-blue-600 font-bold text-xs uppercase tracking-widest transition-colors mb-12 group">
          {isArabic ? <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /> : <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />}
          {isArabic ? 'العودة للرئيسية' : 'Back to Home'}
        </button>

        {/* Vision Header */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="space-y-8">
            <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] block">{isArabic ? 'رؤيتنا' : 'OUR VISION'}</span>
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight">
              {isArabic ? 'نرتفي بمستخدمي التقنية ليكونوا من مخترعيها' : 'Elevating Tech Users into Inventors'}
            </h1>
            <p className="text-slate-500 text-xl leading-relaxed font-medium">
              {isArabic 
                ? 'برامجنا في الذكاء الاصطناعي تهدف إلى تمكين الأفراد من فهم الأدوات والتقنيات التي تشكل عالمنا اليوم، وتحويلهم من مجرد مستهلكين إلى مبتكرين قادرين على بناء المستقبل.'
                : 'Our AI programs aim to empower individuals to understand the tools shaping our world, transforming them from consumers into innovators capable of building the future.'}
            </p>
          </div>
          <div className="relative">
            <div className="rounded-[4rem] overflow-hidden shadow-2xl h-[500px] border border-slate-100">
              <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="AI Center" />
            </div>
          </div>
        </div>

        {/* Educational Track (المسار التثقيفي) */}
        <div className="mb-32">
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
             <div className="w-20 h-1 bg-slate-900 mb-4" />
             <h2 className="text-5xl font-black text-slate-900">{isArabic ? 'المسار التثقيفي' : 'Educational Track'}</h2>
             <p className="text-slate-500 max-w-2xl text-lg">
               {isArabic 
                 ? 'دورات ومحاضرات يقدمها د. سعود المهيدب تهدف إلى تثقيف المجتمع عن الذكاء الاصطناعي وعلم الروبوت في الجانب العلمي والتطبيقي'
                 : 'Lectures by Dr. Saud Al-Muhaidib aimed at educating the community on AI and Robotics in both theoretical and practical aspects.'}
             </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiTopics.map((topic, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-[3rem] aspect-[4/3] shadow-lg hover:shadow-2xl transition-all duration-500">
                <img src={topic.img} alt={topic.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-xl font-black text-white leading-snug">{topic.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Programs (برامج تدريبية) */}
        <div className="bg-slate-50 rounded-[5rem] p-16 lg:p-24 relative overflow-hidden">
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30" />
          <div className="relative z-10 flex flex-col items-center text-center space-y-4 mb-20">
            <h2 className="text-5xl font-black text-slate-900">{isArabic ? 'برامج تدريبية' : 'Training Programs'}</h2>
            <div className="w-24 h-1 bg-blue-600 rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainingPrograms.map((prog, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[3.5rem] shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center gap-6 group">
                <div className={`w-20 h-20 rounded-3xl bg-slate-50 flex items-center justify-center text-3xl ${prog.color} group-hover:scale-110 transition-transform`}>
                  {prog.icon}
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{prog.title}</h3>
                <div className="h-1 w-8 bg-slate-100 group-hover:w-16 group-hover:bg-blue-600 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Robot Academy Detail Page ---

const RobotDetailPage: React.FC<{ isArabic: boolean; onBack: () => void }> = ({ isArabic, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const levels = [
    { title: isArabic ? 'المستوى الأول' : 'Level 1', desc: isArabic ? 'أساسيات بناء وبرمجة الروبوت للأطفال' : 'Robotics Building & Programming Basics', color: 'bg-amber-100 text-amber-600' },
    { title: isArabic ? 'المستوى الثاني' : 'Level 2', desc: isArabic ? 'التعرف على الأنماط وأساليب برمجتها' : 'Pattern Recognition & Programming Methods', color: 'bg-orange-100 text-orange-600' },
    { title: isArabic ? 'المستوى الثالث' : 'Level 3', desc: isArabic ? 'استخدام المدخلات وبرمجتها في صناعة القرار' : 'Using Inputs & Programming for Decision Making', color: 'bg-rose-100 text-rose-600' },
    { title: isArabic ? 'المستوى الرابع' : 'Level 4', desc: isArabic ? 'استخدام التروس المتعددة في بناء وبرمجة نقل الحركة' : 'Advanced Gears & Motion Transmission', color: 'bg-red-100 text-red-600' },
    { title: isArabic ? 'المستوى الخامس' : 'Level 5', desc: isArabic ? 'تطوير الفكر الإبداعي في صناعة الروبوتات وبرمجتها' : 'Creative Thinking in Robotics Industry', color: 'bg-pink-100 text-pink-600' },
    { title: isArabic ? 'المستوى السادس' : 'Level 6', desc: isArabic ? 'تطوير الخيال العلمي في بناء وبرمجة الروبوت' : 'Sci-Fi Development in Robotics', color: 'bg-purple-100 text-purple-600' },
  ];

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 animate-in fade-in duration-500" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <button onClick={onBack} className="flex items-center gap-3 text-slate-400 hover:text-blue-600 font-bold text-xs uppercase tracking-widest transition-colors mb-12 group">
          {isArabic ? <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /> : <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />}
          {isArabic ? 'العودة للرئيسية' : 'Back to Home'}
        </button>

        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="space-y-8">
            <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] block">{isArabic ? 'نبذة عن الأكاديمية' : 'ABOUT THE ACADEMY'}</span>
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight">
              {isArabic ? 'أكاديمية الروبوت' : 'Robot Core Academy'}
            </h1>
            <p className="text-slate-500 text-xl leading-relaxed font-medium">
              {isArabic 
                ? 'أنشئت أكاديمية الروبوت لتحقيق حلم التطور التقني والتدريبي في مهارات بناء وبرمجة الروبوت، وفتحت الأكاديمية أبوابها في عام 2017م - 1438هـ وأكملت المسير حتى هذا اليوم بتدريب وتخريج مبرمجي روبوت مبدعين ومتمكنين مهارياً وبرمجياً.'
                : 'Robot Academy was established to fulfill the dream of technical development in robotics skills. Since 2017, we have been training creative and skilled robot programmers.'}
            </p>
          </div>
          <div className="relative">
            <div className="rounded-[4rem] overflow-hidden shadow-2xl h-[500px] border border-slate-100">
              <img src="https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Academy Building" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-50 -z-10 rounded-full blur-3xl opacity-50" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-32">
          <div className="p-16 bg-slate-50 rounded-[4rem] border border-slate-100 flex flex-col gap-8 group hover:bg-white hover:shadow-2xl transition-all duration-500">
            <div className="w-20 h-20 rounded-3xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Lightbulb className="w-10 h-10" />
            </div>
            <h2 className="text-4xl font-black text-slate-900">{isArabic ? 'رؤيتنا' : 'Our Vision'}</h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              {isArabic ? 'نرتفي بمستخدمي التقنية ليكونوا من مخترعيها.' : 'Elevating technology users to become its inventors.'}
            </p>
          </div>
          <div className="p-16 bg-slate-50 rounded-[4rem] border border-slate-100 flex flex-col gap-8 group hover:bg-white hover:shadow-2xl transition-all duration-500">
            <div className="w-20 h-20 rounded-3xl bg-slate-900 flex items-center justify-center text-white shadow-lg shadow-slate-200">
              <Target className="w-10 h-10" />
            </div>
            <h2 className="text-4xl font-black text-slate-900">{isArabic ? 'رسالتنا' : 'Our Mission'}</h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              {isArabic ? 'تمكين المتدرب من استخدام أحدث تقنيات تصميم وبرمجة الروبوت من قبل مدربين مهارة وتجهيزات متطورة.' : 'Empowering trainees with the latest design and programming technologies through expert trainers and advanced equipment.'}
            </p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[5rem] p-16 lg:p-24 text-white mb-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500 rounded-full blur-[150px]" />
          </div>
          <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-black tracking-tight">{isArabic ? 'كيف يغير الروبوت حياتنا؟' : 'How Robots Change Lives'}</h2>
              <p className="text-slate-400 text-xl leading-relaxed">
                {isArabic 
                  ? 'علم الروبوت والذكاء الاصطناعي في المركز الأول ضمن مشاريع دول العالم كله بمختلف المجالات، لذلك نحن بحاجة لمواكبة هذا التطور السريع، لفهم الحياة من حولنا وفتح الكثير من الفرص مهما كان التخصص.'
                  : 'Robotics and AI are ranked first among projects worldwide in various fields. We need to keep up with this rapid development to understand life and open up opportunities.'}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <img src="https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&q=80&w=600" className="rounded-[2.5rem] w-full h-64 object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-500" alt="Robotics 1" />
              <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600" className="rounded-[2.5rem] w-full h-64 object-cover" alt="Robotics 2" />
            </div>
          </div>
        </div>

        <div className="mb-32">
          <div className="text-center space-y-4 mb-20">
            <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] block">{isArabic ? 'المسار التدريبي' : 'TRAINING TRACK'}</span>
            <h2 className="text-5xl font-black text-slate-900">{isArabic ? 'مستويات برنامج جزيرة المستقبل' : 'Future Island Levels'}</h2>
            <p className="text-slate-400 font-bold">{isArabic ? 'للصغار من عمر (6 - 12 سنة)' : 'For children aged (6 - 12 years)'}</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {levels.map((lvl, idx) => (
              <div key={idx} className="bg-white border border-slate-100 p-12 rounded-[3.5rem] hover:shadow-2xl transition-all group flex flex-col gap-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner ${lvl.color}`}>
                  {idx + 1}
                </div>
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{lvl.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{lvl.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-12">
            <div className="p-12 bg-slate-50 rounded-[4rem] space-y-6 border border-slate-100">
              <div className="flex items-center gap-4 text-blue-600">
                <Settings className="w-8 h-8" />
                <h3 className="text-3xl font-black text-slate-900">{isArabic ? 'أسلوبنا' : 'Our Style'}</h3>
              </div>
              <p className="text-slate-500 leading-relaxed font-medium">
                {isArabic 
                  ? 'نقدم أسلوباً فريداً في التدريب المهاري يجعلك تمارس العمل على الروبوت كل لحظة، فتعمل من خلال طاقم فائق التخصص في الذكاء الاصطناعي من جامعات أوروبية وأمريكية لتقديم آخر التكنولوجيا بأسهل الوسائل العملية، نستخدم خلال ممارستنا التطويرية "التعلم بالمتعة" و"التعلم بالممارسة" في مجموعات صغيرة حتى يتمكن كل فرد من الاستيعاب بشكل أكبر.'
                  : 'We offer a unique skill training style where you practice robotics constantly. Our expert team from top universities uses "Learning through Play" and "Learning by Doing" in small groups.'}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="p-10 bg-blue-50 rounded-[3rem] space-y-4 border border-blue-100/50">
                <Coffee className="w-8 h-8 text-blue-600" />
                <h4 className="text-xl font-black text-slate-900">{isArabic ? 'استراحة الخبرة' : 'Expert Lounge'}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{isArabic ? 'في الاستراحة يتناقش المتدربون على قدح من القهوة والحلويات يناقشون ما تعلموه في قاعات التدريب.' : 'Trainees discuss what they learned over coffee and snacks in a relaxed environment.'}</p>
              </div>
              <div className="p-10 bg-slate-900 rounded-[3rem] space-y-4 text-white">
                <LayoutGrid className="w-8 h-8 text-blue-400" />
                <h4 className="text-xl font-black text-white">{isArabic ? 'المعرض' : 'The Gallery'}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{isArabic ? 'في نهاية كل دورة يقدم المتدربون ما تم عمله ويدعون أصدقاءهم وأقرباءهم ليروا إنجازاتهم.' : 'At the end of each course, trainees showcase their work to friends and family.'}</p>
              </div>
            </div>
          </div>
          <div className="rounded-[4rem] overflow-hidden shadow-2xl h-full min-h-[500px] border border-slate-100">
            <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Workshop" />
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Navbar Component ---

const Navbar: React.FC<{ isArabic: boolean; onGoHome: () => void; onNavigate: (href: string) => void }> = ({ isArabic, onGoHome, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: isArabic ? 'الرئيسية' : 'Home', href: '#home' },
    { label: isArabic ? 'برامجنا' : 'Programs', href: '#programs' },
    { label: isArabic ? 'من نحن' : 'About', href: '#about' },
    { label: isArabic ? 'تواصل معنا' : 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`} dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={onGoHome}>
          <RobotLogo className="w-14 h-14 transition-transform group-hover:scale-110" />
          <div className="flex flex-col">
            <span className="text-xl font-black text-[#1a1f2e] tracking-tight leading-none uppercase">Robot Academy</span>
            <span className="text-[10px] font-bold text-blue-600 tracking-[0.3em] uppercase">{isArabic ? 'أكاديمية الروبوت' : 'The Tech Hub'}</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          {menuItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.href);
              }}
              className="text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors uppercase tracking-widest"
            >
              {item.label}
            </a>
          ))}
          <div className="h-4 w-px bg-slate-200" />
          <button className="bg-[#1a1f2e] text-white px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg shadow-blue-100/50">
            {isArabic ? 'سجل الآن' : 'Enroll Now'}
          </button>
        </div>

        <button className="lg:hidden p-2 text-slate-900" onClick={() => setIsOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-white z-[60] p-10 flex flex-col items-center justify-center gap-8 animate-in slide-in-from-top duration-300">
          <button className="absolute top-8 right-8 p-2" onClick={() => setIsOpen(false)}><X className="w-8 h-8" /></button>
          {menuItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-4xl font-black text-slate-900" 
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(false);
                onNavigate(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
          <button className="bg-[#1a1f2e] text-white px-10 py-5 rounded-2xl text-lg font-bold uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg shadow-blue-100/50 mt-4">
            {isArabic ? 'سجل الآن' : 'Enroll Now'}
          </button>
        </div>
      )}
    </nav>
  );
};

// --- Landing Page Components ---

const Hero: React.FC<{ isArabic: boolean }> = ({ isArabic }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-white pt-20 overflow-hidden" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Side: Image and Floating Card */}
        <div className="relative order-2 lg:order-1">
          <div className="relative rounded-[4rem] overflow-hidden shadow-2xl bg-slate-900 border border-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-[650px] object-cover grayscale brightness-110 contrast-[1.1] transition-all duration-700 hover:scale-105" 
              alt="Advanced Robotics Engineering" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
          </div>
          
          {/* Floating Stats Card */}
          <div className="absolute -bottom-6 -left-6 md:-left-12 bg-white p-6 md:p-8 rounded-[2rem] shadow-2xl border border-slate-50 flex items-center gap-6 animate-float">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200">
              <GraduationCap className="text-white w-7 h-7" />
            </div>
            <div>
              <div className="text-3xl font-black text-[#1a1f2e]">+5,000</div>
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                {isArabic ? 'متدرب سنوياً' : 'Annual Trainees'}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Text and CTAs */}
        <div className="space-y-12 order-1 lg:order-2 lg:text-right flex flex-col items-center lg:items-end">
          
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[11px] font-black uppercase tracking-widest">
            <Cpu className="w-4 h-4" />
            <span>{isArabic ? 'بوابة المستقبل للذكاء الاصطناعي' : 'Future gateway for AI'}</span>
          </div>
          
          <h1 className={`text-6xl md:text-7xl lg:text-[6.5rem] font-black text-[#1a1f2e] tracking-tight text-center lg:text-right ${isArabic ? 'hero-heading' : 'leading-[1.1]'}`}>
            {isArabic ? (
              <div className="flex flex-col gap-2">
                <div>نصنع</div>
                <div className="text-blue-600">المخترعين</div>
                <div>في عصر</div>
                <div>الذكاء.</div>
              </div>
            ) : (
              <>
                Shaping <span className="text-blue-600">Inventors</span> <br />
                in the AI Era.
              </>
            )}
          </h1>

          <p className="text-slate-500 text-lg md:text-xl font-medium max-w-lg leading-relaxed text-center lg:text-right">
            {isArabic 
              ? 'أول أكاديمية متخصصة في مهارات بناء وبرمجة الروبوت. نلهم الجيل القادم للابتكار والتميز في عالم التقنية.'
              : 'The first academy specializing in robotics and AI. Inspiring the next generation to lead in the tech world.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-8 pt-6">
             <div className="flex items-center gap-4 text-slate-400 font-bold text-xs uppercase tracking-widest group cursor-pointer hover:text-blue-600 transition-colors order-2 sm:order-1">
              <span>{isArabic ? 'شاهد الفيديو' : 'Watch Intro'}</span>
              <div className="w-14 h-14 rounded-full border-2 border-slate-100 flex items-center justify-center group-hover:border-blue-600 transition-colors shadow-sm">
                <Play className="w-5 h-5 fill-current" />
              </div>
            </div>

            <button className="px-14 py-5 bg-[#1a1f2e] text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200 order-1 sm:order-2">
              {isArabic ? 'ابدأ رحلتك' : 'Start Journey'}
            </button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:block opacity-20">
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </div>
    </section>
  );
};

const ProgramSection: React.FC<{ isArabic: boolean; onExplore: (id: string) => void }> = ({ isArabic, onExplore }) => {
  const progs = [
    {
      id: 'ai',
      title: isArabic ? 'برامج الذكاء الاصطناعي' : 'AI Programs',
      desc: isArabic ? 'دورات تثقيفية تهدف إلى تمكين المجتمع من أدوات الذكاء الاصطناعي وتطبيقاته العملية.' : 'Educational courses aimed at empowering the community with AI tools and practical applications.',
      img: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=1200',
      icon: <BrainCircuit className="w-6 h-6" />
    },
    {
      id: 'robot-core',
      title: isArabic ? 'أكاديمية الروبوت' : 'Robot Core',
      desc: isArabic ? 'مسارات تدريبية متكاملة في تصميم وبرمجة الروبوتات باستخدام أحدث المعايير العالمية.' : 'Integrated training paths in designing and programming robots using the latest standards.',
      img: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&q=80&w=1200',
      icon: <Monitor className="w-6 h-6" />
    }
  ];

  return (
    <section id="programs" className="py-32 bg-slate-50" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-6">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-[0.4em] block">{isArabic ? 'مساراتنا التعليمية' : 'LEARNING PATHS'}</span>
            <h2 className="text-5xl font-black text-[#1a1f2e] tracking-tight">{isArabic ? 'تخصصاتنا التقنية' : 'Our Specialties'}</h2>
          </div>
          <p className="max-w-sm text-slate-500 font-medium leading-relaxed">
            {isArabic ? 'مناهجنا مصممة بعناية لتناسب مختلف الفئات العمرية والمهارية.' : 'Curricula carefully designed for different ages and skill levels.'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {progs.map((p, i) => (
            <div key={i} className="group bg-white rounded-[3.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-700">
              <div className="h-96 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              </div>
              <div className="p-14 space-y-6">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-inner">{p.icon}</div>
                  <h3 className="text-3xl font-black text-[#1a1f2e]">{p.title}</h3>
                </div>
                <p className="text-slate-400 font-medium leading-relaxed text-lg">{p.desc}</p>
                <button 
                  onClick={() => onExplore(p.id)}
                  className="flex items-center gap-3 text-blue-600 font-bold text-xs uppercase tracking-widest group/btn pt-4"
                >
                  {isArabic ? 'استكشاف المسار' : 'Explore Path'}
                  <ArrowRight className={`w-4 h-4 group-hover/btn:translate-x-2 transition-transform ${isArabic ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FounderSection: React.FC<{ isArabic: boolean }> = ({ isArabic }) => {
  return (
    <section id="about" className="py-32 bg-white" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-24 items-center">
          <div className="lg:col-span-5 relative">
            <div className="rounded-[4rem] overflow-hidden shadow-2xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center h-[650px] group">
              <div className="w-32 h-32 rounded-full bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <User className="w-16 h-16 text-blue-200" />
              </div>
              <div className="text-center space-y-2">
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">
                  {isArabic ? 'صورة المؤسس' : 'FOUNDER IMAGE'}
                </div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-slate-200">
                  {isArabic ? 'سيتم الإضافة قريباً' : 'UPDATING SOON'}
                </div>
              </div>
            </div>
            <div className="absolute -z-10 -bottom-10 -right-10 w-full h-full bg-blue-50 rounded-[4rem]" />
          </div>
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <span className="text-blue-600 font-bold text-xs uppercase tracking-[0.4em] block">{isArabic ? 'القيادة والرؤية' : 'LEADERSHIP'}</span>
              <h2 className="text-5xl font-black text-[#1a1f2e] tracking-tighter leading-none">{isArabic ? 'د. سعود بن محمد المهيدب' : 'Dr. Saud Al-Muhaidib'}</h2>
              <div className="text-xl font-bold text-slate-400 uppercase tracking-widest">{isArabic ? 'الرئيس التنفيذي والمؤسس' : 'CEO & Founder'}</div>
            </div>
            <p className="text-slate-500 text-xl leading-relaxed font-medium">
              {isArabic 
                ? 'خبير رائد في مجال برمجة الروبوت والذكاء الاصطناعي بخبرة تتجاوز 20 عاماً. كرس مسيرته المهنية لتسهيل ونشر علوم التقنية المتقدمة لبناء جيل سعودي متمكن.'
                : 'A leading expert in robotics and AI with over 20 years of experience. He dedicated his career to simplifying and spreading advanced tech sciences.'}
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { label: isArabic ? 'المؤهل' : 'Qualification', val: isArabic ? 'دكتوراه في الذكاء الاصطناعي' : 'PhD in Artificial Intelligence' },
                { label: isArabic ? 'الخبرة' : 'Expertise', val: isArabic ? '20+ عام من الابتكار' : '20+ Years of Innovation' }
              ].map((item, i) => (
                <div key={i} className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 flex flex-col gap-2">
                  <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{item.label}</div>
                  <div className="text-lg font-black text-[#1a1f2e]">{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact: React.FC<{ isArabic: boolean }> = ({ isArabic }) => {
  return (
    <section id="contact" className="py-32 bg-slate-900 text-white overflow-hidden relative" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600 rounded-full blur-[200px]" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24">
          <div className="space-y-12">
            <div className="space-y-6">
              <span className="text-blue-400 font-bold text-xs uppercase tracking-[0.4em] block">{isArabic ? 'تواصل مباشر' : 'CONTACT'}</span>
              <h2 className="text-6xl font-black tracking-tighter leading-none">{isArabic ? 'لنبدأ رحلة الابتكار.' : 'Join the Revolution.'}</h2>
            </div>
            
            <div className="space-y-12 pt-8">
              {[
                { l: isArabic ? 'فرع الخبر' : 'Al-Khobar', v: '0550890093', i: <Phone /> },
                { l: isArabic ? 'فرع الرياض' : 'Riyadh', v: '0552314144', i: <MessageCircle /> },
                { l: isArabic ? 'البريد الإلكتروني' : 'Email Address', v: 'info@robotacademy.net', i: <Mail /> }
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <span className="text-[11px] font-black text-blue-400 uppercase tracking-widest opacity-60">{item.l}</span>
                  <div className="text-3xl font-black tracking-tight hover:text-blue-400 transition-colors cursor-pointer">{item.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-16 rounded-[4rem]">
            <form className="space-y-10" onSubmit={e => e.preventDefault()}>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{isArabic ? 'الاسم بالكامل' : 'Full Name'}</label>
                <input type="text" className="w-full bg-transparent border-b-2 border-white/10 py-4 focus:outline-none focus:border-blue-500 transition-all font-bold text-lg" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{isArabic ? 'البريد الإلكتروني' : 'Email'}</label>
                <input type="email" className="w-full bg-transparent border-b-2 border-white/10 py-4 focus:outline-none focus:border-blue-500 transition-all font-bold text-lg" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{isArabic ? 'كيف يمكننا مساعدتك؟' : 'Message'}</label>
                <textarea rows={3} className="w-full bg-transparent border-b-2 border-white/10 py-4 focus:outline-none focus:border-blue-500 transition-all font-bold text-lg resize-none" />
              </div>
              <button className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-white hover:text-slate-900 transition-all shadow-xl shadow-blue-900/40">
                {isArabic ? 'إرسال الرسالة' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main App Entry ---

const App: React.FC = () => {
  const isArabic = true; 
  const [view, setView] = useState<'home' | 'detail-robot' | 'detail-ai'>('home');

  const handleExplore = (id: string) => {
    if (id === 'ai') setView('detail-ai');
    else setView('detail-robot');
  };

  const handleGoHome = () => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (href: string) => {
    const targetId = href.replace('#', '');
    
    if (view !== 'home') {
      setView('home');
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else if (href === '#home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (href === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen selection:bg-blue-600 selection:text-white bg-white">
      <Navbar 
        isArabic={isArabic} 
        onGoHome={handleGoHome} 
        onNavigate={handleNavigate}
      />
      
      {view === 'home' && (
        <main className="animate-in fade-in duration-500">
          <Hero isArabic={isArabic} />
          <ProgramSection isArabic={isArabic} onExplore={handleExplore} />
          <FounderSection isArabic={isArabic} />
          <Contact isArabic={isArabic} />
        </main>
      )}

      {view === 'detail-robot' && (
        <RobotDetailPage isArabic={isArabic} onBack={() => setView('home')} />
      )}

      {view === 'detail-ai' && (
        <AIDetailPage isArabic={isArabic} onBack={() => setView('home')} />
      )}
      
      <footer className="py-24 border-t border-slate-50 bg-white" dir={isArabic ? 'rtl' : 'ltr'}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-4 cursor-pointer group" onClick={handleGoHome}>
              <RobotLogo className="w-16 h-16 transition-transform group-hover:scale-110" />
              <div className="text-2xl font-black text-[#1a1f2e] tracking-tight">ROBOT ACADEMY</div>
            </div>
            <div className="text-slate-300 font-bold uppercase tracking-[0.5em] text-[10px]">
              {isArabic ? `© ${new Date().getFullYear()} أكاديمية الروبوت` : `© ${new Date().getFullYear()} Robot Academy`}
            </div>
            <div className="flex gap-12">
              <a href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors">Privacy</a>
              <a href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bot,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Copy,
  DarkMode,
  FileDown,
  FileText,
  Filter,
  Flame,
  GraduationCap,
  Home,
  Info,
  Lightbulb,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Plus,
  Search,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
  X,
  Zap,
} from 'lucide-react';

type Page = 'kiem-tra' | 'danh-ba' | 'checklist' | 'du-an';
type Status = 'An toàn' | 'Cảnh giác' | 'Nguy cơ lừa đảo';
type Listing = {
  id: number;
  name: string;
  area: string;
  address: string;
  phone: string;
  price: number;
  size: number;
  deposit: number;
  electric: number;
  water: number;
  distance: string;
  rating: number;
  status: Status;
  verified: boolean;
  image: string;
  description: string;
};

const fallbackSvg =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='600'%3E%3Crect width='900' height='600' fill='%23dbeee9'/%3E%3Cpath d='M250 350V205l200-120 200 120v145' fill='none' stroke='%230d7569' stroke-width='28' stroke-linecap='round'/%3E%3Crect x='330' y='235' width='240' height='220' rx='12' fill='%23fff'/%3E%3Cpath d='M420 455V325h60v130' fill='%230d7569'/%3E%3Ctext x='450' y='535' text-anchor='middle' font-family='Arial' font-size='30' fill='%230d7569'%3ETrọ Minh Bạch%3C/text%3E%3C/svg%3E";

const images = [
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267d?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1560448071-87fd5e098b5d?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1560185009-dddeb820c7b7?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85',
];

const demoListings: Listing[] = [
  {
    id: 1,
    name: 'Phòng studio Bửu Long',
    area: 'Bửu Long — gần LHU',
    address: 'Hẻm 28 Huỳnh Văn Nghệ, Bửu Long, Biên Hòa',
    phone: '0901 268 368',
    price: 2.6,
    size: 24,
    deposit: 2.6,
    electric: 3.5,
    water: 80,
    distance: '650 m tới LHU',
    rating: 4.8,
    status: 'An toàn',
    verified: true,
    image: images[0],
    description: 'Cho xem phòng trực tiếp, có hợp đồng rõ ràng, đồng hồ điện riêng và biên nhận cọc.',
  },
  {
    id: 2,
    name: 'Nhà trọ An Nhiên',
    area: 'Quang Vinh',
    address: 'Đường Nguyễn Ái Quốc, Quang Vinh, Biên Hòa',
    phone: '0918 450 611',
    price: 2.2,
    size: 20,
    deposit: 4.4,
    electric: 4,
    water: 100,
    distance: '1,8 km tới LHU',
    rating: 4.3,
    status: 'Cảnh giác',
    verified: true,
    image: images[1],
    description: 'Phòng có gác, camera an ninh. Yêu cầu cọc hai tháng, cần đọc kỹ điều khoản hoàn cọc.',
  },
  {
    id: 3,
    name: 'Căn hộ mini Tam Hiệp',
    area: 'Tam Hiệp',
    address: 'Đường Phạm Văn Thuận, Tam Hiệp, Biên Hòa',
    phone: '0388 222 719',
    price: 1.25,
    size: 30,
    deposit: 2,
    electric: 5.5,
    water: 150,
    distance: '4,2 km tới LHU',
    rating: 2.1,
    status: 'Nguy cơ lừa đảo',
    verified: false,
    image: images[2],
    description: 'Giá sốc hôm nay. Cọc giữ chỗ ngay vì nhiều người hỏi, phí dẫn phòng 300 nghìn, không tiện xem phòng.',
  },
  {
    id: 4,
    name: 'Phòng trọ ven sông',
    area: 'Hiệp Hòa',
    address: 'Đường Đặng Đức Thuật, Hiệp Hòa, Biên Hòa',
    phone: '0975 101 909',
    price: 2,
    size: 22,
    deposit: 2,
    electric: 3.5,
    water: 90,
    distance: '3,1 km tới LHU',
    rating: 4.6,
    status: 'An toàn',
    verified: true,
    image: images[3],
    description: 'Chủ nhà trực tiếp, có CCCD đối chiếu, hợp đồng 6 tháng và đồng hồ điện nước riêng.',
  },
  {
    id: 5,
    name: 'Ký túc xá tư nhân Linh Trung',
    area: 'Làng ĐH Thủ Đức',
    address: 'Đường số 8, Linh Trung, Thủ Đức, TP.HCM',
    phone: '0933 772 882',
    price: 1.8,
    size: 18,
    deposit: 1.8,
    electric: 4,
    water: 100,
    distance: '900 m tới Làng ĐH',
    rating: 4.7,
    status: 'An toàn',
    verified: true,
    image: images[4],
    description: 'Được xem phòng, có nội quy và hợp đồng. Trang bị bình chữa cháy, lối thoát hiểm rõ ràng.',
  },
  {
    id: 6,
    name: 'Studio Điện Biên Phủ',
    area: 'Bình Thạnh',
    address: 'Hẻm 412 Điện Biên Phủ, Bình Thạnh, TP.HCM',
    phone: '0866 304 404',
    price: 2.7,
    size: 27,
    deposit: 5.4,
    electric: 5,
    water: 150,
    distance: '1,2 km tới HUTECH',
    rating: 3.2,
    status: 'Cảnh giác',
    verified: false,
    image: images[5],
    description: 'Chỉ nhận đặt cọc online để giữ phòng, chủ đang ở xa. Hẹn xem phòng sau khi chuyển khoản.',
  },
];

const initialDirectory: Listing[] = [
  ...demoListings,
  {
    ...demoListings[0],
    id: 7,
    name: 'Dãy trọ Cổng 3 LHU',
    address: 'Đường Huỳnh Văn Nghệ, Bửu Long, Biên Hòa',
    price: 2.35,
    size: 21,
    distance: '350 m tới LHU',
    rating: 4.9,
    image: images[6],
  },
  {
    ...demoListings[3],
    id: 8,
    name: 'Nhà trọ Cô Mai',
    area: 'Tân Hiệp',
    address: 'Đường Đồng Khởi, Tân Hiệp, Biên Hòa',
    price: 1.9,
    size: 19,
    distance: '2,6 km tới LHU',
    rating: 4.5,
    image: images[7],
  },
  {
    ...demoListings[2],
    id: 9,
    name: 'Phòng giá rẻ Linh Tây',
    area: 'Làng ĐH Thủ Đức',
    address: 'Đường Kha Vạn Cân, Linh Tây, Thủ Đức',
    phone: '0355 110 456',
    price: 1.1,
    distance: '2,1 km tới Làng ĐH',
    rating: 1.8,
    image: images[8],
  },
  {
    ...demoListings[1],
    id: 10,
    name: 'Căn hộ sinh viên Ung Văn Khiêm',
    area: 'Bình Thạnh',
    address: 'Đường Ung Văn Khiêm, Bình Thạnh, TP.HCM',
    price: 3.7,
    size: 28,
    deposit: 3.7,
    distance: '750 m tới UEF',
    rating: 4.4,
    status: 'An toàn',
    image: images[9],
    description: 'Có video quay liên tục, cho xem phòng và xác minh giấy tờ chủ nhà trước khi ký.',
  },
];

const marketPrices: Record<string, number> = {
  'Bửu Long — gần LHU': 2.5,
  'Quang Vinh': 2.3,
  'Tam Hiệp': 2.4,
  'Hiệp Hòa': 2.2,
  'Làng ĐH Thủ Đức': 2.1,
  'Bình Thạnh': 3.6,
  'Tân Hiệp': 2.2,
};

const statusStyle: Record<Status, string> = {
  'An toàn': 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300',
  'Cảnh giác': 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300',
  'Nguy cơ lừa đảo': 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-950/60 dark:text-red-300',
};

const navItems: { id: Page; label: string; short: string; icon: typeof Home }[] = [
  { id: 'kiem-tra', label: 'Kiểm tra tin đăng', short: 'Kiểm tra', icon: ShieldCheck },
  { id: 'danh-ba', label: 'Danh bạ Trọ', short: 'Danh bạ', icon: Building2 },
  { id: 'checklist', label: 'Checklist đi xem', short: 'Checklist', icon: ClipboardCheck },
  { id: 'du-an', label: 'Hồ sơ EPICS', short: 'Dự án', icon: GraduationCap },
];

function SafeImage({ src, alt, className }: { src: string; alt: string; className: string }) {
  return <img src={src} alt={alt} className={className} onError={(e) => (e.currentTarget.src = fallbackSvg)} />;
}

function StatusBadge({ status }: { status: Status }) {
  const Icon = status === 'An toàn' ? ShieldCheck : status === 'Cảnh giác' ? AlertTriangle : ShieldAlert;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${statusStyle[status]}`}>
      <Icon size={13} /> {status}
    </span>
  );
}

function LogoMark() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid size-10 place-items-center rounded-xl bg-[#08766b] text-white shadow-sm">
        <Home size={21} strokeWidth={2.5} />
      </div>
      <div className="leading-none">
        <div className="text-[17px] font-extrabold tracking-tight text-slate-950 dark:text-white">Trọ Minh Bạch</div>
        <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#08766b] dark:text-emerald-400">ToMs × LHU</div>
      </div>
    </div>
  );
}

function Header({
  page,
  setPage,
  dark,
  setDark,
}: {
  page: Page;
  setPage: (p: Page) => void;
  dark: boolean;
  setDark: (v: boolean) => void;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/88">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-5 px-4 sm:px-6 lg:px-10">
        <button onClick={() => setPage('kiem-tra')} aria-label="Về trang kiểm tra">
          <LogoMark />
        </button>
        <nav className="ml-auto hidden h-full items-center gap-1 lg:flex">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`relative flex h-full items-center gap-2 px-4 text-sm font-semibold transition-colors ${
                page === item.id ? 'text-[#08766b] dark:text-emerald-400' : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <span className="text-[11px] font-extrabold opacity-40">0{index + 1}</span>
              {item.label}
              {page === item.id && <span className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-[#08766b]" />}
            </button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300 sm:flex">
            <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,.15)]" /> Dữ liệu cộng đồng
          </div>
          <button
            onClick={() => setDark(!dark)}
            className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label={dark ? 'Bật chế độ sáng' : 'Bật chế độ tối'}
            title={dark ? 'Bật chế độ sáng' : 'Bật chế độ tối'}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
      <nav className="flex overflow-x-auto border-t border-slate-100 px-2 lg:hidden dark:border-slate-800">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`flex min-w-max flex-1 items-center justify-center gap-1.5 px-4 py-3 text-xs font-bold ${
                page === item.id ? 'text-[#08766b] dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon size={15} /> {item.short}
            </button>
          );
        })}
      </nav>
    </header>
  );
}

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-7 max-w-3xl">
      <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#08766b] dark:text-emerald-400">
        <span className="h-px w-6 bg-current" /> {eyebrow}
      </div>
      <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">{title}</h2>
      {description && <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{description}</p>}
    </div>
  );
}

function Toast({ message }: { message: string }) {
  return (
    <div className="fixed bottom-6 right-5 z-[80] flex max-w-sm animate-[toast_.35s_ease-out] items-center gap-3 rounded-2xl bg-slate-950 px-4 py-3.5 text-sm font-semibold text-white shadow-2xl dark:bg-white dark:text-slate-900">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"><Check size={16} /></span>
      {message}
    </div>
  );
}

function ScoreGauge({ score }: { score: number }) {
  const color = score >= 75 ? '#0d9488' : score >= 50 ? '#f59e0b' : '#ef4444';
  const status = score >= 75 ? 'Khá an toàn' : score >= 50 ? 'Cần cảnh giác' : 'Rủi ro cao';
  return (
    <div className="flex flex-col items-center">
      <div
        className="relative grid size-48 place-items-center rounded-full"
        style={{ background: `conic-gradient(${color} ${score * 3.6}deg, var(--gauge-track) 0)` }}
      >
        <div className="absolute size-[150px] rounded-full bg-white dark:bg-slate-900" />
        <div className="relative text-center">
          <div className="text-5xl font-black tracking-tight" style={{ color }}>{score}</div>
          <div className="mt-1 text-xs font-bold text-slate-400">/ 100 ĐIỂM</div>
        </div>
      </div>
      <div className="mt-4 rounded-full px-4 py-1.5 text-sm font-extrabold text-white" style={{ backgroundColor: color }}>{status}</div>
    </div>
  );
}

type FormData = {
  title: string;
  area: string;
  price: string;
  size: string;
  deposit: string;
  electric: string;
  water: string;
  phone: string;
  text: string;
};

function CheckerPage({ notify }: { notify: (m: string) => void }) {
  const [form, setForm] = useState<FormData>({
    title: '',
    area: 'Bửu Long — gần LHU',
    price: '',
    size: '',
    deposit: '',
    electric: '',
    water: '',
    phone: '',
    text: '',
  });
  const [analyzed, setAnalyzed] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const analysis = useMemo(() => {
    let score = 100;
    const red: string[] = [];
    const green: string[] = [];
    const price = Number(form.price);
    const deposit = Number(form.deposit);
    const avg = marketPrices[form.area] || 2.5;
    const text = form.text.toLowerCase();
    const keywordRules: [string, string, number][] = [
      ['cọc giữ chỗ', 'Thúc giục chuyển “cọc giữ chỗ” trước khi xem phòng', 20],
      ['nhiều người hỏi', 'Tạo áp lực khan hiếm: “nhiều người hỏi”', 12],
      ['phí dẫn phòng', 'Yêu cầu phí dẫn phòng bất thường', 18],
      ['chuyển khoản ngay', 'Yêu cầu chuyển khoản ngay', 18],
      ['không tiện xem phòng', 'Không cho người thuê xem phòng trực tiếp', 22],
      ['chủ đang ở xa', 'Lý do chủ ở xa, khó đối chiếu danh tính', 12],
    ];
    if (price && price < avg * 0.65) {
      red.push(`Giá thấp hơn ${Math.round((1 - price / avg) * 100)}% so với mặt bằng khu vực`);
      score -= 20;
    } else if (price && price <= avg * 1.15) green.push('Giá thuê nằm trong biên độ hợp lý của khu vực');
    if (deposit && price && deposit > price * 1.5) {
      red.push(`Tiền cọc cao (${deposit} triệu), vượt 1,5 tháng tiền thuê`);
      score -= 15;
    } else if (deposit && price) green.push('Mức cọc không vượt quá một tháng tiền thuê');
    if (Number(form.electric) > 4.5) {
      red.push('Giá điện cao hơn mức thường gặp, cần yêu cầu căn cứ tính giá');
      score -= 8;
    } else if (Number(form.electric)) green.push('Giá điện được công khai và ở mức hợp lý');
    keywordRules.forEach(([key, label, minus]) => {
      if (text.includes(key)) {
        red.push(label);
        score -= minus;
      }
    });
    ['hợp đồng', 'đồng hồ điện riêng', 'biên nhận', 'cccd', 'xem phòng trực tiếp', 'pccc'].forEach((key) => {
      if (text.includes(key)) green.push(`Nội dung có đề cập “${key}”`);
    });
    if (form.phone.replace(/\s/g, '').length >= 10) green.push('Có số điện thoại để đối chiếu dữ liệu cộng đồng');
    if (!form.phone) {
      red.push('Tin không công khai số điện thoại liên hệ');
      score -= 8;
    }
    if (!form.text) {
      red.push('Mô tả quá ít thông tin để xác minh');
      score -= 8;
    }
    return { score: Math.max(8, Math.min(100, score)), red, green, avg };
  }, [form]);

  const chooseDemo = (item: Listing) => {
    setForm({
      title: item.name,
      area: item.area,
      price: String(item.price),
      size: String(item.size),
      deposit: String(item.deposit),
      electric: String(item.electric),
      water: String(item.water),
      phone: item.phone,
      text: item.description,
    });
    setAnalyzed(true);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setAnalyzed(true);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const copyReport = async () => {
    const report = `TRỌ MINH BẠCH — PHIẾU THẨM ĐỊNH\n${form.title || 'Tin đăng phòng trọ'}\nĐiểm an toàn: ${analysis.score}/100\nKhuyến nghị: ${analysis.score >= 75 ? 'Có thể tiếp tục xác minh' : analysis.score >= 50 ? 'Cần thận trọng' : 'Không nên đặt cọc'}\nCờ đỏ: ${analysis.red.join('; ') || 'Chưa phát hiện'}\nNguồn: Nhóm ToMs — LHU, EPICS 2026`;
    await navigator.clipboard.writeText(report);
    notify('Đã sao chép phiếu thẩm định để gửi qua Zalo');
  };

  const maxBar = Math.max(Number(form.price) || 0, analysis.avg);

  return (
    <>
      <section className="relative overflow-hidden bg-[#072e2c] text-white">
        <div className="absolute inset-0">
          <img src="/tro-minh-bach-hero.png" alt="" className="h-full w-full object-cover opacity-30 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#062c2a] via-[#073b37]/90 to-[#073b37]/35" />
        </div>
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur">
              <Sparkles size={14} className="text-amber-300" /> Dự án EPICS 2026 · Nhóm ToMs
            </div>
            <h1 className="text-4xl font-black leading-[1.08] tracking-[-0.04em] sm:text-6xl">
              Biết rõ trước khi<br /><span className="text-[#7be0c7]">xuống tiền đặt cọc.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
              Công cụ cộng đồng giúp sinh viên kiểm tra rủi ro tin phòng trọ, so sánh giá và thuê trọ an toàn hơn trong chưa đầy 2 phút.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold text-white/85">
              <span className="flex items-center gap-2"><CheckCircle2 size={18} className="text-[#7be0c7]" /> Không cần đăng nhập</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={18} className="text-[#7be0c7]" /> Kết quả tức thì</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={18} className="text-[#7be0c7]" /> Dữ liệu địa phương</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {[
              ['74%', 'từng gặp/nghi ngờ tin ảo'],
              ['29%', 'đã từng mất tiền cọc'],
              ['86%', 'tìm trọ qua mạng xã hội'],
              ['< 2 phút', 'để kiểm tra một tin'],
            ].map(([num, label]) => (
              <div key={num} className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <div className="text-2xl font-black text-[#8cebd2] sm:text-3xl">{num}</div>
                <div className="mt-2 text-xs leading-5 text-white/65">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main>
        <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
          <SectionTitle
            eyebrow="Thử nghiệm nhanh 1 chạm"
            title="Chọn một tình huống để xem hệ thống phân tích"
            description="6 mẫu tin mô phỏng theo mặt bằng thực tế tại Đồng Nai và TP.HCM. Bấm vào bất kỳ thẻ nào để tự động điền và chấm điểm."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {demoListings.map((item) => (
              <button
                key={item.id}
                onClick={() => chooseDemo(item)}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-[0_6px_30px_rgba(15,23,42,.06)] transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative h-48 overflow-hidden">
                  <SafeImage src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute left-3 top-3"><StatusBadge status={item.status} /></div>
                  <div className="absolute bottom-3 right-3 rounded-full bg-slate-950/75 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">Bấm để kiểm tra <ArrowRight size={12} className="ml-1 inline" /></div>
                </div>
                <div className="p-5">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400"><MapPin size={13} /> {item.area}</div>
                  <h3 className="font-extrabold text-slate-950 dark:text-white">{item.name}</h3>
                  <div className="mt-4 flex items-end justify-between">
                    <div><span className="text-xl font-black text-[#08766b] dark:text-emerald-400">{item.price.toLocaleString('vi-VN')} triệu</span><span className="text-xs text-slate-500">/tháng</span></div>
                    <div className="text-sm font-bold text-slate-500">{item.size} m²</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/50 lg:py-20">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-10">
            <SectionTitle eyebrow="Công cụ phân tích" title="Nhập tin đăng hoặc dán tin nhắn Zalo" description="Điểm thay đổi theo giá, tiền cọc, phí điện nước, thông tin liên hệ và các cụm từ gây áp lực." />
            <div className="mb-8 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-800">
              {[
                ['01', 'Nhập dữ liệu', 'Giá, cọc, phí và nội dung tin'],
                ['02', 'Đối chiếu', 'Mặt bằng khu vực và dấu hiệu lừa đảo'],
                ['03', 'Nhận hành động', 'Biết nên hỏi gì trước khi đặt cọc'],
              ].map(([step, title, desc]) => (
                <div key={step} className="flex items-center gap-3 bg-slate-50 p-4 dark:bg-slate-900">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#08766b] text-xs font-black text-white">{step}</span>
                  <div><strong className="block text-sm">{title}</strong><span className="text-xs text-slate-500">{desc}</span></div>
                </div>
              ))}
            </div>
            <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
              <div className="space-y-4">
                <Field label="Tên tin đăng" value={form.title} onChange={(v) => setForm({ ...form, title: v })} placeholder="Ví dụ: Phòng trọ gần LHU" />
                <label className="block">
                  <span className="field-label">Khu vực</span>
                  <select className="field-input" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })}>
                    {Object.keys(marketPrices).map((area) => <option key={area}>{area}</option>)}
                  </select>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Giá thuê (triệu)" type="number" value={form.price} onChange={(v) => setForm({ ...form, price: v })} placeholder="2.5" />
                  <Field label="Diện tích (m²)" type="number" value={form.size} onChange={(v) => setForm({ ...form, size: v })} placeholder="24" />
                  <Field label="Tiền cọc (triệu)" type="number" value={form.deposit} onChange={(v) => setForm({ ...form, deposit: v })} placeholder="2.5" />
                  <Field label="Điện (nghìn/kWh)" type="number" value={form.electric} onChange={(v) => setForm({ ...form, electric: v })} placeholder="3.5" />
                  <Field label="Nước (nghìn/người)" type="number" value={form.water} onChange={(v) => setForm({ ...form, water: v })} placeholder="100" />
                  <Field label="Số điện thoại" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="09xx xxx xxx" />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="flex min-h-0 flex-1 flex-col">
                  <span className="field-label flex items-center gap-2"><MessageCircle size={15} className="text-[#08766b]" /> Nội dung tin nhắn / mô tả</span>
                  <textarea
                    className="field-input min-h-[270px] flex-1 resize-none leading-7"
                    value={form.text}
                    onChange={(e) => setForm({ ...form, text: e.target.value })}
                    placeholder={'Dán nguyên văn tin nhắn Zalo tại đây...\n\nHệ thống sẽ dò các cụm từ như “cọc giữ chỗ”, “nhiều người hỏi”, “phí dẫn phòng”, “không tiện xem phòng”...'}
                  />
                </label>
                <div className="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
                  <Info size={15} className="mr-1.5 inline" /> Công cụ chỉ hỗ trợ sàng lọc ban đầu. “Chưa có cảnh báo” không đồng nghĩa tin đăng chắc chắn an toàn.
                </div>
                <button type="submit" className="primary-btn mt-4 w-full"><ShieldCheck size={19} /> Phân tích mức độ an toàn</button>
              </div>
            </form>
          </div>
        </section>

        {analyzed && (
          <section ref={resultRef} className="scroll-mt-28 bg-[#f1f7f5] py-14 dark:bg-slate-950 lg:py-20">
            <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-10">
              <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <SectionTitle eyebrow="Kết quả thẩm định" title={form.title || 'Tin đăng chưa có tiêu đề'} description={`Phân tích tự động lúc ${new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })} · Khu vực ${form.area}`} />
                <div className="flex gap-2">
                  <button onClick={() => window.print()} className="secondary-btn"><FileDown size={17} /> Xuất phiếu</button>
                  <button onClick={copyReport} className="primary-btn"><Copy size={17} /> Sao chép gửi Zalo</button>
                </div>
              </div>
              <div className={`mb-6 overflow-hidden rounded-2xl border p-5 sm:p-6 ${
                analysis.score >= 75
                  ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30'
                  : analysis.score >= 50
                    ? 'border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30'
                    : 'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30'
              }`}>
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <span className={`grid size-12 shrink-0 place-items-center rounded-2xl text-white ${
                      analysis.score >= 75 ? 'bg-emerald-600' : analysis.score >= 50 ? 'bg-amber-500' : 'bg-red-600'
                    }`}>{analysis.score >= 75 ? <ShieldCheck /> : <ShieldAlert />}</span>
                    <div>
                      <div className="text-xs font-black uppercase tracking-[.16em] opacity-60">Kết luận dễ hiểu</div>
                      <h3 className="mt-1 text-xl font-black">
                        {analysis.score >= 75 ? 'Có thể tiếp tục xem phòng, nhưng vẫn cần xác minh.' : analysis.score >= 50 ? 'Chưa nên đặt cọc — hãy làm rõ các điểm bất thường.' : 'Không nên chuyển tiền hoặc cung cấp giấy tờ lúc này.'}
                      </h3>
                      <p className="mt-2 max-w-3xl text-sm leading-6 opacity-75">
                        {analysis.score >= 75
                          ? 'Tin có nhiều tín hiệu minh bạch và mức giá hợp lý. Hãy xem phòng trực tiếp, đối chiếu người cho thuê và ký hợp đồng trước khi chuyển tiền.'
                          : analysis.score >= 50
                            ? `Hệ thống tìm thấy ${analysis.red.length} điểm cần làm rõ. Chỉ tiếp tục nếu bên cho thuê đồng ý cho xem phòng và cung cấp giấy tờ hợp lệ.`
                            : `Phát hiện ${analysis.red.length} dấu hiệu rủi ro đáng kể, có thể liên quan đến ép cọc, giá bất thường hoặc thiếu khả năng xác minh.`}
                      </p>
                    </div>
                  </div>
                  <div className="min-w-44 rounded-xl bg-white/70 p-4 text-sm shadow-sm dark:bg-slate-900/60">
                    <span className="block text-xs font-bold opacity-60">Hành động ưu tiên</span>
                    <strong className="mt-1 block">{analysis.score >= 75 ? 'Đặt lịch xem phòng' : analysis.score >= 50 ? 'Gọi video xác minh' : 'Dừng chuyển khoản'}</strong>
                  </div>
                </div>
              </div>
              <div className="grid gap-5 lg:grid-cols-3">
                <div className="panel flex items-center justify-center p-7"><ScoreGauge score={analysis.score} /></div>
                <div className="panel p-7 lg:col-span-2">
                  <h3 className="flex items-center gap-2 font-extrabold text-slate-950 dark:text-white"><BarChart3 size={19} className="text-[#08766b]" /> So sánh giá thuê khu vực</h3>
                  <div className="mt-7 space-y-6">
                    {[
                      ['Tin đang kiểm tra', Number(form.price) || 0, '#0d9488'],
                      [`Trung bình ${form.area}`, analysis.avg, '#94a3b8'],
                    ].map(([label, value, color]) => (
                      <div key={String(label)}>
                        <div className="mb-2 flex justify-between text-sm"><span className="font-semibold text-slate-600 dark:text-slate-300">{label}</span><strong>{Number(value).toLocaleString('vi-VN')} triệu/tháng</strong></div>
                        <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${maxBar ? Number(value) / maxBar * 100 : 0}%`, backgroundColor: String(color) }} /></div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-7 rounded-xl border border-slate-200 p-4 text-sm leading-6 text-slate-600 dark:border-slate-700 dark:text-slate-300">
                    <strong className="text-slate-950 dark:text-white">Nhận định:</strong> {Number(form.price) < analysis.avg * 0.65 ? 'Mức giá thấp bất thường. Không chuyển tiền trước khi xác minh địa chỉ và người cho thuê.' : 'Mức giá không quá chênh lệch với mặt bằng tham khảo. Tiếp tục kiểm tra giấy tờ và phòng thực tế.'}
                  </div>
                </div>
                <FlagList title="Cờ đỏ nguy hiểm" icon={<ShieldAlert size={19} />} items={analysis.red} tone="red" empty="Chưa phát hiện cờ đỏ nổi bật từ dữ liệu đã nhập." />
                <FlagList title="Điểm cộng minh bạch" icon={<BadgeCheck size={19} />} items={analysis.green} tone="green" empty="Chưa có đủ tín hiệu minh bạch. Hãy yêu cầu bổ sung." />
                <div className="panel p-6">
                  <h3 className="flex items-center gap-2 font-extrabold text-slate-950 dark:text-white"><Lightbulb size={19} className="text-amber-500" /> Khuyến nghị tiếp theo</h3>
                  <ol className="mt-5 space-y-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    <li className="flex gap-3"><b className="step-number">1</b><span>Gọi video trực tiếp tại phòng, yêu cầu quay liên tục từ biển số nhà.</span></li>
                    <li className="flex gap-3"><b className="step-number">2</b><span>Đối chiếu CCCD người nhận cọc với giấy tờ sở hữu hoặc ủy quyền.</span></li>
                    <li className="flex gap-3"><b className="step-number">3</b><span>Chỉ chuyển tiền sau khi có hợp đồng và biên nhận ghi rõ điều kiện hoàn cọc.</span></li>
                  </ol>
                </div>
              </div>
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div><h3 className="font-extrabold">Điểm được tính như thế nào?</h3><p className="mt-1 text-sm text-slate-500">Mỗi tin bắt đầu từ 100 điểm. Hệ thống trừ điểm theo mức độ ảnh hưởng của từng dấu hiệu.</p></div>
                  <span className="w-fit rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500 dark:bg-slate-800">Phiên bản quy tắc 1.0</span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ['Giá bất thường', 'Tối đa −20', 'So với giá trung bình đúng khu vực'],
                    ['Áp lực đặt cọc', 'Tối đa −50', 'Cọc gấp, giữ chỗ, nhiều người hỏi'],
                    ['Khả năng xác minh', 'Tối đa −22', 'Không xem phòng hoặc chủ ở xa'],
                    ['Chi phí & thông tin', 'Tối đa −23', 'Cọc cao, điện cao, thiếu liên hệ'],
                  ].map(([title, value, desc]) => (
                    <div key={title} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                      <div className="flex items-center justify-between gap-2"><strong className="text-sm">{title}</strong><span className="text-xs font-black text-red-500">{value}</span></div>
                      <p className="mt-2 text-xs leading-5 text-slate-500">{desc}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-400"><Info size={14} className="mt-0.5 shrink-0" /> Điểm số là công cụ hỗ trợ sàng lọc, không phải chứng nhận pháp lý hay kết luận một cá nhân có hành vi lừa đảo.</p>
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return <label className="block"><span className="field-label">{label}</span><input className="field-input" type={type} step="0.1" min="0" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} /></label>;
}

function FlagList({ title, icon, items, tone, empty }: { title: string; icon: React.ReactNode; items: string[]; tone: 'red' | 'green'; empty: string }) {
  return (
    <div className="panel p-6">
      <h3 className={`flex items-center gap-2 font-extrabold ${tone === 'red' ? 'text-red-600 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400'}`}>{icon} {title}<span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800">{items.length}</span></h3>
      <ul className="mt-5 space-y-3">
        {(items.length ? items : [empty]).map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {items.length ? (tone === 'red' ? <AlertTriangle size={16} className="mt-1 shrink-0 text-red-500" /> : <CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-500" />) : <Info size={16} className="mt-1 shrink-0 text-slate-400" />}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DirectoryPage({ notify }: { notify: (m: string) => void }) {
  const [listings, setListings] = useState(initialDirectory);
  const [search, setSearch] = useState('');
  const [area, setArea] = useState('Tất cả khu vực');
  const [status, setStatus] = useState('Tất cả trạng thái');
  const [selected, setSelected] = useState<Listing | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [report, setReport] = useState({ name: '', address: '', phone: '', price: '', note: '', verified: 'an-toan' });
  const filtered = listings.filter((item) => {
    const needle = search.toLowerCase();
    return (item.name.toLowerCase().includes(needle) || item.address.toLowerCase().includes(needle) || item.phone.includes(search)) &&
      (area === 'Tất cả khu vực' || item.area === area) &&
      (status === 'Tất cả trạng thái' || (status === 'Đã xác minh' ? item.verified : !item.verified));
  });
  const submitReport = (e: FormEvent) => {
    e.preventDefault();
    const safe = report.verified === 'an-toan';
    setListings((old) => [{
      id: Date.now(), name: report.name, address: report.address, phone: report.phone, price: Number(report.price) || 0, size: 0, deposit: 0, electric: 0, water: 0,
      area: 'Báo cáo cộng đồng', distance: 'Chưa cập nhật', rating: safe ? 4 : 2, status: safe ? 'Cảnh giác' : 'Nguy cơ lừa đảo', verified: false,
      image: fallbackSvg, description: report.note || 'Báo cáo mới từ cộng đồng, đang chờ nhóm ToMs xác minh.',
    }, ...old]);
    setReportOpen(false);
    setReport({ name: '', address: '', phone: '', price: '', note: '', verified: 'an-toan' });
    notify('Đã tiếp nhận báo cáo mới · Mã TOMS-' + String(Date.now()).slice(-6));
  };
  return (
    <main>
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#e8f5f1] to-[#f7faf9] dark:border-slate-800 dark:from-[#092f2c] dark:to-slate-950">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#08766b] shadow-sm dark:bg-slate-900 dark:text-emerald-400"><BadgeCheck size={15} /> Danh bạ cộng đồng ToMs</div>
              <h1 className="max-w-3xl text-4xl font-black tracking-[-0.035em] text-slate-950 sm:text-5xl dark:text-white">Tìm đúng phòng.<br />Tránh đúng bẫy.</h1>
              <p className="mt-5 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">Tra cứu khu trọ quanh Đại học Lạc Hồng và Làng Đại học Thủ Đức đã được khảo sát hoặc cộng đồng cảnh báo.</p>
            </div>
            <div className="flex gap-3">
              <div className="rounded-2xl border border-emerald-200 bg-white p-4 text-center shadow-sm dark:border-emerald-900 dark:bg-slate-900"><div className="text-2xl font-black text-emerald-600">{listings.filter(x => x.verified).length}</div><div className="text-xs text-slate-500">đã xác minh</div></div>
              <div className="rounded-2xl border border-red-200 bg-white p-4 text-center shadow-sm dark:border-red-900 dark:bg-slate-900"><div className="text-2xl font-black text-red-600">{listings.filter(x => x.status === 'Nguy cơ lừa đảo').length}</div><div className="text-xs text-slate-500">cảnh báo đỏ</div></div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="mb-8 flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} className="field-input pl-11" placeholder="Tìm theo tên đường, khu trọ hoặc số điện thoại..." /></div>
          <select value={area} onChange={(e) => setArea(e.target.value)} className="field-input lg:w-56"><option>Tất cả khu vực</option>{[...new Set(listings.map(x => x.area))].map(x => <option key={x}>{x}</option>)}</select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="field-input lg:w-52"><option>Tất cả trạng thái</option><option>Đã xác minh</option><option>Cảnh báo</option></select>
          <button onClick={() => setReportOpen(true)} className="primary-btn whitespace-nowrap"><Plus size={18} /> Gửi báo cáo mới</button>
        </div>
        <div className="mb-5 flex items-center justify-between"><p className="text-sm text-slate-500">Tìm thấy <strong className="text-slate-900 dark:text-white">{filtered.length}</strong> kết quả</p><span className="flex items-center gap-1 text-xs text-slate-400"><Filter size={13} /> Cập nhật bởi cộng đồng</span></div>
        {filtered.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <article key={item.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_5px_24px_rgba(15,23,42,.05)] dark:border-slate-800 dark:bg-slate-900">
              <div className="relative h-44 overflow-hidden"><SafeImage src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute left-3 top-3">{item.verified ? <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-extrabold text-white"><BadgeCheck size={13} /> Đã xác minh chính chủ</span> : item.status === 'Nguy cơ lừa đảo' ? <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-extrabold text-white"><ShieldAlert size={13} /> Cảnh báo lừa cọc</span> : <StatusBadge status={item.status} />}</div></div>
              <div className="p-5">
                <div className="flex items-center gap-1 text-xs font-semibold text-slate-500"><MapPin size={13} /> {item.area}</div>
                <h3 className="mt-2 line-clamp-1 font-extrabold text-slate-950 dark:text-white">{item.name}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-slate-500">{item.address}</p>
                <div className="mt-4 flex items-center justify-between border-y border-slate-100 py-3 dark:border-slate-800">
                  <div><span className="text-lg font-black text-[#08766b] dark:text-emerald-400">{item.price} triệu</span><span className="text-[10px] text-slate-500">/tháng</span></div>
                  <div className="flex items-center gap-1 text-xs font-bold"><Star size={13} className="fill-amber-400 text-amber-400" /> {item.rating}</div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500"><span>{item.distance}</span><span>{item.size || '—'} m²</span></div>
                <button onClick={() => setSelected(item)} className="mt-4 flex w-full items-center justify-center gap-1 rounded-xl border border-slate-200 py-2.5 text-sm font-bold text-slate-700 transition hover:border-[#08766b] hover:text-[#08766b] dark:border-slate-700 dark:text-slate-200">Xem chi tiết <ChevronRight size={15} /></button>
              </div>
            </article>
          ))}
        </div> : <div className="py-24 text-center"><Search className="mx-auto text-slate-300" size={42} /><h3 className="mt-4 font-bold">Không tìm thấy khu trọ phù hợp</h3><p className="mt-1 text-sm text-slate-500">Hãy thử từ khóa hoặc bộ lọc khác.</p></div>}
        <div className="mt-14 rounded-3xl bg-[#082f2c] p-6 text-white sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-[.18em] text-emerald-300">Tiêu chuẩn dữ liệu ToMs</div>
              <h2 className="mt-3 text-2xl font-black">Một huy hiệu xanh được tạo ra như thế nào?</h2>
              <p className="mt-3 text-sm leading-6 text-white/65">Chúng tôi không xem “chưa có báo cáo” là an toàn. Huy hiệu chỉ xuất hiện khi thông tin đã đi qua đủ các bước kiểm tra cơ bản.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ['01', 'Đối chiếu', 'Số điện thoại, địa chỉ và người đăng'],
                ['02', 'Khảo sát', 'Phòng thực tế, chi phí và PCCC'],
                ['03', 'Theo dõi', 'Phản hồi cộng đồng và khiếu nại'],
              ].map(([n, title, desc]) => (
                <div key={n} className="rounded-2xl border border-white/15 bg-white/10 p-4">
                  <span className="text-xs font-black text-emerald-300">{n}</span>
                  <strong className="mt-3 block text-sm">{title}</strong>
                  <p className="mt-1 text-xs leading-5 text-white/55">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {selected && <Modal onClose={() => setSelected(null)}>
        <div className="relative h-64"><SafeImage src={selected.image} alt={selected.name} className="h-full w-full object-cover" /><button onClick={() => setSelected(null)} className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white text-slate-900 shadow-lg"><X size={18} /></button></div>
        <div className="p-6 sm:p-8">
          <StatusBadge status={selected.status} /><h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">{selected.name}</h2><p className="mt-2 flex gap-2 text-sm text-slate-500"><MapPin size={16} className="shrink-0" />{selected.address}</p>
          <div className="my-6 grid grid-cols-3 gap-3">{[[`${selected.price} triệu`, 'Giá thuê'], [`${selected.size} m²`, 'Diện tích'], [selected.distance, 'Khoảng cách']].map(([a,b]) => <div className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800" key={b}><strong className="block text-sm">{a}</strong><span className="text-[11px] text-slate-500">{b}</span></div>)}</div>
          <p className="leading-7 text-slate-600 dark:text-slate-300">{selected.description}</p>
          <div className="mt-6 flex gap-3"><a href={`tel:${selected.phone.replace(/\s/g, '')}`} className="primary-btn flex-1"><Phone size={17} /> Gọi xác minh</a><button onClick={() => { navigator.clipboard.writeText(selected.phone); notify('Đã sao chép số điện thoại'); }} className="secondary-btn"><Copy size={17} /></button></div>
        </div>
      </Modal>}
      {reportOpen && <Modal onClose={() => setReportOpen(false)}>
        <form onSubmit={submitReport} className="p-6 sm:p-8">
          <div className="flex items-start justify-between"><div><div className="text-xs font-extrabold uppercase tracking-widest text-[#08766b]">Cộng đồng cùng kiểm chứng</div><h2 className="mt-2 text-2xl font-black">Gửi báo cáo / đánh giá mới</h2></div><button type="button" onClick={() => setReportOpen(false)} className="grid size-9 place-items-center rounded-full bg-slate-100 dark:bg-slate-800"><X size={18} /></button></div>
          <p className="mt-3 text-sm leading-6 text-slate-500">Danh tính người gửi được ẩn. Nhóm ToMs sẽ kiểm tra trước khi gắn nhãn chính thức.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Tên khu trọ / tin đăng *" value={report.name} onChange={(v) => setReport({...report, name:v})} placeholder="Nhập tên nhận diện" />
            <Field label="Số điện thoại *" value={report.phone} onChange={(v) => setReport({...report, phone:v})} placeholder="09xx xxx xxx" />
            <div className="sm:col-span-2"><Field label="Địa chỉ" value={report.address} onChange={(v) => setReport({...report, address:v})} placeholder="Đường, phường, thành phố" /></div>
            <Field label="Giá thuê (triệu)" type="number" value={report.price} onChange={(v) => setReport({...report, price:v})} placeholder="2.5" />
            <label><span className="field-label">Loại báo cáo</span><select className="field-input" value={report.verified} onChange={(e) => setReport({...report, verified:e.target.value})}><option value="an-toan">Đánh giá trải nghiệm</option><option value="lua-dao">Cảnh báo nghi lừa cọc</option></select></label>
            <label className="sm:col-span-2"><span className="field-label">Mô tả / bằng chứng</span><textarea value={report.note} onChange={(e) => setReport({...report, note:e.target.value})} className="field-input min-h-28 resize-none" placeholder="Mô tả ngắn sự việc, thời gian và dấu hiệu..." /></label>
          </div>
          <button disabled={!report.name || !report.phone} className="primary-btn mt-6 w-full disabled:cursor-not-allowed disabled:opacity-40">Gửi báo cáo cho nhóm ToMs</button>
        </form>
      </Modal>}
    </main>
  );
}

function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return <div onMouseDown={(e) => e.target === e.currentTarget && onClose()} className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"><div className="my-6 w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-900">{children}</div></div>;
}

const checklistGroups = [
  {
    title: 'Trước khi đi xem',
    subtitle: 'Sàng lọc tin và chuẩn bị xác minh',
    icon: Search,
    items: [
      ['So sánh giá với ít nhất 3 tin cùng khu vực', false],
      ['Tìm số điện thoại trên Google và nhóm cảnh báo', false],
      ['Yêu cầu địa chỉ cụ thể, không chấp nhận điểm hẹn mơ hồ', true],
      ['Hẹn xem phòng ban ngày và đi cùng một người', false],
      ['Không chuyển “cọc giữ chỗ” trước khi xem phòng', true],
    ],
  },
  {
    title: 'Khảo sát phòng & PCCC',
    subtitle: 'Kiểm tra trực tiếp từng hạng mục',
    icon: Flame,
    items: [
      ['Kiểm tra đồng hồ điện riêng và chụp chỉ số ban đầu', true],
      ['Thử áp lực nước, thoát nước và nhà vệ sinh', false],
      ['Kiểm tra khóa cửa, camera và lối ra vào', false],
      ['Xác định bình chữa cháy, lối thoát hiểm rõ ràng', true],
      ['Hỏi người đang thuê về chủ trọ và chi phí phát sinh', false],
    ],
  },
  {
    title: 'Hợp đồng & đặt cọc',
    subtitle: 'Chốt điều khoản trước khi chuyển tiền',
    icon: FileText,
    items: [
      ['Đối chiếu CCCD chủ nhà với giấy tờ sở hữu/ủy quyền', true],
      ['Đọc kỹ điều kiện hoàn cọc và thời hạn báo trả phòng', true],
      ['Ghi đủ giá điện, nước, internet, xe và phí dịch vụ', false],
      ['Giữ bản hợp đồng có chữ ký của cả hai bên', true],
      ['Nhận biên nhận cọc ghi rõ số tiền, mục đích, ngày tháng', true],
    ],
  },
];

function ChecklistPage({ notify }: { notify: (m: string) => void }) {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const total = 15;
  const percent = Math.round(checked.size / total * 100);
  const criticalMissing = checklistGroups.flatMap((g, gi) => g.items.map((item, ii) => ({ key: `${gi}-${ii}`, label: item[0], critical: item[1] }))).filter(x => x.critical && !checked.has(x.key));
  const toggle = (key: string) => {
    const next = new Set(checked);
    next.has(key) ? next.delete(key) : next.add(key);
    setChecked(next);
    if (next.size === total) notify('Xuất sắc! Bạn đã hoàn thành toàn bộ checklist an toàn');
  };
  return (
    <main>
      <section className="bg-[#082f2c] text-white">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_.65fr] lg:px-10 lg:py-20">
          <div><div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-emerald-300"><ClipboardCheck size={17} /> Cẩm nang thực chiến</div><h1 className="text-4xl font-black tracking-[-.04em] sm:text-5xl">15 chốt chặn trước khi<br />ký hợp đồng thuê trọ.</h1><p className="mt-5 max-w-2xl leading-7 text-white/70">Đánh dấu trực tiếp khi đi xem phòng. Hệ thống sẽ nhắc ngay những bước an toàn quan trọng bạn còn bỏ sót.</p></div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
            <div className="flex items-end justify-between"><div><div className="text-sm font-semibold text-white/60">Mức độ sẵn sàng</div><div className="mt-2 text-4xl font-black">{percent}%</div></div><div className="text-right text-sm text-white/60"><strong className="block text-lg text-white">{checked.size}/{total}</strong>mục hoàn thành</div></div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-[#73e0c4] transition-all duration-500" style={{ width: `${percent}%` }} /></div>
            <p className="mt-4 text-xs leading-5 text-white/60">{percent < 40 ? 'Bạn mới bắt đầu. Hãy kiểm tra lần lượt từng chặng.' : percent < 80 ? 'Đã có tiến triển tốt, đừng bỏ qua các mục có nhãn quan trọng.' : percent < 100 ? 'Gần hoàn tất. Hãy rà soát các chốt chặn cuối cùng.' : 'Bạn đã sẵn sàng để đưa ra quyết định an toàn hơn.'}</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        {criticalMissing.length > 0 && <div className="mb-8 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-900/70 dark:bg-red-950/30 dark:text-red-300"><AlertTriangle className="mt-0.5 shrink-0" size={20} /><div><strong className="block">Còn {criticalMissing.length} chốt chặn quan trọng chưa hoàn thành</strong><p className="mt-1 text-sm leading-6">Đặc biệt lưu ý: {criticalMissing.slice(0,2).map(x => x.label.toLowerCase()).join('; ')}.</p></div></div>}
        <div className="grid gap-6 lg:grid-cols-3">
          {checklistGroups.map((group, gi) => {
            const Icon = group.icon;
            return <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_5px_24px_rgba(15,23,42,.05)] dark:border-slate-800 dark:bg-slate-900" key={group.title}>
              <div className="border-b border-slate-100 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900"><div className="mb-4 flex items-center justify-between"><span className="grid size-10 place-items-center rounded-xl bg-[#08766b] text-white"><Icon size={19} /></span><span className="text-xs font-black uppercase tracking-widest text-slate-400">Chặng {gi + 1}</span></div><h2 className="text-lg font-extrabold">{group.title}</h2><p className="mt-1 text-xs text-slate-500">{group.subtitle}</p></div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {group.items.map(([label, critical], ii) => {
                  const key = `${gi}-${ii}`; const active = checked.has(key);
                  return <button key={key} onClick={() => toggle(key)} className="flex w-full items-start gap-3 p-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border-2 transition ${active ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-300 dark:border-slate-600'}`}>{active && <Check size={15} strokeWidth={3} />}</span>
                    <span className={`text-sm leading-6 ${active ? 'text-slate-400 line-through' : 'text-slate-700 dark:text-slate-200'}`}>{label}{critical && !active && <span className="ml-2 inline-block rounded bg-red-50 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wide text-red-600 dark:bg-red-950/50">Quan trọng</span>}</span>
                  </button>;
                })}
              </div>
            </div>;
          })}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            [Phone, 'Khi bị thúc giục cọc', 'Dừng cuộc trò chuyện ít nhất 30 phút. Gọi lại bằng số khác, tìm số điện thoại trên Google và yêu cầu video trực tiếp tại phòng.'],
            [FileText, 'Khi hợp đồng khó hiểu', 'Chụp từng trang, đánh dấu điều khoản mất cọc, tăng giá và chấm dứt hợp đồng. Không ký vào phần còn trống.'],
            [ShieldAlert, 'Khi nghi đã bị lừa', 'Lưu ảnh tin đăng, nội dung chat, số tài khoản và biên lai. Liên hệ ngân hàng, công an gần nhất và gửi cảnh báo cho cộng đồng.'],
          ].map(([Icon, title, desc]) => {
            const I = Icon as typeof Home;
            return <div key={String(title)} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <span className="grid size-10 place-items-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400"><I size={19} /></span>
              <h3 className="mt-4 font-extrabold">{String(title)}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{String(desc)}</p>
            </div>;
          })}
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row dark:border-slate-800 dark:bg-slate-900"><div><strong>Muốn làm lại từ đầu?</strong><p className="mt-1 text-sm text-slate-500">Tiến độ chỉ được lưu trong phiên hiện tại.</p></div><button onClick={() => setChecked(new Set())} className="secondary-btn" disabled={!checked.size}>Đặt lại checklist</button></div>
      </section>
    </main>
  );
}

function ProjectPage() {
  const stats = [
    ['74%', 'Từng gặp hoặc nghi ngờ tin trọ “ảo”'],
    ['86%', 'Tìm trọ chủ yếu qua Facebook / Zalo'],
    ['71%', 'Đánh giá việc kiểm chứng là khó'],
    ['52%', 'Chọn Bot Zalo là kênh thuận tiện nhất'],
    ['29%', 'Đã từng mất tiền đặt cọc'],
  ];
  return (
    <main>
      <section className="relative overflow-hidden bg-[#f4f8f7] dark:bg-slate-950">
        <div className="absolute right-[-10%] top-[-40%] size-[600px] rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-900/20" />
        <div className="relative mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="max-w-4xl"><div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#08766b] shadow-sm dark:border-emerald-900 dark:bg-slate-900 dark:text-emerald-400"><GraduationCap size={16} /> Đại học Lạc Hồng · EPICS 2026</div><h1 className="text-4xl font-black leading-[1.08] tracking-[-.045em] text-slate-950 sm:text-6xl dark:text-white">Công nghệ vì một thị trường<br /><span className="text-[#08766b] dark:text-emerald-400">thuê trọ minh bạch hơn.</span></h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Nhóm ToMs biến dữ liệu khảo sát, kinh nghiệm cộng đồng và quy trình an toàn thành một công cụ dễ dùng cho tân sinh viên.</p></div>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">{[['42','mẫu khảo sát'],['06','phỏng vấn sâu'],['09/10','tin ảo được phát hiện'],['0đ','chi phí vận hành']].map(([n,l]) => <div key={l} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><div className="text-3xl font-black text-[#08766b] dark:text-emerald-400">{n}</div><div className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{l}</div></div>)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <SectionTitle eyebrow="Quy trình hoạt động" title="Từ một tin nhắn đến quyết định an toàn" description="Luồng 4 bước được thiết kế để người dùng hoàn thành trong dưới 2 phút, không cần học cách dùng công cụ mới." />
        <div className="grid gap-4 md:grid-cols-4">
          {[
            [MessageCircle, '01', 'Dán tin đăng', 'Nhập nội dung từ Zalo, Facebook hoặc gõ thông tin chính.'],
            [Zap, '02', 'Chấm điểm', 'Đối chiếu giá, tiền cọc, từ khóa và dữ liệu cảnh báo.'],
            [ShieldCheck, '03', 'Nhận khuyến nghị', 'Hiển thị cờ đỏ, điểm minh bạch bằng ngôn ngữ dễ hiểu.'],
            [Users, '04', 'Cộng đồng xác minh', 'Gửi báo cáo, bổ sung dữ liệu và bảo vệ sinh viên khóa sau.'],
          ].map(([Icon, n, title, desc]) => {
            const I = Icon as typeof Home; return <div key={String(n)} className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-xl bg-emerald-50 text-[#08766b] dark:bg-emerald-950/40 dark:text-emerald-400"><I size={21} /></span><span className="text-3xl font-black text-slate-100 dark:text-slate-800">{String(n)}</span></div><h3 className="mt-6 font-extrabold">{String(title)}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{String(desc)}</p></div>;
          })}
        </div>
      </section>
      <section className="border-y border-slate-200 bg-[#f4f8f7] py-16 dark:border-slate-800 dark:bg-slate-900/40 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <SectionTitle eyebrow="Hành trình EPICS" title="Ba giai đoạn, một quyết định dựa trên bằng chứng" description="Mỗi bước phát triển đều được kiểm tra bằng phỏng vấn, khảo sát hoặc thử nghiệm với người dùng." />
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              ['Phase 1', 'Hiểu đúng vấn đề', '6 phỏng vấn · 42 phản hồi', ['5 Whys và nguyên nhân gốc', 'Muốn–Cần của các bên liên quan', 'Problem Statement có số liệu']],
              ['Phase 2', 'Định nghĩa giải pháp', '3 kịch bản · 7 tiêu chí', ['Kịch bản người dùng và edge case', 'Đối chuẩn các giải pháp hiện có', 'Mục tiêu đo được và ràng buộc']],
              ['Phase 3', 'Tạo và kiểm thử', '8 người thử · 7 phép đo', ['Ma trận chọn Bot Zalo + Web', 'Prototype chạy thật dưới 2 phút', '9/10 tin ảo được cảnh báo']],
            ].map(([phase, title, metric, bullets], index) => (
              <div key={String(phase)} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-[#08766b] dark:bg-emerald-950/40 dark:text-emerald-400">{String(phase)}</span>
                  <span className="text-xs font-bold text-slate-400">0{index + 1}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-black">{String(title)}</h3>
                  <p className="mt-2 text-sm font-bold text-[#08766b] dark:text-emerald-400">{String(metric)}</p>
                  <ul className="mt-5 space-y-3">
                    {(bullets as string[]).map((bullet) => <li key={bullet} className="flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300"><CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-500" />{bullet}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-4 sm:px-6 lg:grid-cols-[.85fr_1.15fr] lg:px-10">
          <div><SectionTitle eyebrow="Dữ liệu thực địa" title="Vấn đề có thật, tác động có thể đo lường" description="Kết quả tổng hợp từ khảo sát 42 sinh viên và phỏng vấn trong Phase 1 của dự án." /><div className="rounded-2xl bg-[#082f2c] p-6 text-white"><p className="text-lg font-bold leading-8">“Em ở xa nên không đi xem được, chỉ biết tin vào ảnh với lời chủ trọ.”</p><p className="mt-4 text-xs text-white/55">— Tân sinh viên năm nhất, phỏng vấn 04/11/2026</p></div></div>
          <div className="space-y-5">
            {stats.map(([value, label]) => <div key={label}><div className="mb-2 flex items-end justify-between gap-4"><span className="text-sm font-semibold text-slate-600 dark:text-slate-300">{label}</span><strong className="text-xl text-[#08766b] dark:text-emerald-400">{value}</strong></div><div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-[#08766b] to-[#65d0b6]" style={{ width: value }} /></div></div>)}
            <p className="pt-2 text-xs leading-5 text-slate-400">Nguồn: Hồ sơ EPICS ToMs — Phase 1, n = 42. Số liệu dùng cho mục đích học thuật và thiết kế giải pháp.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <SectionTitle eyebrow="Kiến trúc giải pháp" title="Đơn giản ở phía người dùng, có cấu trúc ở phía sau" />
        <div className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
          {[
            [Bot, 'Bot Zalo', 'Kênh tiếp nhận quen thuộc'],
            [FileText, 'Google Forms', 'Báo cáo có cấu trúc'],
            [BarChart3, 'Google Sheets', 'Kho dữ liệu cộng đồng'],
            [Building2, 'Web App', 'Phân tích và tra cứu'],
          ].map(([Icon, title, desc], i) => {
            const I = Icon as typeof Home; return <div className="contents" key={String(title)}><div className="rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900"><span className="mx-auto grid size-12 place-items-center rounded-xl bg-emerald-50 text-[#08766b] dark:bg-emerald-950/40 dark:text-emerald-400"><I size={23} /></span><h3 className="mt-4 font-extrabold">{String(title)}</h3><p className="mt-1 text-xs text-slate-500">{String(desc)}</p></div>{i < 3 && <ArrowRight className="mx-auto rotate-90 text-slate-300 lg:rotate-0" />}</div>;
          })}
        </div>
      </section>
      <section className="bg-[#082f2c] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 text-center"><div className="text-xs font-extrabold uppercase tracking-[.2em] text-emerald-300">Đội ngũ thực hiện</div><h2 className="mt-3 text-3xl font-black">Nhóm ToMs · Khoa Công nghệ Thông tin</h2></div>
          <div className="mx-auto grid max-w-3xl gap-5 sm:grid-cols-2">
            {[
              ['VT', 'Vũ Đình Toàn', 'MSSV 526000594', 'Khảo sát, phỏng vấn, thu thập số liệu và nội dung'],
              ['PT', 'Phạm Gia Thiên', 'MSSV 526000708', 'Đối tác khảo sát, phỏng vấn, thu thập số liệu và nội dung'],
            ].map(([initials,name,id,role]) => <div key={name} className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur"><div className="grid size-14 place-items-center rounded-2xl bg-[#76dfc4] text-lg font-black text-[#073b37]">{initials}</div><h3 className="mt-5 text-xl font-extrabold">{name}</h3><p className="mt-1 text-xs font-bold uppercase tracking-wider text-emerald-300">{id}</p><p className="mt-4 text-sm leading-6 text-white/60">{role}</p></div>)}
          </div>
        </div>
      </section>
    </main>
  );
}

function Footer({ setPage }: { setPage: (p: Page) => void }) {
  return <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"><div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10"><LogoMark /><div className="flex flex-wrap gap-4">{navItems.map(x => <button className="text-xs font-semibold text-slate-500 hover:text-[#08766b]" onClick={() => setPage(x.id)} key={x.id}>{x.short}</button>)}</div><div className="text-xs leading-5 text-slate-400">EPICS 2026 · Đại học Lạc Hồng<br />Dữ liệu minh họa phục vụ học thuật</div></div></footer>;
}

type ChatMessage = {
  id: number;
  role: 'bot' | 'user';
  text: string;
  action?: { label: string; page: Page };
};

const chatSuggestions = [
  'Dấu hiệu tin trọ lừa đảo?',
  'Cần kiểm tra gì trước khi cọc?',
  'Hợp đồng thuê trọ cần có gì?',
  'Số liệu khảo sát của dự án?',
];

function removeVietnameseMarks(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
}

function getBotAnswer(question: string): Omit<ChatMessage, 'id' | 'role'> {
  const q = removeVietnameseMarks(question);
  if (/(lua|ao|gia mao|dau hieu|nghi ngo|canh bao)/.test(q)) {
    return {
      text: 'Các cờ đỏ thường lặp lại trong nghiên cứu của ToMs:\n\n• Giá rẻ bất thường so với cùng khu vực.\n• Thúc giục “cọc giữ chỗ” vì có nhiều người hỏi.\n• Không cho xem phòng hoặc chỉ hẹn sau khi chuyển tiền.\n• Chủ nói đang ở xa, né gọi video tại địa chỉ.\n• Thu “phí dẫn phòng” hoặc yêu cầu chuyển vào tài khoản người khác.\n• Ảnh rất đẹp nhưng địa chỉ, số phòng và chi phí không rõ.\n\nNếu gặp từ 2 dấu hiệu trở lên, bạn nên dừng chuyển tiền và đưa toàn bộ nội dung vào Bộ kiểm tra tin đăng.',
      action: { label: 'Mở bộ kiểm tra tin đăng', page: 'kiem-tra' },
    };
  }
  if (/(coc|chuyen tien|giu cho|dat truoc)/.test(q)) {
    return {
      text: 'Trước khi đặt cọc, bạn cần hoàn thành 5 chốt chặn:\n\n1. Đã tận mắt xem đúng phòng và địa chỉ.\n2. Đối chiếu CCCD người nhận tiền với giấy tờ sở hữu hoặc ủy quyền.\n3. Có hợp đồng ghi rõ số tiền và điều kiện hoàn cọc.\n4. Tài khoản nhận tiền thuộc người ký biên nhận.\n5. Biên nhận có ngày tháng, địa chỉ phòng và chữ ký hai bên.\n\nKhông chuyển “cọc thiện chí” chỉ dựa trên ảnh hoặc lời hứa qua Zalo.',
      action: { label: 'Mở checklist đặt cọc', page: 'checklist' },
    };
  }
  if (/(hop dong|dieu khoan|ky ten|hoan coc)/.test(q)) {
    return {
      text: 'Một hợp đồng thuê trọ rõ ràng nên có:\n\n• Họ tên, CCCD và địa chỉ của hai bên.\n• Đúng địa chỉ, số phòng và hiện trạng bàn giao.\n• Giá thuê; giá điện, nước, xe, internet và phí dịch vụ.\n• Số tiền cọc, trường hợp bị giữ cọc và thời hạn hoàn cọc.\n• Thời hạn thuê, ngày thanh toán và điều kiện tăng giá.\n• Thời gian báo trước khi trả phòng.\n• Trách nhiệm sửa chữa, PCCC và đăng ký tạm trú.\n\nKhông ký vào hợp đồng còn ô trống hoặc chỉ có một bản do chủ giữ.',
      action: { label: 'Xem checklist hợp đồng', page: 'checklist' },
    };
  }
  if (/(dien|nuoc|chi phi|phi dich vu|gia dien)/.test(q)) {
    return {
      text: 'Bạn nên yêu cầu ghi tất cả chi phí vào hợp đồng, không chỉ nghe báo miệng. Khi xem phòng, hãy chụp đồng hồ điện riêng và chỉ số ban đầu; hỏi rõ cách chia tiền nước, phí xe, rác, internet, máy giặt và giờ giấc.\n\nTrong bộ chấm điểm hiện tại, giá điện trên 4.500 đồng/kWh được đánh dấu cần làm rõ. Đây là ngưỡng sàng lọc của công cụ, không thay thế quy định pháp luật tại từng thời điểm.',
      action: { label: 'Kiểm tra chi phí một tin', page: 'kiem-tra' },
    };
  }
  if (/(pccc|chay|thoat hiem|binh chua chay|an toan)/.test(q)) {
    return {
      text: 'Khi khảo sát PCCC, đừng chỉ hỏi “có an toàn không”. Hãy tự kiểm tra:\n\n• Lối thoát có bị khóa hoặc chắn bởi xe, đồ đạc không.\n• Có bình chữa cháy còn hạn và đặt ở vị trí dễ lấy không.\n• Cầu dao điện có tách riêng từng phòng không.\n• Cửa sổ, ban công hoặc lối thoát thứ hai có sử dụng được không.\n• Dây điện, ổ cắm, khu nấu ăn có dấu hiệu quá tải không.\n\nNếu nhà chỉ có một lối ra hẹp và bị khóa ban đêm, bạn nên cân nhắc nơi khác.',
      action: { label: 'Mở checklist khảo sát', page: 'checklist' },
    };
  }
  if (/(cccd|chu nha|chinh chu|giay to|uy quyen)/.test(q)) {
    return {
      text: 'Để xác minh người cho thuê, hãy đối chiếu CCCD với người trực tiếp ký hợp đồng và giấy tờ thể hiện quyền cho thuê. Nếu người ký không phải chủ sở hữu, cần có giấy ủy quyền hoặc căn cứ quản lý hợp lệ.\n\nKhông gửi ảnh CCCD đầy đủ của bạn cho người lạ trước khi xem phòng. Nếu cần cung cấp bản sao, có thể ghi rõ mục đích sử dụng và ngày tháng trên bản sao.',
      action: { label: 'Tra cứu danh bạ xác minh', page: 'danh-ba' },
    };
  }
  if (/(bao cao|phan anh|bi lua|mat tien|khieu nai)/.test(q)) {
    return {
      text: 'Nếu nghi đã bị lừa, hãy làm ngay theo thứ tự:\n\n1. Không xóa tin nhắn; chụp toàn bộ tin đăng, tài khoản, số điện thoại.\n2. Lưu biên lai, số tài khoản, thời gian và nội dung chuyển tiền.\n3. Liên hệ ngân hàng để được hướng dẫn tra soát.\n4. Trình báo cơ quan công an phù hợp, mang theo toàn bộ bằng chứng.\n5. Gửi báo cáo ẩn danh vào danh bạ ToMs để cảnh báo cộng đồng.\n\nHệ thống chỉ gắn cảnh báo chính thức sau bước kiểm tra, tránh kết luận sai cho chủ trọ thật.',
      action: { label: 'Gửi báo cáo cộng đồng', page: 'danh-ba' },
    };
  }
  if (/(khao sat|so lieu|74|29|86|52|nghien cuu)/.test(q)) {
    return {
      text: 'Dữ liệu Phase 1 trong hồ sơ EPICS gồm 42 phản hồi:\n\n• 31/42 (74%) từng gặp hoặc nghi ngờ tin phòng trọ “ảo”.\n• 12/42 (29%) đã mất tiền cọc.\n• 36/42 (86%) tìm trọ chủ yếu qua Facebook/Zalo.\n• 29/42 (69%) nói chưa có cách kiểm tra rõ ràng.\n• 30/42 (71%) đánh giá việc kiểm chứng ở mức khó 4–5/5.\n• 22/42 (52%) thấy Bot Zalo thuận tiện nhất.\n\nDữ liệu được dùng để xác định vấn đề và chọn hướng giải pháp, không đại diện cho toàn bộ sinh viên Việt Nam.',
      action: { label: 'Xem hồ sơ và biểu đồ', page: 'du-an' },
    };
  }
  if (/(epics|toms|du an|vu dinh toan|pham gia thien|lhu)/.test(q)) {
    return {
      text: '“Trọ Minh Bạch” là dự án EPICS 2026 của Nhóm ToMs, Khoa Công nghệ Thông tin — Đại học Lạc Hồng.\n\nThành viên gồm Vũ Đình Toàn và Phạm Gia Thiên. Dự án đi qua ba giai đoạn: tìm nguyên nhân gốc; định nghĩa yêu cầu và tiêu chí; tạo prototype rồi thử với người dùng. Kết quả thử nghiệm ghi nhận 9/10 tin ảo được gắn mức Trung bình hoặc Cao và 5/6 người hoàn thành kiểm tra trong dưới 2 phút.',
      action: { label: 'Xem toàn bộ hồ sơ EPICS', page: 'du-an' },
    };
  }
  if (/(gia|bao nhieu|re|khu vuc|buu long|thu duc|binh thanh)/.test(q)) {
    return {
      text: 'Giá thấp chưa đủ để kết luận lừa đảo, nhưng là tín hiệu cần đối chiếu. Bộ dữ liệu mẫu đang dùng các mốc tham khảo: Bửu Long 2,5 triệu; Quang Vinh 2,3 triệu; Tam Hiệp 2,4 triệu; Hiệp Hòa 2,2 triệu; Làng ĐH Thủ Đức 2,1 triệu; Bình Thạnh 3,6 triệu/tháng.\n\nNếu giá tin đăng thấp hơn khoảng 35% so với mốc khu vực, hệ thống trừ 20 điểm và yêu cầu xác minh kỹ. Mốc này phục vụ demo học thuật, giá thực tế có thể thay đổi theo diện tích và tiện nghi.',
      action: { label: 'So sánh giá tin đăng', page: 'kiem-tra' },
    };
  }
  return {
    text: 'Tôi có thể tư vấn dựa trên hồ sơ EPICS ToMs về các chủ đề: nhận biết tin trọ ảo, đặt cọc an toàn, hợp đồng, điện nước, PCCC, xác minh chủ nhà, báo cáo lừa đảo, giá khu vực và số liệu khảo sát.\n\nBạn hãy mô tả tình huống cụ thể, ví dụ: “Chủ yêu cầu cọc 1 triệu trước khi xem phòng, tôi nên làm gì?” Tôi sẽ đưa ra các bước xử lý rõ ràng. Lưu ý: tư vấn này hỗ trợ sàng lọc, không thay thế tư vấn pháp lý.',
  };
}

function AdvisoryBot({ setPage }: { setPage: (page: Page) => void }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'bot',
      text: 'Chào bạn, tôi là Trợ lý ToMs. Tôi có thể giải thích dấu hiệu lừa cọc, kiểm tra hợp đồng, PCCC, chi phí và các số liệu trong hồ sơ EPICS 2026.\n\nBạn đang cần tư vấn vấn đề nào?',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);
  const sendQuestion = (value: string) => {
    const clean = value.trim();
    if (!clean || thinking) return;
    setMessages((old) => [...old, { id: Date.now(), role: 'user', text: clean }]);
    setInput('');
    setThinking(true);
    window.setTimeout(() => {
      const answer = getBotAnswer(clean);
      setMessages((old) => [...old, { id: Date.now() + 1, role: 'bot', ...answer }]);
      setThinking(false);
    }, 550);
  };
  return (
    <>
      {open && (
        <aside className="fixed bottom-24 right-4 z-[65] flex h-[min(680px,calc(100vh-120px))] w-[calc(100vw-32px)] max-w-[420px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_25px_80px_rgba(15,23,42,.28)] dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center gap-3 bg-[#073b37] p-4 text-white">
            <span className="relative grid size-11 shrink-0 place-items-center rounded-2xl bg-[#74ddc2] text-[#073b37]">
              <Bot size={23} />
              <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-[#073b37] bg-emerald-400" />
            </span>
            <div className="min-w-0 flex-1"><strong className="block text-sm">Trợ lý tư vấn ToMs</strong><span className="text-xs text-white/60">Kiến thức từ hồ sơ EPICS 2026</span></div>
            <button onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20" aria-label="Đóng trợ lý"><X size={18} /></button>
          </div>
          <div className="border-b border-slate-100 bg-amber-50 px-4 py-2.5 text-[10px] leading-4 text-amber-800 dark:border-slate-800 dark:bg-amber-950/30 dark:text-amber-300">
            Không cung cấp OTP, mật khẩu, số tài khoản hoặc ảnh giấy tờ cá nhân trong cuộc trò chuyện.
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4 dark:bg-slate-950/60">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] ${message.role === 'user' ? 'rounded-2xl rounded-br-md bg-[#08766b] p-3.5 text-sm leading-6 text-white' : ''}`}>
                  {message.role === 'bot' && <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#08766b] dark:text-emerald-400"><Bot size={12} /> Trợ lý ToMs</div>}
                  <div className={message.role === 'bot' ? 'rounded-2xl rounded-bl-md border border-slate-200 bg-white p-3.5 text-sm leading-6 text-slate-700 shadow-sm whitespace-pre-line dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200' : 'whitespace-pre-line'}>{message.text}</div>
                  {message.action && <button onClick={() => { setPage(message.action!.page); setOpen(false); }} className="mt-2 flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-extrabold text-[#08766b] transition hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">{message.action.label}<ArrowRight size={13} /></button>}
                </div>
              </div>
            ))}
            {thinking && <div className="flex items-center gap-1.5 text-xs text-slate-400"><span className="size-1.5 animate-bounce rounded-full bg-emerald-500" /><span className="size-1.5 animate-bounce rounded-full bg-emerald-500 [animation-delay:.12s]" /><span className="size-1.5 animate-bounce rounded-full bg-emerald-500 [animation-delay:.24s]" /><span className="ml-1">Đang đối chiếu hồ sơ...</span></div>}
            <div ref={endRef} />
          </div>
          {messages.length < 3 && <div className="flex gap-2 overflow-x-auto border-t border-slate-100 px-3 py-2.5 dark:border-slate-800">
            {chatSuggestions.map((suggestion) => <button key={suggestion} onClick={() => sendQuestion(suggestion)} className="min-w-max rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-600 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">{suggestion}</button>)}
          </div>}
          <form onSubmit={(e) => { e.preventDefault(); sendQuestion(input); }} className="flex gap-2 border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <input value={input} onChange={(e) => setInput(e.target.value)} className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800" placeholder="Nhập tình huống cần tư vấn..." />
            <button type="submit" disabled={!input.trim() || thinking} className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#08766b] text-white transition hover:bg-[#065f58] disabled:opacity-40" aria-label="Gửi câu hỏi"><Send size={18} /></button>
          </form>
        </aside>
      )}
      <button onClick={() => setOpen(!open)} className="fixed bottom-5 right-5 z-[60] flex items-center gap-2.5 rounded-full bg-[#08766b] px-4 py-3.5 font-extrabold text-white shadow-[0_12px_35px_rgba(8,118,107,.35)] transition hover:-translate-y-1 hover:bg-[#065f58]" aria-label="Mở trợ lý tư vấn">
        {open ? <X size={20} /> : <Bot size={21} />}
        <span className="text-sm">{open ? 'Đóng tư vấn' : 'Hỏi trợ lý ToMs'}</span>
        {!open && <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-white bg-red-500" />}
      </button>
    </>
  );
}

export default function App() {
  const [page, setPageState] = useState<Page>('kiem-tra');
  const [dark, setDark] = useState(() => localStorage.getItem('tmb-theme') === 'dark');
  const [toast, setToast] = useState('');
  const setPage = (p: Page) => { setPageState(p); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('tmb-theme', dark ? 'dark' : 'light'); }, [dark]);
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 3200); };
  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header page={page} setPage={setPage} dark={dark} setDark={setDark} />
      {page === 'kiem-tra' && <CheckerPage notify={notify} />}
      {page === 'danh-ba' && <DirectoryPage notify={notify} />}
      {page === 'checklist' && <ChecklistPage notify={notify} />}
      {page === 'du-an' && <ProjectPage />}
      <Footer setPage={setPage} />
      <AdvisoryBot setPage={setPage} />
      {toast && <Toast message={toast} />}
    </div>
  );
}

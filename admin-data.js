/* ============================================================
   CINEFILM — Admin data extension
   Runs after data.js — extends window.CINE with:
   staff, customers, allBookings, revenue, occupancy
   ============================================================ */
(function () {
  const C = window.CINE;

  // ── Staff (nhân viên) ─────────────────────────────────────
  C.staff = [
    { id:"st1", name:"Trần Thị Lan", email:"lan.tran@cinefilm.vn", phone:"0912 345 678", role:"staff", position:"Nhân viên bán vé", cinemaId:"c1", hireDate:"2024-03-15", avatar:"#38d39f", status:"active", salary:8500000 },
    { id:"st2", name:"Lê Văn Bình", email:"binh.le@cinefilm.vn", phone:"0923 456 789", role:"staff", position:"Nhân viên soát vé", cinemaId:"c1", hireDate:"2023-11-20", avatar:"#6ea8ff", status:"active", salary:8000000 },
    { id:"st3", name:"Phạm Thị Hoa", email:"hoa.pham@cinefilm.vn", phone:"0934 567 890", role:"manager", position:"Quản lý rạp", cinemaId:"c2", hireDate:"2022-06-01", avatar:"#a78bfa", status:"active", salary:18000000 },
    { id:"st4", name:"Nguyễn Minh Tuấn", email:"tuan.nguyen@cinefilm.vn", phone:"0945 678 901", role:"staff", position:"Nhân viên bán vé", cinemaId:"c3", hireDate:"2025-01-10", avatar:"#f59e42", status:"active", salary:8500000 },
    { id:"st5", name:"Đỗ Thị Mai", email:"mai.do@cinefilm.vn", phone:"0956 789 012", role:"staff", position:"Nhân viên phục vụ", cinemaId:"c2", hireDate:"2024-09-05", avatar:"#f87171", status:"inactive", salary:7500000 },
    { id:"st6", name:"Vũ Hoàng Long", email:"long.vu@cinefilm.vn", phone:"0967 890 123", role:"staff", position:"Kỹ thuật viên chiếu phim", cinemaId:"c1", hireDate:"2023-04-18", avatar:"#60c0f0", status:"active", salary:11000000 },
    { id:"st7", name:"Bùi Thị Yến", email:"yen.bui@cinefilm.vn", phone:"0978 901 234", role:"manager", position:"Quản lý rạp", cinemaId:"c4", hireDate:"2021-09-01", avatar:"#fbbf24", status:"active", salary:20000000 },
    { id:"st8", name:"Hoàng Văn Đức", email:"duc.hoang@cinefilm.vn", phone:"0989 012 345", role:"admin", position:"Quản trị hệ thống", cinemaId:null, hireDate:"2021-01-05", avatar:"#ff5a5f", status:"active", salary:35000000 },
  ];

  // ── Customers (CRM) ───────────────────────────────────────
  C.customers = [
    { id:"u1",  name:"Nguyễn Văn An",    email:"an.nguyen@email.com",     phone:"0901 234 567", avatar:"#f6c445", joined:"2024-01-15", totalBookings:12, totalSpent:1800000,  points:280, tier:"Silver", lastVisit:"2026-05-30" },
    { id:"u2",  name:"Trần Thị Bích",    email:"bich.tran@email.com",     phone:"0902 345 678", avatar:"#6D28D9", joined:"2023-08-20", totalBookings:28, totalSpent:4200000,  points:620, tier:"Gold",   lastVisit:"2026-06-01" },
    { id:"u3",  name:"Lê Hoàng Nam",     email:"nam.le@email.com",        phone:"0903 456 789", avatar:"#C2410C", joined:"2024-06-10", totalBookings:7,  totalSpent:945000,   points:140, tier:"Bronze", lastVisit:"2026-05-18" },
    { id:"u4",  name:"Phạm Ngọc Hà",    email:"ha.pham@email.com",       phone:"0904 567 890", avatar:"#0D9488", joined:"2025-02-28", totalBookings:3,  totalSpent:375000,   points:60,  tier:"Bronze", lastVisit:"2026-05-25" },
    { id:"u5",  name:"Vũ Minh Châu",    email:"chau.vu@email.com",       phone:"0905 678 901", avatar:"#9D3A8C", joined:"2023-03-14", totalBookings:45, totalSpent:7200000,  points:1050, tier:"Platinum", lastVisit:"2026-06-02" },
    { id:"u6",  name:"Đặng Quốc Bảo",   email:"bao.dang@email.com",      phone:"0906 789 012", avatar:"#3B5BA9", joined:"2024-11-01", totalBookings:9,  totalSpent:1350000,  points:210, tier:"Silver", lastVisit:"2026-05-29" },
    { id:"u7",  name:"Hồ Thanh Tuyền",  email:"tuyen.ho@email.com",      phone:"0907 890 123", avatar:"#7F1D1D", joined:"2025-05-15", totalBookings:2,  totalSpent:220000,   points:30,  tier:"Bronze", lastVisit:"2026-05-22" },
    { id:"u8",  name:"Ngô Thị Diệu",    email:"dieu.ngo@email.com",      phone:"0908 901 234", avatar:"#065F46", joined:"2023-12-20", totalBookings:19, totalSpent:2945000,  points:440, tier:"Gold",   lastVisit:"2026-06-01" },
    { id:"u9",  name:"Đinh Công Toàn",  email:"toan.dinh@email.com",     phone:"0909 012 345", avatar:"#1a3a6a", joined:"2024-07-08", totalBookings:11, totalSpent:1540000,  points:230, tier:"Silver", lastVisit:"2026-05-27" },
    { id:"u10", name:"Lương Thị Phương", email:"phuong.luong@email.com", phone:"0910 123 456", avatar:"#6b2fa0", joined:"2022-10-30", totalBookings:62, totalSpent:9800000,  points:1840, tier:"Platinum", lastVisit:"2026-06-03" },
    { id:"u11", name:"Tạ Văn Hùng",     email:"hung.ta@email.com",       phone:"0911 234 567", avatar:"#b45309", joined:"2025-03-22", totalBookings:4,  totalSpent:480000,   points:80,  tier:"Bronze", lastVisit:"2026-05-15" },
    { id:"u12", name:"Cao Thị Linh",    email:"linh.cao@email.com",      phone:"0912 345 678", avatar:"#047857", joined:"2024-04-04", totalBookings:16, totalSpent:2320000,  points:360, tier:"Silver", lastVisit:"2026-06-02" },
  ];

  // ── All-time bookings (lịch sử đặt vé) ───────────────────
  const STATUSES = ["confirmed","confirmed","confirmed","confirmed","cancelled","refunded"];
  function rnd(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }
  function fmtDate(d){ return d.toISOString().slice(0,10); }
  const movieIds = C.movies.filter(m=>m.status==="now").map(m=>m.id);
  const cinemaIds = C.cinemas.map(c=>c.id);
  const times = ["09:15","11:40","14:20","17:00","19:30","21:50"];
  const base = new Date("2026-06-03");
  const allBookings = [];
  let bid = 1;
  // generate 60 past bookings across last 30 days
  for(let day=30; day>=0; day--){
    const d = new Date(base); d.setDate(base.getDate()-day);
    const count = rnd(1,4);
    for(let k=0;k<count;k++){
      const mid = movieIds[rnd(0,movieIds.length-1)];
      const cid = cinemaIds[rnd(0,cinemaIds.length-1)];
      const uid = "u"+(rnd(1,12));
      const seatCount = rnd(1,4);
      const seatType = rnd(0,3)===0 ? "vip" : "regular";
      const price = seatType==="vip" ? 110000 : 75000;
      const code = String.fromCharCode(65+rnd(0,7))+String.fromCharCode(65+rnd(0,7))+rnd(1000,9999);
      allBookings.push({
        id:"b"+bid++,
        code,
        movieId: mid,
        cinemaId: cid,
        userId: uid,
        date: fmtDate(d),
        time: times[rnd(0,times.length-1)],
        format: "2D",
        seatCount,
        seatType,
        total: seatCount * price,
        status: STATUSES[rnd(0,STATUSES.length-1)],
        createdAt: d.toISOString(),
        method: ["momo","vnpay","atm","visa"][rnd(0,3)],
      });
    }
  }
  C.allBookings = allBookings;

  // ── Revenue data (doanh thu) ──────────────────────────────
  // Daily revenue last 30 days
  function seed(n){ let h=n*2654435761>>>0; return (h^(h>>16))/0xFFFFFFFF; }
  C.revenueDaily = Array.from({length:30},(_, i)=>{
    const d = new Date(base); d.setDate(base.getDate()-(29-i));
    const isWeekend = d.getDay()===0||d.getDay()===6;
    const base_rev = isWeekend ? 85000000 : 52000000;
    const val = Math.round(base_rev*(0.7+seed(i)*0.8));
    return { date:fmtDate(d), label: d.getDate()+"/"+( d.getMonth()+1), revenue:val, tickets:Math.round(val/87000) };
  });

  // Monthly revenue last 12 months
  const monthNames = ["T1","T2","T3","T4","T5","T6","T7","T8","T9","T10","T11","T12"];
  C.revenueMonthly = Array.from({length:12},(_, i)=>{
    const month = (new Date().getMonth()-11+i+12)%12;
    const val = Math.round((1200000000+seed(i+100)*800000000)*(0.8+seed(i)*0.4));
    return { label: monthNames[month], revenue:val, tickets:Math.round(val/87000) };
  });

  // ── Occupancy by cinema ───────────────────────────────────
  C.occupancy = {
    c1: { name:"Nguyễn Trãi", rate:0.74 },
    c2: { name:"Hai Bà Trưng", rate:0.61 },
    c3: { name:"Landmark 81", rate:0.82 },
    c4: { name:"Hà Nội Center", rate:0.55 },
  };

  // ── Top movies (by tickets sold) ─────────────────────────
  C.topMovies = C.movies.filter(m=>m.status==="now").map((m,i)=>({
    movieId:m.id, title:m.title, tickets:Math.round(800+seed(i)*1200), revenue:Math.round((800+seed(i)*1200)*87000),
  })).sort((a,b)=>b.tickets-a.tickets).slice(0,6);

  // ── Helper extensions ─────────────────────────────────────
  C.customerById = id => C.customers.find(c=>c.id===id);
  C.staffById = id => C.staff.find(s=>s.id===id);
  C.bookingsByMovie = mid => C.allBookings.filter(b=>b.movieId===mid);
  C.bookingsByCustomer = uid => C.allBookings.filter(b=>b.userId===uid);
  C.totalRevenue = () => C.allBookings.filter(b=>b.status==="confirmed").reduce((s,b)=>s+b.total,0);
  C.todayBookings = () => {
    const today = new Date().toISOString().slice(0,10);
    return C.allBookings.filter(b=>b.date===today||b.date===C.dates[0].key);
  };
  C.formatCompact = n => n>=1000000000 ? (n/1000000000).toFixed(1)+"B" : n>=1000000 ? (n/1000000).toFixed(0)+"M" : n>=1000 ? (n/1000).toFixed(0)+"K" : n;
})();

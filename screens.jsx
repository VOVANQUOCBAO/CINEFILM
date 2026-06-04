/* ============================================================
   CINEFILM — Screens: Home (Browse) · Movie Detail · Reviews
   ============================================================ */
const CINE = window.CINE;
const { useState, useEffect, useRef, useMemo } = React;

/* ---------------- Movie card ---------------- */
function MovieCard({ movie, onOpen }) {
  const avg = CINE.avgScore(movie.id);
  return (
    <div className="mcard" onClick={() => onOpen(movie)}>
      <div className="poster-outer">
        <Poster movie={movie} titleSize={22} />
        <div className="mcard-play">
          <span className="play-btn">
            <Icon name="play" size={22} color="#211803" />
          </span>
        </div>
      </div>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <AgeBadge age={movie.age} />
          {movie.score > 0 && (
            <span className="badge badge-score">
              <Icon name="star" size={12} color="var(--gold)" fill="var(--gold)" stroke={0} /> {movie.score.toFixed(1)}
            </span>
          )}
          {movie.formats.includes("IMAX") && <span className="badge badge-format">IMAX</span>}
          <span className="badge" style={{ background: "var(--surface-2)", color: "var(--muted)", border: "1px solid var(--line)" }}>{movie.duration}'</span>
        </div>
        <div className="mcard-title">{movie.title}</div>
      </div>
    </div>
  );
}

/* ---------------- Hero carousel ---------------- */
function Hero({ movies, onOpen, onBook }) {
  const [i, setI] = useState(0);
  const [trailerMovie, setTrailerMovie] = useState(null);
  const feat = movies.slice(0, 4);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % feat.length), 5500);
    return () => clearInterval(t);
  }, [feat.length]);
  const m = feat[i];
  const [from, to] = m.theme;
  return (
    <section className="hero">
      <div className="hero-bg" key={m.id}>
        {m.poster ? (
          <>
            <img
              src={m.poster}
              alt=""
              style={{
                position: "absolute", inset: 0, width: "100%", height: "100%",
                objectFit: "cover", objectPosition: "center 20%",
                filter: "brightness(0.55) saturate(1.2)",
                transform: "scale(1.04)", zIndex: 0,
              }}
            />
            <div style={{
              position: "absolute", inset: 0, zIndex: 1,
              background: "linear-gradient(0deg, var(--bg) 4%, rgba(14,16,21,0.35) 55%, rgba(14,16,21,0.65)), linear-gradient(90deg, var(--bg) 2%, transparent 55%)",
            }} />
          </>
        ) : (
          <div style={{
            position: "absolute", inset: 0,
            background: `radial-gradient(80% 120% at 78% 20%, ${to}88, transparent 60%), linear-gradient(120deg, ${from}, ${to}55)`,
          }} />
        )}
      </div>
      <div className="wrap" style={{ width: "100%" }}>
        <div className="hero-inner fade-up" key={"c" + m.id}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <span className="chip active" style={{ background: m.accent, borderColor: m.accent, color: "#1a1404" }}>
              <Icon name="sparkle" size={14} color="#1a1404" /> Phim nổi bật
            </span>
            {m.status === "coming" && <span className="chip">Khởi chiếu {m.release.slice(8, 10)}/{m.release.slice(5, 7)}</span>}
          </div>
          <h1 className="hero-title">{m.title}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14, flexWrap: "wrap" }}>
            <AgeBadge age={m.age} />
            {m.score > 0 && <span className="badge badge-score"><Icon name="star" size={12} color="var(--gold)" fill="var(--gold)" stroke={0} /> {m.score.toFixed(1)}</span>}
            <span className="muted" style={{ fontSize: 13.5 }}>{m.genres.join(" · ")} · {m.duration} phút</span>
          </div>
          <p className="muted" style={{ fontSize: 15.5, maxWidth: 540, marginBottom: 22 }}>{m.synopsis}</p>
          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn btn-gold btn-lg" onClick={() => onBook(m)}>
              <Icon name="ticket" size={18} color="#211803" /> Đặt vé ngay
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => onOpen(m)}>
              <Icon name="info" size={18} /> Chi tiết
            </button>
            {m.trailer && (
              <button className="btn btn-ghost btn-lg" onClick={() => setTrailerMovie(m)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                Trailer
              </button>
            )}
          </div>
          {trailerMovie && <TrailerModal movie={trailerMovie} onClose={() => setTrailerMovie(null)} />}</div>
      </div>
      <div className="wrap" style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", bottom: 0 }}>
        <div className="hero-dots">
          {feat.map((_, k) => (
            <span key={k} className={"hero-dot " + (k === i ? "on" : "")} onClick={() => setI(k)} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Home / Browse ---------------- */
function HomeScreen({ onOpen, onBook }) {
  const [tab, setTab] = useState("now");

  return (
    <div>
      <Hero movies={CINE.movies.filter((m) => m.status === "now")} onOpen={onOpen} onBook={onBook} />

      <div className="wrap section">
        <div className="section-head">
          <h2 className="section-title"><span className="bar" />{tab === "now" ? "Phim đang chiếu" : "Phim sắp chiếu"}</h2>
          <div className="tabs">
            <button className={"tab " + (tab === "now" ? "on" : "")} onClick={() => setTab("now")}>Đang chiếu</button>
            <button className={"tab " + (tab === "coming" ? "on" : "")} onClick={() => setTab("coming")}>Sắp chiếu</button>
          </div>
        </div>

        <div className="grid-movies">
          {CINE.movies.filter((m) => m.status === tab).map((m) => (
            <MovieCard key={m.id} movie={m} onOpen={onOpen} />
          ))}
        </div>
      </div>

      {/* promo strip */}
      <div className="wrap" style={{ marginBottom: 20 }}>
        <div className="card" style={{ padding: "28px 34px", display: "flex", alignItems: "center", gap: 24, background: "linear-gradient(110deg, var(--surface), rgba(246,196,69,0.08))", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <h3 style={{ fontSize: 24, textTransform: "uppercase", marginBottom: 6 }}>Thành viên CINEFILM — Tích điểm đổi vé</h3>
            <p className="muted" style={{ margin: 0 }}>Đặt vé online tích luỹ điểm, đổi bắp nước & vé xem phim miễn phí. Ưu đãi thứ 4 vui vẻ giảm 30%.</p>
          </div>
          <button className="btn btn-outline btn-lg"><Icon name="heart" size={18} /> Tìm hiểu thêm</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Showtime selector block ---------------- */
function ShowtimePicker({ movie, onPick }) {
  const [date, setDate] = useState(CINE.dates[0].key);
  const sts = CINE.showtimes.filter((s) => s.movieId === movie.id && s.date === date);
  const byCinema = {};
  sts.forEach((s) => {
    (byCinema[s.cinemaId] = byCinema[s.cinemaId] || []).push(s);
  });
  const cinemaIds = Object.keys(byCinema);

  return (
    <div>
      <div className="date-strip" style={{ marginBottom: 26 }}>
        {CINE.dates.map((d) => (
          <div key={d.key} className={"date-pill " + (date === d.key ? "on" : "")} onClick={() => setDate(d.key)}>
            <div className="wd">{d.wd}</div>
            <div className="dd">{d.dd}</div>
            <div className="wd">/{d.mm}</div>
          </div>
        ))}
      </div>

      {movie.status === "coming" ? (
        <div className="empty" style={{ padding: 40 }}>
          <Icon name="clock" size={28} color="var(--muted-2)" />
          <p style={{ marginTop: 10 }}>Phim sắp khởi chiếu ngày {movie.release.slice(8, 10)}/{movie.release.slice(5, 7)}. Lịch chiếu sẽ sớm cập nhật.</p>
        </div>
      ) : cinemaIds.length === 0 ? (
        <div className="empty">Không có suất chiếu cho ngày này.</div>
      ) : (
        cinemaIds.map((cid) => {
          const c = CINE.cinemaById(cid);
          if (!c) return null;
          return (
            <div key={cid} style={{ marginBottom: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 12 }}>
                <Icon name="location" size={17} color="var(--gold)" />
                <div>
                  <div style={{ fontWeight: 600 }}>{c.name}</div>
                  <div className="muted" style={{ fontSize: 12.5 }}>{c.address}</div>
                </div>
              </div>
              <div className="st-grid">
                {byCinema[cid].map((s) => (
                  <div key={s.id} className="st-pill" onClick={() => onPick(s)}>
                    <div className="t">{s.time}</div>
                    <div className="p">{s.format} · {F(s.price.regular)}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

/* ---------------- Reviews block ---------------- */
function ReviewsBlock({ movie, reviews, canReview, onAddReview, push }) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const avg = CINE.avgScore(movie.id) || movie.score;
  const list = reviews.filter((r) => r.movieId === movie.id);

  const submit = () => {
    if (!rating) return push("Vui lòng chọn số sao đánh giá.", "warn");
    onAddReview({ movieId: movie.id, rating, text: text.trim() || "(Không có nhận xét)" });
    setOpen(false);
    setRating(0);
    setText("");
    push("Cảm ơn bạn đã đánh giá phim!");
  };

  return (
    <div className="section" style={{ paddingTop: 30 }}>
      <div className="section-head">
        <h2 className="section-title" style={{ fontSize: 24 }}><span className="bar" />Đánh giá & Bình luận</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ textAlign: "right" }}>
            <span style={{ fontFamily: "var(--ff-head)", fontSize: 28, color: "var(--gold)" }}>{avg ? avg.toFixed(1) : "—"}</span>
            <span className="muted" style={{ fontSize: 13 }}> /5 · {list.length} đánh giá</span>
          </div>
        </div>
      </div>

      {canReview ? (
        <button className="btn btn-gold" onClick={() => setOpen(true)} style={{ marginBottom: 8 }}>
          <Icon name="star" size={16} color="#211803" fill="#211803" stroke={0} /> Viết đánh giá
        </button>
      ) : (
        <div className="chip" style={{ marginBottom: 8 }}>
          <Icon name="info" size={14} /> Chỉ khách đã đặt vé phim này mới có thể đánh giá
        </div>
      )}

      <div style={{ marginTop: 16 }}>
        {list.length === 0 && <div className="empty" style={{ padding: 36 }}>Chưa có đánh giá nào. Hãy là người đầu tiên!</div>}
        {list.map((r) => (
          <div className="review" key={r.id}>
            <div className="rev-avatar" style={{ background: r.avatar }}>{r.user[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <b style={{ fontSize: 14.5 }}>{r.user}</b>
                {r.verified && (
                  <span className="badge" style={{ background: "var(--mint-soft)", color: "var(--mint)" }}>
                    <Icon name="checkCircle" size={12} color="var(--mint)" /> Đã xem phim
                  </span>
                )}
                <span className="muted-2" style={{ fontSize: 12, marginLeft: "auto" }}>{r.date.split("-").reverse().join("/")}</span>
              </div>
              <Stars value={r.rating} size={14} />
              <p style={{ margin: "6px 0 0", fontSize: 14.5 }}>{r.text}</p>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <Modal onClose={() => setOpen(false)}>
          <div style={{ padding: 26 }}>
            <h3 style={{ fontSize: 22, textTransform: "uppercase", marginBottom: 4 }}>Đánh giá phim</h3>
            <p className="muted" style={{ marginTop: 0 }}>{movie.title}</p>
            <div className="star-input" style={{ display: "flex", gap: 6, margin: "18px 0" }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(0)} onClick={() => setRating(i)}>
                  <Icon name="star" size={34} color={i <= (hover || rating) ? "var(--gold)" : "#3a3e49"} fill={i <= (hover || rating) ? "var(--gold)" : "none"} stroke={1.5} />
                </span>
              ))}
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Chia sẻ cảm nhận của bạn về bộ phim..."
              style={{ width: "100%", minHeight: 110, background: "var(--bg)", border: "1px solid var(--line-2)", borderRadius: 12, color: "var(--text)", padding: 14, fontFamily: "inherit", fontSize: 14.5, resize: "vertical" }}
            />
            <div style={{ display: "flex", gap: 10, marginTop: 18, justifyContent: "flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setOpen(false)}>Huỷ</button>
              <button className="btn btn-gold" onClick={submit}>Gửi đánh giá</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- Trailer Modal ---------------- */
function TrailerModal({ movie, onClose }) {
  return (
    <Modal onClose={onClose}>
      <div style={{ background: "#000", borderRadius: "var(--r-lg)", overflow: "hidden", minWidth: "min(720px, 90vw)" }}>
        <div style={{ padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--surface)" }}>
          <span style={{ fontFamily: "var(--ff-head)", fontSize: 15, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--gold)" }}>
            ▶ Trailer — {movie.title}
          </span>
          <button onClick={onClose} className="btn btn-ghost btn-sm" style={{ padding: "6px 12px" }}>
            <Icon name="x" size={15} /> Đóng
          </button>
        </div>
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, background: "#000" }}>
          <iframe
            src={`https://www.youtube.com/embed/${movie.trailer}?autoplay=1&rel=0&modestbranding=1`}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen={true}
            title={`Trailer — ${movie.title}`}
          />
        </div>
      </div>
    </Modal>
  );
}

/* ---------------- Movie Detail ---------------- */
function DetailScreen({ movie, reviews, canReview, onAddReview, onPickShowtime, onBack, push }) {
  const [from, to] = movie.theme;
  const showRef = useRef(null);
  const [trailerOpen, setTrailerOpen] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, [movie.id]);

  return (
    <div className="fade-up">
      <div className="detail-hero">
        {movie.poster ? (
          <>
            <img src={movie.poster} alt="" style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "center 15%",
              filter: "blur(32px) brightness(0.45) saturate(1.3)",
              transform: "scale(1.12)", zIndex: 0,
            }} />
            <div style={{
              position: "absolute", inset: 0, zIndex: 1,
              background: "linear-gradient(0deg, var(--bg) 0%, rgba(14,16,21,0.72) 100%)",
            }} />
          </>
        ) : (
          <div className="detail-hero-bg" style={{ background: `linear-gradient(120deg, ${from}, ${to})` }} />
        )}
        <div className="wrap">
          <button className="chip" onClick={onBack} style={{ marginBottom: 20 }}>
            <Icon name="chevronL" size={15} /> Quay lại
          </button>
          <div className="detail-grid">
            <div>
              <Poster movie={movie} titleSize={26} />
              <button className="btn btn-gold btn-lg" style={{ width: "100%", marginTop: 16 }} onClick={() => { if (showRef.current) window.scrollTo({ top: showRef.current.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" }); }}>
                <Icon name="ticket" size={18} color="#211803" /> Đặt vé
              </button>
              {movie.trailer && (
                <button className="btn btn-ghost btn-lg" style={{ width: "100%", marginTop: 10 }} onClick={() => setTrailerOpen(true)}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}><path d="M8 5v14l11-7z"/></svg>
                  Xem Trailer
                </button>
              )}
              {trailerOpen && <TrailerModal movie={movie} onClose={() => setTrailerOpen(false)} />}
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
                <AgeBadge age={movie.age} />
                {movie.formats.map((f) => <span key={f} className="badge badge-format">{f}</span>)}
                {movie.score > 0 && <span className="badge badge-score"><Icon name="star" size={12} color="var(--gold)" fill="var(--gold)" stroke={0} /> {movie.score.toFixed(1)}</span>}
              </div>
              <h1 style={{ fontSize: 44, textTransform: "uppercase", lineHeight: 0.95 }}>{movie.title}</h1>
              <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>{movie.titleEn}</p>

              <div className="meta-row">
                <div><div className="k">Thể loại</div><div className="v">{movie.genres.join(", ")}</div></div>
                <div><div className="k">Thời lượng</div><div className="v">{movie.duration} phút</div></div>
                <div><div className="k">Quốc gia</div><div className="v">{movie.country}</div></div>
                <div><div className="k">Khởi chiếu</div><div className="v">{movie.release.split("-").reverse().join("/")}</div></div>
              </div>

              <div style={{ marginBottom: 18 }}>
                <div className="k" style={{ fontSize: 12, color: "var(--muted-2)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>Đạo diễn</div>
                <div className="v" style={{ fontWeight: 600 }}>{movie.director}</div>
                <div className="k" style={{ fontSize: 12, color: "var(--muted-2)", textTransform: "uppercase", letterSpacing: "0.05em", margin: "12px 0 4px" }}>Diễn viên</div>
                <div className="v" style={{ fontWeight: 600 }}>{movie.cast.join(", ")}</div>
              </div>

              <p style={{ fontSize: 15.5, lineHeight: 1.7, maxWidth: 640 }}>{movie.synopsis}</p>

              {/* trailer placeholder */}
              <div style={{ marginTop: 20, position: "relative", borderRadius: 14, overflow: "hidden", aspectRatio: "16/7", maxWidth: 640, background: `linear-gradient(120deg, ${from}, ${to})`, display: "grid", placeItems: "center", cursor: "pointer", border: "1px solid var(--line-2)" }}
                onClick={() => push("Trailer là placeholder trong bản demo.", "warn")}>
                <div style={{ position: "absolute", inset: 0, background: "rgba(8,9,13,.35)" }} />
                <div style={{ position: "relative", textAlign: "center" }}>
                  <span className="play-btn" style={{ width: 64, height: 64, margin: "0 auto" }}><Icon name="play" size={26} color="#211803" /></span>
                  <div style={{ marginTop: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", fontSize: 13 }}>Xem Trailer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* showtimes */}
      <div className="wrap section" ref={showRef}>
        <div className="section-head">
          <h2 className="section-title" style={{ fontSize: 24 }}><span className="bar" />Lịch chiếu</h2>
        </div>
        <ShowtimePicker movie={movie} onPick={onPickShowtime} />

        <ReviewsBlock movie={movie} reviews={reviews} canReview={canReview} onAddReview={onAddReview} push={push} />
      </div>
    </div>
  );
}

Object.assign(window, { HomeScreen, DetailScreen, MovieCard });

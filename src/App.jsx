import React, { useState } from "react";
import "./index.css";

const tracks = [
  { title: "Сияй", artist: "Моя Мишель", time: "3:24", color: "#b84b37" },
  {
    title: "Птичка",
    artist: "HammAli & Navai",
    time: "3:15",
    color: "#664b9d",
  },
  { title: "Комета", artist: "JONY", time: "3:42", color: "#357e9c" },
  { title: "Поезда", artist: "Моя Мишель", time: "3:51", color: "#bd7942" },
  { title: "Зима", artist: "Дайте танк (!)", time: "4:02", color: "#477b91" },
  { title: "Камин", artist: "Элджей", time: "2:56", color: "#9a4267" },
];

const playlists = [
  { name: "Премьера", desc: "Новинки музыки", color: "#9e4238", emoji: "🔥" },
  { name: "Моя волна", desc: "Музыка под тебя", color: "#524a9b", emoji: "🌊" },
  { name: "Топ чарт", desc: "Самые популярные", color: "#bb8039", emoji: "🏆" },
  {
    name: "Для души",
    desc: "Твои любимые треки",
    color: "#397b76",
    emoji: "💜",
  },
];

export default function App() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState([]);
  const [tab, setTab] = useState("Главная");
  const [progress, setProgress] = useState(35);

  const current = tracks[active];

  const filtered = tracks.filter((track) =>
    `${track.title} ${track.artist}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  function playTrack(index) {
    setActive(index);
    setPlaying(true);
  }

  function toggleLike(index) {
    setLiked((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  }

  function nextTrack() {
    setActive((prev) => (prev + 1) % tracks.length);
    setPlaying(true);
  }

  function prevTrack() {
    setActive((prev) => (prev - 1 + tracks.length) % tracks.length);
    setPlaying(true);
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">Я</span>
          <span>Музыка</span>
        </div>

        <div className="nav">
          {[
            ["⌂", "Главная"],
            ["⌕", "Подкасты"],
            ["♫", "Коллекция"],
            ["♥", "Мне нравится"],
          ].map(([icon, name]) => (
            <button
              key={name}
              className={tab === name ? "nav-item selected" : "nav-item"}
              onClick={() => setTab(name)}
            >
              <span>{icon}</span>
              {name}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="premium">
            <div className="premium-icon">✦</div>
            <h3>Плюс</h3>
            <p>Музыка без ограничений</p>
            <button onClick={() => alert("Скоро!")}>Подробнее</button>
          </div>
          <p className="sidebar-footer">Твоя музыка. Твои эмоции.</p>
        </div>
      </aside>

      <main className="main">
        <header className="header">
          <div className="arrows">
            <button onClick={() => setTab("Главная")}>‹</button>
            <button onClick={() => setTab("Коллекция")}>›</button>
          </div>

          <div className="search-box">
            <span>⌕</span>
            <input
              placeholder="Треки, альбомы, исполнители"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && <button onClick={() => setSearch("")}>×</button>}
          </div>

          <button className="profile">A</button>
        </header>

        <div className="content">
          <section className="hero">
            <div className="hero-info">
              <span className="eyebrow">ЯНДЕКС МУЗЫКА</span>
              <h1>
                Музыка
                <br />
                твоего настроения.
              </h1>
              <p>Открой для себя новые треки и любимых исполнителей.</p>
              <button className="hero-button" onClick={() => playTrack(0)}>
                ▶ Слушать музыку
              </button>
            </div>
            <div className="hero-art">
              <div className="art-circle circle-one"></div>
              <div className="art-circle circle-two"></div>
              <div className="art-note">♫</div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <h2>
                {search
                  ? "Результаты поиска"
                  : tab === "Мне нравится"
                    ? "Мне нравится"
                    : tab === "Коллекция"
                      ? "Моя коллекция"
                      : "Тебе понравится"}
              </h2>
              <span>{filtered.length} треков</span>
            </div>

            {tab !== "Мне нравится" && !search && (
              <div className="playlist-grid">
                {playlists.map((playlist) => (
                  <div
                    className="playlist-card"
                    key={playlist.name}
                    style={{ background: playlist.color }}
                    onClick={() => playTrack(0)}
                  >
                    <div className="playlist-emoji">{playlist.emoji}</div>
                    <div>
                      <h3>{playlist.name}</h3>
                      <p>{playlist.desc}</p>
                    </div>
                    <button className="card-play">▶</button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="section tracks-section">
            <div className="section-heading">
              <h2>Популярные треки</h2>
              <span>Слушай сейчас</span>
            </div>

            <div className="track-list">
              {filtered
                .map((track) => ({
                  ...track,
                  originalIndex: tracks.indexOf(track),
                }))
                .filter((track) =>
                  tab === "Мне нравится"
                    ? liked.includes(track.originalIndex)
                    : true,
                )
                .map((track) => (
                  <div
                    className={`track ${
                      active === track.originalIndex ? "active-track" : ""
                    }`}
                    key={track.originalIndex}
                    onClick={() => playTrack(track.originalIndex)}
                  >
                    <div
                      className="track-cover"
                      style={{ background: track.color }}
                    >
                      {active === track.originalIndex && playing ? "♫" : "♪"}
                    </div>

                    <div className="track-info">
                      <strong>{track.title}</strong>
                      <span>{track.artist}</span>
                    </div>

                    <button
                      className="like-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(track.originalIndex);
                      }}
                    >
                      {liked.includes(track.originalIndex) ? "♥" : "♡"}
                    </button>

                    <span className="track-time">{track.time}</span>
                  </div>
                ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="player">
        <div className="player-track">
          <div className="player-cover" style={{ background: current.color }}>
            ♪
          </div>
          <div className="player-info">
            <strong>{current.title}</strong>
            <span>{current.artist}</span>
          </div>
          <button className="like-button" onClick={() => toggleLike(active)}>
            {liked.includes(active) ? "♥" : "♡"}
          </button>
        </div>

        <div className="player-center">
          <div className="player-controls">
            <button onClick={prevTrack}>⏮</button>
            <button
              className="play-button"
              onClick={() => setPlaying(!playing)}
            >
              {playing ? "Ⅱ" : "▶"}
            </button>
            <button onClick={nextTrack}>⏭</button>
          </div>
          <div className="progress-container">
            <span>1:24</span>
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
            />
            <span>{current.time}</span>
          </div>
        </div>

        <div className="player-extra">
          <span>♫</span>
          <span>⌕</span>
          <span>☷</span>
        </div>
      </footer>
    </div>
  );
}

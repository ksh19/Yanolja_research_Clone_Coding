"use client";
import Image from "next/image";
import { useState } from "react";
import "./Header.css";

type SectionType = "research" | "datalab" | "indexes" | "about";

export default function Header() {
  const [lang, setLang] = useState("KR");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<SectionType | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLang(e.target.value);
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  const toggleSection = (section: SectionType) => {
    setOpenSection(prev => (prev === section ? null : section));
  };

  return (
    <header>
      <div className="header-top">
        <a href="/">
          <Image
            className="header-logo"
            src="/asset/logo.svg"
            alt="야놀자 리서치"
            width={260}
            height={32}
            priority
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </a>

        <nav className="header-nav">
          <div className="nav-item"><a href="/#">Research</a></div>
          <div className="nav-item"><a href="/#">Datalab</a></div>
          <div className="nav-item"><a href="/#">Indexes</a></div>
          <div className="nav-item"><a href="/#">About</a></div>

          <div className="header-sub-nav">
            <div className="dropdown-section">
              <a href="/#" >인사이트</a>
              <a href="/#">브리프</a>
              <a href="/#">동향보고서</a>
              <a href="/#">연구보고서</a>
              <a href="/#">구독신청</a>
            </div>
            <div className="dropdown-section">
              <a href="/#">국내 숙박업 실적 지표</a>
              <a href="/#">관광지표 대시보드</a>
              <a href="/#">데이터 다운로드</a>
            </div>
            <div className="dropdown-section">
              <a href="/#">야놀자 매력도 지수</a>
              <a href="/#">야놀자 브랜드자산 지수</a>
            </div>
            <div className="dropdown-section">
              <a href="/#">연구원 소개</a>
              <a href="/#">인사말</a>
              <a href="/#">연구원 소식</a>
              <a href="/#">미디어</a>
              <a href="/#">공지사항</a>
            </div>
          </div>
        </nav>

        <button className={`mobile-menu-btn ${menuOpen ? "open" : ""}`} onClick={toggleMenu}>
          <img src={menuOpen ? "/asset/icon-x.png" : "/asset/icon-hamburger.png"} alt="메뉴"/>
        </button>

        <div className="header-right">
          <select value={lang} onChange={handleChange} className="lang-select">
            <option value="KR">KR</option>
            <option value="EN">EN</option>
          </select>
        </div>
      </div>

      {/* 모바일 메뉴 */}
      <div
        className={`mobile-menu-overlay ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
      />
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <a className="mobile-menu-item" href="/">
          HOME
        </a>
        <div className="mobile-menu-item" onClick={() => toggleSection("research")}>
          Research
        </div>
        {openSection === "research" && (
          <div className="dropdown-section">
            <a href="/#">인사이트</a>
            <a href="/#">브리프</a>
            <a href="/#">동향보고서</a>
            <a href="/#">연구보고서</a>
            <a href="/#">구독신청</a>
          </div>
        )}

        <div className="mobile-menu-item" onClick={() => toggleSection("datalab")}>
          Datalab
        </div>
        {openSection === "datalab" && (
          <div className="dropdown-section">
            <a href="/#">국내 숙박업 실적 지표</a>
            <a href="/#">관광지표 대시보드</a>
            <a href="/#">데이터 다운로드</a>
          </div>
        )}

        <div className="mobile-menu-item" onClick={() => toggleSection("indexes")}>
          Indexes
        </div>
        {openSection === "indexes" && (
          <div className="dropdown-section">
            <a href="/#">야놀자 매력도 지수</a>
            <a href="/#">야놀자 브랜드자산 지수</a>
          </div>
        )}

        <div className="mobile-menu-item" onClick={() => toggleSection("about")}>
          About
        </div>
        {openSection === "about" && (
          <div className="dropdown-section">
            <a href="/#">연구원 소개</a>
            <a href="/#">인사말</a>
            <a href="/#">연구원 소식</a>
            <a href="/#">미디어</a>
            <a href="/#">공지사항</a>
          </div>
        )}

        <select value={lang} onChange={handleChange} className="lang-select">
          <option value="KR">KR</option>
          <option value="EN">EN</option>
        </select>
      </div>
    </header>
  );
}

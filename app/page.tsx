"use client";

import { useRef, useEffect, useState, } from "react";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/scrollbar";
import "swiper/css/pagination";
import "./page.css";

interface RollingItem {
  title: string;
  description: string;
  image: string;
  link: string;
}

interface TabItem {
  kategorie: string;
  title: string;
  date: string;
}

export default function Home() {
  const items: RollingItem[] = [
    { title: "Vol.32 해외여행의 동기와 국내여행 재도약\n방안: 한국인의 여행 심리를 중심으로", description: "· 인사이트", image: "/asset/top_bg/img1.png", link: "#" },
    { title: "Vol.31 프로야구를 활용한 지역관광 활성화 방안", description: "· 인사이트", image: "/asset/top_bg/img2.jpg", link: "#" },
    { title: "Vol.30 야놀자 매력도 지수: 지표의 개발과 활용,\n그리고 의의", description: "· 인사이트", image: "/asset/top_bg/img3.jpg", link: "#" },
    { title: "Vol.29 인구구조와 경제기조로 본 골프산업의\n미래", description: "· 인사이트", image: "/asset/top_bg/img4.png", link: "#" },
    { title: "Vol.28 동북아 항공 네트워크 분석을 통해 본\n지역공항 활성화: 외항사 유치의 가능성과 과제", description: "· 인사이트", image: "/asset/top_bg/img5.jpg", link: "#" },
    { title: "Vol.27 동북아 주요도시 관광상품\n비교분석: 트립어드바이저 데이터 기반 정량분석", description: "· 인사이트", image: "/asset/top_bg/img6.png", link: "#" },
  ];
  const tabItems: TabItem[] = [
    {
      kategorie: 'JTBC',
      title: '[인터뷰] "케데헌 8경 볼래" 외국인 몰렸는데...1인당 씀씀이는 줄었다?',
      date: '2025.11.21'
    },
    {
      kategorie: '조선일보',
      title: '한국 오는 관광객은 인천·김포로 쏠려..."日처럼 지방 공항 활성화해야"',
      date: '2025.11.20'
    },
    {
      kategorie: '한국경제',
      title: '1인당 350만원 썼다..."한국여행 필수 코스"인기 폭발한 곳',
      date: '2025.11.18'
    },
    {
      kategorie: '이데일리',
      title: 'K-의료관광에 \'안경 투어\'까지 인기...균형 발전은 숙제로',
      date: '2025.11.17'
    },
    {
      kategorie: '매일경제',
      title: '"한국의 의료기술 세계적 수준"...외국인 117만명 방문, 이제는 질적 전환이 관건',
      date: '2025.11.17'
    },
    {
      kategorie: '보도자료',
      title: '야놀자리서치, \'감성 기반 한국 관광지 500\' 세미나 개최―데이터기반 관광의 질적 성장도모',
      date: '2025.11.20'
    },
    {
      kategorie: '보도자료',
      title: '해외여행 쏠림, 국내여행 전환의 해법은 \'경험가치\'다',
      date: '2025.11.10'
    },
    {
      kategorie: '보도자료',
      title: '여름 성수기 \'반동\'에도...호텔 호황 VS. 레저 부진',
      date: '2025.10.30'
    },
    {
      kategorie: '보도자료',
      title: '프로야구, 지역관광의 새 동력으로',
      date: '2025.09.30'
    },
    {
      kategorie: '보도자료',
      title: '야놀자리서치, 글로벌 관광도시 성공의 새로운 기준 발표',
      date: '2025.09.30'
    },
  ];

  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [activeTab, setActiveTab] = useState("news");

  const leftPrevRef = useRef<HTMLButtonElement>(null);
  const leftNextRef = useRef<HTMLButtonElement>(null);
  const leftSwiperRef = useRef<any>(null);
  const rightPrevRef = useRef<HTMLButtonElement>(null);
  const rightNextRef = useRef<HTMLButtonElement>(null);
  const rightSwiperRef = useRef<any>(null);
  const mainPrevRef = useRef<HTMLButtonElement>(null);
  const mainNextRef = useRef<HTMLButtonElement>(null);
  const mainSwiperRef = useRef<any>(null);

  const newsItems = tabItems.filter(item => item.kategorie !== '보도자료');
  const pressItems = tabItems.filter(item => item.kategorie === '보도자료');
  const renderItems = activeTab === "news" ? newsItems : pressItems;

  useEffect(() => {
    const fadeElements = document.querySelectorAll(".fade-up");
    let lastScrollY = window.scrollY;

    const observer = new IntersectionObserver(
      (entries) => {
        const currentScrollY = window.scrollY;
        const scrollingDown = currentScrollY > lastScrollY;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            if (!scrollingDown) {
              entry.target.classList.remove("show");
            }
          }
        });

        lastScrollY = currentScrollY;
      },
      { threshold: 0.5 }
    );

    fadeElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!isPlaying) return; 

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying, items.length]);

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };
  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % items.length);
  };
 const handleDragStart = (x: number) => {
    setDragStartX(x);
    setIsDragging(true);
  };
  const handleDragMove = (x: number) => {
    if (dragStartX !== null) {
      setDragOffset(x - dragStartX);
    }
  };
  const handleDragEnd = () => {
    if (!isDragging) return;
    if (dragOffset > 80) prevSlide();
    else if (dragOffset < -80) nextSlide();
    setDragStartX(null);
    setDragOffset(0);
    setIsDragging(false);
  };
  

  return (
    <div className="main">
      <section className="section-a fade-up">
        <div className="container">
          <div className="left">
            <div
              className="rolling-stage"
              onMouseDown={(e) => handleDragStart(e.clientX)}
              onMouseMove={(e) => handleDragMove(e.clientX)}
              onMouseUp={handleDragEnd}
              onMouseLeave={handleDragEnd}
              onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
              onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
              onTouchEnd={handleDragEnd}
              style={{ cursor: isDragging ? "grabbing" : "grab" }}
            >
              {items.map((item, i) => {
                const position = (i - index + items.length) % items.length;
                return (
                   <div key={i} className={`rolling-card pos-${position}`} style={{ backgroundImage: `url(${item.image})` }}>
                    <div className="card-content">
                      <p>{item.description}</p>
                      <h3>{item.title}</h3>
                      <a href={item.link} className="detail-btn">
                        자세히보기
                      </a>
                    </div>
                  </div>
                );
              })}
              <div className="slider-controls">
              <button className="prev-btn" onClick={prevSlide}>
                <img src="/asset/icon_arrow_left.svg" alt="이전"/>
              </button>

              <div className="dots">
                {items.map((_, i) => (
                  <button key={i} className={`dot ${i === index ? "active" : ""}`} onClick={() => setIndex(i)} />
                ))}
              </div>

              <button className="play-btn" onClick={() => setIsPlaying(true)}>
                <img src="/asset/icon_play.svg" alt="재생" />
              </button>
              <button className="pause-btn" onClick={() => setIsPlaying(false)}>
                <img src="/asset/icon_pause.svg" alt="일시정지" />
              </button>

              <button className="next-btn" onClick={nextSlide}>
                <img src="/asset/icon_arrow_right.svg" alt="다음"/>
              </button>
            </div>
            </div>
          </div>

          <div className="right">
            <ul className="atrractive-list">
              <li className="attractive">
                <h6>야놀자 매력도 지수</h6>
                <a href="/#">바로가기 <img src="https://www.yanolja-research.com/images/icon/arrow_right.svg"/></a>
              </li>
              <li className="equity">
                <h6>야놀자 브랜드자산 지수</h6>
                <a href="/#">바로가기 <img src="https://www.yanolja-research.com/images/icon/arrow_right.svg"/></a>
              </li>
              <li className="datalab">
                <h6>데이터랩</h6>
                <a href="/#">바로가기 <img src="https://www.yanolja-research.com/images/icon/arrow_right.svg"/></a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-b fade-up">
        <div className="container b">
          <div className="left">
            <button className="left-swiper-leftBtn" ref={leftPrevRef}>
              <img src="/asset/icon_arrow_left.svg" alt="이전"/>
            </button>
            <button className="right-swiper-leftBtn" ref={leftNextRef}>
              <img src="/asset/icon_arrow_right.svg" alt="다음"/>
            </button>
            <div className="swiper-left-stage">
              <a className="left-stage-header" href="/#">
                <h4>
                  인사이트 / 브리프&nbsp;
                  <img src="/asset/arrow_right.svg" alt="이동"/>
                </h4>
              </a>
              <div className="swiper-left-wrapper">
                <Swiper
                  style={{width:'100%'}}
                  spaceBetween={30}
                  slidesPerView={3.2}
                  breakpoints={{
                    769: {
                      slidesPerView: 3.2, 
                    },
                    0: {
                      slidesPerView: 2.4, 
                      spaceBetween: 30,
                    }
                  }}
                  modules={[Navigation, Scrollbar]} 
                  scrollbar={{
                    el: ".left-swiper-scrollbar",
                    dragSize: window.innerWidth < 768 ? 400 : 600,
                    draggable: true
                  }}
                  onSwiper={(swiper) => {
                    leftSwiperRef.current = swiper;
                    if (leftPrevRef.current && leftNextRef.current) {
                      const navigation = swiper.params.navigation as { prevEl: HTMLElement; nextEl: HTMLElement };
                      navigation.prevEl = leftPrevRef.current;
                      navigation.nextEl = leftNextRef.current;
                      swiper.navigation.destroy();
                      swiper.navigation.init();    
                      swiper.navigation.update();
                    }
                  }}
                >
                  <SwiperSlide className="swiper-left-slide">
                    <a href="/#">
                      <img src="/asset/insight/img1.png"/>
                      <p>인사이트</p>
                      <h5>Vol.32 해외여행의 동기와<br />국내여행 재도약 방안: 한국인의 여행 심리를 중심으로</h5>
                      <small>2025.10.22</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="swiper-left-slide">
                    <a href="/#">
                      <img src="/asset/insight/img2.jpg"/>
                      <p>인사이트</p>
                      <h5>Vol.31 프로야구를 활용한 지역관광<br />활성화 방안</h5>
                      <small>2025.09.26</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="swiper-left-slide">
                    <a href="/#">
                      <img src="/asset/insight/img3.jpg"/>
                      <p>인사이트</p>
                      <h5>Vol.30 야놀자 매력도 지수: 지표의<br />개발과 활용, 그리고 의의</h5>
                      <small>2025.08.28</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="swiper-left-slide">
                    <a href="/#">
                      <img src="/asset/insight/img5.png"/>
                      <p>인사이트</p>
                      <h5>Vol.29 인구구조와 경제기조로 본<br />골프산업의 미래</h5>
                      <small>2025.08.29</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="swiper-left-slide">
                    <a href="/#">
                      <img src="/asset/insight/img4.png"/>
                      <p>인사이트</p>
                      <h5>Vol.9 2025년 상반기 한국<br />인바운드·아웃바운드 관광실적</h5>
                      <small>2025.08.27</small>
                    </a>
                  </SwiperSlide> 
                </Swiper>
                <div className="left-swiper-scrollbar"></div> 
              </div>
            </div>
          </div>
          <div className="right">
            <button className="left-swiper-rightBtn" ref={rightPrevRef}>
              <img src="/asset/icon_arrow_left.svg" alt="이전"/>
            </button>
            <button className="right-swiper-rightBtn" ref={rightNextRef}>
              <img src="/asset/icon_arrow_right.svg" alt="다음"/>
            </button>
            <div className="swiper-right-stage">
              <a className="right-stage-header" href="/#">
                <h4>
                  동향보고서&nbsp;
                  <img src="/asset/arrow_right.svg" alt="이동"/>
                </h4>
              </a>
              <div className="swiper-right-wrapper">
                <Swiper
                  style={{width:'100%', height:'100%'}}
                  spaceBetween={30}
                  slidesPerView={1}
                  breakpoints={{
                    769: {
                      slidesPerView: 1, 
                    },
                    0: {
                      slidesPerView: 3.2, 
                      spaceBetween: 20,
                    }
                  }}
                  modules={[Navigation, Pagination, Scrollbar]}
                  pagination={{
                    el: ".right-swiper-pagination", 
                    clickable: true
                  }} 
                  scrollbar={{
                    el: ".right-swiper-scrollbar",
                    draggable: true
                  }}
                  onSwiper={(swiper) => {
                    rightSwiperRef.current = swiper;
                    if (rightPrevRef.current && rightNextRef.current) {
                      const navigation = swiper.params.navigation as { prevEl: HTMLElement; nextEl: HTMLElement };
                      navigation.prevEl = rightPrevRef.current;
                      navigation.nextEl = rightNextRef.current;
                      swiper.navigation.destroy();
                      swiper.navigation.init();    
                      swiper.navigation.update();
                    }
                  }}
                >
                  <SwiperSlide className="swiper-right-slide">
                    <a href="/#">
                      <h5>2025 3분기 국내<br />숙박업 동향 보고서</h5>
                      <small>2025.10.29</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="swiper-right-slide">
                    <a href="/#">
                      <h5>2025 2분기 국내<br />숙박업 동향 보고서</h5>
                      <small>2025.07.28</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="swiper-right-slide">
                    <a href="/#">
                      <h5>2025 1분기 국내<br />숙박업 동향 보고서</h5>
                      <small>2025.04.28</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="swiper-right-slide">
                    <a href="/#">
                      <h5>2024 4분기 국내<br />숙박업 동향 보고서</h5>
                      <small>2024.01.24</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="swiper-right-slide">
                    <a href="/#">
                      <h5>2024 3분기 국내<br />숙박업 동향 보고서</h5>
                      <small>2024.10.31</small>
                    </a>
                  </SwiperSlide>
                </Swiper>
              </div>
              <div className="right-swiper-pagination"></div>
              <div className="right-swiper-scrollbar"></div>
            </div>   
          </div>
        </div>
      </section>

      <section className="section-c fade-up">
        <div className="container c">
          <button className="main-swiper-leftBtn" ref={mainPrevRef}>
            <img src="/asset/icon_arrow_left.svg" alt="이전"/>
          </button>
          <button className="main-swiper-rightBtn" ref={mainNextRef}>
            <img src="/asset/icon_arrow_right.svg" alt="다음"/>
          </button>
          <div className="main-swiper-stage">
            <a className="main-stage-header" href="/#">
              <h4>
                연구보고서&nbsp;
                <img src="/asset/arrow_right.svg" alt="이동"/>
              </h4>
            </a>
            <div className="main-swiper-wrapper">
               <Swiper
                  style={{width:'100%'}}
                  spaceBetween={30}
                  slidesPerView={4.9}
                  breakpoints={{
                    769: {
                      slidesPerView: 4.9, 
                    },
                    0: {
                      slidesPerView: 2.7, 
                      spaceBetween: 20,
                    }
                  }}
                  modules={[Navigation, Scrollbar]} 
                  scrollbar={{
                    el: ".main-swiper-scrollbar",
                    dragSize: window.innerWidth < 768 ? 400 : 900,
                    draggable: true
                  }}
                  onSwiper={(swiper) => {
                    mainSwiperRef.current = swiper;
                    if (mainPrevRef.current && mainNextRef.current) {
                      const navigation = swiper.params.navigation as { prevEl: HTMLElement; nextEl: HTMLElement };
                      navigation.prevEl = mainPrevRef.current;
                      navigation.nextEl = mainNextRef.current;
                      swiper.navigation.destroy();
                      swiper.navigation.init();    
                      swiper.navigation.update();
                    }
                  }}
                >
                  <SwiperSlide className="main-swiper-slide">
                    <a href="/#">
                      <img src="/asset/report/img1.jpg"/>
                      <small>2025.10.22</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="main-swiper-slide">
                    <a href="/#">
                      <img src="/asset/report/img2.png"/>
                      <small>2025.09.26</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="main-swiper-slide">
                    <a href="/#">
                      <img src="/asset/report/img3.png"/>
                      <small>2025.08.28</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="main-swiper-slide">
                    <a href="/#">
                      <img src="/asset/report/img4.png"/>
                      <small>2025.08.29</small>
                    </a>
                  </SwiperSlide>

                  <SwiperSlide className="main-swiper-slide">
                    <a href="/#">
                      <img src="/asset/report/img5.png"/>
                      <small>2025.08.27</small>
                    </a>
                  </SwiperSlide> 
                </Swiper>
                <div className="main-swiper-scrollbar"></div> 
            </div>
          </div>
        </div>
      </section>

      <section className="section-d fade-up">
        <div className="container d">
          <div className="left">
            <div className="news-tabs">
              <div className="tab-buttons">
                <div className="tab-left">
                  <button className={activeTab === "news" ? "active" : ""} onClick={() => setActiveTab("news")}>
                    언론보도
                  </button>
                  |
                  <button className={activeTab === "press" ? "active" : ""} onClick={() => setActiveTab("press")}>
                    보도자료
                  </button>
                </div>
                <a className="tab-right" href="/#">
                  더보기 <img src="/asset/arrow_right.svg" alt="다음"/>
                </a>
              </div>
              <ul className="tab-list">
                {renderItems.map((item, index) => (
                  <li key={index} className="tab-item">
                    <span className="kategorie">[{item.kategorie}]</span>
                    <span className="title">{item.title}</span>
                    <span className="date">{item.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="right">
            <div className="data-stage">
              <a href="/#">
                <h4>
                  데이터&nbsp;
                  <img src="/asset/arrow_right.svg" alt="이동"/>
                </h4>
              </a>
              <div className="data-container">
                <a href="/#">
                  <img src="/asset/icon_mail.svg"/>
                  <p>야놀자리서치가 활용한 데이터를 편하게 사용해보세요!</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-e fade-up">
        <div className="container e">
          <div className="left">
            <h2>
              야놀자리서치의 더 많은 소식을 SNS로 만나보세요.
            </h2>
            <div className="icon-list">
                <a href="/#"><img src="/asset/sns/youtube.svg"/></a>
                <a href="/#"><img src="/asset/sns/instagram.svg"/></a>
                <a href="/#"><img src="/asset/sns/facebook.svg"/></a>
                <a href="/#"><img src="/asset/sns/linkedin.svg"/></a>
                <a href="/#"><img src="/asset/sns/twitter.svg"/></a>
                <a href="/#"><img src="/asset/sns/threads.svg"/></a>
                <a href="/#"><img src="/asset/sns/blogger.svg"/></a>
                <a href="/#"><img src="/asset/sns/naverblog.svg"/></a>
                <a href="/#"><img src="/asset/sns/weibo.svg"/></a>
                <a href="/#"><img src="/asset/sns/tiktok.svg"/></a>
            </div>
          </div>
          <div className="right">
            <a className="subscribe" href="/#">
              <button>
                구독신청하기
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

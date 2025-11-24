"use client";
import Image from "next/image";
import "./Footer.css";

export default function Footer() {

  const openSite = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const url = e.target.value;
    if (url !== "none") {
      window.open(url, "_blank");
    }
  };

  return (
    <footer>
      <div className="float-menu">
        <a href="https://www.yanolja-research.com/brief/inquiry?lang=kr">구독신청</a>
      </div>
      <div className="footer-area">
        <div className="footer-top">
          <Image 
            className="footer-logo"
            src="/asset/logo_white.svg"
            alt="야놀자 리서치"
            width={143}
            height={17.19}
          />
        </div>
        <div className="footer-bottom">
          <ul>
            <li>
              <a className="privacy-link" href="https://www.yanolja-research.com/agreement/privacy">개인정보 처리방침</a>
            </li>
          </ul>
          <ul>
            <li>㈜야놀자리서치</li>
            <li>대표이사. 박성식</li>
            <li>사업자등록번호. 308-86-02788</li>
          </ul>
          <ul>
            <li><a href="https://www.kbei.org/whistle/center/?code=yanolja" target="_blank" style={{color:"#FFD800"}}>Y-Siren (Compliance/Whistleblowing)</a></li>
            <li>E-mail. <a href="mailto:yanoljaresearch@yanolja.com">yanoljaresearch@yanolja.com</a></li>
            <li>서울특별시 강남구 테헤란로 108길 42 MDM타워 4층</li>
          </ul>
        </div>
        <p>© YANOLJA RESEARCH. All rights reserved.</p>
      </div>
      <div className="select-wrap">
        <select onChange={openSite} defaultValue="none">
          <option value="none">Family site</option>
          <option value="http://khta.khu.ac.kr/">경희대 H&amp;T 애널리틱스 센터</option>
          <option value="https://www.purdue.edu/hhs/htm/research/CHRIBA/index.html">Purdue CHRIBA</option>
          <option value="https://www.yanolja.com/">야놀자</option>
          <option value="https://business.yanolja.com/web/kr/solutions/solutions1">야놀자클라우드</option>
          <option value="https://www.interpark.com/malls/index.html?gateTp=1">인터파크</option>
          <option value="https://www.sanhait.co.kr/">산하정보기술</option>
          <option value="https://triple.guide/">트리플</option>
          <option value="https://www.dailyhotel.com/">데일리호텔</option>
          <option value="https://dable.io/ko/">데이블</option>
          <option value="https://www.ezeetechnosys.com/">eZee Technosys</option>
        </select>
      </div>
      
    </footer>
  );
}
import Link from "next/link";

export default function Header() {
  return (
    <header className="header-wrap pt-[24px]">
      <div className="header-inner flex justify-between items-center max-w-[1184px] mx-auto">
        <div className="header__left">
          <div className="logo-box">
            <a href="#" className="logo block w-[96px]">
              <img
                src="https://storefront.cdn-nhncommerce.com/origin/team-3342/chilsungmall/img_header_logo..png?91afb0bc6deb06617485"
                alt="로고"
              />
            </a>
          </div>
        </div>
        <div className="header__right">
          <div className="header__nav-content">
            <div className="nav-top">
              <ul className="flex gap-x-[25px] text-[14px] text-[#888] font-[700]">
                <li>
                  <Link href="#">로그인/회원가입</Link>
                </li>
                <li>
                  <Link href="#">고객센터</Link>
                </li>
              </ul>
            </div>
            <div className="nav-bottom"></div>
          </div>
        </div>
      </div>
    </header>
  );
}

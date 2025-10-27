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
        <div className="header__right"></div>
      </div>
    </header>
  );
}

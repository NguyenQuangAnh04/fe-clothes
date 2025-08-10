import {
  FacebookIcon,
  InstagramIcon,
  Mail,
  MapPin,
  Phone,
  TwitterIcon,
  Youtube,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto ">
        <div className="grid grid-cols-2 sm:grid-cols-4 space-x-32">
          <div className="flex flex-col  mt-10">
            <h2 className="font-semibold">Shop App</h2>
            <p className="text-sm mt-4">
              Khám phá bộ sưu tập thời trang hiện đại và phong cách. Chúng tôi
              mang đến cho bạn những sản phẫm chất lượng cao với giá cả hợp lý.
            </p>
            <div className="flex gap-4 max-w-[20px] w-full mt-4">
              <a href="">
                <FacebookIcon size={20} />
              </a>
              <a href="">
                <InstagramIcon size={20} />
              </a>
              <a href="">
                <TwitterIcon size={20} />
              </a>
              <a href="">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          <div className="mt-10">
            <h2 className="font-semibold">Liên kết nhanh</h2>
            <ul className="text-sm mt-4">
              <li>Trang chủ</li>
              <li>Sản phẩm</li>
              <li>Danh mục</li>
              <li>Về chúng tôi</li>
              <li>Liên hệ</li>
            </ul>
          </div>

          <div className="mt-10">
            <h2 className="font-semibold">Danh mục</h2>
            <ul className="text-sm mt-4">
              <li>Thời trang nam</li>
              <li>Thời trang nữ</li>
              <li>Phụ kiện</li>
              <li>Giày dép</li>
              <li>Túi xách</li>
              <li>Đồng hồ</li>
            </ul>
          </div>
          <div className="mt-10">
            <h2 className="font-semibold">Thông tin liên hệ</h2>
            <div className="flex items-center mt-4 gap-2 ">
              <MapPin size={16} className="text-gray-300  flex-shrink-0" />
              <p className="text-gray-300 text-sm">
                123 Đường ABC, Xã Phúc Thịnh, TP.Hà Nội, Việt Nam
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Phone size={16} className="text-gray-300" />
              <p className="text-gray-300">+84 123 456 789</p>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-gray-300" />
              <p className="text-gray-300">dangcapnr2@gmail.com</p>
            </div>

            <div className="mt-4">
              <h2>Đăng ký nhận tin</h2>
              <div className="flex items-center">
                <input
                  type="text"
                  name=""
                  id=""
                  className="focus: ring-0 focus: outline-none rounded-tl rounded-bl border border-gray-600 px-2 py-1 h-[30px] placeholder:text-sm"
                  placeholder="Email của bạn"
                />
                <button className="bg-gray-600 px-2 py-1 h-[30px] cursor-pointer rounded-br rounded-tr text-sm">
                  Đăng ký
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-5 flex justify-between">
          <div className="mt-5 ">
            <p className="text-sm text-gray-600">
              © 2025 ShopApp. Tất cả quyền được bảo lưu.
            </p>
          </div>

          <div className="flex gap-2 mt-5 mb-5 ">
            <p className="text-sm text-gray-600">Phương thức thanh toán:</p>
            <div className="flex gap-1">
              {[
                "https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg",
                "https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg",
                "https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg",
              ].map((item) => (
                <img
                  src={item}
                  className="w-8 h-5 rounded flex items-center justify-center bg-white"
                  alt=""
                />
              ))}
            </div>
          </div>
          <div className="flex space-x-3 mt-5 ">
            <p className="text-sm text-gray-600">Chính sách bảo mật</p>
            <p className="text-sm text-gray-600">Điều khoản sử dụng</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

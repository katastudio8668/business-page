# PageSpeed / Lighthouse — phần đã sửa và các đánh đổi chờ Trần duyệt

Số đo gốc ngày 19/12/2026: mobile Hiệu năng **73**, Hỗ trợ tiếp cận **93**,
Phương pháp hay nhất **100**, SEO **100**, LCP **6,8 giây**; desktop Hiệu năng **90**.

Số đo mới nhất trên bản live, **04:49 ngày 19/12/2026**: mobile Hiệu năng
**94**, Hỗ trợ tiếp cận **97**, Phương pháp hay nhất **100**, SEO **100**
(LCP **3,1 giây**, FCP 1,3 giây, TBT 0, CLS 0,001, Speed Index 2,5 giây);
desktop Hiệu năng **100**, Hỗ trợ tiếp cận **97**, Phương pháp hay nhất
**100**, SEO **100** (LCP 0,7 giây). Audit hỗ trợ tiếp cận còn lỗi duy nhất
là độ tương phản màu chữ/nền. Các chẩn đoán hiệu năng còn lại trên mobile:
cache lifetime tiết kiệm khoảng **1.185 KiB**, JavaScript không dùng
**52 KiB**, CSS không dùng **16 KiB**, JavaScript legacy **14 KiB**,
animation không composite 6 (mobile) / 10 (desktop), tổng payload khoảng
**5.020 KiB**. Tất cả các đòn bẩy còn lại cho Hiệu năng mobile đều nằm
trong danh sách đánh đổi Trần không đánh dấu ở dưới (cache immutable,
tách JS, CSS inline, đơn giản hóa animation, hạ pixel sprite/ảnh phòng)
nên **không áp dụng**; không còn sửa hiệu năng nào ngoài danh sách đó.

## Phần đã sửa, không đánh đổi UI/UX

- Sprite guide robo (khoảng **1,6 MB**, ẩn ở hero) không còn tải trong đường
  tới hạn/LCP. Sprite chỉ bắt đầu tải khi cuộn lần đầu, khi mở deep-link/vị trí
  cuộn được khôi phục, hoặc lúc trình duyệt rảnh sau khi tải trang, với mức ưu
  tiên thấp.
- Hero mobile dùng ảnh phòng riêng **1024×768** cùng tỉ lệ
  (`room-night-mobile.svg` khoảng **53 KB** sau nén / `room-day-mobile.svg` khoảng
  **67 KB** sau nén) thay cho bản desktop 1600×1200 (khoảng 105/134 KB sau nén). Ảnh phòng
  nay là thẻ `<picture>` thật (`src/components/hero-room.tsx`):
  `<source media="(max-width: 700px)">` chọn bản mobile 1024w,
  `<source media="(min-width: 701px)">` chọn bản desktop 1600w, `srcset`/
  `sizes="100vw"` trên `<img>` làm dự phòng; theme chọn ngày/đêm và phần
  preload trong `layout.tsx` tải đúng variant đó nên không tải trùng. Lớp
  `background-image` cũ đã tắt, vị trí cắt ảnh chuyển sang `object-position`
  theo đúng các breakpoint cũ để bàn/robo vẫn neo sàn. Đánh đổi còn lại:
  HTML máy chủ render bản tối (mặc định), nên khách quay lại với theme sáng
  đã lưu có thể tải thừa bản tối trước khi hydrate chuyển sang bản ngày
  (bản ngày đã được preload đúng variant); khách mặc định tối và PageSpeed
  không bị ảnh hưởng.
- Preload sprite robo hero hạ xuống ưu tiên thấp để ảnh phòng/LCP được ưu tiên
  băng thông; logo header cũng ở ưu tiên thấp.
- Logo header/footer giảm từ 1080px xuống 540px chiều rộng (vẫn hơn 2 lần kích
  thước hiển thị lớn nhất): khoảng **113 KB → 35–36 KB** mỗi bản sau nén. Sprite chậu cây
  giảm từ 632px xuống 384px chiều rộng (hơn 2 lần kích thước hiển thị).
- `/images/*` có `Cache-Control: public, max-age=86400,
  stale-while-revalidate=604800` (cache có giới hạn vì tên file không gắn hash
  nội dung) để các lần truy cập sau nhanh hơn.
- Thêm `dns-prefetch` cho CDN Simple Icons (icon công nghệ tải lười, nằm dưới
  màn hình đầu).
- Font stack có font dự phòng chung (`system-ui, sans-serif` /
  `Georgia, serif`).
- Nén lại WebP nhúng trong SVG bằng libwebp (Pillow, method 6,
  alpha_quality 100), giữ nguyên tên file, kích thước pixel và kênh alpha;
  chỉ thay khi tiết kiệm ít nhất 5%: ảnh phòng/hero chất lượng 75, sprite
  guide 75, sprite/screenshot 80, logo/icon 85. Đã nén **36/53** file raster,
  tổng `public/images` + icon **9.247.619 → 8.022.859 byte** (giảm
  **1.224.760 byte, 13,2%**). Guide sprite 1.604.107 → 1.440.967 byte;
  robo quay hero 219.317 → 159.933 byte; phòng đêm mobile 81.720 → khoảng
  53 KB, phòng ngày mobile 104.352 → khoảng 67 KB. Các sprite đã nén chặt
  sẵn (NovelOS/KATA/Rental/chibi-desk…) giữ nguyên vì nén lại không nhỏ hơn
  đáng kể; không hạ kích thước pixel nên không lệch frame.

## Phần hỗ trợ tiếp cận đã sửa

- Nút robo hero từng nằm trong container `aria-hidden="true"`
  (lỗi aria-hidden-focus). Container không khí hero không còn bị ẩn; chỉ phần
  nền trang trí mới bị ẩn khỏi cây hỗ trợ tiếp cận.
- Container chip chủ đề FAQ có thêm `role="group"` cho `aria-label` của nó.
- Tên hỗ trợ tiếp cận của nút ngôn ngữ nay khớp chữ hiển thị
  (`VI — Tiếng Việt`, `EN — English`).
- Nhóm radio của Estimator: roving tabindex và phím Arrow/Home/End.
- Sơ đồ giới thiệu không còn dùng `role="img"` phủ lên chữ có ý nghĩa.
- Độ tương phản: chữ muted ở dark sáng hơn (`#9ca5b2` → `#aeb8c4`), chữ muted
  ở light đậm hơn, chữ accent nhỏ ở light theme (số thứ tự section, số/meta/
  trạng thái thẻ, nhãn estimator, chip FAQ đang chọn) đậm hơn thành `#7c5a12`,
  placeholder FAQ tăng tương phản ở cả hai theme.
- Vòng focus rõ cho button/input/select/textarea; nút xóa/chip chủ đề FAQ tăng
  vùng chạm lên 40px.
- Đợt sửa tương phản 19/12 (Hỗ trợ tiếp cận 97 ở cả mobile/desktop, audit
  lỗi duy nhất là tương phản): mọi cặp chữ/nền đặc ở theme tối vốn đã đạt
  AA với biên rộng (muted `#aeb8c4` trên panel 9,11:1, accent `#e3c078`
  trên nền 11,32:1). Lỗi thật là chữ tối nằm trên lớp vàng anh em mà axe
  không nhìn thấy, cộng một nhãn UI thu nhỏ trong màn hình hero:
  nút ngôn ngữ đang chọn (`.lang-option.is-on`, chữ `#171208` trên bánh
  răng vàng trượt, axe đo với header tối `#0a0c11` = 1,05:1) nay tự mang
  nền radial đúng màu tâm bánh răng `#f6e3bb` (14,76:1), khi đứng yên
  giống hệt từng pixel; segment estimator đang chọn
  (`.segment.is-active`, chữ `#241a05` trên thumb vàng trượt, axe đo với
  panel tối = 1,07:1) nay tự mang đúng gradient của thumb (9,86:1 trên
  vàng giữa), khi đứng yên giống hệt, nhưng vệt trượt của thumb bị nền
  vàng của segment che nên vàng hiện ngay ở segment được bấm thay vì
  trượt tới; nhãn UI hóa đơn thu nhỏ `#64748b` trên `#f1f5f9` = 4,34:1
  (3,90:1 trên đầu gradient `#dbeafe` của gói hiện tại) đậm hơn thành
  `#57687d` (5,21:1 / 4,68:1 / 5,70:1 trên trắng). Trần đã duyệt push cả
  ba sửa này; đo lại 10:41 ngày 19/12 vẫn Hỗ trợ tiếp cận **97** ở cả
  mobile/desktop, audit lỗi duy nhất vẫn là tương phản.
- Phần tương phản còn lại (rà bằng axe `color-contrast` trên bản build
  local, mobile 412px + desktop 1350px, cả theme tối và sáng, ở đúng
  trạng thái Lighthouse nhìn thấy: phần tử dưới màn hình đầu chưa vào
  khung nên còn ở pose AOS ban đầu): nguyên nhân là opacity ban đầu của
  AOS quá thấp (`.14` mặc định, `.38` cho heading) — axe trộn màu chữ
  theo opacity nên chữ trên nền đặc fail AA dù màu khi đứng yên đạt:
  index Triết lý **1,79:1**, tiêu đề Triết lý **1,60:1**, index Sản phẩm
  **2,51:1** ở theme tối; theme sáng thêm index Sản phẩm **4,22:1** và
  chữ nhỏ footer mobile **4,34:1**. Đã nâng sàn opacity ban đầu lên
  **`.80`** (heading **`.92`**, thẻ sản phẩm **`.80`**; chuyển động
  translate/flip/zoom giữ nguyên, fade nhẹ hơn) và đậm index Triết lý
  thành `#26331b` ở cả hai theme (rule accent sáng từng thắng màu riêng
  của section vàng). Sau sửa, axe `color-contrast` cho **0 violation** ở
  cả mobile/desktop × tối/sáng; các node còn lại chỉ là incomplete do
  gradient/pseudo-element trang trí mà axe không xác định được nền
  (không phải violation). Chưa push; điểm PageSpeed phải đo lại sau
  deploy mới kết luận được, không hứa 100 trước.

## Các đánh đổi — CHƯA áp dụng, cần Trần quyết

1. **Hạ kích thước sprite guide/hero — CHƯA áp dụng.** Phần nén lại đã làm
   ở trên (guide chất lượng 75, robo quay hero 80, giữ nguyên pixel). Sheet
   guide vẫn 2304×3300 cho khung hiển thị 288×300; hạ xuống 0,75 lần cắt
   thêm dung lượng nhưng có thể làm mềm mép sprite/chi tiết alpha và phải
   kiểm tra lại từng frame.
2. **Hạ thêm chất lượng/kích thước ảnh phòng hero — CHƯA áp dụng.** Variant
   mobile/desktop đã nén ở chất lượng 75, giữ 1024/1600px. Hạ xuống 70 hoặc
   rộng 768px tiết kiệm thêm nhưng rủi ro thấy vệt màu/mềm hình trong tranh
   phòng, nhất là trên điện thoại DPR cao.
3. **CSS inline (`experimental.inlineCss`).** HTML khoảng **1,0 MB** thô /
   khoảng **187 KB** gzip, gồm khoảng **247 KB** CSS thô inline. CSS ngoài sẽ
   cache được giữa các lần truy cập và làm HTML nhẹ hơn, nhưng thêm một request
   chặn render ở lần truy cập đầu và LCP có thể tốt lên hoặc xấu đi. Cần đo
   A/B trên URL live, không đoán.
4. **Tách JavaScript phía client.** Estimator, FAQ, robo thẻ, tương tác guide
   và preferences nằm trong bundle ban đầu (khoảng **600 KB** chunk JS thô).
   `next/dynamic` / hydrate lúc rảnh sẽ cắt TBT và JS không dùng, nhưng các điều
   khiển dưới màn hình đầu có thể trơ trong chốc lát khi cuộn nhanh hoặc nhảy
   anchor.
5. **Chiến lược font — ĐÃ ÁP DỤNG (mục Trần đánh dấu, các mục còn lại giữ
   nguyên).** Playfair Display (chữ nghiêng trang trí ở hero/quote/kết nối,
   file font lớn nhất) chuyển `font-display: swap` → `optional`: mạng chậm
   lần đầu thì giữ Georgia dự phòng đã căn metric trong lần xem đó, không
   còn đổi font muộn gây CLS/vẽ lại tiêu đề; lần sau font đã cache thì hiện
   bình thường. Be Vietnam Pro giữ `swap` để chữ chính/tiêu đề luôn về đúng
   font thương hiệu. Bỏ weight 500 của Be Vietnam Pro (3 subset, khoảng
   26 KB file): toàn trang chỉ chữ code tí hon trên bàn hero dùng 500, đã
   chuyển về 400 nên hero không còn tải subset 500 nữa. Không preload thêm
   font để tránh tranh băng thông với LCP ảnh. Tổng số file font 21 → 18.
6. **Kích thước vùng chạm pill ngôn ngữ.** Lựa chọn VI/EN đang là 36×36px
   trong pill bánh răng Trần chỉ định. Tăng lên 44px làm thay đổi hình học
   header và căn chỉnh bánh răng; cần Trần duyệt.
7. **Section dùng content-visibility.** Các section dưới màn hình đầu dùng
   `content-visibility:auto` với ước lượng 900px. Bỏ đi cải thiện tìm-trong-
   trang và độ đầy đủ cho trình đọc màn hình nhưng tăng chi phí layout ban đầu;
   giữ lại là lựa chọn hiệu năng hiện tại.
8. **Cache ảnh immutable.** `max-age=31536000, immutable` giúp các lần truy cập
   sau nhiều nhất, nhưng asset cập nhật cùng tên (sprite/logo) sẽ cũ với khách
   quay lại cho tới khi URL đổi.
9. **Chi phí chống clone.** CloneGuard + watchdog debugger chạy trên luồng
   chính ở production. Giảm tần suất/bỏ bớt phần cải thiện TBT một chút nhưng
   làm yếu hành vi chống clone Trần yêu cầu.
10. **Tải animation marquee/AOS/guide.** Tạm dừng hoặc đơn giản hóa animation
    liên tục trên mobile tiết kiệm việc cho luồng chính/compositor nhưng đổi cảm
    giác trang sống động Trần yêu cầu.

## Kiểm chứng

Chỉ kiểm chứng local: lint, typecheck, test và production build (kết quả trong
báo cáo bàn giao). Điểm số phải đo lại trên URL đã deploy sau khi push; build
local thành công không phải là kết quả PageSpeed.

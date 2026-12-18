# PageSpeed / Lighthouse — phần đã sửa và các đánh đổi chờ Trần duyệt

Số đo gốc ngày 19/12/2026: mobile Hiệu năng **73**, Hỗ trợ tiếp cận **93**,
Phương pháp hay nhất **100**, SEO **100**, LCP **6,8 giây**; desktop Hiệu năng **90**.

## Phần đã sửa, không đánh đổi UI/UX

- Sprite guide robo (khoảng **1,6 MB**, ẩn ở hero) không còn tải trong đường
  tới hạn/LCP. Sprite chỉ bắt đầu tải khi cuộn lần đầu, khi mở deep-link/vị trí
  cuộn được khôi phục, hoặc lúc trình duyệt rảnh sau khi tải trang, với mức ưu
  tiên thấp.
- Hero mobile dùng ảnh phòng riêng **1024×768** cùng tỉ lệ
  (`room-night-mobile.svg` khoảng **80 KB** / `room-day-mobile.svg` khoảng
  **102 KB**) thay cho bản desktop 1600×1200 (khoảng 140/185 KB). Ảnh phòng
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
  thước hiển thị lớn nhất): khoảng **113 KB → 42 KB** mỗi bản. Sprite chậu cây
  giảm từ 632px xuống 384px chiều rộng (hơn 2 lần kích thước hiển thị).
- `/images/*` có `Cache-Control: public, max-age=86400,
  stale-while-revalidate=604800` (cache có giới hạn vì tên file không gắn hash
  nội dung) để các lần truy cập sau nhanh hơn.
- Thêm `dns-prefetch` cho CDN Simple Icons (icon công nghệ tải lười, nằm dưới
  màn hình đầu).
- Font stack có font dự phòng chung (`system-ui, sans-serif` /
  `Georgia, serif`).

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

## Các đánh đổi — CHƯA áp dụng, cần Trần quyết

1. **Nén lại hoặc hạ kích thước sprite guide/hero.** Sheet guide là 2304×3300
   cho khung hiển thị 288×300; ô sheet quay hero là 192×240, hiển thị rộng tối
   đa khoảng 248px. Mã hóa lại chất lượng thấp hơn hoặc kích thước 0,75 lần sẽ
   cắt hàng trăm KB nhưng có thể làm mềm mép sprite/chi tiết alpha. Việc tải
   muộn ở trên đã đưa sprite ra khỏi LCP; đây nay là quyết định về tổng dung
   lượng tải và thời gian tải khi cuộn.
2. **Chất lượng ảnh phòng hero.** Variant mobile đang ở chất lượng 85. Hạ
   xuống 70–75 hoặc rộng 768px tiết kiệm thêm nhưng rủi ro thấy vệt màu/mềm
   hình trong tranh phòng, nhất là trên điện thoại DPR cao.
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
5. **Chiến lược font.** `font-display: swap` giữ font thương hiệu; chuyển các
   weight hero sang `optional` hoặc bỏ Playfair/weight thừa của Be Vietnam Pro
   cải thiện LCP chữ/CLS trên mạng chậm nhưng có thể đổi diện mạo tiêu đề.
   Preload thêm subset font thì tranh băng thông với LCP ảnh.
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

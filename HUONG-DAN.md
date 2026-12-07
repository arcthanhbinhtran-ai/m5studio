# Web M5 STUDIO — cách sửa và cập nhật

Web tĩnh, không cần máy chủ. Mở `index.html` bằng trình duyệt là xem được.

## Địa chỉ web và repo (từ 07/12/2026)
- Web: **https://m5studiovn.github.io** — repo `m5studiovn/m5studiovn.github.io` (tổ chức GitHub `m5studiovn`). Mọi thay đổi web đẩy vào repo này.
- Repo cũ `arcthanhbinhtran-ai/m5studio` chỉ còn trang chuyển hướng để link cũ `arcthanhbinhtran-ai.github.io/m5studio/...` (kể cả link từng plugin) tự nhảy sang địa chỉ mới. **Không đẩy code web vào repo cũ.**
- Ngoại lệ: plugin HOME bản đã cài vẫn đọc `data/home-ban.json` ở địa chỉ cũ. Khi cập nhật `data/home-ban.json` ở đây, chép **cùng file** đó vào `data/home-ban.json` của repo cũ cho đến khi mọi máy dùng HOME bản trỏ địa chỉ mới.

## Thêm hoặc sửa plugin

Chỉ sửa **một file**: `data/plugins.js` (mở bằng Notepad cũng được).

1. Chép nguyên một khối `{ ... }` có sẵn (ví dụ khối của M5 ĐO ĐẠC).
2. Dán xuống cuối danh sách, trước dấu `];` — nhớ có **dấu phẩy** giữa hai khối.
3. Sửa chữ: tên, mô tả, phiên bản, link tải…
4. Ảnh: chép file ảnh vào `assets/img/`, rồi ghi tên file vào ô `anh` / `anhChup`.
5. Video: dán nguyên link YouTube vào ô `video`.

Trạng thái giá (`trangThai`): `"mien-phi"`, `"pro"` (ghi giá ở ô `gia`), `"sap-ra-mat"`.

## Bản tiếng Anh

Web có nút **VI / EN** ở đầu trang. **Mặc định là tiếng Anh**; bấm **VI** là đổi sang tiếng Việt và web nhớ lựa chọn
cho lần sau. Link chia sẻ cho người Việt: thêm `?lang=vi`, ví dụ
`https://m5studiovn.github.io/chi-tiet.html?id=m5-do-dac&lang=vi`.

- Chữ tiếng Anh của plugin nằm trong ô `en: { ... }` của từng plugin trong `data/plugins.js`
  (mô tả, tính năng, chú thích ảnh). Ô nào thiếu thì web dùng tiếng Việt.
- Chữ cố định trên các trang nằm ở thuộc tính `data-en="..."` trong file HTML.
- Ủng hộ, thư viện: ô `en` trong `data/cai-dat.js`, `data/thu-vien.js`.

## Thông tin ủng hộ, link mạng xã hội

Sửa `data/cai-dat.js`. Mã QR là ảnh `assets/img/qr-ung-ho.png`.

## Bộ đếm lượt xem

Điền mã GoatCounter vào `thongKe.goatcounter` trong `data/cai-dat.js`. Xem số liệu tại `https://<mã>.goatcounter.com`.
Trang chi tiết đếm riêng từng plugin (`/plugin/m5-do-dac`...). Lượt bấm hiện thành `bam-tai/...`, `bam-huong-dan/...`, `mo-link/...`.

## Thư viện (vật liệu, model, block)

Sửa `data/thu-vien.js` — trong file có sẵn mẫu.

## Bài viết

Sửa `data/bai-viet.js` — trong file có sẵn mẫu. Bài mới nhất tự lên đầu.

## Các trang

| File | Trang |
|---|---|
| `index.html` | Trang chủ |
| `plugin.html` | Danh sách plugin, lọc + tìm |
| `chi-tiet.html?id=...` | Chi tiết một plugin (dùng chung, đọc theo `id`) |
| `thu-vien.html` | Thư viện |
| `bai-viet.html` | Bài viết |

Màu sắc nằm ở đầu file `assets/css/style.css` (bảng màu M5).

## Mục Laboratory (ẩn, cần mật khẩu)

Trang `laboratory.html` (menu **Laboratory**; link cũ `nghien-cuu.html` tự chuyển sang) chứa plugin của HOT. Nội dung **không** nằm dạng chữ trong repo công khai này:

- `data/nghien-cuu.m5k` — danh sách plugin + ảnh, mã hoá AES-256-GCM bằng mật khẩu mục Nghiên cứu.
- `assets/files/nc-*.m5k` — file .rbz đã mã hoá cùng mật khẩu.

Bản rõ và script đóng gói nằm ở repo riêng **home-src**, thư mục `web/nghien-cuu/` (`nguon.json`, `dong_goi.py`).
Cập nhật: sửa `nguon.json` → chạy `NC_PASS=$'mật khẩu 1\nmật khẩu 2' python3 dong_goi.py <đường dẫn repo m5studio>` (mỗi dòng một mật khẩu, mỗi mật khẩu một bản mã hoá) → commit 2 loại file .m5k ở đây.
Mật khẩu không được ghi vào file nào. Nhập đúng một lần, web nhớ trong phiên trình duyệt; nút **Khoá lại** để xoá.

## Bản mới của HOME

`data/home-ban.json` ghi bản mới nhất của HOME (`home`) và HOME Lite (`lite`) + link tải. Nút **Kiểm tra cập nhật**
trong HOME đọc file này. Phát hành bản mới: đóng gói lại Laboratory (dong_goi.py) rồi nâng số `ban` ở đây.

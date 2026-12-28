# Quản Lý Cá Nhân QQN

Ứng dụng web quản lý cá nhân tích hợp 4 mảng: **Thời gian công việc**, **Địa chỉ làm việc**, **Chi tiêu & Ngân sách**, và **Thể thao & Sức khỏe**.

## 1. Đưa lên GitHub Pages để dùng trên Máy tính & Điện thoại
1. Tạo một repository mới trên GitHub (ví dụ: `quan-ly-ca-nhan-qqn`).
2. Đưa toàn bộ các tệp (`index.html`, `styles.css`, `app.js`, `manifest.json`) lên nhánh `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Quan Ly Ca Nhan QQN"
   git branch -M main
   git remote add origin https://github.com/<ten-tai-khoan>/quan-ly-ca-nhan-qqn.git
   git push -u origin main
   ```
3. Vào **Settings → Pages** trên GitHub:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → bấm **Save**.
4. Sau 1–2 phút, truy cập đường dẫn `https://<ten-tai-khoan>.github.io/quan-ly-ca-nhan-qqn/` trên cả máy tính và điện thoại.
   - Trên điện thoại (Chrome Android / Safari iOS), chọn **Thêm vào màn hình chính (Add to Home Screen)** để dùng như ứng dụng độc lập.

## 2. Đồng bộ dữ liệu giữa Máy tính & Điện thoại (qua GitHub Gist)
1. Trên GitHub, vào **Settings → Developer settings → Personal access tokens → Tokens (classic)** → tạo token mới chỉ cần tích quyền **`gist`**.
2. Mở app trên **Máy tính** → vào **⚙️ Dữ liệu** → dán Token vào ô **GitHub Token** → bấm **⬆️ Đẩy lên GitHub**.
3. Hệ thống sẽ tạo một Gist bí mật và điền sẵn **Gist ID**.
4. Mở app trên **Điện thoại** → vào **⚙️ Dữ liệu** → nhập cùng **GitHub Token** và **Gist ID** → bấm **⬇️ Tải từ GitHub**.
5. Bật **Tự động đẩy lên GitHub khi có thay đổi** trên cả hai thiết bị để dữ liệu luôn được cập nhật.

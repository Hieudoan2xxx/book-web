# An Nhiên Books

Website bán sách giao diện responsive, xây dựng bằng HTML, CSS và JavaScript thuần.

## Chạy thử trên máy
1. Tải và giải nén thư mục dự án.
2. Mở `index.html` bằng trình duyệt.
3. Không cần cài thư viện hay chạy máy chủ riêng.

## Đưa website lên GitHub Pages
1. Đăng nhập GitHub và tạo repository mới, ví dụ `annhien-books`.
2. Chọn **Public** và tạo repository.
3. Chọn **Add file → Upload files**, tải lên toàn bộ 4 tệp trong thư mục này (`index.html`, `style.css`, `script.js`, `README.md`).
4. Nhấn **Commit changes**.
5. Vào **Settings → Pages**.
6. Ở **Build and deployment**, chọn **Deploy from a branch**.
7. Chọn branch `main`, folder `/ (root)`, nhấn **Save**.
8. Đợi GitHub Pages triển khai, địa chỉ website sẽ có dạng `https://TEN-GITHUB.github.io/annhien-books/`.

## Tính năng
- Giao diện phong cách tối giản, màu dịu và bo góc mềm.
- Responsive cho điện thoại, tablet và máy tính.
- Hiệu ứng xuất hiện khi cuộn, hover sách và chuyển động nhẹ.
- Lọc theo danh mục, tìm kiếm tên sách.
- Giỏ hàng có tăng/giảm số lượng và lưu trong `localStorage`.
- Form đăng ký nhận tin ở mức giao diện demo.

## Lưu ý trước khi bán hàng thật
Đây là website frontend tĩnh. Giỏ hàng hiện chỉ chạy trên trình duyệt; nút đặt hàng chưa kết nối thanh toán, quản lý đơn, kho hàng hoặc cơ sở dữ liệu. Form email cũng chưa gửi dữ liệu đi đâu. Muốn bán hàng thật, cần kết nối backend/dịch vụ quản lý đơn và cổng thanh toán phù hợp.

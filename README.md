# TH01 – ỨNG DỤNG QUẢN LÝ GHI CHÚ (NOTES APP)

## 1. Giới thiệu

**Tên bài thực hành:** TH01 – Xây dựng ứng dụng ghi chú bằng React Native.

**Tên dự án:** `th01-notes`

Ứng dụng quản lý ghi chú được xây dựng bằng React Native và Expo, cho phép người dùng tạo, xem, chỉnh sửa và xóa ghi chú thông qua giao diện thân thiện, phù hợp với thiết bị di động.

## 2. Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| React Native | Xây dựng giao diện ứng dụng di động |
| Expo | Khởi tạo và chạy dự án |
| JavaScript | Ngôn ngữ lập trình |
| useState | Quản lý trạng thái ghi chú |
| FlatList | Hiển thị danh sách ghi chú |
| TextInput | Nhập tiêu đề và nội dung |
| Pressable | Xử lý thao tác nhấn |
| Expo Go | Kiểm thử ứng dụng trên điện thoại |

## 3. Các chức năng đã thực hiện

| STT | Chức năng | Mô tả |
|---|---|---|
| 1 | Danh sách ghi chú | Hiển thị các ghi chú hiện có |
| 2 | Chi tiết ghi chú | Xem tiêu đề và nội dung ghi chú |
| 3 | Thêm ghi chú | Nhập tiêu đề và nội dung mới |
| 4 | Chỉnh sửa ghi chú | Cập nhật thông tin ghi chú |
| 5 | Xóa ghi chú | Xóa ghi chú không còn cần thiết |
| 6 | Thông báo lỗi | Hiển thị thông báo khi dữ liệu không hợp lệ |
| 7 | Điều hướng | Chuyển đổi giữa danh sách, chi tiết và biểu mẫu |

## 4. Hình ảnh giao diện và kiểm thử

### 4.1. Màn hình danh sách ghi chú

Hiển thị danh sách các ghi chú đã tạo. Người dùng có thể chọn một ghi chú để xem chi tiết hoặc thực hiện các thao tác quản lý.

![01 - Danh sách ghi chú](images/01-danh-sach-ghi-chu.png.png)

### 4.2. Màn hình chi tiết ghi chú

Hiển thị đầy đủ tiêu đề và nội dung của ghi chú được chọn. Người dùng có thể quay lại danh sách hoặc thực hiện thao tác chỉnh sửa.

![02 - Chi tiết ghi chú](images/02-chi-tiet-ghi-chu.png)

### 4.3. Màn hình tạo ghi chú

Người dùng nhập tiêu đề và nội dung vào các trường thông tin, sau đó lưu để thêm ghi chú mới vào danh sách.

![03 - Tạo ghi chú](images/03-tao-ghi-chu.png)

### 4.4. Kiểm thử thông báo lỗi

Minh họa trường hợp nhập dữ liệu không hợp lệ hoặc để trống thông tin khi thực hiện thao tác lưu.

![04 - Thông báo lỗi](images/04-thong-bao-loi.png)

### 4.5. Màn hình chỉnh sửa ghi chú

Cho phép thay đổi tiêu đề và nội dung của ghi chú đã tồn tại. Sau khi lưu, thông tin được cập nhật trong danh sách.

![05 - Chỉnh sửa ghi chú](images/05-chinh-sua-ghi-chu.png)

### 4.6. Kiểm thử chức năng xóa ghi chú

Minh họa thao tác xóa một ghi chú không còn cần thiết khỏi danh sách quản lý.

![06 - Xóa ghi chú](images/06-xoa-ghi-chu.png)

### 4.7. Chạy ứng dụng trên điện thoại bằng Expo Go

Sử dụng Expo Go để mở và kiểm tra ứng dụng trực tiếp trên thiết bị di động thông qua mã QR được cung cấp bởi Expo.

![08 - Expo Go trên điện thoại](images/08-expo-go-tren-dt.jpg)

## 5. Hướng dẫn cài đặt và chạy chương trình

### Bước 1. Cài đặt môi trường

Cài đặt:
- Node.js.
- Visual Studio Code.
- Expo Go trên điện thoại Android hoặc iOS.

### Bước 2. Mở thư mục dự án

Mở Terminal tại thư mục `th01-notes`.

```bash
cd th01-notes
```

### Bước 3. Cài đặt các thư viện

```bash
npm install
```

### Bước 4. Khởi chạy ứng dụng

```bash
npx expo start
```

Khi điện thoại và máy tính không kết nối được với nhau qua mạng LAN (khác địa chỉ mạng)
# Xóa cache và sử dụng kết nối Tunnel

```bash
npx expo start --clear --tunnel
```

### Bước 5. Mở ứng dụng trên điện thoại

- Đảm bảo máy tính và điện thoại có kết nối mạng phù hợp.
- Mở ứng dụng Expo Go trên điện thoại.
- Quét mã QR hiển thị trong Terminal hoặc trình duyệt.
- Chờ ứng dụng tải và hiển thị giao diện.

## 6. Kết quả kiểm thử

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Hiển thị danh sách ghi chú | Đã kiểm tra |
| 2 | Chọn ghi chú để xem chi tiết | Đã kiểm tra |
| 3 | Tạo ghi chú mới | Đã kiểm tra |
| 4 | Chỉnh sửa ghi chú | Đã kiểm tra |
| 5 | Xóa ghi chú | Cần đối chiếu kết quả thực tế |
| 6 | Kiểm tra dữ liệu nhập rỗng | Cần kiểm tra lại thông báo |
| 7 | Chạy ứng dụng trên Expo Go | Có hình ảnh minh họa |

**Nhận xét:**

Qua quá trình thực hiện, ứng dụng đã xây dựng được các màn hình chính và những thao tác quản lý ghi chú cơ bản. Các chức năng danh sách, xem chi tiết, tạo và chỉnh sửa ghi chú đã được kiểm tra.

Một số trường hợp kiểm thử như thông báo khi nhập dữ liệu rỗng cần tiếp tục rà soát để bảo đảm ứng dụng xử lý dữ liệu đầu vào chính xác.

## 7. Ghi chú quá trình học tập với PLAI

Trong quá trình thực hiện bài TH01, em đã sử dụng AI trong PLAI để hỗ trợ:

- Phân tích yêu cầu và xác định các màn hình cần xây dựng.
- Tìm hiểu cách sử dụng `useState` để quản lý danh sách ghi chú.
- Tìm hiểu cách sử dụng `FlatList` để hiển thị dữ liệu.
- Phân chia mã nguồn thành các màn hình và component riêng biệt.
- Hỗ trợ phát hiện lỗi và điều chỉnh giao diện trong quá trình chạy thử.

Sau khi nhận được gợi ý, em kiểm tra mã nguồn, chạy ứng dụng và điều chỉnh để phù hợp với yêu cầu bài thực hành.

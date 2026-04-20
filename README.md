# Bài tập Nectar App

## Thông tin sinh viên
- **Họ và tên:** Phạm Minh Tuấn
- **Mã sinh viên:** 23810310308
video thực hiện :
https://drive.google.com/file/d/1Vpuyr6RPmxWyIazsVRIP62foHpldESK3/view?usp=sharing
## AsyncStorage hoạt động như thế nào?

AsyncStorage là một cơ chế lưu trữ key–value trong React Native, dùng để lưu dữ liệu trực tiếp trên thiết bị của người dùng.
Dữ liệu được lưu dưới dạng string và hoạt động bất đồng bộ (async/await).

Khi ứng dụng lưu dữ liệu bằng setItem, dữ liệu sẽ được ghi vào bộ nhớ của thiết bị. Khi cần sử dụng lại, ứng dụng gọi getItem để đọc dữ liệu đã lưu. Vì dữ liệu được lưu trên thiết bị nên khi đóng hoặc mở lại ứng dụng, dữ liệu vẫn còn.
## Vì sao dùng AsyncStorage thay vì biến state?

Biến state (ví dụ useState) chỉ lưu dữ liệu tạm thời trong bộ nhớ khi ứng dụng đang chạy. Khi ứng dụng reload hoặc tắt đi, dữ liệu trong state sẽ bị mất.

AsyncStorage được sử dụng khi cần lưu dữ liệu lâu dài, ví dụ như:

Giỏ hàng
Token đăng nhập
Thông tin người dùng
Cài đặt của ứng dụng

Nói đơn giản:

State → dữ liệu tạm thời cho giao diện.
AsyncStorage → dữ liệu cần giữ lại ngay cả khi tắt ứng dụng.

## So sánh với Context API

Context API dùng để chia sẻ dữ liệu giữa nhiều component trong toàn bộ ứng dụng mà không cần truyền props qua nhiều cấp.

Tuy nhiên Context API vẫn chỉ lưu dữ liệu trong bộ nhớ khi app đang chạy, nên khi tắt ứng dụng thì dữ liệu cũng mất.
##  Kết quả chạy chương trình
![alt text](demo13.jpg)
![alt text](demo14.jpg)
![alt text](demo15.jpg)
![alt text](demo16.jpg)

![alt text](danhsachdh.png)

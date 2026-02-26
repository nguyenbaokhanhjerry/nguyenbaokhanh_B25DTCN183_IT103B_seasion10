// 1. Khai báo đối tượng
// const object_name = {
//     key: value
// }

const user = {
  userName: "Nguyễn Văn A",
  age: 25,
  isMarried: true,
  email: "nva@gmail.com",
};

// 2. Thao  tác đọc
// 2.1 Truy cập thông qua ký tự "."
console.log("userName: ", user.userName);
console.log("age: ", user.age);
console.log("email: ", user.email);
console.log("addres:: ", user.address); // undefined

// 2.2 Truy cập thông qua ["key"]
console.log("userName ", user["userName"]);

// 2.3 Thao tác đọc tất cả thông tin trong 1 đối tượng
for (const key in user) {
  //   console.log("key: ", key);
  console.log("key  - value: ", key, user[key]);
}

//2.4 Lấy ra danh sách các key của đối tượng (trả về 1 mảng các key)
console.log("Danh sách key: ", Object.keys(user));
console.log("Danh sách value: ", Object.values(user));
console.log("Danh sách key + value: ", Object.entries(user));

console.log("user trước khi thêm: ", user);

// 3. Thêm key: value vào đối tượng
user.dateOfBirth = "20/11/1995";
console.log("user sau khi thêm: ", user);

// 4. Cập nhật đối tượng
user.userName = "Lê Văn B";
console.log("user sau khi cập nhật: ", user);

// 5. Xóa key trong đối tượng: Dùng khi xóa trường không cần thiết trước khi gửi dữ liệu từ form,...
delete user.isMarried;

console.log("user sau khi xóa key: ", user);

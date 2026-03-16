// thao tacs theem duwx lieeu lrrn localStorage
localStorage.setItem("userName", "nguyễn văn a");
 const user = [
    {id: 1, name:" lên văn a"},
    {id: 1, name:" lên văn b"}
 ] ;

 //note dữ liệu có kiểu ob, array, khi lưu lên localStorage sẽ không được hiểu 

 // cách chuyển đổi dữ liệu từ js sáng json

 JSON.stringify(user);
 console.log( JSON.stringify(user));
 
localStorage.setItem("user",  JSON.stringify(user));
// thao tác đọc dữ liệu 
console.log(localStorage.getItem("user"));
console.log("user đã chuyển đổi", JSON.parse(localStorage.getItem("user")));

// thao tác liên quan đến xóa 1 key khỏi local
localStorage.removeItem("age");
 //4 tháo tác xóa tất cả dữ liệu
  localStorage.clear();

let loginCount = 0;
let isAuthenticated = false;

while (loginCount < 3) {

    let username = prompt("Nhập tài khoản:");
    let password = prompt("Nhập mật khẩu:");

    if (username === "admin" && password === "12345") {
        alert("Đăng nhập thành công!");
        isAuthenticated = true;
        break;
    } else {
        loginCount++;
        let remaining = 3 - loginCount;

        if (username !== "admin" && password !== "12345") {
            alert(`Sai tài khoản và mật khẩu! Còn ${remaining} lần thử.`);
        } else if (username !== "admin") {
            alert(`Sai tài khoản! Còn ${remaining} lần thử.`);
        } else if (password !== "12345") {
            alert(`Sai mật khẩu! Còn ${remaining} lần thử.`);
        }
    }
}

if (!isAuthenticated) {
    alert("Tài khoản đã bị khóa!");
} else {

    let choice;

    do {
        choice = Number(prompt(
            "----- HỆ THỐNG QUẢN LÝ THƯ VIỆN -----\n" +
            "1. Phân loại mã số sách\n" +
            "2. Thiết kế sơ đồ kho sách\n" +
            "3. Dự toán phí bảo trì sách\n" +
            "4. Tìm mã số sách may mắn\n" +
            "5. Thoát\n" +
            "Nhập lựa chọn của bạn:"
        ));

        switch (choice) {

            case 1:
                let total = 0;
                let even = 0;
                let odd = 0;

                alert("Nhập mã sách (nhập 0 để kết thúc)");

                while (true) {
                    let bookCode = Number(prompt("Nhập mã số sách:"));

                    if (isNaN(bookCode)) {
                        alert("Vui lòng nhập số hợp lệ!");
                        continue;
                    }

                    if (bookCode === 0) break;

                    total++;
                    if (bookCode % 2 === 0) even++;
                    else odd++;
                }

                console.log(`Tổng số id sách: ${total}`);
                console.log(`Số id chẵn: ${even}`);
                console.log(`Số id lẻ: ${odd}`);
                break;

            case 2:
                let rows = Number(prompt("Nhập số hàng:"));
                let cols = Number(prompt("Nhập số cột:"));

                for (let i = 1; i <= rows; i++) {
                    for (let j = 1; j <= cols; j++) {
                        if (i === j) {
                            console.log(`[${i}-${j}] (Kệ ưu tiên)`);

                        } else {
                            console.log(`[${i}-${j}]`);

                        }
                    }
                }
                break;

            case 3:
                let book = Number(prompt("Nhập số sách"));
                let price = Number(prompt("Nhập phí bảo trì 1 cuốn"));
                let years = Number(prompt("Nhập số năm dự toán"));

                for (let i = 1; i <= years; i++) {
                    console.log(`Năm ${i}: ${book * price} đ`);
                    price = price * 1.1;
                }
                break;

            case 4:
                let n = Number(prompt("Nhập n"));
                let count = 0;

                for (let i = 1; i <= n; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        console.log(i);
                        count++;
                    }
                }

                console.log(`Tổng mã may mắn: ${count}`);
                break;

            case 5:
                console.log("Thoát chương trình");
                break;

            default:
                console.log("Lựa chọn không hợp lệ");
        }

    } while (choice !== 5);
}

console.log("Chương trình kết thúc.");

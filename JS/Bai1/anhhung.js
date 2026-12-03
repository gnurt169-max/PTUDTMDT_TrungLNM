let name = "MinhTrung";
let mssv = "87242020358";
document.write("Tôi tên là " + name + " - MSSV: " + mssv + " sẽ quyết tâm trở thành 1 anh hùng JS");

let level = 1;
let xp = 0;
let skillpoints = 5;

level++;
xp = 150 * (level - 1) + 200;
skillpoints = skillpoints + xp / 10;

document.write("<br>" + name + " sẽ là anh hùng Javascript");
document.write("<br>Cấp độ hiện tại của bạn là " + level);

let strength = 0.6 * skillpoints + 0.1 * xp;
let agility = 0.2 * skillpoints + 0.2 * xp;
let intel = 0.2 * skillpoints + 10 * xp;

document.write("<br>Chỉ số strength của bạn là " + strength);
document.write("<br>LEVEL UP! Chúc mừng bạn lên cấp 3! (XP + 200)");

level++;
xp = xp + 200;

let tennhap = prompt("Bạn tên gì?", "");
if (tennhap === name) {
    intel += 5;
    console.log("Chính xác! Bạn có trí nhớ rất tốt! intel +5!");
} else {
    intel -= 5;
    console.log("Tệ thật! Tên chính mình mà không nhớ sao?! intel -5!");
}

let luachon = prompt("Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát Thủ | c: Thợ Săn");
let phancap = "";

switch (luachon) {
    case "a":
        phancap = "Chiến Binh";
        strength += 15;
        agility -= 10;
        intel -= 5;
        break;
    case "b":
        phancap = "Sát Thủ";
        strength -= 15;
        agility += 10;
        intel += 5;
        break;
    case "c":
        phancap = "Thợ Săn";
        strength -= 15;
        intel += 15;
        break;
    default:
        // Giữ nguyên các biến, không cập nhật gì
        break;
}

level += 1;
xp += 700;
console.log("LEVEL UP! Chúc mừng bạn lên cấp 4! XP +700");

console.log("=== THÔNG TIN NHÂN VẬT ===");
console.log("Tên:", name);
console.log("Phân cấp:", phancap || "Chưa chọn");
console.log("Level:", level);
console.log("XP:", xp);
console.log("Strength:", strength);
console.log("Agility:", agility);
console.log("Intel:", intel);
/* ========================================================
Trước khi vào trận chiến, cần xem lại các chỉ số của bạn
và xem xét các thông tin của đối thủ.
======================================================== */
level = 5; // Đảm bảo bạn sẽ ở cấp độ 5
var health = level + 100; // Khi lượng máu <= 0 thì bạn sẽ chết
console.log(strength); // Quyết định mức sát thương
console.log(agility); // Quyết định xác suất né đòn
console.log(intel); // Quyết định xác suất chí mạng
/* ========================================================
Rồng Già
——–
Chậm chạp và yếu ớt hơn so với đồng loại, nhưng vẫn rất
nguy hiểm với khả năng phun lửa có thể gây sát thương chí
mạng rất cao
======================================================== */
var dragonHealth = 600;
var dragonStr = 100;
var dragonAgi = 15;
var dragonInt = 80;

// ========================================================
// Bài tập 5: Trò chơi Diệt Rồng
// ========================================================
let dangChienDau = true;
let luot = 1;

console.log("=== BẮT ĐẦU TRẬN CHIẾN DIỆT RỒNG ===");

while (dangChienDau) {
    console.log("--- Lượt " + luot + " ---");

    // 1. Anh Hùng tấn công trước
    let xacSuatNeRong = Math.random() * 100;
    if (xacSuatNeRong < dragonAgi) {
        console.log("Rồng đã né đòn thành công!");
    } else {
        let xacSuatChiMangAnhHung = Math.random() * 100;
        let satThuongAnhHung = strength;

        if (xacSuatChiMangAnhHung > intel) {
            satThuongAnhHung = strength * 2;
            console.log("Anh Hùng đánh CHÍ MẠNG gây " + satThuongAnhHung + " sát thương!");
        } else {
            console.log("Anh Hùng tấn công trúng Rồng gây " + satThuongAnhHung + " sát thương!");
        }

        dragonHealth -= satThuongAnhHung;
        console.log("Máu Rồng còn lại:", dragonHealth);
    }

    // Kiểm tra Rồng đã hết máu chưa
    if (dragonHealth <= 0) {
        dangChienDau = false;
        break;
    }

    // 2. Rồng tấn công sau
    let xacSuatNeAnhHung = Math.random() * 100;
    if (xacSuatNeAnhHung < agility) {
        console.log("Anh Hùng đã né đòn thành công!");
    } else {
        let xacSuatChiMangRong = Math.random() * 100;
        let satThuongRong = dragonStr;

        if (xacSuatChiMangRong > dragonInt) {
            satThuongRong = dragonStr * 2;
            console.log("Rồng phun lửa CHÍ MẠNG gây " + satThuongRong + " sát thương!");
        } else {
            console.log("Rồng tấn công trúng Anh Hùng gây " + satThuongRong + " sát thương!");
        }

        health -= satThuongRong;
        console.log("Máu Anh Hùng còn lại:", health);
    }

    // Kiểm tra Anh Hùng đã hết máu chưa
    if (health <= 0) {
        dangChienDau = false;
    }

    luot++;
}

// Kết quả trận chiến
if (dragonHealth <= 0) {
    level += 1;
    xp += 600;
    console.log('BATTLE WON! Chúc mừng bạn đã đạt danh hiệu “Dũng sĩ diệt Rồng”!');
    console.log("LEVEL UP! Chúc mừng bạn lên cấp 6! XP +600");
} else {
    console.log("GAME OVER! Bạn đã bị Rồng Già đánh bại!");
}
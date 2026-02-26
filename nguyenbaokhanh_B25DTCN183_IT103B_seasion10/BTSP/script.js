let squad = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
  { id: 3, name: "Le Van C", goals: 0, position: "DF" },
  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
  { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];

function showSquad() {
  if (squad.length === 0) {
    alert("Danh sach trong");
    return;
  }

  let output = "=== DANH SACH DOI BONG ===\n";
  squad.forEach(function (player) {
    output +=
      "Ma " +
      player.id +
      " - " +
      player.name +
      " (" +
      player.position +
      "): " +
      player.goals +
      " ban\n";
  });

  alert(output);
}

function addPlayer() {
  let name = prompt("Nhap ten cau thu:");
  let goals = Number(prompt("Nhap so ban thang:"));
  let position = prompt("Nhap vi tri:");

  let newPlayer = {
    id: squad.length > 0 ? squad[squad.length - 1].id + 1 : 1,
    name: name,
    goals: goals,
    position: position,
  };

  squad.push(newPlayer);
  alert("Da them cau thu moi");
}

function findPlayer() {
  let id = Number(prompt("Nhap ID can tim:"));

  let player = squad.find(function (p) {
    return p.id === id;
  });

  if (player) {
    alert(
      "Ma " +
        player.id +
        " - " +
        player.name +
        " (" +
        player.position +
        "): " +
        player.goals +
        " ban",
    );
  } else {
    alert("Khong tim thay");
  }
}

function updateGoals() {
  let id = Number(prompt("Nhap ID cau thu vua ghi ban:"));

  let player = squad.find(function (p) {
    return p.id === id;
  });

  if (player) {
    player.goals += 1;
    alert(
      "Da cap nhat: " +
        player.name +
        " hien co " +
        player.goals +
        " ban thang.",
    );
  } else {
    alert("Khong tim thay");
  }
}

function deletePlayer() {
  let id = Number(prompt("Nhap ID cau thu can xoa:"));

  let index = squad.findIndex(function (p) {
    return p.id === id;
  });

  if (index !== -1) {
    let removed = squad.splice(index, 1);
    alert("Da chuyen nhuong cau thu " + removed[0].name);
  } else {
    alert("Khong tim thay");
  }
}

while (true) {
  let choice = prompt(
    "--- FOOTBALL MANAGER PRO ---\n\n" +
      "1. Xem đội hình\n" +
      "2. Thêm cầu thủ\n" +
      "3. Tìm kiếm (theo ID)\n" +
      "4. Cập nhật bàn thắng\n" +
      "5. Xóa cầu thủ (Chuyển nhượng)\n" +
      "0. Thoát\n\n" +
      "Vui lòng chọn (1-5):",
  );

  switch (choice) {
    case "1":
      showSquad();
      break;
    case "2":
      addPlayer();
      break;
    case "3":
      findPlayer();
      break;
    case "4":
      updateGoals();
      break;
    case "5":
      deletePlayer();
      break;
    case "0":
      alert("Tam biet!");
      break;
    default:
      alert("Lua chon khong hop le");
  }

  if (choice === "0") {
    break;
  }
}

const BASE_URL = "http://localhost:3000/api/users";

// Lưu ý: Cần chạy role.test.js trước để có Role ID
// Hoặc thay ROLE_ID bên dưới bằng ID role thực tế trong DB

let ROLE_ID = null;

async function getRoleId() {
    const res = await fetch("http://localhost:3000/api/roles");
    const data = await res.json();
    if (data.data && data.data.length > 0) {
        ROLE_ID = data.data[0]._id;
        console.log("📌 Sử dụng Role ID:", ROLE_ID);
    } else {
        console.log("⚠️  Không tìm thấy role nào. Hãy chạy role.test.js trước.");
    }
}

async function testCreateUser() {
    console.log("\n=== TEST: Tạo User ===");
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: "nghiaom",
            password: "123456",
            email: "nghia@example.com",
            fullName: "Trung Nghia",
            role: ROLE_ID,
        }),
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
    return data.data?._id;
}

async function testCreateUser2() {
    console.log("\n=== TEST: Tạo User 2 ===");
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: "testuser",
            password: "abcdef",
            email: "test@example.com",
            fullName: "Test User",
            role: ROLE_ID,
        }),
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
    return data.data?._id;
}

async function testGetAllUsers() {
    console.log("\n=== TEST: Lấy tất cả Users ===");
    const res = await fetch(BASE_URL);
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Số lượng users:", data.data?.length);
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function testGetUserById(id) {
    console.log("\n=== TEST: Lấy User theo ID ===");
    const res = await fetch(`${BASE_URL}/${id}`);
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function testUpdateUser(id) {
    console.log("\n=== TEST: Cập nhật User ===");
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: "Trung Nghia (Updated)" }),
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function testDeleteUser(id) {
    console.log("\n=== TEST: Xoá mềm User ===");
    const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function testGetAllUsersAfterDelete() {
    console.log("\n=== TEST: Lấy tất cả Users sau khi xoá mềm ===");
    const res = await fetch(BASE_URL);
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Số lượng users còn lại:", data.data?.length);
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function main() {
    try {
        console.log("🚀 BẮT ĐẦU TEST USER API\n");

        // 0. Lấy Role ID từ DB
        await getRoleId();

        // 1. Tạo 2 users
        const userId1 = await testCreateUser();
        const userId2 = await testCreateUser2();

        // 2. Lấy tất cả users
        await testGetAllUsers();

        // 3. Lấy user theo ID
        if (userId1) await testGetUserById(userId1);

        // 4. Cập nhật user
        if (userId1) await testUpdateUser(userId1);

        // 5. Xoá mềm user 2
        if (userId2) await testDeleteUser(userId2);

        // 6. Lấy lại tất cả users (user 2 đã bị xoá mềm)
        await testGetAllUsersAfterDelete();

        console.log("\n✅ HOÀN THÀNH TEST USER API");
    } catch (error) {
        console.error("❌ Lỗi:", error.message);
    }
}

main();

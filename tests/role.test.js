const BASE_URL = "http://localhost:3000/api/roles";

async function testCreateRole() {
    console.log("\n=== TEST: Tạo Role ===");
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Admin", description: "Quản trị viên" }),
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
    return data.data?._id;
}

async function testCreateRole2() {
    console.log("\n=== TEST: Tạo Role 2 ===");
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "User", description: "Người dùng thường" }),
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
    return data.data?._id;
}

async function testGetAllRoles() {
    console.log("\n=== TEST: Lấy tất cả Roles ===");
    const res = await fetch(BASE_URL);
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function testGetRoleById(id) {
    console.log("\n=== TEST: Lấy Role theo ID ===");
    const res = await fetch(`${BASE_URL}/${id}`);
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function testUpdateRole(id) {
    console.log("\n=== TEST: Cập nhật Role ===");
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: "Quản trị viên hệ thống (đã cập nhật)" }),
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function testDeleteRole(id) {
    console.log("\n=== TEST: Xoá mềm Role ===");
    const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function testGetAllRolesAfterDelete() {
    console.log("\n=== TEST: Lấy tất cả Roles sau khi xoá mềm ===");
    const res = await fetch(BASE_URL);
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Số lượng roles còn lại:", data.data?.length);
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function main() {
    try {
        console.log("🚀 BẮT ĐẦU TEST ROLE API\n");

        // 1. Tạo 2 roles
        const roleId1 = await testCreateRole();
        const roleId2 = await testCreateRole2();

        // 2. Lấy tất cả roles
        await testGetAllRoles();

        // 3. Lấy role theo ID
        if (roleId1) await testGetRoleById(roleId1);

        // 4. Cập nhật role
        if (roleId1) await testUpdateRole(roleId1);

        // 5. Xoá mềm role 2
        if (roleId2) await testDeleteRole(roleId2);

        // 6. Lấy lại tất cả roles (role 2 đã bị xoá mềm, không hiển thị)
        await testGetAllRolesAfterDelete();

        console.log("\n✅ HOÀN THÀNH TEST ROLE API");
    } catch (error) {
        console.error("❌ Lỗi:", error.message);
    }
}

main();

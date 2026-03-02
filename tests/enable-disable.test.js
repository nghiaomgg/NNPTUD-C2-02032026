const BASE_URL = "http://localhost:3000/api/users";

async function testEnableUser() {
    console.log("\n=== TEST: Enable User ===");
    const res = await fetch(`${BASE_URL}/enable`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: "nghia@example.com",
            username: "nghiaom",
        }),
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
    console.log("➡️  User status:", data.data?.status, "(expected: true)");
}

async function testDisableUser() {
    console.log("\n=== TEST: Disable User ===");
    const res = await fetch(`${BASE_URL}/disable`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: "nghia@example.com",
            username: "nghiaom",
        }),
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
    console.log("➡️  User status:", data.data?.status, "(expected: false)");
}

async function testEnableWithWrongInfo() {
    console.log("\n=== TEST: Enable với thông tin sai ===");
    const res = await fetch(`${BASE_URL}/enable`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: "wrong@example.com",
            username: "wronguser",
        }),
    });
    const data = await res.json();
    console.log("Status:", res.status, "(expected: 404)");
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function testEnableMissingFields() {
    console.log("\n=== TEST: Enable thiếu trường ===");
    const res = await fetch(`${BASE_URL}/enable`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "nghia@example.com" }),
    });
    const data = await res.json();
    console.log("Status:", res.status, "(expected: 400)");
    console.log("Response:", JSON.stringify(data, null, 2));
}

async function main() {
    try {
        console.log("🚀 BẮT ĐẦU TEST ENABLE / DISABLE API\n");

        // 1. Enable user (email + username đúng → status = true)
        await testEnableUser();

        // 2. Disable user (email + username đúng → status = false)
        await testDisableUser();

        // 3. Enable với thông tin sai → 404
        await testEnableWithWrongInfo();

        // 4. Enable thiếu trường → 400
        await testEnableMissingFields();

        console.log("\n✅ HOÀN THÀNH TEST ENABLE / DISABLE API");
    } catch (error) {
        console.error("❌ Lỗi:", error.message);
    }
}

main();

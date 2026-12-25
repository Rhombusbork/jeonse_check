// Node test of docs/app.js pure functions. Run: node tools/test_app.js
const assert = require("assert");
const { findSecrets, maskSecrets, gradeScenario } = require("../docs/app.js");
const t = (name, f) => { try { f(); console.log("ok  " + name); } catch (e) { console.log("FAIL " + name + ": " + e.message); process.exitCode = 1; } };
t("주민번호 하이픈", () => assert.strictEqual(maskSecrets("번호 900101-1234567 끝"), "번호 900101-1****** 끝"));
t("주민번호 붙여쓰기", () => assert.strictEqual(maskSecrets("9001012234567"), "900101-2******"));
t("전화번호", () => assert.strictEqual(maskSecrets("010-1234-5678"), "010-****-5678"));
t("전화번호 붙여쓰기", () => assert.strictEqual(maskSecrets("01012345678"), "010-****-5678"));
t("계좌 하이픈", () => assert.strictEqual(maskSecrets("국민 123-45-6789012"), "국민 ***-**-***9012"));
t("계좌 긴 숫자", () => assert.strictEqual(maskSecrets("110123456789"), "********6789"));
t("종류 판별", () => assert.deepStrictEqual(findSecrets("900101-1234567 / 010-1111-2222").map(h => h.kind), ["주민등록번호", "전화번호"]));
t("날짜·금액은 그대로", () => { const s = "2026-12-25 잔금 2억 9천만 원, 보증금 290000000원, 750312"; assert.strictEqual(findSecrets(s).length, 0); assert.strictEqual(maskSecrets(s), s); });
t("이미 가린 것은 다시 안 잡음", () => assert.strictEqual(findSecrets("900101-1******").length, 0));
t("가린 뒤 다시 경고 없음", () => assert.strictEqual(findSecrets(maskSecrets("900101-1234567 010-1234-5678 123-45-6789012")).length, 0));
t("13자리는 주민번호로 더 안전하게", () => assert.strictEqual(findSecrets("9001012234567")[0].kind, "주민등록번호"));
t("채점", () => assert.deepStrictEqual(gradeScenario([{ a: "맞음" }, { a: "다름" }], { 0: "맞음", 1: "모름" }), { right: 1, total: 2 }));
const { splitList } = require("../docs/app.js");
t("목록 나누기: 괄호·따옴표 안 쉼표는 그대로", () => assert.deepStrictEqual(splitList("가(나, 다), 특약 “라, 마”, 바."), ["가(나, 다)", "특약 “라, 마”", "바"]));
t("목록 나누기: 쉼표 없으면 한 덩어리", () => assert.deepStrictEqual(splitList("보증보험."), ["보증보험"]));

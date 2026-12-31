/* أثر أخضر — تحديث سنة التذييل (كان سكربتًا مضمّنًا في الصفحات؛ فُصل ليتوافق مع سياسة أمان المحتوى CSP) */
document.querySelectorAll("#currentYear").forEach(el => { el.textContent = String(new Date().getFullYear()); });

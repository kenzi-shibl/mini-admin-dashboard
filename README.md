# 🚀 Mini Admin Dashboard

Mini Admin Dashboard مشروع صغير معمول كأنه طلب فريلانس، باستخدام:
- **HTML, CSS**
- **JavaScript, jQuery**
- **DataTables**
- **Animate.css**
- **Toastr.js**
- **JSONPlaceholder API**

---

## 📌 Features

### 🏠 Dashboard
- عرض إحصائيات (Users / Posts / Comments).
- عرض آخر 5 Posts.
- زر **Dark/Light Mode**.
- Loader عند تحميل الصفحة.

### 👥 Users Page
- جدول Users بـ **DataTables**.
- عرض بيانات من API.
- تعديل / حذف User محليًا.
- ⭐ مفضلة (تتحفظ في LocalStorage).
- إشعارات Toastr لكل عملية.

### ⭐ Favorites Page
- جدول باليوزرز اللي اتعمل لهم ⭐ من Users Page.
- البيانات من LocalStorage.

### 📝 Posts Page
- بحث حي (Live Search).
- إضافة / تعديل / حذف Post (محليًا).
- عرض التعليقات (Comments) من API.
- Loader عند التحميل.
- دعم **Dark/Light Mode**.

---

## 🔗 APIs Used
- Users ➝ https://jsonplaceholder.typicode.com/users  
- Posts ➝ https://jsonplaceholder.typicode.com/posts  
- Comments ➝ https://jsonplaceholder.typicode.com/comments?postId={id}  

---

## ⚡ How to Run
1. نزلي المشروع على جهازك.
2. افتحيه في **VS Code** أو أي محرر.
3. افتحي `index.html` في المتصفح (Double Click أو Live Server).
4. تنقلي بين الصفحات:  
   - Dashboard → `index.html`  
   - Users → `users.html`  
   - Favorites → `favorites.html`  
   - Posts → `posts.html`  

---

## 📦 Libraries Used
- [jQuery](https://jquery.com/)  
- [DataTables](https://datatables.net/)  
- [Toastr](https://codeseven.github.io/toastr/)  
- [Animate.css](https://animate.style/)  

---

## ✨ الهدف
المشروع معمول كـ **mini freelancing task** يوضح مهارات:
- التعامل مع APIs
- jQuery + DOM Manipulation
- DataTables
- Toastr Notifications
- LocalStorage
- تصميم Dashboard بسيط مع Light/Dark Mode

// users.js
const USERS_API = "https://jsonplaceholder.typicode.com/users";
let table; // DataTable object

// تحميل البيانات
async function loadUsers() {
    try {
        const res = await fetch(USERS_API);
        let users = await res.json();

        // المفضلة من localStorage
        let favs = JSON.parse(localStorage.getItem("favUsers") || "[]");

        // لو الجدول موجود قبل كدا امسحيه
        if ($.fn.DataTable.isDataTable("#usersTable")) {
            $("#usersTable").DataTable().destroy();
        }

        // اعادة بناء الجدول
        table = $("#usersTable").DataTable({
            data: users,
            columns: [
                { data: "id" },
                { data: "name" },
                { data: "email" },
                { data: "company.name" },
                {
                    data: null,
                    render: function (row) {
                        const isFav = favs.includes(row.id);
                        return `<button class="fav-btn" data-id="${row.id}">
                      <i class="${isFav ? "fas" : "far"} fa-star"></i>
                    </button>`;
                    },
                },
                {
                    data: null,
                    render: function (row) {
                        return `
              <button class="edit-btn" data-id="${row.id}">✏️</button>
              <button class="del-btn" data-id="${row.id}">🗑️</button>
            `;
                    },
                },
            ],
        });
    } catch (err) {
        console.error(err);
        toastr.error("❌ Failed to load users");
    }
}

// عند تحميل الصفحة
$(document).ready(function () {
    loadUsers();

    // ✅ إضافة/إزالة من المفضلة
    $("#usersTable").on("click", ".fav-btn", function () {
        const id = +$(this).data("id");
        let favs = JSON.parse(localStorage.getItem("favUsers") || "[]");

        if (favs.includes(id)) {
            favs = favs.filter((f) => f !== id);
            $(this).find("i").removeClass("fas").addClass("far");
            toastr.info("Removed from favorites");
        } else {
            favs.push(id);
            $(this).find("i").removeClass("far").addClass("fas");
            toastr.success("Added to favorites");
        }

        localStorage.setItem("favUsers", JSON.stringify(favs));
    });

    // ✅ حذف يوزر (محليًا)
    $("#usersTable").on("click", ".del-btn", function () {
        const id = +$(this).data("id");
        toastr.warning("Deleted user ID " + id + " (local only)");
        table.row($(this).parents("tr")).remove().draw();
    });

    // ✅ تعديل (مبدئي: بس هيعرض Alert)
    $("#usersTable").on("click", ".edit-btn", function () {
        const id = +$(this).data("id");
        toastr.info("Edit user ID " + id + " (coming soon...)");
    });
});

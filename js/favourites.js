$(document).ready(function () {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.length === 0) {
        $("main").html("<p>No favorite users yet ⭐</p>");
        return;
    }

    $("#favoritesTable").DataTable({
        data: favorites,
        columns: [
            { title: "ID", data: "id" },
            { title: "Name", data: "name" },
            { title: "Email", data: "email" },
            { title: "Company", data: "company.name" },
        ],
    });

    toastr.info("Loaded favorite users");
});

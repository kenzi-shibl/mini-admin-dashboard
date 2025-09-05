// ===== Loader =====
$(document).ready(function () {
    $("#loader").show();
    setTimeout(() => {
        $("#loader").fadeOut();
    }, 1000);
});

// ===== Dark/Light Mode =====
$("#toggle-theme").on("click", function () {
    $("body").toggleClass("dark");
    let mode = $("body").hasClass("dark") ? "Dark" : "Light";
    toastr.success(`Switched to ${mode} Mode`);
});

// ===== Toastr Options =====
toastr.options = {
    closeButton: true,
    progressBar: true,
    positionClass: "toast-bottom-right",
    timeOut: "2000",
};

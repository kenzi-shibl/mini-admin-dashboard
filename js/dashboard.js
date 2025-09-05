// ===== Fetch Dashboard Stats =====
$(document).ready(function () {
    // Users Count
    $.get("https://jsonplaceholder.typicode.com/users", function (users) {
        $("#usersCount").text(users.length);
    });

    // Posts Count
    $.get("https://jsonplaceholder.typicode.com/posts", function (posts) {
        $("#postsCount").text(posts.length);

        // Latest 5 Posts
        let latest = posts.slice(-5);
        latest.forEach((post) => {
            $("#latestPosts").append(`<li>${post.title}</li>`);
        });
    });

    // Comments Count
    $.get("https://jsonplaceholder.typicode.com/comments", function (comments) {
        $("#commentsCount").text(comments.length);
    });
});

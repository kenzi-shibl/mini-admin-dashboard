$(document).ready(function () {
    let posts = [];

    // ✅ Load Posts from API
    $.get("https://jsonplaceholder.typicode.com/posts", function (data) {
        posts = data.slice(0, 20); // نجيب أول 20 Post بس
        renderPosts(posts);
    });

    // ✅ Render Posts
    function renderPosts(list) {
        $("#postsContainer").empty();
        list.forEach((post) => {
            $("#postsContainer").append(`
        <div class="post-card" data-id="${post.id}">
          <h3>${post.title}</h3>
          <p>${post.body}</p>
          <button class="view-comments">💬 Comments</button>
          <button class="edit-post">✏️ Edit</button>
          <button class="delete-post">🗑️ Delete</button>
        </div>
      `);
        });
    }

    // ✅ Search live
    $("#searchPost").on("keyup", function () {
        const keyword = $(this).val().toLowerCase();
        const filtered = posts.filter((p) =>
            p.title.toLowerCase().includes(keyword)
        );
        renderPosts(filtered);
    });

    // ✅ Add Post
    $("#addPostForm").on("submit", function (e) {
        e.preventDefault();
        const newPost = {
            id: Date.now(),
            title: $("#postTitle").val(),
            body: $("#postBody").val(),
        };
        posts.unshift(newPost); // نحطه في الأول
        renderPosts(posts);
        toastr.success("✅ Post added (local only)");
        this.reset();
    });

    // ✅ Delete Post
    $(document).on("click", ".delete-post", function () {
        const id = $(this).closest(".post-card").data("id");
        posts = posts.filter((p) => p.id !== id);
        renderPosts(posts);
        toastr.warning("🗑️ Post deleted (local only)");
    });

    // ✅ Edit Post
    $(document).on("click", ".edit-post", function () {
        const id = $(this).closest(".post-card").data("id");
        const post = posts.find((p) => p.id === id);
        const newTitle = prompt("Edit title:", post.title);
        const newBody = prompt("Edit body:", post.body);

        if (newTitle && newBody) {
            post.title = newTitle;
            post.body = newBody;
            renderPosts(posts);
            toastr.info("✏️ Post updated (local only)");
        }
    });

    // ✅ View Comments
    $(document).on("click", ".view-comments", function () {
        const id = $(this).closest(".post-card").data("id");
        $.get(`https://jsonplaceholder.typicode.com/comments?postId=${id}`, function (comments) {
            let commentsHtml = comments
                .map((c) => `<p><b>${c.email}:</b> ${c.body}</p>`)
                .join("");
            toastr.info("Loaded comments in console");
            console.log("💬 Comments for Post " + id, comments);
            alert("Comments:\n\n" + comments.map((c) => c.body).join("\n\n"));
        });
    });
});
$(document).ready(function () {
    let posts = [];

    // ✅ Loader يظهر الأول
    $("#loader").removeClass("hidden");

    // ✅ Load Posts from API
    $.get("https://jsonplaceholder.typicode.com/posts", function (data) {
        posts = data.slice(0, 20); // نجيب أول 20 Post بس
        renderPosts(posts);
        $("#loader").addClass("hidden"); // نخفي اللودر بعد التحميل
    });

    // ✅ Render Posts
    function renderPosts(list) {
        $("#postsContainer").empty();
        list.forEach((post) => {
            $("#postsContainer").append(`
        <div class="post-card" data-id="${post.id}">
          <h3>${post.title}</h3>
          <p>${post.body}</p>
          <button class="view-comments">💬 Comments</button>
          <button class="edit-post">✏️ Edit</button>
          <button class="delete-post">🗑️ Delete</button>
        </div>
      `);
        });
    }

    // ✅ Dark/Light Mode
    $("#themeToggle").on("click", function () {
        $("body").toggleClass("dark");
        toastr.info("Theme switched");
    });

  // ✅ باقي الكود (Search, Add, Delete, Edit, Comments) زي ما هو
  ...
});

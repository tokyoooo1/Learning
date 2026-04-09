fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => response.json())
  .then((data) => {
    const posts = document.getElementById("posts");

    data.slice(0, 5).forEach((post) => {
      posts.innerHTML += `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <hr>
        `;
    });
  })
  .catch((error) => console.log(error));

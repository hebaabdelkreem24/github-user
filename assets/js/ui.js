export function displayUser(user){const card = document.querySelector("#userCard");
card.innarHTML = `
<img src="${user.avater_url}" width="150" alt="user image">
<h2>${user.name}</h2>
<p>${user.bio ?? "No Bio avaliable"}</p>
<p>${user.location ?? "unknown"}</p>
<p>publicrepos:${user.publicrepos}</p>
<p>followers${user.followers}</p>
<a href="${user.html_url}" target="_black">visit profile</a>`;

}
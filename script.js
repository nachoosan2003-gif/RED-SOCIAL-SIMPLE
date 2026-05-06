const urlBase= 'https://jsonplaceholder.typicode.com/posts'
let posts = [] // array vacio 


function getdata() {
    fetch(urlBase)
    .then(res => res.json())
    .then(data => {
        posts = data
        renderPostList()
    })
    .catch(error => console.log('Error al llamar a la API', error))
}

getdata()

function renderPostList(){
    const postList = document.getElementById('postlist');
    postList.innerHTML = '';
    posts.forEach(post => {
        const listItems = document.createElement('li');
        listItems.classList.add('postItem')
        listItems.innerHTML = `
        <strong>${post.title}</strong>
        <p>${post.body}</p>
        <button onclick="editPost(${post.id})">Editar</button>
        <button onclick="deletePost(${post.id})">Borrar</button>

        <div id="editForm-${post.id}" class"editForm" style="display:none">
            <label for="editTitle">Titulo: </label>
            <input type="text" id="editTitle-${post.id}" value="${post.title}" required></input>
            <label for="editBody">Comentario: </label>
            <textarea id="editBody-${post.id}" required>${post.body}</textarea>
            <button onclick="updatePost(${post.id})">Actualizar: </button>

        </div>
        `
        postList.appendChild(listItems)
    })
}


function postData() {
    const postTitleInput=document.getElementById('posttitle') 
    const postBodyInput = document.getElementById('postbody')
    const postTitle=postTitleInput.value 
    const postBody = postBodyInput.value

    if (postTitle.trim() == "" || postBody.trim() == ""){
        alert('los campos son obligatorios!!')
        return
    }


    fetch(urlBase, {
        method: 'POST',
        body: JSON.stringify({
            title: postTitle,
            body: postBody,
            userId: 1,
        }),
    headers: {
        'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then(res => res.json())
    .then(data=> {
        posts.unshift(data)
        renderPostList()
        postBodyInput.value = ''
        postTitleInput.value = ''
    })
    .catch(error => console.error('error al querer crear posteo: ', error))
}



function editPost(id) {
    const editForm = document.getElementById(`editForm-${id}`)
    editForm.style.display = (editForm.style.display == 'none') ? 'block' : 'none'
}



function updatePost(id) {
    const editTitle = document.getElementById(`editTitle-${id}`).value
    const editBody = document.getElementById(`editBody-${id}`).value
    fetch(`${urlBase}/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
            id: id,
            title: editTitle,
            body: editBody,
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then(res => res.json())
    .then(data => {
        const index = posts.findIndex(post => post.id === data.id)
        if (index != -1){
            posts[index] = data
        }else{
            alert('hubo un error al actualizar la informacion del posteo!!')
        }
        renderPostList()

    })
    .catch(error => console.error('error al querer actualizar: ', error))
}

function deletePost(id) {
    fetch(`${urlBase}/${id}`, {
    method: 'DELETE',
    })
    .then(res => {
        if (res.ok) {
            posts = posts.filter(post => post.id != id)
            renderPostList()
        }else{
            alert('no s epudo borrar el post')
        }
    })
        
    .catch(error => console.error('hubo un error: ', error))
}
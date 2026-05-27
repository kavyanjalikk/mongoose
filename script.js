const API = 'http://localhost:5000/users';

const form = document.getElementById('userForm');

const usersDiv = document.getElementById('users');


// FETCH USERS

async function fetchUsers(){

    const response = await fetch(API);

    const users = await response.json();

    usersDiv.innerHTML = '';

    users.forEach(user => {

        usersDiv.innerHTML += `

        <div class="user">

            <h3>${user.name}</h3>

            <p>Email: ${user.email}</p>

            <p>Age: ${user.age}</p>

            <div class="actions">

                <button 
                    class="fetch"
                    onclick="fetchSingleUser('${user._id}')"
                >
                    Fetch
                </button>

                <button 
                    class="update"
                    onclick="updateUser('${user._id}')"
                >
                    Update
                </button>

                <button 
                    class="delete"
                    onclick="deleteUser('${user._id}')"
                >
                    Delete
                </button>

            </div>

        </div>

        `;
    });

}


// INSERT USER

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const user = {

        name: document.getElementById('name').value,

        email: document.getElementById('email').value,

        age: document.getElementById('age').value
    };

    await fetch(API, {

        method:'POST',

        headers:{
            'Content-Type':'application/json'
        },

        body: JSON.stringify(user)

    });

    form.reset();

    fetchUsers();

});


// DELETE USER

async function deleteUser(id){

    await fetch(`${API}/${id}`, {

        method:'DELETE'
    });

    fetchUsers();

}


// UPDATE USER

async function updateUser(id){

    const newName = prompt('Enter New Name');

    const newEmail = prompt('Enter New Email');

    const newAge = prompt('Enter New Age');

    await fetch(`${API}/${id}`, {

        method:'PUT',

        headers:{
            'Content-Type':'application/json'
        },

        body: JSON.stringify({

            name:newName,

            email:newEmail,

            age:newAge
        })

    });

    fetchUsers();

}


// FETCH SINGLE USER

async function fetchSingleUser(id){

    const response = await fetch(`${API}/${id}`);

    const user = await response.json();

    alert(

`Name: ${user.name}
Email: ${user.email}
Age: ${user.age}`

    );

}


// INITIAL FETCH

fetchUsers();
let writeToken;

function write(url, data) {
    if (!writeToken) writeToken = prompt('Enter the admin token', '');
    if (!writeToken) return Promise.resolve({ data: { status: 'error' } });
    return fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + writeToken,
        },
        body: JSON.stringify(data),
    }).then(async response => {
        if (response.status === 401) writeToken = undefined;
        return { data: await response.json() };
    }).catch(() => ({ data: { status: 'error' } }));
}

Vue.createApp({
    data() {
        return { persons: [] };
    },

    methods: {
        addPerson: function(value) {
            let that = this;
            let newValue = prompt("Нове ім'я", '');
            if (newValue === null) return;
            let nameArray = newValue.trim().split(/\s+/);
            write('/addPerson', {
                    name: nameArray[0],
                    sName: nameArray[1]
                })
                .then(function(response) {
                    if (response.data.status == "error"){
                        alert("Error")
                    }
                    else{
                        that.persons = response.data.data
                    }
                })
        },
        editPerson: function(person) {
            let that = this;
            let newValue = prompt("Нове ім'я", person.name + ' ' + person.sName);
            if (newValue === null) return;
            let nameArray = newValue.trim().split(/\s+/);
            write('/editPerson', {
                       name: nameArray[0],
                    sName: nameArray[1],
                    id: person.id
                })
                .then(function(response) {
                    console.log(response)
                    if (response.data.status == "error"){
                        alert("Error")
                    }
                    else{
                        that.persons = response.data.data
                    }
                })
        },
        deletePerson: function(id){
            let that = this;
            write('/deletePerson', {
                    id: id
                })
                .then(function(response) {
                    if (response.data.status == "error"){
                        alert("Error")
                    }
                    else{
                        that.persons = response.data.data
                    }
                })
        }
    },

    created: function() {
        let that = this;
        fetch('/getPersons').then(async response => ({ data: await response.json() }))
            .then(function(response) {
                that.persons = response.data.data
            })
    }
}).mount('#main');

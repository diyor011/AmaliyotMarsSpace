let studets = [
    {
        id: 1,
        names: 'Elka ',
        surname: 'baxa',
        age: 14,
        coins: 200,
        energy: 500,
        img: 'https://www.wellnews.ru/uploads/posts/2025-03/1740862866_bloger-wengallbi_-foto-socialnye-seti.jpg',
        position: 'bot1',
        reyting: ' ⭐⭐⭐',
        group: 2879,
        teacherName: 'TambiMasayev',
        course: 'html css js ',
        login: 'elka07',
        password: 81080

    },
    {
        id: 2,
        names: 'pokemon ',
        surname: 'pikachu',
        age: 15,
        coins: 10,
        energy: 200,
        img: 'https://www.wellnews.ru/uploads/posts/2025-03/1740862866_bloger-wengallbi_-foto-socialnye-seti.jpg',
        position: 'bot2',
        reyting: ' ⭐',
        group: 2879,
        teacherName: 'TambiMasayev',
        course: 'exel',
        login: 'pikachu07',
        password: 12345,



    },
    {
        id: 3,
        names: 'Anime ',
        surname: 'Sakura',
        age: 15,
        coins: 200,
        energy: 900,
        img: 'https://www.wellnews.ru/uploads/posts/2025-03/1740862866_bloger-wengallbi_-foto-socialnye-seti.jpg',
        position: 'bot3',
        reyting: ' ⭐⭐⭐⭐',
        group: 2879,
        teacherName: 'TambiMasayev',
        course: 'html css js ',
        login: 'sakura07',
        password: 54321



    },
    {
        id: 4,
        names: 'Professor ',
        surname: 'Usmanov',
        age: 15,
        coins: 1,
        energy: 590,
        img: 'https://www.wellnews.ru/uploads/posts/2025-03/1740862866_bloger-wengallbi_-foto-socialnye-seti.jpg',
        position: 'Bot4',
        reyting: ' ⭐',
        group: 2879,
        teacherName: 'TambiMasayev',
        course: '1c ',
        login: 'usmanov07',
        password: 11111


    },
        {
        id: 5,
        names: 'Hamidulla ',
        surname: 'Sunnatillaev',
        age: 14,
        coins: 242,
        energy: 6217,
        img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY8HUS1Yzq9yh-UUdJ_UDkqllfa-vdWhpu_Q&s',
        position: 'Pro',
        reyting: ' ⭐⭐⭐⭐⭐',
        group: 2879,
        teacherName: 'TambiMasayev',
        course: '1c ',
        login: 'sunnatillaev',
        password:   123456 


    }
]




function login() {
    let passwordid = document.querySelector('#password')
    let Loginid = document.querySelector('.input')
    let btn = document.querySelector('.last-button')
    btn.addEventListener('click', () => {
        let loginValue = Loginid.value
        let paswordValue = passwordid.value
        let found = studets.find((e) => e.login === loginValue && e.password === +paswordValue)
        console.log(found);
        if (!found) {
            passwordid.style.border = '2px solid red'
            Loginid.style.border = '2px solid red'
            let eroor = document.querySelector('.eroor')
            eroor.innerHTML = 'Login yoki parol xato'
            setTimeout(() => {
                passwordid.style.border = 'none'
                Loginid.style.border = 'none'
                eroor.innerHTML = ''
            }, 3000)
        } else {
            let local = localStorage.setItem('users', JSON.stringify(found))
            console.log(local);
            window.location.href = './about.html'

        }
    })

}

login()
function calculateAge(userDate) {
    const date = new Date();

    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();

    const birthDate = new Date(userDate);

    const birthYear = birthDate.getFullYear();
    const birthMonth = birthDate.getMonth();
    const birthDay = birthDate.getDate();

    let ageYear = year - birthYear;
    let ageMonth = month - birthMonth;
    let ageDay = day - birthDay;

    if (ageDay < 0) {
        ageMonth--;
        ageDay += new Date(year, month, 0).getDate();
    }

    if (ageMonth < 0) {
        ageYear--;
        ageMonth += 12;
    }

    return {
        years: ageYear,
        months: ageMonth,
        days: ageDay
    };
}


function displayAge(age) {
    const ageHtml = `
        <p>
            You are 
            <span class="yellow">${age.years}</span> years,
            <span class="yellow">${age.months}</span> months, and
            <span class="yellow">${age.days}</span> days old.
        </p>
    `;

    document.querySelector('.result').innerHTML = ageHtml;
}


document.querySelector('.calc-button')
    .addEventListener('click', (event) => {
        event.preventDefault();

        const userDate = document.querySelector('.js-input').value;

        if(!validateInput(userDate)){
            return;
        }

        const age = calculateAge(userDate);

        displayAge(age);
    });

function validateInput(userDate) {
    if (!userDate) {
        alert('Please enter your birthday.');
        return false;
    }

    const birthDate = new Date(userDate);
    const today = new Date();

    if (birthDate > today) {
        alert('Input Not Valid!')
        return false
    }

    return true
}

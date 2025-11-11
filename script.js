
const cvData = {
    contact: {
        email: "juanwin21@gmail.com", 
        phone: "+34 000 00 00 00" 
    },
    experience: [
        { title: "Community Manager", dates: "Oct 2023 - Oct 2025" },
        { title: "Internship", dates: "Mar 2022 - Nov 2022" }
    ],
    education: [
        { title: "Masters Degree in Business Analytics", dates: "Oct 2025 - Current" },
        { title: "Bachelors Degree in International Relations", dates: "Sept 2018 - Aug 2023" },
        { title: "Highschool", dates: "Aug 2009 - Apr 2017" }
    ],
    skills: [
        { title: "Languages", dates: "German, Spanish, English, Dutch, Latin" },
        { title: "Others", dates: "Python, Javascript, CSS, Github, Excel, Salesforce, Power Bi, Microsoft Office" },
    ]
};


function populateSection(dataArray, sectionId) {
    const sectionElement = document.getElementById(sectionId);

    dataArray.forEach(item => {
        const entryDiv = document.createElement('div');
        entryDiv.classList.add('entry');

        const titleSpan = document.createElement('span');
        titleSpan.classList.add('entry-title');
        titleSpan.textContent = item.title;

        const dateSpan = document.createElement('span');
        dateSpan.classList.add('entry-date');
        dateSpan.textContent = item.dates;

        entryDiv.appendChild(titleSpan);
        entryDiv.appendChild(dateSpan);
        sectionElement.appendChild(entryDiv);
    });
}


function populateContactInfo() {
    
    document.getElementById('mail').textContent = cvData.contact.email;
    document.getElementById('phone').textContent = cvData.contact.phone;
}


document.addEventListener('DOMContentLoaded', () => {
    populateContactInfo();
    populateSection(cvData.experience, 'experience-section');
    populateSection(cvData.education, 'education-section');
    populateSection(cvData.skills, 'skills-section');
});
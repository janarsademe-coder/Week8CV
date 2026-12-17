const fNameSpan = document.querySelector('#fName');
const lNameSpan = document.querySelector('#lName');
const ageSpan = document.querySelector('#age');
const emailSpan = document.querySelector('#email');
const skillsList = document.querySelector('#skills');

function addEntry(list, title, description) {
  const li = document.createElement('li');
  const strong = document.createElement('strong');
  strong.textContent = title;
  li.appendChild(strong);
  li.append(description);
  list.appendChild(li);
}

window.onload = () => {
  fetch('person.json')
    .then(response => {
      if (!response.ok) throw new Error('CV andmete laadimine ebaõnnestus');
      return response.json();
    })
    .then(data => {
      fNameSpan.textContent = data.fName;
      lNameSpan.textContent = data.lName;
      ageSpan.textContent = data.age;
      emailSpan.textContent = data.email;
      document.title = data.fName + ' ' + data.lName + ' | CV';
      document.querySelector('#role').textContent = data.role;
      document.querySelector('#about').textContent = data.about;
      document.querySelector('#phone').textContent = data.phone;
      document.querySelector('#location').textContent = data.location;

      for (let i = 0; i < data.education.length; i++) {
        const item = data.education[i];
        addEntry(document.querySelector('#education'), item.school, item.description);
      }

      for (let i = 0; i < data.experience.length; i++) {
        const job = data.experience[i];
        addEntry(document.querySelector('#experience'), job.company + ' (' + job.period + ')', job.position);
      }

      for (let i = 0; i < data.skills.length; i++) {
        const li = document.createElement('li');
        li.textContent = data.skills[i];
        skillsList.appendChild(li);
      }

      for (let i = 0; i < data.languages.length; i++) {
        const li = document.createElement('li');
        li.textContent = data.languages[i];
        skillsList.appendChild(li);
      }

      document.querySelector('#cv').hidden = false;
      document.querySelector('#status').hidden = true;
    })
    .catch(() => {
      document.querySelector('#status').textContent = 'CV andmeid ei saanud laadida. Palun värskenda lehte.';
    });
};

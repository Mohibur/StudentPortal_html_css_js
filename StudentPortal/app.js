const form = document.getElementById('studentForm');
const tableBody = document.querySelector('#studentTable tbody');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const course = document.getElementById('course').value.trim();
  const marks = parseInt(document.getElementById('marks').value);

  if (isNaN(marks) || marks < 0 || marks > 100) {
    alert('⚠️ Please enter valid marks between 0 and 100.');
    return;
  }

  const grade = marks >= 90 ? 'A+' :
                marks >= 80 ? 'A' :
                marks >= 70 ? 'B' :
                marks >= 60 ? 'C' : 'D';

  const row = document.createElement('tr');
  row.innerHTML = `<td>${name}</td><td>${course}</td><td>${marks}</td><td>${grade}</td>`;
  tableBody.appendChild(row);

  form.reset();
});

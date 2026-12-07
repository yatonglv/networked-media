const radios = document.querySelectorAll('input[name="stamp"]');
const groups = document.querySelectorAll('.openings');
const chosenStamp = document.querySelector('#chosen-stamp');
const textarea = document.querySelector('textarea[name="text"]');
const openingButtons = document.querySelectorAll('.opening');

// show the chosen stamp on the postcard + its opening lines
function showStamp(id) {
  chosenStamp.src = '/public/images/stamps/' + id + '.png';
  groups.forEach((group) => {
    if (group.dataset.stamp === id) {
      group.classList.add('show');
    } else {
      group.classList.remove('show');
    }
  });
}

// when a stamp is picked
radios.forEach((radio) => {
  radio.addEventListener('change', () => {
    showStamp(radio.value);
  });
});

// when an opening line is clicked, put it in the first line 
  button.addEventListener('click', () => {
    textarea.value = button.dataset.line.replace('…', ' ');
    textarea.focus();
  });

showStamp(document.querySelector('input[name="stamp"]:checked').value);


      let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
}


/*radio button expand collapse*/
const ssCards = document.querySelectorAll('.ss-card');

function toggleCard(selectedCard) {
            ssCards.forEach(card => {
                const radioInput = card.querySelector('.ss-radio');
                
                if (card === selectedCard) {
                    // Expand selected card
                    card.classList.add('selected');
                    radioInput.checked = true;
                } else {
                    // Collapse other cards
                    card.classList.remove('selected');
                }
            });
        }

ssCards.forEach((card) => {
  card.addEventListener('click', function(){
    const radioBtn = this.querySelector('.ss-radio');
    if(radioBtn.checked === true){
      //console.log(this);
      toggleCard(this)
    }
  })
});


//accordion section code
var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  //console.log(acc[i])
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
      this.setAttribute('aria-expanded', 'false');
    } else {
      panel.style.display = "block";
      this.setAttribute('aria-expanded', 'true');
    }
  });
}

//mobile navigation toggle code
 const button = document.querySelector('.menu-toggle');
  const menu = document.getElementById('main-menu');
  const mainTitleContent = document.querySelector('.main-title-content');

  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';

    button.setAttribute('aria-expanded', !isOpen);
    button.setAttribute(
      'aria-label',
      isOpen ? 'Open main menu' : 'Close main menu'
    );
    console.log(menu)
    isOpen ? menu.classList.remove('open') : menu.classList.add('open');
    mainTitleContent.style.opacity = isOpen ? '1' : '0';

    menu.hidden = isOpen;
  });

  // Close menu with ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      button.click();
      button.focus();
    }
  });
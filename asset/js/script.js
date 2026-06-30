// $(document).ready(function () {
//   let index = 0;
//   const slideWidth = 110;
//   const totalSlides = $('.slide').length - 3;

//   $('#next').click(function () {
//       if (index < totalSlides) {
//           index++;
//           $('.slider').css('transform', `translateX(-${index * slideWidth}px)`);
//       }
//   });

//   $('#prev').click(function () {
//       if (index > 0) {
//           index--;
//           $('.slider').css('transform', `translateX(-${index * slideWidth}px)`);
//       }
//   });

//   $('.slide').hover(function () {
//       $(this).css('background-color', $(this).data('color'));
//   }, function () {
//       $(this).css('background-color', '#ddd');
//   });
// });
// counter section js
let count = document.querySelectorAll(".count")
let arr = Array.from(count)



arr.map(function(item){
  let startnumber = 0

  function counterup(){
  startnumber++
  item.innerHTML= startnumber
   
  if(startnumber == item.dataset.number){
      clearInterval(stop)
  }
}

let stop =setInterval(function(){
  counterup()
},50)

})

// particle js
particlesJS("particles-js", {
  particles: {
      number: { value: 80 },
      color: { value: "#ffffff" },
      shape: { type: "circle" },
      opacity: { value: 0.5, random: false },
      size: { value: 3, random: true },
      move: { enable: true, speed: 3 }
  }
});    

// Google Sheets Contact Form Integration
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const statusMessage = document.getElementById('statusMessage');
    const submitBtn = document.getElementById('submitBtn');

    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Change button to loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            statusMessage.textContent = '';
            
            try {
                // Replace YOUR_SCRIPT_ID with your actual Google Apps Script deployment ID
                const scriptURL = 'https://script.google.com/macros/d/YOUR_SCRIPT_ID/usercopy';
                
                const response = await fetch(scriptURL, {
                    method: 'POST',
                    body: new FormData(form),
                    mode: 'no-cors'
                });
                
                // Clear form
                form.reset();
                submitBtn.textContent = 'Send Message';
                submitBtn.disabled = false;
                
                // Show success message
                statusMessage.textContent = '✓ Message sent successfully! Thank you for contacting me.';
                statusMessage.style.color = '#00ff88';
                
                // Clear message after 5 seconds
                setTimeout(() => {
                    statusMessage.textContent = '';
                }, 5000);
                
            } catch (error) {
                console.error('Error:', error);
                statusMessage.textContent = '✗ Error sending message. Please try again.';
                statusMessage.style.color = '#ff6b6b';
                submitBtn.textContent = 'Send Message';
                submitBtn.disabled = false;
            }
        });
    }
});
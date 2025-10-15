
document.addEventListener("DOMContentLoaded", function() {

  const linkLinkedin = document.getElementById("link-linkedin");
  const linkWhatsapp = document.getElementById("link-whatsapp");

 
  linkLinkedin.addEventListener("click", function() {
    window.open("https://www.linkedin.com/in/paulo-eduardo-740091350/", "_blank");
  });

  
  linkWhatsapp.addEventListener("click", function() {
    window.open("https://wa.me/5579999382452", "_blank");
  });

});

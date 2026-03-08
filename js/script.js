//Task1.2 
let hrDiv1 = document.getElementsByClassName("sqinfo");
let hr = document.getElementsByClassName("hr");
hrDiv1[0].onmouseover=function(){
  hr[0].style.transform="scale(5,1)"

}

hrDiv1[0].onmouseout=function(){
  hr[0].style.transform = "scale(1,1)";

}
let hrDiv2= document.getElementsByClassName("website");
let hrDiv3= document.getElementsByClassName("SeoMarketing");
let hrDiv4= document.getElementsByClassName("ecommerce");
let hrDiv5= document.getElementsByClassName("graphicDesign");
let hrDiv6= document.getElementsByClassName("digitalMarketing");
let hrDiv7= document.getElementsByClassName("socialMedia");





hrDiv2[0].onmouseover=function(){
    hr[1].style.transform="scale(5,1)";
    
}

hrDiv2[0].onmouseout=function(){
    hr[1].style.transform = "scale(1,1)";
    

}
hrDiv3[0].onmouseover=function(){
    hr[2].style.transform="scale(5,1)"
    
}

hrDiv3[0].onmouseout=function(){
    hr[2].style.transform = "scale(1,1)";
    

}
hrDiv4[0].onmouseover=function(){
    hr[3].style.transform="scale(5,1)";
    

}

hrDiv4[0].onmouseout=function(){
    hr[3].style.transform = "scale(1,1)";
   

}
hrDiv5[0].onmouseover=function(){
    hr[4].style.transform="scale(5,1)";
    

}

hrDiv5[0].onmouseout=function(){
    hr[4].style.transform = "scale(1,1)";
    

}
hrDiv6[0].onmouseover=function(){
    hr[5].style.transform="scale(5,1)";
    


}

hrDiv6[0].onmouseout=function(){
    hr[5].style.transform = "scale(1,1)";
   

}
hrDiv7[0].onmouseover=function(){
    hr[6].style.transform="scale(5,1)";
    

}

hrDiv7[0].onmouseout=function(){
    hr[6].style.transform = "scale(1,1)";
    
}




let imageContainer = document.getElementsByClassName("imageContainer");
let overlay = document.getElementsByClassName("overlay");
let hiddenHr =document.getElementsByClassName("hiddenHr");
let overlayp = document.getElementsByClassName("overlyp");
let overlayp2 = document.getElementsByClassName("overlyp2");

for (let i = 0; i < imageContainer.length; i++) {
imageContainer[i].onmouseover = function() {
    overlay[i].style.opacity = "1";
    overlayp[i].style.opacity = "1";
    overlayp2[i].style.opacity = "1";
    hiddenHr[i].style.transform="scale(1.3,1)";

  }
  imageContainer[i].onmouseout = function() {
    overlay[i].style.opacity = "0";
    overlayp[i].style.opacity = "0";
    overlayp2[i].style.opacity = "0";
    hiddenHr[i].style.transform = "scale(1,1)";
  }
}



// اختار الزر اللي فيه أيقونة القمر
let darkToggle = document.getElementById('dark');
const darkIcon = darkToggle.querySelector('i');
// حدث عند الضغط على أيقونة القمر
darkToggle.addEventListener('click', toggleDarkMode);

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    
    darkIcon.classList.remove('fa-moon');
    darkIcon.classList.add('fa-sun');
    localStorage.setItem('theme', 'dark');
    
    
  } else {
    
    darkIcon.classList.remove('fa-sun');
    darkIcon.classList.add('fa-moon');
    localStorage.setItem('theme', 'light');
   
  }
 

}

// تحميل الصفحة، شوف إذا فيه تفضيل مخزن وفعّل الوضع
window.addEventListener('load', () => {
  let savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    darkIcon.classList.remove('fa-moon');
    darkIcon.classList.add('fa-sun'); // 
    
  } else {
    document.body.classList.remove('dark-mode');
    darkIcon.classList.remove('fa-sun');
    darkIcon.classList.add('fa-moon'); 
  }
})



let menuIcon = document.getElementById("menuIcon");
let sidebar = document.getElementById("sidebar");

menuIcon.addEventListener("click", () => {
  sidebar.classList.toggle("show");
});


document.addEventListener('DOMContentLoaded', () => {
  let muBut = document.getElementById('muBut');
  let heroSection = document.getElementById('hero');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        
        muBut.classList.remove('show');
        muBut.classList.add('hide');
      } else {
       
        muBut.classList.remove('hide');
        muBut.classList.add('show');
      }
    });
  }, { threshold: 0.1 });

  observer.observe(heroSection);

  
});










  
 
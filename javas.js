var acc = document.getElementsByClassName("accordion");
var i;
var f;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {

    for (f = 0; f < acc.length; f++) {
      if (this.isEqualNode(acc[f])){
        //  alert("Same");
      } else {
        // alert("Different")     
      acc[f].classList.remove("active");
      var panel = acc[f].nextElementSibling;
      panel.style.maxHeight = null;
    };
    };
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }    
  });
}

//Initialize Swiper
    
      // var swiper = new Swiper('.mySwiper', {
      //   navigation: {
      //     nextEl: '.swiper-button-next',
      //     prevEl: '.swiper-button-prev',
      //   },
      // });


  var swiper = new Swiper('.swiper-container', {
	navigation: {
	  nextEl: '.swiper-button-next',
	  prevEl: '.swiper-button-prev'
	},
	slidesPerView: 1,
	spaceBetween: 10,
	breakpoints: {
	  620: {
		slidesPerView: 1,
		// spaceBetween: 20,

	  },

	  680: {
		slidesPerView: 2,
		// spaceBetween: 40,
	  },

	  920: {
		slidesPerView: 2,
		// spaceBetween: 40,
	  },
	  1240: {
		slidesPerView: 3,
		// spaceBetween: 40,
	  },
	} 
    });

   // 	function checkScroll() {
//   const elements = document.querySelectorAll('.litestimonios');  
//   elements.forEach(element => {	
//     const position = element.getBoundingClientRect();   
// 	    if(position.top < window.innerHeight) {     
//       element.classList.add('visible');
// 		}
// 	});
// }

// // Run on scroll
// window.addEventListener('scroll', checkScroll);

// // Run once on page load
// checkScroll();
    
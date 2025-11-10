$('.traveling-section .owl-carousel').owlCarousel({
            loop:true,
            margin:20,
            nav:true,
            autoplay:true,
            autoplayspeed:3000,
            responsive:{
                320:{
                    items:1
                },
                767:{
                    items:2
                },
                1000:{
                    items:3
                }
            }
         });

$('.blog-section .owl-carousel').owlCarousel({
            loop:true,
            margin:20,
            nav:true,
            autoplay:true,
            autoplayspeed:3000,
            items:4,
            responsive:{
                0:{
                    items:1
                },
                767:{
                    items:2
                },
                1000:{
                    items:4
                }
            }
         });



var counted = 0;
$(window).scroll(function() {

  var oTop = $('#counter').offset().top - window.innerHeight;
  if (counted == 0 && $(window).scrollTop() > oTop) {
    $('.count').each(function() {
      var $this = $(this),
        countTo = $this.attr('data-count');
      $({
        countNum: $this.text()
      }).animate({
          countNum: countTo
        },

        {

          duration: 2000,
          easing: 'swing',
          step: function() {
            $this.text(Math.floor(this.countNum));
          },
          complete: function() {
            $this.text(this.countNum);
            //alert('finished');
          }

        });
    });
    counted = 1;
  }

});



// Show the first tab and hide the rest
$('.middle-band-first li:first-child').addClass('active');
$('.tab-content').hide();
$('.tab-content:first-child').show();

// Click function
$('.middle-band-first li').click(function(){
  $('.middle-band-first li').removeClass('active');
  $(this).addClass('active');
  $('.tab-content').hide();
  
  var activeTab = $(this).find('a').attr('href');
  $(activeTab).fadeIn();
  return false;
});

// Show the first tab and hide the rest
$('.middle-band-second li:first-child').addClass('active');
$('.tab-contents').hide();
$('.tab-contents:first-child').show();

// Click function
$('.middle-band-second li').click(function(){
  $('.middle-band-second li').removeClass('active');
  $(this).addClass('active');
  $('.tab-contents').hide();
  
  var activeTab = $(this).find('a').attr('href');
  $(activeTab).fadeIn();
  return false;
});


document.addEventListener('DOMContentLoaded', () => {

                                    new Mmenu("#menu", {        theme       : "white",
        navbars     : {
            content : [ "prev", "title" ]
        },
    
        setSelected : {
            hover: true
        }}, {});
                
                            });



var kaSwiper1 = new Swiper('#ka-swiper1', {
  loop: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  centeredSlides: true,
  slidesPerView: 3, // Show 4 items
  spaceBetween: 3,
  autoHeight: true,
  breakpoints: {
    768: {
      slidesPerView: 2, // Show 2 on smaller screens
      spaceBetween: 10
    }
  }
});

var kaSwiper2 = new Swiper('#ka-swiper2', {
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  centeredSlides: true,
  slidesPerView: 3, // Show 4 items
  spaceBetween: 0,
  autoHeight: true,
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 10
    }
  },
  on: {
    slideChange: function () {
      this.update(true);
    }
  }
});



 
   



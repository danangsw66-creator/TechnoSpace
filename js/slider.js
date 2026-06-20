$(document).ready(function() {
  var $slides = $('.slide');
  var $dots = $('.dot');
  var currentIndex = 0;
  var slideCount = $slides.length;
  var slideInterval;
  var transitionSpeed = 500; // ms
  var displayDuration = 5000; // ms


  startTimer();


  function showSlide(index) {
    if (index === currentIndex) return;
    
   
    if (index >= slideCount) {
      index = 0;
    } else if (index < 0) {
      index = slideCount - 1;
    }

    var $currentSlide = $slides.eq(currentIndex);
    var $nextSlide = $slides.eq(index);

    
    $currentSlide.fadeOut(transitionSpeed, function() {
      $currentSlide.removeClass('active');
    });

    $nextSlide.fadeIn(transitionSpeed, function() {
      $nextSlide.addClass('active');
    });

  
    $dots.removeClass('active');
    $dots.eq(index).addClass('active');

   
    currentIndex = index;
  }

 
  function startTimer() {
    slideInterval = setInterval(function() {
      showSlide(currentIndex + 1);
    }, displayDuration);
  }

  function resetTimer() {
    clearInterval(slideInterval);
    startTimer();
  }

 
  $('.next-arrow').on('click', function() {
    showSlide(currentIndex + 1);
    resetTimer();
  });

  $('.prev-arrow').on('click', function() {
    showSlide(currentIndex - 1);
    resetTimer();
  });

  $('.dot').on('click', function() {
    var dotIndex = $(this).index();
    showSlide(dotIndex);
    resetTimer();
  });
});

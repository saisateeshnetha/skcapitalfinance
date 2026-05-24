( function( $ ) {
    'use strict';

    /* rtl check */
	function rtl_owl(){
	if ($('body').hasClass("rtl")) {
		return true;
	} else {
		return false;
	}};

	/* --------------------------------------------------
    * preloader
    * --------------------------------------------------*/
	window.addEventListener("load", function() {
        const preloader = document.getElementById("preloader");
        if (!preloader) {
	        return;
	    }
        setTimeout(() => {
        preloader.classList.add("hidden");
        setTimeout(() => preloader.remove(), 800);
        }, 200); 
    });

    /* --------------------------------------------------
	* sticky header
	* --------------------------------------------------*/
	$('.sticky-header').each(function(){
		var $header = $(this);
		var $clone = $('<div class="header-clone"></div>').insertAfter($header);
		$clone.height($header.outerHeight()).hide();

		$(window).on("scroll resize load", function(){
			var scrollTop = $(window).scrollTop();
			$clone.height($header.outerHeight());

			if (scrollTop > 0) {
				$header.addClass('is-stuck');
				$clone.show();
			} else {
				$header.removeClass('is-stuck');
				$clone.hide();
			}
		});
	});

    /* --------------------------------------------------
    * mobile menu
    * --------------------------------------------------*/
    $('.mmenu_wrapper li:has(ul)').prepend('<span class="arrow"><i class="fas fa-plus"></i></span>');
    $(".mmenu_wrapper .mobile_mainmenu > li span.arrow").on('click',function() {
        $(this).parent().find("> ul").stop(true, true).slideToggle()
        $(this).toggleClass( "active" ); 
    });
	
	$( "#mmenu_toggle" ).on('click', function() {
		$(this).toggleClass( "active" );
		$(this).parents('.header_mobile').toggleClass( "open" );
		if ($(this).hasClass( "active" )) {
			$('.mobile_nav').stop(true, true).slideDown(100);
		}else{
			$('.mobile_nav').stop(true, true).slideUp(100);
		}		
	});

	/* --------------------------------------------------
    * gallery post
    * --------------------------------------------------*/
	$('.gallery-post').each( function () {
		var selector = $(this);
		selector.owlCarousel({
			rtl: rtl_owl(),
			loop:true,
			margin:0,
			responsiveClass:true,
			items:1,
			dots:true,
			nav:true
		});
	});

	/* --------------------------------------------------
    * popup video
    * --------------------------------------------------*/
  	var video_popup = $('.video-popup');
   	if (video_popup.length > 0 ) {
	   	video_popup.each( function(){
		   	$(this).lightGallery({
			   selector: '.btn-play',
		   	});
	   	});
   	};

    /* --------------------------------------------------
    * back to top
    * --------------------------------------------------*/
    if ($('#back-to-top').length) {
	    var scrollTrigger = 500, // px
	        backToTop = function () {
	            var scrollTop = $(window).scrollTop();
	            if (scrollTop > scrollTrigger) {
	                $('#back-to-top').addClass('show');
	            } else {
	                $('#back-to-top').removeClass('show');
	            }
	        };
	    backToTop();
	    $(window).on('scroll', function () {
	        backToTop();
	    });
	    $('#back-to-top').on('click', function (e) {
	        e.preventDefault();
	        $('html,body').animate({
	            scrollTop: 0
	        }, 700);
	    });	
	}

	/* --------------------------------------------------
	* blog-grid - only demo
	* --------------------------------------------------*/
	$('.post-box').each(function() {
		if ($(this).hasClass('grid-box')) {
			$(this).parent().addClass('grid');
			$(this).parents('body').addClass('bg-none');
		}
		if ($(this).hasClass('hori-box')) {
			$(this).parent().removeClass('grid');
		}
	});

} )( jQuery );

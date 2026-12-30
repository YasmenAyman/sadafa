// JavaScript Document

$(".main-lang").click(function(){
	$('#sub-lang').slideToggle();
});

$(".main-currency").click(function(){
	$('#sub-currency').slideToggle();
});

function openNav() {
	document.getElementById("body-overlay").style.display = "block";
	$("#myNav").addClass("margin");
	$("#body-overlay").removeClass("opacity");
}

function closeNav() {
	document.getElementById("body-overlay").style.display = "none";
	$("#myNav").removeClass("margin");
}



$(document).ready(function() { 

	new WOW().init();

	$('#hero_slider').owlCarousel({
		autoplay: true,
		autoplayTimeout: 2500,
		autoplayHoverPause: true,
		dots: true,
		navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
		loop: true,
		lazyLoad: false,
		rtl: true,
		nav: false,
		smartSpeed:2000,
		animateOut: 'fadeOut',
        animateIn: 'zoomIn',
		margin: 0,
		responsive: {
			0: {
				items: 1
			}
		}
	});


	$('#clients_slider').owlCarousel({
			autoplay: true,
			autoplayTimeout: 3000,
			autoplayHoverPause: true,
			dots: true,
			navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right '></i>"],
			loop: true,
			lazyLoad: false,
			rtl: true,
			nav: true,
			smartSpeed:2000,
			margin: 15,
			responsive: {
				0: {
					items: 1
				},
				460: {
					items: 2
				},
				700: {
					items: 3
				}
			}
		});


	$('.slider_products').owlCarousel({
			autoplay: true,
			autoplayTimeout: 3000,
			autoplayHoverPause: true,
			dots: false,
			navText: ["<i class='fa fa-chevron-left'></i>", "<i class='fa fa-chevron-right '></i>"],
			loop: true,
			lazyLoad: false,
			rtl: true,
			nav: true,
			smartSpeed:2000,
			margin: 0,
			responsive: {
				1365: {
					items: 4
				},
				991: {
					items: 3
				},
				640: {
					items: 2
				},

				0: {
					items: 1
				},
			}
		});


// $(".closeblock").click(function(){
// 	$('.block-pite').display = "none"();
// });
	
	$(document).mouseup(function(e) 
{
    var container = $("#sub-currency,.main-currency");
    var container2 = $("#myNav, .clicker");

    // if the target of the click isn't the container nor a descendant of the container
    if (!container.is(e.target) && container.has(e.target).length === 0) 
    {
        $('#sub-currency').slideUp();
    }
		
	 if (!container2.is(e.target) && container2.has(e.target).length === 0) 
    {
        document.getElementById("body-overlay").style.display = "none";
		$("#myNav").removeClass("margin");
    }

});







$(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $(".toTop").css("right", "10px");
        } else {
            $(".toTop").css("right", "-60px");
        }
    });

    $(".toTop").click(function () {
        $("html,body").animate({
            scrollTop: 0
        }, 500);
        return false;
    }); 
$(document).on("click","header .search_btn",function(e) {
			e.preventDefault();

			$('#body-overlay2').addClass("zz");
			$('.search_sec').addClass("search-scale");
			$('.search').addClass("open");
			$('.close_search').addClass("opacity-close");
		});

	$(document).on("click",".close_search",function(e) {
			e.preventDefault();
			$('#body-overlay2').removeClass("zz");
			$('.search_sec').removeClass("search-scale");
			$('.search').removeClass("open");
			$('.close_search').removeClass("opacity-close");
		});

	$('.fancybox').fancybox();
});


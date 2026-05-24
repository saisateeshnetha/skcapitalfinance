( function( $ ) {
    'use strict';

    /* rtl check */
	function rtl_owl(){
	if ($('body').hasClass("rtl")) {
		return true;
	} else {
		return false;
	}};

    /* rtl for Isotop */
    function rtl_isotop(){
        if ($('body').hasClass("rtl")) {
            return false;
        } else {
            return true;
        }
    };

    /* --------------------------------------------------
    * Add dots label slider
    * --------------------------------------------------*/

    function addDotsLabel(event) {
        var dots = $(event.target).find('.owl-dot');
        if (dots.length) {
            dots.each(function(index) {
                $(this).attr('aria-label', 'Slide ' + (index + 1));
            });
        }
    }
    /* OT Custom Nav Arrow Slider */
    var advNavText = [
        '<i class="pika-arrow-left"></i>',
        '<i class="pika-arrow-right"></i>'
    ];

    /* --------------------------------------------------
    * Accordions
    * --------------------------------------------------*/
    var advAccordions = function ($scope, $) {
        $scope.find('.adv-accordions-wrapper').each( function () {
            var selector = $(this),
                content = selector.find('.adv-acc-item__content'),
                header  = selector.find('.adv-acc-item__title');

            header.off("click");

            header.each(function(){
                if ($(this).data('default') == 'yes') {
                    $(this).next().addClass('active').slideDown(200);
                    $(this).parent().addClass('current');
                }
            });

            header.on('click', function(e){
                e.preventDefault();
                var $this = $(this);

                $this.next().toggleClass('active').slideToggle(200);
                $this.parent().toggleClass('current');
                if( !selector.hasClass('multi-expand') ){
                    content.not($this.next()).slideUp(200);
                    header.not($this).parent().removeClass('current');
                }
            });
        });
    };

    /* --------------------------------------------------
     * Progress bar
     * --------------------------------------------------*/
    function lineProgress() {
        $('.adv-progress-line:not([data-processed])').each(function() {
            var bar = $(this),
                line = bar.find(".adv-progress-bar"),
                progressEnd = bar.data('percent'),
                percent = bar.find('.adv-progress-percent');
            var scrollTop = $(document).scrollTop() + $(window).height();

            if ( scrollTop >  bar.offset().top +  bar.height() ) {
                bar.attr("data-processed", "true");
                line.css("width", (bar.outerWidth() * (progressEnd / 100)) + "px");

                for (var i = 0; i <= 50; i++) {
                    (function (count) {
                        setTimeout(function () {
                            percent.html(Math.round((progressEnd / 50) * count) + "%");
                        }, 30 * count);
                    })(i);
                }
            }
        });
    };

    /* Progress bar size */
    function lineProgressSize() {
        $('.adv-progress-line[data-processed]').each(function () {
            var bar = $(this);
            var line = bar.find(".adv-progress-bar");
            var progressEnd = parseInt(bar.data('percent'));

            line.css("width", (bar.outerWidth() * (progressEnd / 100)) + "px");
        });
    }

    /* ------------------------------------------
     * Circle Progress
     * ----------------------------------------*/

    function circleProgress() {
        $('.adv-progress-circle:not([data-processed])').each(function() {
            var circle    = $(this),
                bar_color = circle.data('color'),
                bar_hei   = circle.data('height'),
                bar_size  = circle.data('size');
            var scrollTop = $(document).scrollTop() + $(window).height();
            if ( scrollTop >  circle.offset().top +  circle.height() ) {
                circle.attr("data-processed", "true");
                circle.find('.adv-progress-circle__inner').easyPieChart({
                    barColor: bar_color,
                    trackColor: false,
                    scaleColor: false,
                    lineCap: 'round',
                    lineWidth: bar_hei,
                    size: bar_size,
                    rotate: 90,
                    animate: 1000,
                    onStart: $.noop,
                    onStop: $.noop,
                    onStep: function(from, to, percent) {
                        $(this.el).find('.adv-progress-percent').html(Math.round(percent) + '%');
                    }
                });
            }
        });
    };
    
    var advProgressBar = function () {
        lineProgress();
        circleProgress();
    };

    /* Tabs */
    function advGenericTabs($scope, $, wrapperSelector, tabSelector) {
        $scope.find(wrapperSelector).each(function () {
            var container = $(this),
                tabs = container.find(tabSelector),
                firstTab = tabs.first();

            var tabMap = {};

            /* Store each tab's content element and hide it */
            tabs.each(function () {
                var tabId = $(this).attr('data-tab');
                tabMap[tabId] = $('#' + tabId);
                tabMap[tabId].hide();
            });

            /* Activate the first tab */
            firstTab.addClass('current');
            tabMap[firstTab.attr('data-tab')].show();

            /* Handle tab click events */
            tabs.on('click', function (e) {
                e.preventDefault();
                var clicked = $(this);
                if (clicked.hasClass('current')) return;

                tabs.removeClass('current');

                /* Hide all tab content */
                $.each(tabMap, function (_, content) {
                    content.hide();
                });

                /* Show the clicked tab content */
                clicked.addClass('current');
                tabMap[clicked.attr('data-tab')].fadeIn(300);
            });
        });
    }

    /* --------------------------------------------------
    * Tabs
    * --------------------------------------------------*/
    var advTabs = function ($scope, $) {
        advGenericTabs($scope, $, '.adv-tabs', '.adv-tabs__header');
    }
    /* --------------------------------------------------
    * Button Tabs
    * --------------------------------------------------*/
    var advButtonTabs = function ($scope, $) {
        advGenericTabs($scope, $, '.adv-btn-tabs', '.adv-btn');
    }

    /* --------------------------------------------------
    * Toggle Switcher
    * --------------------------------------------------*/
    var advSwitch = function ($scope, $) {
        advGenericTabs($scope, $, '.adv-switchs', '.adv-switch');
    }

    /* --------------------------------------------------
     * Banner Slides
     * --------------------------------------------------*/
    var bannerSlides = function ($scope, $) {
        $scope.find('.adv-banner-slides').each( function () {
            var selector     = $(this),
                sliderSettings = selector.data('slider_options'),
                dotsClass = sliderSettings.dots_style === 'classic' ? 'owl-dots adv-dots-classic' : 'owl-dots adv-dots-custom';
                
            selector.find('.owl-carousel').owlCarousel({
                items: 1,
                margin: 0,
                rtl: rtl_owl(),
                autoplay: 'yes' === sliderSettings.autoplay,
                autoplayTimeout: parseInt(sliderSettings.autoplay_time_out),
                loop: 'yes' === sliderSettings.loop,
                animateOut: 'fade' === sliderSettings.fade ? 'fadeOut' : '',
                responsiveClass:true,
                dotsClass: String(dotsClass),
                dots: sliderSettings.dots,
                nav: sliderSettings.arrows,
                autoplayHoverPause: true,
                navText: advNavText,
                responsive : {},
                onInitialized: function(event) {
                    addDotsLabel(event);
                },
                onChanged: function(event) {
                    addDotsLabel(event);
                }
            });
            
        });
    };

    var updateFullScreenVariable = function (selector) {

        var isFullScreen = selector.hasClass('adv-slides__full-screen');

        if (!isFullScreen) return;

        var getHeight = function (element) {
            var $el = $(element);
            return $el.length ? $el.outerHeight() : 0;
        };

        var headerHeight =
            getHeight('#wpadminbar') +
            getHeight('.site-header');

        selector.get(0).style.setProperty('--adv-slides-full-screen-height', headerHeight + 'px');
    };

    /* --------------------------------------------------
     * Image Carousel
     * --------------------------------------------------*/
    var advImageCarousel = function ($scope, $) {
        $scope.find('.adv-image-carousel').each( function () {
            var selector     = $(this),
                sliderSettings = selector.data('slider_options'),
                dotsClass = sliderSettings.dots_style === 'classic' ? 'owl-dots adv-dots-classic' : 'owl-dots adv-dots-custom';
                
            selector.find('.owl-carousel').owlCarousel({
                rtl: rtl_owl(),
                autoplay: 'yes' === sliderSettings.autoplay,
                autoplayTimeout: parseInt(sliderSettings.autoplay_time_out),
                loop: 'yes' === sliderSettings.loop,
                responsiveClass:true,
                dotsClass: String(dotsClass),
                dots: sliderSettings.dots,
                nav: sliderSettings.arrows,
                autoplayHoverPause: true,
                navText: advNavText,
                responsive : {
                    0 : {
                        items: parseInt(sliderSettings.slides_show_mobile),
                        margin: parseInt(sliderSettings.margin_mobile),
                    },
                    576 : {
                        items: parseInt(sliderSettings.slides_show_mobile_extra),
                        margin: parseInt(sliderSettings.margin_mobile_extra),
                    },
                    768 : {
                        items: parseInt(sliderSettings.slides_show_tablet),
                        margin: parseInt(sliderSettings.margin_tablet),
                    },
                    992 : {
                        items: parseInt(sliderSettings.slides_show_tablet_extra),
                        margin: parseInt(sliderSettings.margin_tablet_extra),
                    },
                    1200 : {
                        items: parseInt(sliderSettings.slides_show_laptop),
                        margin: parseInt(sliderSettings.margin_laptop),
                    },
                    1400 : {
                        items: parseInt(sliderSettings.slides_show_desktop),
                        margin: parseInt(sliderSettings.margin_desktop),
                    }
                },
                onInitialized: function(event) {
                    addDotsLabel(event);
                },
                onChanged: function(event) {
                    addDotsLabel(event);
                }
            });
            
        });
    };
    /* --------------------------------------------------
     * Testimonial Slider
     * --------------------------------------------------*/
    var testimonialSlider = function ($scope, $) {
        $scope.find('.adv-testimonial-carousel').each( function () {
            
            var selector     = $(this),
                sliderSettings = selector.data('slider_options'),
                dotsClass = sliderSettings.dots_style === 'classic' ? 'owl-dots adv-dots-classic' : 'owl-dots adv-dots-custom';
                
            selector.find('.owl-carousel').owlCarousel({
                rtl: rtl_owl(),
                autoplay: 'yes' === sliderSettings.autoplay,
                autoplayTimeout: parseInt(sliderSettings.autoplay_time_out),
                loop: 'yes' === sliderSettings.loop,
                animateOut: 'yes' === sliderSettings.fade ? 'fadeOut' : '',
                responsiveClass:true,
                dotsClass: String(dotsClass),
                dots: sliderSettings.dots,
                nav: sliderSettings.arrows,
                navText: advNavText,
                autoplayHoverPause: true,
                smartSpeed: 500,
                dotsSpeed: 350,
                responsive : {
                    0 : {
                        items: parseInt(sliderSettings.slides_show_mobile),
                        margin: parseInt(sliderSettings.margin_mobile),
                    },
                    576 : {
                        items: parseInt(sliderSettings.slides_show_mobile_extra),
                        margin: parseInt(sliderSettings.margin_mobile_extra),
                    },
                    768 : {
                        items: parseInt(sliderSettings.slides_show_tablet),
                        margin: parseInt(sliderSettings.margin_tablet),
                    },
                    992 : {
                        items: parseInt(sliderSettings.slides_show_tablet_extra),
                        margin: parseInt(sliderSettings.margin_tablet_extra),
                    },
                    1200 : {
                        items: parseInt(sliderSettings.slides_show_laptop),
                        margin: parseInt(sliderSettings.margin_laptop),
                    },
                    1400 : {
                        items: parseInt(sliderSettings.slides_show_desktop),
                        margin: parseInt(sliderSettings.margin_desktop),
                    }
                },
                onInitialized: function(event) {
                    addDotsLabel(event);
                },
                onChanged: function(event) {
                    addDotsLabel(event);
                }
            });
        });
    };

    /* --------------------------------------------------
     * Process Tabs Slider
     * --------------------------------------------------*/
    var processTabsSlider = function ($scope, $) {
        $scope.find('.adv-process-tabs-carousel').each( function () {
            
            var selector     = $(this),
                sliderSettings = selector.data('slider_options');
                
            selector.find('.owl-carousel').owlCarousel({
                rtl: rtl_owl(),
                autoplay: 'yes' === sliderSettings.autoplay,
                autoplayTimeout: parseInt(sliderSettings.autoplay_time_out),
                loop: 'yes' === sliderSettings.loop,
                responsiveClass:true,
                dots: sliderSettings.dots,
                nav: sliderSettings.arrows,
                navText: advNavText,
                autoplayHoverPause: true,
                smartSpeed: 500,
                dotsSpeed: 350,
                responsive : {
                    0 : {
                        items: parseInt(sliderSettings.slides_show_mobile),
                        margin: 0,
                    },
                    576 : {
                        items: parseInt(sliderSettings.slides_show_mobile_extra),
                        margin: 0,
                    },
                    768 : {
                        items: parseInt(sliderSettings.slides_show_tablet),
                        margin: 0,
                    },
                    992 : {
                        items: parseInt(sliderSettings.slides_show_tablet_extra),
                        margin: 0,
                    },
                    1200 : {
                        items: parseInt(sliderSettings.slides_show_laptop),
                        margin: 0,
                    },
                    1400 : {
                        items: parseInt(sliderSettings.slides_show_desktop),
                        margin: 0,
                    }
                }
            });
        });
    };

    var processTabs = function ($scope, $) {
        advGenericTabs($scope, $, '.adv-process-tabs', '.adv-process-tabs__item');
    }

    /* --------------------------------------------------
     * Timeline Slider
     * --------------------------------------------------*/
    var timelineSlider = function ($scope, $) {
        $scope.find('.adv-timeline-carousel').each( function () {
            
            var selector     = $(this),
                sliderSettings = selector.data('slider_options');
                
            selector.find('.owl-carousel').owlCarousel({
                rtl: rtl_owl(),
                autoplay: 'yes' === sliderSettings.autoplay,
                autoplayTimeout: parseInt(sliderSettings.autoplay_time_out),
                loop: 'yes' === sliderSettings.loop,
                responsiveClass:true,
                dots: false,
                nav: false,
                autoplayHoverPause: true,
                smartSpeed: 500,
                dotsSpeed: 350,
                responsive : {
                    0 : {
                        items: parseInt(sliderSettings.slides_show_mobile),
                        margin: parseInt(sliderSettings.margin_mobile),
                    },
                    576 : {
                        items: parseInt(sliderSettings.slides_show_mobile_extra),
                        margin: parseInt(sliderSettings.margin_mobile_extra),
                    },
                    768 : {
                        items: parseInt(sliderSettings.slides_show_tablet),
                        margin: parseInt(sliderSettings.margin_tablet),
                    },
                    992 : {
                        items: parseInt(sliderSettings.slides_show_tablet_extra),
                        margin: parseInt(sliderSettings.margin_tablet_extra),
                    },
                    1200 : {
                        items: parseInt(sliderSettings.slides_show_laptop),
                        margin: parseInt(sliderSettings.margin_laptop),
                    },
                    1400 : {
                        items: parseInt(sliderSettings.slides_show_desktop),
                        margin: parseInt(sliderSettings.margin_desktop),
                    }
                }
            });
        });
    };

    /* --------------------------------------------------
    * Portfolio filter isotope
    * --------------------------------------------------*/

    function advIsotope() {
        $('.projects-masonry').each(function () {
            var $isotopeWrap = $(this),
                layoutMode   = $isotopeWrap.data('layout') ? $isotopeWrap.data('layout') : 'fitRows';
            var properties = {
                itemSelector : '.project-item',
                animationEngine : 'css',
                layoutMode: layoutMode,
                percentPosition: true,
                masonry: {
                    columnWidth: '.grid-sizer'
                },
                isOriginLeft: rtl_isotop(),
                transitionDuration: '0.5s'
            };
            $isotopeWrap.imagesLoaded(function() {
                $isotopeWrap.isotope(properties);
                $isotopeWrap.isotope("layout");
            });
            advIsotopeFilterHandler(this);
            advLightGallery(this);
        });
    }

    function advIsotopeFilterHandler(self){
        var filterBtn = $(self).closest('.projects-filter-wrapper').find('.isotope-filter .filter-item');

        /* Filter Handler */
        filterBtn.on('click', function (e) {
            e.preventDefault();

            var $this = $(this);
            if ( $this.hasClass('active') ) {
                return;
            }
            $this.addClass('active').parent().siblings().find('a').removeClass('active');

            var dataFilter  = $this.attr('data-filter'),
                isotopeWrap = $this.closest('.projects-filter-wrapper').find('.projects-masonry');
            isotopeWrap.isotope({ 
                filter: dataFilter 
            });
        });
    }
    function advLightGallery(self) {
        if( $(self).hasClass('image-popup-gallery') ){
            $(self).lightGallery({
                selector: '.image-popup-gallery .projects-thumbnail',
                share: false,
                pager: false,
                thumbnail: false,
            }); 
        }
    }

    /* --------------------------------------------------
     * Portfolio Carousel
     * --------------------------------------------------*/
    var portfolioCarousel = function ($scope, $) {
        $scope.find('.adv-project-carousel').each( function () {
            var selector     = $(this),
                sliderSettings = selector.data('slider_options'),
                dotsClass = sliderSettings.dots_style === 'classic' ? 'owl-dots adv-dots-classic' : 'owl-dots adv-dots-custom';
                
            selector.find('.owl-carousel').owlCarousel({
                rtl: rtl_owl(),
                autoplay: 'yes' === sliderSettings.autoplay,
                autoplayTimeout: parseInt(sliderSettings.autoplay_time_out),
                loop: 'yes' === sliderSettings.loop,
                responsiveClass:true,
                dotsClass: String(dotsClass),
                dots: sliderSettings.dots,
                nav: sliderSettings.arrows,
                autoplayHoverPause: true,
                navText: advNavText,
                responsive : {
                    0 : {
                        items: parseInt(sliderSettings.slides_show_mobile),
                        margin: parseInt(sliderSettings.margin_mobile),
                    },
                    576 : {
                        items: parseInt(sliderSettings.slides_show_mobile_extra),
                        margin: parseInt(sliderSettings.margin_mobile_extra),
                    },
                    768 : {
                        items: parseInt(sliderSettings.slides_show_tablet),
                        margin: parseInt(sliderSettings.margin_tablet),
                    },
                    992 : {
                        items: parseInt(sliderSettings.slides_show_tablet_extra),
                        margin: parseInt(sliderSettings.margin_tablet_extra),
                    },
                    1200 : {
                        items: parseInt(sliderSettings.slides_show_laptop),
                        margin: parseInt(sliderSettings.margin_laptop),
                    },
                    1400 : {
                        items: parseInt(sliderSettings.slides_show_desktop),
                        margin: parseInt(sliderSettings.margin_desktop),
                    }
                },
                onInitialized: function(event) {
                    addDotsLabel(event);
                },
                onChanged: function(event) {
                    addDotsLabel(event);
                }
            });
            
        });
    };

    /* --------------------------------------------------
    * Related slider projects
    * --------------------------------------------------*/
    function advPortfolioRelatedSlider() {
        $('.project-related-posts').each( function () {
            var selector = $(this);
            selector.find('.owl-carousel').owlCarousel({
                rtl: rtl_owl(),
                autoplay:false,
                autoplayTimeout: 7000,
                loop: false,
                margin: 15,
                navText: advNavText,
                dotsClass: 'owl-dots adv-dots-custom',
                dots: true,
                nav: false,
                responsive : {
                    0 : {
                        items: 1,
                    },
                    576 : {
                        items: 2,
                    },
                    992 : {
                        items: 3,
                    },
                    1350 : {
                        margin: 30,
                    }
                },
                onInitialized: function(event) {
                    addDotsLabel(event);
                },
                onChanged: function(event) {
                    addDotsLabel(event);
                }
            });
        });
    }

    /* --------------------------------------------------
    * Portfolio features background list
    * --------------------------------------------------*/
    
    var portfolioFeatures = function($scope, $){

        if (!window.matchMedia('(min-width: 1025px)').matches) {
            return;
        }
        $scope.find('.projects-features-wrapper').each( function(){
            var wrapper = $(this),
                items   = wrapper.find('.project-item'),
                thumbs  = wrapper.find('.projects-item-thumbnail'),
                excerpt = wrapper
            
            /* Reset all thumbnail */
            function resetHover() {
                thumbs.removeClass('hover');
            }

            /* Active thumbnail follow item */
            function activateItem(item) {
                resetHover();
                item.next('.projects-item-thumbnail').addClass('hover');
            }

            /* Set active bg item first */
            if (items.length) {
                activateItem(items.first());
            }

            /* Hover */
            items.on('mouseenter', function () {
                activateItem($(this));
            });
        });
        
    };

    function contentAnimationHeight(){
        const selector = ".hover-ani-toggle .content-ani-toggle";

        const setMaxHeight = (elements) => {
            elements.forEach(el => {
                el.style.setProperty('--max-height', el.scrollHeight + 'px');
            });
        };

        const updateAll = () => {
            const allElements = document.querySelectorAll(selector);
            setMaxHeight(allElements);
        };

        setMaxHeight([...document.querySelectorAll(selector)]);

        window.addEventListener('resize', () => {
            requestAnimationFrame(updateAll);
        });
    }

    /* --------------------------------------------------
    * Advisora Marquee ( Text Marquee, Testimonial Marquee )
    * --------------------------------------------------*/
    var advMarquee = function($scope, $){
        $scope.find(".adv-marquee").each(function () {
            const marquee = this;

            if (marquee.dataset.initialized) return;
            marquee.dataset.initialized = "true";

            const firstInner = marquee.querySelector(".adv-marquee__inner");
            if (!firstInner) return;

            const gap = Number(marquee.dataset.gap || 20);
            const speed = Number(marquee.dataset.duration || 40);
            const pause = marquee.dataset.pause === "true";
            const reverse = marquee.dataset.reverse === "true";

            marquee.style.setProperty("--gap", gap + "px");
            marquee.style.setProperty("--duration", speed + "s");
            marquee.style.setProperty("--direction", reverse ? "reverse" : "normal");
            marquee.style.setProperty("--pause", pause ? "paused" : "running");

            firstInner.style.animationPlayState = "paused";

            /*Get width*/
            const containerWidth = marquee.offsetWidth;
            const contentWidth = firstInner.scrollWidth;

            /*clone enough times*/
            const times = Math.ceil(containerWidth / contentWidth) + 1;

            for (let i = 1; i < times; i++) {
                const clone = firstInner.cloneNode(true);
                clone.style.animationPlayState = "paused";
                marquee.appendChild(clone);
            }
            requestAnimationFrame(() => {
                marquee.querySelectorAll(".adv-marquee__inner").forEach(inner => {
                    inner.style.animationPlayState = "running";
                });
            });
        });
    }

    /* --------------------------------------------------
    * Countdown for coming soon
    * --------------------------------------------------*/
    var advCountDown = function($scope, $){
        $scope.find('.adv-countdown').each( function(){
            var selector = $(this),
                date     = selector.data('date'),
                zone     = selector.data('zone'),
                day      = selector.data('day'),
                days     = selector.data('days'),
                hour     = selector.data('hour'),
                hours    = selector.data('hours'),
                min      = selector.data('min'),
                mins     = selector.data('mins'),
                second   = selector.data('second'),
                seconds  = selector.data('seconds');
            selector.countdown({
                date: date,
                offset: zone,
                day: day,
                days: days,
                hour: hour,
                hours: hours,
                minute: min,
                minutes: mins,
                second: second,
                seconds: seconds
            }, function () {
                alert('Done!');
            });
        });
    };

    /* --------------------------------------------------
    * handle after scroll/load/resize
    * --------------------------------------------------*/
    $(window).on('scroll', function() {
        lineProgress();
        circleProgress();
        
    });
    $(window).on('load', function () {
        lineProgress();
        circleProgress();
        advIsotope();
        advPortfolioRelatedSlider();
        contentAnimationHeight();
    });
    $(window).on('resize', function () {
        lineProgressSize();
    });

    /**
     * Elementor JS Hooks
     */
    $(window).on("elementor/frontend/init", function () {

        if ( window.elementorFrontend.isEditMode() ) {
            /* Portfolio filter isotop */
            window.elementorFrontend.hooks.addAction(
                "frontend/element_ready/adv-portfolio-filter.default",
                function () {
                    advIsotope();
                }
            );
            /* Portfolio features background list */
            elementorFrontend.hooks.addAction(
                "frontend/element_ready/adv-portfolio-features.default",
                function ($scope) {
                    contentAnimationHeight();
                }
            );
            elementorFrontend.hooks.addAction(
                "frontend/element_ready/adv-infobox.default",
                function ($scope) {
                    contentAnimationHeight();
                }
            );
        }

        /* Countdown */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-countdown.default",
            advCountDown
        );
        /* Banner Slides */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-banner-slides.default",
            bannerSlides
        );
        /* Accordions */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-accordions.default",
            advAccordions
        );
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-accordions-2.default",
            advAccordions
        );
        /* Image Slider */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-image-slider.default",
            advImageCarousel
        );
        /* Testimonial Carousel */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-testimonials-carousel.default",
            testimonialSlider
        );
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-testimonials-carousel-2.default",
            testimonialSlider
        );
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-testimonials-carousel-3.default",
            testimonialSlider
        );
        /* Progress bar */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-progress.default",
            advProgressBar
        );
        /* Tabs */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-tabs.default",
            advTabs
        );
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-btn-tabs.default",
            advButtonTabs
        );
        /* Portfolio Carousel */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-portfolio-slider.default",
            portfolioCarousel
        );
        /* Portfolio features background list */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-portfolio-features.default",
            portfolioFeatures
        );
        /* Advisora Marquee */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-text-marquee.default",
            advMarquee
        );
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-testimonials-marquee.default",
            advMarquee
        );
        /* Pricing Switcher */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-switch.default",
            advSwitch
        );
        /* Timeline Carousel */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-timeline.default",
            timelineSlider
        );
        /* Process Tabs Carousel */
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-process-tabs-slider.default",
            processTabsSlider 
        );
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/adv-process-tabs-slider.default",
            processTabs
        );
    });

} )( jQuery );
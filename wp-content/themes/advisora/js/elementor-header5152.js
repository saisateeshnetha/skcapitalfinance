(function($) {
    "use strict";
  
    /* --------------------------------------------------
    * side panel
    * --------------------------------------------------*/
    var sidePanel  = function(){
        var element = $('#panel-btn'),
        sidebar = $('#side-panel');

        function panel_handler() {
            var isActive = !element.hasClass('active');

            element.toggleClass('active', isActive);
            sidebar.toggleClass('side-panel-open', isActive);
            $('body').toggleClass('side-panel-active', isActive);
            return false;
        }

        $('#panel-btn, .side-panel-close, .panel-overlay').on('click', panel_handler);
    }
  
    /* --------------------------------------------------
    * mobile menu
    * --------------------------------------------------*/
    var mmenuPanel  = function(){
      var element = $('#mmenu-toggle'),
          mmenu   = $('#mmenu-wrapper');

        function mmenu_handler() {
            var isActive = !element.hasClass('active');

            element.toggleClass('active', isActive);
            mmenu.toggleClass('mmenu-open', isActive);
            $('body').toggleClass('mmenu-active', isActive);
        }

        $('#mmenu-toggle, .mmenu-overlay, .sasi-menu-mobile a[href*="#"]:not([href="#"])').on('click', mmenu_handler);
        $('.mmenu-close').on('click', function(e){
            mmenu_handler();
            return false;
        });

      $('.mmenu-wrapper li:has(ul) > a').append('<span class="arrow"><i class="pika-angle-down"></i></span>');
      $('.mmenu-wrapper li:has(ul) > a').on('click',function() {
          $(this).next('ul').stop(true, true).slideToggle()
          $(this).toggleClass( "active" ); 
          return false;
      });

    };
  
    /**
     * Elementor JS Hooks
     */
    $(window).on("elementor/frontend/init", function () {

        /*side panel*/
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/advisora-sidepanel.default",
            sidePanel
        );

        /*mmenu*/
        elementorFrontend.hooks.addAction(
            "frontend/element_ready/advisora-menu-mobile.default",
            mmenuPanel
        );
  
    });
  
  })(jQuery);
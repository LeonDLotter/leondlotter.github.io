/*!
 * Start Bootstrap - Freelancer Bootstrap Theme (http://startbootstrap.com)
 * Code licensed under the Apache License v2.0.
 * For details, see http://www.apache.org/licenses/LICENSE-2.0.
 */

// Stop this many px before a section, so its heading ends up ~30px below the fixed navbar
// (navbar after scrolling: 80px from 1000px width, 60px below, see css/custom.css).
// Keep in sync with scroll-margin-top in css/custom.css (used for jumps from subpages, e.g. "/#research").
function scrollOffset() {
    return window.innerWidth >= 1000 ? 60 : 40;
}

// jQuery for page scrolling feature - requires jQuery Easing plugin
// Only for in-page anchors; links like "/#research" from subpages navigate normally.
$(function() {
    $('a[href^="#"]').not('[href="#"], [data-toggle]').bind('click', function(event) {
        var $target = $($(this).attr('href'));
        if (!$target.length) return;
        $('html, body').stop().animate({
            scrollTop: Math.max($target.offset().top - scrollOffset(), 0)
        }, 1500, 'easeInOutExpo');
        event.preventDefault();
    });
});

// Dynamic badges (Altmetric scores, GitHub fork/star counters) are loaded from third parties only after
// a click on "OK" in the banner at the bottom (_includes/live_badges_banner.html). Until then, the Altmetric badges
// are static links and the GitHub counters are hidden. The decision is not stored; it applies to this page view only.
$(function() {
    var $banner = $('#live-banner');
    if (!$banner.length) return;

    // keep the end of the page and the scroll-to-top button above the banner
    function makeRoom() {
        var h = $banner.outerHeight();
        $('body').css('padding-bottom', h);
        $('.scroll-top').css('bottom', h + 10);
    }

    $banner.prop('hidden', false);
    makeRoom();
    $(window).on('resize', makeRoom);

    $banner.find('button').click(function() {
        $(window).off('resize', makeRoom);
        $banner.remove();
        $('body').css('padding-bottom', '');
        $('.scroll-top').css('bottom', '');

        $('.live-altmetric').each(function() {
            $(this).replaceWith($('<span class="altmetric-embed" data-badge-type="2" data-hide-no-mentions="true" data-badge-popover="bottom"></span>')
                .attr('data-doi', $(this).attr('data-doi')));
        });
        var script = document.createElement('script');
        script.src = 'https://d1bxh8uas1mnw7.cloudfront.net/assets/embed.js';
        document.body.appendChild(script);

        $('.live-github').each(function() {
            var $img = $(this).find('img');
            $img.attr('src', $img.attr('data-src'));
            $(this).prop('hidden', false);
        });
    });
});

// Highlight the top nav as scrolling occurs
$('body').scrollspy({
    target: '.navbar-fixed-top',
    offset: scrollOffset() + 10
})

// Closes the Responsive Menu on Menu Item Click
$('.navbar-collapse ul li a').click(function() {
    $('.navbar-toggle:visible').click();
});

$("input[type='checkbox']").ionCheckRadio();

$(document).ready(function(){

    var mis = $(".main-info-slider");
    mis.owlCarousel({
        items: 2,
        nav: false,
        dots: false,
        loop: true,
        responsive : {
            0 : {
                items: 2
            },
            576 : {
                items: 2
            },
            768 : {
                items: 2
            },
            992 : {
                items: 2
            },
            1170 : {
                items: 2
            },
        }
    });

    $currentItem = 0;
    mis.on("dragged.owl.carousel", function (event) {
        $('.my-dots-item').removeClass('active');
        var dDirection = event.relatedTarget['_drag']['direction'];
        if( dDirection === 'left'){
            if ($currentItem < 2){
                $currentItem = $currentItem+1
                $('.my-dots-item').eq($currentItem).addClass('active');
            } else {
                $currentItem = 0
                $('.my-dots-item').eq($currentItem).addClass('active');
            }
        } else {
            if ($currentItem < 1){
                $currentItem = 2
                $('.my-dots-item').eq($currentItem).addClass('active');
            } else {
                $currentItem = $currentItem-1
                $('.my-dots-item').eq($currentItem).addClass('active');
            }
        }
        console.log($currentItem);
    });


    $(".modal-game-screen-slider").owlCarousel({
        items: 2,
        nav: true,
        navText: ['<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
        '<path d="M19.9999 10.9999H6.40994L10.7099 6.70994C10.8032 6.6167 10.8771 6.50601 10.9276 6.38419C10.9781 6.26237 11.004 6.1318 11.004 5.99994C11.004 5.86808 10.9781 5.73751 10.9276 5.61569C10.8771 5.49387 10.8032 5.38318 10.7099 5.28994C10.6167 5.1967 10.506 5.12274 10.3842 5.07228C10.2624 5.02182 10.1318 4.99585 9.99994 4.99585C9.86808 4.99585 9.73751 5.02182 9.61569 5.07228C9.49387 5.12274 9.38318 5.1967 9.28994 5.28994L3.28994 11.2899C3.19621 11.3829 3.12182 11.4935 3.07105 11.6154C3.02028 11.7372 2.99414 11.8679 2.99414 11.9999C2.99414 12.132 3.02028 12.2627 3.07105 12.3845C3.12182 12.5064 3.19621 12.617 3.28994 12.7099L9.28994 18.7099C9.3829 18.8037 9.4935 18.8781 9.61536 18.9288C9.73722 18.9796 9.86793 19.0057 9.99994 19.0057C10.132 19.0057 10.2627 18.9796 10.3845 18.9288C10.5064 18.8781 10.617 18.8037 10.7099 18.7099C10.8037 18.617 10.8781 18.5064 10.9288 18.3845C10.9796 18.2627 11.0057 18.132 11.0057 17.9999C11.0057 17.8679 10.9796 17.7372 10.9288 17.6154C10.8781 17.4935 10.8037 17.3829 10.7099 17.2899L6.40994 12.9999H19.9999C20.2652 12.9999 20.5195 12.8946 20.707 12.707C20.8946 12.5195 20.9999 12.2652 20.9999 11.9999C20.9999 11.7347 20.8946 11.4804 20.707 11.2928C20.5195 11.1053 20.2652 10.9999 19.9999 10.9999Z" fill="white"/>\n' +
        '</svg>\n','<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
        '<path d="M3.9942 13.0016L17.5842 13.0016L13.2842 17.2916C13.191 17.3849 13.117 17.4956 13.0665 17.6174C13.0161 17.7392 12.9901 17.8698 12.9901 18.0016C12.9901 18.1335 13.0161 18.2641 13.0665 18.3859C13.117 18.5077 13.191 18.6184 13.2842 18.7116C13.3774 18.8049 13.4881 18.8788 13.61 18.9293C13.7318 18.9798 13.8623 19.0057 13.9942 19.0057C14.1261 19.0057 14.2566 18.9798 14.3785 18.9293C14.5003 18.8788 14.611 18.8049 14.7042 18.7116L20.7042 12.7116C20.7979 12.6187 20.8723 12.5081 20.9231 12.3862C20.9739 12.2644 21 12.1337 21 12.0016C21 11.8696 20.9739 11.7389 20.9231 11.6171C20.8723 11.4952 20.7979 11.3846 20.7042 11.2916L14.7042 5.29165C14.6112 5.19792 14.5006 5.12352 14.3788 5.07275C14.2569 5.02198 14.1262 4.99585 13.9942 4.99585C13.8622 4.99585 13.7315 5.02198 13.6096 5.07275C13.4878 5.12352 13.3772 5.19792 13.2842 5.29165C13.1905 5.38461 13.1161 5.49521 13.0653 5.61707C13.0145 5.73893 12.9884 5.86963 12.9884 6.00165C12.9884 6.13366 13.0145 6.26436 13.0653 6.38622C13.1161 6.50808 13.1905 6.61868 13.2842 6.71164L17.5842 11.0016L3.9942 11.0016C3.72899 11.0016 3.47463 11.107 3.28709 11.2945C3.09956 11.4821 2.9942 11.7364 2.9942 12.0016C2.9942 12.2669 3.09956 12.5212 3.28709 12.7088C3.47463 12.8963 3.72899 13.0016 3.9942 13.0016Z" fill="white"/>\n' +
        '</svg>\n'],
        dots: false,
        navElement: 'div',
        margin: 24,
        responsive : {
            0 : {
                items: 2,
                margin: 8
            },
            576 : {
                items: 2,
                margin: 8,
            },
            768 : {
                items: 2,
                margin: 16,
            },
            992 : {
                items: 2,
                margin: 24,
            },
            1170 : {
                items: 3,
                margin: 24,
            },
        }
    });
    $(".modal-game-screen-slider-2").owlCarousel({
        items: 2,
        nav: true,
        navText: ['<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
        '<path d="M19.9999 10.9999H6.40994L10.7099 6.70994C10.8032 6.6167 10.8771 6.50601 10.9276 6.38419C10.9781 6.26237 11.004 6.1318 11.004 5.99994C11.004 5.86808 10.9781 5.73751 10.9276 5.61569C10.8771 5.49387 10.8032 5.38318 10.7099 5.28994C10.6167 5.1967 10.506 5.12274 10.3842 5.07228C10.2624 5.02182 10.1318 4.99585 9.99994 4.99585C9.86808 4.99585 9.73751 5.02182 9.61569 5.07228C9.49387 5.12274 9.38318 5.1967 9.28994 5.28994L3.28994 11.2899C3.19621 11.3829 3.12182 11.4935 3.07105 11.6154C3.02028 11.7372 2.99414 11.8679 2.99414 11.9999C2.99414 12.132 3.02028 12.2627 3.07105 12.3845C3.12182 12.5064 3.19621 12.617 3.28994 12.7099L9.28994 18.7099C9.3829 18.8037 9.4935 18.8781 9.61536 18.9288C9.73722 18.9796 9.86793 19.0057 9.99994 19.0057C10.132 19.0057 10.2627 18.9796 10.3845 18.9288C10.5064 18.8781 10.617 18.8037 10.7099 18.7099C10.8037 18.617 10.8781 18.5064 10.9288 18.3845C10.9796 18.2627 11.0057 18.132 11.0057 17.9999C11.0057 17.8679 10.9796 17.7372 10.9288 17.6154C10.8781 17.4935 10.8037 17.3829 10.7099 17.2899L6.40994 12.9999H19.9999C20.2652 12.9999 20.5195 12.8946 20.707 12.707C20.8946 12.5195 20.9999 12.2652 20.9999 11.9999C20.9999 11.7347 20.8946 11.4804 20.707 11.2928C20.5195 11.1053 20.2652 10.9999 19.9999 10.9999Z" fill="white"/>\n' +
        '</svg>\n','<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
        '<path d="M3.9942 13.0016L17.5842 13.0016L13.2842 17.2916C13.191 17.3849 13.117 17.4956 13.0665 17.6174C13.0161 17.7392 12.9901 17.8698 12.9901 18.0016C12.9901 18.1335 13.0161 18.2641 13.0665 18.3859C13.117 18.5077 13.191 18.6184 13.2842 18.7116C13.3774 18.8049 13.4881 18.8788 13.61 18.9293C13.7318 18.9798 13.8623 19.0057 13.9942 19.0057C14.1261 19.0057 14.2566 18.9798 14.3785 18.9293C14.5003 18.8788 14.611 18.8049 14.7042 18.7116L20.7042 12.7116C20.7979 12.6187 20.8723 12.5081 20.9231 12.3862C20.9739 12.2644 21 12.1337 21 12.0016C21 11.8696 20.9739 11.7389 20.9231 11.6171C20.8723 11.4952 20.7979 11.3846 20.7042 11.2916L14.7042 5.29165C14.6112 5.19792 14.5006 5.12352 14.3788 5.07275C14.2569 5.02198 14.1262 4.99585 13.9942 4.99585C13.8622 4.99585 13.7315 5.02198 13.6096 5.07275C13.4878 5.12352 13.3772 5.19792 13.2842 5.29165C13.1905 5.38461 13.1161 5.49521 13.0653 5.61707C13.0145 5.73893 12.9884 5.86963 12.9884 6.00165C12.9884 6.13366 13.0145 6.26436 13.0653 6.38622C13.1161 6.50808 13.1905 6.61868 13.2842 6.71164L17.5842 11.0016L3.9942 11.0016C3.72899 11.0016 3.47463 11.107 3.28709 11.2945C3.09956 11.4821 2.9942 11.7364 2.9942 12.0016C2.9942 12.2669 3.09956 12.5212 3.28709 12.7088C3.47463 12.8963 3.72899 13.0016 3.9942 13.0016Z" fill="white"/>\n' +
        '</svg>\n'],
        dots: false,
        navElement: 'div',
        margin: 24,
        responsive : {
            0 : {
                items: 3,
                margin: 8
            },
            576 : {
                items: 3,
                margin: 8,
            },
            768 : {
                items: 3,
                margin: 16,
            },
            992 : {
                items: 4,
                margin: 24,
            },
            1170 : {
                items: 4,
                margin: 24,
            },
        }
    });
});

$(window).scroll(function() {
    var paGe = $(window).scrollTop();
    if(paGe>0){
        $('.header').addClass('add-shadow');
    } else {
        $('.header').removeClass('add-shadow');
    }
});

$(document).ready(function () {
    $('.header-search-btn').on('click', function () {
        $('.search-result').addClass('active');
        $('.header-search').addClass('active');
        $('.header-lang').addClass('hide');
        $('.header-logo').addClass('hide');
        $('.header-search-btn').addClass('hide');
    });
    $('.header-search input').on('focus', function () {
        $('.search-result').addClass('active');
        $('.header-search').addClass('active');
        $('.header-lang').addClass('hide');
        $('.header-logo').addClass('hide');
        $('.header-search-btn').addClass('hide');
    });
    // $('.header-search input').on('focusout', function () {
    //     var text = $(this).val();
    //     if (text !== ''){
    //
    //     }
    //     if( $('.search-result-board-full').hasClass('active')){
    //         console.log('форма не отправлена')
    //     } else {
    //         // console.log('форма  отправлена')
    //         $('.search-result').removeClass('active');
    //         $('.header-search').removeClass('active');
    //         $('.header-lang').removeClass('hide');
    //         $('.header-logo').removeClass('hide');
    //         $('.header-search-btn').removeClass('hide');
    //     }
    // });

    $('.search-result-overlay').on('click', function () {
        searchClose();
        $('.header-search-input input').val('');
        $('.header-search').removeClass('edit');
    });
    // $(document).keydown(function(e) {
    //     // ESCAPE key pressed
    //     if(e.which == 27){
    //         searchClose();
    //     }
    // });
});

function myFocusout(){
    if( $('.search-result-board-full').hasClass('active')){
        console.log('форма не отправлена')
    } else {
        $('.header-search').removeClass('active');
        $('.header-lang').removeClass('hide');
        $('.header-logo').removeClass('hide');
        $('.header-search-btn').removeClass('hide');
    }
}
function myFocusin(){
    if( $('.search-result').hasClass('active')){} else $('.search-result').addClass('active');
    if( $('.header-search').hasClass('active')){} else $('.header-search').addClass('active');
    if( $('.header-lang').hasClass('active')){} else $('.header-lang').addClass('hide');
    if( $('.header-logo').hasClass('active')){} else $('.header-logo').addClass('hide');
    if( $('.header-search-btn').hasClass('active')){} else $('.header-search-btn').addClass('hide');
    // $('.search-result').addClass('active');
    // $('.header-search').addClass('active');
    // $('.header-lang').addClass('hide');
    // $('.header-logo').addClass('hide');
    // $('.header-search-btn').addClass('hide');
}

function searchClose(){
    $('.header-search').removeClass('active');
    $('.header-lang').removeClass('hide');
    $('.header-logo').removeClass('hide');
    $('.header-search-btn').removeClass('hide');
    $('.search-result').removeClass('active');
}



$(document).ready(function () {
    $('.header-search input').on('keypress', function () {
        $textStart = $(this).val();
    });
    $('.header-search input').on('keyup', function () {
        // $('.search-result-board-404').removeClass('active');
        // if( $('.search-result-board-404').hasClass('active')){
        //     $('.search-result-board-404').removeClass('active');
        // }

        $text = $(this).val();
        if($text != ''){
            // alert('ничего не изменилось')
            if ($('.search-result-board-404, .search-result-board-full').hasClass('active')){
                $('.header-search').removeClass('edit');
            } else {
                $('.header-search').addClass('edit');
            }
        } else {
            $('.header-search').removeClass('edit');
        }

        if($text == $textStart){
            // $('.search-result-board-full').removeClass('active');
            // alert('ничего не изменилось')
        }
        else {
            $('.search-result-board-full').removeClass('active');
            $('.search-result-board-404').removeClass('active');
            myFocusin();
            // alert('ввод изменился')
            if($text !== ''){
                if($text === 'game'){
                    $('.search-result-board-recommendations').removeClass('active');
                    $('.search-result-board-action').addClass('active');
                } else {
                    $('.search-result-board-recommendations').addClass('active');
                    $('.search-result-board-action').removeClass('active');
                }
                $('.header-search').on('submit', function () {
                    myFocusout();
                    $('.header-search').removeClass('edit');
                    // alert('dsf');
                    if($text === 'game'){
                        $('.search-result-board-recommendations').removeClass('active');
                        $('.search-result-board-action').removeClass('active');
                        $('.search-result-board-404').removeClass('active');
                        $('.search-result-board-full').addClass('active');
                        // $('.header-search-input input').val('');
                    } else {
                        $('.search-result-board-recommendations').removeClass('active');
                        $('.search-result-board-action').removeClass('active');
                        $('.search-result-board-full').removeClass('active');
                        $('.search-result-board-404').addClass('active');
                        $('.search-result-board-404 .search-result-title-big--result').text($text);
                        // $('.header-search-input input').val('');
                    }
                    return false
                });
            } else {

            }
        }

    });
});


$(document).ready(function () {
    $('.header-lang-title').on('click', function () {
        $('.header-lang-list').toggleClass('active');
    })
    $('.header-lang-list-item').on('click', function () {
        var lang = $(this).data('lang');
        $('.header-lang-title span').text(lang);
        $('.header-lang input').val(lang);
        $('.header-lang-list').removeClass('active');
        $('.header-lang-list-item').removeClass('active');
        $(this).addClass('active');
    })
});

$(document).ready(function () {
    $('.catalog-card-description-footer-play .btn').on('click', function () {
        $('.game').addClass('active');
        $('html, body').addClass('game-start');
        return false;
    })
    $('.modal-game-header-action-play .btn').on('click', function () {
        $('.game').addClass('active');
        $('html, body').addClass('game-start');
        $.fancybox.close();
        return false;
    })
    $('.modal-game-footer-play .btn').on('click', function () {
        $('.game').addClass('active');
        $('html, body').addClass('game-start');
        $.fancybox.close();
        return false;
    })
    $('.game-header-close button').on('click', function () {
        $('.game').removeClass('active');
        $('html, body').removeClass('game-start');
    })
});

$(document).ready(function () {
    $('.header-search').on('submit', function (){
        return false
    });
    $('.header-search-close button').on('click', function (){
        $('.header-search-input input').val('');
        $('.header-search').removeClass('edit');
        searchClose();

        $('.search-result-board-recommendations').addClass('active');
        $('.search-result-board-action').removeClass('active');
        $('.search-result-board-full').removeClass('active');
        $('.search-result-board-404').removeClass('active');

    })
});


$(document).ready(function () {
    $('.catalog-filter-item-simple').each(function (){
        var item = $(this);
        item.on('click', function (){
            $('.catalog-filter-item-simple').removeClass('active');
            item.addClass('active');
        });
    })
});

$(document).ready(function () {
   $('.input-wrap').each(function (){
       var item = $(this);
       $('input, textarea', item).on('focus', function (){
         placeholder();
         $('span', item).addClass('input-focus');
       });
   })
});

function placeholder(){
    $('.input-wrap').each(function (){
        var item = $(this);
        var text = $('input, textarea', item).val();
        if(text !== ''){
            // $('span', item).text(text);
            console.log('пусто');
        } else {
            $('span', item).removeClass('input-focus');
            console.log('не пусто')
        }
    })
}

$(".modal-support form").each(function(){
    $(this).validate({
        rules: {
            theme: {
                required: true,
            },
            mail: {
                required: true,
                email: true
            }
            // theme: "required",
            // mail: "required",
            // agree: "required",
        },
        messages: {
            theme: "Выберите тему обращения",
            mail: "Некорректный e-mail",
            agree: "Выразите согласие <i>на обработку персональных данных</i>"
        },
        //
        submitHandler: function(form) {
            var action = $(form).attr('action'),
                post = $(form).serializeArray();
            $.ajax({
                url: action,
                type: 'post',
                data: post,
                dataType: 'json',
                success: function(data) {},
                complete: function() {
                    $('.modal-thk-open').click();
                    function fClose(){
                        $.fancybox.close();
                    }
                    setTimeout(fClose, 5000);
                }
            });
        }
    })
});


$(window).scroll(function() {
    if($(window).scrollTop() == $(document).height() - $(window).height()) {
        $('.catalog-loading').addClass('animate-circle');
        setTimeout(sayHi, 2000);
    }
});
function sayHi() {
    $('.catalog-wrap').removeClass('catalog-wrap-hidden')
}

$(document).ready(function () {
     $(".catalog-filter-item-list-list ul").niceScroll({
         cursorwidth: "8px", // cursor width in pixel (you can also write "5px")
         background: "#E6EFF9", // change css for rail background
         cursorcolor: "#556980", // change cursor color in hex
         cursorborder: "0px solid #556980", // css definition for cursor border
         cursorborderradius: "8px", // border radius in pixel for cursor
         autohidemode: false, // how hide the scrollbar works, possible values:

     });
});

$(document).ready(function () {
    var wWidth = $(window).width()
    $(window).on('resize', function (){
         wWidth = $(window).width();
    })
    if(wWidth > 1200){
        $( ".catalog-filter-item-list" ).hover(
            function() {
                $( this ).addClass('active-2');
            }, function() {
                $( this ).removeClass('active-2');
            }
        );
    } else {
        $(".catalog-filter-item-list-title").on('click', function (){
            $('.catalog-filter-item-list').toggleClass('active-2');
        })
    }
});


$(document).ready(function () {
    $('.catalog-filter-item-list-list ul li').on('click', function () {
        var text = $(this).text();
        $('.catalog-filter-item-list-title span').text(text);
        $('.catalog-filter-item').removeClass('active-2');

        $('.catalog-filter-item-list-list ul li').removeClass('active');
        $(this).addClass('active');
    })
});

$(document).ready(function () {
    $('.header-search-clear').on('click', function () {
        $('.header-search-input input').val('');
        $('.header-search').removeClass('edit');
    })
});


$(document).ready(function () {
    $('.modal-support-form-input-select input').on('click', function () {
        $('.dropdown').addClass('active')
        $('.modal-support-form-input-select').addClass('active')
    });
    $('.modal-support-form-input-select input').on('focus', function () {
        $('.dropdown').addClass('active')
        $('.modal-support-form-input-select').addClass('active')
    });
    $('.modal-support-form-input-select input').on('focusout', function () {
        $('.dropdown').removeClass('active')
        $('.modal-support-form-input-select').removeClass('active')
    });

    $('.modal-support-form-input-select .dropdown-item').on('click', function () {
        var text = $(this).text();
        $('.modal-support-form-input-select input').val(text);
        $('.dropdown').removeClass('active');
        $('.modal-support-form-input-select').removeClass('active');
    });
});


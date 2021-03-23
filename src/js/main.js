$("input[type='checkbox']").ionCheckRadio();



// ============== Debug ===============
function res() {
    var winW = $(window).width();
    var winH = $(window).height();
    var resolution = winW + 'x' + winH;
    $('.resolution-marker').text(resolution);
}

$( document ).ready(function() {
    res();
});

$(window).on('resize', function () {
    res();
});
// ============  End Debug ============
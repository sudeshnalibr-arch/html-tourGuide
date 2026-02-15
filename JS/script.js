$(document).ready(function(){
    $('.ico-bar').click(function(){
        $('.ico-bar').toggleClass('fa-xmark');
        $('.nav-menu ul').slideToggle();
    });
    // $('.nav-item').each(function(i){
    //     $('.navlink').click(function(){
    //         if($('.nav-list').slideDown()){
    //             $('.nav-list').slideUp();
    //         }
    //     }); 
    // });
    
    $(window).resize(function(){
        if($(document).width()<=991){
            $('.nav-menu ul').hide();    
        }
        if($(document).width()>991){
            $('.nav-menu ul').show();
        }
    });
});
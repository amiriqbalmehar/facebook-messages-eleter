
var dm = 0;

showBanner();

var tt = 0;

var ssm = setInterval(function() {
    tt++;

    //	 var pt = document.querySelectorAll('[data-pagelet="MWThreadList"]')[0];
    // $(pt).scrollTop(pt.scrollHeight);

    $("#num").text("Gettting " +  getMessagesEls().length + " Messages. Please wait.");
    // console.log(tt);
    if (tt == 5) {
        deletefbmessage();
        clearInterval(ssm);
    }
}, 500);



function deletefbmessage() {

    var elms = getMessagesEls().eq(0);

    var button = elms.find('.x1k54i6l.xi81zsa');

    if (button.length) {
        button.eq(0).trigger("click");
        var s2 = setInterval(function() {
            var deleteBtn = $('[role="menuitem"]:contains("Unarchive")').eq(0);
            var isGroup = $('[role="menuitem"]:contains("Leave chat")').length;

            if (isGroup) {
                elms.attr('dfmsgs',true);
                button.eq(0).trigger("click");
                clearInterval(s2);
                setTimeout(deletefbmessage,1000);
                return;
            }

            if (deleteBtn.length) {
                deleteBtn.trigger("click");
                clearInterval(s2);

                elms.attr("dfmsgs", true);
                dm++;

                setTimeout(function() {
                    deletefbmessage();
                }, 2000);
                $("#num").text(dm + " Messages UnArchived.");
            }
        }, 500);

    } else {
        $("#num").text("UnArchive Finished. " + dm + " Messages were UnArchived.");
    }
}

function getMessagesEls(){
    var re = new RegExp("/messages(/.*)?/t/","i");
    var els = [];
    $("a[href*='/messages/']").each(function() {
        if(re.test($(this).attr('href'))){
            var parent = $(this).parents('[role="row"]').eq(0);
            if(parent.css("visibility") != "hidden" && !parent.attr('dfmsgs')){
                els.push(parent[0]);
            }
        }
    });
    return $(els);
}

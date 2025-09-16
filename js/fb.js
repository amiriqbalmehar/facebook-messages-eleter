
var dm = 0;

showBanner();

var tt = 0;

var ssm = setInterval(function() {
    tt++;
    //	 var pt = document.querySelectorAll('[data-pagelet="MWThreadList"]')[0];
    //	 $(pt).scrollTop(pt.scrollHeight);
    $("#num").text("Gettting " +  getMessagesEls().length + " Messages. Please wait.");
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
            var deleteBtn = $('[role="menuitem"]:contains("Delete")').eq(0);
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

                var s3 = setInterval(function() {
                    var b3 = $('.n75z76so.ed17d2qt:contains("Delete Conversation"),.x1s688f.xtk6v10:contains("Delete")');

                    if (b3.length) {
                        clearInterval(s3);
                        elms.attr("dfmsgs", true);
                        b3.trigger("click");
                        dm++;

                        setTimeout(function() {
                            deletefbmessage();
                        }, 2000);
                        $("#num").text(dm + " Messages Deleted.");
                        chrome.storage.local.get("license_key",function(l){
                          if(!l.license_key){
                            if(dm == 20){
                              alert("You can only delete 20 messages in the free version. Please subscribe to delete unlimited messages.");
                              window.location.href = "https://gum.co/dfmsgs";
                            }
                          }
                        })
                    }
                }, 500);
            }
        }, 500);

    } else {
        $("#num").text("Delete Finished. " + dm + " Messages were Deleted.");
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

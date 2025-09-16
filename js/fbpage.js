
var dm = 0;

showBanner();

var tt = 0;

var ssm = setInterval(function() {
    tt++;
    //	 var pt = document.querySelectorAll('[data-pagelet="MWThreadList"]')[0];
    //	 $(pt).scrollTop(pt.scrollHeight);
    $("#num").text("Gettting " + $("._4k8w._8gcz").length + " Messages. Please wait.");
    if (tt == 5) {
        deletefbmessage();
        clearInterval(ssm);
    }
}, 500);


function deletefbmessage() {

    var elms = $("._4k8w._8gcz");

    var button = $('.x1y1aw1k.xwib8y2:contains("Delete conversation")');

    if (button.length) {
        button.eq(0).trigger("click");

        var s2 = setInterval(function() {
            var deleteBtn = $(".x1swvt13.x1pi30zi:contains('Delete')[role='button']");

            if (deleteBtn.length) {
                deleteBtn.eq(0).trigger("click");
                clearInterval(s2);

                elms.attr("dfmsgs", true);
                elms.eq(1).trigger("click");
                dm++;

                setTimeout(function() {
                    deletefbmessage();
                }, 5000);
                $("#num").text(dm + " Messages Deleted.");
                chrome.storage.local.get("license_key", function(l) {
                    if (!l.license_key) {
                        if (dm == 20) {
                            alert("You can only delete 20 messages in the free version. Please subscribe to delete unlimited messages.");
                            window.location.href = "https://gum.co/dfmsgs";
                        }
                    }
                })

            }
        }, 500);

    } else {
        $("#num").text("Delete Finished. " + dm + " Messages were Deleted.");
    }
}

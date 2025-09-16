const bannerHTML = `
 <div id="ird" style="position:fixed; opacity:1; width:100%; top:0; left:0; background-color:rgba(72, 155, 219, 1); color:white; box-shadow:5px 5px 50px #efefef; z-index:99999999999999; height:55px; font-family:tahoma;">
  <span id="donate"></span>
  <h2 style="text-align:center; color:white; font-size:18px; font-weight:500; margin:0; margin-top:17px;">
    Facebook Messages Cleaner <small>( <span id='num'>...........</span> )</small>
  </h2>
  <button id="btnclose" style="float:right; margin-right:40px; cursor:pointer; background-color:#d9534f; color:white; border:1px solid maroon; margin-top:-25px; border-radius:5px; padding:4px; font-size:15px;"> Close </button>
 </div>`;

function showBanner() {
    if ($("#ird").length < 1) {
        $("html").prepend(bannerHTML);
    }

    $("#btnclose").on("click", function() {
        window.location.reload();
    });
}
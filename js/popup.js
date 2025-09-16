var currentTab;

$(document).ready(function() {
    var query = {
        active: true,
        currentWindow: true
    };

    chrome.tabs.query(query, function(tabs) {
        currentTab = tabs[0];
        if (currentTab.url.match(/facebook.com\/messages|facebook.com\/latest\/inbox/i)) {
            $("#aa").show();
        } else {
            $("#bb").show();
        }
    });
});

var app = angular.module("myapp", []);

app.controller("ctrl", function($scope) {

    var s = $scope;

    s.license = true;

    s.delete = function() {
        var file = "js/fb.js";
        if (currentTab.url.match(/facebook\.com\/latest\/inbox/i)) {
            file = "js/fbpage.js";
        }

        chrome.scripting.executeScript({
            target: {
                tabId: currentTab.id
            },
            files: ["js/jquery.min.js", "js/common.js", file]
        }, function() {
            window.close();
        });
    }

    s.archive = function() {
        chrome.scripting.executeScript({
            target: {
                tabId: currentTab.id
            },
            files: ["js/jquery.min.js", "js/common.js", "js/archive.js"]
        }, function() {
            window.close();
        });
    }

    s.unArchive = function() {
        chrome.scripting.executeScript({
            target: {
                tabId: currentTab.id
            },
            files: ["js/jquery.min.js", "js/common.js", "js/unarchive.js"]
        }, function() {
            window.close();
        });
    }
});

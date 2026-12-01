let exmprecon = null;
expone.addEventListener("submit", (event) => {
  $("#troomlimit").empty();
  document.getElementById("tstgtone").disabled = true;
  var exid = $("#chexid").val();
  var ekey = JSON.stringify($("#chpass").val());
  var url1 = "https://script.google.com/macros/s/";
  var url2 =
    "AKfycbx3VIdIxdHxEf7QzpTgzvCt3tYqlmgQNfIEjUjsuGTUKnWYfqx248Ig7A14_oEjt44CFw";
  var url =
    url1 +
    url2 +
    "/exec" +
    "?exmid=" +
    encodeURIComponent(exid) +
    "&exmps=" +
    encodeURIComponent(ekey) +
    "&action=gentestrd";
  document.getElementById("loader-vq").style.display = "block";
  $.getJSON(
    "https://api.amrit-corp.com/_header/gate/mastrowall/?target_url=" +
      encodeURIComponent(url),
    function (json) {
      if (json.records && json.records.length > 0) {
        var i = 0;
        exmprecon = json.records[i];
        var testroom = json.records[i].StuAnsFinal;
        var testroomsize = testroom.length;
        if (testroomsize > 46000) {
          document.getElementById("troomlimit").innerHTML =
            "Test Room Exceeded Limit!";
          document.getElementById("loader-vq").style.display = "none";
        }

        document.getElementById("loader-vq").style.display = "none";
        document.getElementById("expone").style.display = "none";
        document.getElementById("enrollid").style.display = "block";
        document.getElementById("right-block").style.marginTop = "140px";
        document.getElementById("expdetails").innerHTML =
          "<div align='left' style='margin-bottom:10px;color:white;border-bottom:1px solid yellow;'>" +
          "<p style='font-size:16px;'>Educator Name: <span style='font-style: italic;font-size:18px;'>" +
          json.records[i].EducatorName +
          "</span></p>" +
          "<p style='font-size:16px;'>Exam Title: <span style='font-style: italic;font-size:18px;'>" +
          json.records[i].ExamTitle +
          "</span></p>" +
          "<p style='font-size:16px;'>Description: <span style='font-style: italic;font-size:18px;'>" +
          json.records[i].ExamDescp +
          "</span></p>" +
          "<p style='font-size:16px;'>Test Duration: <span style='font-style: italic;font-size:18px;'>" +
          json.records[i].TDuration +
          "</span></p>" +
          "</div>";
        if (json.records[i].Live != "LIVE") {
          $("#exptwo").hide();
          var nwlm = document.createElement("div");
          nwlm.id = "notlvnf";
          nwlm.innerHTML = "The Exam is not LIVE. Please contact the Educator.";
          $("#expdetails").append(nwlm);
        }
        if (json.records[i].Calculator != "Enabled") {
          document.getElementById("calbtnex").disabled = "true";
        }
        var qstate = JSON.parse(JSON.stringify(json.records[i].QuesSTFinal));
        var qstateimg = JSON.parse(JSON.stringify(json.records[i].QSTimgFinal));
        var qstateops = JSON.parse(JSON.stringify(json.records[i].OPfinal));
        var qstateopimg = JSON.parse(
          JSON.stringify(json.records[i].OPimgfinal),
        );
        var qstateanst = JSON.parse(JSON.stringify(json.records[i].AnsSTfinal));
        var timedur = json.records[i].TDuration;
        var qstate2 = qstate.split('{qfin}"');
        var qstateimg2 = qstateimg.split('{qfin}"');
        var qstateops2 = qstateops.split('{qfin}"');
        var qstateopimg2 = qstateopimg.split('{qfin}"');
        var qstateanst2 = qstateanst.split('{qfin}"');

        var len = qstate2.length;
        var oplen = qstateops2.length;
        var opq = 4;
        // console.log(oplen);
        document.getElementById("responqsindx").innerHTML =
          "Q.1 - Q." + (len - 2);
        for (var k = 0; k < len - 2; k++) {
          if (k == 0) {
            var qs = qstate2[k].substring(1);
            var qsimg = qstateimg2[k].substring(1);
            var qsopsimg = qstateopimg2[k].substring(1);
            var qsanst = qstateanst2[k].substring(1);
            //  console.log(qsopsimg);
            if (qsopsimg == "null") {
              var k1 = k + 1;
              document.getElementById("viewqset").innerHTML =
                "<div class='qsecdiv-" +
                k1 +
                "'  style='font-size:16px;padding:20px;'><div style='background-color:white;padding:20px;'>" +
                "<p style='font-size:14px;font-weight:bold;'>Question No." +
                k1 +
                "</p><p>" +
                qs +
                "</p><div class='showqstimg' align='center'><img class='qrefimg' style='pointer-events:none;' " +
                "src='" +
                qsimg +
                "' onerror='this.onerror=null;this.style.display=`none`;'></div>" +
                "<div><p>A. " +
                qstateops2[k].substring(1) +
                "</p></div>" +
                "<div><p>B. " +
                qstateops2[k + 1].substring(2) +
                "</p></div>" +
                "<div><p>C. " +
                qstateops2[k + 2].substring(2) +
                "</p></div>" +
                "<div><p>D. " +
                qstateops2[k + 3].substring(2) +
                "</p></div>" +
                "<div class='showopsimg'><img class='oprefimg' style='pointer-events:none;' " +
                "src='" +
                qsopsimg +
                "' onerror='this.onerror=null;this.style.display=`none`;'></div>" +
                "<br><div align='right'><form>" +
                "<input type='text' name='qnst' id='ops" +
                k1 +
                "' value='Not Answered' style='display:none;'/>" +
                "<input type='text' class='opch' id='opchoice" +
                k1 +
                "' value='Not Answered' disabled/>" +
                "<input type='button' class='opoptions' onclick='document.getElementById(`ops" +
                k1 +
                "`).value=`A`;document.getElementById(`opchoice" +
                k1 +
                "`).value=`A`;ansrdclrch(this);' value='A'/>" +
                "<input type='button' class='opoptions'  onclick='document.getElementById(`ops" +
                k1 +
                "`).value=`B`;document.getElementById(`opchoice" +
                k1 +
                "`).value=`B`;ansrdclrch(this);' value='B'/>" +
                "<input type='button'  class='opoptions' onclick='document.getElementById(`ops" +
                k1 +
                "`).value=`C`;document.getElementById(`opchoice" +
                k1 +
                "`).value=`C`;ansrdclrch(this);' value='C'/>" +
                "<input type='button' class='opoptions'  onclick='document.getElementById(`ops" +
                k1 +
                "`).value=`D`;document.getElementById(`opchoice" +
                k1 +
                "`).value=`D`;ansrdclrch(this);' value='D'/>" +
                "<input type='button'  class='opoptions' onclick='document.getElementById(`ops" +
                k1 +
                "`).value=`Not Answered`;document.getElementById(`opchoice" +
                k1 +
                "`).value=`Not Answered`;ansrdclrch(this);' value='Clear'/>" +
                "</form></div><p class='newpmrk'><button class='btn btn-dark mrkbtn' onclick='mrkfrrev(this)'>Mark for review</button></p></div><hr></div>";

              document.getElementById("quesindex").innerHTML =
                "<button class='qstindex' onclick='showqsec(this);'>" +
                k1 +
                "</button>";
            } else {
              var k1 = k + 1;
              document.getElementById("viewqset").innerHTML =
                "<div  class='qsecdiv-" +
                k1 +
                "' style='font-size:16px;padding:20px;'><div style='background-color:white;padding:20px;'>" +
                "<p style='font-size:14px;font-weight:bold;'>Question No." +
                k1 +
                "</p><p>" +
                qs +
                "</p><div class='showqstimg' align='center'><img class='qrefimg' style='pointer-events:none;' " +
                "src='" +
                qsimg +
                "' onerror='this.onerror=null;this.style.display=`none`;'></div>" +
                "<div class='showopsimg'><img class='oprefimg' style='pointer-events:none;' " +
                "src='" +
                qsopsimg +
                "' onerror='this.onerror=null;this.style.display=`none`;'></div>" +
                "<br><div align='right'><form>" +
                "<input type='text' name='qnst' id='ops" +
                k1 +
                "' value='Not Answered' style='display:none;'/>" +
                "<input type='text' class='opch' id='opchoice" +
                k1 +
                "' value='Not Answered' disabled/>" +
                "<input type='button' class='opoptions' onclick='document.getElementById(`ops" +
                k1 +
                "`).value=`A`;document.getElementById(`opchoice" +
                k1 +
                "`).value=`A`;ansrdclrch(this);' value='A'/>" +
                "<input type='button' class='opoptions'  onclick='document.getElementById(`ops" +
                k1 +
                "`).value=`B`;document.getElementById(`opchoice" +
                k1 +
                "`).value=`B`;ansrdclrch(this);' value='B'/>" +
                "<input type='button'  class='opoptions' onclick='document.getElementById(`ops" +
                k1 +
                "`).value=`C`;document.getElementById(`opchoice" +
                k1 +
                "`).value=`C`;ansrdclrch(this);' value='C'/>" +
                "<input type='button' class='opoptions'  onclick='document.getElementById(`ops" +
                k1 +
                "`).value=`D`;document.getElementById(`opchoice" +
                k1 +
                "`).value=`D`;ansrdclrch(this);' value='D'/>" +
                "<input type='button'  class='opoptions' onclick='document.getElementById(`ops" +
                k1 +
                "`).value=`Not Answered`;document.getElementById(`opchoice" +
                k1 +
                "`).value=`Not Answered`;ansrdclrch(this);' value='Clear'/>" +
                "</form></div><p class='newpmrk'><button class='btn btn-dark mrkbtn' onclick='mrkfrrev(this)'>Mark for review</button></p></div><hr></div>";
              document.getElementById("quesindex").innerHTML =
                "<button class='qstindex' onclick='showqsec(this);'>" +
                k1 +
                "</button>";
            }
          } else {
            var kq = k + 1;
            var qs = qstate2[k].substring(2);
            var qsimg = qstateimg2[k].substring(2);
            var qsopsimg = qstateopimg2[k].substring(2);
            var qsanst = qstateanst2[k].substring(2);
            // console.log(qsopsimg);
            if (qsopsimg == "null") {
              document.getElementById("viewqset").innerHTML +=
                "<div class='qsecdiv-" +
                kq +
                "' style='font-size:16px;padding:20px;'><div style='background-color:white;padding:20px;'>" +
                "<p style='font-size:14px;font-weight:bold;'>Question No." +
                kq +
                "</p><p>" +
                qs +
                "</p><div class='showqstimg' align='center'><img class='qrefimg' style='pointer-events:none;' " +
                "src='" +
                qsimg +
                "' onerror='this.onerror=null;this.style.display=`none`;'></div>" +
                "<div><p>A. " +
                qstateops2[opq].substring(2) +
                "</p></div>" +
                "<div><p>B. " +
                qstateops2[opq + 1].substring(2) +
                "</p></div>" +
                "<div><p>C. " +
                qstateops2[opq + 2].substring(2) +
                "</p></div>" +
                "<div><p>D. " +
                qstateops2[opq + 3].substring(2) +
                "</p></div>" +
                "<div class='showopsimg'><img class='oprefimg' style='pointer-events:none;' " +
                "src='" +
                qsopsimg +
                "' onerror='this.onerror=null;this.style.display=`none`;'></div>" +
                "<br><div align='right'><form>" +
                "<input type='text' name='qnst' id='ops" +
                kq +
                "' value='Not Answered' style='display:none;'/>" +
                "<input type='text' class='opch' id='opchoice" +
                kq +
                "' value='Not Answered' disabled/>" +
                "<input type='button' class='opoptions'  onclick='document.getElementById(`ops" +
                kq +
                "`).value=`A`;document.getElementById(`opchoice" +
                kq +
                "`).value=`A`;ansrdclrch(this);' value='A'/>" +
                "<input type='button' class='opoptions'  onclick='document.getElementById(`ops" +
                kq +
                "`).value=`B`;document.getElementById(`opchoice" +
                kq +
                "`).value=`B`;ansrdclrch(this);' value='B'/>" +
                "<input type='button'  class='opoptions' onclick='document.getElementById(`ops" +
                kq +
                "`).value=`C`;document.getElementById(`opchoice" +
                kq +
                "`).value=`C`;ansrdclrch(this);' value='C'/>" +
                "<input type='button'  class='opoptions' onclick='document.getElementById(`ops" +
                kq +
                "`).value=`D`;document.getElementById(`opchoice" +
                kq +
                "`).value=`D`;ansrdclrch(this);' value='D'/>" +
                "<input type='button' class='opoptions'  onclick='document.getElementById(`ops" +
                kq +
                "`).value=`Not Answered`;document.getElementById(`opchoice" +
                kq +
                "`).value=`Not Answered`;ansrdclrch(this);' value='Clear'/>" +
                "</form></div><p class='newpmrk'><button class='btn btn-dark mrkbtn' onclick='mrkfrrev(this)'>Mark for review</button></p></div><hr></div>";
              document.getElementById("quesindex").innerHTML +=
                "<button class='qstindex' onclick='showqsec(this);'>" +
                kq +
                "</button>";
              opq = opq + 4;
            } else {
              document.getElementById("viewqset").innerHTML +=
                "<div class='qsecdiv-" +
                kq +
                "'  style='font-size:16px;padding:20px;'><div style='background-color:white;padding:20px;'>" +
                "<p style='font-size:14px;font-weight:bold;'>Question No." +
                kq +
                "</p><p>" +
                qs +
                "</p><div class='showqstimg' align='center'><img class='qrefimg' style='pointer-events:none;' " +
                "src='" +
                qsimg +
                "' onerror='this.onerror=null;this.style.display=`none`;'></div>" +
                "<div class='showopsimg'><img class='oprefimg' style='pointer-events:none;' " +
                "src='" +
                qsopsimg +
                "' onerror='this.onerror=null;this.style.display=`none`;'></div>" +
                "<br><div align='right'><form>" +
                "<input type='text' name='qnst' id='ops" +
                kq +
                "' value='Not Answered' style='display:none;'/>" +
                "<input type='text' class='opch' id='opchoice" +
                kq +
                "' value='Not Answered' disabled/>" +
                "<input type='button' class='opoptions'  onclick='document.getElementById(`ops" +
                kq +
                "`).value=`A`;document.getElementById(`opchoice" +
                kq +
                "`).value=`A`;ansrdclrch(this);' value='A'/>" +
                "<input type='button' class='opoptions'  onclick='document.getElementById(`ops" +
                kq +
                "`).value=`B`;document.getElementById(`opchoice" +
                kq +
                "`).value=`B`;ansrdclrch(this);' value='B'/>" +
                "<input type='button'  class='opoptions' onclick='document.getElementById(`ops" +
                kq +
                "`).value=`C`;document.getElementById(`opchoice" +
                kq +
                "`).value=`C`;ansrdclrch(this);' value='C'/>" +
                "<input type='button'  class='opoptions' onclick='document.getElementById(`ops" +
                kq +
                "`).value=`D`;document.getElementById(`opchoice" +
                kq +
                "`).value=`D`;ansrdclrch(this);' value='D'/>" +
                "<input type='button' class='opoptions'  onclick='document.getElementById(`ops" +
                kq +
                "`).value=`Not Answered`;document.getElementById(`opchoice" +
                kq +
                "`).value=`Not Answered`;ansrdclrch(this);' value='Clear'/>" +
                "</form></div><p class='newpmrk'><button class='btn btn-dark mrkbtn' onclick='mrkfrrev(this)'>Mark for review</button></p></div><hr></div>";
              document.getElementById("quesindex").innerHTML +=
                "<button class='qstindex' onclick='showqsec(this);'>" +
                kq +
                "</button>";
              opq = opq + 4;
            }
          }
        }
      } else {
        document.getElementById("loader-vq").style.display = "none";
      }
    },
  );
});

function mrkfrrev(label) {
  var list = document.getElementsByClassName("mrkbtn");
  list = [].slice.call(list);
  var posofq = list.indexOf(label);
  document.getElementsByClassName("qstindex")[posofq].style.backgroundColor =
    "red";
}

function ansrdclrch(label) {
  var list = document.getElementsByClassName("opoptions");
  list = [].slice.call(list);
  var posofq = list.indexOf(label);
  var position = posofq / 5;
  var pos = Math.floor(position);
  var val = document.getElementsByClassName("opch")[pos].value;
  if (val != "Not Answered") {
    document.getElementsByClassName("qstindex")[pos].style.backgroundColor =
      "green";
  } else {
    document.getElementsByClassName("qstindex")[pos].style.backgroundColor =
      "#f5cc14";
  }
}

function showqsec(label) {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
  var list = document.getElementsByClassName("qstindex");
  list = [].slice.call(list);
  var posofq = list.indexOf(label);
  var $container = $("html,body");
  var posofdiv = posofq + 1;
  var $scrollTo = $(".qsecdiv-" + posofdiv);

  $container.animate(
    {
      scrollTop: $scrollTo.offset().top - 60,
    },
    0,
  );
}

$.fn.serializeObject = function () {
  var o = {};
  var a = this.serializeArray();
  $.each(a, function () {
    if (o[this.name] !== undefined) {
      if (!o[this.name].push) {
        o[this.name] = [o[this.name]];
      }
      o[this.name].push(this.value || "");
    } else {
      o[this.name] = this.value || "";
    }
  });
  return o;
};
$(function () {
  $("form").submit(function () {
    document.getElementById("jsonqnst").value = JSON.stringify(
      $("form").serializeObject(),
    );
    return false;
  });
});

exptwo.addEventListener("submit", (event) => {
  event.preventDefault();

  var enid = String($("#chenid").val()).trim();

  console.log(exmprecon);

  document.getElementById("loader-vq").style.display = "none";

  var timedurmili = exmprecon.TDurMili;
  document.getElementById("tmili").value = timedurmili;

  var stustring = String(exmprecon.EnrolledStuFinal || "");
  var sstring = stustring.split(",");
  var lenstr = sstring.length;

  for (var k = 0; k + 2 < lenstr; k += 3) {
    var studentName = sstring[k].trim().replace(/^["']+|["']+$/g, "");
    var studentEmail = sstring[k + 1].trim().replace(/^["']+|["']+$/g, "");
    var studentEnid = sstring[k + 2].trim().replace(/^["']+|["']+$/g, "");

    if (enid === studentEnid) {
      document.getElementById("stuinfo").style.display = "block";
      document.getElementById("flsback").style.display = "none";

      document.body.style.backgroundImage = "linear-gradient(0deg,white,white)";

      document.body.style.backgroundSize = "100% 100%";

      document.getElementById("stubio").innerHTML =
        "<div style='text-align:left;'>" +
        "<p style='font-size:20px;'>Name: <span style='font-size:24px;font-style: italic;'>" +
        studentName +
        "</span></p>" +
        "<p style='font-size:20px;'>Registered Email: <span style='font-size:24px;font-style: italic;' id='tstursmid'>" +
        studentEmail +
        "</span></p></div>";

      document.getElementById("enrname").innerHTML = "Name: " + studentName;

      document.getElementById("enrmail").innerHTML =
        "<span style='font-size:14px;'>" +
        exmprecon.ExamTitle +
        " - " +
        exmprecon.ExamDescp +
        "</span>";

      document.getElementById("expdash").style.display = "none";

      return;
    }
  }

  console.log("Enrollment ID not found:", enid);
});

// exptwo.addEventListener("submit", (event) => {
//   var enid = $("#chenid").val();

//   console.log(exmprecon);

//   document.getElementById("loader-vq").style.display = "none";
//   var timedurmili = exmprecon.TDurMili;
//   document.getElementById("tmili").value = timedurmili;
//   var stustring = JSON.parse(JSON.stringify(exmprecon.EnrolledStuFinal));
//   var sstring = stustring.split(",");
//   var lenstr = sstring.length;

//   for (var k = 0; k < lenstr; k++) {
//     if (enid == sstring[k]) {
//       document.getElementById("stuinfo").style.display = "block";
//       document.getElementById("flsback").style.display = "none";
//       document.body.style.backgroundImage = "linear-gradient(0deg,white,white)";
//       document.body.style.backgroundSize = "100% 100%";
//       document.getElementById("stubio").innerHTML =
//         "<div style='text-align:left;'>" +
//         "<p style='font-size:20px;'>Name: <span style='font-size:24px;font-style: italic;'>" +
//         JSON.parse(sstring[k - 2]) +
//         "</span></p>" +
//         "<p style='font-size:20px;'>Registered Email: <span style='font-size:24px;font-style: italic;' id='tstursmid'>" +
//         JSON.parse(sstring[k - 1]) +
//         "</span></p></div>";

//       document.getElementById("enrname").innerHTML =
//         "Name: " + JSON.parse(sstring[k - 2]);
//       document.getElementById("enrmail").innerHTML =
//         "<span style='font-size:14px;'>" +
//         exmprecon.ExamTitle +
//         " - " +
//         exmprecon.ExamDescp +
//         "</span>";
//       document.getElementById("expdash").style.display = "none";

//       //setTimeout(function(){ alert("Hello"); }, timedurmili); tstursmid
//     }
//   }
// });

var h1 = document.getElementById("timer"),
  seconds = 0,
  minutes = 0,
  hours = 0,
  t;

/*function add() {
    seconds++;
    if (seconds >= 60) {
        seconds = 0;
        minutes++;
        if (minutes >= 60) {
            minutes = 0;
            hours++;
        }
    }
    
    h1.textContent = (hours ? (hours > 9 ? hours : "0" + hours) : "00") + ":" + (minutes ? (minutes > 9 ? minutes : "0" + minutes) : "00") + ":" + (seconds > 9 ? seconds : "0" + seconds);

    timer();
}*/

function timer() {
  //  t = setTimeout(add, 1000);
  //   console.log(t);
  var ttime = parseInt($("#tmili").val());
  //  console.log(ttime);
  countdown();
  // if(t===ttime+1){
  //    submitans();
  //   }
  //var ttimeleft = ttime - 300000;
  //setTimeout(showTimeleft,ttimeleft);
  setTimeout(submitans, ttime);
}

function showTimeleft() {
  document.getElementById("timer").style.display = "block";
}

function submitans() {
  $("#qnstfrm").submit();
  var mid = document.querySelector("#tstursmid").textContent.trim();

  var exid = $("#chexid").val().trim();

  // Do not use JSON.stringify for simple strings
  var expass = $("#chpass").val().trim();
  var enid = $("#chenid").val().trim();

  var jsonans = $("#jsonqnst").val();

  var url =
    "https://script.google.com/macros/s/" +
    "AKfycbyVHUQRA06TUYq-9o8sWn8OB0kFzXN0TL1SD_x7x_rdXZSJfPz3YmK7_eg2Qu2gFYvi" +
    "/exec?callback=ctrlqus";

  console.log("Exam ID:", exid);
  console.log("Password:", expass);
  console.log("Enrollment ID:", enid);
  console.log("MID:", mid);

  // Verify that chenid contains only the selected enrollment ID
  if (!exid || !expass || !enid || !mid) {
    console.error("Missing required parameters");
    return;
  }

  var request = jQuery.ajax({
    crossDomain: true,
    url: url,
    method: "GET",
    dataType: "jsonp",

    data: {
      callback: "ctrlqus",
      abcspanMOpqAMRITcorpDomainHeader: window.location.hostname,
      chexid: exid,
      chpass: expass,
      chenid: enid,
      jsonqnst: jsonans,
      mid: mid,
      action: "initans",
    },

    success: function (response) {
      console.log("Apps Script response:", response);
    },

    error: function (xhr, status, error) {
      console.error("AJAX Error:", status, error);
    },
  });

  document.getElementById("textcomp").style.display = "block";
}

// function submitans() {
//   $("#qnstfrm").submit();
//   var mid = document.querySelector("#tstursmid").textContent;
//   var exid = $("#chexid").val();
//   var expass = JSON.stringify($("#chpass").val());
//   var enid = JSON.stringify($("#chenid").val());
//   var jsonans = $("#jsonqnst").val();
//   var url1 = "https://script.google.com/macros/s/";
//   var url2 =
//     "AKfycbwDjlst4vA_s_6dYk1M7danVbciALIS7-Ah4WBOJQuaV8HAFai1U7kXm5E2mJZEwB1_";
//   var url =
//     url1 +
//     url2 +
//     "/exec" +
//     "?callback=ctrlqus&chexid=" +
//     exid +
//     "&chpass=" +
//     expass +
//     "&chenid=" +
//     enid +
//     "&jsonqnst=" +
//     jsonans +
//     "&mid=" +
//     mid +
//     "&action=initans";

//   var request = jQuery.ajax({
//     crossDomain: true,
//     url: url,
//     method: "GET",
//     dataType: "jsonp",
//   });
//   document.getElementById("textcomp").style.display = "block";
// }

function ctrlqus() {
  document.getElementById("textcomp").style.display = "none";
  document.getElementById("qcontainer").style.display = "none";
  document.getElementById("feedback").style.display = "block";
}

function checkresult() {
  var exid = $("#chexid").val();
  var enid = JSON.stringify($("#chenid").val());
  var ekey = JSON.stringify($("#chpass").val());
  var url1 = "https://script.google.com/macros/s/";
  var url2 =
    "AKfycbx3VIdIxdHxEf7QzpTgzvCt3tYqlmgQNfIEjUjsuGTUKnWYfqx248Ig7A14_oEjt44CFw";
  var url =
    url1 +
    url2 +
    "/exec" +
    "?exmid=" +
    encodeURIComponent(exid) +
    "&exmps=" +
    encodeURIComponent(ekey) +
    "&action=gentestrd";
  document.getElementById("loader-res").style.display = "block";
  $.getJSON(
    "https://api.amrit-corp.com/_header/gate/mastrowall/?target_url=" +
      encodeURIComponent(url),
    function (json) {
      if (json.records && json.records.length > 0) {
        var i = 0;
        var restr = JSON.parse(JSON.stringify(json.records[i].StuAnsFinal));
        var sprestr = restr.split("{anst},");
        var lenstr = sprestr.length;
        var ansk = JSON.parse(JSON.stringify(json.records[i].AnsSTfinal));
        var anskey = ansk.split('{qfin}",');
        var lenstrkey = anskey.length;
        //console.log(anskey[0].substring(1));
        for (var k = 0; k < lenstr; k += 2) {
          if (enid == sprestr[k]) {
            var res = sprestr[k + 1];
            var resone = JSON.parse(res);
            // console.log(resone.qnst[5]);
            var count = 0;
            for (var j = 0; j < lenstrkey - 1; j++) {
              if (resone.qnst[j] === anskey[j].substring(1)) {
                count = count + 1;
              } else {
                count = count;
              }
            }
            document.getElementById("crtans").style.display = "block";
            document.getElementById("crtans").innerHTML =
              "<p style='font-size:20px;color:green;'>Correct Answer: " +
              count +
              "</p>";
          }
        }
      }

      document.getElementById("loader-res").style.display = "none";
    },
  );
}
onselectstart = (e) => {
  e.preventDefault();
};

function genenrollid() {
  var k =
    Math.random().toString(26).substring(2, 7) +
    Math.random().toString(26).substring(2, 7);
  document.getElementById("enrollid").value = k;
}

$("#conwexid").click(function () {
  document.getElementById("continueexamid").style.display = "block";
  $(".otservice").hide();
});

$("#chperfexp").click(function () {
  $("#continueeducator").show();
  $(".otservice").hide();
});

$("#assgntst").click(function () {
  $("#assignstuexam").show();
  $(".otservice").hide();
});

$("#chresexam").click(function () {
  document.getElementById("resbrd").style.display = "block";
  $(".otservice").hide();
});

$("#sgconwexid").click(function () {
  window.open(
    "https://educator.mastrowall.com",
    "_blank",
    "location=center,height=670,width=1600,left=0,top=100,scrollbars=yes,status=yes",
  );
});
$("#sgconwstid").click(function () {
  window.open(
    "https://student.mastrowall.com",
    "_blank",
    "location=center,height=670,width=1600,left=0,top=100,scrollbars=yes,status=yes",
  );
});
$("#responqsindx,#upndd").click(function () {
  $("#quesindex,#uparw,#updwn").toggle();
});

let lastScrollTop = 0;
let width = window.innerWidth;
if (width <= 768) {
  window.addEventListener("scroll", function () {
    let currentScroll =
      window.pageYOffset || document.documentElement.scrollTop;
    if (currentScroll > lastScrollTop) {
      // Scrolling down
      document.getElementById("calculatorbtn").style.display = "none";
      document.getElementById("boxexp-two").style.display = "none";
    } else {
      // Scrolling up
      document.getElementById("calculatorbtn").style.display = "block";
      document.getElementById("boxexp-two").style.display = "block";
    }

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  });
} else {
  document.getElementById("calculatorbtn").style.display = "block";
  document.getElementById("boxexp-two").style.display = "block";
}

document.addEventListener("keydown", function (e) {
  // F12
  if (e.key === "F12") {
    e.preventDefault();
    return false;
  }

  // Ctrl + U (View Source)
  if (e.ctrlKey && e.key.toLowerCase() === "u") {
    e.preventDefault();
    return false;
  }

  // Ctrl + Shift + I (Developer Tools)
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "i") {
    e.preventDefault();
    return false;
  }

  // Ctrl + Shift + J (Console)
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "j") {
    e.preventDefault();
    return false;
  }

  // Ctrl + Shift + C (Inspect Element)
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "c") {
    e.preventDefault();
    return false;
  }
});

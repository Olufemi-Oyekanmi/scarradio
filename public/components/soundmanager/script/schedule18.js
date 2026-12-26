// // loadDoc;
// // function loadDoc() {


// //     $.ajax({
// //         url: "https://thescarradio.net/api/live-info",
// //         dataType: "jsonp", // jsonp
// //         type: "GET",
// //         jsonpCallback: 'processJSONPResponse', // add this property
// //         contentType: "application/json; charset=utf-8",
// //         success: function (result, status, xhr) {
// //             console.log(result.previous)

// //             previousTrack = result.previous.name
// //             currentTrack = result.current.name
// //             nextTrack = result.next.name
// //             currentShow = result.currentShow.name

// //             // document.getElementById("previousTrackId").textContent=previousTrack;
// //             document.getElementById("currentTrackId").textContent=currentTrack;
// //             document.getElementById("nextTrackId").textContent=nextTrack;

          

            
// //             //alert(tracks.track_title)
// //         },
// //         error: function (xhr, status, error) {
// //             console.log("Result: " + status + " " + error + " " + xhr.status + " " + xhr.statusText)
// //         }
// //     });

// // }

// function getWeekly(){
//     $.ajax({
//         url: "https://212-71-248-237.ip.linodeusercontent.com/api/week-info/",
//         dataType: "jsonp", // jsonp
//         type: "GET",
//         jsonpCallback: 'processJSONPResponse', // add this property
//         contentType: "application/json; charset=utf-8",
//         success: function (result, status, xhr) {
           
           
           

//             monday = result.monday
//             tuesday = result.tuesday
//             wednesday = result.wednesday
//             thursday = result.thursday
//             friday = result.friday
//             saturday = result.saturday
//             sunday = result.sunday
            
           

//             //monday
//             document.getElementById('monday-0').textContent= monday[0].name;
//             document.getElementById('monday-1').textContent= monday[1].name;
//             document.getElementById('monday-2').textContent= monday[2].name;
//             document.getElementById('monday-3').textContent= monday[3].name;
//             document.getElementById('monday-4').textContent= monday[4].name;
//             document.getElementById('monday-5').textContent= monday[5].name;
            
        

           
//             document.getElementById('monday-0-time').textContent= moment(monday[0].start_timestamp).format('LT');
//             document.getElementById('monday-1-time').textContent= moment(monday[1].start_timestamp).format('LT');
//             document.getElementById('monday-2-time').textContent= moment(monday[2].start_timestamp).format('LT');
//             document.getElementById('monday-3-time').textContent= moment(monday[3].start_timestamp).format('LT');
//             document.getElementById('monday-4-time').textContent= moment(monday[4].start_timestamp).format('LT');
//             document.getElementById('monday-5-time').textContent= moment(monday[5].start_timestamp).format('LT');

//             //tuesday
//             document.getElementById('tuesday-0').textContent= tuesday[0].name;
//             document.getElementById('tuesday-1').textContent= tuesday[1].name;
//             document.getElementById('tuesday-2').textContent= tuesday[2].name;
//             document.getElementById('tuesday-3').textContent= tuesday[3].name;
//             document.getElementById('tuesday-4').textContent= tuesday[4].name;
//             document.getElementById('tuesday-5').textContent= tuesday[5].name;

//             document.getElementById('tuesday-0-time').textContent= moment(tuesday[0].start_timestamp).format('LT');
//             document.getElementById('tuesday-1-time').textContent= moment(tuesday[1].start_timestamp).format('LT')
//             document.getElementById('tuesday-2-time').textContent= moment(tuesday[2].start_timestamp).format('LT')
//             document.getElementById('tuesday-3-time').textContent= moment(tuesday[3].start_timestamp).format('LT')
//             document.getElementById('tuesday-4-time').textContent= moment(tuesday[4].start_timestamp).format('LT')
//             document.getElementById('tuesday-5-time').textContent= moment(tuesday[5].start_timestamp).format('LT')

           
        
//             //wednesday
//             document.getElementById('wednesday-0').textContent= wednesday[0].name;
//             document.getElementById('wednesday-1').textContent= wednesday[1].name;
//             document.getElementById('wednesday-2').textContent= wednesday[2].name;
//             document.getElementById('wednesday-3').textContent= wednesday[3].name;
//             document.getElementById('wednesday-4').textContent= wednesday[4].name;
//             document.getElementById('wednesday-5').textContent= wednesday[5].name;

//             document.getElementById('wednesday-0-time').textContent= moment(wednesday[0].start_timestamp).format('LT')
//             document.getElementById('wednesday-1-time').textContent= moment(wednesday[1].start_timestamp).format('LT')
//             document.getElementById('wednesday-2-time').textContent= moment(wednesday[2].start_timestamp).format('LT')
//             document.getElementById('wednesday-3-time').textContent= moment(wednesday[3].start_timestamp).format('LT')
//             document.getElementById('wednesday-4-time').textContent= moment(wednesday[4].start_timestamp).format('LT')
//             document.getElementById('wednesday-5-time').textContent= moment(wednesday[5].start_timestamp).format('LT')
              
//           //thursday
//           document.getElementById('thursday-0').textContent= thursday[0].name;
//           document.getElementById('thursday-1').textContent= thursday[1].name;
//           document.getElementById('thursday-2').textContent= thursday[2].name;
//           document.getElementById('thursday-3').textContent= thursday[3].name;
//           document.getElementById('thursday-4').textContent= thursday[4].name;
//           document.getElementById('thursday-5').textContent= thursday[5].name;

//             document.getElementById('thursday-0-time').textContent= moment(thursday[0].start_timestamp).format('LT')
//             document.getElementById('thursday-1-time').textContent= moment(thursday[1].start_timestamp).format('LT');
//             document.getElementById('thursday-2-time').textContent= moment(thursday[2].start_timestamp).format('LT');
//             document.getElementById('thursday-3-time').textContent= moment(thursday[3].start_timestamp).format('LT');
//             document.getElementById('thursday-4-time').textContent= moment(thursday[4].start_timestamp).format('LT');
//             document.getElementById('thursday-5-time').textContent= moment(thursday[5].start_timestamp).format('LT');

//           //friday
//           document.getElementById('friday-1').textContent= friday[1].name;
//           document.getElementById('friday-2').textContent= friday[2].name;
//           document.getElementById('friday-3').textContent= friday[3].name;
//           document.getElementById('friday-4').textContent= friday[4].name;
//             document.getElementById('friday-5').textContent= friday[5].name;
//       document.getElementById('friday-0').textContent= friday[0].name;

//             document.getElementById('friday-0-time').textContent= moment(friday[0].start_timestamp).format('LT');
//             document.getElementById('friday-1-time').textContent= moment(friday[1].start_timestamp).format('LT');
//             document.getElementById('friday-2-time').textContent= moment(friday[2].start_timestamp).format('LT');
//             document.getElementById('friday-3-time').textContent= moment(friday[3].start_timestamp).format('LT');
//           document.getElementById('friday-4-time').textContent= moment(friday[4].start_timestamp).format('LT');
//             document.getElementById('friday-5-time').textContent= moment(friday[5].start_timestamp).format('LT');

//           //saturday
//           document.getElementById('saturday-1').textContent= saturday[1].name;
//           document.getElementById('saturday-2').textContent= saturday[2].name;
//           document.getElementById('saturday-3').textContent= saturday[3].name;
//             document.getElementById('saturday-4').textContent= saturday[4].name;
//         document.getElementById('saturday-5').textContent= saturday[5].name;
//         document.getElementById('saturday-0').textContent= saturday[0].name;

//           document.getElementById('saturday-0-time').textContent= moment(saturday[0].start_timestamp).format('LT');
//             document.getElementById('saturday-1-time').textContent= moment(saturday[1].start_timestamp).format('LT');
//             document.getElementById('saturday-2-time').textContent= moment(saturday[2].start_timestamp).format('LT');
//           document.getElementById('saturday-3-time').textContent= moment(saturday[3].start_timestamp).format('LT');
//           document.getElementById('saturday-4-time').textContent= moment(saturday[4].start_timestamp).format('LT');
//           document.getElementById('saturday-5-time').textContent= moment(saturday[5].start_timestamp).format('LT');

//           //sunday
//           document.getElementById('sunday-1').textContent= sunday[1].name;
//           document.getElementById('sunday-2').textContent= sunday[2].name;
//           document.getElementById('sunday-3').textContent= sunday[3].name;
//              document.getElementById('sunday-4').textContent= sunday[4].name;
//         document.getElementById('sunday-5').textContent= sunday[5].name;
//         document.getElementById('sunday-0').textContent= sunday[0].name;

//           document.getElementById('sunday-0-time').textContent= moment(sunday[0].start_timestamp).format('LT');
//             document.getElementById('sunday-1-time').textContent= moment(sunday[1].start_timestamp).format('LT');
//             document.getElementById('sunday-2-time').textContent= moment(sunday[2].start_timestamp).format('LT');
//             document.getElementById('sunday-3-time').textContent= moment(sunday[3].start_timestamp).format('LT');
//             document.getElementById('sunday-4-time').textContent= moment(sunday[4].start_timestamp).format('LT');
//             document.getElementById('sunday-5-time').textContent= moment(sunday[5].start_timestamp).format('LT');


//             //tueesday
//             //document.getElementById("currentTrackId").textContent=currentTrack;
//             // document.getElementById("nextTrackId").textContent=nextTrack;

            
//             //alert(tracks.track_title)
//         },
//         error: function (xhr, status, error) {
//             console.log("Result: " + status + " " + error + " " + xhr.status + " " + xhr.statusText)
//         }
//     });
// }

//     // jQuery(document).ready(function ($) {
//     //     // Your code here
//     // });

//     // $(document).ready(function() { 
//     //     loadDoc()
//     //     getWeekly()

//     // } );

//     // window.onload = function(e){ 
//     //     alert("hi")
//     //     console.log("window.onload", e, Date.now() ,window.tdiff, 
//     //     (window.tdiff[1] = Date.now()) && window.tdiff.reduce(fred) ); 
//     // }

    
//     // function getCurrentMusic(){
//     //     $.ajax({url: "http://109.74.206.167/api/live-info", success: function(result){
//     //         alert(result)
//     //     }});
       
//     // }


//     var mybutton = document.getElementById("myBtn");

//     // When the user scrolls down 20px from the top of the document, show the button
//     window.onscroll = function() {scrollFunction()};

//     function scrollFunction() {
//     if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
//         mybutton.style.display = "block";
//     } else {
//         mybutton.style.display = "none";
//     }
//     }

//     // When the user clicks on the button, scroll to the top of the document
//     function topFunction() {
//     document.body.scrollTop = 0;
//     document.documentElement.scrollTop = 0;
//     }

//         window.onscroll = function() {myFunction()};

//     var navbar = document.getElementById("navbar");
//     var sticky = navbar.offsetTop;

//     function myFunction() {
//       if (window.pageYOffset >= sticky) {
//         navbar.classList.add("sticky")
//       } else {
//         navbar.classList.remove("sticky");
//       }
//     }

// loadDoc;
// function loadDoc() {


//     $.ajax({
//         url: "https://thescarradio.net/api/live-info",
//         dataType: "jsonp", // jsonp
//         type: "GET",
//         jsonpCallback: 'processJSONPResponse', // add this property
//         contentType: "application/json; charset=utf-8",
//         success: function (result, status, xhr) {
//             console.log(result.previous)

//             previousTrack = result.previous.name
//             currentTrack = result.current.name
//             nextTrack = result.next.name
//             currentShow = result.currentShow.name

//             // document.getElementById("previousTrackId").textContent=previousTrack;
//             document.getElementById("currentTrackId").textContent=currentTrack;
//             document.getElementById("nextTrackId").textContent=nextTrack;

          

            
//             //alert(tracks.track_title)
//         },
//         error: function (xhr, status, error) {
//             console.log("Result: " + status + " " + error + " " + xhr.status + " " + xhr.statusText)
//         }
//     });

// }

function getWeekly(){
    $.ajax({
        url: "https://212-71-248-237.ip.linodeusercontent.com/api/week-info/",
        dataType: "jsonp", // jsonp
        type: "GET",
        jsonpCallback: 'processJSONPResponse', // add this property
        contentType: "application/json; charset=utf-8",
        success: function (result, status, xhr) {
           
           
           

            monday = result.monday
            tuesday = result.tuesday
            wednesday = result.wednesday
            thursday = result.thursday
            friday = result.friday
            saturday = result.saturday
            sunday = result.sunday
            
           

            //monday
            document.getElementById('monday-0').textContent= monday[0].name;
            document.getElementById('monday-1').textContent= monday[1].name;
            document.getElementById('monday-2').textContent= monday[2].name;
            document.getElementById('monday-3').textContent= monday[3].name;
            document.getElementById('monday-4').textContent= monday[4].name;
            document.getElementById('monday-5').textContent= monday[5].name;
            document.getElementById('monday-6').textContent= monday[6].name;
            document.getElementById('monday-7').textContent= monday[7].name;

            document.getElementById('monday-0-time').textContent= moment(monday[0].start_timestamp).format('LT');
            document.getElementById('monday-1-time').textContent= moment(monday[1].start_timestamp).format('LT');
            document.getElementById('monday-2-time').textContent= moment(monday[2].start_timestamp).format('LT');
            document.getElementById('monday-3-time').textContent= moment(monday[3].start_timestamp).format('LT');
            document.getElementById('monday-4-time').textContent= moment(monday[4].start_timestamp).format('LT');
            document.getElementById('monday-5-time').textContent= moment(monday[5].start_timestamp).format('LT');
            document.getElementById('monday-6-time').textContent= moment(monday[6].start_timestamp).format('LT');
            document.getElementById('monday-7-time').textContent= moment(monday[7].start_timestamp).format('LT');
  

            //tuesday
            document.getElementById('tuesday-0').textContent= tuesday[0].name;
            document.getElementById('tuesday-1').textContent= tuesday[1].name;
            document.getElementById('tuesday-2').textContent= tuesday[2].name;
            document.getElementById('tuesday-3').textContent= tuesday[3].name;
            document.getElementById('tuesday-4').textContent= tuesday[4].name;
            document.getElementById('tuesday-5').textContent= tuesday[5].name;
            document.getElementById('tuesday-6').textContent= tuesday[6].name;
            document.getElementById('tuesday-7').textContent= tuesday[7].name;
 
            document.getElementById('tuesday-0-time').textContent= moment(tuesday[0].start_timestamp).format('LT');
            document.getElementById('tuesday-1-time').textContent= moment(tuesday[1].start_timestamp).format('LT')
            document.getElementById('tuesday-2-time').textContent= moment(tuesday[2].start_timestamp).format('LT')
            document.getElementById('tuesday-3-time').textContent= moment(tuesday[3].start_timestamp).format('LT')
            document.getElementById('tuesday-4-time').textContent= moment(tuesday[4].start_timestamp).format('LT')
            document.getElementById('tuesday-5-time').textContent= moment(tuesday[5].start_timestamp).format('LT')
            document.getElementById('tuesday-6-time').textContent= moment(tuesday[6].start_timestamp).format('LT');
            document.getElementById('tuesday-7-time').textContent= moment(tuesday[7].start_timestamp).format('LT');
         

           
        
            //wednesday
            document.getElementById('wednesday-0').textContent= wednesday[0].name;
            document.getElementById('wednesday-1').textContent= wednesday[1].name;
            document.getElementById('wednesday-2').textContent= wednesday[2].name;
            document.getElementById('wednesday-3').textContent= wednesday[3].name;
            document.getElementById('wednesday-4').textContent= wednesday[4].name;
            document.getElementById('wednesday-5').textContent= wednesday[5].name;

            document.getElementById('wednesday-6').textContent= wednesday[6].name;
            document.getElementById('wednesday-7').textContent= wednesday[7].name;


            document.getElementById('wednesday-0-time').textContent= moment(wednesday[0].start_timestamp).format('LT')
            document.getElementById('wednesday-1-time').textContent= moment(wednesday[1].start_timestamp).format('LT')
            document.getElementById('wednesday-2-time').textContent= moment(wednesday[2].start_timestamp).format('LT')
            document.getElementById('wednesday-3-time').textContent= moment(wednesday[3].start_timestamp).format('LT')
            document.getElementById('wednesday-4-time').textContent= moment(wednesday[4].start_timestamp).format('LT')
            document.getElementById('wednesday-5-time').textContent= moment(wednesday[5].start_timestamp).format('LT')

            document.getElementById('wednesday-6-time').textContent= moment(wednesday[6].start_timestamp).format('LT');
            document.getElementById('wednesday-7-time').textContent= moment(wednesday[7].start_timestamp).format('LT');
           
              
           //thursday
           document.getElementById('thursday-0').textContent= thursday[0].name;
           document.getElementById('thursday-1').textContent= thursday[1].name;
           document.getElementById('thursday-2').textContent= thursday[2].name;
           document.getElementById('thursday-3').textContent= thursday[3].name;
           document.getElementById('thursday-4').textContent= thursday[4].name;
           document.getElementById('thursday-5').textContent= thursday[5].name;

           document.getElementById('thursday-6').textContent= thursday[6].name;
            document.getElementById('thursday-7').textContent= thursday[7].name;


            document.getElementById('thursday-0-time').textContent= moment(thursday[0].start_timestamp).format('LT')
            document.getElementById('thursday-1-time').textContent= moment(thursday[1].start_timestamp).format('LT')
            document.getElementById('thursday-2-time').textContent= moment(thursday[2].start_timestamp).format('LT')
            document.getElementById('thursday-3-time').textContent= moment(thursday[3].start_timestamp).format('LT')
            document.getElementById('thursday-4-time').textContent= moment(thursday[4].start_timestamp).format('LT')
            document.getElementById('thursday-5-time').textContent= moment(thursday[5].start_timestamp).format('LT')

            document.getElementById('thursday-6-time').textContent= moment(thursday[6].start_timestamp).format('LT');
            document.getElementById('thursday-7-time').textContent= moment(thursday[7].start_timestamp).format('LT');
 

           //friday
           document.getElementById('friday-1').textContent= friday[1].name;
           document.getElementById('friday-2').textContent= friday[2].name;
           document.getElementById('friday-3').textContent= friday[3].name;
           document.getElementById('friday-4').textContent= friday[4].name;
            document.getElementById('friday-5').textContent= friday[5].name;
       document.getElementById('friday-0').textContent= friday[0].name;

       document.getElementById('friday-6').textContent= friday[6].name;
       document.getElementById('friday-7').textContent= friday[7].name;


       document.getElementById('friday-0-time').textContent= moment(friday[0].start_timestamp).format('LT')
       document.getElementById('friday-1-time').textContent= moment(friday[1].start_timestamp).format('LT')
       document.getElementById('friday-2-time').textContent= moment(friday[2].start_timestamp).format('LT')
       document.getElementById('friday-3-time').textContent= moment(friday[3].start_timestamp).format('LT')
       document.getElementById('friday-4-time').textContent= moment(friday[4].start_timestamp).format('LT')
       document.getElementById('friday-5-time').textContent= moment(friday[5].start_timestamp).format('LT')

       document.getElementById('friday-6-time').textContent= moment(friday[6].start_timestamp).format('LT');
       document.getElementById('friday-7-time').textContent= moment(friday[7].start_timestamp).format('LT');



           //saturday
           document.getElementById('saturday-1').textContent= saturday[1].name;
           document.getElementById('saturday-2').textContent= saturday[2].name;
           document.getElementById('saturday-3').textContent= saturday[3].name;
            document.getElementById('saturday-4').textContent= saturday[4].name;
        document.getElementById('saturday-5').textContent= saturday[5].name;
        document.getElementById('saturday-0').textContent= saturday[0].name;
        document.getElementById('saturday-6').textContent= saturday[6].name;
        document.getElementById('saturday-7').textContent= saturday[7].name;


        document.getElementById('saturday-0-time').textContent= moment(saturday[0].start_timestamp).format('LT')
        document.getElementById('saturday-1-time').textContent= moment(saturday[1].start_timestamp).format('LT')
        document.getElementById('saturday-2-time').textContent= moment(saturday[2].start_timestamp).format('LT')
        document.getElementById('saturday-3-time').textContent= moment(saturday[3].start_timestamp).format('LT')
        document.getElementById('saturday-4-time').textContent= moment(saturday[4].start_timestamp).format('LT')
        document.getElementById('saturday-5-time').textContent= moment(saturday[5].start_timestamp).format('LT')

        document.getElementById('saturday-6-time').textContent= moment(saturday[6].start_timestamp).format('LT');
        document.getElementById('saturday-7-time').textContent= moment(saturday[7].start_timestamp).format('LT');


           //sunday
           document.getElementById('sunday-1').textContent= sunday[1].name;
           document.getElementById('sunday-2').textContent= sunday[2].name;
           document.getElementById('sunday-3').textContent= sunday[3].name;
             document.getElementById('sunday-4').textContent= sunday[4].name;
        document.getElementById('sunday-5').textContent= sunday[5].name;
        document.getElementById('sunday-0').textContent= sunday[0].name;

        document.getElementById('sunday-6').textContent= sunday[6].name;
        document.getElementById('sunday-7').textContent= sunday[7].name;


        document.getElementById('sunday-0-time').textContent= moment(sunday[0].start_timestamp).format('LT')
        document.getElementById('sunday-1-time').textContent= moment(sunday[1].start_timestamp).format('LT')
        document.getElementById('sunday-2-time').textContent= moment(sunday[2].start_timestamp).format('LT')
        document.getElementById('sunday-3-time').textContent= moment(sunday[3].start_timestamp).format('LT')
        document.getElementById('sunday-4-time').textContent= moment(sunday[4].start_timestamp).format('LT')
        document.getElementById('sunday-5-time').textContent= moment(sunday[5].start_timestamp).format('LT')

        document.getElementById('sunday-6-time').textContent= moment(sunday[6].start_timestamp).format('LT');
        document.getElementById('sunday-7-time').textContent= moment(sunday[7].start_timestamp).format('LT');




            //tueesday
            //document.getElementById("currentTrackId").textContent=currentTrack;
            // document.getElementById("nextTrackId").textContent=nextTrack;

            
            //alert(tracks.track_title)
        },
        error: function (xhr, status, error) {
            console.log("Result: " + status + " " + error + " " + xhr.status + " " + xhr.statusText)
        }
    });
}

    // jQuery(document).ready(function ($) {
    //     // Your code here
    // });

    // $(document).ready(function() { 
    //     loadDoc()
    //     getWeekly()

    // } );

    // window.onload = function(e){ 
    //     alert("hi")
    //     console.log("window.onload", e, Date.now() ,window.tdiff, 
    //     (window.tdiff[1] = Date.now()) && window.tdiff.reduce(fred) ); 
    // }

    
    // function getCurrentMusic(){
    //     $.ajax({url: "http://109.74.206.167/api/live-info", success: function(result){
    //         alert(result)
    //     }});
       
    // }


    var mybutton = document.getElementById("myBtn");

    // When the user scrolls down 20px from the top of the document, show the button
    window.onscroll = function() {scrollFunction()};

    function scrollFunction() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
    }

    // When the user clicks on the button, scroll to the top of the document
    function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    }

        window.onscroll = function() {myFunction()};

    var navbar = document.getElementById("navbar");
    var sticky = navbar.offsetTop;

    function myFunction() {
      if (window.pageYOffset >= sticky) {
        navbar.classList.add("sticky")
      } else {
        navbar.classList.remove("sticky");
      }
    }
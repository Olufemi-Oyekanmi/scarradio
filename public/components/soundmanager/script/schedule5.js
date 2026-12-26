// loadDoc();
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
            // document.getElementById('monday-3').textContent= monday[3].name;
            // document.getElementById('monday-4').textContent= monday[4].name;
            // document.getElementById('monday-5').textContent= monday[5].name;

            
          
            document.getElementById('monday-0-time').textContent= moment(monday[0].start_timestamp).format('YYYY-MM-DDTHH:mm:ss');
            //document.getElementById('monday-0-time').textContent= new Date(monday[0].start_timestamp).toL;
            document.getElementById('monday-1-time').textContent= new Date(monday[1].start_timestamp).toLocaleTimeString();
            document.getElementById('monday-2-time').textContent= new Date(monday[2].start_timestamp).toLocaleTimeString();
            // document.getElementById('monday-3-time').textContent= new Date(monday[3].start_timestamp).toLocaleTimeString();
            // document.getElementById('monday-4-time').textContent= new Date(monday[4].start_timestamp).toLocaleTimeString();
            // document.getElementById('monday-5-time').textContent= new Date(monday[5].start_timestamp).toLocaleTimeString();

            //tuesday
            document.getElementById('tuesday-0').textContent= tuesday[0].name;
            document.getElementById('tuesday-1').textContent= tuesday[1].name;
            document.getElementById('tuesday-2').textContent= tuesday[2].name;
            // document.getElementById('tuesday-3').textContent= tuesday[3].name;
            // document.getElementById('tuesday-4').textContent= tuesday[4].name;
            // document.getElementById('tuesday-5').textContent= tuesday[5].name;

            document.getElementById('tuesday-0-time').textContent= new Date(tuesday[0].start_timestamp).toLocaleTimeString();
            document.getElementById('tuesday-1-time').textContent= new Date(tuesday[1].start_timestamp).toLocaleTimeString();
            document.getElementById('tuesday-2-time').textContent= new Date(tuesday[2].start_timestamp).toLocaleTimeString();
            // document.getElementById('tuesday-3-time').textContent= new Date(tuesday[3].start_timestamp).toLocaleTimeString();
            // document.getElementById('tuesday-4-time').textContent= new Date(tuesday[4].start_timestamp).toLocaleTimeString();
            // document.getElementById('tuesday-5-time').textContent= new Date(tuesday[5].start_timestamp).toLocaleTimeString();

           
        
            //wednesday
            document.getElementById('wednesday-0').textContent= wednesday[0].name;
            document.getElementById('wednesday-1').textContent= wednesday[1].name;
            document.getElementById('wednesday-2').textContent= wednesday[2].name;
            document.getElementById('wednesday-3').textContent= wednesday[3].name;
            document.getElementById('wednesday-4').textContent= wednesday[4].name;
            document.getElementById('wednesday-5').textContent= wednesday[5].name;

            document.getElementById('wednesday-0-time').textContent= new Date(wednesday[0].start_timestamp).toLocaleTimeString();
            document.getElementById('wednesday-1-time').textContent= new Date(wednesday[1].start_timestamp).toLocaleTimeString();
            document.getElementById('wednesday-2-time').textContent= new Date(wednesday[2].start_timestamp).toLocaleTimeString();
            document.getElementById('wednesday-3-time').textContent= new Date(wednesday[3].start_timestamp).toLocaleTimeString();
            document.getElementById('wednesday-4-time').textContent= new Date(wednesday[4].start_timestamp).toLocaleTimeString();
            document.getElementById('wednesday-5-time').textContent= new Date(wednesday[5].start_timestamp).toLocaleTimeString();
              
           //thursday
           document.getElementById('thursday-0').textContent= thursday[0].name;
           document.getElementById('thursday-1').textContent= thursday[1].name;
           document.getElementById('thursday-2').textContent= thursday[2].name;
           document.getElementById('thursday-3').textContent= thursday[3].name;
           document.getElementById('thursday-4').textContent= thursday[4].name;
           document.getElementById('thursday-5').textContent= thursday[5].name;

            document.getElementById('thursday-0-time').textContent= new Date(thursday[0].start_timestamp).toLocaleTimeString();
            document.getElementById('thursday-1-time').textContent= new Date(thursday[1].start_timestamp).toLocaleTimeString();
            document.getElementById('thursday-2-time').textContent= new Date(thursday[2].start_timestamp).toLocaleTimeString();
            document.getElementById('thursday-3-time').textContent= new Date(thursday[3].start_timestamp).toLocaleTimeString();
            document.getElementById('thursday-4-time').textContent= new Date(thursday[4].start_timestamp).toLocaleTimeString();
            document.getElementById('thursday-5-time').textContent= new Date(thursday[5].start_timestamp).toLocaleTimeString();

           //friday
           document.getElementById('friday-1').textContent= friday[1].name;
           document.getElementById('friday-2').textContent= friday[2].name;
           document.getElementById('friday-3').textContent= friday[3].name;
        //   document.getElementById('friday-4').textContent= friday[4].name;
        //   document.getElementById('friday-5').textContent= friday[5].name;
        //   document.getElementById('friday-0').textContent= friday[0].name;

            document.getElementById('friday-0-time').textContent= new Date(friday[0].start_timestamp).toLocaleTimeString();
            document.getElementById('friday-1-time').textContent= new Date(friday[1].start_timestamp).toLocaleTimeString();
            document.getElementById('friday-2-time').textContent= new Date(friday[2].start_timestamp).toLocaleTimeString();
            // document.getElementById('friday-3-time').textContent= new Date(friday[3].start_timestamp).toLocaleTimeString();
            // document.getElementById('friday-4-time').textContent= new Date(friday[4].start_timestamp).toLocaleTimeString();
            // document.getElementById('friday-5-time').textContent= new Date(friday[5].start_timestamp).toLocaleTimeString();

           //saturday
           document.getElementById('saturday-1').textContent= saturday[1].name;
           document.getElementById('saturday-2').textContent= saturday[2].name;
           document.getElementById('saturday-3').textContent= saturday[3].name;
        //   document.getElementById('saturday-4').textContent= saturday[4].name;
        //   document.getElementById('saturday-5').textContent= saturday[5].name;
        //   document.getElementById('saturday-0').textContent= saturday[0].name;

           document.getElementById('saturday-0-time').textContent= new Date(saturday[0].start_timestamp).toLocaleTimeString();
            document.getElementById('saturday-1-time').textContent= new Date(saturday[1].start_timestamp).toLocaleTimeString();
            document.getElementById('saturday-2-time').textContent= new Date(saturday[2].start_timestamp).toLocaleTimeString();
            // document.getElementById('saturday-3-time').textContent= new Date(saturday[3].start_timestamp).toLocaleTimeString();
            // document.getElementById('saturday-4-time').textContent= new Date(saturday[4].start_timestamp).toLocaleTimeString();
            // document.getElementById('saturday-5-time').textContent= new Date(saturday[5].start_timestamp).toLocaleTimeString();

           //sunday
           document.getElementById('sunday-1').textContent= sunday[1].name;
           document.getElementById('sunday-2').textContent= sunday[2].name;
           document.getElementById('sunday-3').textContent= sunday[3].name;
        //   document.getElementById('sunday-4').textContent= sunday[4].name;
        //   document.getElementById('sunday-5').textContent= sunday[5].name;
        //   document.getElementById('sunday-0').textContent= sunday[0].name;

           document.getElementById('sunday-0-time').textContent= new Date(sunday[0].start_timestamp).toLocaleTimeString();
            document.getElementById('sunday-1-time').textContent= new Date(sunday[1].start_timestamp).toLocaleTimeString();
            document.getElementById('sunday-2-time').textContent= new Date(sunday[2].start_timestamp).toLocaleTimeString();
            // document.getElementById('sunday-3-time').textContent= new Date(sunday[3].start_timestamp).toLocaleTimeString();
            // document.getElementById('sunday-4-time').textContent= new Date(sunday[4].start_timestamp).toLocaleTimeString();
            // document.getElementById('sunday-5-time').textContent= new Date(sunday[5].start_timestamp).toLocaleTimeString();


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
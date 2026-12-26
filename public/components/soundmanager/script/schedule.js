    function getWeekly() {
        // ✅ Use browser-detected timezone
        const visitorTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

        // Fetch weekly schedule
        $.ajax({
            url: "https://libretime.thescarradio.com/api/week-info/",
            dataType: "jsonp",
            type: "GET",
            jsonpCallback: 'processJSONPResponse',
            contentType: "application/json; charset=utf-8",
            success: function (result) {
                const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
                daysOfWeek.forEach(day => {
                    const events = result[day];

                    if (Array.isArray(events)) {
                        events.forEach((event, index) => {
                            const eventName = document.getElementById(`${day}-${index}`);
                            const eventTime = document.getElementById(`${day}-${index}-time`);
    
                            if (eventName && eventTime) {
                                eventName.textContent = event.name;
                                eventTime.textContent = moment(event.start_timestamp).tz(visitorTimezone).format('LT');
                            }
                        });
                    } else {
                        console.warn(`No valid events array for ${day}`);
                    }
                });
            },
            error: function (xhr, status, error) {
                console.error(`Error fetching week info: ${status} - ${error}`);
            }
        });
    }
/* =========================================================
   CAMPUS VOICE
   COMPLETE JAVASCRIPT
   =========================================================

   Includes:
   - Theme
   - Timetable Groups A/B/C/D
   - Today's Classes
   - Full Weekly Schedule
   - Group tabs on dashboard.html
   - Next Class
   - Countdown
   - Translator
   - Speech Recognition
   - Text-to-Speech
   - Notifications
   - Notification Timing
   - Custom Notification Sound
   - File Picker
   - Settings
   - Profile
   - Ask Campus
========================================================= */


document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       HELPERS
    ===================================================== */

    const $ = (selector) =>
        document.querySelector(selector);


    const $$ = (selector) =>
        document.querySelectorAll(selector);


    function refreshIcons() {

        if (window.lucide) {
            lucide.createIcons();
        }

    }



    /* =====================================================
       THEME
    ===================================================== */

    const themeToggle =
        $("#themeToggle");

    const settingsThemeToggle =
        $("#settingsThemeToggle");


    function applyTheme(theme) {

        document.body.classList.toggle(
            "dark-mode",
            theme === "dark"
        );


        localStorage.setItem(
            "theme",
            theme
        );


        if (themeToggle) {

            themeToggle.innerHTML =
                theme === "dark"
                    ? '<i data-lucide="sun"></i>'
                    : '<i data-lucide="moon"></i>';

        }


        refreshIcons();

    }


    applyTheme(
        localStorage.getItem("theme") === "dark"
            ? "dark"
            : "light"
    );


    themeToggle?.addEventListener(
        "click",
        () => {

            const isDark =
                document.body.classList.contains(
                    "dark-mode"
                );


            applyTheme(
                isDark
                    ? "light"
                    : "dark"
            );

        }
    );


    settingsThemeToggle?.addEventListener(
        "click",
        () => {

            const isDark =
                document.body.classList.contains(
                    "dark-mode"
                );


            applyTheme(
                isDark
                    ? "light"
                    : "dark"
            );

        }
    );



    /* =====================================================
       2030 TIMETABLE
    ===================================================== */

    const timetable = {

        /* ===================================================
           GROUP A
        =================================================== */

        A: {

            Monday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "ICP",
                    teacher: "Akansha",
                    room: "Class A 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "English",
                    teacher: "Fiza",
                    room: "Class B 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Tuesday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "Web Dev",
                    teacher: "Shubham",
                    room: "Class B 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "Maths",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Wednesday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "ICP",
                    teacher: "Akansha",
                    room: "Class A 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "Maths",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "14:30",
                    end: "16:00",
                    subject: "English",
                    teacher: "Fiza",
                    room: "Class B 2nd floor"
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "ICP LAB",
                    teacher: "Akansha",
                    room: "Class B 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Thursday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "Web Dev",
                    teacher: "Shubham",
                    room: "Class B 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "Maths",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "Web Dev LAB",
                    teacher: "Shubham",
                    room: "Class A 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Friday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "ICP",
                    teacher: "Akansha",
                    room: "Class A 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "ICP LAB",
                    teacher: "Akansha",
                    room: "Class B 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Saturday: [],
            Sunday: []

        },


        /* ===================================================
           GROUP B
        =================================================== */

        B: {

            Monday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "ICP",
                    teacher: "Akansha",
                    room: "Class A 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "Maths",
                    teacher: "Ayush",
                    room: "Class A 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "ICP LAB",
                    teacher: "Akansha",
                    room: "Class A 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Tuesday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "English",
                    teacher: "Fiza",
                    room: "Class B 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "14:30",
                    end: "16:00",
                    subject: "Web Dev",
                    teacher: "Shubham",
                    room: "Class B 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Wednesday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "ICP",
                    teacher: "Akansha",
                    room: "Class A 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "Maths",
                    teacher: "Ayush",
                    room: "Class A 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "ICP LAB",
                    teacher: "Akansha",
                    room: "Class C 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Thursday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "English",
                    teacher: "Fiza",
                    room: "Class B 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "Web Dev",
                    teacher: "Shubham",
                    room: "Class B 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "Web Dev LAB",
                    teacher: "Shubham",
                    room: "Class A 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Friday: [

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "Web Dev LAB",
                    teacher: "Shubham",
                    room: "Class C Ground floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Saturday: [],
            Sunday: []

        },


        /* ===================================================
           GROUP C
        =================================================== */

        C: {

            Monday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "ICP",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "Maths",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "ICP LAB",
                    teacher: "Pushkar",
                    room: "Class B 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Tuesday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "Web Dev",
                    teacher: "Harsh",
                    room: "Class C 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "ICP",
                    teacher: "Pushkar",
                    room: "Class C Ground floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "Web Dev LAB",
                    teacher: "Harsh",
                    room: "Class B 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Wednesday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "ICP",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "14:30",
                    end: "16:00",
                    subject: "English",
                    teacher: "Dr. Noor",
                    room: "Class C Ground floor"
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "ICP LAB",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Thursday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "Web Dev",
                    teacher: "Harsh",
                    room: "Class C 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "Maths",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "Web Dev LAB",
                    teacher: "Harsh",
                    room: "Class B 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Friday: [

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "English",
                    teacher: "Dr. Noor",
                    room: "Class B1 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "Web Dev LAB",
                    teacher: "Harsh",
                    room: "Class B 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Saturday: [],
            Sunday: []

        },


        /* ===================================================
           GROUP D
        =================================================== */

        D: {

            Monday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "Web Dev",
                    teacher: "Harsh",
                    room: "Class C 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "English",
                    teacher: "Dr. Noor",
                    room: "Class B 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "15:00",
                    end: "16:00",
                    subject: "Web Dev LAB",
                    teacher: "Harsh",
                    room: "Class C 2nd floor"
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "ICP LAB",
                    teacher: "Utkarsh",
                    room: "Class C 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Tuesday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "ICP",
                    teacher: "Utkarsh",
                    room: "Class A 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "Maths",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "15:00",
                    end: "16:00",
                    subject: "Maths",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Wednesday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "Web Dev",
                    teacher: "Harsh",
                    room: "Class C 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "English",
                    teacher: "Dr. Noor",
                    room: "Class B 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "ICP LAB",
                    teacher: "Utkarsh",
                    room: "Class C 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Thursday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "ICP",
                    teacher: "Utkarsh",
                    room: "Class A 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "English",
                    teacher: "Dr. Noor",
                    room: "Class B 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "16:00",
                    end: "17:15",
                    subject: "ICP LAB",
                    teacher: "Utkarsh",
                    room: "Class C 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Friday: [

                {
                    start: "09:30",
                    end: "11:30",
                    subject: "ICP",
                    teacher: "Utkarsh",
                    room: "Class A 2nd floor"
                },

                {
                    start: "11:30",
                    end: "13:30",
                    subject: "Maths",
                    teacher: "Pushkar",
                    room: "Class C 2nd floor"
                },

                {
                    start: "13:30",
                    end: "13:45",
                    subject: "Lunch",
                    teacher: "",
                    room: ""
                },

                {
                    start: "15:00",
                    end: "16:00",
                    subject: "Web Dev LAB",
                    teacher: "Harsh",
                    room: "Class C 2nd floor"
                },

                {
                    start: "17:30",
                    end: "20:00",
                    subject: "Academic Clubs",
                    teacher: "",
                    room: "Class A 2nd floor"
                }

            ],

            Saturday: [],
            Sunday: []

        }

    };



    /* =====================================================
       DATE
    ===================================================== */

    const dayNames = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];


    function getTodayName() {

        return dayNames[
            new Date().getDay()
        ];

    }


    function formatDate() {

        const date =
            new Date();


        const formatted =
            date.toLocaleDateString(
                "en-IN",
                {
                    weekday: "long",
                    month: "short",
                    day: "numeric"
                }
            );


        const element =
            $("#todayDate");


        if (element) {

            element.textContent =
                formatted.toUpperCase();

        }

    }



    /* =====================================================
       TIME
    ===================================================== */

    function timeToMinutes(time) {

        const [
            hours,
            minutes
        ] =
            time
                .split(":")
                .map(Number);


        return (
            hours * 60 +
            minutes
        );

    }


    function getCurrentMinutes() {

        const now =
            new Date();


        return (
            now.getHours() * 60 +
            now.getMinutes()
        );

    }


    function formatTime(time) {

        let [
            hours,
            minutes
        ] =
            time
                .split(":")
                .map(Number);


        const period =
            hours >= 12
                ? "PM"
                : "AM";


        hours =
            hours % 12 || 12;


        return {

            time:
                `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`,

            period

        };

    }



    /* =====================================================
       TODAY'S CLASSES
    ===================================================== */

    function renderTodayClasses() {

        const group =
            $("#groupSelect")?.value ||
            localStorage.getItem("campusVoiceGroup") ||
            "A";


        const today =
            getTodayName();


        const classes =
            timetable[group]?.[today] ||
            [];


        const classList =
            $("#classList");


        const classCount =
            $("#todayClassCount");


        if (classCount) {

            classCount.textContent =
                classes.filter(
                    item =>
                        item.subject !== "Lunch" &&
                        item.subject !== "Academic Clubs"
                ).length;

        }


        if (!classList) {

            updateNextClass(
                classes
            );

            return;

        }


        if (!classes.length) {

            classList.innerHTML = `

                <div class="empty-schedule">

                    <i data-lucide="calendar-x"></i>

                    <strong>
                        No classes today
                    </strong>

                    <span>
                        Enjoy your day! 🎉
                    </span>

                </div>

            `;


            refreshIcons();


            updateNextClass([]);


            return;

        }


        classList.innerHTML =
            "";


        const currentMinutes =
            getCurrentMinutes();


        classes.forEach(item => {

            const start =
                timeToMinutes(
                    item.start
                );


            const end =
                timeToMinutes(
                    item.end
                );


            const isLunch =
                item.subject === "Lunch";


            let status =
                "Upcoming";


            let statusClass =
                "";


            if (
                currentMinutes >= start &&
                currentMinutes < end
            ) {

                status =
                    isLunch
                        ? "Break"
                        : "Current";


                statusClass =
                    isLunch
                        ? ""
                        : "current";

            }
            else if (
                currentMinutes >= end
            ) {

                status =
                    "Completed";


                statusClass =
                    "completed";

            }


            const formatted =
                formatTime(
                    item.start
                );


            const classItem =
                document.createElement(
                    "div"
                );


            classItem.className =
                `class-item ${statusClass}`;


            classItem.innerHTML = `

                <div class="time">

                    <strong>
                        ${formatted.time}
                    </strong>

                    <span>
                        ${formatted.period}
                    </span>

                </div>


                <div class="timeline">
                    <span></span>
                </div>


                <div class="class-info">

                    <strong>
                        ${item.subject}
                    </strong>

                    ${
                        item.teacher
                            ? `<span>${item.teacher} · ${item.room}</span>`
                            : `<span>${item.room || "Break"}</span>`
                    }

                </div>


                <span
                    class="class-status ${statusClass}"
                >
                    ${status}
                </span>

            `;


            classList.appendChild(
                classItem
            );

        });


        refreshIcons();


        updateNextClass(
            classes
        );

    }



    /* =====================================================
       NEXT CLASS
    ===================================================== */

    let countdownTimer =
        null;


    function updateNextClass(classes) {

        const nextClassName =
            $("#nextClassName");


        const nextClassLocation =
            $("#nextClassLocation");


        const countdown =
            $("#countdown");


        const countdownLabel =
            $("#countdownLabel");


        const statNextClass =
            $("#statNextClass");


        const statNextClassTime =
            $("#statNextClassTime");


        if (
            !nextClassName ||
            !nextClassLocation ||
            !countdown
        ) {

            return;

        }


        const current =
            getCurrentMinutes();


        const next =
            classes.find(
                item =>
                    timeToMinutes(
                        item.start
                    ) > current &&
                    item.subject !== "Lunch" &&
                    item.subject !== "Academic Clubs"
            );


        if (!next) {

            if (countdownTimer) {

                clearInterval(
                    countdownTimer
                );


                countdownTimer =
                    null;

            }


            nextClassName.textContent =
                "No more classes";


            nextClassLocation.textContent =
                "You're done for today 🎉";


            countdown.textContent =
                "-- : -- : --";


            if (countdownLabel) {

                countdownLabel.textContent =
                    "Schedule complete";

            }


            if (statNextClass) {

                statNextClass.textContent =
                    "--";

            }


            if (statNextClassTime) {

                statNextClassTime.textContent =
                    "No more classes";

            }


            return;

        }


        nextClassName.textContent =
            next.subject;


        nextClassLocation.textContent =
            next.teacher
                ? `${next.teacher} · ${next.room}`
                : next.room;


        if (countdownLabel) {

            countdownLabel.textContent =
                "Starts in";

        }


        if (statNextClass) {

            statNextClass.textContent =
                next.subject;

        }


        if (statNextClassTime) {

            const formatted =
                formatTime(
                    next.start
                );


            statNextClassTime.textContent =
                `${formatted.time} ${formatted.period}`;

        }


        startCountdown(
            next.start
        );

    }


    function startCountdown(startTime) {

        if (countdownTimer) {

            clearInterval(
                countdownTimer
            );

        }


        function update() {

            const now =
                new Date();


            const target =
                new Date();


            const [
                hours,
                minutes
            ] =
                startTime
                    .split(":")
                    .map(Number);


            target.setHours(
                hours,
                minutes,
                0,
                0
            );


            let difference =
                target.getTime() -
                now.getTime();


            if (difference < 0) {

                difference =
                    0;

            }


            const totalSeconds =
                Math.floor(
                    difference / 1000
                );


            const h =
                String(
                    Math.floor(
                        totalSeconds / 3600
                    )
                ).padStart(2, "0");


            const m =
                String(
                    Math.floor(
                        (totalSeconds % 3600) / 60
                    )
                ).padStart(2, "0");


            const s =
                String(
                    totalSeconds % 60
                ).padStart(2, "0");


            const countdownElement =
                $("#countdown");


            if (countdownElement) {

                countdownElement.textContent =
                    `${h} : ${m} : ${s}`;

            }

        }


        update();


        countdownTimer =
            setInterval(
                update,
                1000
            );

    }



    /* =====================================================
       GROUP SELECTOR
    ===================================================== */

    const groupSelect =
        $("#groupSelect");


    const savedGroup =
        localStorage.getItem(
            "campusVoiceGroup"
        );


    if (
        groupSelect &&
        savedGroup &&
        timetable[savedGroup]
    ) {

        groupSelect.value =
            savedGroup;

    }


    groupSelect?.addEventListener(
        "change",
        () => {

            localStorage.setItem(
                "campusVoiceGroup",
                groupSelect.value
            );


            renderTodayClasses();


            checkClassNotifications();

        }
    );



    /* =====================================================
       FULL WEEKLY SCHEDULE
       THIS IS THE PART THAT WAS MISSING
    ===================================================== */

    const fullScheduleBody =
        $("#fullScheduleBody");


    const groupTabs =
        $$(".group-tab");


    const fullScheduleDays = [

        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"

    ];


    /*
       Every actual starting time in your timetable.
    */

    const fullScheduleTimes = [

        "09:30",
        "11:30",
        "13:30",
        "14:30",
        "15:00",
        "16:00",
        "17:30"

    ];


    function getScheduleClassName(
        subject
    ) {

        const value =
            String(
                subject
            ).toLowerCase();


        if (
            value.includes("lunch")
        ) {

            return "lunch";

        }


        if (
            value.includes("academic")
        ) {

            return "academic";

        }


        if (
            value.includes("lab")
        ) {

            return "lab";

        }


        if (
            value.includes("web")
        ) {

            return "web";

        }


        if (
            value.includes("icp")
        ) {

            return "icp";

        }


        if (
            value.includes("english")
        ) {

            return "english";

        }


        if (
            value.includes("math")
        ) {

            return "maths";

        }


        return "";

    }


    function formatFullScheduleTime(
        time
    ) {

        const [
            rawHours,
            rawMinutes
        ] =
            time
                .split(":")
                .map(Number);


        const period =
            rawHours >= 12
                ? "PM"
                : "AM";


        const hours =
            rawHours % 12 || 12;


        return (
            `${hours}:${String(rawMinutes).padStart(2, "0")} ${period}`
        );

    }


    function findScheduleClass(
        group,
        day,
        startTime
    ) {

        const classes =
            timetable[group]?.[day] ||
            [];


        return classes.find(
            item =>
                item.start ===
                startTime
        ) || null;

    }


    function renderFullSchedule(
        group
    ) {

        if (
            !fullScheduleBody
        ) {

            return;

        }


        if (
            !timetable[group]
        ) {

            return;

        }


        fullScheduleBody.innerHTML =
            "";


        fullScheduleTimes.forEach(
            time => {

                const row =
                    document.createElement(
                        "tr"
                    );


                /*
                   TIME COLUMN
                */

                const timeCell =
                    document.createElement(
                        "td"
                    );


                timeCell.className =
                    "time-cell";


                timeCell.textContent =
                    formatFullScheduleTime(
                        time
                    );


                row.appendChild(
                    timeCell
                );


                /*
                   MONDAY TO SUNDAY
                */

                fullScheduleDays.forEach(
                    day => {

                        const cell =
                            document.createElement(
                                "td"
                            );


                        const classItem =
                            findScheduleClass(
                                group,
                                day,
                                time
                            );


                        if (
                            classItem
                        ) {

                            const classBox =
                                document.createElement(
                                    "div"
                                );


                            classBox.className =
                                `class ${getScheduleClassName(classItem.subject)}`;


                            const strong =
                                document.createElement(
                                    "strong"
                                );


                            strong.textContent =
                                classItem.subject;


                            classBox.appendChild(
                                strong
                            );


                            if (
                                classItem.teacher
                            ) {

                                const teacher =
                                    document.createElement(
                                        "small"
                                    );


                                teacher.textContent =
                                    classItem.teacher;


                                classBox.appendChild(
                                    teacher
                                );

                            }


                            if (
                                classItem.room
                            ) {

                                const room =
                                    document.createElement(
                                        "small"
                                    );


                                room.textContent =
                                    classItem.room;


                                classBox.appendChild(
                                    room
                                );

                            }


                            cell.appendChild(
                                classBox
                            );

                        }


                        row.appendChild(
                            cell
                        );

                    }
                );


                fullScheduleBody.appendChild(
                    row
                );

            }
        );


        refreshIcons();

    }


    /*
       GROUP TABS
    */

    groupTabs.forEach(
        tab => {

            tab.addEventListener(
                "click",
                () => {

                    const group =
                        tab.dataset.group;


                    if (
                        !group ||
                        !timetable[group]
                    ) {

                        return;

                    }


                    groupTabs.forEach(
                        button => {

                            button.classList.remove(
                                "active"
                            );

                        }
                    );


                    tab.classList.add(
                        "active"
                    );


                    localStorage.setItem(
                        "campusVoiceGroup",
                        group
                    );


                    if (
                        groupSelect
                    ) {

                        groupSelect.value =
                            group;

                    }


                    renderTodayClasses();


                    renderFullSchedule(
                        group
                    );

                }
            );

        }
    );


    /*
       INITIAL FULL SCHEDULE
    */

    if (
        fullScheduleBody
    ) {

        const savedScheduleGroup =
            localStorage.getItem(
                "campusVoiceGroup"
            ) || "A";


        groupTabs.forEach(
            tab => {

                tab.classList.toggle(
                    "active",
                    tab.dataset.group ===
                    savedScheduleGroup
                );

            }
        );


        renderFullSchedule(
            savedScheduleGroup
        );

    }



    /* =====================================================
       NOTIFICATION PANEL
    ===================================================== */

    const notificationBtn =
        $("#notificationBtn");


    const notificationPanel =
        $("#notificationPanel");


    const clearNotifications =
        $("#clearNotifications");


    notificationBtn?.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            notificationPanel?.classList.toggle(
                "show"
            );

        }
    );


    notificationPanel?.addEventListener(
        "click",
        event => {

            event.stopPropagation();

        }
    );


    clearNotifications?.addEventListener(
        "click",
        () => {

            const list =
                $("#notificationList");


            if (list) {

                list.innerHTML = `

                    <div
                        class="no-notifications"
                    >

                        <i data-lucide="bell-off"></i>

                        <p>
                            No notifications
                        </p>

                    </div>

                `;

            }


            refreshIcons();

        }
    );



    /* =====================================================
       PROFILE
    ===================================================== */

    const profileMenu =
        $("#profileMenu");


    const profileDropdown =
        $("#profileDropdown");


    const profileArrow =
        $("#profileArrow");


    profileArrow?.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            profileDropdown?.classList.toggle(
                "show"
            );


            profileArrow.classList.toggle(
                "active"
            );

        }
    );


    document.addEventListener(
        "click",
        event => {

            if (
                profileMenu &&
                !profileMenu.contains(
                    event.target
                )
            ) {

                profileDropdown?.classList.remove(
                    "show"
                );


                profileArrow?.classList.remove(
                    "active"
                );

            }


            if (
                notificationPanel &&
                notificationBtn &&
                !notificationPanel.contains(
                    event.target
                ) &&
                !notificationBtn.contains(
                    event.target
                )
            ) {

                notificationPanel.classList.remove(
                    "show"
                );

            }

        }
    );



    /* =====================================================
       SEARCH
    ===================================================== */

    const searchInput =
        $("#searchInput");


    searchInput?.addEventListener(
        "keydown",
        event => {

            if (
                event.key !== "Enter"
            ) {

                return;

            }


            const query =
                event.target.value.trim();


            if (!query) {

                return;

            }


            alert(
                `Searching Campus Voice for "${query}"`
            );

        }
    );



    /* =====================================================
       TRANSLATOR
    ===================================================== */

    const translationInput =
        $("#translationInput");


    const sourceLanguage =
        $("#sourceLanguage");


    const targetLanguage =
        $("#targetLanguage");


    const translateButton =
        $("#translateButton");


    const translationResult =
        $("#translationResult");


    const translatorStatus =
        $("#translatorStatus");


    const micButton =
        $("#micButton");


    const listenButton =
        $("#listenButton");


    const languageConfig = {

        en: {
            name: "English",
            api: "en",
            speech: "en-IN"
        },

        te: {
            name: "Telugu",
            api: "te",
            speech: "te-IN"
        },

        hi: {
            name: "Hindi",
            api: "hi",
            speech: "hi-IN"
        },

        kn: {
            name: "Kannada",
            api: "kn",
            speech: "kn-IN"
        },

        ta: {
            name: "Tamil",
            api: "ta",
            speech: "ta-IN"
        },

        ml: {
            name: "Malayalam",
            api: "ml",
            speech: "ml-IN"
        }

    };


    function setTranslatorStatus(
        message
    ) {

        if (
            translatorStatus
        ) {

            translatorStatus.textContent =
                message || "";

        }

    }



    /* =====================================================
       TRANSLATION
    ===================================================== */

    async function translateSingleText(
        text,
        source,
        target
    ) {

        const params =
            new URLSearchParams();


        params.set(
            "q",
            text
        );


        params.set(
            "langpair",
            `${source}|${target}`
        );


        params.set(
            "mt",
            "1"
        );


        const url =
            "https://api.mymemory.translated.net/get?" +
            params.toString();


        const response =
            await fetch(
                url,
                {
                    method: "GET",
                    cache: "no-store"
                }
            );


        if (
            !response.ok
        ) {

            throw new Error(
                `Translation HTTP error ${response.status}`
            );

        }


        const data =
            await response.json();


        if (
            data?.responseStatus &&
            Number(
                data.responseStatus
            ) !== 200
        ) {

            throw new Error(
                data.responseDetails ||
                "Translation service rejected the request."
            );

        }


        const translated =
            data?.responseData?.translatedText;


        if (
            !translated ||
            !translated.trim()
        ) {

            throw new Error(
                "Empty translation returned."
            );

        }


        return translated.trim();

    }


    async function translateText() {

        if (
            !translationInput ||
            !sourceLanguage ||
            !targetLanguage ||
            !translateButton ||
            !translationResult
        ) {

            return;

        }


        const text =
            translationInput.value.trim();


        if (!text) {

            translationResult.textContent =
                "Please enter something to translate.";


            translationInput.focus();


            return;

        }


        const source =
            sourceLanguage.value;


        const target =
            targetLanguage.value;


        if (
            source === target
        ) {

            translationResult.textContent =
                text;


            translationResult.dataset.language =
                target;


            enableListen();


            setTranslatorStatus(
                `Text is already in ${languageConfig[target].name}.`
            );


            return;

        }


        translateButton.disabled =
            true;


        if (
            listenButton
        ) {

            listenButton.disabled =
                true;

        }


        translationResult.textContent =
            "Translating...";


        setTranslatorStatus(
            `Translating from ${languageConfig[source].name} to ${languageConfig[target].name}...`
        );


        translateButton.innerHTML = `

            <i data-lucide="loader-circle"></i>

            Translating...

        `;


        refreshIcons();


        try {

            const result =
                await translateSingleText(
                    text,
                    languageConfig[source].api,
                    languageConfig[target].api
                );


            translationResult.textContent =
                result;


            translationResult.dataset.language =
                target;


            enableListen();


            setTranslatorStatus(
                `Translated to ${languageConfig[target].name}.`
            );

        }
        catch (error) {

            console.error(
                "Translation error:",
                error
            );


            translationResult.textContent =
                "Translation failed. Please check your internet connection and try again.";


            setTranslatorStatus(
                "Translation failed. Please try again."
            );

        }
        finally {

            translateButton.disabled =
                false;


            translateButton.innerHTML = `

                <i data-lucide="languages"></i>

                Translate

            `;


            refreshIcons();

        }

    }


    translateButton?.addEventListener(
        "click",
        translateText
    );


    translationInput?.addEventListener(
        "keydown",
        event => {

            if (
                event.ctrlKey &&
                event.key === "Enter"
            ) {

                event.preventDefault();

                translateText();

            }

        }
    );



    /* =====================================================
       SPEECH RECOGNITION
    ===================================================== */

    let recognition =
        null;


    let isListening =
        false;


    function resetMicrophoneButton() {

        isListening =
            false;


        if (!micButton) {

            return;

        }


        micButton.disabled =
            false;


        micButton.innerHTML = `

            <i data-lucide="mic"></i>

            Speak

        `;


        refreshIcons();

    }


    micButton?.addEventListener(
        "click",
        () => {

            const SpeechRecognition =
                window.SpeechRecognition ||
                window.webkitSpeechRecognition;


            if (
                !SpeechRecognition
            ) {

                alert(
                    "Speech input is not supported in this browser. Please use Google Chrome."
                );


                return;

            }


            if (
                isListening
            ) {

                recognition?.stop();

                return;

            }


            recognition =
                new SpeechRecognition();


            const source =
                sourceLanguage?.value ||
                "en";


            recognition.lang =
                languageConfig[source]?.speech ||
                "en-IN";


            recognition.interimResults =
                false;


            recognition.continuous =
                false;


            recognition.maxAlternatives =
                1;


            isListening =
                true;


            micButton.innerHTML = `

                <i data-lucide="mic-off"></i>

                Listening...

            `;


            refreshIcons();


            setTranslatorStatus(
                `Listening in ${languageConfig[source].name}...`
            );


            recognition.onresult =
                event => {

                    const spokenText =
                        event
                            ?.results?.[0]?.[0]
                            ?.transcript;


                    if (!spokenText) {

                        resetMicrophoneButton();

                        return;

                    }


                    translationInput.value =
                        spokenText.trim();


                    resetMicrophoneButton();


                    setTranslatorStatus(
                        "Speech captured. Translating..."
                    );


                    setTimeout(
                        () => {
                            translateText();
                        },
                        150
                    );

                };


            recognition.onerror =
                event => {

                    console.error(
                        "Speech recognition error:",
                        event.error
                    );


                    resetMicrophoneButton();


                    if (
                        event.error ===
                        "not-allowed"
                    ) {

                        alert(
                            "Microphone permission was denied. Allow microphone permission and try again."
                        );

                    }
                    else if (
                        event.error ===
                        "no-speech"
                    ) {

                        alert(
                            "No speech was detected. Please try again."
                        );

                    }
                    else if (
                        event.error ===
                        "audio-capture"
                    ) {

                        alert(
                            "No microphone was detected."
                        );

                    }
                    else {

                        alert(
                            "Speech recognition failed. Please try again."
                        );

                    }

                };


            recognition.onend =
                () => {

                    resetMicrophoneButton();

                };


            try {

                recognition.start();

            }
            catch (error) {

                console.error(
                    "Recognition start error:",
                    error
                );


                resetMicrophoneButton();

            }

        }
    );



    /* =====================================================
       TEXT TO SPEECH
    ===================================================== */

    let speaking =
        false;


    let speechKeepAlive =
        null;


    function hasTranslation() {

        if (!translationResult) {

            return false;

        }


        const text =
            translationResult.textContent.trim();


        return (
            text.length > 0 &&
            text !== "Your translation will appear here." &&
            text !== "Translating..." &&
            !text.startsWith("Translation failed.") &&
            text !== "Please enter something to translate."
        );

    }


    function resetListenButton() {

        if (!listenButton) {

            return;

        }


        listenButton.disabled =
            !hasTranslation();


        listenButton.innerHTML = `

            <i data-lucide="volume-2"></i>

            Listen

        `;


        refreshIcons();

    }


    function stopSpeaking() {

        if (
            "speechSynthesis" in window
        ) {

            window.speechSynthesis.cancel();

        }


        if (
            speechKeepAlive
        ) {

            clearInterval(
                speechKeepAlive
            );


            speechKeepAlive =
                null;

        }


        speaking =
            false;


        resetListenButton();

    }


    function chooseVoice(
        language
    ) {

        const voices =
            window.speechSynthesis.getVoices();


        const wanted =
            (
                languageConfig[language]?.speech ||
                "en-IN"
            ).toLowerCase();


        let voice =
            voices.find(
                item =>
                    item.lang.toLowerCase() ===
                    wanted
            );


        if (!voice) {

            const prefix =
                wanted.split("-")[0];


            voice =
                voices.find(
                    item =>
                        item.lang
                            .toLowerCase()
                            .startsWith(prefix)
                );

        }


        return voice || null;

    }


    function speakTranslation() {

        if (!hasTranslation()) {

            alert(
                "Please translate something first."
            );


            return;

        }


        if (
            !("speechSynthesis" in window)
        ) {

            alert(
                "Text-to-speech is not supported in this browser."
            );


            return;

        }


        stopSpeaking();


        const text =
            translationResult.textContent.trim();


        const target =
            targetLanguage?.value ||
            translationResult.dataset.language ||
            "en";


        const utterance =
            new SpeechSynthesisUtterance(
                text
            );


        utterance.lang =
            languageConfig[target]?.speech ||
            "en-IN";


        utterance.rate =
            0.9;


        utterance.pitch =
            1;


        utterance.volume =
            1;


        const voice =
            chooseVoice(
                target
            );


        if (voice) {

            utterance.voice =
                voice;

        }


        speaking =
            true;


        if (listenButton) {

            listenButton.disabled =
                false;


            listenButton.innerHTML = `

                <i data-lucide="volume-2"></i>

                Stop

            `;


            refreshIcons();

        }


        utterance.onstart =
            () => {

                setTranslatorStatus(
                    `Reading in ${languageConfig[target].name}...`
                );


                speechKeepAlive =
                    setInterval(
                        () => {

                            if (
                                speaking &&
                                window.speechSynthesis
                            ) {

                                window.speechSynthesis.resume();

                            }

                        },
                        4000
                    );

            };


        utterance.onend =
            () => {

                stopSpeaking();


                setTranslatorStatus(
                    `Finished reading in ${languageConfig[target].name}.`
                );

            };


        utterance.oncancel =
            () => {

                if (speechKeepAlive) {

                    clearInterval(
                        speechKeepAlive
                    );


                    speechKeepAlive =
                        null;

                }


                speaking =
                    false;


                resetListenButton();

            };


        utterance.onerror =
            error => {

                console.error(
                    "Speech synthesis error:",
                    error
                );


                stopSpeaking();


                setTranslatorStatus(
                    "Unable to read the translation aloud."
                );

            };


        setTimeout(
            () => {

                if (!speaking) {

                    return;

                }


                window.speechSynthesis.cancel();


                window.speechSynthesis.speak(
                    utterance
                );

            },
            100
        );

    }


    listenButton?.addEventListener(
        "click",
        () => {

            if (speaking) {

                stopSpeaking();

            }
            else {

                speakTranslation();

            }

        }
    );


    if (
        "speechSynthesis" in window
    ) {

        window.speechSynthesis.onvoiceschanged =
            () => {

                window.speechSynthesis.getVoices();

            };

    }


    sourceLanguage?.addEventListener(
        "change",
        () => {

            stopSpeaking();

        }
    );


    targetLanguage?.addEventListener(
        "change",
        () => {

            stopSpeaking();


            if (translationResult) {

                translationResult.dataset.language =
                    targetLanguage.value;

            }


            enableListen();

        }
    );


    function enableListen() {

        resetListenButton();

    }



    /* =====================================================
       NOTIFICATION TIMING
    ===================================================== */

    const notificationTiming =
        $("#notificationTiming");


    const settingsNotificationButton =
        $("#settingsNotificationButton");


    const reminderButton =
        $("#reminderButton");


    const DEFAULT_REMINDER_MINUTES =
        10;


    const savedReminder =
        localStorage.getItem(
            "campusVoiceNotificationTiming"
        );


    if (
        notificationTiming &&
        savedReminder !== null
    ) {

        notificationTiming.value =
            savedReminder;

    }


    notificationTiming?.addEventListener(
        "change",
        () => {

            localStorage.setItem(
                "campusVoiceNotificationTiming",
                notificationTiming.value
            );


            sessionStorage.removeItem(
                "campusVoiceLastNotification"
            );


            checkClassNotifications();

        }
    );


    function getReminderMinutes() {

        const saved =
            localStorage.getItem(
                "campusVoiceNotificationTiming"
            );


        if (
            saved === null
        ) {

            return DEFAULT_REMINDER_MINUTES;

        }


        const value =
            Number(
                saved
            );


        if (
            !Number.isFinite(value) ||
            value < 0
        ) {

            return DEFAULT_REMINDER_MINUTES;

        }


        return value;

    }



    /* =====================================================
       BROWSER NOTIFICATIONS
    ===================================================== */

    async function requestNotificationPermission() {

        if (
            !("Notification" in window)
        ) {

            alert(
                "This browser does not support notifications."
            );


            return false;

        }


        if (
            Notification.permission ===
            "granted"
        ) {

            return true;

        }


        if (
            Notification.permission ===
            "denied"
        ) {

            alert(
                "Notifications are blocked for this website. Please allow them in your browser settings."
            );


            return false;

        }


        try {

            const permission =
                await Notification.requestPermission();


            return (
                permission ===
                "granted"
            );

        }
        catch (error) {

            console.error(
                "Notification permission error:",
                error
            );


            return false;

        }

    }


    settingsNotificationButton?.addEventListener(
        "click",
        async () => {

            const allowed =
                await requestNotificationPermission();


            if (
                allowed &&
                settingsNotificationButton
            ) {

                settingsNotificationButton.innerHTML =
                    '<i data-lucide="bell-ring"></i>';


                refreshIcons();


                checkClassNotifications();

            }

        }
    );


    reminderButton?.addEventListener(
        "click",
        async () => {

            const allowed =
                await requestNotificationPermission();


            if (!allowed) {

                return;

            }


            reminderButton.innerHTML = `

                <i data-lucide="check"></i>

                Notifications Enabled

            `;


            refreshIcons();


            checkClassNotifications();

        }
    );



    /* =====================================================
       CLASS NOTIFICATION
    ===================================================== */

    function getNotificationKey(
        group,
        day,
        item,
        minutes
    ) {

        const date =
            new Date();


        const dateKey =
            [

                date.getFullYear(),

                String(
                    date.getMonth() + 1
                ).padStart(
                    2,
                    "0"
                ),

                String(
                    date.getDate()
                ).padStart(
                    2,
                    "0"
                )

            ].join("-");


        return [

            dateKey,
            group,
            day,
            item.subject,
            item.start,
            minutes

        ].join("|");

    }


    function checkClassNotifications() {

        if (
            !("Notification" in window)
        ) {

            return;

        }


        if (
            Notification.permission !==
            "granted"
        ) {

            return;

        }


        const group =
            groupSelect?.value ||
            localStorage.getItem("campusVoiceGroup") ||
            "A";


        const day =
            getTodayName();


        const classes =
            timetable[group]?.[day] ||
            [];


        const reminderMinutes =
            getReminderMinutes();


        const currentMinutes =
            getCurrentMinutes();


        classes.forEach(
            item => {

                if (
                    item.subject === "Lunch" ||
                    item.subject === "Academic Clubs"
                ) {

                    return;

                }


                const start =
                    timeToMinutes(
                        item.start
                    );


                let shouldNotify =
                    false;


                if (
                    reminderMinutes === 0
                ) {

                    shouldNotify =
                        currentMinutes === start;

                }
                else {

                    const notifyAt =
                        start -
                        reminderMinutes;


                    shouldNotify =
                        currentMinutes >= notifyAt &&
                        currentMinutes < start;

                }


                if (
                    !shouldNotify
                ) {

                    return;

                }


                const key =
                    getNotificationKey(
                        group,
                        day,
                        item,
                        reminderMinutes
                    );


                const previous =
                    sessionStorage.getItem(
                        "campusVoiceLastNotification"
                    );


                if (
                    previous === key
                ) {

                    return;

                }


                sessionStorage.setItem(
                    "campusVoiceLastNotification",
                    key
                );


                showClassNotification(
                    item,
                    reminderMinutes
                );

            }
        );

    }


    function showClassNotification(
        item,
        reminderMinutes
    ) {

        let timingText;


        if (
            reminderMinutes === 0
        ) {

            timingText =
                "Your class starts now.";

        }
        else if (
            reminderMinutes === 60
        ) {

            timingText =
                "Your class starts in 1 hour.";

        }
        else {

            timingText =
                `Your class starts in ${reminderMinutes} minutes.`;

        }


        const details = [];


        if (
            item.teacher
        ) {

            details.push(
                `Teacher: ${item.teacher}`
            );

        }


        if (
            item.room
        ) {

            details.push(
                `Room: ${item.room}`
            );

        }


        const notification =
            new Notification(
                `Upcoming Class: ${item.subject}`,
                {

                    body:
                        [
                            timingText,
                            ...details
                        ].join("\n"),

                    tag:
                        `campusvoice-${item.subject}-${item.start}`

                }
            );


        playNotificationSound();


        notification.onclick =
            () => {

                window.focus();


                notification.close();


                $("#schedule")?.scrollIntoView(
                    {
                        behavior: "smooth"
                    }
                );

            };

    }



    /* =====================================================
       CUSTOM NOTIFICATION SOUND
    ===================================================== */

    const soundFile =
        $("#notificationSoundFile");


    const soundName =
        $("#selectedSoundName");


    const testSound =
        $("#testNotificationSound");


    const removeSound =
        $("#removeNotificationSound");


    let soundDB =
        null;


    let customAudio =
        null;



    /* =====================================================
       OPEN SOUND DATABASE
    ===================================================== */

    function openSoundDatabase() {

        return new Promise(
            (
                resolve,
                reject
            ) => {

                const request =
                    indexedDB.open(
                        "CampusVoiceDatabase",
                        1
                    );


                request.onupgradeneeded =
                    event => {

                        const db =
                            event.target.result;


                        if (
                            !db.objectStoreNames.contains(
                                "notificationSounds"
                            )
                        ) {

                            db.createObjectStore(
                                "notificationSounds"
                            );

                        }

                    };


                request.onsuccess =
                    event => {

                        soundDB =
                            event.target.result;


                        resolve();

                    };


                request.onerror =
                    () => {

                        reject(
                            request.error
                        );

                    };

            }
        );

    }



    /* =====================================================
       SAVE SOUND
    ===================================================== */

    function saveCustomSound(
        file
    ) {

        return new Promise(
            (
                resolve,
                reject
            ) => {

                if (!soundDB) {

                    reject(
                        new Error(
                            "Sound database is not ready."
                        )
                    );


                    return;

                }


                const transaction =
                    soundDB.transaction(
                        "notificationSounds",
                        "readwrite"
                    );


                const store =
                    transaction.objectStore(
                        "notificationSounds"
                    );


                const request =
                    store.put(
                        {
                            file: file,
                            name: file.name,
                            type: file.type
                        },
                        "customSound"
                    );


                request.onsuccess =
                    () => resolve();


                request.onerror =
                    () => reject(
                        request.error
                    );

            }
        );

    }



    /* =====================================================
       LOAD SOUND
    ===================================================== */

    function loadCustomSound() {

        return new Promise(
            (
                resolve,
                reject
            ) => {

                if (!soundDB) {

                    reject(
                        new Error(
                            "Sound database is not ready."
                        )
                    );


                    return;

                }


                const transaction =
                    soundDB.transaction(
                        "notificationSounds",
                        "readonly"
                    );


                const store =
                    transaction.objectStore(
                        "notificationSounds"
                    );


                const request =
                    store.get(
                        "customSound"
                    );


                request.onsuccess =
                    () =>
                        resolve(
                            request.result ||
                            null
                        );


                request.onerror =
                    () =>
                        reject(
                            request.error
                        );

            }
        );

    }



    /* =====================================================
       DELETE SOUND
    ===================================================== */

    function deleteCustomSound() {

        return new Promise(
            (
                resolve,
                reject
            ) => {

                if (!soundDB) {

                    reject(
                        new Error(
                            "Sound database is not ready."
                        )
                    );


                    return;

                }


                const transaction =
                    soundDB.transaction(
                        "notificationSounds",
                        "readwrite"
                    );


                const store =
                    transaction.objectStore(
                        "notificationSounds"
                    );


                const request =
                    store.delete(
                        "customSound"
                    );


                request.onsuccess =
                    () => resolve();


                request.onerror =
                    () =>
                        reject(
                            request.error
                        );

            }
        );

    }



    /* =====================================================
       PREPARE AUDIO
    ===================================================== */

    function prepareCustomAudio(
        file
    ) {

        if (customAudio) {

            customAudio.pause();


            if (
                customAudio.src
            ) {

                URL.revokeObjectURL(
                    customAudio.src
                );

            }


            customAudio =
                null;

        }


        const objectURL =
            URL.createObjectURL(
                file
            );


        customAudio =
            new Audio(
                objectURL
            );


        customAudio.preload =
            "auto";


        customAudio.volume =
            1;

    }



    /* =====================================================
       DEFAULT SOUND
    ===================================================== */

    function playDefaultNotificationSound() {

        try {

            const AudioContext =
                window.AudioContext ||
                window.webkitAudioContext;


            if (!AudioContext) {

                return;

            }


            const context =
                new AudioContext();


            const oscillator =
                context.createOscillator();


            const gain =
                context.createGain();


            oscillator.type =
                "sine";


            oscillator.frequency.value =
                880;


            gain.gain.setValueAtTime(
                0.0001,
                context.currentTime
            );


            gain.gain.exponentialRampToValueAtTime(
                0.25,
                context.currentTime + 0.02
            );


            gain.gain.exponentialRampToValueAtTime(
                0.0001,
                context.currentTime + 0.35
            );


            oscillator.connect(
                gain
            );


            gain.connect(
                context.destination
            );


            oscillator.start();


            oscillator.stop(
                context.currentTime + 0.35
            );


            oscillator.onended =
                () => {

                    context.close?.();

                };

        }
        catch (error) {

            console.error(
                "Default sound error:",
                error
            );

        }

    }



    /* =====================================================
       PLAY CUSTOM SOUND
    ===================================================== */

    async function playNotificationSound() {

        try {

            const saved =
                await loadCustomSound();


            if (
                saved?.file
            ) {

                prepareCustomAudio(
                    saved.file
                );


                try {

                    await customAudio.play();

                    return;

                }
                catch (error) {

                    console.warn(
                        "Custom audio could not be played:",
                        error
                    );

                }

            }


            playDefaultNotificationSound();

        }
        catch (error) {

            console.error(
                "Notification sound error:",
                error
            );


            playDefaultNotificationSound();

        }

    }



    /* =====================================================
       LOAD SAVED SOUND
    ===================================================== */

    openSoundDatabase()
        .then(
            async () => {

                const saved =
                    await loadCustomSound();


                if (
                    saved?.file
                ) {

                    prepareCustomAudio(
                        saved.file
                    );


                    if (
                        soundName
                    ) {

                        soundName.textContent =
                            saved.name;

                    }

                }

            }
        )
        .catch(
            error => {

                console.error(
                    "Sound database error:",
                    error
                );

            }
        );



    /* =====================================================
       FILE PICKER
    ===================================================== */

    soundFile?.addEventListener(
        "change",
        async () => {

            const file =
                soundFile.files?.[0];


            if (!file) {

                return;

            }


            if (
                !file.type.startsWith("audio/")
            ) {

                alert(
                    "Please select an audio file."
                );


                soundFile.value =
                    "";


                return;

            }


            if (
                file.size >
                10 * 1024 * 1024
            ) {

                alert(
                    "Please select an audio file smaller than 10 MB."
                );


                soundFile.value =
                    "";


                return;

            }


            try {

                await saveCustomSound(
                    file
                );


                prepareCustomAudio(
                    file
                );


                if (
                    soundName
                ) {

                    soundName.textContent =
                        file.name;

                }


                alert(
                    "Notification sound saved successfully."
                );

            }
            catch (error) {

                console.error(
                    "Sound save error:",
                    error
                );


                alert(
                    "Could not save the notification sound."
                );

            }

        }
    );



    /* =====================================================
       TEST SOUND
    ===================================================== */

    testSound?.addEventListener(
        "click",
        async () => {

            try {

                const saved =
                    await loadCustomSound();


                if (
                    !saved?.file
                ) {

                    alert(
                        "Please choose a notification sound first."
                    );


                    return;

                }


                prepareCustomAudio(
                    saved.file
                );


                await customAudio.play();

            }
            catch (error) {

                console.error(
                    "Test sound error:",
                    error
                );


                alert(
                    "The selected sound could not be played."
                );

            }

        }
    );



    /* =====================================================
       REMOVE SOUND
    ===================================================== */

    removeSound?.addEventListener(
        "click",
        async () => {

            try {

                await deleteCustomSound();


                if (
                    customAudio
                ) {

                    customAudio.pause();


                    if (
                        customAudio.src
                    ) {

                        URL.revokeObjectURL(
                            customAudio.src
                        );

                    }


                    customAudio =
                        null;

                }


                if (
                    soundName
                ) {

                    soundName.textContent =
                        "No custom sound selected";

                }


                if (
                    soundFile
                ) {

                    soundFile.value =
                        "";

                }

            }
            catch (error) {

                console.error(
                    "Remove sound error:",
                    error
                );

            }

        }
    );



    /* =====================================================
       EVENTS
    ===================================================== */

    $$(".event-button").forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    alert(
                        "Event details will open here."
                    );

                }
            );

        }
    );


    $("#viewAllEventsButton")
        ?.addEventListener(
            "click",
            () => {

                $("#events")?.scrollIntoView(
                    {
                        behavior: "smooth"
                    }
                );

            }
        );



    /* =====================================================
       QUESTION COUNTER
    ===================================================== */

    const questionInput =
        $("#questionInput");


    questionInput?.addEventListener(
        "input",
        updateQuestionCounter
    );



    /* =====================================================
       INITIAL STATE
    ===================================================== */

    if (
        translationResult
    ) {

        translationResult.dataset.language =
            targetLanguage?.value ||
            "te";

    }


    enableListen();


    formatDate();


    renderTodayClasses();


    /*
       This runs only on dashboard.html
       because fullScheduleBody exists
       only there.
    */

    if (
        fullScheduleBody
    ) {

        const currentGroup =
            localStorage.getItem(
                "campusVoiceGroup"
            ) || "A";


        renderFullSchedule(
            currentGroup
        );

    }


    refreshIcons();


    /*
       Notification checking starts here.
    */

    checkClassNotifications();


    /*
       Refresh everything periodically.
    */

    setInterval(
        () => {

            formatDate();


            renderTodayClasses();


            if (
                fullScheduleBody
            ) {

                const currentGroup =
                    localStorage.getItem(
                        "campusVoiceGroup"
                    ) || "A";


                renderFullSchedule(
                    currentGroup
                );

            }


            checkClassNotifications();

        },
        15000
    );

});



/* =========================================================
   ASK QUESTION MODAL
========================================================= */

function openQuestionModal() {

    const modal =
        document.getElementById(
            "questionModal"
        );


    const input =
        document.getElementById(
            "questionInput"
        );


    if (!modal) {

        return;

    }


    modal.classList.add(
        "show"
    );


    document.body.style.overflow =
        "hidden";


    setTimeout(
        () => {

            input?.focus();

        },
        150
    );

}


function closeQuestionModal() {

    document
        .getElementById(
            "questionModal"
        )
        ?.classList.remove(
            "show"
        );


    document.body.style.overflow =
        "";

}


function updateQuestionCounter() {

    const input =
        document.getElementById(
            "questionInput"
        );


    const counter =
        document.getElementById(
            "questionCounter"
        );


    if (
        !input ||
        !counter
    ) {

        return;

    }


    counter.textContent =
        `${input.value.length} / 1000`;

}


function sendQuestionEmail() {

    const input =
        document.getElementById(
            "questionInput"
        );


    const question =
        input?.value.trim();


    if (!question) {

        input?.focus();

        return;

    }


    const subject =
        encodeURIComponent(
            "CampusVoice - Campus Question"
        );


    const body =
        encodeURIComponent(
            `Hello,

I have a question regarding CampusVoice:

${question}

Thank you.`
        );


    window.location.href =
        `mailto:gokulkarpurapu@gmail.com?subject=${subject}&body=${body}`;

}



/* =========================================================
   SETTINGS
========================================================= */

function openSettings() {

    const modal =
        document.getElementById(
            "settingsModal"
        );


    if (!modal) {

        return;

    }


    modal.classList.add(
        "show"
    );


    document.body.style.overflow =
        "hidden";

}


function closeSettings() {

    document
        .getElementById(
            "settingsModal"
        )
        ?.classList.remove(
            "show"
        );


    document.body.style.overflow =
        "";

}



/* =========================================================
   SIGN OUT
========================================================= */

function signOut() {

    localStorage.removeItem(
        "campusVoiceUser"
    );


    window.location.href =
        "index.html";

}



/* =========================================================
   ESC KEY
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key !==
            "Escape"
        ) {

            return;

        }


        closeQuestionModal();


        closeSettings();


        document
            .getElementById(
                "notificationPanel"
            )
            ?.classList.remove(
                "show"
            );


        document
            .getElementById(
                "profileDropdown"
            )
            ?.classList.remove(
                "show"
            );


        document
            .getElementById(
                "profileArrow"
            )
            ?.classList.remove(
                "active"
            );


        if (
            "speechSynthesis" in window
        ) {

            window.speechSynthesis.cancel();

        }

    }
);
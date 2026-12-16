/* ==========================================================================
   BEREA COLLEGE ACADEMIC AFFAIRS — COMMITTEE MEETING SCHEDULE (DATA FILE)
   ==========================================================================

   THIS IS THE ONLY FILE YOU NEED TO EDIT EACH SEMESTER.

   You do NOT need to know how to code to update this. Just follow the
   pattern of the entries already here. If you'd rather use a simple
   point-and-click form instead of editing this file by hand, open
   admin.html in a browser — it will build the entry for you and let you
   copy/paste the result back in here.

   FIELD GUIDE — what each part means:

     name        The label shown on the schedule block.
     day         "Monday", "Tuesday", "Wednesday", "Thursday", or "Friday".
     start/end   12-hour time like "9:00 AM" or "2:30 PM".
     frequency   "weekly" or "biweekly".
     color       One of: blue, sky, teal, green, chartreuse, gold, coral, slate, plum, navy.
     type        "committee" for a normal meeting, or "protected" for reserved/blocked time.
     notes       Optional extra info shown on hover. Use "" for none.
   ========================================================================== */

window.COMMITTEE_SCHEDULE = {
  semester: "Spring 2027",
  lastUpdated: "12/16/2026",
  committees: [
    {
      name: "SPC",
      day: "Friday",
      start: "3:00 PM",
      end: "4:00 PM",
      frequency: "weekly",
      color: "gold",
      type: "committee",
      notes: ""
    },
    {
      name: "Convocation Committee",
      day: "Tuesday",
      start: "10:30 AM",
      end: "11:30 AM",
      frequency: "biweekly",
      color: "sky",
      type: "committee",
      notes: "Room: Draper 307. New day/time effective August 25, 2026."
    },
    {
      name: "AC",
      day: "Tuesday",
      start: "9:00 AM",
      end: "12:00 PM",
      frequency: "weekly",
      color: "teal",
      type: "committee",
      notes: ""
    },
    {
      name: "Division Council",
      day: "Monday",
      start: "3:00 PM",
      end: "4:00 PM",
      frequency: "weekly",
      color: "plum",
      type: "committee",
      notes: ""
    },
    {
      name: "Division & Department Meetings",
      day: "Tuesday",
      start: "3:00 PM",
      end: "4:00 PM",
      frequency: "weekly",
      color: "slate",
      type: "committee",
      notes: ""
    },
    {
      name: "Labor Meetings",
      day: "Tuesday",
      start: "4:00 PM",
      end: "5:00 PM",
      frequency: "weekly",
      color: "slate",
      type: "committee",
      notes: ""
    },
    {
      name: "FSC 1",
      day: "Monday",
      start: "11:00 AM",
      end: "12:00 PM",
      frequency: "weekly",
      color: "green",
      type: "committee",
      notes: ""
    },
    {
      name: "EC",
      day: "Wednesday",
      start: "4:00 PM",
      end: "5:00 PM",
      frequency: "weekly",
      color: "plum",
      type: "committee",
      notes: "Room: Lincoln 201"
    },
    {
      name: "APC",
      day: "Tuesday",
      start: "12:00 PM",
      end: "1:00 PM",
      frequency: "weekly",
      color: "sky",
      type: "committee",
      notes: "Room: Draper 307 (When in-person)"
    },
    {
      name: "COGE",
      day: "Thursday",
      start: "12:00 PM",
      end: "1:00 PM",
      frequency: "weekly",
      color: "chartreuse",
      type: "committee",
      notes: "Room: Draper 307 (Every 3rd Week)"
    },
    {
      name: "General Assembly / Convocations",
      day: "Thursday",
      start: "3:00 PM",
      end: "5:00 PM",
      frequency: "weekly",
      color: "slate",
      type: "protected",
      notes: "Protected time — please avoid scheduling other meetings in this block."
    },
    {
      name: "FSC 2",
      day: "Wednesday",
      start: "11:00 AM",
      end: "12:00 PM",
      frequency: "weekly",
      color: "green",
      type: "committee",
      notes: ""
    },
    {
      name: "SAAS 1",
      day: "Monday",
      start: "3:00 PM",
      end: "4:00 PM",
      frequency: "biweekly",
      color: "blue",
      type: "committee",
      notes: "Room: Draper 307"
    },
    {
      name: "SAAS 2",
      day: "Wednesday",
      start: "3:00 PM",
      end: "4:00 PM",
      frequency: "biweekly",
      color: "blue",
      type: "committee",
      notes: "Room: Draper 307"
    },
    {
      name: "IRB",
      day: "Tuesday",
      start: "12:00 PM",
      end: "1:00 PM",
      frequency: "biweekly",
      color: "coral",
      type: "committee",
      notes: ""
    },
    {
      name: "EPC",
      day: "Wednesday",
      start: "2:00 PM",
      end: "3:00 PM",
      frequency: "biweekly",
      color: "chartreuse",
      type: "committee",
      notes: ""
    }
  ]
};


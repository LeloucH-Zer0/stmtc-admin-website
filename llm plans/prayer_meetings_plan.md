# Church Admin Website — Prayer Meetings UI Specification

## **Overview**
The interface allows the church admin to:
- View a monthly calendar with prayer meeting indicators.
- See a scrollable list of all meetings for the current month.
- View and manage prayer meetings for a selected day.
- Add new prayer meetings using a collapsible form.

---

## **Layout**

### **Top Section (Two Columns)**
**Left: Calendar View (Month)**
- Displays one month at a time.
- Month navigation arrows (◀ August 2025 ▶).
- Each day cell contains:
  - Day number in the top-left corner.
  - **Dots under the date to indicate number of meetings**:
    - One dot per meeting.
    - All dots for a given day are the same color.
    - No dots if no meetings scheduled.
  - If >3 meetings, last dot replaced with `+`.
  - Tooltip on hover: “X prayer meetings”.
- Clicking a day highlights it and updates the **Day Details** section below.

**Right: Scrollable Monthly Meeting List**
- Fixed height; scrollable.
- Lists all prayer meetings for the selected month in chronological order.
- Each entry contains:
  - Date badge (e.g., `Aug 14`).
  - Meeting title or type (e.g., Morning Prayer).
  - Time, short address, and contact name.
- Clicking an entry highlights the corresponding date in the calendar.

---

## **Bottom Section (Day Details & Add Meeting)**
**Day Header**
- Shows selected day (e.g., `Thursday, Aug 14, 2025`).

**List of Meetings for the Selected Day**
- Each meeting displayed as a small card.
- Shows:
  - Time
  - Address
  - Contact number
- Edit and Delete icons for each meeting.
- API endpoint for retrieving prayer meetings is given below

GET /prayer-meetings
Content-Type: application/json
Authorization: Bearer {jwt-token}

- API endpoint for editing prayer meeting
 PUT /prayer-meetings/{id}
  Content-Type: application/json
  Authorization: Bearer {jwt-token}

  {
      "hofName": "Updated Name",
      "date": "2024-01-20",
      "time": "19:00:00",
      "prayerGroup" : "Marathahalli",
      "address": "Updated Address",
      "mapsLocation": "Updated Maps Link",
      "contactNumber": "9876543211"
  }

  - API endpoint for deleting prayer meeting

  DELETE /prayer-meetings/{id}
  Authorization: Bearer {jwt-token}
  

**Add Prayer Meeting (Collapsed/Expanded)**
- **Collapsed state**:
  - Shows only a centered `+ Add Prayer Meeting` button.
- **Expanded state** (after clicking +):
  - Fields:
    - Time
    - HOF Name (HOF Names can be picked up from the list of families api for Auto Suggest)
    - Address (Address can be prepopulated using the above selected HOF)
    - Prayer Group (Dropdown with options: Munnekollala, Marathahalli, Ramesh Nagar, AECS, Sarjapura, Whitefield, Murgeshpalya)
    - Maps Location
    - Contact Number
  - **Save** button appears below the fields.
  - On save:
    - Calls Backend save 

  POST /prayer-meetings
  Content-Type: application/json
  Authorization: Bearer {jwt-token}

  {
      "hofName": "John Doe",
      "date": "2024-01-15",
      "time": "18:30:00",
      "prayerGroup" : "Munnekollala",
      "address": "123 Main Street, City, State 12345",
      "mapsLocation": "https://maps.google.com/...",
      "contactNumber": "9876543210"
  }

---

## **Interaction Design**
- Clicking a day in the calendar updates:
  - Highlight state in calendar.
  - Day details in bottom section.
- Adding or deleting a meeting updates both the calendar and right-side list.

---

## **Color Coding**
- All dots for a given day are the same color.
- Suggested default: green for active meetings.
- (Optional future feature: use colors to represent statuses — e.g., yellow for tentative, red for canceled.)

---

## **Technical Clarifications**
- **Authentication**: JWT-based authentication system is already integrated
- **HOF Auto-suggest**: Uses existing families API from homepage integration
- **Prayer Group**: Static dropdown list (will be converted to API later)
- **Calendar Library**: No preference - can use react-big-calendar or FullCalendar
- **UI Framework**: No restrictions - can use any React-compatible library

---

## **Implementation Notes**
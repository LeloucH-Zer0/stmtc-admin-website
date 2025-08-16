# Committee Members Feature Implementation Plan

## 1. Overview
This feature will display a list of committee members fetched from an existing API and allow CRUD operations (Create, Read, Update, Delete) from the UI.  
The application is already written in React and has authentication handling in place.  
**All four sections are always returned by the API, even if empty.**  
Empty sections should still be displayed with a `+ Add` button.

---

## 2. API Details

### Fetch Members
```
GET http://localhost:9090/api/committee-members
Headers:
  Content-Type: application/json
  Authorization: Bearer Token
```
**Response Example:**
```json
{
  "Prayer Group Representatives": [],
  "Parish Committee Members": [
    {
      "id": 1,
      "title": "Vicar",
      "name": "Rev. C John",
      "phone": "+91-7559132714",
      "priority": 1
    }
  ],
  "Members of Assembly and Mandalam": [],
  "Organization Representatives": []
}
```

**Display Order:**
1. Parish Committee Members
2. Organization Representatives
3. Prayer Group Representatives
4. Members of Assembly and Mandalam

Members inside each section are already sorted by `priority` from the API.

---

### Edit Member
- Editing should be **inline** in the table row (not in a modal).
- The **section name is the table heading** and not part of the edit UI.
- The `section` value **must still be sent in the API request**.

```
PUT http://localhost:9090/api/committee-members/{id}
Headers:
  Content-Type: application/json
  Authorization: Bearer Token
Body:
{
  "title": "Vicar",
  "name": "Rev. C John",
  "section": "Parish Committee Members",
  "phone": "+91-7559132714",
  "priority": 1
}
```

---

### Add Member
- Adding a member is triggered from the `+ Add` button in the section footer.
- **Priority must be manually entered**.

```
POST http://localhost:9090/api/committee-members
Headers:
  Content-Type: application/json
  Authorization: Bearer Token
Body:
{
  "title": "Vicar",
  "name": "Rev. C John",
  "section": "Parish Committee Members",
  "phone": "+91-121",
  "priority": 1
}
```

---

### Delete Member
- Requires a confirmation before API call.

```
DELETE http://localhost:9090/api/committee-members/{id}
Headers:
  Content-Type: application/json
  Authorization: Bearer Token
```

---

## 3. UI Requirements

- Render committee members in **separate sections** per API grouping.
- Sections displayed in fixed order (see above).
- Each section:
  - Table with columns: **Title | Name | Phone | Priority | Actions**
  - Actions column: **Edit** (✏) button and **Delete** (−) button.
  - Inline editing mode for each row.
  - At the bottom of each section: **+ Add** button to insert a new row in that section.
- Empty sections still render with header and `+ Add` button.
- Responsive layout for mobile and desktop.
- No specific UI library is required (plain HTML/CSS, or custom components).

---

## 4. Functional Flow

### Initial Data Load
1. On component mount:
   - Call GET `/api/committee-members`
   - Store result in state
   - Ensure sections are rendered in specified order

---

### Edit Flow
1. User clicks `Edit` on a row → switches row into inline editing mode.
2. On save:
   - Send PUT request with updated data, including section name.
   - On success: update state or refetch members.

---

### Add Flow
1. User clicks `+ Add` at section bottom → insert empty row in edit mode.
2. User fills details, including `priority`.
3. On save:
   - Send POST request with data, including section name.
   - On success: update state or refetch members.

---

### Delete Flow
1. User clicks `Delete` on a row.
2. Show confirmation dialog.
3. On confirm:
   - Send DELETE request with member ID.
   - On success: update state or refetch members.

---

## 5. State Management

- Store committee members in a state object keyed by section.
- API calls can be made **directly in the component** (no service layer required).
- Manual `useState` with refetch after mutations.

---

## 6. Error & Loading Handling

- **Loading state**: show spinner when fetching.
- **Error state**: show error message if API fails.
- **Validation errors**:
  - Display inline under form fields if returned by API.

---

## 7. Edge Cases

- All four sections are always present, even if empty.
- Editing `priority` should re-sort members in section.
- Large number of members in a section → consider pagination or scroll.
- Deletion should prompt confirmation to prevent mistakes.
- Priority must be manually provided when adding new members.

---


## 8. Deliverables

- React component rendering committee members in correct order.
- CRUD functionality (Edit inline, Add, Delete) integrated with API.
- Loading, error, and empty state handling.
- Unit tests for component logic.
- Optional: integration tests for full CRUD flow.

---

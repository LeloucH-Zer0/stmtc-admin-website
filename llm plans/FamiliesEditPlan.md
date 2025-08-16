# ✏️ Home Page Update: Implement Edit Family Functionality

We want to implement the **Edit** functionality for a family entry from the table on the Home Page.

---

## 📍 Entry Point

- This should be triggered when the `Edit` button in the family list table is clicked.
- It should load a screen **similar to** the `Add New Family` form, with all the fields **pre-filled** using the selected family's data.

---

## 🧾 Requirements

### 🎯 1. Screen Layout

Use the same layout and structure as the `Add Family` form, with the following modifications:

- All **input fields** must be pre-filled with the corresponding family data.
- Dynamically list and pre-fill all family **members** with the ability to:
  - Add new members
  - Remove members
  - Edit existing member fields

---

### 🖼️ 2. Handling Images (HOF & Family)

Image handling needs to follow this structure:

#### Layout:

- Use a **two-panel design** for each image (Head of Family and Family):
  - **Left Panel**: Show **current image** (from `hofPhotoUrl` and `familyPhotoUrl`)
  - **Right Panel**: Provide an option to **upload a new image**

#### Logic:

- If a new image is uploaded:
  - Call the **Image Upload API**
  - Use the returned `id` from the upload response as the new photo reference
- If **no new image is uploaded**:
  - Keep using the existing image ID

#### Image Upload API (reference):

```bash
curl -X POST http://localhost:9090/churchapi/api/upload \
    -H "Authorization: Bearer token" \
    -F "file=@/path/to/photo.jpg"

💾 3. Save Button Behavior
On clicking the Save button:

Step 1: Update Family Info
Call the following PUT API to update the family:

curl -X PUT http://localhost:9090/churchapi/api/families/{FAMILY_ID} \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer token" \
    -d '{
      "familyName": "Johnson Family",
      "contactAddress": "123 Main Street, Bangalore, Karnataka 560001",
      "landline": "080-12345678",
      "motherParish": "St. Thomas Mount Church",
      "hofPhotoUrl": "https://example.com/photos/johnson_hof.jpg",
      "familyPhotoUrl": "https://example.com/photos/johnson_family.jpg",
      "vehicleNumbers": ["KA01AB1234", "KA02CD5678"],
      "prayerGroup": "Prayer Group A"
    }'
✅ Make sure you use the correct family ID in the URL.

Step 2: Update Members
Immediately after updating the family, call this API to update the members list:

curl -X PUT http://localhost:9090/churchapi/api/families/{FAMILY_ID}/members \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer token" \
    -d '[
      {
        "fullName": "John Smith",
        "role": "User",
        "relationshipToHof": "Head of Family",
        "email": "john.smith@email.com",
        "bloodGroup": "O+",
        "phoneNumber": "+1-555-123-4567",
        "dateOfBirth": "1980-05-15",
        "anniversaryDate": "2005-06-20"
      }
    ]'
This replaces the existing members with the new list submitted.

The list must include all updated + newly added members.

✅ Summary
Feature	Status	Description
Pre-filled Form	✅ Required	Load all family fields and members
Editable Member List	✅ Required	Dynamic add/remove/edit
Image Previews	✅ Required	Show current + upload option side-by-side
Image Upload API	✅ Required	Upload if new file is added, reuse otherwise
Save Flow	✅ Required	Call PUT Family API → PUT Members API sequentially
Disable Save Button	✅ Recommended	Prevent double submissions during processing

---

## 💻 Implementation Steps

### Step 1: Navigation
- In `HomePage.js`, when the "Edit" button for a family is clicked, trigger a navigation to a new route, for example, `/edit-family`.
- Pass the complete data for that specific family to the new route using the navigation state.

### Step 2: Create the Edit Form Component (`EditFamily.js`)
- Create a new component, `EditFamily.js`, to house the form.
- This component will read the family data passed via navigation state to pre-populate all the form fields (family details, member details, etc.).
- It will manage the form's state, allowing fields to be edited.
- For images, it will implement the two-panel UI: one panel to display the current image and another with an "Upload" button for a new one.
- For members, it will display the list of existing members with their details in input fields and provide "Add Member" and "Remove Member" buttons to manage the list.

### Step 3: Implement the Save Logic
- When the "Save" button is clicked, the following sequence will be executed:
    1.  **Image Uploads:** If new images were selected, they will be uploaded first using the `Image Upload API`. The family data in the state will be updated with the new image IDs/URLs.
    2.  **Update Family:** An API call will be made to `PUT /families/{FAMILY_ID}` with the updated core family details (including the new image references).
    3.  **Update Members:** If the family update is successful, a second API call will be made to `PUT /families/{FAMILY_ID}/members` with the entire, final list of members.
- **Error Handling:** If any of the API calls fail, an error message will be displayed, and the user will be asked to try again. The process will halt at the point of failure.
- **Success:** Upon successful completion of all steps, the user will be navigated back to the home page to see the updated list.

### Step 4: Routing
- Add the new `/edit-family` route to the main router in `App.js` to render the `EditFamily.js` component.

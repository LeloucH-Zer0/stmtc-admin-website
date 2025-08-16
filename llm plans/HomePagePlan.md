# Home Page Update Instructions for Code Generation

We want to update the `HomePage` component with the following functionality:

---

## 🎯 Overview

- Introduce **multiple tabs** on the Home Page.
- The **first tab** should be labeled: `Parish Directory`.
- At the **top** of the `Parish Directory` tab, include a button: `Add Family`.
- Clicking `Add Family` should display a **form** to collect **family** and **member** details.
- At the **bottom**, include a **Save** button that:
  - **Disables** after being clicked.
  - Submits the data via API requests.

---

## 🧩 Tabs

- Implement tabbed navigation.
- The first and only required tab for now: `Parish Directory`.

---

## 🏠 Add Family Section (Form)

This section should collect the following **family details**:

| Field             | Type     | Notes |
|------------------|----------|-------|
| familyName        | Text     | Required |
| contactAddress    | Text     | Required |
| landline          | Text     | Optional |
| motherParish      | Text     | Optional |
| prayerGroup       | Dropdown | Options below |
| hofPhotoUrl       | File Upload | Upload returns an `id` |
| familyPhotoUrl    | File Upload | Upload returns an `id` |
| vehicleNumbers    | List of strings | Allow multiple vehicle entries |

### 🎯 Prayer Group Options

Dropdown values for `prayerGroup`:

AECS, Marathahalli, Munnekolala, Murugeshpalya, Ramesh Nagar, Sarjapur, Whitefield

yaml
Copy
Edit

---

## 👥 Add Members Section (Dynamic)

Under the family form, add a **dynamic section** to input **member details**.

- Allow users to **add** or **remove** member forms dynamically using:
  - ➕ Plus button to add member.
  - ➖ Minus button to remove member.

Each member form should collect:

| Field               | Type     | Notes |
|--------------------|----------|-------|
| fullName           | Text     | Required |
| role               | Dropdown | USER/ADMIN |
| relationshipToHof  | Text     | Required |
| email              | Email    | Optional |
| phoneNumber        | Text     | Optional |
| bloodGroup         | Text     | Optional |
| date_of_birth      | Date     | Optional |
| anniversaryDate    | Date     | Optional |

---

## 💾 Save Button Behavior

- At the very bottom, show a `Save` button.
- On click:
  1. Disable the button.
  2. Call the **Family Create API**.
  3. On success, use the returned `familyId` to:
     - Call the **Members Create API** with the entered list of members.

---

## 📤 Upload API Details

To upload photos (`hofPhotoUrl`, `familyPhotoUrl`):

```bash
curl -X POST http://localhost:9090/churchapi/api/upload \
    -H "Authorization: Bearer token" \
    -F "file=@/path/to/photo.jpg"
The response contains an id field.

Use that id as the value for the hofPhotoUrl or familyPhotoUrl.

📬 Family Create API
bash
Copy
Edit
curl --location 'http://localhost:9090/api/families' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer token' \
--data '{
    "familyName": "Thottungal Puthen Veedu",
    "contactAddress": "Some address",
    "landline": "",
    "motherParish": "Some parish",
    "prayerGroup": "Sarjapur",
    "hofPhotoUrl" : "1",
    "familyPhotoUrl" : "1",
    "vehicleNumbers" : ["KA01JR2814"]
}'
📬 Members Create API
Use this after the family is created:

bash
Copy
Edit
curl -X POST http://localhost:9090/churchapi/api/families/{FAMILY_ID}/members \
    -H "Authorization: Bearer token" \
    -H "Content-Type: application/json" \
    -d '[
      {
        "fullName": "John Doe",
        "role": "USER",
        "relationshipToHof": "Son",
        "email": "john@example.com",
        "phoneNumber": "123-456-7890",
        "bloodGroup": "A+",
        "date_of_birth": "2000-01-01",
        "anniversaryDate": "2020-01-01"
      }
    ]'

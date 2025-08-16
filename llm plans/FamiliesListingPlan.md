# 🏠 Home Page Update: Display Family Table

We want to enhance the Home Page UI by displaying a **table of families** fetched from an API.

---

## 📍 Placement

- Place the table **below the `Add Family` button** and **above** the tab content (or directly within the `Parish Directory` tab if tabs are implemented).
- Title the section as: `Family List`.

---

## 📬 API to Fetch Families

```bash
curl --location 'http://localhost:9090/api/families' \
--header 'Authorization: Bearer Token'
🔄 API Response Example
[
  {
    "id": 1,
    "familyName": "Edumbanamkuzhiyil",
    "contactAddress": "202, Washleigh Manor...",
    "landline": "",
    "motherParish": "St. Johns Marthoma Church",
    "hofPhotoUrl": "https://example.com/smith_hof.jpg",
    "familyPhotoUrl": "https://example.com/smith_family.jpg",
    "vehicleNumbers": "KA01NC7837",
    "prayerGroup": "Ramesh Nagar",
    "createdAt": "2025-07-19T12:53:36.000+00:00",
    "updatedAt": "2025-07-19T12:53:36.000+00:00",
    "members": [
      {
        "id": 1,
        "fullName": "Justine Raju Thomas",
        "role": "ADMIN",
        "relationshipToHof": "Head of Family",
        "email": "justinerajuanizer3@gmail.com",
        "bloodGroup": "B+",
        "phoneNumber": "7735471192",
        "dateOfBirth": "1992-09-17",
        "anniversaryDate": "2021-10-04",
        "familyId": 1
      }
    ]
  },
  ...
]
🧾 Table Requirements
Display the fetched list of families in a table format. The table should include the following columns:

Column Name	Source	Notes
ID	family.id	Display as-is
HOF Photo	family.hofPhotoUrl	Render as an image if URL is present
HOF Name	member.fullName	Use the member whose relationshipToHof is "Head of Family"
Edit	Action button	Button with text: Edit (no functionality yet)

📌 Behavior Notes
If hofPhotoUrl is null, display a placeholder (e.g., "No Image").

Only show the Head of Family name in the HOF Name column.

Edit button should be styled but does not need to trigger any behavior yet.

✅ Visual Suggestions
A simple table layout with:

Column headers

Rows rendered from the API data

Responsive or scrollable if the content overflows

💡 Bonus (Optional)
Include a loading state (e.g., spinner or "Loading families...")

Handle API errors gracefully

🚧 Example Row Structure
less
Copy
Edit
| ID | HOF Photo            | HOF Name             | Edit     |
|----|----------------------|----------------------|----------|
| 1  | ![img](hofPhotoUrl)  | Justine Raju Thomas  | [Edit]   |

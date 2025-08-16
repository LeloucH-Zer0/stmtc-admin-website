# 🛠️ Image Upload and Family Update Integration Plan

## 📌 Objective

Update frontend and backend logic to accommodate the new image upload API response and integrate it seamlessly into the **Family Update API** request. Add user-friendly enhancements like a loading spinner and image preview.

---

## 🔁 1. API Response Changes

### 🆕 Image Upload API Response

The new response structure after uploading an image is:
```json
{
  "id": 1,
  "signedUrl": "https://example.com/smith.jpg"
}
````

### 🧾 Family Update API

#### New Fields Added:

* `hofPhotoId`: ID of uploaded Head of Family photo
* `hofPhotoUrl`: Presigned URL for preview/storage
* `familyPhotoId`: ID of uploaded family photo
* `familyPhotoUrl`: Presigned URL for preview/storage

#### Updated cURL Examples

**Create Family:**
```bash
curl -X POST http://localhost:9090/api/families \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer token" \
  -d '{
    "familyName": "Johnson Family",
    "contactAddress": "123 Main Street, Bangalore, Karnataka 560001",
    "landline": "080-12345678",
    "motherParish": "St. Thomas Mount Church",
    "hofPhotoId": 7,
    "hofPhotoUrl": "https://example.com/photos/johnson_hof.jpg",
    "familyPhotoId": 8,
    "familyPhotoUrl": "https://example.com/photos/johnson_family.jpg",
    "vehicleNumbers": ["KA01AB1234", "KA02CD5678"],
    "prayerGroup": "Prayer Group A"
  }'
```

**Update Family:**
```bash
curl -X PUT http://localhost:9090/api/families/{FAMILY_ID} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer token" \
  -d '{
    "familyName": "Johnson Family",
    "contactAddress": "123 Main Street, Bangalore, Karnataka 560001",
    "landline": "080-12345678",
    "motherParish": "St. Thomas Mount Church",
    "hofPhotoId": 7,
    "hofPhotoUrl": "https://example.com/photos/johnson_hof.jpg",
    "familyPhotoId": 8,
    "familyPhotoUrl": "https://example.com/photos/johnson_family.jpg",
    "vehicleNumbers": ["KA01AB1234", "KA02CD5678"],
    "prayerGroup": "Prayer Group A"
  }'
```

---

## 🎯 2. Frontend Behavior Plan

### ✅ On Image Upload (HOF / Family Photo)

#### 🧪 Steps:

1. **Form Load**: Show existing photos immediately if editing a family
2. **File Selection**: Trigger image upload API with the selected file
3. **Loading State**: Show individual loading spinner per field (HOF photo and family photo have separate spinners)
4. **Success**: Parse and extract:
   * `id` → Save as `hofPhotoId` / `familyPhotoId`
   * `signedUrl` → Save as `hofPhotoUrl` / `familyPhotoUrl`
5. **Preview Update**: Replace existing preview immediately with new image using `signedUrl`
6. **Error Handling**: Show error message if upload fails, allow retry

#### 💡 UI Enhancement:

```text
[Upload Button] [Loading Spinner] [Thumbnail Preview ⬇️]
                     |
             ┌────────────┐
             │  Preview   │ ← Render signedUrl in <img />
             └────────────┘
```

#### 🔒 Form Validation Rules:
- **Block submission** if images are still uploading (spinner showing)
- **Allow submission** if image upload failed (user can submit without new images)

---

## 🔄 3. Form Submission

When submitting the family creation or update form:

* **Replace existing single fields** with new ID/URL pairs:
  * `hofPhotoId` ← ID from image upload response
  * `hofPhotoUrl` ← signedUrl from image upload response  
  * `familyPhotoId` ← ID from image upload response
  * `familyPhotoUrl` ← signedUrl from image upload response

* Include all mapped fields in the API request payload
* **Validation**: Ensure no uploads are in progress before allowing submission

---

## 🧪 4. Testing Checklist

* [ ] **Loading States**: Upload HOF/Family images → Validate individual spinners show
* [ ] **Image Preview**: Validate preview displays using `signedUrl`
* [ ] **Edit Mode**: Existing images show immediately on form load
* [ ] **Preview Replacement**: New upload replaces existing preview immediately
* [ ] **API Integration**: Confirm requests include correct `*PhotoId` and `*PhotoUrl` fields
* [ ] **Form Validation**: Submit blocked during uploads, allowed after upload failures
* [ ] **Error Handling**: Upload failures show error messages
* [ ] **Backend Integration**: Verify backend receives and stores correct data structure

---

## 📦 5. Optional Enhancements

* [ ] Add image size/type validation before upload
* [ ] Show "Upload successful ✅" toast/notification on success
* [ ] Add image compression before upload

---

## 🚀 6. Execution Plan

### **Phase 1: Update Data Structure**
1. Update `familyData` state to include separate ID and URL fields:
   - Replace `hofPhotoUrl` with `hofPhotoId` + `hofPhotoUrl`
   - Replace `familyPhotoUrl` with `familyPhotoId` + `familyPhotoUrl`
2. Add loading states for each photo field
3. Add error states for upload failures

### **Phase 2: Enhance Image Upload Function**
1. Update `handleFileUpload` to:
   - Show per-field loading spinner
   - Parse new API response format (`id` + `signedUrl`)
   - Store both ID and URL in state
   - Handle errors gracefully
   - Hide spinner on completion

### **Phase 3: Update UI Components**
1. Add loading spinners next to file inputs
2. Add image preview components
3. Show existing images on form load (edit mode)
4. Replace preview immediately when new image uploaded
5. Add error message display

### **Phase 4: Form Validation**
1. Add upload progress tracking
2. Disable submit button during uploads
3. Allow submission if uploads failed (optional images)
4. Update API calls to include new field structure

### **Phase 5: Testing**
1. Test image upload with loading states
2. Test image preview functionality
3. Test form submission with new data structure
4. Test error handling scenarios
5. Test edit mode with existing images

---
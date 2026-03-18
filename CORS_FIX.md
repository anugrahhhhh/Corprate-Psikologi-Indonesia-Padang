# CORS Error Fix

## Problem
```
Access to XMLHttpRequest at 'http://localhost:5000/api/users' from origin 'http://localhost:5173' 
has been blocked by CORS policy
```

## Root Cause
Backend tidak mengizinkan request dari frontend karena CORS tidak properly configured atau backend tidak respond ke preflight OPTIONS request.

## Solution

### Step 1: Stop Backend
**Terminal running Flask:**
```
Ctrl+C (to stop python run.py)
```

### Step 2: CORS sudah diperbaiki
File `backend/app/__init__.py` sudah diupdate dengan:
```python
cors.init_app(app, 
    resources={
        r"/api/*": {
            "origins": ["http://localhost:5173", "http://127.0.0.1:5173", "*"],
            "methods": ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"],
            "expose_headers": ["Content-Type", "Authorization"],
            "supports_credentials": True
        }
    },
    send_wildcard=False,
    vary_header=True
)
```

### Step 3: Restart Backend
**New Terminal:**
```bash
cd backend
python run.py
```

**Expected output:**
```
 * Running on http://127.0.0.1:5000 (Press CTRL+C to quit)
```

### Step 4: Refresh Frontend
**Browser:**
```
Ctrl+R (refresh)
```

### Step 5: Verify CORS Working
**Browser DevTools (F12):**
1. Go to Network tab
2. Look for OPTIONS request to `/api/users`
3. Response headers should include:
   ```
   Access-Control-Allow-Origin: http://localhost:5173
   Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
   Access-Control-Allow-Headers: Content-Type, Authorization
   ```

---

## Troubleshooting

### Still getting CORS error?
1. Clear browser cache: Ctrl+Shift+Delete
2. Close all browser tabs with localhost:5173
3. Restart backend: Ctrl+C and python run.py again
4. Open fresh browser tab: http://localhost:5173

### Backend still not running?
Check for:
- Port 5000 already in use: `netstat -ano | findstr :5000`
- Kill process using port 5000: `taskkill /PID {PID} /F`
- Check firewall settings
- Try different port: modify `run.py`

### Frontend still not loading?
1. Check Vite server running: `npm run dev` in frontend folder
2. Clear npm cache: `npm cache clean --force`
3. Reinstall dependencies: `rm -r node_modules && npm install`
4. Check for port conflicts: `netstat -ano | findstr :5173`

---

## Quick Verification

### Test API directly
**From browser console:**
```javascript
// Get token from localStorage first
const token = localStorage.getItem('token');

// Test /users endpoint
fetch('http://localhost:5000/api/users', {
    headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    }
})
.then(r => r.json())
.then(console.log)
.catch(console.error)
```

Should return array of users or error message (not CORS error).

---

## CORS Headers Checklist

If manually configuring CORS, ensure these headers are present:

- [ ] `Access-Control-Allow-Origin`: http://localhost:5173
- [ ] `Access-Control-Allow-Methods`: GET, POST, PUT, PATCH, DELETE, OPTIONS
- [ ] `Access-Control-Allow-Headers`: Content-Type, Authorization
- [ ] `Access-Control-Expose-Headers`: Content-Type, Authorization
- [ ] `Access-Control-Allow-Credentials`: true (if using cookies)

---

## Next Steps

After CORS fixed:
1. Refresh Admin panel page
2. Go to Manajemen Layanan → Psikolog
3. Should load without error
4. Try creating/editing/deleting psikolog
5. Follow TESTING_CHECKLIST.md for full testing

---

## Backend Status Check

**Verify backend endpoints responding:**

```bash
# From terminal/PowerShell
curl http://localhost:5000/
# Should return: {"status": "Backend is running", "api": "/api"}

curl http://localhost:5000/api/auth/users -H "Authorization: Bearer {token}"
# Should return: [user data] or 403 if no token
```

---

**Common Causes & Solutions:**

| Issue | Cause | Solution |
|-------|-------|----------|
| CORS Error | Backend not configured | Restart backend after CORS fix |
| Network Error | Backend offline | Run `python run.py` |
| 404 Not Found | Wrong endpoint | Check route prefix: `/api/users` not `/users` |
| 403 Forbidden | No/invalid JWT token | Login first to get token |
| 500 Internal Error | Backend bug | Check backend error logs |
| Port already in use | Another process using 5000 | Kill process or use different port |

---

**If still not working:**
1. Check DEBUGGING_GUIDE.md
2. Check backend logs (terminal running python)
3. Check browser console (F12)
4. Verify Flask-CORS package installed: `pip list | grep cors`

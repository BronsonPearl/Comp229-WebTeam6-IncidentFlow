
# IncidentFlow – Performance Analysis

**Team Member:** Ryan Sunil  
**Team:** Web Team 6  
**Course:** COMP 229

## 1. Objective

I assessed the deployed IncidenFLow application's performance, accessibility, best practises and SEO on desktop and mobile devices using Google Lighthouse.

## 2. Testing Environment

- Tool: Google Lighthouse
- Browser: Google Chrome
- Testing modes: Desktop and Mobile
- Platform: Render
- URL: https://comp229-webteam6-incidentflow.onrender.com/

## 3. Lighthouse Results

| Category | Desktop | Mobile |
|---|---:|---:|
| Performance | 99 | 100 |
| Accessibility | 96 | 96 |
| Best Practices | 96 | 96 |
| SEO | 92 | 92 |

## 4. Performance Metrics

| Metric | Desktop | Mobile |
|---|---:|---:|
| First Contentful Paint | 0.5 s | 1.3 s |
| Largest Contentful Paint | 0.5 s | 1.4 s |
| Total Blocking Time | 0 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 1.1 s | 1.3 s |

The results demonstrate how quickly the homepage loaded on both the desktop and movile devices. There was no measured layout shift or blocking time.

## 5. Areas for Improvement

Lighthouse noted some areas for improvement:

- Reduce JavaScript that isn't needed.
- Shortened JavaScript.
- Improve image delivery.
- Improve browser caching.
- Reduce render-blocking requests.

These suggestions were identified during testing
but have not been implemented.

## 6. Production Build

The frontend production build was verified using:

    npm --prefix client run build

The build completed successfuly with a minor warning related to static assests and dynamic reports, that did not affect overall build process.

## 7. Conclusion

IncidentFlow recieved great scores on both desktop and mobile. During testing, the homepage showed good visual stability and quick loading times.

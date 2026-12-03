
# IncidentFlow – Performance Analysis

**Team Member:** Ryan Sunil  
**Team:** Web Team 6  
**Course:** COMP 229

## 1. Objective

I used Google Lighthouse to evaluate the performance,
accessibility, best practices, and SEO of the deployed
IncidentFlow application on desktop and mobile devices.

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

The results show that the homepage loaded quickly
on both desktop and mobile during the audits.
There was no measured layout shift or blocking time.

## 5. Areas for Improvement

Lighthouse identified several areas for improvement:

- Reduce unused JavaScript.
- Minify JavaScript.
- Improve image delivery.
- Improve browser caching.
- Reduce render-blocking requests.

These recommendations were identified during testing
but have not been implemented.

## 6. Production Build

I also verified the frontend production build using:

    npm --prefix client run build

The build completed successfully with a non-blocking
warning related to static and dynamic imports.

## 7. Conclusion

IncidentFlow achieved strong Lighthouse scores on both
desktop and mobile. The homepage demonstrated fast
loading times and good visual stability during testing.

Further improvements could reduce unnecessary JavaScript
and improve resource loading.

# FuelSafe AI

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Landing/home page with hero section: tagline, value proposition, target audience callouts (seniors, single parents, ride-share drivers, medical/weather conditions)
- Safe Station Finder: browse/search gas stations with safety scores (simulated crime rate ratings, star ratings, verified badges)
- On-Demand Services panel: request fueling, windshield cleaning, tire pressure check from vetted contractors; service request form with status tracking
- Snacks & Drinks ordering: menu of car-side delivery items (snacks, beverages), add-to-cart, order summary
- Secure Checkout: payment selection, tip selection, order confirmation — all in-app, hands-free experience
- My Requests dashboard: view active and past service/order requests with status
- Navigation: tab/sidebar navigation between main sections
- Sample/mock data for stations, contractors, menu items

### Modify
N/A

### Remove
N/A

## Implementation Plan

**Backend (Motoko):**
- `GasStation` type: id, name, address, safetyScore (0-100), crimeRateVerified, services (list), rating, distance
- `ServiceRequest` type: id, userId, stationId, serviceType (fuel/windshield/tirePressure), status (pending/accepted/inProgress/completed), contractorName, createdAt
- `MenuItem` type: id, name, category, price, description
- `Order` type: id, userId, items (list of menuItemId + qty), total, tip, paymentMethod, status, deliveryNote, createdAt
- CRUD: createServiceRequest, getServiceRequests, updateServiceStatus
- CRUD: createOrder, getOrders
- Query: listGasStations, getGasStation
- Query: listMenuItems

**Frontend:**
- Multi-section single-page app with tab navigation
- Home/Hero: bold safety-first messaging, CTA to find stations, feature highlights for target users
- Find Safe Station: card grid of gas stations with safety badge, crime verified badge, rating, distance, services offered; filter/sort by safety score
- Book Service: select station, choose service type(s), submit request, live status tracker
- Order Food & Drinks: menu grid by category, add to cart, cart sidebar, tip & payment selection, place order
- My Activity: tabbed view of active service requests and past orders
- Consistent "hands-free" / safety-first visual language throughout

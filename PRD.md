# Product Requirements Document (PRD)

## 1. Product Overview

**Product Name:** Fuel Price Splitter (working title)

Fuel Price Splitter is a lightweight web application that helps groups (friends, students, coworkers, travelers) fairly split fuel costs for a shared trip. Users enter basic trip and vehicle details, and the app calculates the total fuel cost and how much each person should pay, with an option to include or exclude the vehicle owner from the split. The result is presented in a clean, copyable text format suitable for sharing via WhatsApp, SMS, or other messaging apps.

---

## 2. Problem Statement

Splitting fuel costs after a group trip is often:

* Manually calculated and error-prone
* Awkward to explain or justify
* Difficult to share clearly in group chats

There is a need for a simple, transparent, and fair way to calculate and communicate fuel cost splits.

---

## 3. Target Users

* Friends going on road trips
* College students sharing rides
* Coworkers carpooling
* Anyone sharing fuel expenses for a trip

---

## 4. Goals & Success Metrics

### Goals

* Enable fast and accurate fuel cost splitting
* Make calculations transparent and easy to understand
* Provide a shareable summary users can copy and send

### Success Metrics

* Time to complete calculation < 30 seconds
* High copy/share usage of result text
* Low drop-off between input and calculation

---

## 5. User Experience & Layout

The website is split into two main sections:

### Left Section: "How It Works"

Purpose: Educate users and reduce confusion before input.

Content:

1. **Step 1: Enter Trip Details**

   * Distance traveled (km)
   * Vehicle mileage (km/l)
   * Fuel price (₹/l)
   * Number of people in the vehicle

2. **Step 2: Set Rules**

   * Choose whether the vehicle owner is included in the split
   * Rounding preferences (optional future enhancement)

3. **Step 3: Share Cost**

   * View total cost and per-person split
   * Copy the summary text to share via WhatsApp or text

---

### Right Section: Calculator & Results

Purpose: Input, calculation, and output.

#### Inputs

* **Distance (km)** – numeric input
* **Mileage (km/l)** – numeric input
* **Fuel Price (₹/l)** – numeric input (manual entry)
* **Number of People** – numeric input
* **Include Vehicle Owner** – checkbox toggle

#### Actions

* **Calculate Split** button
* **Reset** button

---

## 6. Calculation Logic

1. Fuel required = Distance ÷ Mileage
2. Total fuel cost = Fuel required × Fuel price
3. Number of people paying:

   * If owner included → equals number of people
   * If owner excluded → number of people minus one
4. Per-person cost = Total fuel cost ÷ number of people paying
5. Final values rounded to nearest whole currency unit (₹)

---

## 7. Output & Shareable Summary

The output must be displayed clearly and be fully copyable.

**Example Output Format:**

## TRIP COST SPLIT

Total Cost: ₹322.2
Distance: 120 km
Mileage: 40 km/l
Fuel Price: ₹107.4/l
People: 3

SPLIT:
Each person pays: ₹107
(3 people paying including owner)

---

## 8. Functional Requirements

* All inputs must be validated (no zero or negative values)
* Calculations update only on button click (not on every keystroke)
* Copy-to-clipboard functionality for the summary
* Responsive layout (desktop-first, mobile-friendly)

---

## 9. Non-Functional Requirements

* Fast load time (< 1s on average connection)
* No user login required
* Accessible typography and contrast
* Clean, minimal UI aligned with the provided reference style

---

## 10. Out of Scope (for MVP)

* User accounts or saved trips
* Multiple vehicles per trip
* Automatic fuel price fetching by location
* Payment integrations

---

## 11. Future Enhancements

* Location-based fuel price lookup
* Split by unequal weights (e.g., distance traveled by each person)
* Multiple currency support
* PWA / offline mode

---

## 12. Assumptions & Constraints

* Users know their vehicle mileage
* Fuel price is entered manually
* Single trip, single vehicle per calculation

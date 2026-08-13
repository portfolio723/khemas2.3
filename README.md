# Flow Measure

Absolutely. Below is a master UX/UI + development PRD for the Khemas Engineers — Flow-Measuring Rotameters landing page, designed as a single-page, product-led industrial landing page with an ecommerce-like product discovery experience.

Important: I don’t see the referenced product/brand document attached in this message, so I have not invented its colors. The PRD uses SF Pro + Inter as requested and defines the color system as brand-token based, to be mapped directly to the attached product document when available.

Khemas Engineers — Flow-Measuring Rotameters

Product Landing Page — Master UX/UI & Development PRD

1. Project Overview

Brand: Khemas Engineers
Product Category: Flow-Measuring Rotameters
Page Type: Single-page product landing page
Primary Objective: Generate qualified product enquiries and quotation requests.

The landing page should present four industrial rotameter products in a clean, premium, technically credible interface.

The experience should feel product-led rather than brochure-led:

Introduce the product category quickly.

Allow users to compare the four rotameter types.

Let users open detailed product information without leaving the page.

Keep the CTA visible and accessible throughout product exploration.

Make enquiry submission extremely easy.

Prioritize mobile usability.

Maintain strong industrial credibility without making the interface visually heavy.

2. Primary Business Goal

Convert visitors into qualified enquiries.

Primary conversion

Get Quote / Request a Quote

Secondary conversion

Get Product Details

Conversion information required

Name

Company Name

Phone Number

Email

Product Required

Flow Range / Application

Quantity Required

3. Target Users

Persona 01 — Procurement Manager

Goal: Quickly identify the correct product and request pricing.

Needs:

Product type

Availability

Delivery timeline

Quantity

Quote CTA

Pain point:
Too much technical information before understanding which product is relevant.

Persona 02 — Process / Instrumentation Engineer

Goal: Verify whether a rotameter meets application requirements.

Needs:

Measuring principle

Accuracy

Pressure

Temperature

Materials

Connections

Flow range

Applications

Pain point:
Technical specifications are often buried inside PDFs or long product pages.

Persona 03 — Plant / Maintenance Engineer

Goal: Find a suitable replacement or process measurement solution.

Needs:

Product application

Compatibility

Construction

Accessories

Delivery

Enquiry option

Persona 04 — Business / Industrial Buyer

Goal: Understand product capability and contact the manufacturer.

Needs:

Clear product differentiation

Trust

Simple enquiry flow

Fast response expectation

4. Core User Journey

Journey

Landing → Understand → Explore → Select Product → Review Details → Request Quote

Ideal flow

Hero
↓
Get Product Details
↓
Products
↓
Select Rotameter
↓
Product Detail Panel
↓
Specifications
↓
Features / Applications
↓
Request a Quote
↓
Quick Enquiry Form
↓
Confirmation

The user should never feel forced to navigate to another page to understand a product.

5. Information Architecture

The entire experience remains on one page.

PAGE
│
├── Header
│
├── Hero
│
├── Product Selection
│ ├── Glass Tube Rotameter
│ ├── Metal Tube Rotameter
│ ├── Bypass Rotameter
│ └── Purge-Type Rotameter
│
├── Product Detail Interaction
│ └── Desktop: Right-side panel
│ └── Mobile: Bottom sheet
│
├── Contact / Quick Enquiry
│
└── Footer

No additional product pages are required for this landing-page experience.

6. Header

Desktop

Height:

72–80px

Layout:

[Khemas Engineers Logo] Products Contact [Get Quote]

Behaviour

Header remains visible while scrolling.

Use a subtle background transition:

At top:
Transparent / brand background

After scroll:
Solid background
Subtle border
Slight shadow

Avoid excessive shadows.

Mobile

Height:

64px

Layout:

[Logo] [Menu]

CTA may remain visible as a compact icon/button if space permits.

Navigation should not consume excessive vertical space.

7. Hero Section

Objective

Immediately communicate:

What the product is.

What it measures.

Where it is used.

What the user should do next.

Hero copy

Eyebrow

FLOW-MEASURING ROTAMETERS

Heading

Accurate Flow Measurement for Industrial Applications

Supporting copy

Reliable rotameters for measuring liquid, gas, steam and vapour across industrial processes.

Khemas Engineers offers Glass Tube, Metal Tube, Bypass and Purge-Type Rotameters, designed for accurate flow measurement, durable construction and dependable industrial performance.

CTAs

Primary:

Get Product Details

Secondary:

Request a Quote

8. Hero Visual Direction

Use an appropriate high-quality industrial product image.

The visual should preferably show:

Rotameter

Industrial environment

Stainless steel construction

Instrumentation context

Clean background

Realistic lighting

Avoid:

Generic stock machinery

Overly dramatic factory imagery

Excessive gradients

3D illustrations that make the product look unrealistic

Desktop composition

┌──────────────────────────────────────────────┐
│ │
│ FLOW-MEASURING ROTAMETERS PRODUCT IMG │
│ │
│ Accurate Flow Measurement │
│ for Industrial Applications │
│ │
│ Description │
│ │
│ [Get Product Details] [Request a Quote] │
│ │
└──────────────────────────────────────────────┘

Mobile

Image should move below the primary text.

Eyebrow

Heading

Description

[Get Product Details]
[Request a Quote]

Product Image

9. Product Section

Section heading

Industrial Rotameters for Reliable Flow Measurement

Supporting text:

Choose the right rotameter based on your fluid, flow range, pressure, temperature and process conditions.

10. Product Selector

Four products should appear as visually consistent product cards.

Cards

Glass Tube Rotameter

Metal Tube Rotameter

Bypass Rotameter

Purge-Type Rotameter

Desktop layout

Use a responsive 4-column layout where width permits.

┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐
│ IMAGE │ │ IMAGE │ │ IMAGE │ │ IMAGE │
│ │ │ │ │ │ │ │
│ Glass Tube │ │ Metal Tube │ │ Bypass │ │ Purge │
│ │ │ │ │ │ │ │
│ View → │ │ View → │ │ View → │ │ View → │
└────────────┘ └────────────┘ └────────────┘ └────────────┘

Tablet

2 × 2 grid.

Mobile

Single-column cards or horizontal product selector depending on available width.

Preferred:

Product card
↓
Product card
↓
Product card
↓
Product card

Keep cards compact.

11. Product Card UX

Each card should contain only enough information to help users choose.

Card hierarchy

Product image

Product name

Short descriptor

View Product Details →

Do not place all specifications inside the card.

The card is the selection mechanism, not the specification sheet.

12. Product Interaction

This is the most important interaction on the page.

When a user selects a product:

Desktop

Open a right-side detail drawer.

Mobile

Open a bottom sheet that slides upward.

This prevents users from losing their position on the product list.

13. Desktop Product Drawer

Width:

420–520px

Height:

100vh

Position:

Right side.

Background:

Brand/document-defined surface color.

Structure

┌──────────────────────────────────────┐
│ Product Name × │
│ │
│ Product Image │
│ │
│ Description │
│ │
│ Specifications │
│ ────────────────────────────────── │
│ Accuracy ±2% │
│ Rangeability 10:1 │
│ Pressure ... │
│ Temperature ... │
│ │
│ Features │
│ • Feature │
│ • Feature │
│ • Feature │
│ │
│ Delivery │
│ │
│ Applications │
│ │
│ │
│ [Request a Quote] │
└──────────────────────────────────────┘

14. Drawer Behaviour

Opening:

translateX(100%)
→
translateX(0)

Duration:

280–350ms

Use:

ease-out

Closing:

translateX(0)
→
translateX(100%)

Add a subtle overlay behind the drawer.

Overlay should not be visually aggressive.

Recommended opacity:

20–35%

15. Mobile Product Bottom Sheet

This is mandatory.

The product details should open from bottom to top.

Initial state

Product cards
Product cards
Product cards

User taps product

       Product details
      ┌────────────────┐
      │ ───            │
      │ Product Name × │
      │                │
      │ Product Image  │
      │                │
      │ Description    │
      │                │
      │ Specifications │
      │                │
      │ Features       │
      │                │
      │ Applications   │
      │                │
      │ [Request Quote]│
      └────────────────┘

16. Mobile Bottom Sheet Interaction

Animation:

translateY(100%)
→
translateY(0)

Duration:

300–400ms

Use smooth ease-out motion.

Sheet

Minimum height:

75vh

Maximum height:

95vh

The content inside the sheet should scroll independently.

Important

The underlying page should not scroll while the sheet is open.

Lock body scrolling.

17. Mobile Close Interaction

Top area:

────────
Product Name ×

The close button must be:

Minimum 44 × 44px touch target.

Visually obvious.

Keyboard accessible.

Screen-reader labelled.

Optional:

Allow swipe-down to dismiss.

However, swipe dismissal must not interfere with scrolling the product content.

18. Product Detail Content

Product 01 — Glass Tube Rotameter

Heading

Glass Tube Rotameter

Subheading

Clear & Accurate Visual Flow Measurement

Description

Glass Tube Rotameters are variable-area flowmeters designed for direct visual measurement of liquid and gas flow. The transparent metering tube allows operators to clearly observe the float position and flow rate.

Specifications

SpecificationValueMeasuring PrincipleVariable-area typeAccuracyUp to ±2% of full-scaleRangeabilityUp to 10:1Metering TubeHeavy-wall borosilicate glassFloatApplication-specificScaleDirect-reading graduated scaleConnectionsAs per customer requirementSealingO-ring sealing arrangementFlow RangeAs per application requirement

Features

Heavy-wall borosilicate glass tube

Positively guided float

Clear direct flow indication

Interchangeable tubes and floats

Durable industrial construction

Accurate and repeatable measurement

Suitable for liquid and gas applications

Faster Delivery

Market Standard: Approximately 1 Week

Khemas Engineers: Delivery in as little as 3 Days*

Free Warehouse Delivery

Free delivery up to the designated warehouse*, helping reduce procurement and logistics costs.

Applications

Chemical processing, pharmaceutical, water treatment, laboratories, manufacturing and process industries.

CTA

Request a Quote

19. Product 02 — Metal Tube Rotameter

Heading

Metal Tube Rotameter

Subheading

Heavy-Duty Flow Measurement for Critical Operating Conditions

Description

Metal Tube Rotameters are all-metal, variable-area flowmeters designed to measure liquids, gases, steam and vapour under critical operating conditions.

A magnet encapsulated in the tapered float couples with rotating magnets connected to an indicator pointer, allowing float movement to accurately indicate flow rate in the desired units.

Performance & Specifications

SpecificationValueAccuracy±2% of full flowRangeability10:1Float Travel80 mmScale90°Scale GraduationDirect reading / percentage optionalMaximum Pressure Rating16–40 BarAllowable Fluid Temperature-20°C to +250°CConnectionsProcess flanges machined as per customer requirements

Materials

Wetted parts machined from 316 SS

316 SS with PTFE lining available

Special gas dampeners for gas applications

Accessories

Steam jacket

Electrical transmitter

Digital flow-rate indicator

Totalizer

Minimum & maximum flow alarms

Features

All-metal robust construction

High mechanical strength

Suitable for critical operating conditions

Suitable for liquid, gas, steam and vapour

Sturdy and durable construction

Faster Delivery

Market Standard: Approximately 1 Week

Khemas Engineers: Delivery in as little as 3 Days*

Free Warehouse Delivery

Free delivery up to the designated warehouse*, helping reduce procurement and logistics costs.

Applications

Chemical plants, pharmaceutical industries, oil & gas, process industries, utilities and industrial manufacturing.

CTA

Request a Quote

20. Product 03 — Bypass Rotameter

Heading

Bypass Rotameter

Subheading

Reliable Flow Measurement Through Bypass Arrangement

Description

Bypass Rotameters are designed to measure process flow through a bypass arrangement, making them suitable for applications where direct installation of a flowmeter in the main pipeline is not preferred.

Specifications

SpecificationValueMeasuring PrincipleVariable-area typeFlow MeasurementBypass arrangementMeasuring MediumLiquid / GasFlow RangeAs per applicationFloatApplication-specificMetering TubeAs per selected configurationScaleDirect reading / application-specificProcess ConnectionsAs per customer requirementsPressure RatingAs per selected configurationTemperature RatingAs per selected configuration

Features

Reliable bypass flow measurement

Clear flow indication

Robust industrial construction

Application-specific materials available

Suitable for continuous process monitoring

Easy installation and maintenance

Faster Delivery

Market Standard: Approximately 1 Week

Khemas Engineers: Delivery in as little as 3 Days*

Free Warehouse Delivery

Free delivery up to the designated warehouse*, helping reduce procurement and logistics costs.

Applications

Process plants, chemical industries, water treatment, cooling systems, industrial pipelines and manufacturing units.

CTA

Request a Quote

21. Product 04 — Purge-Type Rotameter

Heading

Purge-Type Rotameter

Subheading

Flow Measurement & Control for Purge Applications

Description

Purge-Type Rotameters are designed for measuring and controlling low flow rates of liquids and gases in purge, cooling, lubrication, sealing and instrument-related applications.

Specifications

SpecificationValueMeasuring PrincipleVariable-area typeMeasuring MediumLiquid / GasApplicationPurge / Low-flow measurementFlow RangeAs per applicationMetering TubeGlass / Metal configurationFloatApplication-specificFlow ControlNeedle/control valve optionConnectionsAs per customer requirementPressure RatingAs per selected configurationTemperature RatingAs per selected configuration

Accessories & Options

Needle control valve

Ball check valve

Differential pressure regulator

Magnetic flow indication

Metal tube configuration

Application-specific flow control options

Features

Suitable for low-flow applications

Accurate visual flow indication

Flow control capability

Compact and sturdy construction

Easy flow adjustment

Suitable for liquid and gas service

Faster Delivery

Market Standard: Approximately 1 Week

Khemas Engineers: Delivery in as little as 3 Days*

Free Warehouse Delivery

Free delivery up to the designated warehouse*, helping reduce procurement and logistics costs.

Applications

Purging systems, cooling applications, lubrication systems, seal-fluid applications, instrument protection and process gas applications.

CTA

Request a Quote

22. Delivery Information UX

Do not make delivery information visually compete with technical specifications.

Use a compact highlighted information block:

FASTER DELIVERY

Market Standard
Approximately 1 Week

Khemas Engineers
Delivery in as little as 3 Days*

Below:

FREE WAREHOUSE DELIVERY

Free delivery up to the designated warehouse*

Use an appropriate delivery/truck icon only if it exists in the brand icon language.

23. Contact / Conversion Section

After the four products:

Heading

Need the Right Rotameter?

Subheading

Get Technical Details, Pricing & Fast Delivery

Supporting copy

Share your fluid type, flow range, pressure, temperature and connection requirement. Our team will help you select the right rotameter for your application.

24. Quick Enquiry Form

Fields

Name

Company Name

Phone Number

Email

Product Required

Flow Range / Application

Quantity Required

CTA

Get Quote

25. Form UX

Do not display the form as a dense industrial enquiry sheet.

Use generous field spacing.

Desktop:

Name Company Name

Phone Number Email

Product Required Quantity Required

Flow Range / Application
────────────────────────────────────

              [ Get Quote ]

Mobile:

Name

Company Name

Phone Number

Email

Product Required

Flow Range / Application

Quantity Required

[ Get Quote ]

26. Product Required Field

Use a select/dropdown.

Options:

Glass Tube Rotameter

Metal Tube Rotameter

Bypass Rotameter

Purge-Type Rotameter

When the user opens a product drawer and clicks Request a Quote, the form should automatically preselect that product.

Example:

Metal Tube Rotameter
↓
Request a Quote
↓
Contact form
↓
Product Required = Metal Tube Rotameter

This reduces friction and improves lead qualification.

27. Quote Popup / Modal

The same contact form must also exist as a reusable popup.

Trigger:

Header → Get Quote

Hero → Request a Quote

Product drawer → Request a Quote

Product card/detail CTA where applicable

28. Popup Design

Desktop

Width:

480–560px

Centered.

┌─────────────────────────────────────┐
│ │
│ Get a Quote × │
│ │
│ Share your requirements and our │
│ team will help you select the │
│ right rotameter. │
│ │
│ Name │
│ ┌───────────────────────────────┐ │
│ └───────────────────────────────┘ │
│ │
│ Company Name │
│ ┌───────────────────────────────┐ │
│ └───────────────────────────────┘ │
│ │
│ Phone Number │
│ Email │
│ │
│ Product Required │
│ Flow Range / Application │
│ Quantity Required │
│ │
│ □ I agree to be contacted about │
│ my enquiry. │
│ │
│ [ Get Quote ] │
│ │
└─────────────────────────────────────┘

29. CTA Checklist

Before the submit button, include a small checklist.

Required UX checklist

Product selected

Required fields completed

Valid phone number

Valid email

Consent checked

The checklist should provide validation feedback rather than becoming unnecessary visual clutter.

30. Form Validation

Name

Required.

Company Name

Required.

Phone

Required.

Use Indian phone validation where appropriate.

Email

Required.

Product

Required.

Flow Range / Application

Required.

Quantity

Required.

Consent

Required if legally/business required.

31. Validation Behaviour

Never wait until submission to tell the user everything is wrong.

Use inline validation.

Example:

Email
┌──────────────────────────┐
│ sandygmail.com │
└──────────────────────────┘
Please enter a valid email address.

Success:

✓ Email looks good

Avoid excessive red error states.

32. Success State

After submission:

✓

Enquiry Received

Thank you. Our team will review your requirements
and get back to you.

[ Close ]

Do not redirect the user away unnecessarily.

33. Responsive Breakpoints

Use responsive behaviour rather than designing separate disconnected pages.

Mobile

320–767px

Tablet

768–1023px

Desktop

1024–1439px

Large desktop

1440px+

34. Container System

Desktop:

max-width: 1200–1280px

Large screens:

Maintain readable content width rather than stretching everything to the viewport edges.

Mobile:

padding: 20px

Tablet:

padding: 32px

Desktop:

padding: 48–64px

35. Spacing System

Use a consistent spacing scale.

Recommended:

4
8
12
16
20
24
32
40
48
64
80
96
120

Avoid arbitrary spacing values.

36. Typography System

Primary Font

SF Pro

Use for:

Main headings

Navigation

Buttons

Product names

Interface labels

Secondary Font

Inter

Use for:

Body text

Technical specifications

Form labels

Supporting information

37. Typography Hierarchy

Do not use overly heavy typography.

Desktop

H1:

52–64px

Weight:

500–600

Line height:

1.05–1.1

H2:

36–44px

Weight:

500–600

H3:

24–30px

Weight:

500–600

Body:

16–18px

Weight:

400

Line height:

1.5–1.65

Small text:

13–14px

Weight:

400–500

Mobile

H1:

36–42px

Weight:

500–600

H2:

28–32px

Weight:

500–600

H3:

20–24px

Weight:

500

Body:

15–17px

Weight:

400

Do not use 700/800 font weights unless absolutely necessary.

The visual hierarchy should come from:

Scale

Spacing

Contrast

Position

Surface

Typography

rather than excessive boldness.

38. Color System

The actual brand colors should be extracted from the Khemas Engineers product document.

Create semantic tokens rather than hardcoding colors throughout the interface.

--color-primary
--color-primary-hover
--color-secondary
--color-background
--color-surface
--color-surface-secondary
--color-text-primary
--color-text-secondary
--color-border
--color-success
--color-error

Important

The interface should maintain sufficient contrast according to WCAG.

Do not use light grey text for important information simply to create a premium aesthetic.

39. Product Image Treatment

All four product images should have a consistent visual language.

Maintain:

Similar crop

Similar scale

Similar background

Similar lighting

Similar aspect ratio

Example:

4:3 product image

Avoid mixing:

one transparent PNG
one factory photograph
one tiny product image
one close-up

because it will make the product grid feel inconsistent.

40. Icons

Use icons only where they improve scanning.

Potential icons:

Flow

Accuracy

Pressure

Temperature

Material

Delivery

Application

Quote

Use a consistent icon family.

Avoid decorative icons that have no semantic value.

41. Product Specification UX

Do not display specifications as a huge paragraph.

Use two-column rows:

Accuracy ±2%

Rangeability 10:1

Pressure 16–40 Bar

Temperature -20°C to +250°C

On very narrow mobile screens:

Accuracy
±2%

Rangeability
10:1

The information must remain easy to scan.

42. Product Drawer Sticky CTA

The product detail panel should have a sticky CTA.

Desktop:

────────────────────────
[ Request a Quote ]

Mobile:

────────────────────────
[ Request a Quote ]

The CTA remains visible while technical information scrolls.

This is important because the user should not have to scroll back through a long specification list to enquire.

43. Scroll Experience

Desktop drawer

The entire drawer can scroll.

Header remains sticky.

CTA remains sticky at bottom.

Mobile bottom sheet

Sticky header
↓
Scrollable content
↓
Sticky CTA

Avoid nested scroll areas where possible.

44. Interaction States

Every interactive element should have:

Default

Normal state.

Hover

Subtle surface / border / opacity change.

Focus

Visible keyboard focus ring.

Active

Pressed interaction.

Disabled

Reduced contrast while still meeting accessibility requirements.

Loading

Submit button:

Submitting…

Prevent duplicate submissions.

45. Accessibility — WCAG

Target:

WCAG 2.2 AA

Requirements

Minimum 44 × 44px touch targets.

Keyboard navigation.

Visible focus indicators.

Semantic HTML.

Proper heading hierarchy.

Labels for every form field.

Accessible error messages.

Screen-reader accessible drawer.

Screen-reader accessible modal.

Escape closes drawer/modal.

Focus moves into modal/drawer when opened.

Focus returns to triggering element when closed.

Do not rely on color alone.

Adequate text contrast.

Reduced-motion support.

46. Reduced Motion

If user has enabled:

prefers-reduced-motion

Reduce or remove:

Drawer animations

Bottom-sheet animation

Large transforms

Decorative motion

Functionality must remain identical.

47. UX Laws Applied

Hick's Law

Only four product choices are presented.

Avoid overwhelming users with excessive product categories.

Fitts's Law

Primary CTAs and close buttons should have large, easy-to-hit targets.

Jakob's Law

Use familiar:

Cards

Drawers

Bottom sheets

Forms

Buttons

Dropdowns

Do not introduce unnecessary interaction patterns.

Miller's Law

Technical specifications should be grouped into meaningful categories rather than shown as one long block.

Law of Proximity

Related specifications should remain visually grouped.

Von Restorff Effect

Use one dominant CTA style for conversion actions.

Tesler's Law

The interface should absorb complexity.

The user should not have to understand all technical specifications before requesting help.

48. Marketing Strategy

The landing page should communicate three major selling propositions without inventing new claims:

01 — Product range

Four rotameter configurations.

02 — Technical capability

Measurement across:

Liquid

Gas

Steam

Vapour

depending on product.

03 — Procurement advantage

Delivery in as little as 3 Days*

and:

Free warehouse delivery*

These claims should be visually prominent but not exaggerated.

Always retain:

*Delivery timelines and free warehouse delivery are subject to product availability, quantity, customization and destination.

49. Conversion Hierarchy

The page should visually prioritize:

1. Product understanding
2. Product selection
3. Technical validation
4. Request Quote
5. Contact information

Do not make the form the first thing users see.

Users need sufficient context before providing information.

50. CTA Hierarchy

Primary CTA

Request a Quote

Secondary CTA

Get Product Details

Product CTA

Request a Quote

Avoid multiple competing CTA labels such as:

Contact Us

Enquire Now

Learn More

Buy Now

Talk to Us

Get Started

Consistency is more important.

51. Mobile UX Priority

Mobile is the primary design consideration.

Mobile experience

Hero
↓
Product cards
↓
Tap product
↓
Bottom sheet
↓
Read technical details
↓
Sticky Request Quote
↓
Quote modal
↓
Submit

The user should be able to complete the entire conversion journey using one hand.

52. Mobile Bottom Sheet Technical Behaviour

Pseudo interaction:

Product Card Click
↓
Set selectedProduct
↓
Open Product Sheet
↓
Lock Background Scroll
↓
Focus Sheet
↓
User Scrolls Details
↓
Sticky Request Quote
↓
Open Quote Modal
↓
Prefill Product

Close:

Close
↓
Animate Sheet Down
↓
Unlock Background
↓
Return Focus

53. Desktop Drawer Technical Behaviour

Product Card Click
↓
Set selectedProduct
↓
Open Drawer
↓
Add Overlay
↓
Lock Background Scroll
↓
Focus Drawer

Close:

Close / Escape / Overlay
↓
Close Drawer
↓
Unlock Background
↓
Return Focus

54. Form-to-Product Connection

The form should remember the selected product.

Example:

User selects:
Glass Tube Rotameter

↓
Product drawer opens

↓
User clicks:
Request a Quote

↓
Form opens

Product Required:
Glass Tube Rotameter

This reduces cognitive load and improves lead quality.

55. Desktop Page Wireframe

┌─────────────────────────────────────────────────────────────┐
│ LOGO PRODUCTS CONTACT GET QUOTE │
├─────────────────────────────────────────────────────────────┤
│ │
│ FLOW-MEASURING ROTAMETERS PRODUCT IMAGE │
│ │
│ Accurate Flow Measurement │
│ for Industrial Applications │
│ │
│ Reliable rotameters for measuring liquid, gas, │
│ steam and vapour across industrial processes. │
│ │
│ [ Get Product Details ] [ Request a Quote ] │
│ │
├─────────────────────────────────────────────────────────────┤
│ │
│ Industrial Rotameters for Reliable Flow Measurement │
│ Choose the right rotameter based on... │
│ │
│ [Glass] [Metal] [Bypass] [Purge] │
│ │
├─────────────────────────────────────────────────────────────┤
│ │
│ NEED THE RIGHT ROTAMETER? │
│ │
│ Get Technical Details, Pricing & Fast Delivery │
│ │
│ QUICK ENQUIRY FORM │
│ │
│ Name Company Name │
│ Phone Email │
│ Product Quantity │
│ Flow Range / Application │
│ │
│ [ GET QUOTE ] │
│ │
└─────────────────────────────────────────────────────────────┘

56. Desktop Product Interaction

MAIN PAGE
───────────────────────────────┐
│
Product Cards │
│
│
│
│
┌─────┴─────────────┐
│ Product Detail × │
│ │
│ Image │
│ Description │
│ │
│ Specifications │
│ │
│ Features │
│ │
│ Applications │
│ │
│ [ Request Quote ] │
└───────────────────┘

57. Mobile Wireframe

┌──────────────────────────┐
│ LOGO ☰ │
├──────────────────────────┤
│ FLOW-MEASURING │
│ ROTAMETERS │
│ │
│ Accurate Flow │
│ Measurement... │
│ │
│ [Get Details] │
│ [Request Quote] │
│ │
│ PRODUCT IMAGE │
├──────────────────────────┤
│ Industrial Rotameters │
│ │
│ Glass Tube │
│ Metal Tube │
│ Bypass │
│ Purge │
├──────────────────────────┤
│ Need the Right Rotameter │
│ │
│ FORM │
└──────────────────────────┘

When product selected:

┌──────────────────────────┐
│ │
│ underlying page │
│ │
├──────────────────────────┤
│ ─── │
│ Glass Tube Rotameter × │
│ │
│ Product image │
│ │
│ Description │
│ │
│ Specifications │
│ │
│ Features │
│ │
│ Applications │
│ │
│ │
│ [ Request a Quote ] │
└──────────────────────────┘

58. Visual Design Direction

The overall visual language should be:

Industrial + Technical + Premium + Clean

Avoid:

Heavy gradients

Over-rounded cards

Excessive glassmorphism

Huge typography

Excessive shadows

Decorative blobs

Overuse of icons

Excessive animations

Dense tables

Marketing-style exaggerated claims

Prefer:

Strong grid

Clear typography

Product photography

Thin borders

Controlled radius

Clean surfaces

High information density with sufficient whitespace

Precise alignment

59. Border Radius

Recommended starting tokens:

Buttons: 8–10px
Inputs: 8–10px
Cards: 12–16px
Drawer: 16–20px
Modal: 16–20px

Do not make industrial instrumentation products look like a playful consumer app.

60. Shadows

Use shadows sparingly.

Recommended:

Card:
subtle shadow

Drawer:
medium elevation

Modal:
stronger elevation

Borders should do most of the structural work.

61. Development Architecture

Recommended stack:

Frontend

Next.js / React

Styling

Tailwind CSS

Components

Reusable component architecture.

Header
Hero
ProductGrid
ProductCard
ProductDrawer
ProductBottomSheet
SpecificationTable
FeatureList
DeliveryBlock
ApplicationBlock
QuoteForm
QuoteModal
FormField
Footer

62. Product Data Architecture

Products should not be hardcoded individually into UI components.

Use structured data.

Conceptually:

products
├── id
├── name
├── subtitle
├── description
├── image
├── specifications
├── features
├── materials
├── accessories
├── delivery
├── applications
└── cta

This makes future product additions much easier.

63. Component Behaviour

ProductCard

Props:

product
onSelect

ProductDrawer

Props:

product
isOpen
onClose
onQuote

QuoteModal

Props:

isOpen
selectedProduct
onClose

QuoteForm

Props:

selectedProduct
onSubmit

64. SEO

Page title

Flow-Measuring Rotameters | Khemas Engineers

Meta description

Use the supplied product positioning:

Reliable Glass Tube, Metal Tube, Bypass and Purge-Type Rotameters for industrial flow measurement of liquid, gas, steam and vapour.

Heading structure

H1
Accurate Flow Measurement for Industrial Applications

H2
Industrial Rotameters for Reliable Flow Measurement

H3
Glass Tube Rotameter

H3
Metal Tube Rotameter

H3
Bypass Rotameter

H3
Purge-Type Rotameter

H2
Need the Right Rotameter?

65. Performance

Target:

Fast initial load

Optimized product images

Lazy-load non-critical images

Avoid unnecessary third-party scripts

Avoid heavy animation libraries where CSS is sufficient

Minimize JavaScript for static content

The product drawer should feel instantaneous after initial page load.

66. Image Performance

Use:

AVIF/WebP

Responsive image sizes

srcset

Proper dimensions

Lazy loading below the fold

Hero image should be optimized carefully because it is above the fold.

67. Analytics

Track:

Product interactions

product_view

Properties:

product_name

CTA

quote_cta_click

Properties:

source
product_name

Possible source values:

header
hero
product_drawer
contact_section

Form

form_open
form_start
form_submit
form_success
form_error

Product interest

Track which products generate the most enquiries.

68. Conversion Funnel

Measure:

Landing Visitors
↓
Product Section Viewed
↓
Product Selected
↓
Product Details Viewed
↓
Quote CTA Clicked
↓
Form Started
↓
Form Completed
↓
Qualified Enquiry

This will identify where users drop off.

69. A/B Testing Opportunities

Do not launch with excessive experimentation.

Potential future tests:

CTA

A:

Request a Quote

B:

Get Pricing

Hero CTA

A:

Get Product Details

B:

Explore Rotameters

Product cards

Image-first vs specification-first.

Form

Long form vs progressive form.

70. Accessibility Testing Checklist

Before launch:

Keyboard-only navigation

Screen-reader navigation

Focus trapping in modal

Escape key behaviour

Tab order

Touch target size

Contrast testing

Zoom to 200%

Mobile viewport testing

Reduced motion

Form validation

Error announcements

Drawer accessibility

Bottom-sheet accessibility

71. Browser / Device QA

Test:

Desktop

Chrome

Edge

Safari

Firefox

Mobile

iPhone Safari

Android Chrome

Widths

320
375
390
414
768
1024
1280
1440
1920

72. Acceptance Criteria

The page is considered complete when:

UX

User understands the product category within seconds.

Four products are immediately discoverable.

Product details can be opened without navigating away.

Desktop uses a right-side detail drawer.

Mobile uses a bottom-up detail sheet.

Product detail content scrolls smoothly.

CTA remains accessible.

Product is automatically selected in the quote form.

UI

Typography follows SF Pro + Inter.

No unnecessarily heavy font weights.

Responsive typography works across breakpoints.

Product images are visually consistent.

Brand colors match the product document.

Spacing follows a consistent scale.

UI remains clean and industrial.

Accessibility

WCAG 2.2 AA target.

Keyboard navigation works.

Focus management works.

Forms have accessible labels.

Modal/drawer is screen-reader friendly.

Touch targets are adequate.

Development

Product data is reusable.

Components are modular.

Responsive behaviour is implemented.

Forms have validation.

Loading and success states exist.

Analytics events are implemented.

Images are optimized.

73. Final Experience Principle

The landing page should feel like a high-quality industrial product catalogue compressed into a single conversion-focused experience.

The user should be able to answer three questions immediately:

What is it?

→ Flow-measuring rotameters for industrial applications.

Which product is relevant to me?

→ Four clearly differentiated rotameter types.

How do I get it?

→ Select the product → review details → request a quote.

The interface should remain quiet, technical, precise and trustworthy, allowing the engineering information and product photography to carry the visual weight instead of excessive UI decoration.

The most important interaction is:

Product Card → Detail Drawer/Bottom Sheet → Technical Validation → Sticky Request Quote → Prefilled Enquiry Form → Submission.

This interaction should be treated as the core conversion loop of the entire landing page.

Delivery disclaimer

*Delivery timelines and free warehouse delivery are subject to product availability, quantity, customization and destination.

Recommended final design system

For the actual Figma/UI implementation, I would structure the page around three responsive component states:

ComponentDesktopTabletMobileProduct grid4 columns2 columns1 columnProduct detailsRight drawerRight drawerBottom sheetQuote form2-column2-column1-columnQuote modal480–560px480–560pxFull-width / near-full-screenTypography52–64px H144–52px36–42pxPage padding48–64px32px20pxProduct CTASticky drawer footerSticky drawer footerSticky bottom CTANavigationFullCompactMenu

One important design decision: I would not make the four product cards behave like conventional ecommerce product cards with price/add-to-cart patterns. The interaction should borrow the clarity and discoverability of ecommerce, while retaining the technical credibility of industrial B2B instrumentation.

If you upload the Khemas Engineers product/brand document, I can next translate this PRD into the exact color tokens, typography scale, product-card design, desktop/mobile wireframes, and final UI visual direction rather than guessing the brand colors.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7924c8f8-ad0f-4842-9725-817727646d66).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

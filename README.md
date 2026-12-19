# ZAEROMA Travel Website

A responsive, multi-page static website for **ZAEROMA**, presenting
pilgrimage travel, holidays and related travel services. The website is
designed to introduce the agency's services and let visitors submit
enquiries through the website's contact forms.

## Website Overview

The website includes the following pages:

  -----------------------------------------------------------------------
  File                                Purpose
  ----------------------------------- -----------------------------------
  `index.html`                        Homepage, introduction, featured
                                      experiences and general enquiry
                                      section

  `hajj.html`                         Hajj package and pilgrimage
                                      enquiries

  `umrah.html`                        Umrah package enquiries

  `holidays.html`                     Domestic and international holiday
                                      enquiries

  `flights.html`                      Domestic, international, one-way
                                      and return flight enquiries

  `hotels.html`                       Hotel and accommodation enquiries

  `visa.html`                         Tourist, business and pilgrimage
                                      visa assistance enquiries

  `bus-car.html`                      Bus, private car and group transfer
                                      enquiries

  `railway.html`                      Link to the official Indian
                                      Railways IRCTC website

  `services.html`                     Overview and navigation to the
                                      available services

  `privacy.html`                      Privacy policy information page

  `terms.html`                        Terms and conditions information
                                      page
  -----------------------------------------------------------------------

## Features

-   Multi-page travel agency website with shared navigation.
-   Dedicated pages for pilgrimage and travel services.
-   Enquiry forms for general and service-specific requests.
-   WhatsApp-oriented enquiry flow on the service pages.
-   Responsive navigation with a mobile menu.
-   Travel destination and package content.
-   Links between the homepage and individual service pages.
-   Privacy policy and terms information pages.
-   External Google Fonts: DM Sans and Playfair Display.
-   Official IRCTC link for railway reservations.

> **Important:** This is a static enquiry website. It does not provide
> live flight fares, hotel inventory, railway booking, live seat
> availability or instant booking confirmation. Service details, prices
> and availability must be confirmed with ZAEROMA.

## Technologies Used

-   **HTML5** --- page structure and content.
-   **CSS3** --- styling, layout and responsive presentation.
-   **JavaScript** --- interactive behaviour such as the navigation menu
    and enquiry-form handling.
-   **Google Fonts** --- DM Sans and Playfair Display.

No server-side application or database is indicated in the supplied
website pages.

## Project Structure

Keep the website files and asset folders in the following structure. The
asset filenames below are examples referenced by the HTML pages; retain
the actual files and folders from your project.

``` text
zaeroma-website/
│
├── index.html
├── hajj.html
├── umrah.html
├── holidays.html
├── flights.html
├── hotels.html
├── visa.html
├── bus-car.html
├── railway.html
├── services.html
├── privacy.html
├── terms.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── assets/
    └── images/
        ├── logo-zaeroma-beige.png
        ├── logo-zaeroma-teal.png
        ├── about-travel.jpg
        ├── hajj-kaaba.jpg
        ├── umrah-madinah.jpg
        ├── destination-dubai.jpg
        ├── destination-kashmir.jpg
        ├── destination-maldives.jpg
        └── destination-turkey.jpg
```

The project may contain additional images or assets. Do not delete files
that are referenced by the HTML or CSS.

## Enquiry Forms

The homepage contains a general enquiry form. Individual service pages
contain forms for enquiries related to Hajj, Umrah, holidays, flights,
hotels, visa assistance, and bus or car transport.

The service-page forms are marked with a `data-service` attribute and
include fields such as name, phone number, email, preferred date,
traveller details, destination and requirements.

The form controls and their visible labels are present in the HTML. The
actual submission behaviour is handled by `js/script.js`. Before
publishing, check that this file exists and that its WhatsApp/contact
configuration is correct. Test every form on both desktop and mobile.

The website does not itself store enquiry submissions in a database,
based on the supplied privacy-page description. When a visitor submits
an enquiry, the flow is intended to pass the enquiry details to WhatsApp
so the visitor can send the message.

## External Resources

-   [Google Fonts](https://fonts.google.com/) --- typography used by the
    website.
-   [IRCTC Official Website](https://www.irctc.co.in/) --- official
    railway reservation portal linked from the Railway page.
-   [GitHub Pages Documentation](https://docs.github.com/en/pages) ---
    hosting documentation.

## Notes

ZAEROMA's website is a static front-end project intended to present
travel services and receive customer enquiries. It is not a booking
engine, payment gateway or customer-management system.

---

## Copyright

© 2026 ZAEROMA. All rights reserved.

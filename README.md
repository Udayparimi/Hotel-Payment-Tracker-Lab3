# HotelPay · Lab 3 · Guest registration

**How can a receptionist practise check-in and payment entry in the same session?** Lab 3 adds a registration page to the payment exercise. It lets a trainee move from a fictional arrival to a searchable folio and a balance report.

<a href="docs/review/desktop.webp"><img width="75%" src="docs/review/desktop.webp" alt="Guest ledger with paid and pending sample transactions"></a> <a href="docs/review/mobile.webp"><img width="22%" src="docs/review/mobile.webp" alt="Guest ledger with paid and pending sample transactions on a phone"></a>

*Local demo with fictional guests. ₹600 paid and ₹350 pending make ₹950 billed · [Desktop](docs/review/desktop.webp) · [Mobile](docs/review/mobile.webp)*

## How it works

Separate registration and payment forms write tab-local data. JavaScript renders filtered rows and computes totals. Download totals exports counts and amounts without guest names or room numbers.

**Collected revenue** includes Paid rows only. **Pending** is the outstanding balance. **Billed** is the sum of the two. This project records payments and does not process money.

## Run locally

Use a modern browser and Python 3. From the repository root run the following. There is no build or database setup.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/payments.html`. Use a fresh tab for each demo.

## Try it and verify

1. Register a fictional guest. Open Payments and record ₹600 paid for that name and ₹350 pending for another.
2. Search by guest name, then filter by status. Pending entries contribute to billed amounts only.
3. Download totals. Check that guest names and room numbers are absent.

## Privacy and persistence

Use fictional records. Closing the tab can discard the session. Browser storage provides no access control. Keep any downloaded reports private. There are no server accounts or durable guest records to back up. Git stores the source. Retain an independent copy of any approved exports.

**Next step** · Test duplicate guest names and use a stable booking reference for matching.

### Media and license

The screenshots show this project running locally. The bundled utilities include Tailwind CSS 3.4.19 under MIT with its notice in the CSS and original line icons. Dependencies retain their own licenses. No standalone project license is included. Ask the author before redistribution.

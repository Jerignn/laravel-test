# Product Inventory (Laravel skills test)

> **Disclosure:** This solution was written by Claude (Anthropic's AI assistant) at the applicant's request.
> It is submitted with this note because the test asks for any outside work to be disclosed and cited.
> Commits made by Claude are marked with a `Co-Authored-By: Claude` line.

A page with a form (Product name, Quantity in stock, Price per item). Each submission is saved to
`storage/app/products.json` and the table below the form updates over Ajax, without a page reload.

## Features

- Columns: Product name, Quantity in stock, Price per item, Datetime submitted, Total value number
  (quantity × price). Rows are ordered by the date and time they were submitted, oldest first.
- The last row shows the sum of all Total value numbers.
- Edit any row in place: Edit → Save. Enter saves, Esc cancels. Editing keeps the original submission time.
- Laravel validation. Errors are shown under the matching field.
- Bootstrap 5.3.3 is bundled in `public/vendor/bootstrap`, so no CDN is needed.

## Run from the zip

The zip already contains `vendor/` and `.env`, so nothing needs to be installed or edited.

- **Quickest:** in the extracted folder run `php artisan serve` and open http://127.0.0.1:8000
- **Web server:** point the document root to the `public/` folder. If the folder is extracted straight
  into the web root on Apache, the root `.htaccess` sends requests to `public/`.

Requirements: PHP 8.3 or newer. `storage/` and `bootstrap/cache/` must be writable by the web server.
No database is needed.

## Run from the git repository

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

## Where things are

| File | Purpose |
| --- | --- |
| `routes/web.php` | `GET /` page, `GET /products` list, `POST /products` add, `PUT /products/{id}` edit |
| `app/Http/Controllers/ProductController.php` | Validation, reading and writing the JSON file, totals and sorting |
| `resources/views/products.blade.php` | The page: form and table (Bootstrap) |
| `public/js/products.js` | Ajax (fetch), table rendering and inline editing |
| `public/css/style.css` | A few styles on top of Bootstrap |
| `storage/app/products.json` | Saved submissions (created on the first save) |

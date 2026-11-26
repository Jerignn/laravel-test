<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Product Inventory</title>
    <link rel="stylesheet" href="{{ asset('vendor/bootstrap/bootstrap.min.css') }}">
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body class="bg-body-tertiary">
<main class="container py-4 py-md-5" id="app" data-products-url="{{ url('/products') }}">
    <h1 class="h3 mb-4">Product Inventory</h1>

    <section class="card shadow-sm mb-4" aria-labelledby="form-title">
        <div class="card-body">
            <h2 id="form-title" class="h5 card-title mb-3">Add a product</h2>
            <form id="product-form" class="row g-3 align-items-start" novalidate>
                <div class="col-md-5">
                    <label for="name" class="form-label">Product name</label>
                    <input type="text" class="form-control" id="name" name="name" maxlength="100" autocomplete="off" required>
                    <div class="invalid-feedback"></div>
                </div>
                <div class="col-sm-6 col-md-3">
                    <label for="quantity" class="form-label">Quantity in stock</label>
                    <input type="text" class="form-control" id="quantity" name="quantity" inputmode="numeric" autocomplete="off" required>
                    <div class="invalid-feedback"></div>
                </div>
                <div class="col-sm-6 col-md-2">
                    <label for="price" class="form-label">Price per item</label>
                    <input type="text" class="form-control" id="price" name="price" inputmode="decimal" autocomplete="off" required>
                    <div class="invalid-feedback"></div>
                </div>
                <div class="col-md-2 form-actions">
                    <button type="submit" id="submit-button" class="btn btn-primary w-100">Submit</button>
                </div>
            </form>
        </div>
    </section>

    <div id="message" class="alert d-none" role="status" aria-live="polite"></div>

    <section class="card shadow-sm" aria-labelledby="table-title">
        <div class="card-body">
            <h2 id="table-title" class="h5 card-title mb-3">Submitted products</h2>
            <div class="table-responsive">
                <table class="table table-hover align-middle mb-0 products-table">
                    <thead class="table-light">
                    <tr>
                        <th scope="col">Product name</th>
                        <th scope="col" class="text-end">Quantity in stock</th>
                        <th scope="col" class="text-end">Price per item</th>
                        <th scope="col">Datetime submitted</th>
                        <th scope="col" class="text-end">Total value number</th>
                        <th scope="col" class="text-end"><span class="visually-hidden">Actions</span></th>
                    </tr>
                    </thead>
                    <tbody id="product-rows">
                    <tr>
                        <td colspan="6" class="text-center text-body-secondary py-4">Loading…</td>
                    </tr>
                    </tbody>
                    <tfoot>
                    <tr class="table-group-divider">
                        <th scope="row" colspan="4" class="text-end">Sum total</th>
                        <td id="sum-total" class="text-end fw-bold">0.00</td>
                        <td></td>
                    </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    </section>
</main>

<script src="{{ asset('js/products.js') }}"></script>
</body>
</html>

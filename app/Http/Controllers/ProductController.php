<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index()
    {
        return view('products');
    }

    public function list()
    {
        return response()->json($this->buildResponse($this->loadProducts()));
    }

    public function store(Request $request)
    {
        $data = $this->validateProduct($request);

        $products = $this->loadProducts();

        $products[] = [
            'id' => (string) Str::uuid(),
            'name' => $data['name'],
            'quantity' => (int) $data['quantity'],
            'price' => round((float) $data['price'], 2),
            'submitted_at' => now()->toIso8601String(),
        ];

        $this->saveProducts($products);

        return response()->json($this->buildResponse($products), 201);
    }

    public function update(Request $request, string $id)
    {
        $data = $this->validateProduct($request);

        $products = $this->loadProducts();
        $index = collect($products)->search(fn ($product) => $product['id'] === $id);

        if ($index === false) {
            return response()->json(['message' => 'Product not found. Please reload the page.'], 404);
        }

        $products[$index]['name'] = $data['name'];
        $products[$index]['quantity'] = (int) $data['quantity'];
        $products[$index]['price'] = round((float) $data['price'], 2);

        $this->saveProducts($products);

        return response()->json($this->buildResponse($products));
    }

    private function validateProduct(Request $request): array
    {
        return $request->validate(
            [
                'name' => ['required', 'string', 'max:100'],
                'quantity' => ['required', 'integer', 'min:0', 'max:999999999'],
                'price' => ['required', 'numeric', 'decimal:0,2', 'min:0', 'max:999999999'],
            ],
            [],
            [
                'name' => 'product name',
                'quantity' => 'quantity in stock',
                'price' => 'price per item',
            ]
        );
    }

    private function filePath(): string
    {
        return storage_path('app/products.json');
    }

    private function loadProducts(): array
    {
        if (! File::exists($this->filePath())) {
            return [];
        }

        $products = json_decode(File::get($this->filePath()), true);

        return is_array($products) ? $products : [];
    }

    private function saveProducts(array $products): void
    {
        $json = json_encode(array_values($products), JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

        File::put($this->filePath(), $json, true);
    }

    private function buildResponse(array $products): array
    {
        $rows = collect($products)
            ->sortBy(fn ($product) => strtotime($product['submitted_at']))
            ->map(function ($product) {
                $product['total_value'] = round($product['quantity'] * $product['price'], 2);

                return $product;
            })
            ->values();

        return [
            'products' => $rows,
            'sum_total' => round($rows->sum('total_value'), 2),
        ];
    }
}

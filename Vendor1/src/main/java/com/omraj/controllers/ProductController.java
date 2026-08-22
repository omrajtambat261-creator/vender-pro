package com.omraj.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.omraj.entities.Product;
import com.omraj.services.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin("*")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // CREATE PRODUCT / PROJECT
    @PostMapping
    public ResponseEntity<Product> addProduct(
            @RequestBody Product product,
            @RequestParam Long vendorId,
            @RequestParam Long categoryId) {

        return ResponseEntity.ok(
                productService.addProduct(
                        product,
                        vendorId,
                        categoryId
                )
        );
    }

    // GET PRODUCTS
    // Supports:
    // /api/products
    // /api/products?vendorId=1
    // /api/products?categoryId=3
    // /api/products?vendorId=1&categoryId=3
    @GetMapping
    public ResponseEntity<List<Product>> getProducts(
            @RequestParam(required = false) Long vendorId,
            @RequestParam(required = false) Long categoryId) {

        return ResponseEntity.ok(
                productService.getProducts(
                        vendorId,
                        categoryId
                )
        );
    }

    // PUBLIC PROJECTS
    @GetMapping("/public")
    public ResponseEntity<List<Product>> getPublicProducts() {

        return ResponseEntity.ok(
                productService.getPublicProducts()
        );
    }

    // GET SINGLE PRODUCT
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProduct(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                productService.getProduct(id)
        );
    }

    // GET VENDOR PRODUCTS
    @GetMapping("/vendor/{vendorId}")
    public ResponseEntity<List<Product>> getVendorProducts(
            @PathVariable Long vendorId) {

        return ResponseEntity.ok(
                productService.getVendorProducts(vendorId)
        );
    }

    // GET CATEGORY PRODUCTS
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Product>> getCategoryProducts(
            @PathVariable Long categoryId) {

        return ResponseEntity.ok(
                productService.getCategoryProducts(categoryId)
        );
    }

    // SEARCH
    @GetMapping("/search")
    public ResponseEntity<List<Product>> searchProducts(
            @RequestParam String name) {

        return ResponseEntity.ok(
                productService.searchProducts(name)
        );
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @RequestBody Product product) {

        return ResponseEntity.ok(
                productService.updateProduct(id, product)
        );
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProduct(
            @PathVariable Long id) {

        productService.deleteProduct(id);

        return ResponseEntity.ok(
                "Project deleted successfully"
        );
    }
}
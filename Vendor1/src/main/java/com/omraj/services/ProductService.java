package com.omraj.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.omraj.entities.Category;
import com.omraj.entities.Product;
import com.omraj.entities.Vendor;
import com.omraj.repositories.CategoryRepository;
import com.omraj.repositories.ProductRepository;
import com.omraj.repositories.VendorRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final VendorRepository vendorRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(
            ProductRepository productRepository,
            VendorRepository vendorRepository,
            CategoryRepository categoryRepository) {

        this.productRepository = productRepository;
        this.vendorRepository = vendorRepository;
        this.categoryRepository = categoryRepository;
    }

    public Product addProduct(
            Product product,
            Long vendorId,
            Long categoryId) {

        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() ->
                        new RuntimeException("Vendor not found: " + vendorId));

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new RuntimeException("Category not found: " + categoryId));

        product.setVendor(vendor);
        product.setCategory(category);

        return productRepository.save(product);
    }

    public List<Product> getProducts(
            Long vendorId,
            Long categoryId) {

        if (vendorId != null && categoryId != null) {

            return productRepository
                    .findByVendorIdAndCategoryId(vendorId, categoryId);

        } else if (vendorId != null) {

            return productRepository
                    .findByVendorId(vendorId);

        } else if (categoryId != null) {

            return productRepository
                    .findByCategoryId(categoryId);

        } else {

            return productRepository.findAll();
        }
    }

    public List<Product> getPublicProducts() {

        return productRepository.findByAvailableTrue();
    }

    public Product getProduct(Long id) {

        return productRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Product not found: " + id));
    }

    public List<Product> getVendorProducts(Long vendorId) {

        return productRepository.findByVendorId(vendorId);
    }

    public List<Product> getCategoryProducts(Long categoryId) {

        return productRepository.findByCategoryId(categoryId);
    }

    public List<Product> searchProducts(String name) {

        return productRepository
                .findByNameContainingIgnoreCase(name);
    }

    public Product updateProduct(
            Long id,
            Product product) {

        Product existing = getProduct(id);

        existing.setName(product.getName());
        existing.setDescription(product.getDescription());
        existing.setTechnologies(product.getTechnologies());
        existing.setProjectType(product.getProjectType());
        existing.setDuration(product.getDuration());
        existing.setStatus(product.getStatus());
        existing.setLiveUrl(product.getLiveUrl());
        existing.setGithubUrl(product.getGithubUrl());
        existing.setImageUrl(product.getImageUrl());
        existing.setAvailable(product.isAvailable());

        return productRepository.save(existing);
    }

    public void deleteProduct(Long id) {

        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Product not found: " + id);
        }

        productRepository.deleteById(id);
    }
}
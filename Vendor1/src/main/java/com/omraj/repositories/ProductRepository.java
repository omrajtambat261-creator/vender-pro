package com.omraj.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.omraj.entities.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByVendorId(Long vendorId);

    List<Product> findByCategoryId(Long categoryId);

    List<Product> findByVendorIdAndCategoryId(
            Long vendorId,
            Long categoryId
    );

    List<Product> findByAvailableTrue();

    List<Product> findByNameContainingIgnoreCase(String name);
}
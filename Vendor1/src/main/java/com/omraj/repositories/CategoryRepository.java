package com.omraj.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.omraj.entities.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {

}
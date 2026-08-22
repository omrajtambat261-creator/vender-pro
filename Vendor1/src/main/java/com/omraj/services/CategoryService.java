package com.omraj.services;

import java.util.List;


import org.springframework.stereotype.Service;

import com.omraj.entities.Category;
import com.omraj.repositories.CategoryRepository;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public Category addCategory(Category category) {
    	return categoryRepository.save(category);
    }
    
  public List<Category> getAllCategories() {
  return categoryRepository.findAll();
}

    public Category getCategory(Long id) {
    	return categoryRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Category not found"));
    }

    public Category updateCategory(
            Long id,
            Category category) {

        Category existing = getCategory(id);

        existing.setName(category.getName());
        existing.setDescription(category.getDescription());

        return categoryRepository.save(existing);
    }

    public void deleteCategory(Long id) {
        categoryRepository.deleteById(id);
    }
}
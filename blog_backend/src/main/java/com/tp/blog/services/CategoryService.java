package com.tp.blog.services;

import com.tp.blog.dto.CategoryDTO;
import com.tp.blog.entities.Category;
import com.tp.blog.repositories.CategoryRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    // Lister toutes les catégories
    public List<CategoryDTO> getAllCategories() {
        return categoryRepository.findAll().stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Récupérer une catégorie par ID
    public CategoryDTO getCategoryById(Long id) {
        return categoryRepository.findById(id)
                .map(this::convertToDTO)
                .orElse(null);
    }

    // Créer une catégorie
    public Category createCategory(Category category) {
        category.setCreatedAt(LocalDateTime.now());
        category.setUpdatedAt(LocalDateTime.now());
        return categoryRepository.save(category);
    }

    // Mettre à jour une catégorie
    public Category updateCategory(Long id, Category categoryDetails) {
        return categoryRepository.findById(id).map(category -> {
            category.setName(categoryDetails.getName());
            category.setUpdatedAt(LocalDateTime.now());
            return categoryRepository.save(category);
        }).orElse(null);
    }

    // Supprimer une catégorie
    public void deleteCategory(Long id) {
        categoryRepository.findById(id).ifPresent(categoryRepository::delete);
    }

    // Conversion Category → CategoryDTO
    private CategoryDTO convertToDTO(Category category) {
        CategoryDTO dto = new CategoryDTO();
        dto.setId(category.getId());
        dto.setName(category.getName());
        dto.setUpdatedAt(category.getUpdatedAt());
        dto.setAuthorName(category.getUser() != null ?
                category.getUser().getFirstname() + " " + category.getUser().getLastname() : "Unknown");
        return dto;
    }
}

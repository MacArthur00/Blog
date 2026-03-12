package com.tp.blog.services;

import com.tp.blog.dto.TagDTO;
import com.tp.blog.entities.Tag;
import com.tp.blog.repositories.TagRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TagService {

    private final TagRepository tagRepository;

    public TagService(TagRepository tagRepository) {
        this.tagRepository = tagRepository;
    }

    // Lister tous les tags
    public List<TagDTO> getAllTags() {
        return tagRepository.findAll().stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Récupérer un tag par ID
    public TagDTO getTagById(Long id) {
        return tagRepository.findById(id)
                .map(this::convertToDTO)
                .orElse(null);
    }

    // Créer un tag
    public Tag createTag(Tag tag) {
        tag.setCreatedAt(LocalDateTime.now());
        tag.setUpdatedAt(LocalDateTime.now());
        return tagRepository.save(tag);
    }

    // Mettre à jour un tag
    public Tag updateTag(Long id, Tag tagDetails) {
        return tagRepository.findById(id).map(tag -> {
            tag.setName(tagDetails.getName());
            tag.setUpdatedAt(LocalDateTime.now());
            return tagRepository.save(tag);
        }).orElse(null);
    }

    // Supprimer un tag
    public void deleteTag(Long id) {
        tagRepository.findById(id).ifPresent(tagRepository::delete);
    }

    // Conversion Tag → TagDTO
    private TagDTO convertToDTO(Tag tag) {
        TagDTO dto = new TagDTO();
        dto.setId(tag.getId());
        dto.setName(tag.getName());
        dto.setUpdatedAt(tag.getUpdatedAt());
        dto.setAuthorName(tag.getUser() != null ?
                tag.getUser().getFirstname() + " " + tag.getUser().getLastname() : "Unknown");
        return dto;
    }
}

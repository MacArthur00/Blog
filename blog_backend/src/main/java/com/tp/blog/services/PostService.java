package com.tp.blog.services;

import com.tp.blog.dto.PostDTO;
import com.tp.blog.entities.Post;
import com.tp.blog.entities.Tag;
import com.tp.blog.repositories.PostRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PostService {

    private final PostRepository postRepository;

    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    // Lister tous les posts
    public List<PostDTO> getAllPosts() {
        return postRepository.findAllWithUser().stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Récupérer un post par ID
    public PostDTO getPostById(Long id) {
        return postRepository.findByIdWithUser(id)
                .map(this::convertToDTO)
                .orElse(null);
    }

    // Créer un post
    public Post createPost(Post post) {
        post.setCreatedAt(LocalDateTime.now());
        post.setUpdatedAt(LocalDateTime.now());
        return postRepository.save(post);
    }

    // Mettre à jour un post
    public Post updatePost(Long id, Post postDetails) {
        return postRepository.findById(id).map(post -> {
            post.setTitle(postDetails.getTitle());
            post.setSlug(postDetails.getSlug());
            post.setContent(postDetails.getContent());
            post.setCategory(postDetails.getCategory());
            post.setTags(postDetails.getTags());
            post.setUpdatedAt(LocalDateTime.now());
            return postRepository.save(post);
        }).orElse(null);
    }

    // Supprimer un post
    public void deletePost(Long id) {
        postRepository.findById(id).ifPresent(postRepository::delete);
    }

    // Conversion Post → PostDTO
    private PostDTO convertToDTO(Post post) {
        PostDTO dto = new PostDTO();
        dto.setId(post.getId());
        dto.setTitle(post.getTitle());
        dto.setSlug(post.getSlug());
        dto.setContent(post.getContent());
        dto.setAuthorName(post.getUser() != null ?
                post.getUser().getFirstname() + " " + post.getUser().getLastname() : "Unknown");
        dto.setCategoryName(post.getCategory() != null ? post.getCategory().getName() : "Unknown");
        dto.setTags(post.getTags() != null
                ? post.getTags().stream().map(Tag::getName).toList()
                : List.of());
        dto.setUpdatedAt(post.getUpdatedAt());
        return dto;
    }
}

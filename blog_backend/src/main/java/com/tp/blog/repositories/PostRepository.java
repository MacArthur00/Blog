package com.tp.blog.repositories;

import com.tp.blog.entities.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param; // ✅ Param et non PathVariable
import java.util.List;
import java.util.Optional;

public interface PostRepository extends JpaRepository<Post, Long> {

    @Query("SELECT p FROM Post p LEFT JOIN FETCH p.user LEFT JOIN FETCH p.tags LEFT JOIN FETCH p.category")
    List<Post> findAllWithUser();

    @Query("SELECT p FROM Post p LEFT JOIN FETCH p.user LEFT JOIN FETCH p.tags LEFT JOIN FETCH p.category WHERE p.id = :id")
    Optional<Post> findByIdWithUser(@Param("id") Long id); // ✅ @Param et non @PathVariable
}
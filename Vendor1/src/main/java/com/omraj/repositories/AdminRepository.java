package com.omraj.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.omraj.entities.Admin;

public interface AdminRepository extends JpaRepository<Admin, Long> {

    Optional<Admin> findByEmail(String email);
}
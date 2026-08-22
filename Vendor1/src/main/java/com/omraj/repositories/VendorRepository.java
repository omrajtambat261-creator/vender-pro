package com.omraj.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.omraj.entities.Vendor;

public interface VendorRepository extends JpaRepository<Vendor, Long> {

    Optional<Vendor> findByEmail(String email);

    List<Vendor> findByStatus(String status);

    List<Vendor> findByApproved(boolean approved);

    List<Vendor> findByCityIgnoreCase(String city);
}
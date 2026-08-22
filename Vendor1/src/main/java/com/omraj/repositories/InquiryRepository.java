package com.omraj.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.omraj.entities.Inquiry;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {

    List<Inquiry> findByVendorId(Long vendorId);

    List<Inquiry> findByCustomerId(Long customerId);

    List<Inquiry> findByStatus(String status);
}
package com.omraj.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.omraj.entities.Inquiry;
import com.omraj.services.InquiryService;

@RestController
@RequestMapping("/api/inquiries")
@CrossOrigin("*")
public class InquiryController {

    private final InquiryService inquiryService;

    public InquiryController(InquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    @PostMapping
    public ResponseEntity<Inquiry> createInquiry(
            @RequestBody Inquiry inquiry,
            @RequestParam Long customerId,
            @RequestParam Long vendorId) {

        return ResponseEntity.ok(
                inquiryService.createInquiry(
                        inquiry,
                        customerId,
                        vendorId
                )
        );
    }

    @GetMapping
    public ResponseEntity<List<Inquiry>> getAllInquiries() {

        return ResponseEntity.ok(
                inquiryService.getAllInquiries()
        );
    }

    @GetMapping("/vendor/{vendorId}")
    public ResponseEntity<List<Inquiry>> getVendorInquiries(
            @PathVariable Long vendorId) {

        return ResponseEntity.ok(
                inquiryService.getVendorInquiries(vendorId)
        );
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<Inquiry>> getCustomerInquiries(
            @PathVariable Long customerId) {

        return ResponseEntity.ok(
                inquiryService.getCustomerInquiries(customerId)
        );
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Inquiry> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return ResponseEntity.ok(
                inquiryService.updateStatus(id, status)
        );
    }
}
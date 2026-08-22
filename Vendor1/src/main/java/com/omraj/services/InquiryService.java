package com.omraj.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.omraj.entities.Customer;
import com.omraj.entities.Inquiry;
import com.omraj.entities.Vendor;
import com.omraj.repositories.CustomerRepository;
import com.omraj.repositories.InquiryRepository;
import com.omraj.repositories.VendorRepository;

@Service
public class InquiryService {

    private final InquiryRepository inquiryRepository;
    private final CustomerRepository customerRepository;
    private final VendorRepository vendorRepository;

    public InquiryService(
            InquiryRepository inquiryRepository,
            CustomerRepository customerRepository,
            VendorRepository vendorRepository) {

        this.inquiryRepository = inquiryRepository;
        this.customerRepository = customerRepository;
        this.vendorRepository = vendorRepository;
    }

    public Inquiry createInquiry(
            Inquiry inquiry,
            Long customerId,
            Long vendorId) {

        Customer customer = customerRepository
                .findById(customerId)
                .orElseThrow(() ->
                        new RuntimeException("Customer not found"));

        Vendor vendor = vendorRepository
                .findById(vendorId)
                .orElseThrow(() ->
                        new RuntimeException("Vendor not found"));

        inquiry.setCustomer(customer);
        inquiry.setVendor(vendor);
        inquiry.setStatus("PENDING");

        return inquiryRepository.save(inquiry);
    }

    public List<Inquiry> getAllInquiries() {
        return inquiryRepository.findAll();
    }

    public List<Inquiry> getVendorInquiries(Long vendorId) {
        return inquiryRepository.findByVendorId(vendorId);
    }

    public List<Inquiry> getCustomerInquiries(Long customerId) {
        return inquiryRepository.findByCustomerId(customerId);
    }

    public Inquiry updateStatus(
            Long id,
            String status) {

        Inquiry inquiry = inquiryRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Inquiry not found"));

        inquiry.setStatus(status);

        return inquiryRepository.save(inquiry);
    }
}
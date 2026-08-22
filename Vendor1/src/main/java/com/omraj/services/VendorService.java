package com.omraj.services;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.omraj.entities.Vendor;
import com.omraj.repositories.VendorRepository;

@Service
public class VendorService {

    private final VendorRepository vendorRepository;
    private final PasswordEncoder passwordEncoder;

    public VendorService(VendorRepository vendorRepository, PasswordEncoder passwordEncoder) {
        this.vendorRepository = vendorRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Vendor registerVendor(Vendor vendor) {

        vendor.setApproved(false);
        vendor.setStatus("PENDING");
        if (vendor.getPassword() != null && !vendor.getPassword().isBlank()) {
            vendor.setPassword(passwordEncoder.encode(vendor.getPassword()));
        }

        return vendorRepository.save(vendor);
    }

    public List<Vendor> getAllVendors() {
        return vendorRepository.findAll();
    }

    public Vendor getVendorById(Long id) {
        return vendorRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Vendor not found"));
    }

    public Vendor updateVendor(Long id, Vendor vendor) {

        Vendor existing = getVendorById(id);

        existing.setCompanyName(vendor.getCompanyName());
        existing.setOwnerName(vendor.getOwnerName());
        existing.setPhone(vendor.getPhone());
        existing.setAddress(vendor.getAddress());
        existing.setCity(vendor.getCity());
        existing.setState(vendor.getState());
        existing.setPincode(vendor.getPincode());
        existing.setBusinessType(vendor.getBusinessType());
        existing.setDescription(vendor.getDescription());
        existing.setWebsite(vendor.getWebsite());

        return vendorRepository.save(existing);
    }

    public void deleteVendor(Long id) {
        vendorRepository.deleteById(id);
    }

    public Vendor approveVendor(Long id) {

        Vendor vendor = getVendorById(id);

        vendor.setApproved(true);
        vendor.setStatus("APPROVED");

        return vendorRepository.save(vendor);
    }

    public Vendor rejectVendor(Long id) {

        Vendor vendor = getVendorById(id);

        vendor.setApproved(false);
        vendor.setStatus("REJECTED");

        return vendorRepository.save(vendor);
    }

    public List<Vendor> getApprovedVendors() {
        return vendorRepository.findByApproved(true);
    }

    public List<Vendor> getPendingVendors() {
        return vendorRepository.findByStatus("PENDING");
    }

    public List<Vendor> searchByCity(String city) {
        return vendorRepository.findByCityIgnoreCase(city);
    }
}
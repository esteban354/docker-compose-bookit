package com.backendapp.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backendapp.backend.model.Service;

@Repository
public interface ServiceRepository extends JpaRepository<Service, Long> {
}

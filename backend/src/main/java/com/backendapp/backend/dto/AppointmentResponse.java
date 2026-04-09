package com.backendapp.backend.dto;

import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

import com.backendapp.backend.model.AppointmentStatus;
import com.backendapp.backend.model.Service;

@Data
public class AppointmentResponse {
    private Long id;
    private String clientName;
    private String clientEmail;
    private LocalDate date;
    private LocalTime time;
    private AppointmentStatus status;
    private Service service;
}

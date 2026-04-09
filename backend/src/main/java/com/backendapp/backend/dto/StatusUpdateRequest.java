package com.backendapp.backend.dto;

import com.backendapp.backend.model.AppointmentStatus;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class StatusUpdateRequest {
    @NotNull
    private AppointmentStatus status;
}

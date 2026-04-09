package com.backendapp.backend;

import com.backendapp.backend.dto.AppointmentRequest;
import com.backendapp.backend.dto.AppointmentResponse;
import com.backendapp.backend.model.Appointment;
import com.backendapp.backend.model.AppointmentStatus;
import com.backendapp.backend.model.Service;
import com.backendapp.backend.repository.AppointmentRepository;
import com.backendapp.backend.repository.ServiceRepository;

import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.stream.Collectors;

@org.springframework.stereotype.Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    public List<AppointmentResponse> getAllAppointments(String status) {
        List<Appointment> appointments;
        if (status != null && !status.isEmpty()) {
            appointments = appointmentRepository.findByStatus(AppointmentStatus.valueOf(status.toUpperCase()));
        } else {
            appointments = appointmentRepository.findAll();
        }
        return appointments.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public AppointmentResponse createAppointment(AppointmentRequest request) {
        Service service = serviceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new IllegalArgumentException("Servicio no válido"));

        Appointment appointment = new Appointment();
        appointment.setClientName(request.getClientName());
        appointment.setClientEmail(request.getClientEmail());
        appointment.setDate(request.getDate());
        appointment.setTime(request.getTime());
        appointment.setService(service);
        appointment.setStatus(AppointmentStatus.PENDING); // Rule: initially always pending

        Appointment saved = appointmentRepository.save(appointment);
        return mapToResponse(saved);
    }

    public AppointmentResponse updateStatus(Long id, AppointmentStatus newStatus) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Cita no encontrada"));

        AppointmentStatus currentStatus = appointment.getStatus();

        if (currentStatus == AppointmentStatus.CANCELLED && newStatus == AppointmentStatus.DONE) {
            throw new IllegalStateException("Una cita con estado CANCELLED no puede cambiar a DONE");
        }

        if (currentStatus == AppointmentStatus.DONE && newStatus == AppointmentStatus.CANCELLED) {
            throw new IllegalStateException("Una cita con estado DONE no puede cambiar a CANCELLED");
        }

        appointment.setStatus(newStatus);
        Appointment saved = appointmentRepository.save(appointment);
        return mapToResponse(saved);
    }

    public void deleteAppointment(Long id) {
        appointmentRepository.deleteById(id);
    }

    private AppointmentResponse mapToResponse(Appointment appt) {
        AppointmentResponse resp = new AppointmentResponse();
        resp.setId(appt.getId());
        resp.setClientName(appt.getClientName());
        resp.setClientEmail(appt.getClientEmail());
        resp.setDate(appt.getDate());
        resp.setTime(appt.getTime());
        resp.setStatus(appt.getStatus());
        resp.setService(appt.getService());
        return resp;
    }
}

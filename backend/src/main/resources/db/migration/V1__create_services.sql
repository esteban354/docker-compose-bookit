CREATE TABLE services (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    duration_minutes INT NOT NULL
);

INSERT INTO services (name, description, duration_minutes) VALUES
('Corte de cabello', 'Corte básico o estilo libre', 30),
('Asesoría académica', 'Aclaración de dudas para estudiantes', 60),
('Consulta técnica', 'Revisión de problemas de software/hardware', 45),
('Tutoría', 'Clases particulares de refuerzo', 60);

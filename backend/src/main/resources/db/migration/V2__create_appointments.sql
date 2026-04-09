CREATE TABLE appointments (
    id BIGSERIAL PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    client_email VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    service_id BIGINT NOT NULL,
    CONSTRAINT fk_service
        FOREIGN KEY(service_id)
        REFERENCES services(id)
);

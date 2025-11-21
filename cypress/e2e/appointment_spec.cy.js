describe('Hasta Randevu Alma Senaryosu', () => {
    it('Doktorlari listeler, randevu alir ve detayi goruntuler', () => {
        // 1. Doktorlari listele
        cy.request('GET', '/api/doctors/available').then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.length.greaterThan(0);
            const doctor = response.body[0];
            const doctorId = doctor.id;

            // 2. Randevu olustur
            cy.request('POST', '/api/appointments', {
                doctor_id: doctorId,
                patient_id: 1, // Assuming patient with ID 1 exists from seeds
                appointment_time: '2025-11-25T10:00:00Z'
            }).then((createResponse) => {
                expect(createResponse.status).to.eq(201);
                const appointmentId = createResponse.body.id;

                // 3. Randevu detayini goruntule
                cy.request('GET', `/api/appointments/${appointmentId}`).then((showResponse) => {
                    expect(showResponse.status).to.eq(200);
                    expect(showResponse.body.id).to.eq(appointmentId);
                });
            });
        });
    });
});

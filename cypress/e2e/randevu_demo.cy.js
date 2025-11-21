describe('Hastane Randevu Sistemi - Full Demo', () => {

    it('API ve Frontend Entegrasyon Testi', () => {

        // --- BÖLÜM 1: API TESTLERİ ---
        cy.log('🔧 API Testleri Başlıyor...')
        cy.wait(2000)

        // 1. Doktor listesi API
        cy.log('📋 API: Doktor listesi kontrol ediliyor...')
        cy.request('GET', '/api/doctors/available').then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.length.greaterThan(0)
            cy.log(`✅ API: ${response.body.length} doktor bulundu`)
        })
        cy.wait(3000)

        // 2. Randevu oluşturma API
        cy.log('📅 API: Test randevusu oluşturuluyor...')
        cy.request('POST', '/api/appointments', {
            doctor_id: 1,
            patient_id: 1,
            appointment_time: '2025-12-01T09:00:00Z'
        }).then((response) => {
            expect(response.status).to.eq(201)
            cy.log('✅ API: Randevu başarıyla oluşturuldu')
        })
        cy.wait(3000)


        // --- BÖLÜM 2: FRONTEND TESTLERİ ---
        cy.log('🌐 Frontend Testleri Başlıyor...')
        cy.wait(2000)

        // 1. Sayfayı ziyaret et
        cy.visit('http://localhost:3000')
        cy.log('🏠 Ana sayfa yüklendi')
        cy.wait(4000)

        // 2. Doktor kartlarını kontrol et
        cy.get('.card').should('have.length.at.least', 1)
        cy.log('✅ Doktor kartları görüntülendi')
        cy.wait(4000)

        // 3. Bir doktora tıkla (Forma git)
        cy.log('👨‍⚕️ Bir doktora tıklanıyor...')
        cy.get('.card').first().click()
        cy.wait(3000)

        // 4. Tarih seç
        cy.log('📅 Tarih seçiliyor...')
        // Tarih inputuna ileri bir tarih gir
        cy.get('#appointment-date').type('2025-12-25T14:30')
        cy.wait(3000)

        // 5. Randevu Al butonuna tıkla
        cy.log('🖱️ "Randevu Oluştur" butonuna tıklanıyor...')
        cy.get('button[type="submit"]').click()
        cy.wait(4000)

        // 6. Başarı mesajını kontrol et
        cy.get('#message.success').should('be.visible').and('contain', 'Randevu başarıyla oluşturuldu')
        cy.log('✅ Başarı mesajı görüldü')
        cy.wait(3000)

        // 7. Randevu listesini kontrol et
        cy.log('📋 Randevu listesi kontrol ediliyor...')
        cy.get('#appointment-table tbody tr').should('have.length.at.least', 1)
        cy.log('✅ Randevu tabloya eklendi')
        cy.wait(3000)

        cy.log('✅✅ TÜM TESTLER BAŞARIYLA TAMAMLANDI! ✅✅')
        cy.wait(2000)
    })
})

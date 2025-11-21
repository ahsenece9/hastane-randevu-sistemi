Feature: Hasta Randevu Alma

  Scenario: Hasta basariyla randevu alir
    Given Sistem acik ve API calisiyor
    When Hasta doktor listesini goruntuler ve musait doktor secer
    Then Randevu basariyla olusturulur

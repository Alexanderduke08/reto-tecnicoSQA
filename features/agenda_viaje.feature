Feature: Agendamiento de viaje espacial
  Como usuario de Space & Beyond
  Quiero agendar un viaje espacial
  Para poder viajar a mi destino deseado

  Background:
    Given el usuario está en la página de reservas

  Scenario Outline: Agendar un viaje espacial exitosamente
    When el usuario busca un viaje desde "<origen>" hasta "<destino>" con fecha de salida "<fecha_salida>" y regreso "<fecha_regreso>" para <adultos> adultos y <ninos> niños
    And el usuario selecciona el destino "<destino_seleccionado>"
    And el usuario completa el formulario con nombre "<nombre>", email "<email>", SSN "<ssn>", teléfono "<telefono>" y código promocional "<codigo_promo>"
    Then el usuario debería ver el mensaje de confirmación "Destination Booked"

    Examples:
      | origen | destino | fecha_salida | fecha_regreso | adultos | ninos | destino_seleccionado | nombre        | email                  | ssn         | telefono     | codigo_promo |
      | Earth  | Mars    | 2025-06-15   | 2025-06-30    | 2       | 1     | Mars Explorer        | Juan Pérez    | juan.perez@email.com   | 123-45-6789 | +17871234567 | PROMO2025    |
      | Moon   | Venus   | 2025-07-01   | 2025-07-15    | 1       | 0     | Venus Adventure      | María García  | maria.garcia@email.com | 987-65-4321 | +17879876543 | SUMMER50     |

  Scenario: Validar formato de teléfono incorrecto
    When el usuario busca un viaje desde "Earth" hasta "Mars" con fecha de salida "2025-06-15" y regreso "2025-06-30" para 1 adultos y 0 niños
    And el usuario selecciona el destino "Mars Explorer"
    And el usuario completa el formulario con nombre "Test User", email "test@email.com", SSN "111-22-3333", teléfono "1234567890" y código promocional "NONE"
    Then el usuario debería ver un mensaje de error indicando teléfono inválido

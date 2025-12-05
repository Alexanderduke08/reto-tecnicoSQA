Feature: Space Trip Booking
  As a user
  I want to book a space trip
  So that I can travel to a destination

  Scenario: Successful booking of a space trip
    Given I am on the home page
    When I search for a trip with the following details:
      | origin | destination | departing | returning | adults | children |
      | Earth  | Mars        | today     | tomorrow  | 2      | 1        |
    And I load more destinations if available
    And I filter by price range
    And I select a destination
    And I complete the passenger form with:
      | name     | email              | ssn         | phone        | promo_code |
      | John Doe | john.doe@email.com | 123-45-6789 | +17871234567 | PROMO123   |
    And I accept the terms and conditions
    And I pay for the booking
    Then I should see the confirmation message "Destination Booked"

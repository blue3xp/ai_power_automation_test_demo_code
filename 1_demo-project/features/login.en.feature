@en
Feature: Sign in (English)
  Users can reach their account page with valid credentials and see a clear message when credentials are incorrect.

  Scenario: Valid credentials open the account page
    Given the user opens the sign-in page
    When the user signs in with valid credentials
    Then the user reaches the account page
    And the page shows "My Account"

  Scenario: An incorrect password shows an error and does not navigate
    Given the user opens the sign-in page
    When the user signs in with an incorrect password
    Then the page shows the error "Email or password is incorrect"
    And the user remains on the sign-in page

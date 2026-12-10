Feature: Fasting

  Background:
   Given I open "Activities" page
   When I click "Fasting" tab

  Scenario: Fasting tab should be opened
    Then the active tab should be "Fasting"
    And fasting gauge should have at least 1 svg element
    And fasting gauge should be displayed

  Scenario: It should be possible to end fasting
    Then End Fasting button should have text "end fasting"
    When I click End Fasting button
    Then fasting status should be "Completed"
    And fasting progress should contain "100%"
    And fasting time left should be "Left 00h 00m"
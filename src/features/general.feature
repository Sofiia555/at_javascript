Feature: General

  Background:
   Given I open "Activities" page

  Scenario: Fitness Tracker page should have "Fitness Tracker - Syncfusion Angular Components Showcase App" title
    Then Page title should "be equal to" "Fitness Tracker - Syncfusion Angular Components Showcase App"

  Scenario: Page URL should be correct and the user profile card should be displayed
    Then Page URL should "contain" "fitness-tracker-app"
    And user profile card should display "John Watson"
    And user profile card should display "Weight"

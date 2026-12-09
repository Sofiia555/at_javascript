Feature: Tab navigation

  Background:
   Given I open "Activities" page

  Scenario: Only one tab should be active at a time when switching tabs
    When I click "Fasting" tab
    Then "Fasting" tab should be active
    And "Activities" tab should not be active

    When I click "Diet" tab
    Then "Diet" tab should be active
    And "Fasting" tab should not be active
    And only 1 tab should be active

  Scenario: Activities content should be hidden after switching to the Fasting tab
    Then workouts grid should be displayed

    When I click "Fasting" tab
    Then fasting gauge should be displayed
    And workouts grid should not be displayed
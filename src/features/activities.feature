Feature: Activities
  Background:
    Given I open "Activities" page

  Scenario: Activities tab should be active by default
    Then the active tab should be "Activities"

  Scenario: Activities tab should show the activity chart
    Then activity chart should be displayed

  Scenario: Activities tab should show the workouts grid
    Then workouts grid should be displayed
    And workouts grid should have at least 1 row

  Scenario: It should be possible to select a workout
    When I select workout 1
    Then workout 1 should be selected


  Scenario Outline: Activities tab should show the "<card>" summary card
    Then summary card "<card>" should be displayed
    And summary card "<card>" should contain text "<card>"

    Examples:
      | card       |
      | Heart Rate |
      | Steps      |
      | Calories   |
      | Sleep      |
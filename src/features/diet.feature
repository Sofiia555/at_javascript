Feature: Diet

  Background:
   Given I open "Activities" page

  Scenario: Diet tab should be opened
    When I click "Diet" tab
    Then the active tab should be "Diet"
    And active tab content should be displayed
    And active tab content should have at least 1 svg element
    And diet menu should display text "5 Course Meals"

  Scenario: It should be possible to open and close the Add Snack Menu dialog
    When I click "Diet" tab
    Then Snack card add menu button should have text "add menu"

    When I click add menu button in the Snack card
    Then Add Snack Menu dialog should be displayed
    And Add Snack Menu dialog title should have text "add snack menu"

    When I click "close" button in Add Snack Menu dialog
    Then Add Snack Menu dialog should not be displayed

  Scenario Outline: It should be possible to add "<menu>" to the Snack card
    When I click "Diet" tab
    And I click add menu button in the Snack card
    Then Add Snack Menu dialog should be displayed

    When I select "<menu>" in Add Snack Menu dialog
    Then "<menu>" menu card should be selected in Add Snack Menu dialog

    When I confirm adding the menu in Add Snack Menu dialog
    Then Add Snack Menu dialog should not be displayed
    And Snack card should contain text "<menu>"
    And Snack card should show <kcal> kcal

    Examples:
      | menu     | kcal |
      | Banana   | 105  |
      | Apple    | 95   |
      | Samosa   | 262  |
      | Tea      | 5    |
      | Peas     | 134  |
      | Orange   | 69   |
      | Coffee   | 2    |
      | Biscuits | 37   |
     
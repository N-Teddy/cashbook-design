# Cashbook design: improvements

Tasks for the design mock in `cashbook-design/`. Nothing here has been started.

## Decide first

These are open questions. Each needs an answer before the related work can be designed.

- [ ] **Change password:** decide what happens when the user taps Cancel on "Sign out everywhere".
- [x] **Help section:** decide where it lives. The app has complex flows and concepts that a new user may not understand straight away.
- [x] **Guided tour:** plan a tour of the app that shows the user key things, including where to find the help section (the same way we already show where the sidebar is). Depends on the help section decision.
- [ ] **Account type name:** choose a replacement for "Mobile money". It is too specific; the name should cover money held in electronic accounts or mobile apps. Applies to account creation and account names.

## Onboarding, setup and security

- [x] Remove "Skip" from the last onboarding page.
- [x] Profile setup, device confirmation: change the text to "Touch the fingerprint sensor on this device".

## Home, sidebar and settings

- [ ] Add a Settings page covering accounts, profile management, password change and email change.
- [ ] Add a greeting setting: per profile, choose whether Home greets the profile name, the user's name, or another name of their choice. Allow setting it once for all profiles.
- [x] Remove the Security section from the sidebar. It moves into Settings.

## Across the app

- [x] **Chips:** stop spacing chips equally across the row. Fix it on the People screen, then on every screen with chips.
- [x] **Date fields:** put the icon at the far left of the input.
- [x] **Date picker:** design a custom date component in our style, to replace the browser one.
- [x] **Multi-step creation:** add a stepper, like the one in profile and account setup, to creation flows with several steps (for example shared fund creation).
- [x] **Delete in menus:** where something cannot be deleted, show the Delete option disabled with a short reason, instead of letting the user tap it only to hit an error.
- [ ] **Image gallery:** add a gallery with a larger library of images to choose from when editing a record that needs an image or icon (similar to Google's). Organise it by style, category or type.
- [ ] **Uploads:** add uploads.

## Transaction forms across the app

- [x] Make the "Money source" / "Allocate to" field active only when the user has an active fund.
- [x] Add an arrow next to "Add place", matching "Add collection", on the transaction forms on every page.
- [x] When money leaves the user, show accounts and funds with no money as disabled, with a suitable message.

## Accounts

- [ ] When an account has more than four allocations, make "View all" open a separate screen instead of expanding in place.
- [x] Account creation form: remove the fields for sensitive information.
- [ ] Show the account's income and expenses for the month. Options: on the account card, as a separate component, or on the statement page.

## Funds

- [x] Fix the display of the "total balance" and "allocated" on the  "Large balances" screen card.
- [x] Split between accounts: allow more than two accounts, so the user can add other accounts or change them.
- [x] Add a breakdown of a fund's expenses.

## People

- [ ] History page: improve the design of the area above "All entries".

## Templates

- [x] Make "Pay from" optional.
- [x] Allow tags on a template, and categories too if possible.

## Reports

- [x] "By account": replace the horizontal progress bars with circular ones.

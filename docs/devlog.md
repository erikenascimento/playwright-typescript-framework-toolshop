### DEC 01, 2026
- Documenting some of the decisions regarding the last script [accessibility_keyboard.spec.ts](/tests/ui/unauthenticated/accessibility_keyboard.spec.ts) in the [docs](./docs) directory.

### NOV 30, 2026
- Expanding the script [accessibility_keyboard.spec.ts](/tests/ui/unauthenticated/accessibility_keyboard.spec.ts) now it is more dynamic, with all the hard coded values removed. It's almost the final version, there's still some changes regarding readability and cleanliness

### NOV 26, 2026
- Updating Github Actions [checkout](https://github.com/actions/checkout) and [setup-node](https://github.com/actions/setup-node) to the version 7.
- Reworking the script [accessibility_keyboard.spec.ts](/tests/ui/unauthenticated/accessibility_keyboard.spec.ts) to instead sort the page using the keyboard. Still WIP, a lot of things are too hardcoded for now.

### NOV 24, 2026
Updating documentation to:  
- Provide more clarity to decisions made in this project
- Made the Read.me file more informative and organized

### NOV 23, 2026
- Proper accessibility test [accessibility_home.spec.ts](/tests/ui/unauthenticated/accessibility_home.spec.ts) now actually does what it says it does. Before it was just checking if the number of violations stayed at 5.
- New test: [accessibility_keyboard.spec.ts](/tests/ui/unauthenticated/accessibility_keyboard.spec.ts) asserts if the user can reach the home navbar item using the tab key on the keyboard

### Nov 20, 2026
- Installed axe-core for accessibility testing
- Created ~~[accessibility.spec.ts](/tests/ui/unauthenticated/accessibility_home.spec.ts)~~ as a template accessibility test just checking that no new accessibility violations have been introduced

### Nov 18, 2026
- First Page Object implemented with [home.page.ts](/src/pages/home.page.ts)  
- Patched the CI Github Actions pipeline to at least ignore the problematic auth tests

### Nov 17, 2026
- Architecture improved by configuring projects in [playwright.config.ts](/playwright.config.ts)  
Now api and ui tests are independent and also tests that required and tests that do not require authentication as well.
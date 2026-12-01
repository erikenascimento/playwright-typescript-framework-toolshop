# accessibility_keyboard.md


## `expect.poll`
\<Coming Soon\>

## `await page.getByTestId('product-name').allTextContents()`
`getByTestId('product-name')` is a simple locator that will find an element with that `test-id` on the page, there are multiple of such element on this page so one would need to specify which one, in this case, the script needs them all, that's why it uses the method `allTextContents()`, returning all the text content from all elements with that test-id.  

## `productNames.every(() => )` and `index === 0 || productNames[index - 1].localeCompare(name) >= 0`
\<Coming Soon\>
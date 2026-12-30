# Finding scenarios

Read the routes, forms, buttons, storage and README. List what a person does with the app, then ask what would make
them angry. Start from the top of this table.

| Kind | Meaning | Where to look |
|---|---|---|
| Data loss | Something a person made is gone | Reload right after typing, delete and undo, two tabs, import over newer data, one bad file among good ones |
| Security | One person can hurt another or the page | HTML in names, links with `javascript:`, reading an item of another user by its address |
| Wrong result | The app shows or saves something incorrect | Cents, dates near midnight in another time zone, accents and symbols in search, emoji, empty and very long text |
| Friction | The app is right but gets in the way | Double click, focus after an action, phone width, long words, a filter that hides a new item |

Rules:

* A story is about a person and a result. "A reload right after typing keeps the text", not "the save hook flushes".
* Write the story before reading the code that does it. Code that is already read makes its bugs look normal.
* Use the README and the labels of the app as the promise. When no promise exists and two answers are fair, ask the user.
* Keep the main path too. A list with only bugs does not show what works.
* One story has one reason to fail.
* 10 to 30 scenarios fit a small app. Stop when new stories repeat a rule that is already covered.
* Look at screenshots of each page, also at phone width. Layout bugs are seen, not read.

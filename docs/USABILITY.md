# Usability study

No Gaps keeps the past home addresses and the past jobs and schools that long forms ask for.
I am Suk Jin Mun, and I tested the address pages with three participants who each did three tasks.
Project 3 is the version of No Gaps before the final project.
The final app is the version after the final project.
All sessions ran on Project 3.
The study found nine issues, and the final app changes eight of them.
The study of the Jobs & Schools pages with three participants is the part of Alejandra Aimee Rivas
Montes.

## Address pages by Suk Jin Mun

The address pages are the Addresses page and the address form that adds or edits one address.
The Addresses page keeps every home address of a user with its start month and end month.
The Gap check at the top counts the months of the last 5 years that have an address.
A gap is a run of months with no address.
An overlap is a run of months that two addresses share.
The Gap check shows each gap in a yellow row and each overlap in a red row.
The timeline below the Gap check shows each address as a card with the newest address first.

All participants used one practice account with three made-up addresses in Boston named Park, Lake
and Center.
The account had one gap in November and December 2024 and one overlap in March and April 2023.

### The three tasks

1. Find the months of the last 5 years that have no address and the months that have two addresses.
2. Add the street Hill in Boston as your address for November and December 2024.
3. Change the end month of the address Center from April 2023 to February 2023.

### Results of the three tasks

No participant named all four months of task 1.
All three participants added the address Hill in task 2, but two of them started only after my help.
Two participants corrected the wrong month in task 3.
Participant 2 saved the address Center as a second current address by mistake.

### Issues and changes

I ranked each issue as must, should, could or would.
Must means that the issue stopped a participant or led to a wrong result.
Should means that the issue cost a participant time or that a participant asked for the change.
Could is a smaller point, and would is a change that I do not plan in this project.
Each picture shows Project 3 under Before and the final app under After.

#### 1. The login page did not say what the app is for

This issue has the rank must.
From the login page no participant said clearly what the app is for, and two could not say at all.
Two participants asked for a short explanation at the start of the app.

The login page and the top of the Addresses page now say who needs the app and what it shows.

![The login page of the final app adds two sentences that say who needs the app and what it shows.](final/usability-1-login-sentence.png)

#### 2. After the login the app opened the Jobs & Schools page

This issue has the rank must.
The app opened the Jobs & Schools page after the login, so all three participants started task 1
there.
Two participants found the link Addresses only after I told them where it is.

After the login the app now opens a Start page with one card for each part of the app.
Each card says in one line what its part keeps and has one button that opens the part.

![After the login, Project 3 opens Jobs & Schools and the final app opens a Start page.](final/usability-2-after-login.png)

#### 3. A click beside the checkbox "I live here now" checked it

This issue has the rank must.
In two sessions a click beside the checkbox checked it, and End month turned gray with no reason
shown.
Participant 2 saved the address Center this way as a second current address, and the Gap check
showed 3 overlaps.

Only the checkbox and its words react to a click now, and the checkbox sits above the month boxes.
A checked box shows the reason under End month, and the form asks before it saves a second current
address.

![With "I live here now" checked, only the new form says under End month why that month is not used.](final/usability-3-checkbox.png)

#### 4. The rows of the Gap check did not make their months clear

This issue has the rank must.
No participant named all four months, and Participant 3 named November 2024 but not December 2024.
The rows showed short month names such as Nov and Dec, and the red row gave no next step.

Each row is now a full sentence with full month names and the next step.
Each street name in the red row opens the address form of that address.

![The new rows of the Gap check name each month in full and say what to do next.](final/usability-4-gap-rows.png)

#### 5. The next step for a gap was not clear at first sight

This issue has the rank should.
Participants 2 and 3 started task 2 only after my help, and I gave them little time before that.
The Gap check had an outlined button, and the timeline had the link Add an address here.

Both controls are now the same filled blue button with the words Add address for these months.

![The control for a gap becomes the same filled blue button in the Gap check and the timeline.](final/usability-5-fill-button.png)

#### 6. The address form opened in its middle

This issue has the rank should.
The form opened at the scroll position of the page before, so the box Street address was out of
sight.
For all three participants the form opened this way, and Participant 3 typed the street name into
the box City.

The address form now opens at the top of the page with the cursor in the box Street address.

![From a scrolled page, the old form opens at the box City and the new form opens at the top.](final/usability-6-form-opens.png)

#### 7. The address form did not show which boxes to fill or which box is active

This issue has the rank should.
Participant 2 asked for markers that show the order of the boxes and a clear mark on the active box.
The old form marked the active box only with a faint light blue ring.

Each box that the user must fill now says required after its name.
The active box gets a thick dark blue line and a light blue background.

![In the new form, each box to fill says required and the active box has a thick dark blue line.](final/usability-7-required-focus.png)

#### 8. The browser offered a saved home address for a past address

This issue has the rank could.
The browser of Participant 1 opened its list of saved addresses over the address form three times.
A past address is not the saved home address, so the list only hid the boxes under it.

Every box of the address form now asks the browser to offer no saved address.

#### 9. The app is in English only

This issue has the rank would.
Participant 3 said that the English of the app made task 1 harder.

I made no change, because a second language would change the text of every page and every server
message.

### Other changes and measured results

Page and section headings now use the serif font Merriweather, and other text uses the sans serif font
Public Sans.
Project 3 used the system font of the computer for all text.

The focus mark is the outline that shows which control the keyboard will use.
In Project 3 the contrast ratio of this mark against its background was between 1.41 and 2.15.
The Web Content Accessibility Guidelines ask for a contrast ratio of at least 3.
The new focus mark is an outline 3 pixels wide with a contrast ratio between 7.01 and 9.36.

A link Skip to main content now comes first in the Tab order of every page.
This link appears when it has the focus and moves the focus past the top bar to the page title.
Each page now has its own title in the browser tab, such as `Addresses | No Gaps`.
In Project 3 every page had the title No Gaps.

A state is one page in one condition, such as a form that shows its error messages.
The accessibility checker axe-core 4.14.1 tested 27 states of the final app.
An incomplete result is a check that axe-core cannot decide and leaves to a person.
The checker found 0 violations and 0 incomplete results in the 27 states.
Lighthouse 13.7.0 gave an accessibility score of 100 on the login, Create account, Start and
address pages.
Project 3 also had 0 violations in axe-core.
Its login, Create account and address pages also scored 100 in Lighthouse.
The final app differs from Project 3 in its focus mark, skip link and browser tab titles.
A script did every task of the app with real key presses only, and none of its 498 steps failed.

### Limits of the study

The session script is the text with the exact sentences that I planned to say in each session.
I helped the participants more than the session script allowed.
I told them where to click in tasks 2 and 3, and I said some answers of task 1 myself.
I gave task 1 to Participant 1 in my own words, and these words did not ask for the months.
I count each place where I helped as a possible problem of the page.
Participants 2 and 3 had the session script open, with a picture of the screen for each step.
After each task I planned two questions with a score from 1 to 5, and two for the whole app.
Of the 24 planned scores of the three participants, I got only 7.
So the issues come from what the participants did and said and not from the scores.
I have not tested the final app with new participants.

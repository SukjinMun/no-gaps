# Usability study

No Gaps keeps the past home addresses and the past jobs and schools that long forms ask for.
Project 3 is the version of No Gaps before the final project, and the final app is the version
after the final project. I am Suk Jin Mun, and this file covers my part of the study on the address
pages of Project 3.

I tested the address pages with three participants who each did three tasks on Project 3 to find
usability issues. My three sessions found nine issues, and the final app changes eight of them.
Alejandra Aimee Rivas Montes is my project partner, and her part is the study of the Jobs & Schools
pages with three
participants.

## Address pages by Suk Jin Mun

The address pages are the Addresses page and the address form that adds or edits one address. At
the top of the Addresses page, the Gap check counts the months of the last 5 years that have an
address. A run of months with no address is a gap, and a run of months that two addresses share is
an overlap. The Gap check shows each gap in a yellow row and each overlap in a red row. Below the
Gap check, the timeline shows every home address of a user as a card with its start month and end
month, newest address first.

None of the three participants takes this class, and each session was a Zoom meeting on 2026.11.29.
All three participants opened the deployed Project 3 app in a browser on their own computers,
shared their screens and agreed to the recording.

All three participants used one practice account with three addresses in Boston named Park, Lake
and Center, and those three addresses are not real addresses. That practice account had one gap in
November and December 2024 and one overlap in March and April 2023.

| Address | Start month   | End month                               |
| ------- | ------------- | --------------------------------------- |
| Park    | January 2025  | No end month (the user lives there now) |
| Lake    | March 2023    | October 2024                            |
| Center  | December 2020 | April 2023                              |

### Three tasks

1. Find the months of the last 5 years that have no address and the months that have two addresses.
2. Add the street Hill in Boston as your address for November and December 2024.
3. Change the end month of the address Center from April 2023 to February 2023.

### Results of the three tasks

Across the three tasks, no participant finished all three without an error or my help. In task 1,
none of the three participants named all four months of the gap and the overlap. In task 2, all
three participants added the address Hill, but two of them started only after my help. In task 3,
Participants 1 and 3 corrected the wrong month, but Participant 2 saved the address Center as a
second current address by mistake.

### Issues and changes

I ranked each issue as must, should, could or would, and each issue heading gives its rank in
parentheses. Must means that the issue stopped a participant or led to a wrong result. Should means
that the issue cost a participant time or that a participant asked for the change. Could is a
smaller point, and would is a change that I do not plan in this project. Each picture shows Project
3 under Before and the final app under After.

#### 1. The login page did not say what the app is for (must)

I ranked this issue must because no participant said clearly from the login page what No Gaps is
for before I explained the app. Participants 1 and 2 could not say what the app is for, and
Participants 1 and 3 asked for a short explanation at the start of the app. In the final app, the
login page and the top of the Addresses page say who needs No Gaps and what the app shows.

![The login page of the final app adds two sentences that say who needs the app and what it shows.](final/usability-1-login-sentence.png)

#### 2. After the login the app opened the Jobs & Schools page (must)

In Project 3 the app opened the Jobs & Schools page after login, so all three participants started
task 1 on that page. Two participants found the link **Addresses** only after I told them where the
link was. After login the final app opens a Start page with one card for each part of the app. Each
card says in one line what its part keeps and has one button that opens that part.

![After the login, Project 3 opens Jobs & Schools and the final app opens a Start page.](final/usability-2-after-login.png)

#### 3. A click beside the checkbox **I live here now** checked it (must)

In the sessions of Participants 1 and 2, a click beside the checkbox **I live here now** checked
the box, and **End month** turned gray with no reason shown. Participant 1 unchecked the box and
then saved the right month, but Participant 2 saved the address Center as a second current address
with no end month. Because Center had no end month after that save, Center overlapped each of the
three other addresses, so the Gap check showed 3 overlaps. In the final app, only the checkbox and
its words react to a click, and the checkbox sits above the month boxes. When the checkbox is
checked, the form shows the reason under **End month** and asks before saving a second current
address.

![With "I live here now" checked, only the new form says under End month why that month is not used.](final/usability-3-checkbox.png)

#### 4. The rows of the Gap check did not make their months clear (must)

In task 1 no participant named all four months, and Participant 3 named November 2024 but not
December 2024. In Project 3 the Gap check rows showed short month names such as Nov and Dec, and
the red row gave no next step. In the final app, each Gap check row is a full sentence with full
month names and the next step. Selecting any street name in the red row opens the address form of
that address.

![The new rows of the Gap check name each month in full and say what to do next.](final/usability-4-gap-rows.png)

#### 5. The next step for a gap was not clear at first sight (should)

Participants 2 and 3 started task 2 only after my help, though I gave them little time before
helping. In Project 3 the Gap check had an outlined button, and the timeline had the link **Add an
address here**. In the final app, both controls are the same filled blue button with the words
**Add address for these months**.

![The control for a gap becomes the same filled blue button in the Gap check and the timeline.](final/usability-5-fill-button.png)

#### 6. The address form opened in its middle (should)

In Project 3 the address form opened at the scroll position of the page before, so the box
**Street address** was out of sight. All three participants saw the form open this way, and
Participant 3 typed the street name into the box **City**. In the final app, the address form opens
at the top of the page with the cursor in the box **Street address**.

![From a scrolled page, the old form opens at the box City and the new form opens at the top.](final/usability-6-form-opens.png)

#### 7. The address form did not show which boxes to fill or which box is active (should)

Participant 2 asked for markers that show the order of the boxes and a clear mark on the active
box. The Project 3 form marked the active box only with a faint light blue ring. In the final app,
each box that the user must fill says required after its name. The active box now has a thick dark
blue line and a light blue background. The same change gives buttons and links an outline 3 pixels
wide as a focus mark when the Tab key reaches them.

![In the new form, each box to fill says required and the active box has a thick dark blue line.](final/usability-7-required-focus.png)

#### 8. The browser offered a saved home address for a past address (could)

The browser of Participant 1 opened its list of saved addresses over the address form three times.
A past address is not the saved home address, so the browser list only hid the boxes under it. In
the final app, every box of the address form asks the browser to offer no saved address.

#### 9. The app is in English only (would)

Participant 3 said that the English of the app made task 1 harder. I made no change in the final
app, because adding a second language would change the text of every page and every server message.

### Other changes

The final app also adds two fonts, a skip link and a browser tab title for each page, and these
three changes do not come from the study. The [Design](../README.md#design) and
[Accessibility](../README.md#accessibility) sections of the README describe those three changes,
give the contrast of the new focus mark and give the axe-core, Lighthouse and keyboard test
results.

### Limits of the study

The session script is the text with the exact sentences that I planned to say in each session. I
helped participants more than the script allowed in all three tasks, so the task completions do not
show unassisted use. In task 1 I told two participants where the link **Addresses** was, and in
tasks 2 and 3 I told participants where to click. I count each place where I helped as a possible
problem of the page.

Participant 1 found both rows in task 1, but I used my own words, said the missing months myself
and did not ask Participant 1 for the overlap months. That wording weakens the task 1 result because
the
session did not test whether Participant 1 could read the four months.

Participants 2 and 3 saw a picture of the screen for each step in the script, so their sessions do
not show how a user finds each screen without pictures.

After each task I planned two questions with a score from 1 to 5, and two for the whole app. Of the
24 planned scores of the three participants, I got only 7, so the issues come from what the
participants did and said and not from the scores.

I wrote no expectation before the sessions, so the study cannot test the results against an
expectation written beforehand. Because I have not tested the final app with new participants, the
study does not show whether the eight changes remove the issues.

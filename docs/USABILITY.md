# Usability study

No Gaps keeps the past home addresses and the past jobs and schools that long forms ask for.
Project 3 is the version of No Gaps before the final project, and the final app is the version
after the final project. I am Suk Jin Mun, and this file covers my part of the study on the address
pages of Project 3.

I tested the address pages with three participants who each did three tasks on Project 3 to find
usability issues. My three sessions found nine issues, and the final app changes eight of them. The final app also
answers fifteen smaller remarks of the participants.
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
link was. After **Log in** the final app opens a Start page with one card for each part of the app.
After **Create account** the final app logs the new user in and opens the Jobs & Schools page with a
welcome message. Each card says in one line what its part keeps and has one button that opens that
part.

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

### Smaller remarks

The nine issues are the problems that stopped a participant, cost time or came with a request for a
change. The sessions also had smaller remarks and short moments of doubt, and the final app answers
fifteen of them with a small change.

| What a participant said or did                                                                                                                | What the final app does                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Participant 1 asked how the app had the addresses of the practice account.                                                                    | The top of the Addresses page says that the list shows only the addresses saved in the account.                                                                     |
| Participants 1 and 3 asked for an explanation when the app opens.                                                                             | The Start page says in two sentences what No Gaps keeps and shows.                                                                                                  |
| Participant 2 did not read the sentence on the login page.                                                                                    | The sentences of the login page and of the Create account page are larger and darker.                                                                               |
| Participant 3 needed more than 30 seconds to type the password.                                                                               | The login page has the checkbox **Show password**.                                                                                                                  |
| The browser of Participant 1 showed the login page again after the first login, and the recording does not show why.                          | After **Log out** the login page says that the user is logged out.                                                                                                  |
| Participant 2 asked where **Addresses** is.                                                                                                   | The links of the top bar are bold, and the Start page has one card for each part.                                                                                   |
| Participant 1 asked if the yellow row is a gap, and Participant 3 named only one of its two months.                                           | The yellow row of the timeline is a full sentence with both month names, like the yellow row of the Gap check.                                                      |
| I spelled the short month name Apr for Participant 3.                                                                                         | The address cards and the Gap check show full month names.                                                                                                          |
| Participant 3 moved the pointer over the card Center for about 15 seconds before selecting **Edit**.                                          | A card whose months overlap another address says so and names **Edit** as the next step.                                                                            |
| Participant 2 waited at the empty form and then went to **City** first.                                                                       | The form says to fill the boxes from top to bottom, and **Street address** has an example. A form that opens from a gap says that the months are already filled in. |
| Participant 2 asked for a mark that shows the order of the boxes.                                                                             | The same sentence at the top of the form gives the order, and each box to fill says required.                                                                       |
| Participant 2 went to **Start month** to change the month of the move out.                                                                    | **Start month** says "The month you moved in." and **End month** says "The month you moved out."                                                                    |
| Participant 1 said "It's not letting me" at the gray **End month**, and Participant 2 said that the month was changed while the box was gray. | The gray box is empty, and the line under it says to uncheck **I live here now** to enter an end month.                                                             |
| Participant 3 asked whether to save, and I told Participant 2 to save.                                                                        | A line above the button says that nothing is saved until the user selects **Save address** or **Save changes**.                                                     |
| In all three sessions I had to say that the save worked.                                                                                      | After a save the Addresses page shows a green message with the street name.                                                                                         |

Eight remarks get no change. Participant 1 wished that the Addresses page opened first, but the app
has two parts, so the Start page opens first after **Log in** and Addresses is one click away.
Participant 3 typed the username with a keyboard language other than English, and a web page cannot
change the keyboard language. The browser of Participant 3 showed its own list of saved logins under
the Username box, and the login boxes keep their autocomplete names because password managers and
the Web Content Accessibility Guidelines ask for them. Participant 3 selected **Log in** only after
I said so, and the recording does not show whether the next step was unclear, so the page gets no
extra sentence. Participant 3 saved the city with a spelling mistake, and the app keeps what the
user types because **Edit** corrects it. Participant 3 had the pointer on the closed line **How to
use this page** and did not open it, and for an account with addresses the line stays closed because
open steps would push the timeline down on every visit. The line is open only while the account has
no address. Participant 2 asked about the year 2024 while **End month** showed 2023, and the
recording does not show where that year came from. Participant 2 read "last 10 years" on the Jobs &
Schools page while the task was about 5 years, and after **Log in** the Start page now sends a user
to the right part first.

### Other changes

The final app also adds two fonts, a skip link and a browser tab title for each page, and these
three changes do not come from the study. The line **How to use this page** on the Addresses page
now opens four help steps, and this change comes from the work of my project partner Alejandra Aimee
Rivas Montes and not from my study. My keyboard and Lighthouse checks also found faults on the Jobs
& Schools page, and the final app corrects them. The [Design](../README.md#design) and
[Accessibility](../README.md#accessibility) sections of the README describe those changes, give the
contrast of the new focus mark and give the axe-core, Lighthouse and keyboard test results.

### Limits of the study

The session script is the text with the exact sentences that I planned to say in each session. I
helped participants more than the script allowed in all three tasks, so the task completions do not
show unassisted use. In task 1 I told two participants where the link **Addresses** was, and in
tasks 2 and 3 I told participants where to click. I count each place where I helped as a possible
problem of the page.

Participant 1 found both rows in task 1, but I used my own words, said the missing months myself
and did not ask Participant 1 for the overlap months. That wording weakens the task 1 result because the
session did not test whether Participant 1 could read the four months.

Participants 2 and 3 saw a picture of the screen for each step in the script, so their sessions do
not show how a user finds each screen without pictures.

After each task I planned two questions with a score from 1 to 5, and two for the whole app. Of the
24 planned scores of the three participants, I got only 7, so the issues come from what the
participants did and said and not from the scores.

I wrote no expectation before the sessions, so the study cannot test the results against an
expectation written beforehand. Because I have not tested the final app with new participants, the
study does not show whether the eight changes remove the issues.

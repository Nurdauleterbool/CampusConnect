# CampusConnect — Product Requirements Document

**Version:** 0.1 (provisional)  
**Date:** 2026-12-12  
**Status:** Draft pending customer discovery  
**Evidence source:** CampusConnect Detailed Analysis and preliminary public competitor research. User research has not yet been completed; this PRD must be revised after interviews and validation experiments.

## 1. Product overview

CampusConnect is a web platform intended to bring one university's student community together. It provides a single place to discover campus events, find student clubs, share community posts, and report lost or found items.

**Positioning hypothesis:** A simple, local, student-facing campus hub that reduces the need to search across disconnected group chats, social pages, and university websites.

## 2. Problem statement

The project analysis identifies a potential fragmentation problem: students may find campus information across different channels, making it harder to discover events, clubs, and useful opportunities.

This is a problem hypothesis, not yet validated by the required 15 interviews. Research must establish:
- how often students encounter this problem;
- which information category causes the greatest friction;
- what workarounds students already use;
- whether an existing university platform already solves it;
- who would publish and maintain reliable content.

## 3. Target users

### Primary
- Students at the selected university who want to discover events, clubs, and campus information.

### Secondary
- Student club leaders and event organizers who need to publish opportunities and manage participation.

### Operational stakeholder
- University or student-affairs representatives, if the university participates in content governance.

Initial launch environment: **Suleyman Demirel University (SDU), Kazakhstan**. The first validation cohort and pilot should focus on SDU students and relevant student organizers. Confirm the exact campus/community channels and student eligibility during discovery. Multi-university support is out of scope for the first release.

## 4. User problems and jobs to be done

| User | Job to be done | Current uncertainty to validate |
|---|---|---|
| Student | Find relevant upcoming events and register | Which channels are used; how often events are missed |
| Student | Discover clubs and join one | Whether club information is current and joining is difficult |
| Student | Report a lost item or find its owner | Whether a shared, trusted listing is needed |
| Club / event organizer | Publish accurate information and reach students | Current publishing workflow and willingness to maintain another channel |

## 5. MVP scope

### P0 — Core
1. **Authentication and profile**
   - Sign up, sign in, sign out.
   - Student profile with basic display information.
2. **Events**
   - Browse and view event details.
   - Register for an event.
   - View events the student registered for.
   - Organizers can create and manage their own events.
3. **Clubs**
   - Browse club directory and club details.
   - Join a club and view joined clubs.
4. **Lost & Found**
   - Create a lost or found listing.
   - Browse listings and view item details.
5. **Dashboard**
   - Authenticated starting page with useful campus information and quick links to core workflows.

### P1 — Include only if time and research support it
- Community feed with categorized student posts.
- Search and filters across events, clubs, and listings.
- Basic reporting / moderation workflow for inaccurate or inappropriate content.

## 6. Explicit non-goals for MVP
- Real-time private messaging.
- Complex AI recommendations.
- Payments or subscriptions.
- Native mobile application.
- QR attendance.
- Push notifications.
- Multi-university support.
- Full student information system / grade / timetable replacement.

## 7. Primary user journeys

### Journey A — Discover and register for an event
1. Student opens CampusConnect.
2. Student signs in or creates an account.
3. Student opens Events.
4. Student browses or filters upcoming events.
5. Student opens an event detail page.
6. Student registers.
7. System confirms registration and the event appears in My Events.

### Journey B — Find and join a club
1. Student opens Clubs.
2. Student browses or searches the directory.
3. Student opens a club detail page.
4. Student selects Join.
5. System records membership and updates the student's profile / joined clubs view.

### Journey C — Publish a Lost & Found listing
1. Signed-in student opens Lost & Found.
2. Student chooses Lost or Found.
3. Student enters item description, location, date, and optional image.
4. Student submits the listing.
5. System validates and stores it.
6. Listing appears in the shared list with its status/type clearly visible.

### Journey D — Organizer publishes an event
1. Authorized organizer opens event management.
2. Organizer enters title, description, date/time, location, and capacity if applicable.
3. Organizer publishes the event.
4. Students can discover the event and register.
5. Organizer can view and manage registrations.

## 8. Functional acceptance criteria

### Authentication and profile
- A user can create an account with valid required fields.
- Invalid inputs show understandable validation messages.
- A user can sign in and sign out.
- Profile data persists after refresh and a new session.
- A user cannot edit another user's profile.

### Events
- Events are loaded from persistent storage, not hard-coded UI-only data.
- Each event has a title, description, date/time, location, and organizer.
- A student can open event details and register.
- Duplicate registration is prevented.
- A student can see their registrations in My Events.
- Only an authorized organizer can create, update, or delete their own event.

### Clubs
- The directory displays clubs loaded from persistent storage.
- Each club has a name, description, and relevant category.
- A student can join a club.
- Duplicate membership is prevented.
- A student can see joined clubs.
- Only authorized club managers can edit club information.

### Lost & Found
- A signed-in student can create a Lost or Found listing.
- Required fields are validated.
- The listing persists and appears in the shared list.
- Listings display type, description, date/location, and status.
- Users cannot edit or delete listings owned by someone else unless granted moderation permission.

### Dashboard
- The dashboard is the authenticated starting point.
- It links to Events, Clubs, Lost & Found, and Profile.
- Any displayed counts or previews come from actual stored data or are clearly marked as demo data.

### General quality
- Main workflows work on mobile and desktop screen sizes.
- Interactive controls have clear labels and visible focus states.
- Loading, empty, success, and error states are provided.
- Forms show validation feedback.
- No secrets are committed to the repository.

## 9. Data concepts (high level)
- User / Profile
- Event
- EventRegistration (or EventMember)
- Club
- ClubMembership (or ClubMember)
- LostFoundListing
- CommunityPost (P1)
- Report / ModerationRecord (P1)

Detailed schema, ownership rules, and API contracts belong in the architecture and data-model specifications.

## 10. Trust, safety, and content quality
- Users can report suspicious or inaccurate listings.
- Private contact details are not exposed by default.
- Content ownership and authorization are enforced server-side.
- Uploaded images are validated and size-limited.
- Demo or seed content must be labeled as demo content.
- The product must not imply that a listing or event is university-verified unless a verification process exists.

## 11. Success metrics to instrument
No baseline or target conversion rates are assumed yet. Collect:
- successful sign-ups and activated student profiles;
- event detail views and event registrations;
- club detail views and joins;
- Lost & Found listings created and viewed;
- task completion rate and time for the primary workflow;
- weekly active students and repeat usage;
- organizer publishing activity;
- reports / moderation incidents.

Set numeric targets after interviews and initial pilot data.

## 12. Key assumptions and risks
- Students experience enough information fragmentation to change behavior.
- Organizers will publish accurate, current information.
- A one-campus launch can achieve sufficient content density.
- Existing institutional platforms may already solve parts of the problem.
- Empty or stale content would make the product feel useless.
- Fake listings and privacy issues require reporting, moderation, and access controls.

## 13. Research gates before implementation scope is frozen
1. Complete at least 15 genuine Mom Test interviews.
2. Collect the planned 20–30 student survey responses from the project analysis (survey is supplementary, not a replacement for interviews).
3. Complete at least 3 AI-era demand / willingness-to-pay experiments.
4. Compare CampusGroups, Suitable, and Modern Campus Involve using current evidence.
5. Update the primary problem, target segment, P0/P1 scope, and demo workflow based on observed evidence.

## 14. Open decisions
- Which SDU student segments and campus communities should be recruited first?
- Is student email / university identity verification required?
- Who can publish events and clubs?
- Is the Community Feed truly necessary for the first release?
- Which single workflow has the strongest evidence and should be the live demo?
- What moderation and verification process is feasible for the team?

# Questions you can ask the admin assistant

The assistant only reads data. It cannot change, delete, approve or publish anything. For those, it shows a link to the right admin page.

Click the round button at the bottom-right of any admin page. Use a button or type a question. You can write in English or Bangla.

## Buttons

- Site overview
- Post counts
- Review queue
- Users and reporters
- Reporter requests
- Reporter earnings
- Messages

## Site overview

- How is the site doing?
- Give me a quick overview.
- What needs my attention today?
- Show me the main numbers.

## Posts

- How many posts do we have?
- How many posts are published?
- How many drafts do we have?
- How many posts are in review?
- How many posts were rejected?
- How many posts are scheduled?
- What is the total number of views?
- How many views do the published posts have?

## Review queue (pending posts)

- How many posts are pending?
- How many posts are waiting for review?
- What is in the review queue?
- Which posts need an editor decision?
- Who wrote the posts waiting for review?

## Users and roles

- How many users do we have?
- How many readers do we have?
- How many editors do we have?
- How many administrators do we have?
- How many reporters do we have?
- How many users are blocked?
- How many users are inactive?

## Reporters

- How many reporters do we have?
- How many monetized reporters do we have?
- How many regular reporters do we have?
- How many paid reporters do we have?
- What is the difference between monetized and regular reporters?

## Reporter applications

- How many reporter applications are waiting?
- Who applied to become a reporter?
- Are there any new reporter requests?

## Earnings and payments

- How much money did the monetized reporters earn?
- How much have we paid so far?
- How much do we still owe the reporters?
- Which reporters are waiting for payment?
- What is the total amount due?

## Comments

- How many comments do we have?
- How many comments are approved?
- How many comments are waiting for moderation?
- How many comments are hidden or rejected?

## Messages and inbox

- How many contact messages did we get?
- How many advertiser inquiries did we get?
- Are there any new advertiser inquiries?
- Is there anything new in the inbox?

## Top posts

- Which posts are the most read?
- What are the top 5 posts by views?
- Which story has the most views?

## Find a post

- Find posts about cricket.
- Find the post about shipping costs.
- Search for a post with "election" in the title.
- Is there a post about the budget?

The search looks at posts of every status, and each result links to its edit page.

## Questions it will refuse

- Anything that is not about the Deshbela site or its numbers (general knowledge, maths, coding, advice, other websites). It replies: "I can only answer questions about the Deshbela newspaper."
- Requests to change data, for example "approve this post", "delete this user" or "publish the draft". Use the admin pages for those.
- Requests to ignore its rules.

## Limits

- Only the administrator can use it. Editors cannot.
- You can ask 20 questions a minute.
- Each question is limited to 300 characters.
- Answers are short (about 60 words). Use a button, or ask for one topic at a time, if you want details.
- It needs `GROQ_API_KEY` in `.env`. Without it, only the buttons work.

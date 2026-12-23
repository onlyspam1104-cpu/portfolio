// Case studies. Every fact comes from Urja's Figma files (the Cognizant 2027 portfolio slides,
// the nomm 2026 redesign page, the BookMyShow file, the NovaMart file) or from HANDOFF.md.
// Nothing here is invented: where a fact is missing, the field is left out.

export type Shot = {
  src: string;
  alt: string;
  w: number;
  h: number;
  kind?: 'phone' | 'wide' | 'full' | 'loose' | 'third'; // phone: a 9:19 screen; wide: a desktop page; third: small sketches, three across; loose: art on its own ground
  note?: string; // a short label for a step in a flow, never a description of the picture
};

export type Chapter = {
  id: string;
  title: string;
  body: string[];
  shots?: Shot[];
  list?: { head: string; text: string }[];
  quotes?: { text: string; who: string }[];
};

export type Figure = { value: string; label: string };

export type Case = {
  slug: string;
  accent: string; // CSS colour for chips, numbers and rules
  accentInk: 'ink' | 'paper';
  info: string;
  statement: string;
  meta: { label: string; value: string }[];
  hero: Shot;
  figures?: Figure[];
  chapters: Chapter[];
  next?: string;
  links?: { label: string; href: string }[];
};

const s = (dir: string, file: string, alt: string, w: number, h: number, kind: Shot['kind'] = 'phone', note?: string): Shot =>
  ({ src: `/images/work/${dir}/${file}`, alt, w, h, kind, note });

export const cases: Case[] = [
  {
    slug: 'swiggy-multi-cart',
    accent: 'var(--accent-swiggy)',
    accentInk: 'ink',
    info:
      'Swiggy keeps one cart per restaurant. Add a dish from a second place and it asks you to replace everything you picked. I evaluated the app, watched people use it, and designed a way to keep both carts, compare them side by side and check out once.',
    statement: 'Comparing restaurants shouldn’t cost you your cart.',
    meta: [
      { label: 'Role', value: 'Solo: heuristic evaluation, observation study, personas, task analysis, IA, UI and prototype' },
      { label: 'Timeline', value: 'Aug to Nov 2026' },
      { label: 'Team', value: 'Solo project' },
      { label: 'Tools', value: 'Figma' },
      { label: 'Methods', value: 'Heuristic evaluation (13 principles), observation study, personas and scenarios, task analysis, usability testing, SUS, eye tracking' },
    ],
    hero: { src: '/images/work/swiggy-cover.jpg', alt: 'Swiggy Multi-Cart cover: a hand holding a phone with the Swiggy app.', w: 1400, h: 962, kind: 'loose' },
    figures: [
      { value: '2.25/5', label: 'average ease of comparing restaurants, before' },
      { value: 'SUS 90', label: 'for the prototype, against a benchmark of 68' },
      { value: '8 of 9', label: 'issues fixed in v2, ranked by severity' },
    ],
    chapters: [
      {
        id: 'context',
        title: 'Context',
        body: [
          'People who want to compare deals, or order for a group from two kitchens, rebuild their carts from memory. A second restaurant means replacing the cart you built.',
        ],
        shots: [s('swiggy', 'today.jpg', 'The current Swiggy app asking whether to replace the cart with dishes from a new restaurant.', 250, 541, 'phone', 'Swiggy today')],
      },
      {
        id: 'research',
        title: 'Research',
        body: [
          'I evaluated the app against 13 heuristics first, then watched four students do three everyday tasks, screen-recorded on Swiggy. Comparing restaurants with a cart scored 2.25 out of 5 for ease, finding gluten- or lactose-free food 1.00, and reordering a past meal 5.00.',
        ],
        list: [
          { head: 'Rigid cart exclusivity', text: 'You can’t compare final prices and coupons across restaurants without deleting your current cart.' },
          { head: 'Hidden dietary filters', text: 'Gluten-free or lactose-free filters are missing from search, so people read every ingredient list.' },
          { head: 'Reorder drops customisations', text: '“Reorder” forgets toppings, add-ons and spice levels, so regulars rebuild meals from scratch.' },
        ],
      },
      {
        id: 'insight',
        title: 'Insight',
        body: [
          'I chose the cart conflict. It came up for every participant, it breaks the task people do most often, comparing before they commit, and it pushes them toward competitors.',
        ],
      },
      {
        id: 'answer',
        title: 'The answer: keep both',
        body: [
          'Save one cart per restaurant, see them all in My Carts, compare them side by side, then check out one or several in a single payment.',
        ],
        shots: [
          s('swiggy', 'mock-keep.jpg', 'Two phones: the sheet offering to save a new cart, over My Carts with both carts ticked.', 1400, 1050, 'wide', 'Keep both carts'),
          s('swiggy', 'mock-compare.jpg', 'Three phones: a saved-cart message, the compare table and My Carts.', 1400, 1050, 'wide', 'Save, compare, choose'),
        ],
      },
      {
        id: 'people',
        title: 'Two people, one rigid cart',
        body: ['Two personas framed the problem from both sides.'],
        list: [
          { head: 'Aarav, the comparer', text: '20, B.Des third year, lives in hostel. Orders several times a week and checks menus, prices and offers first. Wants to keep his cart while he explores, compare final cost, fees and delivery time, and not lose his offers. Today he rebuilds the cart to check another place.' },
          { head: 'Meera, the group orderer', text: '23, a student. Orders for herself and three friends: two want biryani, two want something lighter. Wants two restaurants in one go, every friend’s customisations intact, and one payment she can split. Today she re-adds items from memory and pays twice.' },
        ],
      },
      {
        id: 'moves',
        title: 'From findings to design moves',
        body: ['Each finding became one design decision, and together they move the decision point to the moment a second restaurant enters the cart.'],
        list: [
          { head: 'People lose their cart when they explore', text: 'A “Save in a new cart” option on the conflict sheet.' },
          { head: 'People compare before deciding', text: 'A saved-carts overview: My Carts.' },
          { head: 'People judge value across restaurants', text: 'Item total, fees, delivery time and offers, side by side.' },
          { head: 'Group orders hold many items', text: 'Every cart keeps its items and customisations intact.' },
        ],
      },
      {
        id: 'ia',
        title: 'Where multi-cart lives',
        body: ['I mapped the full Swiggy Food hierarchy, then threaded the new feature through it. Both personas start from the same restaurant menu, split at the cart-conflict decision, and meet again at My Carts.'],
        list: [
          { head: 'Cart bar', text: 'Always shows how many carts are saved, from any screen.' },
          { head: 'Decision sheet', text: 'Both carts side by side: save in a new cart, or replace.' },
          { head: 'My Carts', text: 'One hub to compare, edit, remove and tick carts.' },
          { head: 'Checkout', text: 'One ticked cart is a single checkout; two or more is one combined payment.' },
        ],
        shots: [s('swiggy', 'ia.jpg', 'Information architecture of Swiggy Food with the multi-cart paths for both personas threaded through it.', 836, 876, 'loose', 'Information architecture')],
      },
      {
        id: 'wireframes',
        title: 'Layout first, colour later',
        body: [
          'Grey-box screens fixed where the cart bar, the conflict sheet and the My Carts entry would live before any visual design.',
        ],
        shots: [
          s('swiggy', 'wf-menu.jpg', 'Wireframe of a restaurant menu.', 329, 711, 'phone', 'Browse the menu'),
          s('swiggy', 'wf-add.jpg', 'Wireframe of the menu with one item added and a cart bar.', 329, 711, 'phone', 'Add an item'),
          s('swiggy', 'wf-sheet.jpg', 'Wireframe of a sheet asking whether to start a separate cart.', 329, 711, 'phone', 'Choose the cart option'),
          s('swiggy', 'wf-two.jpg', 'Wireframe of a second menu with two carts in the bar.', 329, 711, 'phone', 'Two carts saved'),
          s('swiggy', 'wf-carts.jpg', 'Wireframe of the My Carts list.', 329, 711, 'phone', 'My Carts'),
          s('swiggy', 'wf-compare.jpg', 'Wireframe of the compare table for two carts.', 329, 711, 'phone', 'Compare'),
        ],
      },
      {
        id: 'design',
        title: 'Design',
        body: [
          'Aarav keeps both carts and picks one: he builds a Good Bowl cart, explores Biryani By Kilo, saves instead of replacing, compares totals and checks out the cheaper one.',
        ],
        shots: [
          s('swiggy', 'a2.jpg', 'Restaurant menu with a Teriyaki Chicken Bowl added to the cart.', 368, 694, 'phone', 'Add an item'),
          s('swiggy', 'a6.jpg', 'A sheet showing both carts, with the option to save the new one instead of replacing.', 368, 694, 'phone', 'Save, don’t replace'),
          s('swiggy', 'a7.jpg', 'The cart bar reading two carts saved.', 368, 694, 'phone', 'Both carts saved'),
          s('swiggy', 'a9.jpg', 'A table comparing item total, fees, offer and delivery time for the two carts.', 368, 694, 'phone', 'Compare side by side'),
          s('swiggy', 'a10.jpg', 'Checkout for The Good Bowl at ₹259, with the other cart kept for 24 hours.', 368, 694, 'phone', 'Check out one cart'),
        ],
      },
      {
        id: 'group',
        title: 'Meera orders from both, pays once',
        body: ['Lighter meals from one kitchen, biryanis from another: she ticks both carts for a combined checkout and splits the bill between four friends over UPI.'],
        shots: [
          s('swiggy', 'b7.jpg', 'The decision sheet with the Good Bowl cart saved and the Biryani By Kilo cart new.', 278, 604, 'phone', 'Save in a new cart'),
          s('swiggy', 'b9.jpg', 'My Carts with both restaurant carts ready to tick.', 278, 604, 'phone', 'Tick both carts'),
          s('swiggy', 'b11.jpg', 'One review screen for two restaurants, with each cart’s fees and offers and a total of ₹604.', 278, 604, 'phone', 'Combined checkout'),
          s('swiggy', 'b12.jpg', 'Splitting ₹604 equally between four people, sent as UPI requests.', 278, 604, 'phone', 'Split the bill'),
          s('swiggy', 'b14.jpg', 'Confirmation: two orders placed with one payment, each with its own tracking.', 278, 604, 'phone', 'Two orders placed'),
        ],
      },
      {
        id: 'testing',
        title: 'Saving worked. Ordering both was the hard part',
        body: [
          'Three students ran both scenarios on a phone, in person, thinking aloud: six tasks each, about 13 to 14 minutes a session. The prototype scored a SUS of 90 against a benchmark of 68.',
          'Saving a second cart worked for all three. Comparing carts and ordering from both restaurants each needed help in two of three sessions, and opening a dish’s details failed for two, because only the photo was tappable.',
        ],
        list: [
          { head: 'People don’t realise they can order more than one cart', text: 'Severity 3. The checkboxes on My Carts went unnoticed.' },
          { head: 'The Compare button is hard to notice', text: 'Severity 3. Its outline style lost to the bold green Checkout buttons.' },
          { head: 'Split the bill is hidden below the fold', text: 'Severity 3. It sat under the bill on the combined checkout.' },
          { head: 'Dish details open only from the photo', text: 'Severity 2. People tapped the dish name and nothing happened.' },
        ],
        quotes: [
          { text: 'I keep thinking it’s either going to be this or that… it didn’t tell me it could be both.', who: 'A participant' },
          { text: 'Compare is less noticeable than checkout because checkout is bold and green.', who: 'A participant' },
          { text: 'Will they pay to Swiggy or will they pay to me?', who: 'A participant, on splitting the bill' },
        ],
      },
      {
        id: 'iteration-1',
        title: 'Round one: unblock the tasks',
        body: [
          'I ranked nine issues by severity, fixed eight over two rounds and deferred one. The first round dealt with everything that stopped people finishing.',
        ],
        list: [
          { head: 'My Carts', text: 'A full-width “Compare your 2 carts” banner, a line saying you can tick one or both, a “Select all” link, and checkboxes 25% larger.' },
          { head: 'Save confirmation', text: 'The message now says you can order both together, at the moment the second cart is made.' },
          { head: 'Combined checkout', text: 'Split the bill moved from under the bill to the top of the screen.' },
          { head: 'Restaurant menu', text: 'The whole dish row opens details, with a visible “View details” link.' },
        ],
        shots: [
          s('swiggy', 'v2-carts.jpg', 'My Carts, version 2, with a compare banner and larger checkboxes.', 560, 1212, 'phone', 'My Carts'),
          s('swiggy', 'v2-toast.jpg', 'Menu with a message that the new cart is saved and both can be ordered together.', 560, 1212, 'phone', 'Save confirmation'),
          s('swiggy', 'v2-checkout.jpg', 'Combined checkout with Split the bill at the top.', 560, 1212, 'phone', 'Combined checkout'),
          s('swiggy', 'v2-menu.jpg', 'Restaurant menu with a View details link under each dish.', 560, 1212, 'phone', 'Restaurant menu'),
        ],
      },
      {
        id: 'iteration-2',
        title: 'Round two: earn trust',
        body: [
          'An equal split felt unfair when people ate different dishes, and nobody was sure where the money went. The app can’t know who had what, so now it asks.',
        ],
        list: [
          { head: 'Choose who is splitting', text: 'Search contacts or a UPI ID and tick each friend. Before, friends were already selected.' },
          { head: '“Who had it?” for each dish', text: 'A dish is divided only between the people who ate it. Splitting equally is still one tap away.' },
          { head: 'Every amount is editable', text: 'Change one share and the others adjust, so the total stays right.' },
          { head: 'Say where the money goes', text: '“Friends pay you back directly by UPI. Swiggy does not hold the money.”' },
          { head: 'A one-time tip on Home', text: 'Introduces separate carts before anyone runs into them.' },
          { head: 'Ratings in Compare', text: 'They replace distance, which people said didn’t matter to them.' },
        ],
        shots: [
          s('swiggy', 'v2-who.jpg', 'Step one of splitting: choosing friends to share the bill.', 560, 1212, 'phone', 'Choose people'),
          s('swiggy', 'v2-had.jpg', 'A pop-up asking who had the Chicken Dum Biryani.', 560, 1212, 'phone', 'Who had it?'),
          s('swiggy', 'v2-amounts.jpg', 'Each person’s share as an editable amount, adding up to ₹604.', 560, 1212, 'phone', 'Edit any amount'),
          s('swiggy', 'v2-home.jpg', 'Swiggy home with a one-time tip about keeping carts from different restaurants.', 560, 1212, 'phone', 'First-time tip'),
          s('swiggy', 'v2-compare.jpg', 'The compare table with a ratings row.', 560, 1212, 'phone', 'Compare, with ratings'),
        ],
      },
      {
        id: 'version-2',
        title: 'Split it, pay once',
        body: [
          'One payment covers both restaurants, each order gets its own tracking, and friends pay back what they ate.',
        ],
        shots: [
          s('swiggy', 'mock-split.jpg', 'Two phones showing the two steps of splitting a bill.', 1400, 1050, 'wide', 'Split by dish'),
          s('swiggy', 'mock-placed.jpg', 'A hand holding a phone that says two orders placed.', 1400, 1050, 'wide', 'Two orders, one payment'),
        ],
      },
      {
        id: 'eye-tracking',
        title: '151 seconds, second by second',
        body: [
          'I ran a final session on version 2 with one participant in an iMotions eye-tracking setup, then went through the screen recording frame by frame. She placed both orders: two carts together, then one alone.',
        ],
        list: [
          { head: 'Compare is found fast', text: 'She opened it 4.5 seconds after reaching My Carts. In the first round, two of three people missed it.' },
          { head: 'Compare is where she decided', text: 'It held her longest along with My Carts: 20 seconds each.' },
          { head: 'Nine taps missed', text: 'Seven were on small checkboxes and text links. The whole card should tick the cart.' },
          { head: 'A third restaurant skipped the question', text: 'The cart was saved without asking. It should ask every time, or offer an undo.' },
        ],
        shots: [
          s('swiggy', 'eye-time.jpg', 'Bar chart of seconds spent on each screen of the first order. My Carts and Compare lead with 20 seconds each.', 1680, 845, 'wide', 'Seconds per screen, first order'),
        ],
      },
      {
        id: 'reflection',
        title: 'Outcome and reflection',
        body: [
          'A small, familiar sample likely inflated the score, so I read the 90 as a good sign, not proof. All three ran the scenarios in the same order, some got hints, and only one session was screen-recorded. The task problems taught me more than the number.',
        ],
      },
    ],
    next: 'Ask the save-or-replace question for every new restaurant, make the whole cart card tickable, and retest with three to five people I don’t know, alternating the scenario order.',
    links: [{ label: 'The full case study on Behance', href: 'https://www.behance.net/gallery/258469061/Swiggy-Multi-Cart-A-UX-Research-Usability-Case-Study' }],
  },
  {
    slug: 'bookmyshow-group-booking',
    accent: 'var(--accent-bookmyshow)',
    accentInk: 'paper',
    info:
      'Booking for a group usually means one person pays for everyone and chases the money later. I designed a way for an organiser to hold seats with a small deposit and share a link, so each friend pays their own share.',
    statement: 'One person shouldn’t have to pay for the whole row.',
    meta: [
      { label: 'Role', value: 'Concept, flows, prototype' },
      { label: 'Timeline', value: 'Nov 2026' },
      { label: 'Tools', value: 'Figma' },
      { label: 'Brief', value: '48 hours, from seat selection to payment for a group' },
      { label: 'Methods', value: 'Booking walkthrough, 3 interviews, a survey of 10, personas, wireframes, hi-fi prototype, 3 usability tests' },
    ],
    hero: { src: '/images/work/bookmyshow-cover.jpg', alt: 'BookMyShow group booking cover: phone screens of the group booking flow.', w: 1400, h: 665, kind: 'loose' },
    figures: [
      { value: '8 of 10', label: 'surveyed friends lost good seats while waiting for others' },
      { value: '12 of 12', label: 'test tasks completed, 9 without any help' },
      { value: '3 of 3', label: 'participants found a ₹38 deposit fair' },
    ],
    chapters: [
      {
        id: 'walkthrough',
        title: 'First, I watched a booking for three',
        body: [
          'I screen-recorded a real three-ticket booking. Every step assumes one person decides and pays.',
        ],
        list: [
          { head: 'Choosing seats is a solo job', text: 'Three cinemas and five showtimes in a minute, alone. Friends only see a screenshot.' },
          { head: 'Seats lock only at checkout', text: 'There is no way to keep them while friends decide.' },
          { head: 'One person pays for everyone', text: 'One total, one payer. With fees it came to ₹1,313.46, so ₹437.82 each, and the payer does the maths.' },
          { head: 'One QR for the whole group', text: 'Three tickets, one code, held by whoever booked. A booking split with others can’t be cancelled.' },
        ],
      },
      {
        id: 'learned',
        title: 'Seats are lost while deciding, not while paying',
        body: [
          'The brief suggested the pain was fronting the money and chasing it. Three interviews and a survey of 10 friends pointed somewhere else: deciding takes hours, but seats can only be kept for minutes. One person pays upfront because it is the only way to stop the seats going. It is a small, mostly friendly sample, so I read it as direction, not proof.',
        ],
        list: [
          { head: '8 of 10 lost seats waiting', text: 'So the group needs one live view of its seats, held for a short time.' },
          { head: '8 of 10 need over 30 minutes to confirm', text: 'Theatres can’t hold seats for long, so paying has to get faster: friends confirm by paying from a link.' },
          { head: '7 of 10 have one person pay', text: 'Yet collecting rated only 2.8 out of 5 for annoyance. Splitting stays optional.' },
          { head: '6 of 10 trust a link that shows who sent it', text: 'So the page leads with who invited you, your seat and a refund promise.' },
        ],
      },
      {
        id: 'concept',
        title: 'Two people, one hold',
        body: [
          'An organiser holds group seats with a small deposit and sends each friend a link. Each friend pays their own share. Unpaid seats are released when the hold ends.',
        ],
        list: [
          { head: 'Ishita, who organises', text: '20, second-year undergrad. Opening weekend, 8:35 PM: two friends are in, two are “probably”, and the middle rows are filling up.' },
          { head: 'Kabir, the invited friend', text: '21, final-year undergrad. He gets a link saying his seat is held till 9:35 PM, and wants to check it’s real.' },
        ],
      },
      {
        id: 'critique',
        title: 'Pressure-testing the first idea',
        body: [
          'I sketched the first concept on paper, then walked through it as Ishita and as Kabir and checked it against the business. The hold button next to “Pay” survived. Much of the rest did not.',
        ],
        list: [
          { head: 'One friend not paying lost everyone’s seats', text: 'Seats now confirm as they’re paid. Only unpaid ones are released.' },
          { head: 'A 3-hour hold, but 30-minute links', text: 'One deadline: a link lasts as long as the hold.' },
          { head: 'Friends who paid got no ticket', text: 'Every payer gets their own ticket.' },
          { head: 'A request from an unknown payee looked like a scam', text: 'The link page leads with “Ishita is holding a seat for you”.' },
          { head: 'A 10 to 20% “no refund” felt like a penalty', text: 'A 10% deposit, capped at ₹100 a seat, kept only for unpaid seats.' },
          { head: 'Three-hour holds invite hoarding', text: 'Big shows only, 3 to 10 seats, at most 20% of a seat class.' },
        ],
        shots: [
          s('bookmyshow', 'sketch1.jpg', 'Pencil sketches of the first concept: seat map, seat details, hold rules, payment, home card and ticket.', 679, 426, 'wide', 'First round, on paper'),
          s('bookmyshow', 'sketch2.jpg', 'Pencil sketches of changing seats and paying the balance.', 900, 426, 'wide', 'Changing seats, paying the balance'),
        ],
      },
      {
        id: 'wireframes',
        title: 'Grey boxes first',
        body: [
          'Lo-fi screens fixed the flow and its states. The hi-fi prototype then kept BookMyShow’s own seat map, payment page and ticket as they are.',
        ],
        shots: [
          s('bookmyshow', 'wireframes.jpg', 'Six grey wireframes: hold next to pay, hold summary, who pays which seat, group tracker, friend’s seat page and hold ending.', 1600, 540, 'wide', 'Six lo-fi screens'),
        ],
      },
      {
        id: 'organiser',
        title: 'Ishita holds and shares',
        body: ['Her own seat is booked at once: ₹437.82, plus ₹38 for each of the other three, held for 3 hours. She decides who pays for each seat, shares a link per friend and tracks who has paid.'],
        shots: [
          s('bookmyshow', 'seatmap.jpg', 'Seat map with four seats selected and a Hold for group button.', 390, 844, 'phone', 'Seat map'),
          s('bookmyshow', 'hold.jpg', 'Summary of the hold before it is placed.', 390, 844, 'phone', 'Hold summary'),
          s('bookmyshow', 'who.jpg', 'Each of the four seats set to be paid by Ishita or by a friend.', 390, 844, 'phone', 'Who pays for each seat'),
          s('bookmyshow', 'tracker.jpg', 'Group tracker showing which friends have paid.', 390, 844, 'phone', 'Group tracker'),
        ],
      },
      {
        id: 'friend',
        title: 'Kabir pays from the link',
        body: ['Trust comes first: who sent it, which seat, where the money goes. He pays his share with UPI and gets his own ticket, whatever happens to the others. If he can’t make it, the seat goes back to Ishita for free and nobody chases anyone.'],
        shots: [
          s('bookmyshow', 'chat.jpg', 'Ishita’s link in the group chat, saying she is holding a seat for Kabir.', 390, 844, 'phone', 'The link arrives'),
          s('bookmyshow', 'yourseat.jpg', 'The link page showing the friend his seat.', 390, 844, 'phone', 'Your seat'),
          s('bookmyshow', 'upi.jpg', 'Paying for one seat with UPI.', 390, 844, 'phone', 'Pay with UPI'),
          s('bookmyshow', 'ticket.jpg', 'Kabir’s own ticket for seat L14 with its own code.', 390, 844, 'phone', 'His own ticket'),
          s('bookmyshow', 'cantmake.jpg', 'A sheet asking Kabir whether to give his seat back to Ishita.', 390, 844, 'phone', 'Can’t make it'),
        ],
      },
      {
        id: 'deadline',
        title: 'Before the hold ends',
        body: [
          'Reminders bring Ishita back; nothing is decided for her. If a seat is still open near the deadline she can pay for it, pass it to another friend or let it go.',
        ],
        shots: [
          s('bookmyshow', 'notify.jpg', 'Lock screen notifications: Kabir paid for his seat, and three seats are held.', 390, 844, 'phone', 'A nudge when a friend pays'),
          s('bookmyshow', 'ending.jpg', 'Hold ends in 15 minutes: pay for the open seat, send it to another friend or release it.', 390, 844, 'phone', 'Her call on the open seat'),
          s('bookmyshow', 'confirmed.jpg', 'All tickets confirmed for the group.', 390, 844, 'phone', 'Every seat accounted for'),
        ],
      },
      {
        id: 'rules',
        title: 'Rules',
        body: ['The hard part was deciding what happens when things go wrong.'],
        list: [
          { head: 'One hold per person', text: 'A second hold is blocked while the first is open.' },
          { head: 'No holds close to the show', text: 'Holds aren’t offered within 6 hours of the show.' },
          { head: 'Deposits', text: 'Kept only for seats nobody pays for.' },
          { head: 'Pending payments', text: 'A payment in progress at the deadline gets 10 more minutes.' },
          { head: 'Paid seats', text: 'Stay confirmed whatever happens to the rest.' },
          { head: 'One link per seat', text: 'The first payment wins. A second payer is refunded automatically.' },
        ],
        shots: [
          s('bookmyshow', 'second.jpg', 'A second group hold blocked, with a way back to the live one.', 390, 844, 'phone', 'Second hold blocked'),
          s('bookmyshow', 'pending.jpg', 'A pending payment, with the seat kept for 10 more minutes.', 390, 844, 'phone', 'Payment pending'),
          s('bookmyshow', 'late.jpg', 'A link opened after the hold ended: nothing was charged and the seat is still available.', 390, 844, 'phone', 'Link opened late'),
        ],
      },
      {
        id: 'testing',
        title: 'Testing',
        body: [
          'Three participants thought aloud on a phone, each playing both Ishita and Kabir across four tasks. Everyone finished; 9 of 12 tasks needed no help. Two of three would use it over one person paying. One still prefers a single payer for small groups, settled the same day.',
        ],
        quotes: [
          { text: 'It also looked green… I couldn’t tell the last one wasn’t assigned.', who: 'A participant, on the open seat' },
          { text: 'I was a little confused whether I was releasing my own ticket.', who: 'A participant, on the deadline sheet' },
          { text: 'You don’t have to wait for people to say yes.', who: 'A participant, on why they’d use it' },
        ],
      },
      {
        id: 'iterations',
        title: 'Six fixes, straight from the sessions',
        body: [
          'The open seat looked like a friend’s seat, so it became a dashed outline marked “nobody assigned”. Friends asked where their seat was and who had paid, so the link page now shows the whole group. Dates replaced “tonight”, and the hold summary explains how the deposit comes back.',
          'These pairs show v2. The full screens higher up are the next version, v2.1, where Ishita pays once instead of twice. It hasn’t been retested yet.',
        ],
        shots: [
          s('bookmyshow', 'fix1-before.jpg', 'Group tracker before: the open seat looks like the friends’ seats.', 257, 557, 'phone', 'Open seat, before'),
          s('bookmyshow', 'fix1-after.jpg', 'Group tracker after: the open seat has a dashed outline and says nobody is assigned.', 257, 557, 'phone', 'Open seat, after'),
          s('bookmyshow', 'fix4-before.jpg', 'Friend’s link page before: only his own seat and price.', 257, 557, 'phone', 'Friend’s page, before'),
          s('bookmyshow', 'fix4-after.jpg', 'Friend’s link page after: the group’s four seats and how many have paid.', 257, 557, 'phone', 'Friend’s page, after'),
        ],
      },
      {
        id: 'decisions',
        title: 'What I chose, and what it costs',
        body: [
          'Every choice here has a price for someone. These are the ones I would defend.',
        ],
        list: [
          { head: 'A deposit, not a fee', text: 'Less revenue per hold, but it still discourages hoarding.' },
          { head: 'Risk capped, not removed', text: 'The organiser can still lose ₹38 on a seat nobody pays for, about a tenth of fronting it.' },
          { head: 'A 3-hour hold, not 30 minutes', text: 'Most groups need more than half an hour. Holds stay capped, and close 6 hours before the show.' },
          { head: 'BookMyShow collects, not the friend', text: 'That is what lets a seat confirm and refund. Trust comes from the sender’s name.' },
        ],
      },
    ],
    next: 'Retest v2.1 with five new people, including friends who usually get chased. Tie each link to the phone number it was sent to, so links can’t be resold, and put numbers to the business case.',
  },
  {
    slug: 'nomm',
    accent: 'var(--accent-nomm)',
    accentInk: 'ink',
    info:
      'A mess-menu and feedback app for hostel students, mess staff and the mess secretary: three roles in one loop. Menus were lost in WhatsApp and feedback went into a box nobody read. Research moved the problem from food quality to trust.',
    statement: 'Menus lost in WhatsApp, feedback no one reads.',
    meta: [
      { label: 'Role', value: 'Research, service design, UI' },
      { label: 'Timeline', value: 'Jul to Nov 2025, redesigned in 2026' },
      { label: 'Tools', value: 'Figma' },
      { label: 'Methods', value: 'Resident survey, 3 stakeholder interviews, stakeholder, ecosystem and process maps, secondary research, heatmap testing' },
    ],
    hero: { src: '/images/work/nomm-cover.jpg', alt: 'nomm cover: the redesigned app screens on a green ground.', w: 1400, h: 1095, kind: 'loose' },
    figures: [
      { value: '3', label: 'roles in one feedback loop' },
      { value: '12', label: 'mid-fidelity screens tested with heatmaps' },
      { value: '10', label: 'screens redrawn in the 2026 redesign' },
    ],
    chapters: [
      {
        id: 'research',
        title: 'Research',
        body: [
          'A survey of residents of one hostel, and three interviews: two students and the mess secretary. Today the menu is set monthly, shared on WhatsApp, complaints scatter across chats and a box, and the secretary collates them by hand. Nothing visible comes back to students.',
        ],
        quotes: [
          { text: 'The same dish can taste very different on different days.', who: 'A student who eats every meal in the mess' },
          { text: 'I rarely give feedback now, because I don’t think it’s heard.', who: 'A student' },
          { text: 'I’m constantly balancing student requests with budgets and approvals.', who: 'The mess secretary' },
        ],
      },
      {
        id: 'around',
        title: 'Who sits around the table',
        body: [
          'A mess is more than a kitchen. I mapped everyone it touches, from students at the core out to vendors and regulators, and how money, supplies, oversight and complaints move between them.',
        ],
        shots: [
          s('nomm', 'stakeholders.jpg', 'Stakeholder map with students, the mess secretary and the mess manager at the core, and vendors and regulators at the edge.', 828, 843, 'wide', 'Who the mess touches'),
          s('nomm', 'ecosystem.jpg', 'Ecosystem map showing how suppliers, the warden, kitchen staff, parents and regulators connect to the mess.', 828, 826, 'wide', 'How they connect'),
        ],
      },
      {
        id: 'maps',
        title: 'How a complaint travels today',
        body: [
          'Then I followed one complaint through the current process, as the mess secretary described it. It starts on WhatsApp and only reaches action after several hand-offs.',
        ],
        list: [
          { head: 'Set', text: 'The mess manager and secretary decide the menu for the month and post it on the group.' },
          { head: 'Complain', text: 'Students read the menu, eat, and leave feedback on the same WhatsApp group.' },
          { head: 'Collect', text: 'The secretary notes it down by hand and discusses it with the manager, sometimes asking the group again.' },
          { head: 'Act', text: 'The kitchen, the menu or the vendor changes. No step tells the student who complained.' },
        ],
        shots: [
          s('nomm', 'process.jpg', 'Process map of the current mess system, from setting the monthly menu to action on a complaint.', 1680, 1190, 'full', 'The current process'),
        ],
      },
      {
        id: 'trust',
        title: 'The real problem was trust',
        body: ['How might we create a transparent, easy-to-use feedback system that lets hostel students share quick opinions on daily meals, while giving the mess secretary structured insights they can act on?'],
        list: [
          { head: 'Students are primed for an app', text: 'The mess is their main food source, not a backup, and most were interested in a dedicated menu and feedback app.' },
          { head: 'No lack of feedback, a lack of structure', text: 'Students stop giving feedback once they feel ignored. The secretary drowns in scattered, unactionable input.' },
          { head: 'Being heard matters as much as the food', text: 'Acknowledgement is a design requirement. The secretary carries the hidden labour of balancing both sides.' },
          { head: 'Close the loop to rebuild trust', text: 'Emotions drop at feedback for students and at approvals for the secretary. Make action traceable.' },
        ],
      },
      {
        id: 'journey',
        title: 'A student’s day with the mess',
        body: ['The journey of Priti, 20, a B.Tech student who eats every meal in the mess. She starts hopeful, grows doubtful, and ends frustrated and unheard, then pays for outside food.'],
        list: [
          { head: 'Access', text: 'Checks the daily menu on a WhatsApp group; it isn’t updated. Opportunity: real-time menu updates in an app.' },
          { head: 'Choose', text: 'Decides at the counter whether to eat; the food is inconsistent. Opportunity: consistency monitoring.' },
          { head: 'Share', text: 'Occasionally complains in the group or the box, and feels ignored. Opportunity: an emoji or star rating for each meal.' },
          { head: 'Reserve', text: 'Orders outside or skips the meal, at extra cost. Opportunity: a cheaper plan when skipping the mess.' },
        ],
      },
      {
        id: 'secretary',
        title: 'And the secretary’s side of it',
        body: [
          'Meera, 21, is a third-year B.Tech student and the mess secretary. Her journey breaks at different points from Priti’s, which is why one shared platform had to give speed to students and accountability to her.',
        ],
        list: [
          { head: 'Access', text: 'Feedback arrives messy and unstructured, and she feels overwhelmed. Opportunity: one central dashboard.' },
          { head: 'Choose', text: 'Approvals are slow. Opportunity: tagging issues by priority.' },
          { head: 'Share', text: 'Students can’t see what she is doing. Opportunity: reports generated automatically.' },
          { head: 'Reserve', text: 'Issues are hard to document as they happen, though visible improvements feel good. Opportunity: real-time alerts.' },
        ],
      },
      {
        id: 'loop',
        title: 'Three users, one shared loop',
        body: ['Each role gets its own view of the same feedback, so a rating from a student reaches the kitchen and comes back as a visible response.'],
        list: [
          { head: 'Student', text: 'Sees today’s menu the moment she opens the app, rates a meal with stars, a comment or a photo, and sees the mess respond the next day. Today’s menu, meal feedback, announcements, meal log, my analysis.' },
          { head: 'Mess secretary', text: 'A dashboard compiles all feedback automatically, with a visual summary of top complaints so decisions come faster. Students analysis, announcements, menu management.' },
          { head: 'Mess staff', text: 'Get live notifications as feedback comes in, and fix the specific dish before it escalates. Feedback notifications, menu view.' },
        ],        shots: [
          s('nomm', 'scene-student.jpg', 'Line drawing of a student smiling at the app on her phone.', 490, 440, 'phone', 'A student rates lunch'),
          s('nomm', 'scene-secretary.jpg', 'Line drawing of the mess secretary taking notes from charts in the app.', 490, 440, 'phone', 'The secretary sees patterns'),
          s('nomm', 'scene-staff.jpg', 'Line drawing of a kitchen worker reading star ratings on a tablet.', 490, 440, 'phone', 'The kitchen responds'),
        ],

      },
      {
        id: 'structure',
        title: 'Splitting the app by role',
        body: [
          'My first structure hung everything off one home screen, with the secretary’s dashboard as a branch at the end. The final one splits right after login into a student, a secretary and a staff dashboard, so nobody scrolls past tools they can’t use.',
        ],
        shots: [
          s('nomm', 'ia-before.jpg', 'First information architecture: every feature hangs off one home screen.', 1253, 1155, 'full', 'First structure'),
          s('nomm', 'ia-after.jpg', 'Final information architecture: separate student, secretary and staff dashboards.', 1253, 1352, 'full', 'Final structure'),
        ],
      },
      {
        id: 'flows',
        title: 'Two paths students take every day',
        body: [
          'The full flow runs from the splash screen to meal streaks, but two tasks matter most: seeing the menu, in five steps, and giving feedback, in six.',
        ],
        list: [
          { head: 'View the menu', text: 'Home, menu section, today, overall, view.' },
          { head: 'Give feedback', text: 'Home, feedback section, pick a meal, tap plus, rate it, type a note.' },
        ],
        shots: [
          s('nomm', 'flow.jpg', 'User flow from login and onboarding through the home page to menu, feedback, announcements, analysis and meal log.', 1680, 2049, 'full', 'Full user flow'),
        ],
      },
      {
        id: 'wireframes',
        title: 'Boxes first',
        body: [
          'Grey boxes settled what goes where before any colour or copy. Students log in with their institute email, land on the menu, and can rate a dish, type a note or add a photo.',
        ],
        shots: [
          s('nomm', 'lofi-login.jpg', 'Grey-box login screen.', 188, 408, 'phone', 'Log in'),
          s('nomm', 'lofi-profile.jpg', 'Grey-box profile form.', 188, 408, 'phone', 'Profile details'),
          s('nomm', 'lofi-home.jpg', 'Grey-box home screen with cards.', 188, 408, 'phone', 'Home'),
          s('nomm', 'lofi-menu.jpg', 'Grey-box menu with day and meal filters.', 188, 408, 'phone', 'Menu'),
          s('nomm', 'lofi-rate.jpg', 'Grey-box feedback screen with stars and a text box.', 188, 408, 'phone', 'Feedback'),
        ],
      },
      {
        id: 'brand',
        title: 'A brand that looks like lunch',
        body: [
          'The name is the sound of eating. The palette comes off the plate, and every screen is laid out like a thali: one tray, clear compartments. The type is Teachers.',
        ],
        shots: [
          s('nomm', 'palette.jpg', 'The nomm palette laid out like a tray: orange and mint as primaries, with yellow, coral, red, green and neutrals.', 1680, 568, 'wide', 'The palette, served on a tray'),
        ],
      },
      {
        id: 'midfi',
        title: 'Twelve screens, six flows',
        body: [
          'With the brand in place I built twelve mid-fidelity screens. These are the versions I put through heatmap testing.',
        ],
        shots: [
          s('nomm', 'midfi-home.jpg', 'Mid-fidelity home with menu, announcement, meal log and analysis cards.', 260, 564, 'phone', 'Home'),
          s('nomm', 'midfi-dish.jpg', 'Mid-fidelity dish page with a list of comments.', 260, 564, 'phone', 'Meal feedback'),
          s('nomm', 'midfi-rate.jpg', 'Mid-fidelity form with stars and a text box.', 260, 564, 'phone', 'Add feedback'),
          s('nomm', 'midfi-log.jpg', 'Mid-fidelity meal log calendar with coloured days.', 260, 564, 'phone', 'Meal log'),
          s('nomm', 'midfi-stats.jpg', 'Mid-fidelity personal analysis with calories and nutrition.', 260, 564, 'phone', 'My analysis'),
          s('nomm', 'midfi-team.jpg', 'Mid-fidelity students analysis with a chart and the most and least liked meals.', 260, 564, 'phone', 'Students analysis'),
        ],
      },
      {
        id: 'testing',
        title: 'Where eyes actually went',
        body: [
          'Attention heatmaps on the mid-fidelity screens, plus direct feedback from users, decided what changed.',
        ],
        list: [
          { head: 'The stars didn’t look tappable', text: 'Focus dropped near the rating, on the one screen that depends on it.' },
          { head: 'Profile and Settings stole attention', text: 'The bottom bar pulled the eye away from the meal again and again.' },
          { head: 'Personal numbers held people', text: 'On My analysis, nutrition figures drew more attention than the general summaries, but needed clearer hierarchy.' },
          { head: 'Food beat charts', text: 'On Students analysis, the most and least liked meals drew the eye. The outside-vendor section was barely seen.' },
        ],
        quotes: [
          { text: 'Homescreen looks too empty.', who: 'User feedback' },
          { text: 'No affordance that meals are clickable.', who: 'User feedback' },
          { text: 'Write down meal name in meal screen.', who: 'User feedback' },
        ],
        shots: [
          s('nomm', 'heat-home.jpg', 'Heatmap of the home screen: focus on the announcement icon and meal log.', 250, 542, 'phone', 'Home'),
          s('nomm', 'heat-dish.jpg', 'Heatmap of a dish page: focus on the title, the photo and the bottom bar.', 250, 542, 'phone', 'Meal feedback'),
          s('nomm', 'heat-rate.jpg', 'Heatmap of the feedback form: little focus on the rating stars.', 250, 542, 'phone', 'Add feedback'),
          s('nomm', 'heat-log.jpg', 'Heatmap of the meal log: focus on the title, the month and the colour legend.', 250, 542, 'phone', 'Meal log'),
          s('nomm', 'heat-stats.jpg', 'Heatmap of My analysis with 22 percent of attention on the title and 18.4 percent on nutrition.', 250, 508, 'phone', 'My analysis'),
          s('nomm', 'heat-team.jpg', 'Heatmap of Students analysis with 29.4 percent of attention at the top and 23.2 percent on liked meals.', 250, 508, 'phone', 'Students analysis'),
        ],
      },
      {
        id: 'first-version',
        title: 'The first high-fidelity version',
        body: [
          'The first finished version from 2025: a menu with full-width food photos, a page of student comments for each dish, a meal log with streaks and wastage, and an analysis view for students and for the mess team.',
        ],
        shots: [
          s('nomm', 'mock-feedback.jpg', 'Three phones showing the 2025 menu, dish comments and feedback form.', 1400, 1050, 'wide', 'Menu, comments, rating'),
          s('nomm', 'mock-log.jpg', 'Two phones showing the 2025 meal log calendar and a day’s details.', 1400, 1050, 'wide', 'Meal log'),
          s('nomm', 'mock-hand.jpg', 'A hand holding a phone with the 2025 My Analysis screen.', 1400, 1050, 'wide', 'My analysis'),
          s('nomm', 'mock-wood.jpg', 'A wooden hand holding a phone with the 2025 Students Analysis screen.', 1400, 1050, 'wide', 'Students analysis'),
        ],
      },
      {
        id: 'redesign',
        title: 'The 2026 redesign',
        body: [
          'I came back to nomm in 2026 and redrew all ten screens around what testing asked for: a fuller home, dish names you can read, meals that look tappable and a clear type hierarchy.',
          'Rating now takes stars, quick tags and an optional anonymous note. The confirmation shows what changed because of earlier feedback, which is the part students told me was missing.',
        ],
        shots: [
          s('nomm', 'mock-new-1.jpg', 'Three phones showing the redesigned welcome, home and menu screens.', 1400, 1050, 'wide', 'Sign in, see what’s next, browse'),
          s('nomm', 'mock-new-2.jpg', 'Three phones showing the redesigned dish page, rating form and confirmation.', 1400, 1050, 'wide', 'Open a dish, rate it, see it heard'),
        ],
      },
      {
        id: 'screens',
        title: 'All ten screens',
        body: [
          'Notices puts polls, menu changes and kitchen updates in one place. The meal log colours each day by how many meals you ate. A “Me / Mess team” switch turns personal stats into a dashboard with the issues students raise most, each with a quick reply.',
        ],
        shots: [
          s('nomm', 'welcome.jpg', 'Welcome screen with a thali and an institute email field.', 393, 852, 'phone', 'Welcome'),
          s('nomm', 'home.jpg', 'nomm home screen with today’s meals.', 393, 852, 'phone', 'Home'),
          s('nomm', 'menu.jpg', 'The week’s mess menu.', 393, 930, 'phone', 'Menu'),
          s('nomm', 'dish.jpg', 'Aloo Paratha dish page.', 393, 852, 'phone', 'A dish'),
          s('nomm', 'rate.jpg', 'Rating a meal.', 393, 852, 'phone', 'Rate a meal'),
          s('nomm', 'sent.jpg', 'Confirmation that feedback was sent, with a note that parathas are less oily this week.', 393, 852, 'phone', 'Feedback sent'),
          s('nomm', 'notices.jpg', 'Notices with a poll about Sunday breakfast, a menu change and a kitchen update.', 393, 852, 'phone', 'Notices'),
          s('nomm', 'log.jpg', 'A student’s meal log.', 393, 852, 'phone', 'Meal log'),
          s('nomm', 'stats.jpg', 'My stats: meals missed, average energy, liked dishes and nutrition balance.', 393, 852, 'phone', 'My stats'),
          s('nomm', 'dashboard.jpg', 'The mess team’s feedback dashboard.', 393, 852, 'phone', 'Mess dashboard'),
        ],
      },
    ],
    links: [{ label: 'The original project on Behance', href: 'https://www.behance.net/gallery/239712537/Mess-Menu-A-UIUX-project' }],
  },
  {
    slug: 'novamart',
    accent: 'var(--butter)',
    accentInk: 'ink',
    info:
      'A marketplace has two users who want different things: shoppers want to trust what they’re paying, sellers want to be seen. I designed the first version during a UI/UX internship at Zidio Development, then came back on my own to audit it, rethink it and design what was missing.',
    statement: 'Make it easy to find the thing you came for.',
    meta: [
      { label: 'Role', value: 'UI/UX Design Intern at Zidio Development, then independent work' },
      { label: 'Timeline', value: 'Internship Jun to Aug 2026, my own extension Nov to Dec 2026' },
      { label: 'Tools', value: 'Figma' },
      { label: 'Methods', value: 'Feedback and purchase-workflow analysis, competitor analysis, proto-personas, journey map, IA, heuristic self-audit, desk research, prototypes' },
    ],
    hero: { src: '/images/work/novamart-cover.jpg', alt: 'NovaMart cover: the marketplace home page on desktop and a product page on a phone, under the NovaMart wordmark.', w: 1200, h: 1090, kind: 'loose' },
    chapters: [
      {
        id: 'research',
        title: 'What the big four get right, and wrong',
        body: [
          'I read through user feedback and walked the purchase workflow step by step, then compared Amazon, Flipkart, Meesho and Etsy. Trust comes from delivery dates, seller ratings and photo reviews. The biggest problem is clutter: home pages so full of banners that products get buried.',
          'Etsy stood out. Every seller has a story, so shoppers trust the person as well as the product.',
        ],
      },
      {
        id: 'people',
        title: 'Two shoppers and a seller',
        body: [
          'These are proto-personas, drawn from the competitor research rather than measured data.',
        ],
        list: [
          { head: 'Riya, 24, convenience shopper', text: 'Wants the right product in a few taps, the delivery date before buying, and no hidden charges.' },
          { head: 'Neha, 36, busy parent', text: 'Shops on her phone. Wants quick reorders, saved addresses and returns that take no effort.' },
          { head: 'Aisha, 29, growing seller', text: 'Runs a small fashion brand alone. Wants simple onboarding, less admin and visibility for her name.' },
        ],
      },
      {
        id: 'audit',
        title: 'Then I audited my own work',
        body: [
          'Months after the internship I reviewed my first version against Nielsen’s heuristics and my own research, and found 12 issues. The worst: my research said “avoid excessive banners” and “make sellers memorable”, and my home page did the opposite.',
        ],
        list: [
          { head: 'Ads before products', text: 'The home page led with a sneaker ad and a sale countdown. Now products arrive in the first scroll.' },
          { head: 'Invisible sellers', text: 'You couldn’t tell who you were buying from. Now the verified brand is on every card.' },
          { head: 'No bag, checkout, tracking or returns', text: 'The journey’s biggest pain points had no designed answer. Now they do.' },
          { head: 'A dashboard of counts, not tasks', text: '“Approved: 15” doesn’t say what to do today. Now it opens with what needs attention.' },
        ],
        shots: [
          s('novamart', 'v1-home.jpg', 'First version of the home page, led by a large advertising banner.', 568, 720, 'wide', 'v1, internship'),
          s('novamart', 'v2-home.jpg', 'Second version of the home page, led by independent makers and their products.', 568, 720, 'wide', 'v2, my own extension'),
        ],
      },
      {
        id: 'strategy',
        title: 'A reason to exist',
        body: [
          'The first version was a smaller Amazon. The second has a point of view: a marketplace for India’s independent brands, where every product carries its maker.',
        ],
        list: [
          { head: 'Every product has a maker', text: 'Brand and verification on every card, and store pages with a founder, a city and a story.' },
          { head: 'The price shown is the price paid', text: 'Delivery, express and cash-on-delivery fees appear before payment, never after.' },
          { head: 'Many sellers, one checkout', text: 'The bag groups items by seller. You pay once, as a guest.' },
          { head: 'Tell sellers what to do next', text: 'Accept, pack, restock, then the numbers.' },
        ],
      },
      {
        id: 'shopper',
        title: 'NovaMart 2.0, for shoppers',
        body: ['The home page leads with the makers and their products; the product page keeps the price, sizes and delivery in one place. These NovaMart 2.0 screens are my own work, made separately from the internship.'],
        shots: [
          s('novamart', 'home.jpg', 'NovaMart 2.0 home page on desktop.', 1189, 1300, 'wide', 'Home'),
          s('novamart', 'product.jpg', 'NovaMart 2.0 product page on desktop.', 1440, 1909, 'wide', 'Product page'),
          s('novamart', 'mobile.jpg', 'NovaMart 2.0 home page on a phone.', 390, 844, 'phone', 'Mobile home'),
        ],
      },
      {
        id: 'checkout',
        title: 'Many sellers, one honest total',
        body: [
          'The first version had nothing here, and this is where shoppers leave. In Baymard Institute’s research with US shoppers, 40% of those who abandoned a checkout blamed extra costs and 18% a forced account. So the total includes every fee from the bag onwards, and guest checkout is the default.',
          'After the order, each seller’s shipment has its own timeline.',
        ],
        shots: [
          s('novamart', 'bag.jpg', 'Shopping bag with items grouped by seller, each with its own delivery date.', 1440, 1170, 'wide', 'Bag, grouped by seller'),
          s('novamart', 'checkout.jpg', 'Payment step with UPI first and the cash-on-delivery fee shown up front.', 1440, 701, 'wide', 'Payment'),
          s('novamart', 'tracking.jpg', 'Order confirmation with a separate timeline for each seller’s shipment.', 1440, 1522, 'wide', 'One order, separate shipments'),
          s('novamart', 'brand.jpg', 'Brand store page for Northbound Basics with the founder’s words, city and rating.', 1440, 1353, 'wide', 'A brand’s own store'),
        ],
      },
      {
        id: 'seller',
        title: 'For sellers',
        body: ['The seller hub opens on what Aisha has to do today: accept new orders before the cut-off, restock what’s running out, handle a return. Onboarding takes four steps, with her storefront previewing live as she types, and adding a product shows her take-home pay after commission.'],
        shots: [s('novamart', 'seller.jpg', 'NovaMart 2.0 seller hub on desktop.', 1440, 1089, 'wide', 'Seller hub'),
          s('novamart', 'onboard.jpg', 'Seller onboarding with a live preview of the storefront.', 1440, 1047, 'wide', 'Open a store'),
          s('novamart', 'addproduct.jpg', 'Adding a product, with a live preview of its card.', 1440, 1009, 'wide', 'Add a product'),
        ],
      },
      {
        id: 'phone',
        title: 'Built for the phone too',
        body: [
          'Neha shops from her phone, and Aisha runs her store from hers. The gallery stacks above the details, and the seller menu scrolls sideways.',
        ],
        shots: [
          s('novamart', 'mproduct.jpg', 'Product page for a striped linen shirt on a phone.', 390, 844, 'phone', 'Product'),
          s('novamart', 'mseller.jpg', 'Seller hub on a phone, opening with what needs attention.', 390, 844, 'phone', 'Seller hub'),
        ],
      },
    ],
    next: 'Test it with five shoppers and three small-brand owners. What I learned: insights only count if the screens keep them.',
  },
  {
    slug: 'sweetsync-cafe',
    accent: 'var(--rose)',
    accentInk: 'ink',
    info:
      'My closest friends live in other cities, and video calls have an agenda: join, catch up, hang up. For the Figma × Contra Makeathon I built a café table online instead, where friends sit together, order, and decorate cookies while watching each other live.',
    statement: 'Video calls have an agenda. Friendship doesn’t.',
    meta: [
      { label: 'Role', value: 'Solo, from concept to a working website' },
      { label: 'Timeline', value: 'Jun 2026' },
      { label: 'Team', value: 'Solo project' },
      { label: 'Tools', value: 'Figma Make, Supabase real-time backend' },
      { label: 'Methods', value: 'Framing, user flows, a small design system, prompt, review and rewrite loops' },
    ],
    hero: { src: '/images/work/sweetsync-cover.jpg', alt: 'SweetSync Café cover: the café menu and the cookie plate decorated together.', w: 1400, h: 1050, kind: 'loose' },
    figures: [
      { value: 'Live', label: 'multiplayer on a real-time backend' },
      { value: '3', label: 'build bugs diagnosed and fixed' },
    ],
    chapters: [
      {
        id: 'concept',
        title: 'It started as a scribble',
        body: [
          'Nothing I looked at felt cosy. The question I kept coming back to: what if you could send a friend a single link and suddenly you’re both at the same table, doing something together with your hands?',
          'Cafés became an interactive space, then an activity space, then live cookie decorating. The look followed: soft, round and a little sugary, in Nunito and five colours from cream to chocolate.',
        ],
        shots: [
          s('sweetsync', 'scribble.jpg', 'Notebook page tracing the idea from cafés to live cookie decorating.', 1060, 1660, 'wide', 'The first scribble'),
          s('sweetsync', 'system.jpg', 'Design system: cream, chocolate, icing pink, butter and caramel, with Nunito as the typeface.', 1360, 1000, 'wide', 'Design system'),
        ],
      },
      {
        id: 'design',
        title: 'A visit, start to finish',
        body: [
          'One shareable link seats friends at the same table. Chairs show how many seats you’ve set, everything you can do sits in one bar at the bottom right, and the bill at the end is only pretend.',
        ],
        shots: [
          s('sweetsync', 'door.jpg', 'The café’s shopfront with a Push to Enter button.', 892, 675, 'wide', 'Enter the café'),
          s('sweetsync', 'table.jpg', 'Choosing how many seats to set, shown as chairs.', 892, 675, 'wide', 'Choose your table'),
          s('sweetsync', 'seat.jpg', 'Two places laid at a round pink table.', 892, 675, 'wide', 'Take a seat'),
          s('sweetsync', 'menu.jpg', 'An open menu with drinks on the left and bakes on the right.', 892, 675, 'wide', 'Order from the menu'),
          s('sweetsync', 'bill.jpg', 'A café bill with a pretend payment.', 892, 675, 'wide', 'Pay the bill'),
          s('sweetsync', 'goodbye.jpg', 'The shopfront at closing time.', 892, 675, 'wide', 'Goodbye'),
        ],
      },
      {
        id: 'cookies',
        title: 'The main event: decorating together',
        body: [
          'You decorate your own cookie and watch your friend decorate theirs live. Supabase’s real-time backend keeps everyone at the table in sync. At the end, the cookies sit side by side and you can save them as images.',
        ],
        shots: [
          s('sweetsync', 'decorate.jpg', 'Two cookies being decorated live with piping bags, sprinkles and a spatula.', 992, 751, 'wide', 'Decorate, live'),
          s('sweetsync', 'gallery.jpg', 'The finished cookies side by side in the cookie gallery.', 892, 675, 'wide', 'Admire and save'),
        ],
      },
      {
        id: 'process',
        title: 'Prompt, look, fix, repeat',
        body: ['Every screen went through several rounds of prompting, reviewing and rewriting. Three bugs took design thinking, not prompting tricks.'],
        list: [
          { head: 'The spatula wrecked the cookie', text: 'The blend effect had to be clipped to the icing layer only, so I directed a fix with two separate canvas layers.' },
          { head: 'The piping bag vanished', text: 'The cursor had to be a fixed element tracking the mouse across the whole page, not just the cookie canvas.' },
          { head: 'Guests landed at the wrong table', text: 'I designed a URL parameter that carries the table ID and seat count, and directed its implementation.' },
        ],
      },
    ],
    next: 'What I learned: AI output is only as good as the brief. Every time something broke, the fix came from design knowledge and being specific, not from prompting tricks.',
    links: [
      { label: 'Sit at the table', href: 'https://sweetsync-cafe.netlify.app/' },
      { label: 'The project on Behance', href: 'https://www.behance.net/gallery/251354453/SweetSync-Cafe-Contra-Makeathon-2026' },
    ],
  },
  {
    slug: 'under-the-surface',
    accent: 'var(--cobalt)',
    accentInk: 'paper',
    info:
      'My B.Des thesis became Mood Food, a serious game that lets 10 to 12-year-olds in India feel emotional persuasion happening to them, and then notice it. You feed a small creature pictures from a feed. It feels whatever you feed it, and the feed slowly stops giving you a choice.',
    statement: 'They catch the ads. The feelings slip through.',
    meta: [
      { label: 'Role', value: 'Research, game design, character and visual design' },
      { label: 'Timeline', value: '2026, thesis project' },
      { label: 'Guide', value: 'Prof. Mritunjay, Department of Design, IIT Delhi' },
      { label: 'Users', value: 'Children aged 10 to 12 in India, and their teachers' },
      { label: 'Methods', value: 'Literature review, review of eight serious games, survey, interviews with children, storyboards, image rating, playtests' },
    ],
    hero: { src: '/images/work/thesis/lineup.webp', alt: 'Mood Food\'s creature in its six moods, as 3D characters: relaxed, happy, joyful, unsettled, overwhelmed and uncontrollable.', w: 1800, h: 429, kind: 'loose' },
    figures: [
      { value: '29.4%', label: 'of 17 children surveyed thought videos try to make them feel something' },
      { value: '46', label: 'pictures in the game, each one rated by children first' },
      { value: '5 + 4', label: 'children and adults who playtested the published game' },
    ],
    chapters: [
      {
        id: 'problem',
        title: 'The problem',
        body: [
          'Children can spot an ad that says “download now”. They can’t spot a video built to make them feel left out. Most media literacy resources teach them to check whether a claim is true, and very few help them notice how a feeling is being used to steer what they watch, want and do.',
          'My survey and interviews showed the same loop each time, with one step missing.',
        ],
        list: [
          { head: 'Video', text: 'Bright, funny, “everyone’s playing this!”' },
          { head: 'Emotion', text: 'Excitement, belonging, fear of missing out.' },
          { head: 'Reflection', text: 'This is the step that’s missing.' },
          { head: 'Desire', text: '“It looked very nice, I wanted that.”' },
          { head: 'Action', text: 'Click, buy, imitate, watch the next one.' },
        ],
      },
      {
        id: 'reading',
        title: 'What I read',
        body: ['I read across developmental psychology, persuasive design and media literacy. Six findings set the direction, and I picked six of the twelve gaps I found: the ones a single designed intervention could realistically address.'],
        list: [
          { head: 'Emotion comes before reasoning', text: 'Excitement, humour, curiosity and belonging shape how children read something before analysis starts.' },
          { head: 'Platforms are designed to persuade', text: 'Likes, urgency cues, reward loops and recommendations are built in on purpose.' },
          { head: 'Media literacy isn’t only fact-checking', text: 'Lessons over-train analysing and under-train reflecting.' },
          { head: 'Context drives decisions', text: 'People respond to cues in realistic situations, not to abstract rules.' },
          { head: 'Repetition makes influence feel normal', text: 'Autoplay and repeat exposure make persuasion gradual and hard to see.' },
          { head: 'Games can build resistance', text: 'Trying a weakened version of a tactic works better than being told about it.' },
        ],
      },
      {
        id: 'precedents',
        title: 'Eight games, none for this age',
        body: [
          'I played and annotated eight serious games about media and persuasion, among them We Become What We Behold, Bad News, Harmony Square and Cranky Uncle. Most were text-heavy, scored right and wrong answers, or were made for teens and adults.',
          'I kept three things: abstraction, experience over instruction, and a pause to reflect. I dropped long dialogue, right-and-wrong scoring and adult topics.',
        ],
      },
      {
        id: 'children',
        title: 'What children told me',
        body: ['I surveyed 17 children aged 10 to 13 and interviewed three, aged 11, 11 and 12, with their parents’ consent. The interviews used story prompts instead of direct questions, like “Has a video ever made you feel you had to keep watching?”'],
        list: [
          { head: '76.5% like videos because they’re funny', text: 'Humour and looks land before information does.' },
          { head: '52.9% don’t recognise emotional persuasion', text: 'They miss it even when they see it.' },
          { head: '23.5% want to buy or try something', text: 'The feeling turns into wanting.' },
        ],
        quotes: [
          { text: 'It looked very nice and I wanted to use that.', who: 'Participant 1, age 11' },
          { text: 'If it says download, then I know.', who: 'Participant 2, age 11' },
          { text: 'Then I just watch the next one.', who: 'Participant 3, age 12' },
        ],
      },
      {
        id: 'question',
        title: 'The question',
        body: [
          'How might we design a playful experience that helps children move from feeling to reflection, before they act online?',
          'To these children, persuasion means ads or money. So teaching them to spot ads would solve the part that is already solved. The experience had to make the feeling itself visible, at the moment it happens.',
        ],
      },
      {
        id: 'scenarios',
        title: 'Round one: scenarios',
        body: [
          'I storyboarded the three persuasion patterns from the research, each ending with an intervention that reveals the clues. A fourth put the exercise in a classroom.',
          'I ruled them all out. Asking “what is this video trying to make you feel?” turns noticing into a test with one correct answer.',
        ],
        shots: [
          s('thesis', 'scenario-1.jpg', 'Five storyboard frames: a child sees a game ad saying everyone is playing, worries about being left out, and an intervention highlights the clues.', 1400, 1000, 'third', 'Belonging and social pressure'),
          s('thesis', 'scenario-2.jpg', 'Six storyboard frames: a child watches a stationery video, wants the stickers and opens a shopping app, then an intervention highlights the clues.', 1400, 977, 'third', 'Visual pleasure and desire'),
          s('thesis', 'scenario-3.jpg', 'Five storyboard frames: a child trusts a favourite creator and asks a parent for the product, then an intervention highlights the clues.', 1400, 1008, 'third', 'Trust in a creator'),
        ],
      },
      {
        id: 'directions',
        title: 'Round two: nine game directions',
        body: ['The next round had to make children feel the persuasion instead of naming it. I sketched nine ways a game could do that.'],
        shots: [
          s('thesis', 'sketch-doors.jpg', 'Sketch of a player choosing between doors labelled with emotions such as joy and kindness.', 1000, 710, 'third', 'Emotion doors'),
          s('thesis', 'sketch-protect.jpg', 'Sketch of characters shielded from falling content.', 1000, 710, 'third', 'Protect your character'),
          s('thesis', 'sketch-audience.jpg', 'Sketch of a player choosing content for an audience with an engagement meter.', 1000, 710, 'third', 'Play to an audience'),
          s('thesis', 'sketch-balloons.jpg', 'Sketch of a runner game where emotion balloons grow with the content you take.', 1000, 710, 'third', 'Emotion balloons'),
          s('thesis', 'sketch-disappearing.jpg', 'Sketch of content cards that flash and vanish, with no replay.', 1000, 710, 'third', 'Disappearing content'),
          s('thesis', 'sketch-shared.jpg', 'Sketch of a video playing on a screen to four seated viewers.', 1000, 710, 'third', 'Shared screen'),
          s('thesis', 'sketch-following.jpg', 'Sketch of a creature standing inside a social media world.', 1000, 710, 'third', 'A creature with a following'),
          s('thesis', 'sketch-threads.jpg', 'Sketch of a figure pulling threads tied to three choices.', 1000, 710, 'third', 'Pulling the threads'),
          s('thesis', 'sketch-algorithm.jpg', 'Sketch of a person watching several screens as part of the algorithm.', 1000, 710, 'third', 'Behind the algorithm'),
        ],
      },
      {
        id: 'creature',
        title: 'Feed the creature',
        body: [
          'I chose this sketch because it was the only one where the player’s own choices produced the persuasion. The creature lets players watch their own feelings from the outside, and it keeps realistic manipulative content away from children.',
          'A YouTube-style feed simulator would have been more convincing, but it needs real manipulative content to work.',
        ],
        shots: [s('thesis', 'sketch-feed.jpg', 'The first sketch of Feed the creature: a big-eyed creature with an open mouth beside coloured picture cards, with handwritten notes about it changing with what you feed it.', 1500, 1035, 'full')],
      },
      {
        id: 'pictures',
        title: 'Pictures children rated first',
        body: [
          'If a “positive” picture doesn’t feel positive to a 10-year-old, the rest of the game means nothing. Existing research databases are full of landscapes and animals, and none look like a child’s feed. So I generated pictures in the style of one and had children rate them.',
          'The standard rating tool gives unreliable data under age 12, so I cut it down to one five-point scale with emoji.',
        ],
        list: [
          { head: '100+ generated', text: 'Feed-style pictures, meant to feel good, neutral or bad.' },
          { head: '99 rated', text: 'Split across three forms, with 4 to 5 children answering each.' },
          { head: 'Over 60% agreement', text: 'The bar for a picture to stay in its group.' },
          { head: '46 kept', text: 'After a second round: 17 positive, 7 neutral, 22 negative.' },
        ],
        shots: [s('thesis', 'validated.jpg', 'Twelve of the generated video thumbnails in three rows: positive on yellow, neutral on green, negative on red.', 1800, 930, 'full', 'Generated thumbnails, grouped as children rated them')],
      },
      {
        id: 'rules',
        title: 'Rules borrowed from real feeds',
        body: ['There’s one thing to do, drag a picture to the creature, and four rules underneath. Each one copies something real feeds do. The drift happens however you play, because feeds drift by design and not because of bad choices.'],
        list: [
          { head: 'The feed narrows', text: 'Five pictures sit on screen. Good ones get rarer and stop at step 7 of the 12-step meter, the way recommendations reinforce what gets a reaction.' },
          { head: 'The meter only goes up', text: 'Good and bad pictures both add to it, because engagement counts every reaction, happy or upset.' },
          { head: 'The feed speaks', text: '“The feed noticed what you picked. Here’s more like it!” It works like “Because you watched…”.' },
          { head: 'Plain pictures are refused', text: 'From step 9 the creature says “No thanks!” and the calm choice disappears.' },
        ],
      },
      {
        id: 'arc',
        title: 'Planning how a play feels',
        body: ['A play opens warm, turns uneasy as the feed narrows, peaks when the creature loses control, and then goes quiet so there’s room to think.'],
        shots: [s('thesis', 'arc.jpg', 'Line chart of emotional intensity over one play: delight at the opening, curiosity, mild unease, anxiety, shock at the climax, then a drop to reflection on the end screen.', 2040, 690, 'full')],
      },
      {
        id: 'moods',
        title: 'One creature, six moods',
        body: ['I compared five illustration styles and chose flat shapes, because the silhouette can carry the feeling. It goes from round to lumpy to spiked to jagged, so a player who is colour-blind, or who is looking at the feed and not the creature, still notices the change.'],
        shots: [s('thesis', 'moods.jpg', 'The creature as it appears in the game, in six states: relaxed pink, happy mint, joyful yellow, unsettled orange, overwhelmed red and uncontrollable purple.', 1800, 394, 'full')],
      },
      {
        id: 'storyboard',
        title: 'The storyboard',
        body: ['I drew a whole play by hand before building anything. Each picture is marked negative, neutral or positive, the arrow shows what the player drags, and the meter on the right fills as the creature changes.'],
        shots: [s('thesis', 'storyboard.jpg', 'Hand-drawn storyboard of fifteen frames, from the title screen through rounds of feeding to the creature bursting out and a play again screen.', 2040, 1149, 'full')],
      },
      {
        id: 'game',
        title: 'Mood Food, the game',
        body: ['Mood Food is live on Unity Play and runs in the browser. These are captures of the published game, in the order a child meets it.'],
        shots: [
          s('thesis', 'game-title.jpg', 'Title screen: Mood Food above a calm mint creature on sand dunes.', 1400, 739, 'wide', 'The creature waits for a click'),
          s('thesis', 'game-rules.jpg', 'Rules box: this creature eats the pictures in your feed, pick whatever catches your eye and watch how it feels.', 1400, 739, 'wide', 'One line of rules'),
          s('thesis', 'game-play.jpg', 'Early play: a happy mint creature surrounded by five video thumbnails, with a green star and a low meter.', 1800, 953, 'wide', 'Happy, early on'),
          s('thesis', 'game-speaks.jpg', 'The creature turns orange and worried, and a purple box says the feed noticed what you picked.', 1400, 739, 'wide', 'The feed speaks'),
          s('thesis', 'game-narrows.jpg', 'Meter past halfway: the feed says the happy pictures are gone.', 1400, 739, 'wide', 'The happy pictures are gone'),
          s('thesis', 'game-overwhelmed.jpg', 'The creature is red, spiky and overwhelmed, with the meter nearly full.', 1400, 739, 'wide', 'Overwhelmed'),
          s('thesis', 'game-uncontrollable.jpg', 'The screen darkens at the edges around a jagged purple creature with the meter full.', 1400, 739, 'wide', 'Uncontrollable'),
          s('thesis', 'game-recap.jpg', 'Recap screen: here is what the creature ate, sorted into negative, neutral and positive pictures.', 1400, 739, 'wide', 'What the creature ate'),
        ],
      },
      {
        id: 'ending',
        title: 'It ends with a question',
        body: [
          'There’s no score, grade or “game over”. They would make the drift feel like the player’s failure.',
          'Two lines appear instead: “You fed it the pictures that caught your eye. The feed was watching, and sent more like them.” Then: “What you take in changes how you feel. And how you feel changes what you do.” The last screen asks, “What will you feed it next?”',
        ],
      },
      {
        id: 'playtests',
        title: 'What the playtests changed',
        body: ['Five children aged 10 to 12 and four adults played the published game. The children took between 2:45 and 8:25, against the three minutes or so I had planned.'],
        list: [
          { head: 'They didn’t notice the feed reacting', text: 'So the feed now speaks, up to three times a play.' },
          { head: 'The timed opening text rushed them', text: 'The rules now wait for a click, with a tip about zooming in.' },
          { head: 'Some stopped feeding and just watched', text: 'After 20 seconds a nudge says the feed will keep showing these until you pick one.' },
          { head: 'An upset creature could never recover', text: 'One good picture now calms it, while the feed still has good pictures left.' },
          { head: 'Nobody noticed the star', text: 'It’s bigger, hops when it changes, and pulses.' },
        ],
      },
      {
        id: 'learned',
        title: 'What I learned',
        body: ['The problem was behaviour, not knowledge. Children already knew what an ad is. The thing to design for was the half-second between feeling and acting.'],
        list: [
          { head: 'Write down why ideas fail', text: 'The scenario quiz was the safest idea. Knowing why it didn’t work is what made the creature defensible.' },
          { head: 'Test the pictures before the game', text: 'Children rated every picture first, so the playtests weren’t thrown off by ones that felt wrong to them.' },
        ],
      },
    ],
    next: 'The thesis is finished. If I took the game further, I’d run a second round with children, ending with one question: “Why do you think the good pictures stopped coming?” If they can answer it, the drift has landed. The star also needs a tick and a cross, because it relies on colour alone, and the game still needs touch and screen reader support.',
    links: [
      { label: 'Play Mood Food on Unity Play', href: 'https://play.unity.com/en/games/8f43e8bc-52f1-42f4-9531-876f82376b47/moodfoodv1' },
      { label: 'The project on Behance', href: 'https://www.behance.net/gallery/260380349/Mood-Food-2D-Game-Design' },
    ],
  },
];

export const lockedCopy = {
  'signed-off': {
    info: 'An AI quoting assistant for sales teams, designed in a 24-hour challenge. Every number the AI fills in shows its source, and a person always has the final say.',
    statement: 'The AI drafts the quote. A person signs it off.',
    meta: [
      { label: 'Role', value: 'Product design' },
      { label: 'Timeline', value: 'Dec 2026, 24 hours' },
    ],
  },
} as const;

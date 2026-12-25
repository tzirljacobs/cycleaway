// Load the demo independently so it never initializes Supabase or Stripe.
if (window.location.pathname.replace(/\/$/, '') === '/demo') {
  import('./demo.jsx');
} else {
  import('./rental.jsx');
}

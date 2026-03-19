# Build Assumptions

- The current live site at `https://annobeautysalon.ie` is the strongest available source of brand cues, service mix, phone number, address, Facebook URL, and booking link, so this draft preserves those signals where possible.
- The intake owner email is `hello@annos.ie`; this draft uses that as the primary website contact email and treats the older Gmail address on the current site as a legacy contact that should be confirmed before production launch.
- The main conversion goal is lead generation plus direct online booking, based on the intake note "Generate more qualified leads" and the existing Phorest booking flow.
- The target audience is local customers in Carlow and nearby areas looking for hair and beauty services, especially colour, balayage, extensions, brows/lashes, and general salon appointments.
- No production domain was provided, so deployment-ready domain configuration is left as a follow-up step.
- No CRM account id was provided, so production organisation provisioning should use the onboarding flow if it is completed later.
- No approved brand pack was supplied, so the design direction is derived from the current site: warm blush pink, charcoal, soft ivory, a dark-overlay hero, salon photography, and elegant editorial typography.
- The existing font direction is worth keeping. This draft preserves the same main pairing direction with `Playfair Display` for headings and `Open Sans` for body copy.
- No final service menu or pricing list was provided, so service sections focus on categories and outcomes rather than exact price points.
- No portal form metadata or destination endpoint was supplied for this turn, so the contact route is implemented as a server-side draft endpoint with environment placeholders for later portal wiring.

# Open Questions

- Confirm the public-facing contact email to display on launch: `hello@annos.ie` or `annobeautyhair14@gmail.com`.
- Confirm whether all current services are still active and whether any additional categories should appear on the services page.
- Confirm whether the production domain will remain `annobeautysalon.ie` or change.
- Confirm whether the current logo image from the live site is approved for reuse in the replacement build.

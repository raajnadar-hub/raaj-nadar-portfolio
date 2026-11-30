# Deployment checklist

- [ ] Create/choose the Cloudflare Pages project for the Raaj Nadar portfolio.
- [ ] Create D1 database `raaj-nadar-cms`.
- [ ] Apply `schema.sql` and `seed.sql`.
- [ ] Configure Pages D1 binding `DB`.
- [ ] Configure Workers AI binding `AI`.
- [ ] Set `ADMIN_EMAILS`.
- [ ] Protect `/admin/*` and `/api/admin/*` with Cloudflare Access.
- [ ] Deploy.
- [ ] Confirm public page renders with CMS content.
- [ ] Confirm non-admin receives 401 on `/api/admin/content`.
- [ ] Confirm authorized admin can load and save content.
- [ ] Confirm AI assistant produces draft text.
- [ ] Test mobile layout and all external links.

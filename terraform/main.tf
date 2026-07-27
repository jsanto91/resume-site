resource "cloudflare_workers_custom_domain" "site" {
  account_id = var.cloudflare_account_id
  zone_id    = var.cloudflare_zone_id

  hostname = "jsanto.net"
  service  = "personal-site"
}

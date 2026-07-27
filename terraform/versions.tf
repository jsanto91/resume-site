terraform {
  required_version = "~> 1.15"

  cloud {
    organization = "jsanto-iac"

    workspaces {
      name = "career-site"
    }
  }

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.22"
    }
  }
}

provider "cloudflare" {}

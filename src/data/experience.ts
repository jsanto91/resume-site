export interface ExperienceItem {
  company: string;
  role: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Kepler Communications",
    role: "Senior Linux Systems Administrator",
    start: "2022",
    end: "Present",
    summary:
      "Infrastructure Technical Lead working closely with other teams on vital internal and production systems.",
    highlights: [
      "Sustained >99.999% measured core availability after redesigning network, virtualization and Linux infrastructure.",
      "Operate dozens of vital Linux servers and multiple production Kubernetes clusters, with ownership spanning monitoring, incident response and capacity planning.",
      "Reduced virtual-server provisioning time by ~50% through Ansible-based infrastructure-as-code.",
      "Modernized production networking, identity and secrets management while serving as technical lead for a 4–5-person team.",
    ],
  },
  {
    company: "Magna5",
    role: "Senior Systems Administrator",
    start: "2015",
    end: "2022",
    summary:
      "Owned infrastructure architecture, automation, and modernization for a business-critical legal environment.",
    highlights: [
      "Designed a highly available Fortinet, Cisco, VMware and Windows services stack, removing major network, compute and service failure points.",
      "Automated endpoint provisioning with WDS, MDT and PXE, reducing hands-on deployment time by >90% to ~5 minutes per system.",
      "Served as primary technical lead for infrastructure modernization, migrations, backup validation and technical risk decisions.",
    ],
  },
  {
    company: "PCRX Computers",
    role: "Systems Administrator",
    start: "2012",
    end: "2015",
    summary:
      "Provided end-to-end systems administration and technical ownership for a diverse portfolio of small-business clients.",
    highlights: [
      "Designed and supported Windows environments including Active Directory, file services, backups and network infrastructure.",
      "Administered identity, permissions, routers and firewalls across client environments.",
      "Served as the primary customer-facing technical contact across healthcare, construction, agriculture and retail clients.",
    ],
  },
];

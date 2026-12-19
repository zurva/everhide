import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, ChevronRight, Download, Expand, ShieldCheck } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import isoBadge from "@/assets/iso-9001-badge.webp";
import lcciBadge from "@/assets/lcci-badge.webp";
import fbrBadge from "@/assets/fbr-badge.webp";
import tdapBadge from "@/assets/tdap-badge.webp";
// Ship the original PDF with the site; external hosts do not serve Lovable asset paths.
const certificateUrl = "/downloads/everhide-iso-9001-certificate.pdf";
import certificatePreview from "@/assets/everhide-iso-certificate-preview.webp";

const badges = [
  { image: isoBadge, name: "ISO 9001:2015", description: "Quality management certification", label: "Certified" },
  { image: lcciBadge, name: "LCCI", description: "Lahore Chamber of Commerce & Industry", label: "Membership" },
  { image: fbrBadge, name: "FBR", description: "Federal Board of Revenue, Pakistan", label: "Registration" },
  { image: tdapBadge, name: "TDAP", description: "Trade Development Authority of Pakistan", label: "Registration" },
];

const dates = [
  { label: "Initial registration", value: "08 December 2026" },
  { label: "Certificate issued", value: "08 December 2026" },
  { label: "Surveillance audit / certificate expiry", value: "07 December 2027" },
  { label: "Recertification due", value: "07 December 2029" },
];

const CertificatesPage = () => (
  <Layout>
    <SEO
      title="Our Certificates | EVERHIDE Global — ISO 9001:2015"
      description="View EVERHIDE Global’s ISO 9001:2015 certificate, manufacturing scope, LCCI membership, and FBR and TDAP registrations. Download the original certificate."
      keywords="EVERHIDE certificates, ISO 9001:2015, PK64773A, certified leather gloves manufacturer"
    />

    <section className="bg-secondary text-secondary-foreground py-14 md:py-20 border-b-4 border-primary">
      <div className="container-custom text-center">
        <div className="accent-line mx-auto mb-6" />
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5">Our Certificates</h1>
        <p className="text-secondary-foreground/80 max-w-xl mx-auto leading-relaxed">
          Our commitment to quality, documented. Explore EVERHIDE Global’s certification and business credentials.
        </p>
        <nav aria-label="Breadcrumb" className="mt-6">
          <ol className="flex items-center justify-center gap-2 text-sm">
            <li><Link to="/" className="underline underline-offset-4 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
            <li aria-current="page">Our Certificates</li>
          </ol>
        </nav>
      </div>
    </section>

    <section aria-labelledby="credentials-heading" className="bg-background py-12 md:py-16">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h2 id="credentials-heading" className="text-2xl md:text-3xl mb-3">Certifications &amp; Registrations</h2>
          <p className="text-muted-foreground">Quality assurance and established business credentials.</p>
        </div>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {badges.map((badge) => (
            <li key={badge.name} className="rounded-xl border border-border bg-card text-card-foreground p-4 sm:p-6 text-center">
              <img src={badge.image} alt={`${badge.name} badge`} width={768} height={768} className="h-28 sm:h-36 w-28 sm:w-36 object-contain mx-auto mb-5" />
              <h3 className="text-lg mb-2">{badge.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed min-h-10">{badge.description}</p>
              <span className="inline-flex items-center gap-1.5 mt-4 rounded-full bg-accent text-foreground border border-primary/20 px-3 py-1 text-xs font-semibold">
                <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-accent-foreground" />
                {badge.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby="certificate-heading" className="bg-muted py-12 md:py-16">
      <div className="container-custom">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-background border border-border rounded-xl p-3"><ShieldCheck className="h-6 w-6 text-accent-foreground" aria-hidden="true" /></div>
          <div>
            <h2 id="certificate-heading" className="text-2xl md:text-3xl">ISO 9001:2015 Certificate</h2>
            <p className="text-muted-foreground mt-1">Quality Management System · Certificate PK64773A</p>
          </div>
        </div>
        <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-12 items-start">
          <Dialog>
            <figure className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-card">
              <DialogTrigger asChild>
                <button type="button" aria-label="Enlarge ISO 9001:2015 certificate" className="block w-full rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">
                  <img src={certificatePreview} alt="EVERHIDE Global ISO 9001:2015 certificate, number PK64773A" width={768} height={994} className="w-full h-auto object-contain" />
                  <span className="flex justify-center items-center gap-2 pt-4 text-sm font-semibold text-foreground"><Expand className="h-4 w-4" aria-hidden="true" /> Click to enlarge certificate</span>
                </button>
              </DialogTrigger>
              <figcaption className="text-xs text-muted-foreground text-center mt-2">Original certificate issued to EVERHIDE Global.</figcaption>
            </figure>
            <DialogContent className="max-w-4xl w-[calc(100%_-_2rem)] max-h-[90dvh] overflow-y-auto p-4 sm:p-6">
              <DialogHeader className="pr-8">
                <DialogTitle>ISO 9001:2015 — PK64773A</DialogTitle>
                <DialogDescription>Original EVERHIDE Global certificate. Scroll to view the complete document.</DialogDescription>
              </DialogHeader>
              <img src={certificatePreview} alt="Enlarged EVERHIDE Global ISO 9001:2015 certificate" width={768} height={994} className="w-full h-auto" />
              <Button asChild variant="secondary" className="w-full sm:w-auto sm:justify-self-start">
                <a href={certificateUrl} download="EVERHIDE-ISO-9001-2015-Certificate.pdf"><Download aria-hidden="true" /> Download certificate (PDF)</a>
              </Button>
            </DialogContent>
          </Dialog>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Certified organization</p>
              <h3 className="text-2xl mb-3">EVER<span className="text-primary">HIDE</span> GLOBAL</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">House # 17, Beri Gali, Taj Bagh, Harbanspura, Lahore, Pakistan</p>
              <hr className="my-6 border-border" />
              <h4 className="text-lg mb-3">Certified scope of operations</h4>
              <p className="text-muted-foreground leading-relaxed">
                Design, development, manufacturing, sales, and export of motorcycle apparel and accessories, boxing apparel and equipment, leather fashion products, dressing gloves, work gloves, and driving gloves.
              </p>
              <dl className="grid sm:grid-cols-2 gap-5 mt-7 pt-6 border-t border-border">
                {dates.map((date) => (
                  <div key={date.label}>
                    <dt className="text-xs text-muted-foreground leading-relaxed mb-1">{date.label}</dt>
                    <dd className="text-sm font-semibold">{date.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="bg-background border border-border border-l-4 border-l-primary rounded-xl p-6">
              <h3 className="text-base mb-2">Issued by Staunchly</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Staunchly Management and System Services Limited. This certificate remains valid subject to satisfactory surveillance audits.</p>
              <a href="https://www.staunchlyservices.com/search_certified_client.php" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 mt-4 min-h-11 hover:text-accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                Verify with the certificate issuer <ArrowUpRight className="h-4 w-4" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="text-xs text-muted-foreground">Use certificate number <strong className="text-foreground">PK64773A</strong> on the issuer’s website.</p>
            </div>
            <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
              <a href={certificateUrl} download="EVERHIDE-ISO-9001-2015-Certificate.pdf"><Download aria-hidden="true" /> Download certificate (PDF)</a>
            </Button>
            <p className="text-xs text-muted-foreground">PDF · 647 KB · Original document, unchanged</p>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default CertificatesPage;
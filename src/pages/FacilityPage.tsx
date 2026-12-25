import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Expand, Factory, MapPin, Play, ShieldCheck, ExternalLink } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import photo0 from "@/assets/facility-workshop.webp.asset.json";
import photo1 from "@/assets/facility-glove-detail.webp.asset.json";
import photo2 from "@/assets/facility-machine-detail.webp.asset.json";
import photo3 from "@/assets/facility-product-display.webp.asset.json";
import photo4 from "@/assets/facility-showroom.webp.asset.json";
import photo5 from "@/assets/facility-display-room.webp.asset.json";
import photo6 from "@/assets/facility-team.webp.asset.json";
import video0 from "@/assets/facility-video-1257051134.webp.asset.json";
import video1 from "@/assets/facility-video-1257052055.webp.asset.json";
import video2 from "@/assets/facility-video-1257053511.webp.asset.json";
import video3 from "@/assets/facility-video-1257048261.webp.asset.json";
import video4 from "@/assets/facility-video-1257054745.webp.asset.json";

const photos = [
  { asset: photo0, file: "facility-workshop.webp", title: "Workshop overview", alt: "Sewing stations and worktables in the EVERHIDE workshop.", width: 1344, height: 756 },
  { asset: photo1, file: "facility-glove-detail.webp", title: "Glove detail work", alt: "Close-up of a motorcycle glove at a sewing machine.", width: 1254, height: 1254 },
  { asset: photo2, file: "facility-machine-detail.webp", title: "Machine processing", alt: "Close-up of machine work on a red and black glove.", width: 736, height: 1319 },
  { asset: photo3, file: "facility-product-display.webp", title: "Product display", alt: "EVERHIDE branded room with gloves on display.", width: 1440, height: 1080 },
  { asset: photo4, file: "facility-showroom.webp", title: "Showroom overview", alt: "Glove display and EVERHIDE branding in the EVERHIDE display room.", width: 1440, height: 1080 },
  { asset: photo5, file: "facility-display-room.webp", title: "Display room detail", alt: "A closer view of the EVERHIDE product display room.", width: 1440, height: 1080 },
  { asset: photo6, file: "facility-team.webp", title: "People & products", alt: "Group photograph beside an EVERHIDE glove display.", width: 1440, height: 810 },
];
const videos = [
  { id: "1257051134", title: "Leather Cutting & Pattern Preparation", description: "See leather cutting and pattern preparation for motorcycle gloves.", cover: video0, file: "facility-video-1257051134.webp", duration: "0:15", isoDuration: "PT15S", uploadDate: "2026-12-21", portrait: false },
  { id: "1257052055", title: "Motorcycle Glove Machine Processing & Assembly", description: "Watch machine processing and assembly in the glove-making process.", cover: video1, file: "facility-video-1257052055.webp", duration: "0:20", isoDuration: "PT20S", uploadDate: "2026-12-21", portrait: true },
  { id: "1257053511", title: "Motorcycle Glove Stitching & Assembly Process", description: "A close look at motorcycle glove stitching and assembly.", cover: video2, file: "facility-video-1257053511.webp", duration: "0:27", isoDuration: "PT27S", uploadDate: "2026-12-21", portrait: true },
  { id: "1257048261", title: "Motorcycle Glove Manufacturing & Craftsmanship", description: "See the hands-on craftsmanship behind motorcycle glove manufacturing.", cover: video3, file: "facility-video-1257048261.webp", duration: "0:55", isoDuration: "PT55S", uploadDate: "2026-12-21", portrait: true },
  { id: "1257054745", title: "Finished Motorcycle Gloves & Product Preparation", description: "View finished motorcycle gloves and product preparation.", cover: video4, file: "facility-video-1257054745.webp", duration: "1:00", isoDuration: "PT60S", uploadDate: "2026-12-21", portrait: true },
];
const siteUrl = "https://everhideglobal.com";
const pageUrl = `${siteUrl}/facility`;
const videoSchemas = videos.map((video) => ({
  "@context": "https://schema.org", "@type": "VideoObject",
  name: `EVERHIDE Global | ${video.title}`, description: video.description,
  thumbnailUrl: `${siteUrl}/facility-media/${video.file}`,
  uploadDate: video.uploadDate, duration: video.isoDuration,
  embedUrl: `https://player.vimeo.com/video/${video.id}`, url: `https://vimeo.com/${video.id}`,
}));

// The public fallback also works on external hosting without Lovable asset routing.
function mediaFallback(event: React.SyntheticEvent<HTMLImageElement>, file: string) {
  const fallback = `/facility-media/${file}`;
  if (!event.currentTarget.src.endsWith(fallback)) event.currentTarget.src = fallback;
}

const FacilityPage = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  return (
    <Layout>
      <SEO title="Glove Manufacturing Facility | EVERHIDE Global"
        description="Explore EVERHIDE Global’s glove manufacturing in Lahore, Pakistan. Watch cutting, stitching and assembly videos, view photos, and discuss OEM bulk orders."
        canonical={pageUrl} image={`${siteUrl}/facility-media/facility-workshop.webp`}
        jsonLd={[{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Facility", item: pageUrl },
        ] }, ...videoSchemas]} />

      <section className="bg-secondary text-secondary-foreground border-b-4 border-primary py-12 md:py-16">
        <div className="container-custom">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm">
            <ol className="flex items-center gap-2"><li><Link to="/" className="underline underline-offset-4 hover:text-primary">Home</Link></li><li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li><li aria-current="page">Facility</li></ol>
          </nav>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 border border-primary/60 rounded-full px-3 py-2 text-sm mb-5"><ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" /> ISO 9001:2015 Certified Manufacturer</span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-tight mb-5">Our Manufacturing<br /><span className="text-primary">Facility &amp; Craftsmanship</span></h1>
              <p className="text-secondary-foreground/85 leading-relaxed max-w-xl">A closer look at EVERHIDE Global’s glove manufacturing in Lahore, Pakistan. Explore the cutting, stitching, assembly, and product preparation behind our motorcycle gloves.</p>
              <div className="flex flex-wrap gap-3 mt-7">
                <Button asChild><a href="#manufacturing-videos">Explore the process <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" /></a></Button>
                <Button asChild variant="outline" className="bg-transparent text-secondary-foreground border-secondary-foreground/50 hover:bg-secondary-foreground hover:text-secondary"><Link to="/contact">Discuss your requirements</Link></Button>
              </div>
            </div>
            <figure className="overflow-hidden rounded-xl border border-secondary-foreground/20 bg-background">
              <img src={photos[0].asset.url} onError={(e) => mediaFallback(e, photos[0].file)} alt={photos[0].alt} width={1344} height={756} className="w-full aspect-video object-cover" />
              <figcaption className="px-4 py-3 text-sm text-foreground">Workshop overview · Lahore, Pakistan</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-label="Manufacturing credentials" className="border-b border-border bg-background py-6">
        <div className="container-custom grid sm:grid-cols-3 gap-5">
          {[{ Icon: Factory, title: "Manufacturer, not a middleman", text: "Glove production for B2B buyers" }, { Icon: ShieldCheck, title: "ISO 9001:2015", text: "Documented quality management" }, { Icon: MapPin, title: "Lahore, Pakistan", text: "Supporting international wholesale orders" }].map(({ Icon, title, text }) => <div key={title} className="flex gap-3 items-center"><Icon className="w-6 h-6 text-accent-foreground shrink-0" aria-hidden="true" /><div><p className="font-semibold text-sm">{title}</p><p className="text-sm text-muted-foreground mt-1">{text}</p></div></div>)}
        </div>
      </section>

      <section id="manufacturing-videos" aria-labelledby="videos-heading" className="bg-muted py-12 md:py-16 scroll-mt-28">
        <div className="container-custom">
          <div className="max-w-2xl mb-8"><div className="accent-line mb-4" /><h2 id="videos-heading" className="text-2xl md:text-3xl mb-3">Inside the glove-making process</h2><p className="text-muted-foreground leading-relaxed">Five short films, from pattern preparation to finished gloves. Choose a video to watch; players load only when you press play.</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, index) => <article key={video.id} className="bg-card text-card-foreground border border-border rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-video bg-secondary relative overflow-hidden">
                {activeVideo === video.id ? <iframe data-testid={`video-${video.id}`} src={`https://player.vimeo.com/video/${video.id}?title=0&byline=0&portrait=0&autopause=1&dnt=1`} title={`EVERHIDE Global | ${video.title}`} className="absolute inset-0 w-full h-full border-0" allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <button type="button" onClick={() => setActiveVideo(video.id)} aria-label={`Play ${video.title}`} className="group absolute inset-0 w-full h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-inset">
                  <img src={video.cover.url} onError={(e) => mediaFallback(e, video.file)} alt="" width={video.portrait ? 540 : 640} height={video.portrait ? 960 : 360} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-contain" />
                  <span className="absolute inset-0 flex items-center justify-center"><span className="bg-background text-foreground rounded-full p-4 shadow-lg border-2 border-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors"><Play className="h-6 w-6" aria-hidden="true" /></span></span>
                  <span className="absolute bottom-3 right-3 text-xs font-semibold bg-secondary text-secondary-foreground rounded px-2 py-1">{video.duration}</span>
                </button>}
              </div>
              <div className="p-5 flex flex-col flex-1"><p className="text-xs uppercase tracking-widest text-accent-foreground font-semibold mb-2">Film {String(index + 1).padStart(2, "0")}</p><h3 className="text-lg leading-snug mb-3">{video.title}</h3><p className="text-sm text-muted-foreground leading-relaxed mb-4">{video.description}</p><a href={`https://vimeo.com/${video.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 mt-auto min-h-11 hover:text-accent-foreground" aria-label={`Watch ${video.title} on Vimeo (opens in a new tab)`}>Watch on Vimeo <ExternalLink className="w-4 h-4" aria-hidden="true" /></a></div>
            </article>)}
          </div>
          <p className="text-sm text-muted-foreground mt-5">Videos are hosted on Vimeo. If a player is unavailable, use the “Watch on Vimeo” link. Portrait films keep their original framing.</p>
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="bg-background py-12 md:py-16">
        <div className="container-custom">
          <div className="flex flex-wrap justify-between gap-4 items-end mb-8"><div><div className="accent-line mb-4" /><h2 id="gallery-heading" className="text-2xl md:text-3xl mb-3">Workshop &amp; product gallery</h2><p className="text-muted-foreground">Explore our workshop, glove-detail, and product-display photographs.</p></div><p className="text-sm text-muted-foreground">Select a photograph to enlarge</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo) => <Dialog key={photo.file}><figure className="border border-border rounded-xl overflow-hidden bg-card">
              <DialogTrigger asChild><button type="button" aria-label={`Enlarge ${photo.title}`} className="w-full relative block group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-inset"><img src={photo.asset.url} onError={(e) => mediaFallback(e, photo.file)} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-contain bg-muted" /><span className="absolute right-3 bottom-3 bg-background text-foreground p-2 rounded-full border border-border group-hover:border-primary"><Expand className="h-5 w-5" aria-hidden="true" /></span></button></DialogTrigger>
              <figcaption className="p-4 font-semibold text-sm">{photo.title}</figcaption>
            </figure><DialogContent className="w-[calc(100%_-_2rem)] max-w-5xl max-h-[90dvh] overflow-y-auto p-4 sm:p-6"><DialogHeader className="pr-8"><DialogTitle>{photo.title}</DialogTitle><DialogDescription>{photo.alt}</DialogDescription></DialogHeader><img src={photo.asset.url} onError={(e) => mediaFallback(e, photo.file)} alt={photo.alt} width={photo.width} height={photo.height} className="w-full max-h-[70dvh] object-contain" /></DialogContent></Dialog>)}
          </div>
        </div>
      </section>

      <section className="bg-accent border-y border-border py-12 md:py-16">
        <div className="container-custom grid md:grid-cols-2 gap-8 items-center"><div><h2 className="text-2xl md:text-3xl mb-4">Quality you can discuss. Credentials you can review.</h2><p className="text-muted-foreground leading-relaxed">EVERHIDE Global is an ISO 9001:2015-certified glove manufacturer serving brands, distributors, and importers. Review our certificate and talk to us about materials, customization, samples, and bulk production requirements.</p></div><div className="flex flex-wrap gap-3 md:justify-end"><Button asChild><Link to="/contact">Request a manufacturing discussion <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" /></Link></Button><Button asChild variant="outline"><Link to="/certificates">View our certificate</Link></Button><Button asChild variant="outline"><Link to="/products">Explore gloves</Link></Button></div></div>
      </section>
    </Layout>
  );
};

export default FacilityPage;

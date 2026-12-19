import { Facebook, Instagram, Linkedin } from "lucide-react";
import type { SVGProps } from "react";

const Threads = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" />
  </svg>
);

export const socialProfiles = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/everhideglobal/", Icon: Linkedin },
  { name: "Instagram", url: "https://www.instagram.com/everhideglobal/", Icon: Instagram },
  { name: "Threads", url: "https://threads.com/@everhideglobal?hl=en", Icon: Threads },
  { name: "Facebook", url: "https://www.facebook.com/people/EverHide-Global/61574352563419/?rdid=qL15o7OS8io4b2gZ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CJRGC9feZ%2F", Icon: Facebook },
];

const SocialLinks = ({ className = "" }: { className?: string }) => (
  <div role="group" aria-label="EVERHIDE social media" className={`flex items-center gap-1 ${className}`}>
    {socialProfiles.map(({ name, url, Icon }) => (
      <a key={name} href={url} target="_blank" rel="noopener noreferrer"
        aria-label={name} title={`${name} (opens in a new tab)`}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </a>
    ))}
  </div>
);

export default SocialLinks;

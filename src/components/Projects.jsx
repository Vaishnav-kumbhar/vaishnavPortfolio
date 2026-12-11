import { PROJECTS } from "../data/projects";
import Section from "./ui/Section";
import { ArrowUpRightIcon } from "./icons";

// Cards link out when a project has a public URL; internal systems
// (no `link`) render as static cards. `image` is optional too.
export default function Projects() {
  return (
    <Section id="projects" label="Projects">
      <div className="grid sm:grid-cols-2 gap-5">
        {PROJECTS.map((p, index) => {
          const Card = p.link ? "a" : "div";
          const linkProps = p.link
            ? { href: p.link, target: "_blank", rel: "noopener noreferrer" }
            : {};
          // The first three (featured) span the full row; the rest pair up.
          const wide = index < 3;

          return (
            <Card
              key={p.title}
              {...linkProps}
              className={`group flex flex-col rounded-xl border border-zinc-800/80 bg-zinc-900/30 overflow-hidden transition-colors ${
                p.link ? "hover:border-zinc-600" : ""
              } ${wide ? "sm:col-span-2" : ""}`}
            >
              {p.image && (
                <div className="aspect-video overflow-hidden border-b border-zinc-800/80">
                  <img
                    src={p.image}
                    alt={`Screenshot of ${p.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-medium text-zinc-100">{p.title}</h3>
                  {p.link ? (
                    <ArrowUpRightIcon className="w-4 h-4 shrink-0 text-zinc-600 transition-all group-hover:text-zinc-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  ) : (
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                      Private
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  {p.desc}
                </p>
                <p className="mt-auto pt-3 font-mono text-xs text-zinc-500">
                  {p.tech.join(" · ")}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}

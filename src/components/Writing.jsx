import { ArrowUpRight, BookOpen, Clock, Heart, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { writing as initialWriting, writingProfiles } from '../data/writing';
import SpotlightSection from './SpotlightSection';

function DevLogo({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6v4.36h.58c.37 0 .65-.08.84-.23.21-.18.31-.48.31-.89v-2.12c0-.41-.1-.71-.31-.89zM22.22 0H1.78C.8 0 0 .8 0 1.78v20.44C0 23.2.8 24 1.78 24h20.44c.98 0 1.78-.8 1.78-1.78V1.78C24 .8 23.2 0 22.22 0zM8.97 13.06c0 .8-.22 1.42-.65 1.84-.44.42-1.08.63-1.94.63H4.6V8.47h1.78c.86 0 1.5.21 1.94.63.43.42.65 1.04.65 1.84v2.12zm4.83-3.32h-2.29v1.58h1.95v1.26h-1.95v1.69h2.29v1.26h-3.68V8.47h3.68v1.27zm5.1 4.38c-.17.64-.55 1.13-1.15 1.41-.22.1-.45.14-.67.14-.55 0-1.01-.24-1.36-.72-.23-.31-.38-.68-.44-1.1L14.2 8.47h1.47l.78 4.46c.05.28.14.43.25.43.11 0 .19-.15.24-.43l.79-4.46h1.46l-.29 5.65z" />
    </svg>
  );
}

function MediumLogo({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  );
}

function PlatformBadge({ platform, publication }) {
  const isMedium = platform === 'medium' || publication === 'Medium';
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-3 py-1 text-xs font-semibold text-foreground">
      {isMedium ? (
        <MediumLogo className="h-3.5 w-3.5 text-foreground" />
      ) : (
        <DevLogo className="h-3.5 w-3.5 text-foreground" />
      )}
      <span>{publication}</span>
    </span>
  );
}

function formatPublishedDate(iso) {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function Writing() {
  const [articles, setArticles] = useState(initialWriting);

  useEffect(() => {
    let active = true;

    async function enrichMetadata() {
      try {
        const [devRes, mediumRes] = await Promise.allSettled([
          fetch('https://dev.to/api/articles?username=rishiraj_debnath_37f27161'),
          fetch('https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@rishirajnatj'),
        ]);

        const devItems =
          devRes.status === 'fulfilled' && devRes.value.ok ? await devRes.value.json() : [];
        const mediumData =
          mediumRes.status === 'fulfilled' && mediumRes.value.ok ? await mediumRes.value.json() : null;
        const mediumItems = Array.isArray(mediumData?.items) ? mediumData.items : [];

        if (!active) return;

        setArticles((prev) =>
          prev.map((item) => {
            if (item.platform === 'dev' && Array.isArray(devItems)) {
              const match = devItems.find(
                (d) =>
                  d.url === item.url ||
                  d.title?.toLowerCase() === item.title.toLowerCase()
              );
              if (match) {
                return {
                  ...item,
                  coverImage: match.cover_image || match.social_image || item.coverImage,
                  minutes: match.reading_time_minutes || item.minutes,
                  publishedAt: formatPublishedDate(match.published_at),
                  reactions: match.public_reactions_count || 0,
                  tags:
                    Array.isArray(match.tag_list) && match.tag_list.length > 0
                      ? match.tag_list.slice(0, 3)
                      : item.tags,
                };
              }
            }

            if (item.platform === 'medium' && mediumItems.length > 0) {
              const match = mediumItems.find(
                (m) =>
                  m.link?.split('?')[0] === item.url ||
                  m.title?.toLowerCase() === item.title.toLowerCase()
              );
              if (match) {
                return {
                  ...item,
                  coverImage: match.thumbnail || item.coverImage,
                  publishedAt: formatPublishedDate(match.pubDate),
                  tags:
                    Array.isArray(match.categories) && match.categories.length > 0
                      ? match.categories.slice(0, 3)
                      : item.tags,
                };
              }
            }

            return item;
          })
        );
      } catch {
        // Keep curated static metadata when offline or rate-limited
      }
    }

    enrichMetadata();
    return () => {
      active = false;
    };
  }, []);

  const [featuredArticle, ...otherArticles] = articles;

  return (
    <SpotlightSection id="writing" label="WRITING" className="section-shell bg-background">
      <div className="page-width">
        {/* Section Header + Publication Profile Links */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <BookOpen size={13} aria-hidden="true" />
              <span>Published Engineering &amp; Tech Writing</span>
            </div>
            <h2 className="section-heading text-foreground">Technical write-ups</h2>
            <p className="section-copy mt-3">
              Deep-dives on OCR pipelines, ChatOps architecture, developer tooling, and emerging tech.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {writingProfiles.map(({ name, platform, url }) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-sm"
              >
                {platform === 'medium' ? (
                  <MediumLogo className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                ) : (
                  <DevLogo className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                )}
                <span>{name}</span>
                <ArrowUpRight size={13} className="sm:h-4 sm:w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Featured Lead Article Card */}
        {featuredArticle && (
          <article className="group mb-5 sm:mb-6 overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-primary/50">
            <div className="grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between p-4 sm:p-8 lg:col-span-7">
                <div>
                  <div className="mb-3 sm:mb-4 flex flex-wrap items-center gap-2 sm:gap-3">
                    <PlatformBadge
                      platform={featuredArticle.platform}
                      publication={featuredArticle.publication}
                    />
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      <Sparkles size={12} aria-hidden="true" />
                      Featured
                    </span>
                    {featuredArticle.minutes && (
                      <span className="inline-flex items-center gap-1 text-xs text-muted-2">
                        <Clock size={12} aria-hidden="true" />
                        {featuredArticle.minutes} min
                      </span>
                    )}
                    {featuredArticle.publishedAt && (
                      <span className="hidden sm:inline text-xs text-muted-2">{featuredArticle.publishedAt}</span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-2xl lg:text-3xl">
                    <a href={featuredArticle.url} target="_blank" rel="noopener noreferrer">
                      {featuredArticle.title}
                    </a>
                  </h3>

                  <p className="mt-2 sm:mt-3 text-xs leading-relaxed text-muted line-clamp-2 md:line-clamp-none sm:text-base">
                    {featuredArticle.summary}
                  </p>
                </div>

                <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3.5 sm:pt-5">
                  <div className="hidden sm:flex flex-wrap gap-2">
                    {featuredArticle.tags?.map((tag) => (
                      <span key={tag} className="project-tag">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={featuredArticle.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary transition-colors hover:text-primary-light"
                  >
                    <span>Read on {featuredArticle.publication}</span>
                    <ArrowUpRight size={14} className="sm:h-4 sm:w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Preview Panel: Live Cover Image or Authentic Publication Card Mock */}
              <a
                href={featuredArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative ${featuredArticle.coverImage ? 'flex' : 'hidden lg:flex'} min-h-[180px] lg:min-h-[220px] flex-col justify-between border-t border-border bg-surface-2 p-4 sm:p-6 lg:col-span-5 lg:border-t-0 lg:border-l`}
                aria-label={`Read ${featuredArticle.title}`}
              >
                {featuredArticle.coverImage ? (
                  <img
                    src={featuredArticle.coverImage}
                    alt={featuredArticle.title}
                    className="h-full w-full rounded-xl object-cover"
                    loading="lazy"
                  />
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <DevLogo className="h-7 w-7 text-foreground" />
                        <div>
                          <p className="text-xs font-bold text-foreground">Rishiraj Debnath</p>
                          <p className="text-xs text-muted-2">
                            {featuredArticle.publishedAt || 'dev.to/rishiraj_debnath_37f27161'}
                          </p>
                        </div>
                      </div>
                      {typeof featuredArticle.reactions === 'number' && featuredArticle.reactions > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-primary">
                          <Heart size={12} aria-hidden="true" />
                          {featuredArticle.reactions}
                        </span>
                      )}
                    </div>

                    <div className="my-5 space-y-2">
                      <p className="text-base font-bold leading-snug text-foreground">
                        {featuredArticle.title}
                      </p>
                      <div className="flex flex-wrap gap-2 text-xs text-muted-2">
                        {featuredArticle.tags?.map((tag) => (
                          <span key={tag}>#{tag.toLowerCase().replace(/\s+/g, '')}</span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-medium text-muted-2">
                      <span>{featuredArticle.minutes} min read</span>
                      <span className="inline-flex items-center gap-1 text-primary">
                        Open article <ArrowUpRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </>
                )}
              </a>
            </div>
          </article>
        )}

        {/* Remaining Articles Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {otherArticles.map((article) => (
            <article
              key={article.url}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-primary/50"
            >
              {article.coverImage && (
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-[16/8] w-full overflow-hidden border-b border-border bg-surface-2"
                >
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </a>
              )}

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                <div>
                  <div className="mb-2.5 sm:mb-3.5 flex flex-wrap items-center justify-between gap-2">
                    <PlatformBadge
                      platform={article.platform}
                      publication={article.publication}
                    />
                    <div className="flex items-center gap-2 sm:gap-3 text-xs text-muted-2">
                      {article.publishedAt && <span className="hidden sm:inline">{article.publishedAt}</span>}
                      {article.minutes && (
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} aria-hidden="true" />
                          {article.minutes} min
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary line-clamp-2 md:line-clamp-none sm:text-xl">
                    <a href={article.url} target="_blank" rel="noopener noreferrer">
                      {article.title}
                    </a>
                  </h3>

                  <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-muted line-clamp-2 md:line-clamp-none">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-3.5 sm:mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3 sm:pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags?.slice(0, 2).map((tag) => (
                      <span key={tag} className="project-tag">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary transition-colors hover:text-primary-light"
                  >
                    <span>Read</span>
                    <ArrowUpRight size={14} className="sm:h-4 sm:w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SpotlightSection>
  );
}

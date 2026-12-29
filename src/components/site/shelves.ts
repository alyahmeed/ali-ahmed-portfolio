import { aiFilms, devProjects, projects, videos } from '../../data/portfolio'
import type { BookKey, ShelfKey } from '../../data/portfolio'
import type { Dict } from '../../i18n/translations'

export type Item = { src?: string; video?: string; poster?: string; title: string; client: string; book?: BookKey; ar?: number }

/** Everything a category page and its shelf card need, in the active language. */
export function shelf(key: ShelfKey, t: Dict) {
  const items: Item[] =
    key === 'editing'
      ? videos.map((v) => ({ video: v.video, poster: v.poster, title: t.videos[v.id as keyof typeof t.videos].title, client: t.videos[v.id as keyof typeof t.videos].client }))
      : key === 'ai'
      ? aiFilms.map((f) => ({ video: f.video, poster: f.poster, title: t.aiFilms[f.id].title, client: t.aiFilms[f.id].client, ar: f.ar }))
      : key === 'web'
      ? devProjects.map((d) => ({ src: d.image, title: t.dev[d.id].title, client: d.stack.join(' · '), ar: 1440 / 900 }))
      : projects
          .filter((p) => p.category === key)
          .map((p) => {
            const tr = t.projects[p.id as keyof typeof t.projects]
            return { src: p.image, title: tr?.title ?? p.title, client: tr?.client ?? p.client, book: p.book, ar: p.width / p.height }
          })
  const clients = new Set(items.map((i) => i.client)).size
  const fill = (s: string) => s.replace('{c}', String(clients)).replace('{n}', String(items.length))

  const meta = {
    editing: { title: t.shelves.videoTitle, ext: fill(t.shelves.videoCount), wide: false },
    ai: { title: t.shelves.aiTitle, ext: fill(t.shelves.aiMeta), wide: true },
    social: { title: t.shelves.socialTitle, ext: fill(t.shelves.socialCount), wide: false },
    men: { title: t.shelves.menTitle, ext: fill(t.shelves.menMeta), wide: false },
    certs: { title: t.shelves.certsTitle, ext: fill(t.shelves.certsMeta), wide: true },
    print: { title: t.shelves.printTitle, ext: fill(t.shelves.printMeta), wide: true },
    web: { title: t.shelves.webTitle, ext: fill(t.shelves.webMeta), wide: true },
  }[key]

  return { key, items, blurb: t.catview.blurbs[key], ...meta }
}

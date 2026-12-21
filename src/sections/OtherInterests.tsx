import type { Copy } from '../i18n'
import { GalleryImage } from './GalleryImage'

export function OtherInterests({ t }: { t: Copy }) {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <h2 className="section-title" id="about-title">
        {t.about}
      </h2>
      <div className="about-grid">
        <section id="music">
          <h3>{t.music}</h3>
          <div className="music-gallery">
            <figure>
              <GalleryImage name="exwhyz" />
              <figcaption>ExWHYZ</figcaption>
            </figure>
            <figure>
              <GalleryImage name="bish" />
              <figcaption>BiSH</figcaption>
            </figure>
          </div>
          <div className="interests">
            <p>{t.interests}</p>
            <p>{t.japanese}</p>
          </div>
        </section>
        <section id="multiplayer-games">
          <h3>{t.multiplayer}</h3>
          <GalleryImage name="league-of-legends" alt="League of Legends" />
          <div className="league">
            <strong>League of Legends</strong>
            <h4>{t.peakRanks}</h4>
            <dl>
              {t.ranks.map(([region, rank]) => (
                <div key={region}>
                  <dt>{region}</dt>
                  <dd>{rank}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="board-gallery">
            <figure>
              <GalleryImage name="catan" />
              <figcaption>{t.catan}</figcaption>
            </figure>
            <figure>
              <GalleryImage name="chess" />
              <figcaption>{t.chess}</figcaption>
            </figure>
          </div>
          <div className="board-copy">
            <h4>{t.boardGames}</h4>
            <p>{t.games}</p>
          </div>
        </section>
        <section id="tv-shows-films" className="poster-grid">
          <h3>{t.tvFilms}</h3>
          <figure className="show-poster">
            <GalleryImage name="code-geass" />
            <figcaption>
              Code Geass <span>{t.favouriteAnime}</span>
            </figcaption>
          </figure>
          <figure className="show-poster">
            <GalleryImage name="suits" />
            <figcaption>
              Suits <span>{t.favouriteSeries}</span>
            </figcaption>
          </figure>
          <figure className="show-poster">
            <GalleryImage name="interstellar" />
            <figcaption>
              Interstellar <span>{t.favouriteFilm}</span>
            </figcaption>
          </figure>
          <figure className="show-poster">
            <GalleryImage name="predestination" />
            <figcaption>
              Predestination <span>{t.favouriteFilm}</span>
            </figcaption>
          </figure>
        </section>
      </div>
    </section>
  )
}

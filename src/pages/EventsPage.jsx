import '../styles/events.css'
import heroAccent from '../../Assets/orange Vector.svg'

const imageRoot = 'https://framerusercontent.com/images/'

const aikaImages = [
  'aGRtEpiutz85dBuzlKghKLHpgUk.png', 'GnpO4UZb0u8Y21NtJFL1OpgeFc.png', 'jQ6XikZJLazncu5fmv2D6M7xY0.png', 'wHItbyp0Kso5IRywN7tE5PLj3YM.png',
  'ZcEnqiioTJZ9iX0o5fz5lLHa6M.png', 'HKxE1F8f3JxQ2Y2kRgLMM8Y5dY0.png', 'rJlNLCDldiIEgBcCsk8fjuzt6U.png',
  '6lHQLNXLMGIUY0gHAnGsu0tD8.png', 'vWbAXq3Pyk6nh6r2mSsHo6ops.png',
]

const eventColumns = [
  [aikaImages[0], aikaImages[3], aikaImages[6]],
  [aikaImages[1], aikaImages[4], aikaImages[7]],
  [aikaImages[2], aikaImages[5], aikaImages[8]],
]

export function EventsPage() {
  return (
    <div className="events-page">
      <section className="events-hero" aria-labelledby="events-title">
        <div className="events-hero__copy">
          <p>events</p>
          <h1 id="events-title">aika ho aika</h1>
          <p className="events-hero__description">A monthly series that goes beyond design inviting you to explore the unexpected. We bring together diverse voices opening doors to <mark>fresh perspectives</mark> and unexplored narratives. Here, every conversation is an invitation to see the world and our work through a different lens.</p>
          <div className="events-hero__details">
            <p>When : <strong>mostly Fridays</strong></p>
            <p>Where : <strong>at the Studio</strong></p>
            <p>Want to attend? : <strong>get in touch with us since we have limited seats.</strong></p>
          </div>
        </div>
      <img className="events-hero__accent" src={heroAccent} alt="" aria-hidden="true" />
      </section>

      <section className="events-gallery" aria-label="Aika ho aika moments">
        {eventColumns.map((column, columnIndex) => (
          <div className={`events-gallery__column events-gallery__column--${columnIndex + 1}`} key={columnIndex}>
            {column.map((image) => <img key={image} src={`${imageRoot}${image}?width=1200`} alt="Aika ho aika event moment" />)}
            {columnIndex === 0 && <a className="events-gallery__talk" href="/contact"><span aria-hidden="true">↗</span><strong>let’s<br />talk</strong></a>}
          </div>
        ))}
      </section>

      <section className="events-programs" aria-label="Studio events">
        <article className="events-program">
          <img src={`${imageRoot}cKas5BgLGGy75898PHy5rI83A.png?width=1200`} alt="Chai pe Charcha" />
          <div>
            <h2>Chai pe Charcha</h2>
            <p>A weekly tea-time meetup—our twist on pecha kucha. Team members present their craft and projects, sparking lively feedback and creative improvisation.</p>
            <p>Like a creative jam session, it’s where ideas flow as freely as chai.</p>
          </div>
        </article>
        <article className="events-program events-program--reverse">
          <img src={`${imageRoot}UPDcfqJjL2RBD75ela9pScAbMHE.png?width=1600`} alt="UX Panchayat" />
          <div>
            <h2>UX Panchayat</h2>
            <p>A creative roundtable for UX’ers—where Figma tricks, UX trends, and the latest in AI inspire lively discussions; ideas are shared, debated, and shaped into new possibilities.</p>
          </div>
        </article>
      </section>
    </div>
  )
}

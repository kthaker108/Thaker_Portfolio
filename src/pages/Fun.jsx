import { useRef, useState } from "react";
import hiking from "../assets/photos/hiking.jpeg";
import kayak from "../assets/photos/kayak.jpeg";
import volunteer from "../assets/photos/volunteer.jpeg";
import dance from "../assets/photos/dance.jpeg";
import views from "../assets/photos/views.jpg";
import coffee from "../assets/photos/coffee.jpeg";
import art from "../assets/photos/art.jpeg";
import garden from "../assets/photos/garden.jpeg";
import museum from "../assets/photos/museum.jpeg";
import orchestra from "../assets/photos/orchestra.jpeg";
import sunsets from "../assets/photos/sunsets.jpeg";
import temple from "../assets/photos/temple.jpeg";
import { PageHeader } from "../components/Journal";

// Shown as paper stickers under the header. `color` is a .scrap-* class in index.css.
const INTERESTS = [
  { label: "Travel", color: "blue" },
  { label: "Books", color: "pink" },
  { label: "Hikes & Nature", color: "green" },
  { label: "Baking", color: "yellow" },
  { label: "Dance", color: "plum" },
  { label: "Sitcoms, Sci-Fi & Reality TV", color: "orange" },
];

// To add a photo: import it above and add a line here. Its look in the
// scrapbook (size, tilt, tape) is picked automatically from LOOKS below.
// `caption` is the full text shown when a photo is opened.
const GALLERY = [
  { src: hiking, title: "Hiking", place: "Upstate NY", caption: "Hiking in Upstate NY", alt: "Khushi on a hike by a waterfall" },
  { src: art, title: "Museum Days", place: "Philadelphia Museum of Art", caption: "Admiring the Philadelphia Museum of Art", alt: "Khushi photographing framed impressionist landscape paintings in a museum gallery", position: "50% 35%" },
  { src: kayak, title: "Kayaking", place: "Lake Tahoe", caption: "Enjoying the calmness of Lake Tahoe", alt: "Kayaking on Lake Tahoe", position: "50% 90%" },
  { src: temple, title: "Mandir at Night", place: "Sarangpur, India", caption: "The mandir in Sarangpur, India, lit up at night", alt: "A white carved stone temple lit up at night, framed by tree branches", position: "50% 80%" },
  { src: volunteer, title: "BAPS Charities Walkathon", place: "Canton, MI", caption: "Volunteering at a Walkathon with BAPS Charities in Canton, MI", alt: "Khushi volunteering at a walkathon" },
  { src: sunsets, title: "Sunset Views", place: "Evening walk", caption: "Always admiring the colors of the sky :)", alt: "A cathedral's spires silhouetted against a pink and purple sunset sky", position: "50% 45%" },
  { src: dance, title: "Dance Performance at Akshardham Temple", place: "Robbinsville, NJ", caption: "Performing a dance at the Akshardham Temple in Robbinsville, NJ", alt: "Dance performance at the Akshardham Temple" },
  { src: garden, title: "Garden Wandering", place: "Conservatory", caption: "Getting my dose of Vitamin D", alt: "Khushi standing on a path in a glass conservatory surrounded by tropical plants", position: "50% 70%" },
  { src: views, title: "Travelling in Europe", place: "Galway, Ireland", caption: "Admiring views in Galway, Ireland", alt: "Khushi looking out over the water in Galway" },
  { src: orchestra, title: "Symphony Night", place: "Live Orchestra", caption: "A night out at the symphony", alt: "A packed concert hall with an orchestra on stage", position: "50% 55%" },
  { src: coffee, title: "Exploring Cafes", place: "Pittsburgh, PA", caption: "Exploring cafes in Pittsburgh", alt: "Iced coffees at a cafe in Detroit" },
  { src: museum, title: "Marble and Columns", place: "Carnegie Natural History Museum", caption: "Carnegie Natural History Museum", alt: "A grand marble hall with tall columns and a skylight ceiling", position: "50% 50%" },
];

// Repeating set of looks so the page feels hand-assembled, not gridded.
// frame: "polaroid" (caption in the white border) or "print" (caption on a paper slip).
// hold: what keeps it on the page: "tape", "corners", or "pin".
const LOOKS = [
  { ratio: "4 / 5", tilt: -2.5, frame: "polaroid", hold: "tape", tape: "pink" },
  { ratio: "1 / 1", tilt: 2, frame: "print", hold: "corners" },
  { ratio: "3 / 4", tilt: -1, frame: "polaroid", hold: "pin" },
  { ratio: "4 / 3", tilt: 1.6, frame: "print", hold: "tape", tape: "blue" },
  { ratio: "3 / 4", tilt: -1.8, frame: "polaroid", hold: "corners" },
  { ratio: "1 / 1", tilt: 2.4, frame: "polaroid", hold: "tape", tape: "green" },
  { ratio: "4 / 5", tilt: 1, frame: "print", hold: "pin" },
  { ratio: "4 / 3", tilt: -2.2, frame: "polaroid", hold: "tape", tape: "yellow" },
];

const STICKER_TILTS = [-4, 3, -2, 4, -3, 2];

export default function Fun() {
  const dialogRef = useRef(null);
  const [selected, setSelected] = useState(null);

  function open(item) {
    setSelected(item);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <PageHeader kicker="Beyond the Resume" title="Away from the desk" centered>
        A few things I love when I'm not working.
      </PageHeader>

      <section className="interests" aria-labelledby="interests-h">
        <div className="wrap">
          <h2 id="interests-h" className="visually-hidden">What I'm into</h2>
          <ul className="interest-tags">
            {INTERESTS.map((interest, index) => (
              <li key={interest.label} className={`scrap scrap-${interest.color}`} style={{ "--tilt": `${STICKER_TILTS[index % STICKER_TILTS.length]}deg` }}>
                {interest.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section scrapbook-page" aria-label="Photo scrapbook">
        <div className="wrap">
          <div className="scrapbook-head">
            <p className="hand scrapbook-hint">tap any photo to see it bigger <span aria-hidden="true">↓</span></p>
          </div>

          <ul className="scrapbook">
            {GALLERY.map((item, index) => {
              const look = LOOKS[index % LOOKS.length];
              return (
                <li key={item.caption}>
                  <button
                    type="button"
                    className={`clipping frame-${look.frame} hold-${look.hold} tape-${look.tape || "plain"}`}
                    style={{ "--tilt": `${look.tilt}deg` }}
                    onClick={() => open(item)}
                    aria-label={`Open photo: ${item.caption}`}
                  >
                    <img src={item.src} alt="" style={{ aspectRatio: look.ratio, objectPosition: item.position }} />
                    <span className="clipping-caption">
                      <span className="hand">{item.title}</span>
                      <span className="mono place">{item.place}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={selected ? selected.caption : "Photo"}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current.close();
        }}
      >
        {selected && (
          <figure>
            <img src={selected.src} alt={selected.alt} />
            <figcaption className="hand">{selected.caption}</figcaption>
          </figure>
        )}
        <button type="button" className="more lightbox-close" onClick={() => dialogRef.current.close()}>
          Close
        </button>
      </dialog>
    </>
  );
}

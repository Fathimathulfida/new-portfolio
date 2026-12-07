import poster from '../assets/session-poster.webp';
import photos from '../assets/session-photos.webp';

const skills = [
  { title: 'WordPress development', detail: 'I build shop pages in Elementor, organise WooCommerce products and set up enquiry forms.' },
  { title: 'Local SEO', detail: 'I research local search terms, write page titles and descriptions in Yoast SEO, and update Google Business Profiles.' },
  { title: 'Meta campaigns', detail: 'I set up Instagram campaigns and track profile visits, messaging conversations and the cost of each result.' },
  { title: 'AI video production', detail: 'I plan shots for product reels, create clips in Google Flow and edit them in InShot with Malayalam voiceovers.' },
];

const gallery = [
  { src: poster, caption: 'Event poster', alt: 'Think Before You Click poster announcing Fidha’s cyber awareness session at Hashtale.', width: 1536 },
  { src: photos, caption: 'Photos from the session', alt: 'Photo collage of Fida presenting to the audience at Hashtale Digital Academy.', width: 1152 },
];

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative isolate bg-black px-6 py-20 text-[#E8DFD8] sm:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <p className="mb-5 text-xs uppercase tracking-[0.28em] text-[#D4AF37]">03 / Skills &amp; speaking</p>
        <h2 id="skills-title" className="mb-10 text-5xl uppercase leading-none sm:text-7xl" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          Think Before You Click
        </h2>
        <div className="grid items-center gap-8 border-y border-[#8C6D4F]/40 py-8 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="mb-4 text-sm text-[#D8B882]"><time dateTime="2026-11-30">30 November 2026</time> · Hashtale Digital Academy</p>
            <h3 className="mb-4 text-3xl">Speaking on cyber awareness</h3>
            <p className="max-w-md leading-7 text-[#C7BBAE]">I led a session on the decisions we make when a message asks us to click a link. Using a WhatsApp scam example, I walked the audience through how to spot warning signs before responding.</p>
          </div>
          <div className="grid grid-cols-[4fr_3fr] gap-3 sm:gap-5">
            {gallery.map((image) => (
              <figure key={image.src}>
                <a href={image.src} target="_blank" rel="noreferrer" aria-label={`Open full-size image: ${image.caption}`}>
                  <img src={image.src} alt={image.alt} width={image.width} height={2048} loading="lazy" className="block h-auto w-full rounded-sm" />
                </a>
                <figcaption className="mt-2 text-sm text-[#BDAE9D]">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <article key={skill.title} className="rounded-sm border border-[#8C6D4F]/35 bg-[#100D0B] p-6">
              <h3 className="mb-2 text-xl text-[#F3DBB3]">{skill.title}</h3>
              <p className="text-sm leading-6 text-[#C7BBAE]">{skill.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;

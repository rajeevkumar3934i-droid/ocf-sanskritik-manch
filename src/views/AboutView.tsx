import { useState } from 'react';
import {
  FOUNDERS_TRIBUTE,
  FOUR_GENERATIONS,
  HERITAGE_MILESTONES,
  MANAGEMENT_COMMITTEE,
  MANCH_ASSETS,
} from '../data/heritageData';
import { CuratedMediaImage } from '../components/CuratedMediaImage';
import { CuratedMediaMap } from '../utils/mediaStore';

interface AboutViewProps {
  curatedMedia: CuratedMediaMap;
  onOpenArchive: () => void;
}

export function AboutView({ curatedMedia, onOpenArchive }: AboutViewProps) {
  const [selectedMilestoneIdx, setSelectedMilestoneIdx] = useState<number>(0);

  return (
    <div className="py-10 lg:py-14 space-y-16 lg:space-y-20">
      {/* Page Title & Opening Monograph Header */}
      <header className="border-b border-[#D6CEBE] pb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412] mb-3">
          Institutional Monograph · Est. 1967 · Sector 29, Chandigarh
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#1C1917] font-medium">
              Nearly Six Decades of Civic Stagecraft, Engineering &amp; Living Heritage.
            </h1>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm text-[#57534E] leading-relaxed">
              Founded by Shri S. S. Sharma alongside four Ordnance Cable Factory colleagues,
              including Shri Kulwant Singh and Shri I. M. Malhotra.
            </p>
          </div>
        </div>
      </header>

      {/* Editorial Essay with Drop Cap & Margin Archival Citations */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-8 space-y-6 text-[16px] leading-[1.78] text-[#292524]">
          <p className="editorial-dropcap">
            In 1967, inside the close-knit residential enclave of the Ordnance Cable Factory (O.C.F.)
            Colony in Sector 29, Chandigarh, Shri S. S. Sharma and four colleagues—including Shri
            Kulwant Singh and Shri I. M. Malhotra—laid the foundation of O.C.F. Sanskritik Manch.
            What began as a disciplined gathering of factory officers, engineers, and families
            devoted to literary Ramleela swiftly evolved into one of Northern India’s most respected
            community performance institutions.
          </p>
          <p>
            Unlike temporary seasonal tents erected and dismantled each autumn, the Manch’s
            founders approached stagecraft with industrial rigor. In 1981, responding to a
            suggestion from the Director of the Song &amp; Drama Division, twenty OCF technicians—led
            by Kulwant Singh, K. M. Nigam, and Nand Kishore Sood—worked for four continuous months
            to fabricate a permanent 32-foot diameter circular revolving stage raised three feet above
            ground. For decades it stood celebrated as the only permanent revolving stage in
            Northern India, winning consecutive Chandigarh First Prizes in 1983 and 1984 and drawing
            acclaimed Punjabi actress Asha Sharma to Sector 29 solely to admire its four-quadrant
            mechanism.
          </p>
          <p>
            Beyond engineering, O.C.F. Sanskritik Manch has embodied Chandigarh’s finest secular and
            progressive spirit. Across generations, artists of every faith have shared the
            turntable—from Sanwar Khan portraying Mata Sita for over thirteen seasons and Harvinder
            Singh performing since 1990, to the remarkable rise of women performers and aspiring
            directors shaping every facet of stage management since 2005. Even during the 2020
            pandemic, the Manch safeguarded its unbroken 1967 streak through multi-camera DSLR
            livestreams directed from Sector 29.
          </p>
        </div>

        {/* Right Margin Archival Plates & Citations */}
        <aside className="lg:col-span-4 space-y-6">
          <figure className="border border-[#D6CEBE] bg-[#FBF9F5]">
            <div className="aspect-[4/3] overflow-hidden bg-[#EBE6DF]">
              <CuratedMediaImage
                src={MANCH_ASSETS.pressArchiveFlatlay}
                slotId="about_archival_plate"
                curatedMedia={curatedMedia}
                alt="Archival Chandigarh newspaper clippings and golden jubilee documents of O.C.F. Sanskritik Manch"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="p-4 border-t border-[#D6CEBE]">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78350F]">
                Archival Folio · 1967 – 2024
              </p>
              <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
                Documented by Hindustan Times, The Tribune, Dainik Tribune, Chandigarh Bhaskar,
                Dainik Jagran, Amar Ujala, and Reuters.
              </p>
              <button
                type="button"
                onClick={onOpenArchive}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9A3412] hover:text-[#1C1917] mt-3 inline-block cursor-pointer"
              >
                Inspect Press Clippings →
              </button>
            </figcaption>
          </figure>

          <div className="border-t border-[#D6CEBE] pt-5 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#78716C]">
              Key Primary Sources
            </p>
            <div className="text-xs text-[#57534E] space-y-3 leading-relaxed">
              <p>
                <strong className="text-[#1C1917] font-medium">Chandigarh Bhaskar (22 Oct 2001):</strong>{' '}
                Simmi Marwaha’s engineering feature detailing the 1981 32-ft turntable and 1983–84
                First Prize honors.
              </p>
              <p>
                <strong className="text-[#1C1917] font-medium">Dainik Tribune (1999–2000):</strong>{' '}
                Dr. Dharamswarup Gupta’s profiles of Founder Shri S. S. Sharma and veteran Om
                Prakash Vij.
              </p>
              <p>
                <strong className="text-[#1C1917] font-medium">Hindustan Times (2018 &amp; 2020):</strong>{' '}
                Rajanbir Singh’s interfaith cast chronicle and HT SectorScan’s 60,000-attendee
                cultural census.
              </p>
            </div>
          </div>
        </aside>
      </section>

      {/* Interactive Journey & Historical Milestones */}
      <section className="border-t border-[#D6CEBE] pt-12">
        <div className="pb-6 border-b border-[#D6CEBE]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F] mb-2">
            Our Journey &amp; Milestones
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-medium">
            Chronicle of O.C.F. Sanskritik Manch (1967 – 2026)
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#D6CEBE]">
          {/* Interactive Chronology Index */}
          <div className="lg:col-span-5 lg:border-r border-[#D6CEBE] divide-y divide-[#D6CEBE]">
            {HERITAGE_MILESTONES.map((item, idx) => {
              const isActive = idx === selectedMilestoneIdx;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setSelectedMilestoneIdx(idx)}
                  className={`w-full text-left px-5 py-4 transition-colors cursor-pointer flex items-baseline justify-between gap-4 ${
                    isActive
                      ? 'bg-[#1C1917] text-[#F7F4EE]'
                      : 'bg-[#F7F4EE] hover:bg-[#EBE6DF] text-[#1C1917]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-sm font-medium tabular-nums ${
                        isActive ? 'text-[#E7D8C9]' : 'text-[#9A3412]'
                      }`}
                    >
                      {item.year}
                    </span>
                    <p className="font-serif text-xl mt-0.5">{item.title}</p>
                  </div>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.12em] shrink-0 ${
                      isActive ? 'text-[#D6CEBE]' : 'text-[#78716C]'
                    }`}
                  >
                    {item.era}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Detailed Monograph */}
          <div className="lg:col-span-7 p-7 sm:p-10 bg-[#FBF9F5] flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9A3412] tabular-nums">
                {HERITAGE_MILESTONES[selectedMilestoneIdx].year} ·{' '}
                {HERITAGE_MILESTONES[selectedMilestoneIdx].era}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-medium mt-3 leading-[1.15]">
                {HERITAGE_MILESTONES[selectedMilestoneIdx].title}
              </h3>
              <p className="text-[16px] text-[#44403C] leading-[1.75] mt-5">
                {HERITAGE_MILESTONES[selectedMilestoneIdx].summary}
              </p>
            </div>
            <div className="mt-10 pt-4 border-t border-[#D6CEBE]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#78716C]">
                Archival Reference: {HERITAGE_MILESTONES[selectedMilestoneIdx].citation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Diptych */}
      <section className="grid grid-cols-1 md:grid-cols-2 border border-[#D6CEBE] bg-[#FBF9F5]">
        <div className="p-8 sm:p-10 md:border-r border-b md:border-b-0 border-[#D6CEBE]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412]">
            01 · Vision
          </p>
          <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-3">
            A Living Conservatory for North Indian Performing Arts
          </h2>
          <p className="text-[15px] text-[#44403C] leading-relaxed mt-4">
            To safeguard the architectural heritage of Chandigarh’s historic 1981 revolving stage
            while transforming O.C.F. Sanskritik Manch into a year-round civic sanctuary for theatre,
            classical music, dance, archival research, and inter-generational community craft.
          </p>
        </div>
        <div className="p-8 sm:p-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412]">
            02 · Mission
          </p>
          <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-3">
            Authenticity, Inclusion &amp; Technical Excellence
          </h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-[#44403C]">
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-[#9A3412]">—</span>
              <span>
                Preserve literary Hindi-Awadhi drama, live classical accompaniment, and handcrafted
                physical stagecraft.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-[#9A3412]">—</span>
              <span>
                Champion secular harmony and mentor young women artists across performance,
                technical consoles, and stage direction.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="font-mono text-[#9A3412]">—</span>
              <span>
                Make our Sector 29 amphitheatre and professional lighting-and-sound inventory
                accessible to artists, schools, and cultural producers across Tricity.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Four Generations & Cultural Inclusion */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 border border-[#D6CEBE] bg-[#FBF9F5] p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F]">
            Four-Generation Stage Lineage (Dainik Jagran &amp; Dainik Tribune)
          </p>
          <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-2">
            One Family’s Unbroken Passage Across the Turntable
          </h2>
          <div className="mt-6 divide-y divide-[#D6CEBE] border-t border-[#D6CEBE]">
            {FOUR_GENERATIONS.map((gen) => (
              <div key={gen.generation} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <div className="sm:col-span-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A3412]">
                    {gen.generation} · Since {gen.since}
                  </p>
                  <p className="font-serif text-xl text-[#1C1917] font-medium mt-0.5">
                    {gen.name}
                  </p>
                </div>
                <div className="sm:col-span-8 text-sm text-[#44403C] leading-relaxed self-center">
                  {gen.roles}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 border border-[#D6CEBE] bg-[#F7F4EE] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F]">
              Secular Harmony &amp; Women’s Leadership
            </p>
            <h2 className="font-serif text-3xl text-[#1C1917] font-medium mt-2">
              A Stage Belonging to All of Chandigarh
            </h2>
            <div className="mt-5 space-y-4 text-sm text-[#44403C] leading-relaxed">
              <p>
                <strong className="text-[#1C1917]">Interfaith Brotherhood:</strong> Celebrated by{' '}
                <em>Hindustan Times</em>, devout Muslim artist{' '}
                <strong className="text-[#1C1917]">Sanwar Khan</strong> portrayed Mata Sita for over
                thirteen years, while Sikh artist{' '}
                <strong className="text-[#1C1917]">Harvinder Singh</strong> has graced the Sector 29
                stage since 1990.
              </p>
              <p>
                <strong className="text-[#1C1917]">Women from Acting to Direction:</strong> Since
                2005, women artists have transformed the Manch—including{' '}
                <strong className="text-[#1C1917]">
                  Jaspreet Kaur, Vidushi, Swati, Aditi, Meenakshi, Shubhra Singh, Meenakshi Bhatt,
                  Jahanvi, Ritu Sharma, Mukta, Manpreet, and Kavita
                </strong>
                —leading both onstage principal roles and backstage production.
              </p>
            </div>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#78716C] mt-6 pt-4 border-t border-[#D6CEBE]">
            Verified Press Records · OCF-PR-2018-02 &amp; OCF-PR-2023-09
          </p>
        </div>
      </section>

      {/* Founding Pillars Tribute */}
      <section className="border-t border-[#D6CEBE] pt-12">
        <div className="pb-6 border-b border-[#D6CEBE]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F] mb-2">
            In Reverence · Founding Architects (1967 &amp; 1981)
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-medium">
            Founders &amp; Revolving Stage Builders
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#D6CEBE]">
          {FOUNDERS_TRIBUTE.map((founder, idx) => (
            <div
              key={founder.name}
              className={`p-6 sm:p-7 bg-[#FBF9F5] ${
                idx % 2 === 0 ? 'md:border-r border-[#D6CEBE]' : ''
              } ${idx >= 2 ? 'border-t border-[#D6CEBE]' : ''} ${
                idx === 1 ? 'border-t md:border-t-0 border-[#D6CEBE]' : ''
              }`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A3412]">
                {founder.title}
              </p>
              <h3 className="font-serif text-2xl text-[#1C1917] font-medium mt-1.5">
                {founder.name}
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed mt-3">{founder.contribution}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Current Management Committee & Team */}
      <section className="border-t border-[#D6CEBE] pt-12">
        <div className="pb-6 border-b border-[#D6CEBE]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78350F] mb-2">
            Governance &amp; Production Leadership
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-medium">
            Management Committee &amp; Team
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-[#D6CEBE]">
          {MANAGEMENT_COMMITTEE.map((member, idx) => (
            <article
              key={member.name}
              className="p-6 sm:p-7 border-b border-[#D6CEBE] md:border-r bg-[#F7F4EE] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5DFD3]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#9A3412] font-medium">
                    {member.role}
                  </span>
                  <span className="font-mono text-[10px] text-[#78716C] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-[#1C1917] font-medium mt-4">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-[#78350F] mt-1">{member.portfolio}</p>
                <p className="text-sm text-[#44403C] leading-relaxed mt-3">{member.tenureNote}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

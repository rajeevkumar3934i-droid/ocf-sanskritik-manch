import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  Film,
  Image as ImageIcon,
  Newspaper,
  RotateCcw,
  Search,
  Upload,
  X,
} from 'lucide-react';
import {
  GalleryPhoto,
  MANCH_ASSETS,
  PHOTO_GALLERY,
  PRESS_ARCHIVE,
  PressArticle,
  VIDEO_ARCHIVE,
} from '../data/heritageData';
import { CuratedMediaImage } from '../components/CuratedMediaImage';
import { CuratedMediaMap } from '../utils/mediaStore';

interface ArchiveViewProps {
  initialTab?: 'press' | 'photos' | 'videos';
  curatedMedia: CuratedMediaMap;
  onUploadMedia: (slotId: string, dataUrl: string) => void;
  onRemoveMedia: (slotId: string) => void;
  onClearAllMedia: () => void;
}

const ERAS: Array<'All' | PressArticle['era']> = ['All', '1990s–2000s', '2010s', '2020s'];
const PHOTO_CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Ramleela',
  'Stage Architecture',
  'Music & Drama',
  'Press & Archive',
  'Technical Rig',
];

const CURATOR_SLOTS = [
  { id: 'official_crest_logo', label: 'Official Crest Logo (Header & Hero)' },
  { id: 'home_hero_stage', label: 'Home Hero Stage Photograph' },
  ...PHOTO_GALLERY.map((g) => ({ id: g.curatorSlotId, label: `Gallery: ${g.title}` })),
  ...PRESS_ARCHIVE.map((p) => ({
    id: p.curatorSlotId,
    label: `Press Scan: ${p.publication} (${p.date})`,
  })),
];

export function ArchiveView({
  initialTab = 'press',
  curatedMedia,
  onUploadMedia,
  onRemoveMedia,
  onClearAllMedia,
}: ArchiveViewProps) {
  const [activeTab, setActiveTab] = useState<'press' | 'photos' | 'videos'>(initialTab);
  const [eraFilter, setEraFilter] = useState<'All' | PressArticle['era']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState<PressArticle | null>(null);

  const [photoFilter, setPhotoFilter] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const [showCuratorDrawer, setShowCuratorDrawer] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(CURATOR_SLOTS[0].id);
  const [uploadStatus, setUploadStatus] = useState('');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const filteredPress = useMemo(() => {
    return PRESS_ARCHIVE.filter((article) => {
      const matchesEra = eraFilter === 'All' || article.era === eraFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        article.headline.toLowerCase().includes(q) ||
        article.subheadline.toLowerCase().includes(q) ||
        article.publication.toLowerCase().includes(q) ||
        article.journalist.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q);
      return matchesEra && matchesQuery;
    });
  }, [eraFilter, searchQuery]);

  const filteredPhotos = useMemo(() => {
    if (photoFilter === 'All') return PHOTO_GALLERY;
    return PHOTO_GALLERY.filter((p) => p.category === photoFilter);
  }, [photoFilter]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadStatus('Please choose a valid JPEG, PNG, or WebP image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadMedia(selectedSlotId, reader.result);
        setUploadStatus(`Saved original scan into slot "${selectedSlotId}" on this browser.`);
      }
    };
    reader.readAsDataURL(file);
  };

  const uploadedCount = Object.keys(curatedMedia).length;

  return (
    <div className="py-10 lg:py-14 space-y-10">
      {/* Header & Sub-Tab Controls */}
      <header className="border-b border-[#D6CEBE] pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3412] mb-2">
              Chandigarh Heritage Vault · 1967 – 2026
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#1C1917] font-medium">
              Press Clippings, Photo &amp; Video Archive
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setShowCuratorDrawer((v) => !v)}
            className="px-4 py-2.5 border border-[#D6CEBE] bg-[#FBF9F5] hover:border-[#1C1917] text-xs font-mono uppercase tracking-[0.12em] text-[#1C1917] flex items-center gap-2 self-start lg:self-end cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#9A3412]" />
            <span>
              Curator Vault Upload {uploadedCount > 0 ? `(${uploadedCount})` : ''}
            </span>
          </button>
        </div>

        {/* Archive Section Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-[#E5DFD3]">
          <button
            type="button"
            onClick={() => setActiveTab('press')}
            className={`px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] border flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'press'
                ? 'bg-[#1C1917] text-[#F7F4EE] border-[#1C1917]'
                : 'bg-[#FBF9F5] text-[#57534E] border-[#D6CEBE] hover:border-[#1C1917]'
            }`}
          >
            <Newspaper className="w-3.5 h-3.5" />
            <span>Press Clippings ({PRESS_ARCHIVE.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('photos')}
            className={`px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] border flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'photos'
                ? 'bg-[#1C1917] text-[#F7F4EE] border-[#1C1917]'
                : 'bg-[#FBF9F5] text-[#57534E] border-[#D6CEBE] hover:border-[#1C1917]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Photo Gallery ({PHOTO_GALLERY.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('videos')}
            className={`px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] border flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'videos'
                ? 'bg-[#1C1917] text-[#F7F4EE] border-[#1C1917]'
                : 'bg-[#FBF9F5] text-[#57534E] border-[#D6CEBE] hover:border-[#1C1917]'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Video Archive ({VIDEO_ARCHIVE.length})</span>
          </button>
        </div>
      </header>

      {/* Curator Vault Upload Panel (Optional live committee photo/scan override) */}
      {showCuratorDrawer && (
        <section className="border border-[#1C1917] bg-[#FBF9F5] p-6 space-y-4">
          <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#D6CEBE]">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A3412]">
                Committee Archival Tool · Local Browser Persistence
              </p>
              <h2 className="font-serif text-2xl text-[#1C1917] font-medium mt-0.5">
                Attach Original Vault Photos or Newspaper Scans
              </h2>
              <p className="text-xs text-[#57534E] mt-1">
                Committee members may replace any gallery plate, press clipping image, or crest slot
                with original scanned vault files immediately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCuratorDrawer(false)}
              className="p-1.5 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              aria-label="Close curator vault drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-6">
              <label
                htmlFor="curator-slot"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
              >
                Target Image Slot
              </label>
              <select
                id="curator-slot"
                value={selectedSlotId}
                onChange={(e) => setSelectedSlotId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border border-[#D6CEBE] text-xs text-[#1C1917]"
              >
                {CURATOR_SLOTS.map((slot) => (
                  <option key={slot.id} value={slot.id}>
                    {slot.label} {curatedMedia[slot.id] ? '(Custom Attached)' : ''}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-4">
              <label
                htmlFor="curator-file"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E] mb-1.5"
              >
                Choose Image File (JPG / PNG)
              </label>
              <input
                id="curator-file"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full text-xs text-[#1C1917] file:mr-3 file:py-2 file:px-3 file:border file:border-[#1C1917] file:bg-[#1C1917] file:text-[#F7F4EE] file:font-mono file:text-[10px] file:uppercase file:cursor-pointer"
              />
            </div>
            <div className="md:col-span-2 flex gap-2">
              {curatedMedia[selectedSlotId] && (
                <button
                  type="button"
                  onClick={() => {
                    onRemoveMedia(selectedSlotId);
                    setUploadStatus('Restored default archival plate for this slot.');
                  }}
                  className="px-3 py-2.5 border border-[#D6CEBE] hover:border-[#9A3412] text-[10px] font-mono uppercase tracking-[0.1em] text-[#9A3412] cursor-pointer"
                >
                  Reset Slot
                </button>
              )}
              {uploadedCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClearAllMedia();
                    setUploadStatus('Cleared all custom browser uploads.');
                  }}
                  className="px-3 py-2.5 border border-[#D6CEBE] hover:border-[#1C1917] text-[10px] font-mono uppercase tracking-[0.1em] text-[#57534E] flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset All</span>
                </button>
              )}
            </div>
          </div>

          {uploadStatus && (
            <p className="font-mono text-xs text-[#9A3412] pt-1">{uploadStatus}</p>
          )}
        </section>
      )}

      {/* ==================== TAB 1: CHANDIGARH PRESS BROADSHEET ARCHIVE ==================== */}
      {activeTab === 'press' && (
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#D6CEBE] bg-[#FBF9F5] p-4">
            <div className="flex flex-wrap gap-1.5">
              {ERAS.map((era) => (
                <button
                  key={era}
                  type="button"
                  onClick={() => setEraFilter(era)}
                  className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    eraFilter === era
                      ? 'bg-[#1C1917] text-[#F7F4EE] border-[#1C1917]'
                      : 'bg-[#F7F4EE] text-[#57534E] border-[#D6CEBE] hover:border-[#1C1917]'
                  }`}
                >
                  {era}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search publication, name, headline..."
                className="w-full pl-9 pr-3 py-2 bg-[#F7F4EE] border border-[#D6CEBE] text-xs text-[#1C1917] focus:border-[#1C1917] focus:outline-none"
              />
            </div>
          </div>

          {filteredPress.length === 0 ? (
            <div className="border border-[#D6CEBE] bg-[#FBF9F5] p-10 text-center text-sm text-[#57534E]">
              No archived press clippings matched your filter. Try clearing the search query.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#D6CEBE]">
              {filteredPress.map((article) => (
                <article
                  key={article.id}
                  className="p-6 sm:p-7 border-r border-b border-[#D6CEBE] bg-[#FBF9F5] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DFD3] font-mono text-[10px] uppercase tracking-[0.14em]">
                      <span className="text-[#9A3412] font-medium">
                        {article.publication} · {article.language}
                      </span>
                      <span className="text-[#78716C] tabular-nums">
                        {article.accessionNo} · {article.date}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-[26px] leading-[1.22] text-[#1C1917] font-medium mt-4">
                      {article.headline}
                    </h2>
                    <p className="text-xs font-medium text-[#78350F] mt-1.5">
                      {article.subheadline}
                    </p>
                    <p className="text-sm text-[#44403C] leading-relaxed mt-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5DFD3] flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78716C]">
                      By {article.journalist} · {article.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setReadingArticle(article)}
                      className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] shrink-0 cursor-pointer"
                    >
                      Open Transcript →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB 2: PHOTO GALLERY ==================== */}
      {activeTab === 'photos' && (
        <section className="space-y-6">
          <div className="flex flex-wrap gap-1.5">
            {PHOTO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPhotoFilter(cat)}
                className={`px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  photoFilter === cat
                    ? 'bg-[#1C1917] text-[#F7F4EE] border-[#1C1917]'
                    : 'bg-[#FBF9F5] text-[#57534E] border-[#D6CEBE] hover:border-[#1C1917]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo) => (
              <figure
                key={photo.id}
                onClick={() => setLightboxPhoto(photo)}
                className="border border-[#D6CEBE] bg-[#FBF9F5] cursor-pointer group flex flex-col justify-between"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#1C1917]">
                  <CuratedMediaImage
                    src={MANCH_ASSETS[photo.imageKey]}
                    slotId={photo.curatorSlotId}
                    curatedMedia={curatedMedia}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <figcaption className="p-4 sm:p-5 border-t border-[#D6CEBE] flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A3412]">
                      {photo.category} · {photo.year}
                    </p>
                    <h3 className="font-serif text-xl text-[#1C1917] font-medium mt-1">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-[#57534E] leading-relaxed mt-2">{photo.caption}</p>
                  </div>
                  <p className="font-mono text-[10px] text-[#78716C] mt-3 pt-2 border-t border-[#E5DFD3]">
                    {photo.credit}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* ==================== TAB 3: VIDEO GALLERY ==================== */}
      {activeTab === 'videos' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VIDEO_ARCHIVE.map((vid) => (
            <article
              key={vid.id}
              className="border border-[#D6CEBE] bg-[#FBF9F5] flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-[#1C1917]">
                  <CuratedMediaImage
                    src={MANCH_ASSETS[vid.thumbnailKey]}
                    slotId={`video_thumb_${vid.id}`}
                    curatedMedia={curatedMedia}
                    alt={vid.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A3412] pb-2 border-b border-[#E5DFD3]">
                    <span>{vid.category}</span>
                    <span className="text-[#57534E] tabular-nums">
                      {vid.year} · {vid.duration}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#1C1917] font-medium mt-3">
                    {vid.title}
                  </h3>
                  <p className="text-sm text-[#44403C] leading-relaxed mt-2">{vid.description}</p>
                  <ul className="mt-4 space-y-1 text-xs text-[#57534E]">
                    {vid.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="font-mono text-[#9A3412]">—</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-[#D6CEBE] flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78716C]">
                  External Broadcast Archive
                </span>
                <a
                  href={vid.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono uppercase tracking-[0.14em] text-[#9A3412] hover:text-[#1C1917] flex items-center gap-1.5"
                >
                  <span>Watch Archive</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* ==================== MODAL: PRESS CLIPPING READER ==================== */}
      {readingArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1917]/75 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="press-modal-title"
        >
          <div className="bg-[#F7F4EE] border border-[#1C1917] max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-[#FBF9F5] border-b border-[#D6CEBE] px-6 py-4 flex items-center justify-between gap-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A3412]">
                {readingArticle.publication} · {readingArticle.date} · {readingArticle.accessionNo}
              </div>
              <button
                type="button"
                onClick={() => setReadingArticle(null)}
                className="p-1.5 text-[#1C1917] hover:text-[#9A3412] cursor-pointer"
                aria-label="Close press clipping reader"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2
                  id="press-modal-title"
                  className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-medium leading-[1.15]"
                >
                  {readingArticle.headline}
                </h2>
                <p className="text-sm font-medium text-[#78350F] mt-2">
                  {readingArticle.subheadline}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#78716C] mt-3">
                  Reported by {readingArticle.journalist} · Category: {readingArticle.category}
                </p>
              </div>

              <div className="aspect-[16/9] w-full overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF]">
                <CuratedMediaImage
                  src={MANCH_ASSETS[readingArticle.imageKey]}
                  slotId={readingArticle.curatorSlotId}
                  curatedMedia={curatedMedia}
                  alt={readingArticle.headline}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4 text-[15px] leading-[1.75] text-[#292524]">
                {readingArticle.fullText.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL: PHOTO LIGHTBOX ==================== */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1917]/85 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FBF9F5] border border-[#1C1917] max-w-4xl w-full overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#D6CEBE] flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A3412]">
                {lightboxPhoto.category} · {lightboxPhoto.year}
              </span>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="p-1 text-[#1C1917] hover:text-[#9A3412] cursor-pointer"
                aria-label="Close photo lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[65vh] overflow-hidden bg-[#12100E] flex items-center justify-center">
              <CuratedMediaImage
                src={MANCH_ASSETS[lightboxPhoto.imageKey]}
                slotId={lightboxPhoto.curatorSlotId}
                curatedMedia={curatedMedia}
                alt={lightboxPhoto.title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 border-t border-[#D6CEBE]">
              <h3 className="font-serif text-2xl text-[#1C1917] font-medium">
                {lightboxPhoto.title}
              </h3>
              <p className="text-sm text-[#44403C] mt-1">{lightboxPhoto.caption}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78716C] mt-3">
                {lightboxPhoto.credit}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

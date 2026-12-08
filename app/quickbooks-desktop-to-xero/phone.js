export default function Phone({ title, file, poster, wide = false, feature = false }) {
  return <figure className={feature ? 'phone-feature' : 'phone-proof'}>
    <div className="phone-frame">
      <div className="phone-screen">
        <video aria-label={title} controls playsInline preload="none" poster={poster} src={'/' + file + '.mp4'} />
      </div>
    </div>
    <figcaption>{title}{wide && <span> · Landscape video</span>}</figcaption>
  </figure>;
}

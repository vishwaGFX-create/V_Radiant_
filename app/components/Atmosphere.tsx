// Fixed holographic glow (mandatory radial-gradient ellipse, blue + violet) and
// the 3% grain overlay. Pure CSS layers defined in globals.css.
export default function Atmosphere() {
  return (
    <>
      <div className="holo-glow" aria-hidden />
      <div className="grain" aria-hidden />
    </>
  );
}

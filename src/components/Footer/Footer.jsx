export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#071632] py-12 text-center sm:py-16"
      role="contentinfo"
    >
      <div className="mx-auto max-w-4xl px-5 font-body text-sm text-white/60">
        <p className="font-heading text-lg font-semibold text-white">Living Aquarium Studio</p>
        <p className="mt-2">Custom terrariums, aquariums, and living installations.</p>
        <p className="mt-6 text-white/40">
          © {new Date().getFullYear()} Living Aquarium. Crafted for thriving ecosystems.
        </p>
      </div>
    </footer>
  )
}

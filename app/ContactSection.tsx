/** Блок контактної форми. Ціль пункту меню «Contact» і кнопки в hero. */
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-6 pb-section">
      <div className="mx-auto w-full max-w-page">
        {/* ТИМЧАСОВО: у каркасі лише заголовок. Поля форми зʼявляться окремим кроком. */}
        <div className="border-b border-line pb-6">
          <h2 id="contact-title" className="text-display-l">
            Contact me
          </h2>
        </div>
      </div>
    </section>
  );
}

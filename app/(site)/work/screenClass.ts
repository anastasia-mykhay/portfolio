/*
  Скріншот кейсу: непрозорий отримує rounded-image і shadow-screen.
  Прозорий (заокруглення й тінь уже намальовані у файлі, наприклад телефони Miri)
  лишається без них, інакше навколо нього видно прямокутник.
*/
export function screenClass(opaque: boolean) {
  return opaque ? "rounded-image shadow-screen" : "";
}

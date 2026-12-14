import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BackToProjects } from "./BackToProjects";

const description = `
Посилання-плашка, яке повертає зі сторінки кейсу до секції проєктів на головній: ліворуч чотири крапки в кольорах проєктів, праворуч текст «Back to projects». Без заливки, з тонкою світлою напівпрозорою межею.

### Параметри

Пропсів, варіантів і розмірів немає, тому панель Controls порожня. Адреса (\`/#projects\`) і текст задані в компоненті.

### Стани

| Стан | Плашка | Крапки | Як перевірити |
| --- | --- | --- | --- |
| default | без заливки, межа \`text-on-dark\` на 35%, текст \`text-on-dark\` | стоять щільніше (\`gap-2\`) | нічого не робити |
| hover | фон і межа плавно стають \`canvas\`, текст стає \`text\` | плавно розсуваються (\`gap-3\`), текст трохи зсувається праворуч | навести мишу |
| focus-visible | як hover, і ще світлий контур \`text-on-dark\` з відступом | як hover | клацнути на порожньому темному місці прикладу й натиснути Tab |

Плашка при цьому стає трохи ширшою: лишайте праворуч від неї вільне місце. Стану disabled немає. Перемикача станів у Controls немає: hover і focus-visible тут справжні.

У прикладі клік нікуди не переходить, щоб перегляд Storybook не зламався. На сайті це звичайне посилання.

**Зменшений рух** (\`prefers-reduced-motion\`): вигляд змінюється одразу, без переходів.

### Доступність

Це справжнє посилання (\`<a>\` з \`href\`). На нього переходять клавішею Tab, а відкривають клавішею Enter. Крапки декоративні й приховані від читачів екрана (\`aria-hidden\`).

### Токени

- Кольори: \`canvas-dark\` (фон, його задає сторінка), \`text-on-dark\` (текст, межа, контур фокуса), \`canvas\` (фон і межа на hover і focus), \`text\` (текст на hover і focus), \`project-miri\`, \`project-studio\`, \`project-rentflow\`, \`project-sema\` (крапки, у такому порядку).
- Текст: \`text-label\` і \`uppercase\`.
- Розмір крапок: \`size-dot\`. Радіус плашки й крапок: \`rounded-control\`.
- Відступи: \`px-4\`, \`py-2\` (усередині), \`gap-3\` (крапки й текст), \`gap-2\` (між крапками).
- Рух: \`duration-450\` (кольори), \`duration-500\` і \`ease-ring\` (крапки). Крива \`ease-ring\` призначена для кільця, а для цих крапок дозволена як виняток.

### Контраст

| Пара | Контраст | Потрібно |
| --- | --- | --- |
| \`text-on-dark\` на \`canvas-dark\` (текст у default) | 16.29 : 1 | 4.5 : 1 |
| \`text\` на \`canvas\` (текст на hover і focus) | 15.49 : 1 | 4.5 : 1 |
| контур фокуса \`text-on-dark\` на \`canvas-dark\` | 16.29 : 1 | 3 : 1 |

Межа в default декоративна: посилання видно за текстом.

### Коли використовувати

Лише на темному фоні \`canvas-dark\`, один раз угорі сторінки кейсу. Місце на сторінці задає сторінка: зовнішніх відступів компонент не має.

Не використовуйте на світлому фоні, на картках проєктів і для інших адрес чи дій: для них є \`Button\` і \`NavLink\`.

### Як брати в код

\`\`\`tsx
import { BackToProjects } from "@/components/BackToProjects";

<div className="bg-canvas-dark p-6">
  <BackToProjects />
</div>
\`\`\`
`;

const meta = {
  title: "Components/BackToProjects",
  component: BackToProjects,
  tags: ["autodocs"],
  parameters: {
    controls: { disable: true },
    docs: { description: { component: description } },
  },
  decorators: [
    /* Темний фон прикладу. Плашка ліворуч, як на сторінці кейсу: вона росте праворуч. Клік скасовуємо, щоб перегляд Storybook нікуди не переходив. */
    (Story) => (
      <div
        className="flex bg-canvas-dark p-8"
        onClickCapture={(event) => event.preventDefault()}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BackToProjects>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

import {
  Controls,
  Description,
  Primary,
  Title,
  Unstyled,
} from "@storybook/addon-docs/blocks";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ReactNode } from "react";
import { NavLink } from "./NavLink";

const description = `
Одне текстове посилання меню: імʼя й пункти в шапці сайту та посилання у футері. Лежить на темному фоні \`canvas-dark\`. Без заливки й рамки; лінія під словом є лише в поточної сторінки. Великі літери додає сам компонент.

### Параметри

| Проп | Тип | За замовчуванням | Що це |
| --- | --- | --- | --- |
| \`children\` | \`ReactNode\` | немає, обовʼязковий | текст посилання; імʼя в шапці передають двома рядками (два \`span\` з класом \`block\`) |
| \`href\` | \`string\` | немає, обовʼязковий | адреса, наприклад \`/about\` |
| \`current\` | \`boolean\` | \`false\` | поточна сторінка: лінія під словом і \`aria-current="page"\` |
| \`placement\` | \`"inline"\`, \`"menu"\`, \`"footer"\` | \`"inline"\` | де стоїть посилання; задає зону натискання |

### Варіанти і стани

| \`placement\` | Зона натискання | Де |
| --- | --- | --- |
| \`inline\` | без полів | імʼя в шапці |
| \`menu\` | до \`lg\` на всю ширину, з полями зверху й знизу (не нижче 44 px); від \`lg\` невеликі поля з усіх боків (не нижче 24 px), зовнішній відступ того самого розміру повертає місце, тому сусіди не зсуваються | пункти меню |
| \`footer\` | з меншими полями зверху й знизу (не нижче 24 px) | посилання футера |

| Стан | Вигляд | Як перевірити |
| --- | --- | --- |
| default | текст \`text-on-dark\` | нічого не робити |
| current | лінія кольору \`accent\` під словом; слова не зсуваються | увімкнути \`current\` в Controls |
| hover | текст \`link-hover\`, лінія поточної сторінки лишається | навести мишу |
| focus-visible | текст \`text-on-dark\`, навколо контур 2 px кольору \`text-on-dark\` на відстані 4 px від тексту (у \`menu\` від \`lg\` цю відстань дає поле, а не відступ контуру) | клацнути на порожньому темному місці прикладу й натиснути Tab |

Колір змінюється одразу, без плавного переходу. Станів disabled і active немає. Перемикача hover і focus у Controls немає: вони тут справжні.

У прикладах на цій сторінці й в історії клік нікуди не переходить, щоб перегляд Storybook не зламався. На сайті це звичайне посилання.

### Доступність

Це справжнє посилання (\`<a>\` з \`href\`). Для якорів (адреси, що починаються з \`#\` або \`/#\`) це звичайний \`<a>\`, тому повторний клік знову прокручує; для решти \`Link\` з Next.js. Якорі розділів головної пишіть як \`/#…\`, щоб вони працювали з будь-якої сторінки. Поточну сторінку скрінрідер дізнається з \`aria-current\`, а не лише з лінії. На посилання переходять клавішею Tab, а відкривають клавішею Enter.

### Токени

- Кольори: \`text-on-dark\` (текст і контур фокуса), \`link-hover\` (текст на hover), \`accent\` (лінія поточної сторінки), \`canvas-dark\` (фон, його задає смуга, а не компонент).
- Текст: \`text-label\` і \`uppercase\`.
- Відступи: лише для зони натискання (\`py-3\` у \`menu\` до \`lg\`; \`p-1\` разом із \`-m-1\` у \`menu\` від \`lg\`; \`py-2\` у \`footer\`). Радіусів і тіней компонент не має.

### Контраст

| Пара | Контраст | Потрібно |
| --- | --- | --- |
| \`text-on-dark\` на \`canvas-dark\` (текст у default і focus) | 16.29 : 1 | 4.5 : 1 |
| \`link-hover\` на \`canvas-dark\` (текст на hover) | 7.93 : 1 | 4.5 : 1 |
| \`accent\` на \`canvas-dark\` (лінія поточної сторінки) | 7.93 : 1 | 3 : 1 |
| контур фокуса \`text-on-dark\` на \`canvas-dark\` | 16.29 : 1 | 3 : 1 |

### Ряд посилань

Компонент не має зовнішніх відступів. Проміжки й розділювальні лінії задає той, хто складає список: шапка або футер сайту. Ряд нижче на цій сторінці лише приклад.

### Коли використовувати

Для меню й посилань футера на темному фоні \`canvas-dark\`.

Не використовуйте:

- на світлому фоні й на картках проєктів: білий текст там не читається;
- замість кнопки: для дії на сторінці потрібна кнопка, а не посилання;
- для посилань усередині тексту, email, «Back to top» і кнопок рейки проєктів: це інші елементи.

### Як брати в код

\`\`\`tsx
import { NavLink } from "@/components/NavLink";

<NavLink href="/about" placement="menu" current>About me</NavLink>
\`\`\`
`;

/** Темний фон прикладу. Клік скасовуємо, щоб перегляд Storybook нікуди не переходив. */
function DarkCanvas({ children }: { children: ReactNode }) {
  return (
    <div
      className="flex justify-center bg-canvas-dark p-8"
      onClickCapture={(event) => event.preventDefault()}
    >
      {children}
    </div>
  );
}

function DocsPage() {
  return (
    <>
      <Title />
      <Description />
      <Primary />
      <Controls />
      <h3>Приклад ряду</h3>
      {/* Unstyled: щоб стилі сторінки docs не змінювали вигляд посилань. */}
      <Unstyled>
        <DarkCanvas>
          <div className="flex gap-8">
            <NavLink href="/#projects">Projects</NavLink>
            <NavLink href="/about" current>
              About me
            </NavLink>
            <NavLink href="/contact">Contact</NavLink>
          </div>
        </DarkCanvas>
      </Unstyled>
    </>
  );
}

const meta = {
  title: "Components/NavLink",
  component: NavLink,
  tags: ["autodocs"],
  argTypes: {
    children: { control: "text", description: "Текст посилання." },
    href: { control: "text", description: "Адреса посилання." },
    current: { control: "boolean", description: "Поточна сторінка." },
    placement: {
      control: "select",
      options: ["inline", "menu", "footer"],
      description: "Де стоїть посилання: задає зону натискання.",
    },
  },
  args: {
    children: "About me",
    href: "/about",
    current: false,
    placement: "inline",
  },
  parameters: {
    nextjs: { appDirectory: true },
    docs: { description: { component: description }, page: DocsPage },
  },
  decorators: [
    (Story) => (
      <DarkCanvas>
        <Story />
      </DarkCanvas>
    ),
  ],
} satisfies Meta<typeof NavLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

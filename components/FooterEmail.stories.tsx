import {
  Controls,
  Description,
  Primary,
  Title,
} from "@storybook/addon-docs/blocks";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FooterEmailView } from "./FooterEmail";

const description = `
Email у футері на темному фоні \`canvas-dark\`. Захищає адресу від простих ботів: у HTML із сервера її немає, вона складається з частин уже в браузері. Захист неповний: боти, які виконують JavaScript або читають скрипти, можуть отримати адресу.

**ТИМЧАСОВО:** зараз це адреса-заглушка, справжньої ще немає.

**Зараз не показується на сайті:** у футері лише імʼя та «Back to top». Компонент збережено, щоб email можна було повернути.

### Параметри

\`FooterEmail\`, який стоїть на сайті, пропсів не має. Історія показує його вигляд, \`FooterEmailView\`:

| Проп | Тип | За замовчуванням | Що це |
| --- | --- | --- | --- |
| \`address\` | \`string\` | немає | готова адреса; без неї місце порожнє |

### Варіанти і стани

| Стан | Вигляд | Як перевірити |
| --- | --- | --- |
| порожній (поки скрипт не спрацював або без JavaScript) | порожнє місце заввишки в рядок email, без тексту й посилання | у Controls вимкнути \`loaded\` |
| default | адреса, \`text-email\`, \`text-on-dark\` | увімкнути \`loaded\` |
| hover | адреса кольору \`link-hover\` | навести мишу |
| focus-visible | контур 2 px кольору \`text-on-dark\` з відступом 4 px | клацнути на порожньому темному місці й натиснути Tab |

Висота в обох станах щонайменше один рядок email, щоб футер не стрибав.

У цій історії клік по адресі не відкриває пошту. На сайті це посилання \`mailto:\`.

### Як змінити адресу

Частини адреси лежать у \`NAME_PARTS\` і \`DOMAIN_PARTS\` у \`FooterEmail.tsx\`. Не пишіть адресу цілою ні в коді, ні в історіях, ні в коментарях. Після зміни зберіть сайт і перевірте, що цілої адреси немає в результаті збірки.

### Токени

- Кольори: \`text-on-dark\` (адреса й контур фокуса, колір тексту задає футер), \`link-hover\`, \`canvas-dark\` (фон задає футер).
- Текст: \`text-email\`.

### Коли використовувати

Лише у футері, і лише коли вирішено повернути email. Для меню беріть \`NavLink\`.

### Як брати в код

\`\`\`tsx
import { FooterEmail } from "@/components/FooterEmail";

<FooterEmail />
\`\`\`
`;

function DocsPage() {
  return (
    <>
      <Title />
      <Description />
      <Primary />
      <Controls />
    </>
  );
}

type StoryArgs = { loaded: boolean; address: string };

const meta = {
  title: "Components/FooterEmail",
  tags: ["autodocs"],
  argTypes: {
    loaded: { control: "boolean", description: "Чи спрацював скрипт." },
    address: { control: "text", description: "Приклад адреси." },
  },
  // Вигадана адреса лише для перегляду. Справжню сюди не вписуйте.
  args: { loaded: true, address: ["name", "example.com"].join("@") },
  parameters: {
    docs: { description: { component: description }, page: DocsPage },
  },
  render: ({ loaded, address }) => (
    // Клік скасовуємо, щоб перегляд Storybook не відкривав пошту.
    <div
      className="bg-canvas-dark p-8 text-text-on-dark"
      onClickCapture={(event) => event.preventDefault()}
    >
      <FooterEmailView address={loaded ? address : undefined} />
    </div>
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

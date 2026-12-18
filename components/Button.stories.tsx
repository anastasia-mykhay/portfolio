import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка дизайн-системи для дії: основна або другорядна. Працює на світлому фоні \`canvas\` і темному \`canvas-dark\`. З \`href\` стає посиланням.

### Параметри

| Проп | Тип | За замовчуванням | Що це |
| --- | --- | --- | --- |
| \`children\` | \`string\` | немає, обовʼязковий | короткий текст дії |
| \`variant\` | \`primary\`, \`secondary\` | \`primary\` | важливість дії |
| \`size\` | \`md\`, \`lg\` | \`md\` | звичайний або великий |
| \`background\` | \`light\`, \`dark\` | \`light\` | фон, на якому стоїть кнопка |
| \`href\` | \`string\` | немає | адреса: кнопка стає посиланням |
| \`type\` | \`button\`, \`submit\` | \`button\` | тип кнопки без \`href\` |
| \`onClick\` | функція | немає | дія по клацанню, лише з клієнтського компонента |
| \`disabled\` | \`boolean\` | \`false\` | вимкнена кнопка |
| \`disabledHint\` | \`string\` | загальне пояснення | чому кнопка вимкнена і що зробити; порожній рядок прибирає пояснення |

### Варіанти і стани

| Стан | На темному фоні | На світлому фоні |
| --- | --- | --- |
| \`primary\` | заливка \`accent\`, текст \`text\` | заливка \`accent\`, текст \`text\`, межа \`text-muted\` |
| \`primary\`, hover | заливка \`accent-hover\`, текст \`text-on-dark\` | заливка \`canvas-dark\`, текст \`text-on-dark\` |
| \`secondary\` | межа \`text-muted-on-dark\`, текст \`text-on-dark\` | межа \`text-muted\`, текст \`text\` |
| \`secondary\`, hover | межа й текст \`accent\` | заливка \`accent\` |
| focus-visible | контур \`text-on-dark\` з відступом, одразу | контур \`text\` з відступом, одразу |
| натискання | ледь стискається (97%); \`primary\` ще й темнішає: заливка \`accent-pressed\` | ледь стискається (97%) |
| disabled, \`primary\` | заливка \`line-dark\`, текст \`text-muted-on-dark\` | заливка \`line\`, текст \`text-muted\` |
| disabled, \`secondary\` | межа \`line-dark\`, текст \`text-muted-on-dark\` | межа \`line\`, текст \`text-muted\` |

Hover перевіряється мишею, focus-visible клавішею Tab, натискання: затисніть кнопку. Зміни плавні, 200 мс, а натискання видно одразу, щоб його було помітно й під час швидкого кліку. Зі зменшеним рухом кольори змінюються так само плавно, а кнопка не стискається. Вимкнена кнопка на натискання не реагує.

### Доступність

- Вимкнена кнопка має \`aria-disabled\`, а не атрибут \`disabled\`: вона лишається у фокусі.
- Пояснення під нею звʼязане через \`aria-describedby\`. Порожній \`disabledHint\` лише тоді, коли причину називає сам текст кнопки, наприклад «Sending…» під час надсилання.
- Вимкнена кнопка нічого не виконує, не надсилає форму й не веде за \`href\`.

### Токени

- Кольори: \`accent\`, \`accent-hover\`, \`accent-pressed\`, \`text\`, \`text-on-dark\`, \`text-muted\`, \`text-muted-on-dark\`, \`canvas-dark\`, \`line\`, \`line-dark\`.
- Текст: \`text-label\` (\`md\`), \`text-body\` (\`lg\`), \`text-small\` (пояснення). Великі літери додає компонент.
- Радіус: \`rounded-control\`.

### Коли використовувати

\`primary\` для однієї головної дії в блоці, \`secondary\` для менш важливої поруч. Не використовуйте для звичайних посилань меню (є \`NavLink\`) і для повернення вгору (є \`BackToTop\`).

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button href="#contact" background="dark">Discuss your project</Button>

<Button variant="secondary" size="lg">Send message</Button>

<Button disabled disabledHint="Write a message to send it.">Send message</Button>
\`\`\`
`;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    children: { control: "text" },
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    background: { control: "inline-radio", options: ["light", "dark"] },
    disabled: { control: "boolean" },
    disabledHint: { control: "text" },
    href: { control: false },
    type: { control: false },
    onClick: { control: false },
  },
  args: {
    children: "Discuss your project",
    variant: "primary",
    size: "md",
    background: "light",
    disabled: false,
    disabledHint: "Write a message to send it.",
  },
  parameters: { docs: { description: { component: description } } },
  render: (args) => (
    <div
      className={`flex justify-center p-8 ${
        args.background === "dark" ? "bg-canvas-dark" : "bg-canvas"
      }`}
    >
      <Button {...args} />
    </div>
  ),
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

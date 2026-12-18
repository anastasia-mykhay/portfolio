import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Поле форми: мітка, поле, підказка й помилка. Однорядкове або багаторядкове. Лише для темного фону \`canvas-dark\`.

### Параметри

| Проп | Тип | За замовчуванням | Що це |
| --- | --- | --- | --- |
| \`label\` | \`string\` | немає, обовʼязковий | мітка над полем |
| \`name\` | \`string\` | немає, обовʼязковий | імʼя поля у формі |
| \`id\` | \`string\` | створюється сам | власний id для посилань зі зведення помилок |
| \`type\` | \`text\`, \`email\` | \`text\` | тип однорядкового поля |
| \`multiline\` | \`boolean\` | \`false\` | багаторядкове поле, \`type\` тоді не діє |
| \`autoComplete\` | \`string\` | немає | чим браузеру заповнити поле: \`name\`, \`email\` |
| \`hint\` | \`string\` | немає | вимога під полем |
| \`error\` | \`string\` | немає | текст помилки, вмикає стан помилки |
| \`defaultValue\` | \`string\` | немає | початкове значення |

### Варіанти і стани

| Стан | Вигляд |
| --- | --- |
| default | межа \`text-muted-on-dark\`, без заливки |
| hover | межа \`accent\`, плавно за 200 мс |
| focus-visible (клацання або Tab) | одна лінія \`accent\` 2 px просто на межі, без відступу, одразу |
| filled | текст \`text-on-dark\` |
| error | товща межа \`error\`, під полем замість підказки іконка й текст \`error\`; на hover не змінюється, активне поле має лінію \`error\` 4 px |

Перемикач \`showError\` в Controls вмикає помилку з текстом \`errorText\`. Hover перевіряється мишею, фокус клавішею Tab або клацанням у полі.

### Доступність

- Мітка звʼязана з полем: клацання по ній ставить курсор у поле.
- Помилка або підказка звʼязана через \`aria-describedby\`, поле з помилкою має \`aria-invalid\`.
- Перед текстом помилки стоїть візуально прихований префікс «Error:».
- Колір не єдиний сигнал помилки: є іконка, текст і товща межа.
- Тексту-заповнювача всередині поля немає.

### Токени

- Кольори: \`text-on-dark\`, \`text-muted-on-dark\`, \`accent\` (hover і активне поле), \`error\`.
- Текст: \`text-body\` (значення), \`text-small\` (мітка, підказка, помилка).
- Радіус: \`rounded-field\`.

### Коли використовувати

У формі на темному фоні. На світлому фоні \`canvas\` не використовуйте: кольори на ньому не читаються. Перевірку значень і зведення помилок робить форма, не поле.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField id="email" name="email" type="email" label="Email" autoComplete="email" />

<FormField
  id="message"
  name="message"
  label="Message"
  multiline
  hint="Up to 1,000 characters"
  error="Enter your message"
/>
\`\`\`
`;

type StoryArgs = React.ComponentProps<typeof FormField> & {
  showError: boolean;
  errorText: string;
};

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    type: { control: "inline-radio", options: ["text", "email"] },
    multiline: { control: "boolean" },
    autoComplete: { control: "text" },
    hint: { control: "text" },
    defaultValue: { control: "text" },
    showError: { control: "boolean" },
    errorText: { control: "text" },
    error: { table: { disable: true } },
    name: { control: false },
    id: { control: false },
  },
  args: {
    label: "Email",
    name: "email",
    type: "email",
    multiline: false,
    autoComplete: "email",
    hint: "",
    defaultValue: "",
    showError: false,
    errorText: "Enter your email like this: name@example.com",
  },
  parameters: { docs: { description: { component: description } } },
  render: ({ showError, errorText, ...args }) => (
    <div className="bg-canvas-dark p-8">
      {/* key: без нього зміна defaultValue в Controls не оновлює поле. */}
      <FormField
        key={`${args.multiline}-${args.defaultValue}`}
        {...args}
        error={showError ? errorText : undefined}
      />
    </div>
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

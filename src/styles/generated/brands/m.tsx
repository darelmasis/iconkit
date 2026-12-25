import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  MagentoIconDefault,
  MailchimpIconDefault,
  MandalorianIconDefault,
  MarkdownIconDefault,
  MastodonIconDefault,
  MatrixIconDefault,
  MattermostIconDefault,
  MaxcdnIconDefault,
  MdbIconDefault,
  MedappsIconDefault,
  MediumIconDefault,
  MedrtIconDefault,
  MeetupIconDefault,
  MegaportIconDefault,
  MendeleyIconDefault,
  MetaIconDefault,
  MicroblogIconDefault,
  MicrosoftIconDefault,
  MintbitIconDefault,
  MixIconDefault,
  MixcloudIconDefault,
  MixerIconDefault,
  MizuniIconDefault,
  ModxIconDefault,
  MoneroIconDefault,
} from "../../../icons/static/brands/m.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const MagentoVariants = {
  "default": MagentoIconDefault,
};

export const MagentoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagentoVariants[variant as keyof typeof MagentoVariants]
      ?? MagentoVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagentoIcon instead. */
export { MagentoIcon as Magento };

const MailchimpVariants = {
  "default": MailchimpIconDefault,
};

export const MailchimpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MailchimpVariants[variant as keyof typeof MailchimpVariants]
      ?? MailchimpVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MailchimpIcon instead. */
export { MailchimpIcon as Mailchimp };

const MandalorianVariants = {
  "default": MandalorianIconDefault,
};

export const MandalorianIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MandalorianVariants[variant as keyof typeof MandalorianVariants]
      ?? MandalorianVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MandalorianIcon instead. */
export { MandalorianIcon as Mandalorian };

const MarkdownVariants = {
  "default": MarkdownIconDefault,
};

export const MarkdownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MarkdownVariants[variant as keyof typeof MarkdownVariants]
      ?? MarkdownVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MarkdownIcon instead. */
export { MarkdownIcon as Markdown };

const MastodonVariants = {
  "default": MastodonIconDefault,
};

export const MastodonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MastodonVariants[variant as keyof typeof MastodonVariants]
      ?? MastodonVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MastodonIcon instead. */
export { MastodonIcon as Mastodon };

const MatrixVariants = {
  "default": MatrixIconDefault,
};

export const MatrixIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MatrixVariants[variant as keyof typeof MatrixVariants]
      ?? MatrixVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MatrixIcon instead. */
export { MatrixIcon as Matrix };

const MattermostVariants = {
  "default": MattermostIconDefault,
};

export const MattermostIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MattermostVariants[variant as keyof typeof MattermostVariants]
      ?? MattermostVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MattermostIcon instead. */
export { MattermostIcon as Mattermost };

const MaxcdnVariants = {
  "default": MaxcdnIconDefault,
};

export const MaxcdnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MaxcdnVariants[variant as keyof typeof MaxcdnVariants]
      ?? MaxcdnVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MaxcdnIcon instead. */
export { MaxcdnIcon as Maxcdn };

const MdbVariants = {
  "default": MdbIconDefault,
};

export const MdbIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MdbVariants[variant as keyof typeof MdbVariants]
      ?? MdbVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MdbIcon instead. */
export { MdbIcon as Mdb };

const MedappsVariants = {
  "default": MedappsIconDefault,
};

export const MedappsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MedappsVariants[variant as keyof typeof MedappsVariants]
      ?? MedappsVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MedappsIcon instead. */
export { MedappsIcon as Medapps };

const MediumVariants = {
  "default": MediumIconDefault,
};

export const MediumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MediumVariants[variant as keyof typeof MediumVariants]
      ?? MediumVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MediumIcon instead. */
export { MediumIcon as Medium };

const MedrtVariants = {
  "default": MedrtIconDefault,
};

export const MedrtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MedrtVariants[variant as keyof typeof MedrtVariants]
      ?? MedrtVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MedrtIcon instead. */
export { MedrtIcon as Medrt };

const MeetupVariants = {
  "default": MeetupIconDefault,
};

export const MeetupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MeetupVariants[variant as keyof typeof MeetupVariants]
      ?? MeetupVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MeetupIcon instead. */
export { MeetupIcon as Meetup };

const MegaportVariants = {
  "default": MegaportIconDefault,
};

export const MegaportIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MegaportVariants[variant as keyof typeof MegaportVariants]
      ?? MegaportVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MegaportIcon instead. */
export { MegaportIcon as Megaport };

const MendeleyVariants = {
  "default": MendeleyIconDefault,
};

export const MendeleyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MendeleyVariants[variant as keyof typeof MendeleyVariants]
      ?? MendeleyVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MendeleyIcon instead. */
export { MendeleyIcon as Mendeley };

const MetaVariants = {
  "default": MetaIconDefault,
};

export const MetaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MetaVariants[variant as keyof typeof MetaVariants]
      ?? MetaVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MetaIcon instead. */
export { MetaIcon as Meta };

const MicroblogVariants = {
  "default": MicroblogIconDefault,
};

export const MicroblogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicroblogVariants[variant as keyof typeof MicroblogVariants]
      ?? MicroblogVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicroblogIcon instead. */
export { MicroblogIcon as Microblog };

const MicrosoftVariants = {
  "default": MicrosoftIconDefault,
};

export const MicrosoftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrosoftVariants[variant as keyof typeof MicrosoftVariants]
      ?? MicrosoftVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrosoftIcon instead. */
export { MicrosoftIcon as Microsoft };

const MintbitVariants = {
  "default": MintbitIconDefault,
};

export const MintbitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MintbitVariants[variant as keyof typeof MintbitVariants]
      ?? MintbitVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MintbitIcon instead. */
export { MintbitIcon as Mintbit };

const MixVariants = {
  "default": MixIconDefault,
};

export const MixIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MixVariants[variant as keyof typeof MixVariants]
      ?? MixVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MixIcon instead. */
export { MixIcon as Mix };

const MixcloudVariants = {
  "default": MixcloudIconDefault,
};

export const MixcloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MixcloudVariants[variant as keyof typeof MixcloudVariants]
      ?? MixcloudVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MixcloudIcon instead. */
export { MixcloudIcon as Mixcloud };

const MixerVariants = {
  "default": MixerIconDefault,
};

export const MixerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MixerVariants[variant as keyof typeof MixerVariants]
      ?? MixerVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MixerIcon instead. */
export { MixerIcon as Mixer };

const MizuniVariants = {
  "default": MizuniIconDefault,
};

export const MizuniIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MizuniVariants[variant as keyof typeof MizuniVariants]
      ?? MizuniVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MizuniIcon instead. */
export { MizuniIcon as Mizuni };

const ModxVariants = {
  "default": ModxIconDefault,
};

export const ModxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ModxVariants[variant as keyof typeof ModxVariants]
      ?? ModxVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ModxIcon instead. */
export { ModxIcon as Modx };

const MoneroVariants = {
  "default": MoneroIconDefault,
};

export const MoneroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneroVariants[variant as keyof typeof MoneroVariants]
      ?? MoneroVariants["default"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneroIcon instead. */
export { MoneroIcon as Monero };

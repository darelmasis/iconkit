import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MailboxOpenLetterIconLight as MailboxOpenLetterIconLightClassic, MailboxOpenLetterIconRegular as MailboxOpenLetterIconRegularClassic, MailboxOpenLetterIconSolid as MailboxOpenLetterIconSolidClassic, MailboxOpenLetterIconThin as MailboxOpenLetterIconThinClassic } from "../static/classic/m.js";
import { MailboxOpenLetterIconDefault as MailboxOpenLetterIconDefaultDuotone, MailboxOpenLetterIconLight as MailboxOpenLetterIconLightDuotone, MailboxOpenLetterIconRegular as MailboxOpenLetterIconRegularDuotone, MailboxOpenLetterIconThin as MailboxOpenLetterIconThinDuotone } from "../static/duotone/m.js";
import { MailboxOpenLetterIconLight as MailboxOpenLetterIconLightSharp, MailboxOpenLetterIconRegular as MailboxOpenLetterIconRegularSharp, MailboxOpenLetterIconSolid as MailboxOpenLetterIconSolidSharp, MailboxOpenLetterIconThin as MailboxOpenLetterIconThinSharp } from "../static/sharp/m.js";
import { MailboxOpenLetterIconLight as MailboxOpenLetterIconLightSharpDuotone, MailboxOpenLetterIconRegular as MailboxOpenLetterIconRegularSharpDuotone, MailboxOpenLetterIconSolid as MailboxOpenLetterIconSolidSharpDuotone, MailboxOpenLetterIconThin as MailboxOpenLetterIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MailboxOpenLetterIconLightClassic,
    "regular": MailboxOpenLetterIconRegularClassic,
    "solid": MailboxOpenLetterIconSolidClassic,
    "thin": MailboxOpenLetterIconThinClassic,
  },
  "duotone": {
    "default": MailboxOpenLetterIconDefaultDuotone,
    "light": MailboxOpenLetterIconLightDuotone,
    "regular": MailboxOpenLetterIconRegularDuotone,
    "thin": MailboxOpenLetterIconThinDuotone,
  },
  "sharp": {
    "light": MailboxOpenLetterIconLightSharp,
    "regular": MailboxOpenLetterIconRegularSharp,
    "solid": MailboxOpenLetterIconSolidSharp,
    "thin": MailboxOpenLetterIconThinSharp,
  },
  "sharp-duotone": {
    "light": MailboxOpenLetterIconLightSharpDuotone,
    "regular": MailboxOpenLetterIconRegularSharpDuotone,
    "solid": MailboxOpenLetterIconSolidSharpDuotone,
    "thin": MailboxOpenLetterIconThinSharpDuotone,
  },
};

export const MailboxOpenLetterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);

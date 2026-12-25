import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ThumbTackSlashIconLight as ThumbTackSlashIconLightClassic, ThumbTackSlashIconRegular as ThumbTackSlashIconRegularClassic, ThumbTackSlashIconSolid as ThumbTackSlashIconSolidClassic, ThumbTackSlashIconThin as ThumbTackSlashIconThinClassic } from "../static/classic/t.js";
import { ThumbTackSlashIconDefault as ThumbTackSlashIconDefaultDuotone, ThumbTackSlashIconLight as ThumbTackSlashIconLightDuotone, ThumbTackSlashIconRegular as ThumbTackSlashIconRegularDuotone, ThumbTackSlashIconThin as ThumbTackSlashIconThinDuotone } from "../static/duotone/t.js";
import { ThumbTackSlashIconLight as ThumbTackSlashIconLightSharp, ThumbTackSlashIconRegular as ThumbTackSlashIconRegularSharp, ThumbTackSlashIconSolid as ThumbTackSlashIconSolidSharp, ThumbTackSlashIconThin as ThumbTackSlashIconThinSharp } from "../static/sharp/t.js";
import { ThumbTackSlashIconLight as ThumbTackSlashIconLightSharpDuotone, ThumbTackSlashIconRegular as ThumbTackSlashIconRegularSharpDuotone, ThumbTackSlashIconSolid as ThumbTackSlashIconSolidSharpDuotone, ThumbTackSlashIconThin as ThumbTackSlashIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ThumbTackSlashIconLightClassic,
    "regular": ThumbTackSlashIconRegularClassic,
    "solid": ThumbTackSlashIconSolidClassic,
    "thin": ThumbTackSlashIconThinClassic,
  },
  "duotone": {
    "default": ThumbTackSlashIconDefaultDuotone,
    "light": ThumbTackSlashIconLightDuotone,
    "regular": ThumbTackSlashIconRegularDuotone,
    "thin": ThumbTackSlashIconThinDuotone,
  },
  "sharp": {
    "light": ThumbTackSlashIconLightSharp,
    "regular": ThumbTackSlashIconRegularSharp,
    "solid": ThumbTackSlashIconSolidSharp,
    "thin": ThumbTackSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": ThumbTackSlashIconLightSharpDuotone,
    "regular": ThumbTackSlashIconRegularSharpDuotone,
    "solid": ThumbTackSlashIconSolidSharpDuotone,
    "thin": ThumbTackSlashIconThinSharpDuotone,
  },
};

export const ThumbTackSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

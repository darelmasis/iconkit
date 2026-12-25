import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WheatAwnSlashIconLight as WheatAwnSlashIconLightClassic, WheatAwnSlashIconRegular as WheatAwnSlashIconRegularClassic, WheatAwnSlashIconSolid as WheatAwnSlashIconSolidClassic, WheatAwnSlashIconThin as WheatAwnSlashIconThinClassic } from "../static/classic/w.js";
import { WheatAwnSlashIconDefault as WheatAwnSlashIconDefaultDuotone, WheatAwnSlashIconLight as WheatAwnSlashIconLightDuotone, WheatAwnSlashIconRegular as WheatAwnSlashIconRegularDuotone, WheatAwnSlashIconThin as WheatAwnSlashIconThinDuotone } from "../static/duotone/w.js";
import { WheatAwnSlashIconLight as WheatAwnSlashIconLightSharp, WheatAwnSlashIconRegular as WheatAwnSlashIconRegularSharp, WheatAwnSlashIconSolid as WheatAwnSlashIconSolidSharp, WheatAwnSlashIconThin as WheatAwnSlashIconThinSharp } from "../static/sharp/w.js";
import { WheatAwnSlashIconLight as WheatAwnSlashIconLightSharpDuotone, WheatAwnSlashIconRegular as WheatAwnSlashIconRegularSharpDuotone, WheatAwnSlashIconSolid as WheatAwnSlashIconSolidSharpDuotone, WheatAwnSlashIconThin as WheatAwnSlashIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WheatAwnSlashIconLightClassic,
    "regular": WheatAwnSlashIconRegularClassic,
    "solid": WheatAwnSlashIconSolidClassic,
    "thin": WheatAwnSlashIconThinClassic,
  },
  "duotone": {
    "default": WheatAwnSlashIconDefaultDuotone,
    "light": WheatAwnSlashIconLightDuotone,
    "regular": WheatAwnSlashIconRegularDuotone,
    "thin": WheatAwnSlashIconThinDuotone,
  },
  "sharp": {
    "light": WheatAwnSlashIconLightSharp,
    "regular": WheatAwnSlashIconRegularSharp,
    "solid": WheatAwnSlashIconSolidSharp,
    "thin": WheatAwnSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": WheatAwnSlashIconLightSharpDuotone,
    "regular": WheatAwnSlashIconRegularSharpDuotone,
    "solid": WheatAwnSlashIconSolidSharpDuotone,
    "thin": WheatAwnSlashIconThinSharpDuotone,
  },
};

export const WheatAwnSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

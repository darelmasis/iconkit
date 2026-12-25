import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PrintSlashIconLight as PrintSlashIconLightClassic, PrintSlashIconRegular as PrintSlashIconRegularClassic, PrintSlashIconSolid as PrintSlashIconSolidClassic, PrintSlashIconThin as PrintSlashIconThinClassic } from "../static/classic/p.js";
import { PrintSlashIconDefault as PrintSlashIconDefaultDuotone, PrintSlashIconLight as PrintSlashIconLightDuotone, PrintSlashIconRegular as PrintSlashIconRegularDuotone, PrintSlashIconThin as PrintSlashIconThinDuotone } from "../static/duotone/p.js";
import { PrintSlashIconLight as PrintSlashIconLightSharp, PrintSlashIconRegular as PrintSlashIconRegularSharp, PrintSlashIconSolid as PrintSlashIconSolidSharp, PrintSlashIconThin as PrintSlashIconThinSharp } from "../static/sharp/p.js";
import { PrintSlashIconLight as PrintSlashIconLightSharpDuotone, PrintSlashIconRegular as PrintSlashIconRegularSharpDuotone, PrintSlashIconSolid as PrintSlashIconSolidSharpDuotone, PrintSlashIconThin as PrintSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PrintSlashIconLightClassic,
    "regular": PrintSlashIconRegularClassic,
    "solid": PrintSlashIconSolidClassic,
    "thin": PrintSlashIconThinClassic,
  },
  "duotone": {
    "default": PrintSlashIconDefaultDuotone,
    "light": PrintSlashIconLightDuotone,
    "regular": PrintSlashIconRegularDuotone,
    "thin": PrintSlashIconThinDuotone,
  },
  "sharp": {
    "light": PrintSlashIconLightSharp,
    "regular": PrintSlashIconRegularSharp,
    "solid": PrintSlashIconSolidSharp,
    "thin": PrintSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PrintSlashIconLightSharpDuotone,
    "regular": PrintSlashIconRegularSharpDuotone,
    "solid": PrintSlashIconSolidSharpDuotone,
    "thin": PrintSlashIconThinSharpDuotone,
  },
};

export const PrintSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

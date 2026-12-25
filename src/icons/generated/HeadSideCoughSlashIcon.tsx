import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideCoughSlashIconLight as HeadSideCoughSlashIconLightClassic, HeadSideCoughSlashIconRegular as HeadSideCoughSlashIconRegularClassic, HeadSideCoughSlashIconSolid as HeadSideCoughSlashIconSolidClassic, HeadSideCoughSlashIconThin as HeadSideCoughSlashIconThinClassic } from "../static/classic/h.js";
import { HeadSideCoughSlashIconDefault as HeadSideCoughSlashIconDefaultDuotone, HeadSideCoughSlashIconLight as HeadSideCoughSlashIconLightDuotone, HeadSideCoughSlashIconRegular as HeadSideCoughSlashIconRegularDuotone, HeadSideCoughSlashIconThin as HeadSideCoughSlashIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideCoughSlashIconLight as HeadSideCoughSlashIconLightSharp, HeadSideCoughSlashIconRegular as HeadSideCoughSlashIconRegularSharp, HeadSideCoughSlashIconSolid as HeadSideCoughSlashIconSolidSharp, HeadSideCoughSlashIconThin as HeadSideCoughSlashIconThinSharp } from "../static/sharp/h.js";
import { HeadSideCoughSlashIconLight as HeadSideCoughSlashIconLightSharpDuotone, HeadSideCoughSlashIconRegular as HeadSideCoughSlashIconRegularSharpDuotone, HeadSideCoughSlashIconSolid as HeadSideCoughSlashIconSolidSharpDuotone, HeadSideCoughSlashIconThin as HeadSideCoughSlashIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideCoughSlashIconLightClassic,
    "regular": HeadSideCoughSlashIconRegularClassic,
    "solid": HeadSideCoughSlashIconSolidClassic,
    "thin": HeadSideCoughSlashIconThinClassic,
  },
  "duotone": {
    "default": HeadSideCoughSlashIconDefaultDuotone,
    "light": HeadSideCoughSlashIconLightDuotone,
    "regular": HeadSideCoughSlashIconRegularDuotone,
    "thin": HeadSideCoughSlashIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideCoughSlashIconLightSharp,
    "regular": HeadSideCoughSlashIconRegularSharp,
    "solid": HeadSideCoughSlashIconSolidSharp,
    "thin": HeadSideCoughSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideCoughSlashIconLightSharpDuotone,
    "regular": HeadSideCoughSlashIconRegularSharpDuotone,
    "solid": HeadSideCoughSlashIconSolidSharpDuotone,
    "thin": HeadSideCoughSlashIconThinSharpDuotone,
  },
};

export const HeadSideCoughSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

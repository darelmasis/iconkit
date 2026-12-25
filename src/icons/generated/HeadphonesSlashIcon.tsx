import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadphonesSlashIconLight as HeadphonesSlashIconLightClassic, HeadphonesSlashIconRegular as HeadphonesSlashIconRegularClassic, HeadphonesSlashIconSolid as HeadphonesSlashIconSolidClassic, HeadphonesSlashIconThin as HeadphonesSlashIconThinClassic } from "../static/classic/h.js";
import { HeadphonesSlashIconDefault as HeadphonesSlashIconDefaultDuotone, HeadphonesSlashIconLight as HeadphonesSlashIconLightDuotone, HeadphonesSlashIconRegular as HeadphonesSlashIconRegularDuotone, HeadphonesSlashIconThin as HeadphonesSlashIconThinDuotone } from "../static/duotone/h.js";
import { HeadphonesSlashIconLight as HeadphonesSlashIconLightSharp, HeadphonesSlashIconRegular as HeadphonesSlashIconRegularSharp, HeadphonesSlashIconSolid as HeadphonesSlashIconSolidSharp, HeadphonesSlashIconThin as HeadphonesSlashIconThinSharp } from "../static/sharp/h.js";
import { HeadphonesSlashIconLight as HeadphonesSlashIconLightSharpDuotone, HeadphonesSlashIconRegular as HeadphonesSlashIconRegularSharpDuotone, HeadphonesSlashIconSolid as HeadphonesSlashIconSolidSharpDuotone, HeadphonesSlashIconThin as HeadphonesSlashIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadphonesSlashIconLightClassic,
    "regular": HeadphonesSlashIconRegularClassic,
    "solid": HeadphonesSlashIconSolidClassic,
    "thin": HeadphonesSlashIconThinClassic,
  },
  "duotone": {
    "default": HeadphonesSlashIconDefaultDuotone,
    "light": HeadphonesSlashIconLightDuotone,
    "regular": HeadphonesSlashIconRegularDuotone,
    "thin": HeadphonesSlashIconThinDuotone,
  },
  "sharp": {
    "light": HeadphonesSlashIconLightSharp,
    "regular": HeadphonesSlashIconRegularSharp,
    "solid": HeadphonesSlashIconSolidSharp,
    "thin": HeadphonesSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadphonesSlashIconLightSharpDuotone,
    "regular": HeadphonesSlashIconRegularSharpDuotone,
    "solid": HeadphonesSlashIconSolidSharpDuotone,
    "thin": HeadphonesSlashIconThinSharpDuotone,
  },
};

export const HeadphonesSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

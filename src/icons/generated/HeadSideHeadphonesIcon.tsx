import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideHeadphonesIconLight as HeadSideHeadphonesIconLightClassic, HeadSideHeadphonesIconRegular as HeadSideHeadphonesIconRegularClassic, HeadSideHeadphonesIconSolid as HeadSideHeadphonesIconSolidClassic, HeadSideHeadphonesIconThin as HeadSideHeadphonesIconThinClassic } from "../static/classic/h.js";
import { HeadSideHeadphonesIconDefault as HeadSideHeadphonesIconDefaultDuotone, HeadSideHeadphonesIconLight as HeadSideHeadphonesIconLightDuotone, HeadSideHeadphonesIconRegular as HeadSideHeadphonesIconRegularDuotone, HeadSideHeadphonesIconThin as HeadSideHeadphonesIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideHeadphonesIconLight as HeadSideHeadphonesIconLightSharp, HeadSideHeadphonesIconRegular as HeadSideHeadphonesIconRegularSharp, HeadSideHeadphonesIconSolid as HeadSideHeadphonesIconSolidSharp, HeadSideHeadphonesIconThin as HeadSideHeadphonesIconThinSharp } from "../static/sharp/h.js";
import { HeadSideHeadphonesIconLight as HeadSideHeadphonesIconLightSharpDuotone, HeadSideHeadphonesIconRegular as HeadSideHeadphonesIconRegularSharpDuotone, HeadSideHeadphonesIconSolid as HeadSideHeadphonesIconSolidSharpDuotone, HeadSideHeadphonesIconThin as HeadSideHeadphonesIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideHeadphonesIconLightClassic,
    "regular": HeadSideHeadphonesIconRegularClassic,
    "solid": HeadSideHeadphonesIconSolidClassic,
    "thin": HeadSideHeadphonesIconThinClassic,
  },
  "duotone": {
    "default": HeadSideHeadphonesIconDefaultDuotone,
    "light": HeadSideHeadphonesIconLightDuotone,
    "regular": HeadSideHeadphonesIconRegularDuotone,
    "thin": HeadSideHeadphonesIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideHeadphonesIconLightSharp,
    "regular": HeadSideHeadphonesIconRegularSharp,
    "solid": HeadSideHeadphonesIconSolidSharp,
    "thin": HeadSideHeadphonesIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideHeadphonesIconLightSharpDuotone,
    "regular": HeadSideHeadphonesIconRegularSharpDuotone,
    "solid": HeadSideHeadphonesIconSolidSharpDuotone,
    "thin": HeadSideHeadphonesIconThinSharpDuotone,
  },
};

export const HeadSideHeadphonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeadSideHeartIconLight as HeadSideHeartIconLightClassic, HeadSideHeartIconRegular as HeadSideHeartIconRegularClassic, HeadSideHeartIconSolid as HeadSideHeartIconSolidClassic, HeadSideHeartIconThin as HeadSideHeartIconThinClassic } from "../static/classic/h.js";
import { HeadSideHeartIconDefault as HeadSideHeartIconDefaultDuotone, HeadSideHeartIconLight as HeadSideHeartIconLightDuotone, HeadSideHeartIconRegular as HeadSideHeartIconRegularDuotone, HeadSideHeartIconThin as HeadSideHeartIconThinDuotone } from "../static/duotone/h.js";
import { HeadSideHeartIconLight as HeadSideHeartIconLightSharp, HeadSideHeartIconRegular as HeadSideHeartIconRegularSharp, HeadSideHeartIconSolid as HeadSideHeartIconSolidSharp, HeadSideHeartIconThin as HeadSideHeartIconThinSharp } from "../static/sharp/h.js";
import { HeadSideHeartIconLight as HeadSideHeartIconLightSharpDuotone, HeadSideHeartIconRegular as HeadSideHeartIconRegularSharpDuotone, HeadSideHeartIconSolid as HeadSideHeartIconSolidSharpDuotone, HeadSideHeartIconThin as HeadSideHeartIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeadSideHeartIconLightClassic,
    "regular": HeadSideHeartIconRegularClassic,
    "solid": HeadSideHeartIconSolidClassic,
    "thin": HeadSideHeartIconThinClassic,
  },
  "duotone": {
    "default": HeadSideHeartIconDefaultDuotone,
    "light": HeadSideHeartIconLightDuotone,
    "regular": HeadSideHeartIconRegularDuotone,
    "thin": HeadSideHeartIconThinDuotone,
  },
  "sharp": {
    "light": HeadSideHeartIconLightSharp,
    "regular": HeadSideHeartIconRegularSharp,
    "solid": HeadSideHeartIconSolidSharp,
    "thin": HeadSideHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeadSideHeartIconLightSharpDuotone,
    "regular": HeadSideHeartIconRegularSharpDuotone,
    "solid": HeadSideHeartIconSolidSharpDuotone,
    "thin": HeadSideHeartIconThinSharpDuotone,
  },
};

export const HeadSideHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ExplodingHeadIconLight as ExplodingHeadIconLightClassic, ExplodingHeadIconRegular as ExplodingHeadIconRegularClassic, ExplodingHeadIconSolid as ExplodingHeadIconSolidClassic, ExplodingHeadIconThin as ExplodingHeadIconThinClassic } from "../static/classic/e.js";
import { ExplodingHeadIconDefault as ExplodingHeadIconDefaultDuotone, ExplodingHeadIconLight as ExplodingHeadIconLightDuotone, ExplodingHeadIconRegular as ExplodingHeadIconRegularDuotone, ExplodingHeadIconThin as ExplodingHeadIconThinDuotone } from "../static/duotone/e.js";
import { ExplodingHeadIconLight as ExplodingHeadIconLightSharp, ExplodingHeadIconRegular as ExplodingHeadIconRegularSharp, ExplodingHeadIconSolid as ExplodingHeadIconSolidSharp, ExplodingHeadIconThin as ExplodingHeadIconThinSharp } from "../static/sharp/e.js";
import { ExplodingHeadIconLight as ExplodingHeadIconLightSharpDuotone, ExplodingHeadIconRegular as ExplodingHeadIconRegularSharpDuotone, ExplodingHeadIconSolid as ExplodingHeadIconSolidSharpDuotone, ExplodingHeadIconThin as ExplodingHeadIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ExplodingHeadIconLightClassic,
    "regular": ExplodingHeadIconRegularClassic,
    "solid": ExplodingHeadIconSolidClassic,
    "thin": ExplodingHeadIconThinClassic,
  },
  "duotone": {
    "default": ExplodingHeadIconDefaultDuotone,
    "light": ExplodingHeadIconLightDuotone,
    "regular": ExplodingHeadIconRegularDuotone,
    "thin": ExplodingHeadIconThinDuotone,
  },
  "sharp": {
    "light": ExplodingHeadIconLightSharp,
    "regular": ExplodingHeadIconRegularSharp,
    "solid": ExplodingHeadIconSolidSharp,
    "thin": ExplodingHeadIconThinSharp,
  },
  "sharp-duotone": {
    "light": ExplodingHeadIconLightSharpDuotone,
    "regular": ExplodingHeadIconRegularSharpDuotone,
    "solid": ExplodingHeadIconSolidSharpDuotone,
    "thin": ExplodingHeadIconThinSharpDuotone,
  },
};

export const ExplodingHeadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

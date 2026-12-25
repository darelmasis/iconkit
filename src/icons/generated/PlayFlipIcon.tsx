import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlayFlipIconLight as PlayFlipIconLightClassic, PlayFlipIconRegular as PlayFlipIconRegularClassic, PlayFlipIconSolid as PlayFlipIconSolidClassic, PlayFlipIconThin as PlayFlipIconThinClassic } from "../static/classic/p.js";
import { PlayFlipIconLight as PlayFlipIconLightDuotone, PlayFlipIconRegular as PlayFlipIconRegularDuotone, PlayFlipIconThin as PlayFlipIconThinDuotone } from "../static/duotone/p.js";
import { PlayFlipIconLight as PlayFlipIconLightSharp, PlayFlipIconRegular as PlayFlipIconRegularSharp, PlayFlipIconSolid as PlayFlipIconSolidSharp, PlayFlipIconThin as PlayFlipIconThinSharp } from "../static/sharp/p.js";
import { PlayFlipIconLight as PlayFlipIconLightSharpDuotone, PlayFlipIconRegular as PlayFlipIconRegularSharpDuotone, PlayFlipIconThin as PlayFlipIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlayFlipIconLightClassic,
    "regular": PlayFlipIconRegularClassic,
    "solid": PlayFlipIconSolidClassic,
    "thin": PlayFlipIconThinClassic,
  },
  "duotone": {
    "light": PlayFlipIconLightDuotone,
    "regular": PlayFlipIconRegularDuotone,
    "thin": PlayFlipIconThinDuotone,
  },
  "sharp": {
    "light": PlayFlipIconLightSharp,
    "regular": PlayFlipIconRegularSharp,
    "solid": PlayFlipIconSolidSharp,
    "thin": PlayFlipIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlayFlipIconLightSharpDuotone,
    "regular": PlayFlipIconRegularSharpDuotone,
    "thin": PlayFlipIconThinSharpDuotone,
  },
};

export const PlayFlipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

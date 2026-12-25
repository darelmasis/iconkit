import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlockBrickFireIconLight as BlockBrickFireIconLightClassic, BlockBrickFireIconRegular as BlockBrickFireIconRegularClassic, BlockBrickFireIconSolid as BlockBrickFireIconSolidClassic, BlockBrickFireIconThin as BlockBrickFireIconThinClassic } from "../static/classic/b.js";
import { BlockBrickFireIconDefault as BlockBrickFireIconDefaultDuotone, BlockBrickFireIconLight as BlockBrickFireIconLightDuotone, BlockBrickFireIconRegular as BlockBrickFireIconRegularDuotone, BlockBrickFireIconThin as BlockBrickFireIconThinDuotone } from "../static/duotone/b.js";
import { BlockBrickFireIconLight as BlockBrickFireIconLightSharp, BlockBrickFireIconRegular as BlockBrickFireIconRegularSharp, BlockBrickFireIconSolid as BlockBrickFireIconSolidSharp, BlockBrickFireIconThin as BlockBrickFireIconThinSharp } from "../static/sharp/b.js";
import { BlockBrickFireIconLight as BlockBrickFireIconLightSharpDuotone, BlockBrickFireIconRegular as BlockBrickFireIconRegularSharpDuotone, BlockBrickFireIconSolid as BlockBrickFireIconSolidSharpDuotone, BlockBrickFireIconThin as BlockBrickFireIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlockBrickFireIconLightClassic,
    "regular": BlockBrickFireIconRegularClassic,
    "solid": BlockBrickFireIconSolidClassic,
    "thin": BlockBrickFireIconThinClassic,
  },
  "duotone": {
    "default": BlockBrickFireIconDefaultDuotone,
    "light": BlockBrickFireIconLightDuotone,
    "regular": BlockBrickFireIconRegularDuotone,
    "thin": BlockBrickFireIconThinDuotone,
  },
  "sharp": {
    "light": BlockBrickFireIconLightSharp,
    "regular": BlockBrickFireIconRegularSharp,
    "solid": BlockBrickFireIconSolidSharp,
    "thin": BlockBrickFireIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlockBrickFireIconLightSharpDuotone,
    "regular": BlockBrickFireIconRegularSharpDuotone,
    "solid": BlockBrickFireIconSolidSharpDuotone,
    "thin": BlockBrickFireIconThinSharpDuotone,
  },
};

export const BlockBrickFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
